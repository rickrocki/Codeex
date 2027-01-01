package app.codeex.mobile.notify;

import java.util.*;

/** Only keeps the active turns and the short-lived list of successful transitions. */
final class LiveTasks {
    static final long DONE_MS = 8000L;
    static final int RUN = 0, ASK = 1, DONE = 2, REVIEW = 3;
    private final Map<Object, Long> done = new HashMap<>();
    private Map<Object, LiveSession> active = Collections.emptyMap();
    private Set<Object> questions = Collections.emptySet();
    int mode, count;
    long started, expiry;
    String summary, shortText;

    void update(Map<?, ?> states, long now, boolean zh) {
        Map<Object, LiveSession> next = new LinkedHashMap<>();
        Set<Object> asking = new LinkedHashSet<>();
        int review = 0, run = 0;
        boolean arrived = false;
        done.values().removeIf(until -> now >= until);
        for (Map.Entry<?, ?> entry : states.entrySet()) {
            Object key = entry.getKey();
            LiveSession state = (LiveSession) entry.getValue();
            if (state == null) continue;
            String pending = state.getPending();
            if (pending != null || state.getRunning()) {
                done.remove(key);
                next.put(key, state);
                if ("question".equals(pending)) asking.add(key);
                else if (pending != null) review++;
                else run++;
                continue;
            }
            LiveSession prior = active.get(key);
            if (prior == null) continue; // Never replay a history page as new completions.
            String status = state.getLastStatus();
            if (("completed".equals(status) || (status == null && state.getCompleted())) &&
                (state.getLastTurnEndedAt() > prior.getLastTurnEndedAt() ||
                 !Objects.equals(state.getLastTurn(), prior.getLastTurn()) ||
                 (state.getCompleted() && !prior.getCompleted()))) {
                done.put(key, now + DONE_MS);
                arrived = true;
            }
        }
        active = next;
        done.keySet().retainAll(states.keySet());
        int nextMode = !asking.isEmpty() ? ASK : review > 0 ? REVIEW : !done.isEmpty() ? DONE : RUN;
        if (nextMode != mode || (nextMode == ASK && !questions.containsAll(asking)) ||
                (nextMode == DONE && arrived)) started = now;
        questions = asking;
        mode = nextMode;
        count = next.size();
        expiry = done.isEmpty() ? 0 : Collections.min(done.values());
        // Keep the full task counts in the notification, separate from the status bar.
        shortText = switch (mode) {
            case RUN -> run > 0 ? (zh ? "进行中" : "Busy") : null;
            case ASK -> zh ? "待回答" : "Reply";
            case DONE -> zh ? "已完成" : "Done";
            default -> null;
        };
        int pending = asking.size() + review;
        String busy = zh ? run + " 个任务运行中" : run + " running";
        String action = !asking.isEmpty() ? (zh ? asking.size() + " 个待回答" : asking.size() + " to answer")
                : (zh ? review + " 个待确认" : review + " to review");
        String success = zh ? done.size() + " 个任务已完成" : done.size() + " completed";
        summary = pending > 0 ? action : done.isEmpty() ? busy : success;
        if (pending > 0 && !asking.isEmpty() && review > 0)
            summary += zh ? " · " + review + " 个待确认" : " · " + review + " to review";
        if (pending > 0 && !done.isEmpty()) summary += " · " + success;
        if (run > 0 && (pending > 0 || !done.isEmpty())) summary += " · " + busy;
    }
}
