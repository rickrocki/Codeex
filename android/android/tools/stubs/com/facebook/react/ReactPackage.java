package com.facebook.react;


import com.facebook.react.bridge.NativeModule;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.uimanager.ViewManager;
import java.util.List;

// Signature class used only by javac and D8. See smali/com/facebook/react/ReactPackage.smali.
public interface ReactPackage {
    List<NativeModule> createNativeModules(ReactApplicationContext context);
    List<ViewManager<?, ?>> createViewManagers(ReactApplicationContext context);
    default NativeModule getModule(String name, ReactApplicationContext context) { return null; }
}
