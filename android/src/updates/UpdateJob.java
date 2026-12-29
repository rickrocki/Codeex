package app.codeex.mobile.updates;

import android.app.*;
import android.app.job.*;
import android.content.*;
import android.os.Build;
import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicBoolean;

/** Periodic checks use the public release feed, independently of paired services. */
public final class UpdateJob extends JobService {
    static final int JOB = 0x434558, NOTICE = 0x434559;
    static final String CHANNEL = "codeex.new_releases";
    static final String DEFAULT_REPO = "rickrocki/Codeex-Updates";
    // Pre-v1 settings pointed at test feeds. Retain them without treating
    // them as the stable feed. Preserve the existing notification choice.
    static final String SOURCE_KEY = "releaseRepo";
    static final ExecutorService IO = Executors.newSingleThreadExecutor();
    private static final AtomicBoolean busy = new AtomicBoolean(false);
    private Future<?> task;
    static SharedPreferences prefs(Context c) { return c.getSharedPreferences("codeex.updates",MODE_PRIVATE); }
    static String source(Context c) { return prefs(c).getString(SOURCE_KEY,DEFAULT_REPO); }
    static boolean enabled(Context c) { return !source(c).isEmpty() && prefs(c).getBoolean("auto",true); }

    static boolean schedule(Context c) {
        try {
            JobScheduler jobs = c.getSystemService(JobScheduler.class);
            if (!enabled(c)) { jobs.cancel(JOB); return true; }
            if (jobs.getPendingJob(JOB) != null) return true;
            JobInfo info = new JobInfo.Builder(JOB,new ComponentName(c,UpdateJob.class))
                    .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY).setPersisted(true)
                    .setPeriodic(TimeUnit.MINUTES.toMillis(30)).build();
            return jobs.schedule(info) == JobScheduler.RESULT_SUCCESS;
        } catch (RuntimeException ignored) { return false; }
    }
    // Foreground and scheduled checks share IO. Recheck the timestamp inside
    // the queue so a just-finished manual check can satisfy both triggers.
    private static boolean due(Context app) {
        long age = System.currentTimeMillis() - prefs(app).getLong("checked", 0L);
        return enabled(app) && (age < 0 || age >= TimeUnit.MINUTES.toMillis(10));
    }

    static void foreground(Context app) {
        if (due(app) && busy.compareAndSet(false,true)) {
            IO.execute(() -> {
                try { schedule(app); inspect(app); }
                finally { busy.set(false); }
            });
        }
    }
    static void inspect(Context app) {
        try {
            if (Thread.currentThread().isInterrupted() || !due(app)) return;
            String repo = source(app);
            Release latest = Release.check(repo);
            if (Thread.currentThread().isInterrupted() || !enabled(app) || !repo.equals(source(app))) return;
            SharedPreferences saved = prefs(app);
            saved.edit().putLong("checked",System.currentTimeMillis()).apply();
            NotificationManager nm = app.getSystemService(NotificationManager.class);
            if (latest.code <= Release.version(Release.local(app))) { nm.cancel(NOTICE); return; }
            if (saved.getInt("notified",0) >= latest.code || !nm.areNotificationsEnabled()) return;
            Notification.Builder builder;
            if (Build.VERSION.SDK_INT >= 26) {
                nm.createNotificationChannel(new NotificationChannel(CHANNEL,"Pilot 新版本",NotificationManager.IMPORTANCE_DEFAULT));
                if (nm.getNotificationChannel(CHANNEL).getImportance() == NotificationManager.IMPORTANCE_NONE) return;
                builder = new Notification.Builder(app,CHANNEL);
            } else builder = new Notification.Builder(app);
            Intent show = new Intent(app,UpdatesActivity.class).setAction("app.codeex.mobile.VIEW_RELEASE")
                    .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
            PendingIntent tap = PendingIntent.getActivity(app,NOTICE,show,PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
            Notification notice = builder.setSmallIcon(android.R.drawable.stat_sys_download_done)
                    .setContentTitle("Pilot 有新版本").setContentText(latest.name + " 已发布，点按查看并更新")
                    .setAutoCancel(true).setOnlyAlertOnce(true).setContentIntent(tap).build();
            if (!enabled(app) || !repo.equals(source(app))) return;
            nm.notify(NOTICE,notice);
            saved.edit().putInt("notified",latest.code).apply();
        } catch (Exception ignored) {
            // A foreground check can report connectivity issues. Never log a URL or a temporary GitHub redirect.
        }
    }

    @Override public boolean onStartJob(JobParameters params) {
        if (!enabled(this)) return false;
        task = IO.submit(() -> {
            inspect(getApplicationContext());
            if (!Thread.currentThread().isInterrupted()) jobFinished(params,false);
        });
        return true;
    }
    @Override public boolean onStopJob(JobParameters params) {
        if (task != null) task.cancel(true);
        return false;
    }
}
