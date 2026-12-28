package app.codeex.mobile.updates;

import android.app.Activity;
import android.app.Application;
import android.content.ContentProvider;
import android.content.ContentValues;
import android.content.Context;
import android.database.Cursor;
import android.net.Uri;
import android.os.Bundle;
import android.os.ParcelFileDescriptor;
import java.io.FileNotFoundException;

/** Startup registration plus a single, read-only URI for Android's installer. */
public final class UpdateProvider extends ContentProvider {
    static final Uri APK = Uri.parse("content://app.codeex.mobile.update-files/package.apk");
    static final String TYPE = "application/vnd.android.package-archive";

    @Override public boolean onCreate() {
        final Context context = getContext();
        if (context == null) return false;
        Application app = (Application)context.getApplicationContext();
        if (app != null) app.registerActivityLifecycleCallbacks(new Application.ActivityLifecycleCallbacks() {
            @Override public void onActivityResumed(Activity activity) {
                if (!(activity instanceof UpdatesActivity)) UpdateJob.foreground(app);
            }
            @Override public void onActivityCreated(Activity a, Bundle state) {}
            @Override public void onActivityPostCreated(Activity a, Bundle state) {
                if (android.os.Build.VERSION.SDK_INT >= 31 && "com.dsh.mobile.MainActivity".equals(a.getClass().getName())) {
                    FrostedDialogs.attach(a);
                    DrawerFrost.attach(a.getWindow().getDecorView());
                }
            }
            @Override public void onActivityPaused(Activity a) {}
            @Override public void onActivityStarted(Activity a) {}
            @Override public void onActivityStopped(Activity a) {}
            @Override public void onActivitySaveInstanceState(Activity a, Bundle state) {}
            @Override public void onActivityDestroyed(Activity a) {}
        });
        return true;
    }
    @Override public ParcelFileDescriptor openFile(Uri uri, String mode) throws FileNotFoundException {
        if (!APK.equals(uri) || !"r".equals(mode)) throw new FileNotFoundException();
        return ParcelFileDescriptor.open(Release.apk(getContext()), ParcelFileDescriptor.MODE_READ_ONLY);
    }
    @Override public String getType(Uri uri) { return APK.equals(uri) ? TYPE : null; }
    @Override public Cursor query(Uri uri, String[] a, String b, String[] c, String d) { return null; }
    @Override public Uri insert(Uri uri, ContentValues values) { throw new UnsupportedOperationException(); }
    @Override public int delete(Uri uri, String where, String[] args) { throw new UnsupportedOperationException(); }
    @Override public int update(Uri uri, ContentValues values, String where, String[] args) { throw new UnsupportedOperationException(); }
}
