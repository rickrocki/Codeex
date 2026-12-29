package com.dsh.mobile;


import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import com.facebook.react.ReactPackage;
import com.facebook.react.bridge.*;
import com.facebook.react.modules.network.OkHttpClientFactory;
import java.util.ArrayList;
import java.util.List;

// Compile-time signatures only. Their actual implementations are assembled from smali.
abstract class ApplicationRuntime extends android.app.Application {
    public abstract ArrayList<ReactPackage> createPackages();
}
class StartupSurface {
    static StartupSurface INSTANCE;
    native void show(Activity a);
    native void applyTheme(Context context);
}
class SystemBars { static native void apply(MainActivity activity, StartupSurface surface); }
class MainApplication$onCreate$1 implements OkHttpClientFactory { MainApplication$onCreate$1(MainApplication app) {} }
class DevMetroStartup {
    static DevMetroStartup INSTANCE;
    native void applyDevServerHost(Context context);
    native boolean skipDevSupport(Context c);
    native void setSkipDevSupport(Context c, boolean skip);
    native void save(Context c, List<String> candidates, java.util.Map<String,String> headers, List<String> direct);
    native WritableMap snapshot(Context c);
}
class SettledLogStore {
    static SettledLogStore INSTANCE;
    native void install(Context c);
    native void append(String a, String b, String c, long seq, boolean terminal);
    native void clear(String a, String b);
    native void drain(String a, String b, Promise promise);
}
class TailcatTunnels {
    static TailcatTunnels INSTANCE;
    native String diagnose(long id);
    native String path(long id);
    native String start(String a, String b, int c);
    native int stop(long id);
}
class EntryModule implements NativeModule { EntryModule(ReactApplicationContext context) {} public native String getName();
    static Companion Companion;
    static class Companion { native void announce$com_dsh_mobile_app_directRelease(); }
}
class EntryState { static EntryState INSTANCE; static class Snapshot {} native Snapshot read(Context context); }
class EntryShortcuts { static EntryShortcuts INSTANCE; native void refresh(Context context, EntryState.Snapshot s); }
class EntryBridge { static EntryBridge INSTANCE; native void receive(Intent i); }
class TelegramLoginBridge { static TelegramLoginBridge INSTANCE; native void receive(Intent i); }
class ShareReceiverModule implements NativeModule { ShareReceiverModule(ReactApplicationContext context) {} public native String getName(); static Companion Companion; static class Companion { native void receiveIntent(MainActivity a, Intent i); } }
class KeepAliveModule implements NativeModule { KeepAliveModule(ReactApplicationContext context) {} public native String getName(); static Companion Companion; static class Companion { native void handleNotificationIntent(Intent i); } }
class KeyboardDockModule implements NativeModule { KeyboardDockModule(ReactApplicationContext context) {} public native String getName();
    static Companion Companion;
    static class Companion { native void notifyWindowFocusGained(); native void notifyWindowFocusLost(); }
}
class KeyboardModule implements NativeModule { KeyboardModule(ReactApplicationContext context) {} public native String getName(); static Companion Companion; static class Companion { native boolean handleKeyEvent(android.view.KeyEvent e); } }
class OrientationModule implements NativeModule { OrientationModule(ReactApplicationContext context) {} public native String getName(); static Companion Companion; static class Companion { native void apply(Activity a); } }
class AppMetaModule implements NativeModule { AppMetaModule(ReactApplicationContext context) {} public native String getName(); }
class AudioRecorderModule implements NativeModule { AudioRecorderModule(ReactApplicationContext context) {} public native String getName(); }
class BrowserLauncherModule implements NativeModule { BrowserLauncherModule(ReactApplicationContext context) {} public native String getName(); }
class CadenceModule implements NativeModule { CadenceModule(ReactApplicationContext context) {} public native String getName(); }
class CipherModule implements NativeModule { CipherModule(ReactApplicationContext context) {} public native String getName(); }
class DSHFontsModule implements NativeModule { DSHFontsModule(ReactApplicationContext context) {} public native String getName(); }
class DSHGoogleAuthModule implements NativeModule { DSHGoogleAuthModule(ReactApplicationContext context) {} public native String getName(); }
class DSHOutboxModule implements NativeModule { DSHOutboxModule(ReactApplicationContext context) {} public native String getName(); }
class DSHTelegramLoginModule implements NativeModule { DSHTelegramLoginModule(ReactApplicationContext context) {} public native String getName(); }
class DSHUploadModule implements NativeModule { DSHUploadModule(ReactApplicationContext context) {} public native String getName(); }
class DSHVoiceNoteModule implements NativeModule { DSHVoiceNoteModule(ReactApplicationContext context) {} public native String getName(); }
class DebugProfilerModule implements NativeModule { DebugProfilerModule(ReactApplicationContext context) {} public native String getName(); }
class DownloaderModule implements NativeModule { DownloaderModule(ReactApplicationContext context) {} public native String getName(); }
class ExtensionLauncherModule implements NativeModule { ExtensionLauncherModule(ReactApplicationContext context) {} public native String getName(); }
class FilePickerModule implements NativeModule { FilePickerModule(ReactApplicationContext context) {} public native String getName(); }
class FoldModule implements NativeModule { FoldModule(ReactApplicationContext context) {} public native String getName(); }
class FrameTraceModule implements NativeModule { FrameTraceModule(ReactApplicationContext context) {} public native String getName(); }
class HapticModule implements NativeModule { HapticModule(ReactApplicationContext context) {} public native String getName(); }
class ImageSaveModule implements NativeModule { ImageSaveModule(ReactApplicationContext context) {} public native String getName(); }
class InstallerModule implements NativeModule { InstallerModule(ReactApplicationContext context) {} public native String getName(); }
class LanDiscoveryModule implements NativeModule { LanDiscoveryModule(ReactApplicationContext context) {} public native String getName(); }
class MediaPlayerModule implements NativeModule { MediaPlayerModule(ReactApplicationContext context) {} public native String getName(); }
class MqttBridgeModule implements NativeModule { MqttBridgeModule(ReactApplicationContext context) {} public native String getName(); }
class NetProbeModule implements NativeModule { NetProbeModule(ReactApplicationContext context) {} public native String getName(); }
class NetSchedulerModule implements NativeModule { NetSchedulerModule(ReactApplicationContext context) {} public native String getName(); }
class OpenFileModule implements NativeModule { OpenFileModule(ReactApplicationContext context) {} public native String getName(); }
class P2PModule implements NativeModule { P2PModule(ReactApplicationContext context) {} public native String getName(); }
class PhotoPrepModule implements NativeModule { PhotoPrepModule(ReactApplicationContext context) {} public native String getName(); }
class PreviewModule implements NativeModule { PreviewModule(ReactApplicationContext context) {} public native String getName(); }
class QRCodeModule implements NativeModule { QRCodeModule(ReactApplicationContext context) {} public native String getName(); }
class QrEncodeModule implements NativeModule { QrEncodeModule(ReactApplicationContext context) {} public native String getName(); }
class QrScanModule implements NativeModule { QrScanModule(ReactApplicationContext context) {} public native String getName(); }
class RecentPhotoModule implements NativeModule { RecentPhotoModule(ReactApplicationContext context) {} public native String getName(); }
class RestartModule implements NativeModule { RestartModule(ReactApplicationContext context) {} public native String getName(); }
class ScrollAnchorModule implements NativeModule { ScrollAnchorModule(ReactApplicationContext context) {} public native String getName(); }
class ShareOutModule implements NativeModule { ShareOutModule(ReactApplicationContext context) {} public native String getName(); }
class SpeakModule implements NativeModule { SpeakModule(ReactApplicationContext context) {} public native String getName(); }
class StartupModule implements NativeModule { StartupModule(ReactApplicationContext context) {} public native String getName(); }
class StreamModule implements NativeModule { StreamModule(ReactApplicationContext context) {} public native String getName(); }
class SystemBackModule implements NativeModule { SystemBackModule(ReactApplicationContext context) {} public native String getName(); }
class TextSelectionClearModule implements NativeModule { TextSelectionClearModule(ReactApplicationContext context) {} public native String getName(); }
class ThemeRevealModule implements NativeModule { ThemeRevealModule(ReactApplicationContext context) {} public native String getName(); }
class VoiceOnDeviceModule implements NativeModule { VoiceOnDeviceModule(ReactApplicationContext context) {} public native String getName(); }
