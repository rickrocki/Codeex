package com.dsh.mobile;

import com.facebook.react.ReactPackage;
import com.facebook.react.bridge.NativeModule;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.uimanager.ViewManager;
import java.util.Collections;
import java.util.List;
import java.util.Objects;

public final class TextSelectionClearPackage implements ReactPackage {
    @Override
    public List<NativeModule> createNativeModules(ReactApplicationContext context) {
        return Collections.singletonList(new TextSelectionClearModule(Objects.requireNonNull(context)));
    }

    @Override
    public List<ViewManager<?, ?>> createViewManagers(ReactApplicationContext context) {
        Objects.requireNonNull(context);
        return Collections.emptyList();
    }

    @Override
    public NativeModule getModule(String name, ReactApplicationContext context) {
        return ReactPackage.super.getModule(name, context);
    }
}
