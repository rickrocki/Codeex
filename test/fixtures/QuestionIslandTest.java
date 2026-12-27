package com.dsh.mobile;

import android.animation.ValueAnimator;
import android.app.Notification;
import android.os.Build;
import android.os.Handler;
import java.util.*;

class TaskKeepAliveService {
    static TaskKeepAliveService live;
    static boolean stale;
    final Handler handler = new Handler();
    int refreshes;

    static TaskKeepAliveService access$getLiveInstance$cp() { return live; }
    static boolean access$getLiveStatusStale$cp() { return stale; }
    static Handler access$getHandler$p(TaskKeepAliveService s) { return s.handler; }
    static void access$repostForegroundNotification(TaskKeepAliveService s) { s.refreshes++; }
    static final class SessionState {
        String pending;
        SessionState(String kind) { pending = kind; }
        String getPending() { return pending; }
    }
    TaskKeepAliveService getResources() { return this; }
    TaskKeepAliveService getConfiguration() { return this; }
    List<Locale> getLocales() { return Collections.singletonList(Locale.CHINA); }
}

public class QuestionIslandTest extends TaskKeepAliveService {
    final Map<String, SessionState> sessions = new HashMap<>();

    Notification.Builder render(boolean promoted) {
        Notification.Builder b = new Notification.Builder();
        QuestionIsland.decorate(this, sessions, sessions.size(), promoted, b);
        return b;
    }

    public static void main(String[] args) {
        QuestionIslandTest s = new QuestionIslandTest();
        live = s;
        s.sessions.put("chat", new SessionState("question"));
        assert s.render(true).color == 0;
        Build.BRAND = "Redmi";
        assert s.render(false).color == 0;
        stale = true;
        assert s.render(true).color == 0;
        stale = false;
        for (String other : Arrays.asList("approval", "plan-review", null)) {
            s.sessions.put("chat", new SessionState(other));
            assert s.render(true).chip.equals("old") && s.handler.queued == null;
        }
        s.sessions.put("chat", new SessionState("question"));
        s.sessions.put("other", new SessionState("approval"));
        for (int i = 0; i <= 4; i++) {
            Notification.Builder b = s.render(true);
            assert b.color == (i % 2 == 0 ? 0xFFFF7028 : 0xFFFFC038);
            assert b.chip.equals(i % 2 == 0 ? "🟠待回答" : "🔸待回答");
            assert s.render(true).chip.equals(b.chip);
            if (i < 4) s.handler.tick();
        }
        assert s.refreshes == 4 && s.handler.calls == 4 && s.handler.queued == null;
        s.sessions.put("other", new SessionState("question"));
        s.render(true);
        Runnable oldFrame = s.handler.queued;
        s.sessions.clear();
        assert s.render(true).color == 0 && s.handler.queued == null;
        oldFrame.run();
        assert s.refreshes == 4;
        ValueAnimator.enabled = false;
        s.sessions.put("another", new SessionState("question"));
        assert s.render(true).chip.equals("🟠待回答") && s.handler.queued == null;
    }
}
