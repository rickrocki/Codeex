package com.dsh.mobile;

import com.facebook.react.ReactPackage;
import java.util.List;

public final class ChannelPackagesKt {
    private ChannelPackagesKt() {}

    public static void addChannelPackages(List<ReactPackage> packages) {
        packages.add(new InstallerPackage());
    }
}
