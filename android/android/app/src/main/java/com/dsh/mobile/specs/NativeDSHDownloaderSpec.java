package com.dsh.mobile.specs;

import com.facebook.react.bridge.ArrayBuffer;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.ReadableArray;
import com.facebook.react.turbomodule.core.interfaces.TurboModule;


public abstract class NativeDSHDownloaderSpec extends ReactContextBaseJavaModule implements TurboModule {
    public static final String NAME = "DSHDownloader";

    public NativeDSHDownloaderSpec(ReactApplicationContext context) {
        super(context);
    }

    @ReactMethod
    public abstract void addListener(String str);

    @ReactMethod
    public abstract void cancel(String str);

    @ReactMethod
    public abstract void concatParts(ReadableArray readableArray, String str, Promise promise);

    @ReactMethod
    public abstract void copyFile(String str, String str2, Promise promise);

    @Override
    public String getName() {
        return NAME;
    }

    @ReactMethod
    public abstract void listPending(Promise promise);

    @ReactMethod(isBlockingSynchronousMethod = true)
    public abstract ArrayBuffer readSliceBytes(String str, double d, double d2);

    @ReactMethod
    public abstract void removeListeners(double d);

    @ReactMethod
    public abstract void start(String str, Promise promise);

    @ReactMethod
    public abstract void writeBytes(ArrayBuffer arrayBuffer, String str, Promise promise);
}
