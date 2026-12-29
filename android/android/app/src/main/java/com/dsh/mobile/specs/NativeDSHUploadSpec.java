package com.dsh.mobile.specs;

import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.turbomodule.core.interfaces.TurboModule;


public abstract class NativeDSHUploadSpec extends ReactContextBaseJavaModule implements TurboModule {
    public static final String NAME = "DSHUpload";

    public NativeDSHUploadSpec(ReactApplicationContext context) {
        super(context);
    }

    @ReactMethod
    public abstract void acknowledge(String str, Promise promise);

    @ReactMethod
    public abstract void addListener(String str);

    @ReactMethod
    public abstract void cancel(String str);

    @Override
    public String getName() {
        return NAME;
    }

    @ReactMethod
    public abstract void query(String str, Promise promise);

    @ReactMethod
    public abstract void removeListeners(double d);

    @ReactMethod
    public abstract void start(String str, Promise promise);
}
