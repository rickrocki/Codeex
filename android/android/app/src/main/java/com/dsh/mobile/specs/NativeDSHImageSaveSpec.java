package com.dsh.mobile.specs;

import com.facebook.react.bridge.ArrayBuffer;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.turbomodule.core.interfaces.TurboModule;


public abstract class NativeDSHImageSaveSpec extends ReactContextBaseJavaModule implements TurboModule {
    public static final String NAME = "DSHImageSave";

    public NativeDSHImageSaveSpec(ReactApplicationContext context) {
        super(context);
    }

    @Override
    public String getName() {
        return NAME;
    }

    @ReactMethod
    public abstract void saveImageBytes(ArrayBuffer arrayBuffer, String str, String str2, Promise promise);
}
