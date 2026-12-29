package com.dsh.mobile;

import android.os.Build;
import android.view.Window;


public final class MainActivityKt {

    public static void access$transparentSystemBars(Window window) {
        transparentSystemBars(window);
    }

    @SuppressWarnings("deprecation")
    private static void transparentSystemBars(Window window) {
        if (Build.VERSION.SDK_INT >= 35) {
            return;
        }
        window.setStatusBarColor(0);
        window.setNavigationBarColor(0);
    }
}
