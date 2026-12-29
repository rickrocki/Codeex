package com.dsh.mobile;

import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import java.util.Collections;
import java.util.Map;


public final class DevSupportModule extends ReactContextBaseJavaModule {

    public DevSupportModule(ReactApplicationContext context) {
        super(context);
        context.getClass();
    }

    @Override
    public Map<String, Object> getConstants() {
        DevMetroStartup devMetroStartup = DevMetroStartup.INSTANCE;
        ReactApplicationContext context = getReactApplicationContext();
        context.getClass();
        Map<String, Object> mapSingletonMap = Collections.singletonMap("skipDevSupport", Boolean.valueOf(devMetroStartup.skipDevSupport(context)));
        mapSingletonMap.getClass();
        return mapSingletonMap;
    }

    @Override
    public String getName() {
        return "DSHDevSupport";
    }

    @ReactMethod
    public final void setSkipDevSupport(boolean z, Promise promise) {
        promise.getClass();
        try {
            DevMetroStartup devMetroStartup = DevMetroStartup.INSTANCE;
            ReactApplicationContext context = getReactApplicationContext();
            context.getClass();
            devMetroStartup.setSkipDevSupport(context, z);
            promise.resolve(null);
        } catch (Exception e) {
            promise.reject("dev_support_set_failed", e.getMessage(), e);
        }
    }
}
