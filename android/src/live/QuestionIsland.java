package com.dsh.mobile;

import android.animation.ValueAnimator;
import android.app.Notification;
import android.os.Build;
import android.os.Handler;
import java.lang.ref.WeakReference;
import java.lang.reflect.Method;
import java.util.Collections;
import java.util.HashSet;
import java.util.Map;
import java.util.Set;

/** Decorates the monitor's own promoted notification, including when JS is asleep. */
public final class QuestionIsland implements Runnable {
    private static final int ORANGE = 0xFFFF7028;
    private static final int AMBER = 0xFFFFC038;
    private static final int STEPS = 4;
    private static final long STEP_MS = 1000;
    private static final Method SHORT_TEXT = shortTextSetter();
    private static QuestionIsland current;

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

    private final WeakReference<TaskKeepAliveService> owner;
    private Set<Object> questions = Collections.emptySet();
    private int step = STEPS;

    private QuestionIsland(TaskKeepAliveService service) {
        owner = new WeakReference<>(service);
    }

    private static boolean xiaomi(String brand) {
        return "xiaomi".equalsIgnoreCase(brand) || "redmi".equalsIgnoreCase(brand)
                || "poco".equalsIgnoreCase(brand);
    }

    public static synchronized void decorate(TaskKeepAliveService service, Map<?, ?> states,
            int pending, boolean live, Notification.Builder builder) {
        if (!xiaomi(Build.MANUFACTURER) && !xiaomi(Build.BRAND)) return;
        if (current != null && current.owner.get() != service) current = null;
        Set<Object> next = new HashSet<>();
        if (live && pending > 0 && !TaskKeepAliveService.access$getLiveStatusStale$cp()) {
            for (Map.Entry<?, ?> entry : states.entrySet()) {
                TaskKeepAliveService.SessionState state = (TaskKeepAliveService.SessionState) entry.getValue();
                if (state != null && "question".equals(state.getPending())) next.add(entry.getKey());
            }
        }
        if (next.isEmpty()) {
            if (current != null) {
                TaskKeepAliveService.access$getHandler$p(service).removeCallbacks(current);
                current = null;
            }
            return;
        }
        if (current == null) current = new QuestionIsland(service);
        current.apply(service, next, builder);
    }

    private void apply(TaskKeepAliveService service, Set<Object> next, Notification.Builder builder) {
        boolean arrived = !questions.containsAll(next);
        questions = next;
        Handler handler = TaskKeepAliveService.access$getHandler$p(service);
        boolean animate = Build.VERSION.SDK_INT >= 26 && ValueAnimator.areAnimatorsEnabled();
        if (arrived || !animate) {
            handler.removeCallbacks(this);
            step = animate ? 0 : STEPS;
            if (step < STEPS) handler.postDelayed(this, STEP_MS);
        }
        boolean small = step % 2 == 1;
        builder.setColor(small ? AMBER : ORANGE);
        // Some status bars apply a system tint. Use the short text as a second
        // visual cue, without putting any question or workspace text on screen.
        if (SHORT_TEXT == null) return;
        String language = service.getResources().getConfiguration().getLocales().get(0).getLanguage();
        String label = "zh".equals(language) ? "待回答" : "Reply";
        try {
            SHORT_TEXT.invoke(builder, (small ? "🔸" : "🟠") + label);
        } catch (ReflectiveOperationException | SecurityException ignored) {
            // Retain the original chip text on builds without the public setter.
        }
    }

    @Override public void run() {
        synchronized (QuestionIsland.class) {
            TaskKeepAliveService service = owner.get();
            if (this != current || service == null || service != TaskKeepAliveService.access$getLiveInstance$cp()
                    || step >= STEPS) return;
            step++;
            // Rebuild from current state. Never repost an old question after it
            // has been answered. This handler is cleared on service destruction.
            TaskKeepAliveService.access$repostForegroundNotification(service);
            if (step < STEPS) TaskKeepAliveService.access$getHandler$p(service).postDelayed(this, STEP_MS);
        }
    }
}
