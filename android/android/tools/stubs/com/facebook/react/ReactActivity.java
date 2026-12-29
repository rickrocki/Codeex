package com.facebook.react;

public abstract class ReactActivity extends android.app.Activity {
    public abstract String getMainComponentName();
    public abstract ReactActivityDelegate createReactActivityDelegate();
}
