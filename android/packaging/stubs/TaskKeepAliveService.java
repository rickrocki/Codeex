// Compile-only signatures from the pinned 603 task monitor. Never ship these
// classes. The implementation and the notification lifecycle stay in the APK.
package com.dsh.mobile;

abstract class TaskKeepAliveService extends android.app.Service {
    static native boolean access$getLiveStatusStale$cp();
    static native boolean access$getLivePrivacy$cp();
    static native String access$getLiveTextLines$cp();
    static native String access$getLiveTextMode$cp();
    static native long access$getLiveDisconnectedAt$cp();
    static native TaskKeepAliveService access$getLiveInstance$cp();
    static native int access$getLastPendingCount$p(TaskKeepAliveService service);
    static native android.os.Handler access$getHandler$p(TaskKeepAliveService service);
    static native void access$repostForegroundNotification(TaskKeepAliveService service);

    static final class PendingCard {
        native String getFrame();
    }

    static final class SessionState {
        native String getPending();
        native boolean getRunning();
        native boolean getCompleted();
        native String getLastStatus();
        native Long getLastTurn();
        native long getLastTurnEndedAt();
        native String getTitle();
    }
}
