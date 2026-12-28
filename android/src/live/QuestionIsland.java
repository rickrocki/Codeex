package com.dsh.mobile;

import android.animation.ValueAnimator;
import android.app.KeyguardManager;
import android.app.Notification;
import android.os.Build;
import android.os.Handler;
import android.os.SystemClock;
import java.lang.ref.WeakReference;
import java.lang.reflect.Method;
import java.util.Map;

/** Reuse the promoted notification and its existing content intent, actions and timer. */
public final class QuestionIsland implements Runnable {
    private static final Method SHORT_TEXT = shortTextSetter();
    private static final long[] FRAMES = {0, 420, 870, 1360, 1990};
    private static QuestionIsland current;
    private final WeakReference<TaskKeepAliveService> owner;
    private final LiveTasks tasks = new LiveTasks();

    private QuestionIsland(TaskKeepAliveService service) { owner = new WeakReference<>(service); }

    public static long finishedWindow(boolean failed) { return failed ? 300000L : LiveTasks.DONE_MS; }

    // The native long poll sleeps while the app is in front. Reconcile from
    // the host while a question is outstanding, including after a failed POST.
    public static long foregroundInterval() {
        TaskKeepAliveService service = TaskKeepAliveService.access$getLiveInstance$cp();
        return service != null && TaskKeepAliveService.access$getLastPendingCount$p(service) > 0 ? 2000L : 60000L;
    }

    private static Method shortTextSetter() {
        for (Class<?> type : new Class<?>[]{String.class, CharSequence.class}) {
            try {
                return Notification.Builder.class.getMethod("setShortCriticalText", type);
            } catch (NoSuchMethodException | SecurityException ignored) {}
        }
        return null;
    }

    private static boolean titlesAllowed(TaskKeepAliveService service) {
        if (!"multi".equals(TaskKeepAliveService.access$getLiveTextLines$cp())) return false;
        if (!TaskKeepAliveService.access$getLivePrivacy$cp()) return true;
        KeyguardManager lock = service.getSystemService(KeyguardManager.class);
        return lock != null && !lock.isKeyguardLocked();
    }

    public static synchronized void decorate(TaskKeepAliveService service, Map<?, ?> states,
            int pending, boolean live, Notification.Builder builder) {
        if (current != null && current.owner.get() != service) current = null;
        if (!live || TaskKeepAliveService.access$getLiveStatusStale$cp() ||
                TaskKeepAliveService.access$getLiveDisconnectedAt$cp() > 0) {
            if (current != null) TaskKeepAliveService.access$getHandler$p(service).removeCallbacks(current);
            current = null;
            return;
        }
        if (current == null) current = new QuestionIsland(service);
        current.apply(service, states, builder);
    }

    private void apply(TaskKeepAliveService service, Map<?, ?> states, Notification.Builder builder) {
        Handler handler = TaskKeepAliveService.access$getHandler$p(service);
        handler.removeCallbacks(this);
        long now = SystemClock.elapsedRealtime();
        String language = service.getResources().getConfiguration().getLocales().get(0).getLanguage();
        boolean zh = "zh".equals(language);
        boolean titles = titlesAllowed(service);
        tasks.update(states, now, zh, titles);
        if (tasks.count == 0 && tasks.expiry == 0) return;
        boolean question = tasks.mode == LiveTasks.ASK;
        boolean complete = tasks.mode == LiveTasks.DONE;
        boolean event = question || complete;
        long wake = tasks.count == 0 ? 0 : tasks.expiry; // The monitor releases the last turn.
        if (titles || event) {
            if (event || !"custom".equals(TaskKeepAliveService.access$getLiveTextMode$cp())) {
                builder.setContentText(tasks.summary);
            }
            if (titles) builder.setStyle(new Notification.BigTextStyle().bigText(tasks.body));
        }
        if (event) {
            int frame = FRAMES.length - 1;
            if (Build.VERSION.SDK_INT >= 26 && ValueAnimator.areAnimatorsEnabled()) {
                frame = 0;
                long elapsed = now - tasks.started;
                while (frame + 1 < FRAMES.length && FRAMES[frame + 1] <= elapsed) frame++;
                if (frame + 1 < FRAMES.length) {
                    long next = tasks.started + FRAMES[frame + 1];
                    if (wake == 0 || next < wake) wake = next;
                }
            }
            builder.setOnlyAlertOnce(true);
            IslandArt.paint(builder, question, frame);
            if (SHORT_TEXT != null) {
                String text = question ? (zh ? "待回答" : "Reply") : (zh ? "已完成" : "Done");
                try { SHORT_TEXT.invoke(builder, text); }
                catch (ReflectiveOperationException | SecurityException ignored) {}
            }
        }
        if (wake > 0) handler.postDelayed(this, Math.max(1L, wake - now));
    }

    @Override public void run() {
        synchronized (QuestionIsland.class) {
            TaskKeepAliveService service = owner.get();
            if (current != this || service == null || service != TaskKeepAliveService.access$getLiveInstance$cp()) return;
            // Re-evaluate live state rather than posting a captured answer or a stale notification.
            TaskKeepAliveService.access$repostForegroundNotification(service);
        }
    }
}
