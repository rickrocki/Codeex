package com.dsh.mobile.specs;

import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.turbomodule.core.interfaces.TurboModule;


public abstract class NativeDSHSettledLogSpec extends ReactContextBaseJavaModule implements TurboModule {
    public static final String NAME = "DSHSettledLog";

    public NativeDSHSettledLogSpec(ReactApplicationContext context) {
        super(context);
    }

    @ReactMethod
    public abstract void append(String str, String str2, String str3, double d, boolean z);

    @ReactMethod
    public abstract void clear(String str, String str2);

    @ReactMethod
    public abstract void drain(String str, String str2, Promise promise);

    @Override
    public String getName() {
        return NAME;
    }
}
