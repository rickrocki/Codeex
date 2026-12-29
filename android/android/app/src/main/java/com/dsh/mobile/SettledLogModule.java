package com.dsh.mobile;

import android.content.Context;
import com.dsh.mobile.specs.NativeDSHSettledLogSpec;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;


public final class SettledLogModule extends ReactContextBaseJavaModule {

    public SettledLogModule(ReactApplicationContext context) {
        super(context);
        context.getClass();
        SettledLogStore settledLogStore = SettledLogStore.INSTANCE;
        Context applicationContext = context.getApplicationContext();
        applicationContext.getClass();
        settledLogStore.install(applicationContext);
    }

    @ReactMethod
    public final void append(String str, String str2, String str3, double d, boolean z) {
        str.getClass();
        str2.getClass();
        str3.getClass();
        SettledLogStore.INSTANCE.append(str, str2, str3, (long) d, z);
    }

    @ReactMethod
    public final void clear(String str, String str2) {
        str.getClass();
        str2.getClass();
        SettledLogStore.INSTANCE.clear(str, str2);
    }

    @ReactMethod
    public final void drain(String str, String str2, Promise promise) {
        str.getClass();
        str2.getClass();
        promise.getClass();
        SettledLogStore.INSTANCE.drain(str, str2, promise);
    }

    @Override
    public String getName() {
        return NativeDSHSettledLogSpec.NAME;
    }
}
