package com.dsh.mobile;

import android.app.Notification;
import android.os.Build;
import java.util.*;

class TaskKeepAliveService {
    static boolean stale;
    Locale locale = Locale.CHINA;
    static boolean access$getLiveStatusStale$cp() { return stale; }
    static final class SessionState {
        String pending;
        SessionState(String kind) { pending = kind; }
        String getPending() { return pending; }
    }
    TaskKeepAliveService getResources() { return this; }
    TaskKeepAliveService getConfiguration() { return this; }
    List<Locale> getLocales() { return Collections.singletonList(locale); }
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
        s.sessions.put("chat", new SessionState("question"));
        assert s.render(true).color == 0;
        Build.BRAND = "Redmi";
        assert s.render(false).color == 0;
        stale = true;
        assert s.render(true).color == 0;
        stale = false;
        for (String other : Arrays.asList("approval", "plan-review", null)) {
            s.sessions.put("chat", new SessionState(other));
            assert s.render(true).chip.equals("old");
        }
        s.sessions.put("chat", new SessionState("question"));
        s.sessions.put("other", new SessionState("approval"));
        for (int i = 0; i < 6; i++) {
            Notification.Builder b = s.render(true);
            assert b.color == 0xFFCAC6FA;
            assert b.chip.equals("💬待回答");
        }
        s.sessions.put("other", new SessionState("question"));
        s.sessions.remove("chat");
        assert s.render(true).chip.equals("💬待回答");
        s.locale = Locale.US;
        Build.BRAND = "POCO";
        assert s.render(true).chip.equals("💬Reply");
        s.sessions.clear();
        assert s.render(true).color == 0 && s.render(true).chip.equals("old");
        Build.MANUFACTURER = "Xiaomi";
        Build.BRAND = "other";
        s.sessions.put("chat", new SessionState("question"));
        assert s.render(true).chip.equals("💬Reply");
        s.sessions.put("chat", new SessionState("approval"));
        assert s.render(true).color == 0 && s.render(true).chip.equals("old");
    }
}
