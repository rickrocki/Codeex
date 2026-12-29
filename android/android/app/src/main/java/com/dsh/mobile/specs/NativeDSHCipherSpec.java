package com.dsh.mobile.specs;

import com.facebook.react.bridge.ArrayBuffer;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.ReadableMap;
import com.facebook.react.turbomodule.core.interfaces.TurboModule;


public abstract class NativeDSHCipherSpec extends ReactContextBaseJavaModule implements TurboModule {
    public static final String NAME = "DSHCipher";

    public NativeDSHCipherSpec(ReactApplicationContext context) {
        super(context);
    }

    @ReactMethod
    public abstract void encodeText(ReadableMap readableMap, Promise promise);

    @Override
    public String getName() {
        return NAME;
    }

    @ReactMethod
    public abstract void openDown(ReadableMap readableMap, Promise promise);

    @ReactMethod
    public abstract void openFile(ReadableMap readableMap, Promise promise);

    @ReactMethod(isBlockingSynchronousMethod = true)
    public abstract ArrayBuffer randomBytes(double d);

    @ReactMethod
    public abstract void sealUp(ReadableMap readableMap, Promise promise);
}
