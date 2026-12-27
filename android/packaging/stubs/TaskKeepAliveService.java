// Compile-only signatures from the pinned 603 task monitor. Never ship these
// classes. The implementation and the notification lifecycle stay in the APK.
package com.dsh.mobile;

import android.os.Handler;

abstract class TaskKeepAliveService extends android.app.Service {
    static native TaskKeepAliveService access$getLiveInstance$cp();
    static native boolean access$getLiveStatusStale$cp();
    static native Handler access$getHandler$p(TaskKeepAliveService service);
    static native void access$repostForegroundNotification(TaskKeepAliveService service);

    static final class SessionState {
        native String getPending();
    }
}
