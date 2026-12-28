package com.dsh.mobile;

import java.util.*;
import java.util.regex.Pattern;

/** Only keeps the active turns and the short-lived list of successful transitions. */
final class LiveTasks {
    static final long DONE_MS = 8000L;
    static final int RUN = 0, ASK = 1, DONE = 2, REVIEW = 3;
    private static final int LIMIT = 3;
    private static final Pattern ADDRESS = Pattern.compile(
        "(?i)(?:[a-z][a-z0-9+.-]*://|www\\.|(?:[\\w-]+\\.)+[a-z]{2,}/)\\S+"
        + "|(?:[a-z]:[\\\\/]|\\\\\\\\|(?:^|\\s)(?:~|\\.{1,2})?/)[^\\r\\n]*"
        + "|[?&][\\w.-]+=[^\\s]+|[a-z0-9_=-]{28,}");
    private static final Pattern SPACE = Pattern.compile("[\\s\\p{Z}\\p{Cc}\\p{Cf}]+");

    static String shortTitle(String input, boolean zh) {
        String raw = input == null ? "" : input;
        String text = ADDRESS.matcher(raw).replaceAll(" ");
        text = SPACE.matcher(text).replaceAll(" ").trim();
        if (text.isEmpty() || text.matches("[\\p{P}\\s]*")) {
            if (raw.contains("://")) return zh ? "链接任务" : "Link";
            return zh ? "未命名任务" : "Task";
        }
        if (text.codePointCount(0, text.length()) <= 12) return text;
        return text.substring(0, text.offsetByCodePoints(0, 11)).trim() + "…";
    }

    private static final class Recent {
        final String title;
        final long until;
        Recent(String title, long until) { this.title = title; this.until = until; }
    }

    private final Map<Object, Recent> done = new LinkedHashMap<>();
    private Map<Object, TaskKeepAliveService.SessionState> active = Collections.emptyMap();
    private Set<Object> questions = Collections.emptySet();
    int mode, count;
    long started, expiry;
    String summary, body;

    void update(Map<?, ?> states, long now, boolean zh, boolean showTitles) {
        Map<Object, TaskKeepAliveService.SessionState> next = new LinkedHashMap<>();
        Set<Object> asking = new LinkedHashSet<>();
        List<String> ask = new ArrayList<>(), review = new ArrayList<>(), run = new ArrayList<>();
        boolean arrived = false;
        done.values().removeIf(entry -> now >= entry.until);
        for (Map.Entry<?, ?> entry : states.entrySet()) {
            Object key = entry.getKey();
            TaskKeepAliveService.SessionState state = (TaskKeepAliveService.SessionState) entry.getValue();
            if (state == null) continue;
            String pending = state.getPending();
            if (pending != null || state.getRunning()) {
                done.remove(key);
                next.put(key, state);
                String title = showTitles ? shortTitle(state.getTitle(), zh) : "";
                if ("question".equals(pending)) {
                    asking.add(key);
                    ask.add((zh ? "待回答  " : "Reply  ") + title);
                } else if (pending != null) {
                    review.add((zh ? "待确认  " : "Review  ") + title);
                } else run.add("●  " + title);
                continue;
            }
            TaskKeepAliveService.SessionState prior = active.get(key);
            if (prior == null) continue; // Never replay a history page as new completions.
            String status = state.getLastStatus();
            if (("completed".equals(status) || (status == null && state.getCompleted())) &&
                (state.getLastTurnEndedAt() > prior.getLastTurnEndedAt() ||
                 !Objects.equals(state.getLastTurn(), prior.getLastTurn()) ||
                 (state.getCompleted() && !prior.getCompleted()))) {
                done.put(key, new Recent(showTitles ? shortTitle(state.getTitle(), zh) : "", now + DONE_MS));
                arrived = true;
            }
        }
        active = next;
        done.keySet().retainAll(states.keySet());
        int nextMode = !ask.isEmpty() ? ASK : !review.isEmpty() ? REVIEW : !done.isEmpty() ? DONE : RUN;
        if (nextMode != mode || (nextMode == ASK && !questions.containsAll(asking)) ||
                (nextMode == DONE && arrived)) started = now;
        questions = asking;
        mode = nextMode;
        count = next.size();
        expiry = 0;
        List<String> finished = new ArrayList<>();
        for (Recent item : done.values()) {
            if (expiry == 0 || item.until < expiry) expiry = item.until;
            finished.add((zh ? "已完成  " : "Done  ") + item.title);
        }
        Collections.reverse(finished);
        int pending = ask.size() + review.size();
        String busy = zh ? run.size() + " 个任务运行中" : run.size() + " running";
        String action = !ask.isEmpty() ? (zh ? ask.size() + " 个待回答" : ask.size() + " to answer")
                : (zh ? review.size() + " 个待确认" : review.size() + " to review");
        String success = zh ? done.size() + " 个任务已完成" : done.size() + " completed";
        summary = pending > 0 ? action : done.isEmpty() ? busy : success;
        if (pending > 0 && !ask.isEmpty() && !review.isEmpty())
            summary += zh ? " · " + review.size() + " 个待确认" : " · " + review.size() + " to review";
        if (pending > 0 && !done.isEmpty()) summary += " · " + success;
        else if (!run.isEmpty() && (pending > 0 || !done.isEmpty())) summary += " · " + busy;
        body = summary;
        if (!showTitles) return;
        List<String> rows = new ArrayList<>();
        rows.addAll(ask);
        rows.addAll(review);
        rows.addAll(finished);
        rows.addAll(run);
        for (int i = 0; i < Math.min(rows.size(), LIMIT); i++) body += "\n" + rows.get(i);
        int extra = rows.size() - LIMIT;
        if (extra > 0) body += zh ? "\n还有 " + extra + " 个任务" : "\n+" + extra + " more";
    }
}
