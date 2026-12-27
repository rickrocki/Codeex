// Compile-only signatures from the pinned 603 task monitor. Never ship these
// classes. The implementation and the notification lifecycle stay in the APK.
package com.dsh.mobile;

abstract class TaskKeepAliveService extends android.app.Service {
    static native boolean access$getLiveStatusStale$cp();

    static final class SessionState {
        native String getPending();
    }
}
