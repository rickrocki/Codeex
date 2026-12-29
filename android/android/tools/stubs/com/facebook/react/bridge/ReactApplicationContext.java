package com.facebook.react.bridge;

public class ReactApplicationContext extends android.content.ContextWrapper {
    ReactApplicationContext() { super(null); }
    public native android.app.Activity getCurrentActivity();
}
