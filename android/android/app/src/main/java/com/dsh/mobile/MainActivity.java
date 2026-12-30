package com.dsh.mobile;

import android.content.Intent;
import android.content.res.Configuration;
import android.os.Bundle;
import android.view.KeyEvent;
import com.facebook.react.ReactActivity;
import com.facebook.react.ReactActivityDelegate;
import com.facebook.react.defaults.DefaultReactActivityDelegate;

public final class MainActivity extends ReactActivity {
    @Override
    public String getMainComponentName() {
        return "DshApp";
    }

    @Override
    public ReactActivityDelegate createReactActivityDelegate() {
        return new DefaultReactActivityDelegate(this, getMainComponentName());
    }

    @Override
    public void onCreate(Bundle state) {
        OrientationModule.Companion.apply(this);
        ShareReceiverModule.Companion.receiveIntent(this, getIntent());
        EntryBridge.INSTANCE.receive(getIntent());
        super.onCreate(state);
        new NoticeGlass(getWindow().getDecorView());
        StartupSurface surface = StartupSurface.INSTANCE;
        surface.show(this);
        SystemBars.apply(this, surface);
    }

    @Override
    public void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        KeepAliveModule.Companion.handleNotificationIntent(intent);
        ShareReceiverModule.Companion.receiveIntent(this, intent);
        EntryBridge.INSTANCE.receive(intent);
        TelegramLoginBridge.INSTANCE.receive(intent);
    }

    @Override
    public void onWindowFocusChanged(boolean focused) {
        super.onWindowFocusChanged(focused);
        if (focused) KeyboardDockModule.Companion.notifyWindowFocusGained();
        else KeyboardDockModule.Companion.notifyWindowFocusLost();
    }

    @Override
    public boolean dispatchKeyEvent(KeyEvent event) {
        return KeyboardModule.Companion.handleKeyEvent(event) || super.dispatchKeyEvent(event);
    }

    @Override
    public void onConfigurationChanged(Configuration configuration) {
        super.onConfigurationChanged(configuration);
        OrientationModule.Companion.apply(this);
    }
}
