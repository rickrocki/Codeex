package com.dsh.mobile;

import android.app.Notification;
import android.app.KeyguardManager;
import android.animation.ValueAnimator;
import android.os.*;
import java.util.*;

class TaskKeepAliveService {
    static boolean stale;
    static long offline;
    static String lines = "multi";
    static TaskKeepAliveService owner;
    static int pending;
    static int access$getLastPendingCount$p(TaskKeepAliveService service) { return pending; }
    final Handler handler = new Handler();
    final KeyguardManager lock = new KeyguardManager();
    int posts;
    static TaskKeepAliveService access$getLiveInstance$cp() { return owner; }
    static Handler access$getHandler$p(TaskKeepAliveService service) { return service.handler; }
    static void access$repostForegroundNotification(TaskKeepAliveService service) { service.posts++; }
    static boolean access$getLiveStatusStale$cp() { return stale; }
    static boolean access$getLivePrivacy$cp() { return true; }
    static long access$getLiveDisconnectedAt$cp() { return offline; }
    static String access$getLiveTextLines$cp() { return lines; }
    static String access$getLiveTextMode$cp() { return "overview"; }
    static final class SessionState {
        String title, status;
        SessionState(String title, String status) { this.title = title; this.status = status; }
        String getPending() { return Arrays.asList("question", "approval").contains(status) ? status : null; }
        boolean getRunning() { return "running".equals(status); }
        boolean getCompleted() { return "completed".equals(status); }
        Long getLastTurn() { return 1L; }
        long getLastTurnEndedAt() { return getCompleted() ? 10L : 0L; }
        String getLastStatus() { return status; }
        String getTitle() { return title; }
    }
    TaskKeepAliveService getResources() { return this; }
    TaskKeepAliveService getConfiguration() { return this; }
    List<Locale> getLocales() { return Collections.singletonList(Locale.CHINA); }
    KeyguardManager getSystemService(Class<KeyguardManager> cls) { return lock; }
}

public class QuestionIslandTest extends TaskKeepAliveService {
    final Map<String, SessionState> states = new LinkedHashMap<>();
    void set(String title, String status) { states.put(title, new SessionState(title, status)); }
    Notification.Builder render(long now) {
        SystemClock.now = now;
        Notification.Builder b = new Notification.Builder();
        QuestionIsland.decorate(this, states, 0, true, b);
        return b;
    }
    public static void main(String[] args) {
        QuestionIslandTest s = new QuestionIslandTest();
        owner = s;
        assert QuestionIsland.foregroundInterval() == 60000L;
        pending = 1;
        assert QuestionIsland.foregroundInterval() == 2000L;
        pending = 0;
        assert LiveTasks.shortTitle("https://host/path?a=b&secret=1 任务", true).equals("任务");
        assert LiveTasks.shortTitle("https://host/secret", true).equals("链接任务");
        assert LiveTasks.shortTitle("C:\\Users\\Me\\secret", true).equals("未命名任务");
        String shortName = LiveTasks.shortTitle("这是一条特别特别特别长的任务标题没有换行", true);
        assert shortName.endsWith("…") && shortName.codePointCount(0, shortName.length()) == 12;
        s.set("已有历史", "completed");
        s.set("长对话", "running");
        s.set("继续测试", "running");
        s.set("画画", "running");
        s.set("验证", "running");
        s.set("打包", "running");
        Notification.Builder run = s.render(0);
        assert run.body.contains("还有 2 个任务") && !run.body.contains("已有历史");
        assert run.body.split("\n").length == 5 && run.frame == -1;
        s.set("打包", "question");
        Notification.Builder ask = s.render(100);
        assert ask.chip.equals("待回答") && ask.body.split("\n")[1].contains("打包");
        assert ask.frame == 0 && s.handler.delay == 420;
        Runnable first = s.handler.action;
        first.run();
        assert s.posts == 1;
        assert s.render(530).frame == 1 && s.render(2180).frame == 4;
        assert s.handler.action == null;
        s.set("验证", "completed");
        Notification.Builder both = s.render(3000);
        assert both.chip.equals("待回答") && both.body.contains("已完成  验证");
        s.set("打包", "running");
        Notification.Builder done = s.render(3300);
        assert done.chip.equals("已完成") && done.frame == 0;
        s.set("继续测试", "failed");
        s.set("长对话", "interrupted");
        assert s.render(5500).frame == 4 && s.handler.delay == 5500;
        assert s.render(10999).body.contains("已完成  验证");
        assert !s.render(11000).body.contains("已完成") && s.handler.action == null;
        s.set("打包", "question");
        ValueAnimator.enabled = false;
        assert s.render(12000).frame == 4 && s.handler.action == null;
        s.lock.locked = true;
        assert s.render(13000).body.isEmpty();
        s.lock.locked = false;
        lines = "one";
        assert s.render(14000).body.isEmpty();
        stale = true;
        assert s.render(15000).chip.equals("old");
        stale = false;
        offline = 1;
        assert s.render(16000).chip.equals("old");
        offline = 0;
        owner = new QuestionIslandTest();
        first.run();
        assert s.posts == 1;
        assert QuestionIsland.finishedWindow(false) == 8000L;
        assert QuestionIsland.finishedWindow(true) == 300000L;
    }
}
