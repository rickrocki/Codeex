package com.dsh.mobile;

import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import dev.dshmobile.tailcat.dshmobile.Dshmobile;


public final class TailcatModule extends ReactContextBaseJavaModule {

    public TailcatModule(ReactApplicationContext context) {
        super(context);
        context.getClass();
    }

    @ReactMethod
    public final void diagnose(double d, Promise promise) {
        promise.getClass();
        try {
            promise.resolve(TailcatTunnels.INSTANCE.diagnose((long) d));
        } catch (Throwable th) {
            promise.reject("tunnel_diagnose_failed", th);
        }
    }

    @Override
    public String getName() {
        return "DSHTailcat";
    }

    @ReactMethod(isBlockingSynchronousMethod = true)
    public final String newClientKey() {
        String strNewClientKey = Dshmobile.newClientKey();
        strNewClientKey.getClass();
        return strNewClientKey;
    }

    @ReactMethod
    public final void path(double d, Promise promise) {
        promise.getClass();
        try {
            promise.resolve(TailcatTunnels.INSTANCE.path((long) d));
        } catch (Throwable th) {
            promise.reject("tunnel_path_failed", th);
        }
    }

    @ReactMethod(isBlockingSynchronousMethod = true)
    public final String publicKey(String str) {
        str.getClass();
        String strPublicKey = Dshmobile.publicKey(str);
        strPublicKey.getClass();
        return strPublicKey;
    }

    @ReactMethod(isBlockingSynchronousMethod = true)
    public final String start(String str, String str2, double d) {
        str.getClass();
        str2.getClass();
        return TailcatTunnels.INSTANCE.start(str, str2, (int) d);
    }

    @ReactMethod(isBlockingSynchronousMethod = true)
    public final double stop(double d) {
        return TailcatTunnels.INSTANCE.stop((long) d);
    }
}
