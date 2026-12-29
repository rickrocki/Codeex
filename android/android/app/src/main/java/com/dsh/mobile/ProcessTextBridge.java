package com.dsh.mobile;


public final class ProcessTextBridge {
    public static final ProcessTextBridge INSTANCE = new ProcessTextBridge();
    private static volatile String pending = "";

    private ProcessTextBridge() {
    }

    public final void offer(String str) {
        str.getClass();
        if (str.length() == 0) {
            return;
        }
        pending = str;
        EntryModule.Companion.announce$com_dsh_mobile_app_directRelease();
    }

    public final String take() {
        String str = pending;
        pending = "";
        return str;
    }
}
