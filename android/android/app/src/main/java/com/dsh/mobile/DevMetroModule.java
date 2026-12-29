package com.dsh.mobile;

import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.ReadableArray;
import com.facebook.react.bridge.ReadableMap;
import com.facebook.react.bridge.ReadableMapKeySetIterator;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

public final class DevMetroModule extends ReactContextBaseJavaModule {
    public DevMetroModule(ReactApplicationContext context) {
        super(context);
    }

    @Override
    public String getName() { return "DSHDevMetro"; }

    private static List<String> strings(ReadableMap options, String key) {
        List<String> values = new ArrayList<>();
        ReadableArray array = options.hasKey(key) ? options.getArray(key) : null;
        if (array != null) {
            for (int i = 0; i < array.size(); i++) {
                String value = array.getString(i);
                if (value != null && !value.isEmpty()) values.add(value);
            }
        }
        return values;
    }

    @ReactMethod
    public void save(ReadableMap options, Promise promise) {
        try {
            List<String> candidates = strings(options, "candidates");
            Map<String, String> headers = new LinkedHashMap<>();
            ReadableMap map = options.hasKey("headers") ? options.getMap("headers") : null;
            if (map != null) {
                ReadableMapKeySetIterator keys = map.keySetIterator();
                while (keys.hasNextKey()) {
                    String name = keys.nextKey();
                    String value = map.getString(name);
                    if (value != null) headers.put(name, value);
                }
            }
            DevMetroStartup.INSTANCE.save(getReactApplicationContext(), candidates, headers, strings(options, "direct"));
            promise.resolve(null);
        } catch (Exception e) {
            promise.reject("dev_metro_save_failed", e.getMessage(), e);
        }
    }

    @ReactMethod
    public void status(Promise promise) {
        promise.resolve(DevMetroStartup.INSTANCE.snapshot(getReactApplicationContext()));
    }
}
