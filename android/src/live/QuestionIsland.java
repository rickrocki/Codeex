package com.dsh.mobile;

import android.app.Notification;
import android.os.Build;
import java.lang.reflect.Method;
import java.util.Map;

/** Decorates the monitor's own promoted notification, including when JS is asleep. */
public final class QuestionIsland {
    private static final int LAVENDER = 0xFFCAC6FA;
    private static final Method SHORT_TEXT = shortTextSetter();

    private static Method shortTextSetter() {
        // The public setter varies between Android 16 builds. The minimum
        // compile SDK for Codeex predates both variants.
        for (Class<?> type : new Class<?>[]{String.class, CharSequence.class}) {
            try {
                return Notification.Builder.class.getMethod("setShortCriticalText", type);
            } catch (NoSuchMethodException | SecurityException ignored) {}
        }
        return null;
    }

    private static boolean xiaomi(String brand) {
        return "xiaomi".equalsIgnoreCase(brand) || "redmi".equalsIgnoreCase(brand)
                || "poco".equalsIgnoreCase(brand);
    }

    public static void decorate(TaskKeepAliveService service, Map<?, ?> states,
            int pending, boolean live, Notification.Builder builder) {
        if (!live || pending <= 0 || TaskKeepAliveService.access$getLiveStatusStale$cp()) return;
        if (!xiaomi(Build.MANUFACTURER) && !xiaomi(Build.BRAND)) return;
        for (Object value : states.values()) {
            TaskKeepAliveService.SessionState state = (TaskKeepAliveService.SessionState) value;
            if (state == null || !"question".equals(state.getPending())) continue;
            // The system draws the short text. Keep the bubble and tint fixed
            // until the monitor rebuilds its regular notification after a reply.
            builder.setColor(LAVENDER);
            if (SHORT_TEXT == null) return;
            String language = service.getResources().getConfiguration().getLocales().get(0).getLanguage();
            String label = "zh".equals(language) ? "待回答" : "Reply";
            try {
                SHORT_TEXT.invoke(builder, "💬" + label);
            } catch (ReflectiveOperationException | SecurityException ignored) {
                // Keep the original status text when this build rejects the setter.
            }
            return;
        }
    }
}
