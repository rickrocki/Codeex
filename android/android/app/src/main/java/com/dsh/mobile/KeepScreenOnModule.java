package com.dsh.mobile;

import android.app.Activity;
import android.view.Window;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.UiThreadUtil;



public final class KeepScreenOnModule extends ReactContextBaseJavaModule {

    public KeepScreenOnModule(ReactApplicationContext context) {
        super(context);
        context.getClass();
    }

    public static final void a(Activity activity) {
        Window window = activity.getWindow();
        if (window != null) {
            window.addFlags(128);
        }
    }

    public static final void b(Activity activity) {
        Window window = activity.getWindow();
        if (window != null) {
            window.clearFlags(128);
        }
    }

    @ReactMethod
    public final void acquire() {
        Activity currentActivity = getReactApplicationContext().getCurrentActivity();
        if (currentActivity == null) {
            return;
        }
        UiThreadUtil.runOnUiThread(() -> a(currentActivity));
    }

    @Override
    public String getName() {
        return "DSHKeepScreen";
    }

    @ReactMethod
    public final void release() {
        Activity currentActivity = getReactApplicationContext().getCurrentActivity();
        if (currentActivity == null) {
            return;
        }
        UiThreadUtil.runOnUiThread(() -> b(currentActivity));
    }
}
