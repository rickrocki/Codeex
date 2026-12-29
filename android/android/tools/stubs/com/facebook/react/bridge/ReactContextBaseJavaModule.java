package com.facebook.react.bridge;

public abstract class ReactContextBaseJavaModule implements NativeModule {
    public ReactContextBaseJavaModule(ReactApplicationContext context) {}
    public native ReactApplicationContext getReactApplicationContext();
    public native java.util.Map<String,Object> getConstants();
}
