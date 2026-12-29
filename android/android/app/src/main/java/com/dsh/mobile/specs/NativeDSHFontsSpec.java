package com.dsh.mobile.specs;

import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.turbomodule.core.interfaces.TurboModule;


public abstract class NativeDSHFontsSpec extends ReactContextBaseJavaModule implements TurboModule {
    public static final String NAME = "DSHFonts";

    public NativeDSHFontsSpec(ReactApplicationContext context) {
        super(context);
    }

    @Override
    public String getName() {
        return NAME;
    }

    @ReactMethod
    public abstract void list(Promise promise);
}
