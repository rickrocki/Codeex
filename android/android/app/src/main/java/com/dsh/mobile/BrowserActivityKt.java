package com.dsh.mobile;

import android.os.Build;
import android.view.Window;


public final class BrowserActivityKt {

    public static void access$transparentBrowserSystemBars(Window window) {
        transparentBrowserSystemBars(window);
    }

    @SuppressWarnings("deprecation")
    private static void transparentBrowserSystemBars(Window window) {
        if (Build.VERSION.SDK_INT >= 35) {
            return;
        }
        window.setStatusBarColor(0);
        window.setNavigationBarColor(0);
    }
}
