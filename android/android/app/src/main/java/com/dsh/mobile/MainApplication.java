package com.dsh.mobile;

import com.facebook.react.PackageList;
import com.facebook.react.ReactNativeApplicationEntryPoint;
import com.facebook.react.ReactPackage;
import com.facebook.react.modules.network.OkHttpClientProvider;
import java.util.ArrayList;

/**
 * Source reconstruction of native build 603.
 * ApplicationRuntime retains the release ReactHost and OTA implementation.
 */
public final class MainApplication extends ApplicationRuntime {
    @Override
    public void onCreate() {
        super.onCreate();
        StartupSurface.INSTANCE.applyTheme(this);
        OkHttpClientProvider.setOkHttpClientFactory(new MainApplication$onCreate$1(this));
        DevMetroStartup.INSTANCE.applyDevServerHost(this);
        EntryShortcuts.INSTANCE.refresh(this, EntryState.INSTANCE.read(this));
        ReactNativeApplicationEntryPoint.loadReactNative(this);
    }

    @Override
    public ArrayList<ReactPackage> createPackages() {
        ArrayList<ReactPackage> packages = new PackageList(this).getPackages();
        packages.add(new RestartPackage());
        packages.add(new KeyboardDockPackage());
        packages.add(new AppMetaPackage());
        packages.add(new DSHGoogleAuthPackage());
        packages.add(new DSHTelegramLoginPackage());
        packages.add(new FrameTracePackage());
        packages.add(new KeepAlivePackage());
        packages.add(new OutboxPackage());
        packages.add(new SettledLogPackage());
        packages.add(new ScrollAnchorPackage());
        packages.add(new PreviewPackage());
        packages.add(new BrowserLauncherPackage());
        packages.add(new ExtensionLauncherPackage());
        packages.add(new ShareReceiverPackage());
        packages.add(new EntryPackage());
        packages.add(new FilePickerPackage());
        packages.add(new ShareOutPackage());
        packages.add(new OpenFilePackage());
        packages.add(new ImageSavePackage());
        packages.add(new RecentPhotoPackage());
        packages.add(new PhotoPrepPackage());
        packages.add(new AudioRecorderPackage());
        packages.add(new VoiceOnDevicePackage());
        packages.add(new MediaPlayerPackage());
        packages.add(new SpeakPackage());
        packages.add(new DSHVoiceNotePackage());
        packages.add(new QRCodePackage());
        packages.add(new QrScanPackage());
        packages.add(new QrEncodePackage());
        packages.add(new NetProbePackage());
        packages.add(new LanDiscoveryPackage());
        packages.add(new NetSchedulerPackage());
        packages.add(new CadencePackage());
        packages.add(new TailcatPackage());
        packages.add(new P2PPackage());
        packages.add(new MqttBridgePackage());
        packages.add(new DevMetroPackage());
        packages.add(new SystemBackPackage());
        packages.add(new ThemeRevealPackage());
        packages.add(new StartupPackage());
        packages.add(new OrientationPackage());
        packages.add(new KeepScreenOnPackage());
        packages.add(new KeyboardPackage());
        packages.add(new FoldPackage());
        packages.add(new HapticPackage());
        packages.add(new CipherPackage());
        packages.add(new DownloaderPackage());
        packages.add(new DSHUploadPackage());
        packages.add(new DSHFontsPackage());
        packages.add(new StreamPackage());
        packages.add(new CompositionPackage());
        packages.add(new TextSelectionClearPackage());
        ChannelPackagesKt.addChannelPackages(packages);
        packages.add(new DevSupportPackage());
        packages.add(new DebugProfilerPackage());
        return packages;
    }
}
