.class public abstract Lcom/facebook/react/devsupport/DevSupportManagerBase;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/devsupport/interfaces/DevSupportManager;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/devsupport/DevSupportManagerBase$Companion;,
        Lcom/facebook/react/devsupport/DevSupportManagerBase$WhenMappings;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/facebook/react/devsupport/DevSupportManagerBase$Companion;

.field private static final EXOPACKAGE_LOCATION_FORMAT:Ljava/lang/String; = "/data/local/tmp/exopackage/%s//secondary-dex"

.field private static final JAVA_ERROR_COOKIE:I = -0x1

.field private static final JSEXCEPTION_ERROR_COOKIE:I = -0x1

.field private static final RELOAD_APP_ACTION_SUFFIX:Ljava/lang/String; = ".RELOAD_APP_ACTION"


# instance fields
.field private final applicationContext:Landroid/content/Context;

.field private bundleFilePath:Ljava/lang/String;

.field private currentReactContext:Lcom/facebook/react/bridge/ReactContext;

.field private final customDevOptions:Ljava/util/LinkedHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/LinkedHashMap<",
            "Ljava/lang/String;",
            "Lcom/facebook/react/devsupport/interfaces/DevOptionHandler;",
            ">;"
        }
    .end annotation
.end field

.field private final customPackagerCommandHandlers:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/facebook/react/packagerconnection/RequestHandler;",
            ">;"
        }
    .end annotation
.end field

.field private debugOverlayController:Lcom/facebook/react/devsupport/DebugOverlayController;

.field private final defaultJSExceptionHandler:Lcom/facebook/react/bridge/DefaultJSExceptionHandler;

.field private final devBundleDownloadListener:Lcom/facebook/react/devsupport/interfaces/DevBundleDownloadListener;

.field private devLoadingViewManager:Lcom/facebook/react/devsupport/interfaces/DevLoadingViewManager;

.field private devLoadingViewVisible:Z

.field private devMenuEnabled:Z

.field private devOptionsDialog:Landroid/app/AlertDialog;

.field private final devServerHelper:Lcom/facebook/react/devsupport/DevServerHelper;

.field private final devSettings:Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;

.field private final errorCustomizers:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lcom/facebook/react/devsupport/interfaces/ErrorCustomizer;",
            ">;"
        }
    .end annotation
.end field

.field private isDevSupportEnabled:Z

.field private isPackagerConnected:Z

.field private isReceiverRegistered:Z

.field private isShakeDetectorStarted:Z

.field private jsAppBundleName:Ljava/lang/String;

.field private final jsBundleDownloadedFile:Ljava/io/File;

.field private keyboardShortcutsEnabled:Z

.field private lastErrorCookie:I

.field private lastErrorStack:[Lcom/facebook/react/devsupport/interfaces/StackFrame;

.field private lastErrorTitle:Ljava/lang/String;

.field private lastErrorType:Lcom/facebook/react/devsupport/interfaces/ErrorType;

.field private packagerLocationCustomizer:Lcom/facebook/react/devsupport/interfaces/DevSupportManager$PackagerLocationCustomizer;

.field private pausedInDebuggerOverlayManager:Lcom/facebook/react/devsupport/interfaces/PausedInDebuggerOverlayManager;

.field private perfMonitorInitialized:Z

.field private perfMonitorOverlayManager:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;

.field private final reactInstanceDevHelper:Lcom/facebook/react/devsupport/ReactInstanceDevHelper;

.field private final redBoxHandler:Lcom/facebook/react/devsupport/interfaces/RedBoxHandler;

.field private redBoxSurfaceDelegate:Lcom/facebook/react/common/SurfaceDelegate;

.field private final reloadAppBroadcastReceiver:Landroid/content/BroadcastReceiver;

.field private final shakeDetector:Lcom/facebook/react/common/ShakeDetector;

.field private shakeGestureEnabled:Z

.field private final surfaceDelegateFactory:Lcom/facebook/react/common/SurfaceDelegateFactory;

.field private tracingStateProvider:Lcom/facebook/react/devsupport/inspector/TracingStateProvider;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/devsupport/DevSupportManagerBase$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/devsupport/DevSupportManagerBase$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->Companion:Lcom/facebook/react/devsupport/DevSupportManagerBase$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Landroid/content/Context;Lcom/facebook/react/devsupport/ReactInstanceDevHelper;Ljava/lang/String;ZLcom/facebook/react/devsupport/interfaces/RedBoxHandler;Lcom/facebook/react/devsupport/interfaces/DevBundleDownloadListener;ILjava/util/Map;Lcom/facebook/react/common/SurfaceDelegateFactory;Lcom/facebook/react/devsupport/interfaces/DevLoadingViewManager;Lcom/facebook/react/devsupport/interfaces/PausedInDebuggerOverlayManager;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            "Lcom/facebook/react/devsupport/ReactInstanceDevHelper;",
            "Ljava/lang/String;",
            "Z",
            "Lcom/facebook/react/devsupport/interfaces/RedBoxHandler;",
            "Lcom/facebook/react/devsupport/interfaces/DevBundleDownloadListener;",
            "I",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "+",
            "Lcom/facebook/react/packagerconnection/RequestHandler;",
            ">;",
            "Lcom/facebook/react/common/SurfaceDelegateFactory;",
            "Lcom/facebook/react/devsupport/interfaces/DevLoadingViewManager;",
            "Lcom/facebook/react/devsupport/interfaces/PausedInDebuggerOverlayManager;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->applicationContext:Landroid/content/Context;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->reactInstanceDevHelper:Lcom/facebook/react/devsupport/ReactInstanceDevHelper;

    .line 13
    .line 14
    iput-object p3, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->jsAppBundleName:Ljava/lang/String;

    .line 15
    .line 16
    iput-object p5, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->redBoxHandler:Lcom/facebook/react/devsupport/interfaces/RedBoxHandler;

    .line 17
    .line 18
    iput-object p6, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devBundleDownloadListener:Lcom/facebook/react/devsupport/interfaces/DevBundleDownloadListener;

    .line 19
    .line 20
    iput-object p8, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->customPackagerCommandHandlers:Ljava/util/Map;

    .line 21
    .line 22
    iput-object p9, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->surfaceDelegateFactory:Lcom/facebook/react/common/SurfaceDelegateFactory;

    .line 23
    .line 24
    iput-object p10, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devLoadingViewManager:Lcom/facebook/react/devsupport/interfaces/DevLoadingViewManager;

    .line 25
    .line 26
    iput-object p11, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->pausedInDebuggerOverlayManager:Lcom/facebook/react/devsupport/interfaces/PausedInDebuggerOverlayManager;

    .line 27
    .line 28
    new-instance p3, Lcom/facebook/react/devsupport/DevInternalSettings;

    .line 29
    .line 30
    new-instance p5, Lcom/facebook/react/devsupport/DevSupportManagerBase$devSettings$1;

    .line 31
    .line 32
    invoke-direct {p5, p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase$devSettings$1;-><init>(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V

    .line 33
    .line 34
    .line 35
    invoke-direct {p3, p1, p5}, Lcom/facebook/react/devsupport/DevInternalSettings;-><init>(Landroid/content/Context;Lcom/facebook/react/devsupport/DevInternalSettings$Listener;)V

    .line 36
    .line 37
    .line 38
    iput-object p3, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devSettings:Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;

    .line 39
    .line 40
    const/4 p5, 0x1

    .line 41
    iput-boolean p5, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->shakeGestureEnabled:Z

    .line 42
    .line 43
    new-instance p6, Lcom/facebook/react/devsupport/DevServerHelper;

    .line 44
    .line 45
    invoke-interface {p3}, Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;->getPackagerConnectionSettings()Lcom/facebook/react/packagerconnection/PackagerConnectionSettings;

    .line 46
    .line 47
    .line 48
    move-result-object p8

    .line 49
    invoke-direct {p6, p3, p1, p8}, Lcom/facebook/react/devsupport/DevServerHelper;-><init>(Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;Landroid/content/Context;Lcom/facebook/react/packagerconnection/PackagerConnectionSettings;)V

    .line 50
    .line 51
    .line 52
    iput-object p6, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devServerHelper:Lcom/facebook/react/devsupport/DevServerHelper;

    .line 53
    .line 54
    new-instance p3, Lcom/facebook/react/common/ShakeDetector;

    .line 55
    .line 56
    new-instance p6, Lle0;

    .line 57
    .line 58
    invoke-direct {p6, p0}, Lle0;-><init>(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V

    .line 59
    .line 60
    .line 61
    invoke-direct {p3, p6, p7}, Lcom/facebook/react/common/ShakeDetector;-><init>(Lcom/facebook/react/common/ShakeDetector$ShakeListener;I)V

    .line 62
    .line 63
    .line 64
    iput-object p3, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->shakeDetector:Lcom/facebook/react/common/ShakeDetector;

    .line 65
    .line 66
    new-instance p3, Lcom/facebook/react/devsupport/DevSupportManagerBase$reloadAppBroadcastReceiver$1;

    .line 67
    .line 68
    invoke-direct {p3, p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase$reloadAppBroadcastReceiver$1;-><init>(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V

    .line 69
    .line 70
    .line 71
    iput-object p3, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->reloadAppBroadcastReceiver:Landroid/content/BroadcastReceiver;

    .line 72
    .line 73
    new-instance p3, Ljava/util/LinkedHashMap;

    .line 74
    .line 75
    invoke-direct {p3}, Ljava/util/LinkedHashMap;-><init>()V

    .line 76
    .line 77
    .line 78
    iput-object p3, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->customDevOptions:Ljava/util/LinkedHashMap;

    .line 79
    .line 80
    new-instance p3, Lcom/facebook/react/bridge/DefaultJSExceptionHandler;

    .line 81
    .line 82
    invoke-direct {p3}, Lcom/facebook/react/bridge/DefaultJSExceptionHandler;-><init>()V

    .line 83
    .line 84
    .line 85
    iput-object p3, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->defaultJSExceptionHandler:Lcom/facebook/react/bridge/DefaultJSExceptionHandler;

    .line 86
    .line 87
    new-instance p3, Ljava/util/ArrayList;

    .line 88
    .line 89
    invoke-direct {p3}, Ljava/util/ArrayList;-><init>()V

    .line 90
    .line 91
    .line 92
    iput-object p3, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->errorCustomizers:Ljava/util/List;

    .line 93
    .line 94
    iput-boolean p5, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->keyboardShortcutsEnabled:Z

    .line 95
    .line 96
    iput-boolean p5, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devMenuEnabled:Z

    .line 97
    .line 98
    invoke-virtual {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->getUniqueTag()Ljava/lang/String;

    .line 99
    .line 100
    .line 101
    move-result-object p3

    .line 102
    const-string p5, "ReactNativeDevBundle.js"

    .line 103
    .line 104
    invoke-static {p3, p5}, Lo50;->x(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 105
    .line 106
    .line 107
    move-result-object p3

    .line 108
    new-instance p5, Ljava/io/File;

    .line 109
    .line 110
    invoke-virtual {p1}, Landroid/content/Context;->getFilesDir()Ljava/io/File;

    .line 111
    .line 112
    .line 113
    move-result-object p1

    .line 114
    invoke-direct {p5, p1, p3}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 115
    .line 116
    .line 117
    iput-object p5, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->jsBundleDownloadedFile:Ljava/io/File;

    .line 118
    .line 119
    invoke-virtual {p0, p4}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->setDevSupportEnabled(Z)V

    .line 120
    .line 121
    .line 122
    iget-object p1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devLoadingViewManager:Lcom/facebook/react/devsupport/interfaces/DevLoadingViewManager;

    .line 123
    .line 124
    if-nez p1, :cond_0

    .line 125
    .line 126
    new-instance p1, Lcom/facebook/react/devsupport/DefaultDevLoadingViewImplementation;

    .line 127
    .line 128
    invoke-direct {p1, p2}, Lcom/facebook/react/devsupport/DefaultDevLoadingViewImplementation;-><init>(Lcom/facebook/react/devsupport/ReactInstanceDevHelper;)V

    .line 129
    .line 130
    .line 131
    iput-object p1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devLoadingViewManager:Lcom/facebook/react/devsupport/interfaces/DevLoadingViewManager;

    .line 132
    .line 133
    :cond_0
    iget-object p1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->pausedInDebuggerOverlayManager:Lcom/facebook/react/devsupport/interfaces/PausedInDebuggerOverlayManager;

    .line 134
    .line 135
    if-nez p1, :cond_1

    .line 136
    .line 137
    new-instance p1, Lcom/facebook/react/devsupport/PausedInDebuggerOverlayDialogManager;

    .line 138
    .line 139
    new-instance p3, Lle0;

    .line 140
    .line 141
    invoke-direct {p3, p0}, Lle0;-><init>(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V

    .line 142
    .line 143
    .line 144
    invoke-direct {p1, p3}, Lcom/facebook/react/devsupport/PausedInDebuggerOverlayDialogManager;-><init>(Lkr2;)V

    .line 145
    .line 146
    .line 147
    iput-object p1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->pausedInDebuggerOverlayManager:Lcom/facebook/react/devsupport/interfaces/PausedInDebuggerOverlayManager;

    .line 148
    .line 149
    :cond_1
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeNewArchitectureFeatureFlags;->enableBridgelessArchitecture()Z

    .line 150
    .line 151
    .line 152
    move-result p1

    .line 153
    if-eqz p1, :cond_2

    .line 154
    .line 155
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->perfMonitorV2Enabled()Z

    .line 156
    .line 157
    .line 158
    move-result p1

    .line 159
    if-eqz p1, :cond_2

    .line 160
    .line 161
    instance-of p1, p2, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorDevHelper;

    .line 162
    .line 163
    if-eqz p1, :cond_2

    .line 164
    .line 165
    new-instance p1, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;

    .line 166
    .line 167
    check-cast p2, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorDevHelper;

    .line 168
    .line 169
    new-instance p3, Lia;

    .line 170
    .line 171
    const/16 p4, 0xc

    .line 172
    .line 173
    invoke-direct {p3, p0, p4}, Lia;-><init>(Ljava/lang/Object;B)V

    .line 174
    .line 175
    .line 176
    invoke-direct {p1, p2, p3}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;-><init>(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorDevHelper;Lsy0;)V

    .line 177
    .line 178
    .line 179
    iput-object p1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->perfMonitorOverlayManager:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;

    .line 180
    .line 181
    :cond_2
    return-void
.end method

.method public static synthetic A(Ljava/lang/Exception;Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->reportBundleLoadingFailure$lambda$0(Ljava/lang/Exception;Lcom/facebook/react/devsupport/DevSupportManagerBase;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final _init_$lambda$0(Lcom/facebook/react/devsupport/DevSupportManagerBase;)Landroid/content/Context;
    .locals 1

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->reactInstanceDevHelper:Lcom/facebook/react/devsupport/ReactInstanceDevHelper;

    .line 2
    .line 3
    invoke-interface {p0}, Lcom/facebook/react/devsupport/ReactInstanceDevHelper;->getCurrentActivity()Landroid/app/Activity;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    invoke-virtual {p0}, Landroid/app/Activity;->isFinishing()Z

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    if-nez v0, :cond_0

    .line 14
    .line 15
    return-object p0

    .line 16
    :cond_0
    const/4 p0, 0x0

    .line 17
    return-object p0
.end method

.method private static final _init_$lambda$1(Lcom/facebook/react/devsupport/DevSupportManagerBase;)Ln13;
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;->PERFORMANCE:Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;->toString()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {p0, v0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->openDebugger(Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    sget-object p0, Ln13;->a:Ln13;

    .line 11
    .line 12
    return-object p0
.end method

.method public static synthetic a(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->showDevOptionsDialog$lambda$11(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getCustomPackagerCommandHandlers$p(Lcom/facebook/react/devsupport/DevSupportManagerBase;)Ljava/util/Map;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->customPackagerCommandHandlers:Ljava/util/Map;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getDevBundleDownloadListener$p(Lcom/facebook/react/devsupport/DevSupportManagerBase;)Lcom/facebook/react/devsupport/interfaces/DevBundleDownloadListener;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devBundleDownloadListener:Lcom/facebook/react/devsupport/interfaces/DevBundleDownloadListener;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getPerfMonitorOverlayManager$p(Lcom/facebook/react/devsupport/DevSupportManagerBase;)Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->perfMonitorOverlayManager:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$reportBundleLoadingFailure(Lcom/facebook/react/devsupport/DevSupportManagerBase;Ljava/lang/Exception;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->reportBundleLoadingFailure(Ljava/lang/Exception;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$safeGetDefaultTextColor(Lcom/facebook/react/devsupport/DevSupportManagerBase;Landroid/content/Context;)Landroid/content/res/ColorStateList;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->safeGetDefaultTextColor(Landroid/content/Context;)Landroid/content/res/ColorStateList;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$safeGetTextColorSecondary(Lcom/facebook/react/devsupport/DevSupportManagerBase;Landroid/content/Context;)Landroid/content/res/ColorStateList;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->safeGetTextColorSecondary(Landroid/content/Context;)Landroid/content/res/ColorStateList;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$setPackagerConnected$p(Lcom/facebook/react/devsupport/DevSupportManagerBase;Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->isPackagerConnected:Z

    .line 2
    .line 3
    return-void
.end method

.method public static synthetic b(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->showDevOptionsDialog$lambda$1(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic c(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->showDevOptionsDialog$lambda$3(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final compatRegisterReceiver(Landroid/content/Context;Landroid/content/BroadcastReceiver;Landroid/content/IntentFilter;Z)V
    .locals 1

    .line 1
    sget p0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 v0, 0x22

    .line 4
    .line 5
    if-lt p0, v0, :cond_1

    .line 6
    .line 7
    invoke-virtual {p1}, Landroid/content/Context;->getApplicationInfo()Landroid/content/pm/ApplicationInfo;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    iget p0, p0, Landroid/content/pm/ApplicationInfo;->targetSdkVersion:I

    .line 12
    .line 13
    if-lt p0, v0, :cond_1

    .line 14
    .line 15
    if-eqz p4, :cond_0

    .line 16
    .line 17
    const/4 p0, 0x2

    .line 18
    goto :goto_0

    .line 19
    :cond_0
    const/4 p0, 0x4

    .line 20
    :goto_0
    invoke-static {p1, p2, p3, p0}, Lk90;->n(Landroid/content/Context;Landroid/content/BroadcastReceiver;Landroid/content/IntentFilter;I)V

    .line 21
    .line 22
    .line 23
    return-void

    .line 24
    :cond_1
    invoke-virtual {p1, p2, p3}, Landroid/content/Context;->registerReceiver(Landroid/content/BroadcastReceiver;Landroid/content/IntentFilter;)Landroid/content/Intent;

    .line 25
    .line 26
    .line 27
    return-void
.end method

.method public static synthetic d(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->showDevOptionsDialog$lambda$9(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic e(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->showDevOptionsDialog$lambda$0(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic f(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->toggleElementInspector$lambda$0(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic g(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->shakeDetector$lambda$0(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final getJSExecutorDescription()Ljava/lang/String;
    .locals 0

    .line 1
    :try_start_0
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->reactInstanceDevHelper:Lcom/facebook/react/devsupport/ReactInstanceDevHelper;

    .line 2
    .line 3
    invoke-interface {p0}, Lcom/facebook/react/devsupport/ReactInstanceDevHelper;->getJavaScriptExecutorFactory()Lcom/facebook/react/bridge/JavaScriptExecutorFactory;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object p0
    :try_end_0
    .catch Ljava/lang/IllegalStateException; {:try_start_0 .. :try_end_0} :catch_0

    .line 11
    return-object p0

    .line 12
    :catch_0
    const/4 p0, 0x0

    .line 13
    return-object p0
.end method

.method public static synthetic h(Lcom/facebook/react/devsupport/DevSupportManagerBase;Lcom/facebook/react/devsupport/interfaces/PackagerStatusCallback;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->isPackagerRunning$lambda$0(Lcom/facebook/react/devsupport/DevSupportManagerBase;Lcom/facebook/react/devsupport/interfaces/PackagerStatusCallback;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final hideDevOptionsDialog()V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devOptionsDialog:Landroid/app/AlertDialog;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {v0}, Landroid/app/Dialog;->dismiss()V

    .line 6
    .line 7
    .line 8
    :cond_0
    const/4 v0, 0x0

    .line 9
    iput-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devOptionsDialog:Landroid/app/AlertDialog;

    .line 10
    .line 11
    return-void
.end method

.method public static synthetic i(Landroid/content/DialogInterface;ILandroid/view/KeyEvent;)Z
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->showDevOptionsDialog$lambda$16(Landroid/content/DialogInterface;ILandroid/view/KeyEvent;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private static final isPackagerRunning$lambda$0(Lcom/facebook/react/devsupport/DevSupportManagerBase;Lcom/facebook/react/devsupport/interfaces/PackagerStatusCallback;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devServerHelper:Lcom/facebook/react/devsupport/DevServerHelper;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/facebook/react/devsupport/DevServerHelper;->isPackagerRunning(Lcom/facebook/react/devsupport/interfaces/PackagerStatusCallback;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public static synthetic j(Lcom/facebook/react/devsupport/DevSupportManagerBase;)Landroid/content/Context;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->_init_$lambda$0(Lcom/facebook/react/devsupport/DevSupportManagerBase;)Landroid/content/Context;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic k(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->showDevOptionsDialog$lambda$7(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic l(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->showDevOptionsDialog$lambda$6(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final logJSException(Ljava/lang/Exception;)V
    .locals 4

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    const-string v2, "Exception in native call from JS"

    .line 8
    .line 9
    if-nez v1, :cond_0

    .line 10
    .line 11
    move-object v1, v2

    .line 12
    :cond_0
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 13
    .line 14
    .line 15
    invoke-virtual {p1}, Ljava/lang/Throwable;->getCause()Ljava/lang/Throwable;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    :goto_0
    if-eqz v1, :cond_1

    .line 20
    .line 21
    const-string v3, "\n\n"

    .line 22
    .line 23
    invoke-virtual {v0, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    invoke-virtual {v1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object v3

    .line 30
    invoke-virtual {v0, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    invoke-virtual {v1}, Ljava/lang/Throwable;->getCause()Ljava/lang/Throwable;

    .line 34
    .line 35
    .line 36
    move-result-object v1

    .line 37
    goto :goto_0

    .line 38
    :cond_1
    instance-of v1, p1, Lcom/facebook/react/common/JavascriptException;

    .line 39
    .line 40
    if-eqz v1, :cond_2

    .line 41
    .line 42
    const-string v0, "ReactNative"

    .line 43
    .line 44
    invoke-static {v0, v2, p1}, Lgq0;->h(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 45
    .line 46
    .line 47
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object p1

    .line 51
    const/4 v0, 0x0

    .line 52
    new-array v0, v0, [Lcom/facebook/react/devsupport/interfaces/StackFrame;

    .line 53
    .line 54
    const/4 v1, -0x1

    .line 55
    sget-object v2, Lcom/facebook/react/devsupport/interfaces/ErrorType;->JS:Lcom/facebook/react/devsupport/interfaces/ErrorType;

    .line 56
    .line 57
    invoke-direct {p0, p1, v0, v1, v2}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->showNewError(Ljava/lang/String;[Lcom/facebook/react/devsupport/interfaces/StackFrame;ILcom/facebook/react/devsupport/interfaces/ErrorType;)V

    .line 58
    .line 59
    .line 60
    return-void

    .line 61
    :cond_2
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 62
    .line 63
    .line 64
    move-result-object v0

    .line 65
    invoke-virtual {p0, v0, p1}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->showNewJavaError(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 66
    .line 67
    .line 68
    return-void
.end method

.method public static synthetic m(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->showDevOptionsDialog$lambda$10(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic n(Lcom/facebook/react/devsupport/DevSupportManagerBase;Ljava/lang/String;[Lcom/facebook/react/devsupport/interfaces/StackFrame;ILcom/facebook/react/devsupport/interfaces/ErrorType;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3, p4}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->showNewError$lambda$0(Lcom/facebook/react/devsupport/DevSupportManagerBase;Ljava/lang/String;[Lcom/facebook/react/devsupport/interfaces/StackFrame;ILcom/facebook/react/devsupport/interfaces/ErrorType;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic o(Lcom/facebook/react/devsupport/DevSupportManagerBase;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->_init_$lambda$1(Lcom/facebook/react/devsupport/DevSupportManagerBase;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic p(Lcom/facebook/react/devsupport/DevSupportManagerBase;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->showDevOptionsDialog$lambda$7$0(Lcom/facebook/react/devsupport/DevSupportManagerBase;Ljava/lang/String;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic q(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->showDevOptionsDialog$lambda$5(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic r(Lcom/facebook/react/devsupport/DevSupportManagerBase;Landroid/content/DialogInterface;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->showDevOptionsDialog$lambda$15(Lcom/facebook/react/devsupport/DevSupportManagerBase;Landroid/content/DialogInterface;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final reload()V
    .locals 4

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/UiThreadUtil;->assertOnUiThread()V

    .line 2
    .line 3
    .line 4
    iget-boolean v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->isDevSupportEnabled:Z

    .line 5
    .line 6
    iget-object v1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->debugOverlayController:Lcom/facebook/react/devsupport/DebugOverlayController;

    .line 7
    .line 8
    if-eqz v0, :cond_4

    .line 9
    .line 10
    if-eqz v1, :cond_0

    .line 11
    .line 12
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devSettings:Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;

    .line 13
    .line 14
    invoke-interface {v0}, Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;->isFpsDebugEnabled()Z

    .line 15
    .line 16
    .line 17
    move-result v0

    .line 18
    invoke-virtual {v1, v0}, Lcom/facebook/react/devsupport/DebugOverlayController;->setFpsDebugViewVisible(Z)V

    .line 19
    .line 20
    .line 21
    :cond_0
    iget-boolean v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->isShakeDetectorStarted:Z

    .line 22
    .line 23
    if-nez v0, :cond_1

    .line 24
    .line 25
    invoke-virtual {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->getShakeGestureEnabled()Z

    .line 26
    .line 27
    .line 28
    move-result v0

    .line 29
    if-eqz v0, :cond_1

    .line 30
    .line 31
    invoke-direct {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->startShakeDetector()V

    .line 32
    .line 33
    .line 34
    :cond_1
    iget-boolean v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->isReceiverRegistered:Z

    .line 35
    .line 36
    if-nez v0, :cond_2

    .line 37
    .line 38
    new-instance v0, Landroid/content/IntentFilter;

    .line 39
    .line 40
    invoke-direct {v0}, Landroid/content/IntentFilter;-><init>()V

    .line 41
    .line 42
    .line 43
    sget-object v1, Lcom/facebook/react/devsupport/DevSupportManagerBase;->Companion:Lcom/facebook/react/devsupport/DevSupportManagerBase$Companion;

    .line 44
    .line 45
    iget-object v2, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->applicationContext:Landroid/content/Context;

    .line 46
    .line 47
    invoke-static {v1, v2}, Lcom/facebook/react/devsupport/DevSupportManagerBase$Companion;->access$getReloadAppAction(Lcom/facebook/react/devsupport/DevSupportManagerBase$Companion;Landroid/content/Context;)Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object v1

    .line 51
    invoke-virtual {v0, v1}, Landroid/content/IntentFilter;->addAction(Ljava/lang/String;)V

    .line 52
    .line 53
    .line 54
    iget-object v1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->applicationContext:Landroid/content/Context;

    .line 55
    .line 56
    iget-object v2, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->reloadAppBroadcastReceiver:Landroid/content/BroadcastReceiver;

    .line 57
    .line 58
    const/4 v3, 0x1

    .line 59
    invoke-direct {p0, v1, v2, v0, v3}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->compatRegisterReceiver(Landroid/content/Context;Landroid/content/BroadcastReceiver;Landroid/content/IntentFilter;Z)V

    .line 60
    .line 61
    .line 62
    iput-boolean v3, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->isReceiverRegistered:Z

    .line 63
    .line 64
    :cond_2
    iget-boolean v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devLoadingViewVisible:Z

    .line 65
    .line 66
    if-eqz v0, :cond_3

    .line 67
    .line 68
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devLoadingViewManager:Lcom/facebook/react/devsupport/interfaces/DevLoadingViewManager;

    .line 69
    .line 70
    if-eqz v0, :cond_3

    .line 71
    .line 72
    const-string v1, "Reloading..."

    .line 73
    .line 74
    invoke-interface {v0, v1}, Lcom/facebook/react/devsupport/interfaces/DevLoadingViewManager;->showMessage(Ljava/lang/String;)V

    .line 75
    .line 76
    .line 77
    :cond_3
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devServerHelper:Lcom/facebook/react/devsupport/DevServerHelper;

    .line 78
    .line 79
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 80
    .line 81
    .line 82
    move-result-object v1

    .line 83
    invoke-virtual {v1}, Ljava/lang/Class;->getSimpleName()Ljava/lang/String;

    .line 84
    .line 85
    .line 86
    move-result-object v1

    .line 87
    new-instance v2, Lcom/facebook/react/devsupport/DevSupportManagerBase$reload$1;

    .line 88
    .line 89
    invoke-direct {v2, p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase$reload$1;-><init>(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V

    .line 90
    .line 91
    .line 92
    invoke-virtual {v0, v1, v2}, Lcom/facebook/react/devsupport/DevServerHelper;->openPackagerConnection(Ljava/lang/String;Lcom/facebook/react/devsupport/DevServerHelper$PackagerCommandListener;)V

    .line 93
    .line 94
    .line 95
    return-void

    .line 96
    :cond_4
    const/4 v0, 0x0

    .line 97
    if-eqz v1, :cond_5

    .line 98
    .line 99
    invoke-virtual {v1, v0}, Lcom/facebook/react/devsupport/DebugOverlayController;->setFpsDebugViewVisible(Z)V

    .line 100
    .line 101
    .line 102
    :cond_5
    iget-boolean v1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->isShakeDetectorStarted:Z

    .line 103
    .line 104
    if-eqz v1, :cond_6

    .line 105
    .line 106
    invoke-direct {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->stopShakeDetector()V

    .line 107
    .line 108
    .line 109
    :cond_6
    iget-boolean v1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->isReceiverRegistered:Z

    .line 110
    .line 111
    if-eqz v1, :cond_7

    .line 112
    .line 113
    iget-object v1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->applicationContext:Landroid/content/Context;

    .line 114
    .line 115
    iget-object v2, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->reloadAppBroadcastReceiver:Landroid/content/BroadcastReceiver;

    .line 116
    .line 117
    invoke-virtual {v1, v2}, Landroid/content/Context;->unregisterReceiver(Landroid/content/BroadcastReceiver;)V

    .line 118
    .line 119
    .line 120
    iput-boolean v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->isReceiverRegistered:Z

    .line 121
    .line 122
    :cond_7
    invoke-virtual {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->hideRedboxDialog()V

    .line 123
    .line 124
    .line 125
    invoke-direct {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->hideDevOptionsDialog()V

    .line 126
    .line 127
    .line 128
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devLoadingViewManager:Lcom/facebook/react/devsupport/interfaces/DevLoadingViewManager;

    .line 129
    .line 130
    if-eqz v0, :cond_8

    .line 131
    .line 132
    invoke-interface {v0}, Lcom/facebook/react/devsupport/interfaces/DevLoadingViewManager;->hide()V

    .line 133
    .line 134
    .line 135
    :cond_8
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->perfMonitorOverlayManager:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;

    .line 136
    .line 137
    if-eqz v0, :cond_9

    .line 138
    .line 139
    invoke-virtual {v0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->disable()V

    .line 140
    .line 141
    .line 142
    :cond_9
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devServerHelper:Lcom/facebook/react/devsupport/DevServerHelper;

    .line 143
    .line 144
    invoke-virtual {p0}, Lcom/facebook/react/devsupport/DevServerHelper;->closePackagerConnection()V

    .line 145
    .line 146
    .line 147
    return-void
.end method

.method private static final reloadSettings$lambda$0(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->reload()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final reportBundleLoadingFailure(Ljava/lang/Exception;)V
    .locals 2

    .line 1
    new-instance v0, Lv5;

    .line 2
    .line 3
    const/16 v1, 0x17

    .line 4
    .line 5
    invoke-direct {v0, p1, p0, v1}, Lv5;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 6
    .line 7
    .line 8
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method private static final reportBundleLoadingFailure$lambda$0(Ljava/lang/Exception;Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 2

    .line 1
    instance-of v0, p0, Lcom/facebook/react/common/DebugServerException;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-virtual {p1, v0, p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->showNewJavaError(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 10
    .line 11
    .line 12
    return-void

    .line 13
    :cond_0
    iget-object v0, p1, Lcom/facebook/react/devsupport/DevSupportManagerBase;->applicationContext:Landroid/content/Context;

    .line 14
    .line 15
    sget v1, Lcom/facebook/react/R$string;->catalyst_reload_error:I

    .line 16
    .line 17
    invoke-virtual {v0, v1}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    invoke-virtual {p1, v0, p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->showNewJavaError(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 22
    .line 23
    .line 24
    return-void
.end method

.method private final resetCurrentContext(Lcom/facebook/react/bridge/ReactContext;)V
    .locals 7

    .line 1
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->currentReactContext:Lcom/facebook/react/bridge/ReactContext;

    .line 2
    .line 3
    if-ne v0, p1, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    iput-object p1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->currentReactContext:Lcom/facebook/react/bridge/ReactContext;

    .line 7
    .line 8
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->debugOverlayController:Lcom/facebook/react/devsupport/DebugOverlayController;

    .line 9
    .line 10
    if-eqz v0, :cond_1

    .line 11
    .line 12
    const/4 v1, 0x0

    .line 13
    invoke-virtual {v0, v1}, Lcom/facebook/react/devsupport/DebugOverlayController;->setFpsDebugViewVisible(Z)V

    .line 14
    .line 15
    .line 16
    :cond_1
    if-eqz p1, :cond_4

    .line 17
    .line 18
    new-instance v0, Lcom/facebook/react/devsupport/DebugOverlayController;

    .line 19
    .line 20
    invoke-direct {v0, p1}, Lcom/facebook/react/devsupport/DebugOverlayController;-><init>(Lcom/facebook/react/bridge/ReactContext;)V

    .line 21
    .line 22
    .line 23
    iput-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->debugOverlayController:Lcom/facebook/react/devsupport/DebugOverlayController;

    .line 24
    .line 25
    :try_start_0
    new-instance v0, Ljava/net/URL;

    .line 26
    .line 27
    invoke-virtual {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->getSourceUrl()Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object v1

    .line 31
    invoke-direct {v0, v1}, Ljava/net/URL;-><init>(Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    invoke-virtual {v0}, Ljava/net/URL;->getPath()Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object v1

    .line 38
    if-eqz v1, :cond_2

    .line 39
    .line 40
    const/4 v2, 0x1

    .line 41
    invoke-virtual {v1, v2}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object v1

    .line 45
    :cond_2
    move-object v2, v1

    .line 46
    invoke-virtual {v0}, Ljava/net/URL;->getHost()Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object v3

    .line 50
    invoke-virtual {v0}, Ljava/net/URL;->getProtocol()Ljava/lang/String;

    .line 51
    .line 52
    .line 53
    move-result-object v6

    .line 54
    invoke-virtual {v0}, Ljava/net/URL;->getPort()I

    .line 55
    .line 56
    .line 57
    move-result v1

    .line 58
    const/4 v4, -0x1

    .line 59
    if-eq v1, v4, :cond_3

    .line 60
    .line 61
    invoke-virtual {v0}, Ljava/net/URL;->getPort()I

    .line 62
    .line 63
    .line 64
    move-result v0

    .line 65
    goto :goto_0

    .line 66
    :cond_3
    invoke-virtual {v0}, Ljava/net/URL;->getDefaultPort()I

    .line 67
    .line 68
    .line 69
    move-result v0

    .line 70
    :goto_0
    move v4, v0

    .line 71
    const-class v0, Lcom/facebook/react/devsupport/HMRClient;

    .line 72
    .line 73
    invoke-virtual {p1, v0}, Lcom/facebook/react/bridge/ReactContext;->getJSModule(Ljava/lang/Class;)Lcom/facebook/react/bridge/JavaScriptModule;

    .line 74
    .line 75
    .line 76
    move-result-object p1

    .line 77
    move-object v0, p1

    .line 78
    check-cast v0, Lcom/facebook/react/devsupport/HMRClient;

    .line 79
    .line 80
    const-string v1, "android"

    .line 81
    .line 82
    iget-object p1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devSettings:Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;

    .line 83
    .line 84
    invoke-interface {p1}, Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;->isHotModuleReplacementEnabled()Z

    .line 85
    .line 86
    .line 87
    move-result v5

    .line 88
    invoke-interface/range {v0 .. v6}, Lcom/facebook/react/devsupport/HMRClient;->setup(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;IZLjava/lang/String;)V
    :try_end_0
    .catch Ljava/net/MalformedURLException; {:try_start_0 .. :try_end_0} :catch_0

    .line 89
    .line 90
    .line 91
    goto :goto_1

    .line 92
    :catch_0
    move-exception v0

    .line 93
    move-object p1, v0

    .line 94
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 95
    .line 96
    .line 97
    move-result-object v0

    .line 98
    invoke-virtual {p0, v0, p1}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->showNewJavaError(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 99
    .line 100
    .line 101
    :cond_4
    :goto_1
    invoke-virtual {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->reloadSettings()V

    .line 102
    .line 103
    .line 104
    return-void
.end method

.method public static synthetic s()V
    .locals 0

    .line 1
    invoke-static {}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->showDevOptionsDialog$lambda$4()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final safeGetDefaultTextColor(Landroid/content/Context;)Landroid/content/res/ColorStateList;
    .locals 0

    .line 1
    invoke-static {p1}, Lcom/facebook/react/views/text/DefaultStyleValuesUtil;->getDefaultTextColor(Landroid/content/Context;)Landroid/content/res/ColorStateList;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    if-nez p0, :cond_1

    .line 6
    .line 7
    invoke-static {p1}, Lcom/facebook/react/views/common/UiModeUtils;->isDarkMode(Landroid/content/Context;)Z

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    const/4 p0, -0x1

    .line 14
    invoke-static {p0}, Landroid/content/res/ColorStateList;->valueOf(I)Landroid/content/res/ColorStateList;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    return-object p0

    .line 22
    :cond_0
    const/high16 p0, -0x1000000

    .line 23
    .line 24
    invoke-static {p0}, Landroid/content/res/ColorStateList;->valueOf(I)Landroid/content/res/ColorStateList;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 29
    .line 30
    .line 31
    :cond_1
    return-object p0
.end method

.method private final safeGetTextColorSecondary(Landroid/content/Context;)Landroid/content/res/ColorStateList;
    .locals 0

    .line 1
    invoke-static {p1}, Lcom/facebook/react/views/text/DefaultStyleValuesUtil;->getTextColorSecondary(Landroid/content/Context;)Landroid/content/res/ColorStateList;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    if-nez p0, :cond_0

    .line 6
    .line 7
    const p0, -0x777778

    .line 8
    .line 9
    .line 10
    invoke-static {p0}, Landroid/content/res/ColorStateList;->valueOf(I)Landroid/content/res/ColorStateList;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    :cond_0
    return-object p0
.end method

.method private static final setFpsDebugEnabled$lambda$0(Lcom/facebook/react/devsupport/DevSupportManagerBase;Z)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devSettings:Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;

    .line 2
    .line 3
    invoke-interface {p0, p1}, Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;->setFpsDebugEnabled(Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method private static final setHotModuleReplacementEnabled$lambda$0(Lcom/facebook/react/devsupport/DevSupportManagerBase;Z)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devSettings:Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;

    .line 2
    .line 3
    invoke-interface {v0, p1}, Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;->setHotModuleReplacementEnabled(Z)V

    .line 4
    .line 5
    .line 6
    invoke-interface {p0}, Lcom/facebook/react/devsupport/interfaces/DevSupportManager;->handleReloadJS()V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method private static final shakeDetector$lambda$0(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 0

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->showDevOptionsDialog()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final showDevLoadingViewForUrl(Ljava/lang/String;)V
    .locals 5

    .line 1
    :try_start_0
    new-instance v0, Ljava/net/URL;

    .line 2
    .line 3
    invoke-direct {v0, p1}, Ljava/net/URL;-><init>(Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/net/MalformedURLException; {:try_start_0 .. :try_end_0} :catch_0

    .line 4
    .line 5
    .line 6
    invoke-virtual {v0}, Ljava/net/URL;->getPort()I

    .line 7
    .line 8
    .line 9
    move-result p1

    .line 10
    const/4 v1, -0x1

    .line 11
    if-eq p1, v1, :cond_0

    .line 12
    .line 13
    invoke-virtual {v0}, Ljava/net/URL;->getPort()I

    .line 14
    .line 15
    .line 16
    move-result p1

    .line 17
    goto :goto_0

    .line 18
    :cond_0
    invoke-virtual {v0}, Ljava/net/URL;->getDefaultPort()I

    .line 19
    .line 20
    .line 21
    move-result p1

    .line 22
    :goto_0
    iget-object v1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devLoadingViewManager:Lcom/facebook/react/devsupport/interfaces/DevLoadingViewManager;

    .line 23
    .line 24
    if-eqz v1, :cond_1

    .line 25
    .line 26
    iget-object v2, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->applicationContext:Landroid/content/Context;

    .line 27
    .line 28
    sget v3, Lcom/facebook/react/R$string;->catalyst_loading_from_url:I

    .line 29
    .line 30
    invoke-virtual {v0}, Ljava/net/URL;->getHost()Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object v0

    .line 34
    new-instance v4, Ljava/lang/StringBuilder;

    .line 35
    .line 36
    invoke-direct {v4}, Ljava/lang/StringBuilder;-><init>()V

    .line 37
    .line 38
    .line 39
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    const-string v0, ":"

    .line 43
    .line 44
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 45
    .line 46
    .line 47
    invoke-virtual {v4, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 48
    .line 49
    .line 50
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 51
    .line 52
    .line 53
    move-result-object p1

    .line 54
    filled-new-array {p1}, [Ljava/lang/Object;

    .line 55
    .line 56
    .line 57
    move-result-object p1

    .line 58
    invoke-virtual {v2, v3, p1}, Landroid/content/Context;->getString(I[Ljava/lang/Object;)Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object p1

    .line 62
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 63
    .line 64
    .line 65
    invoke-interface {v1, p1}, Lcom/facebook/react/devsupport/interfaces/DevLoadingViewManager;->showMessage(Ljava/lang/String;)V

    .line 66
    .line 67
    .line 68
    :cond_1
    const/4 p1, 0x1

    .line 69
    iput-boolean p1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devLoadingViewVisible:Z

    .line 70
    .line 71
    return-void

    .line 72
    :catch_0
    move-exception p0

    .line 73
    new-instance p1, Ljava/lang/StringBuilder;

    .line 74
    .line 75
    const-string v0, "Bundle url format is invalid. \n\n"

    .line 76
    .line 77
    invoke-direct {p1, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 78
    .line 79
    .line 80
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 81
    .line 82
    .line 83
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 84
    .line 85
    .line 86
    move-result-object p0

    .line 87
    const-string p1, "ReactNative"

    .line 88
    .line 89
    invoke-static {p1, p0}, Lgq0;->g(Ljava/lang/String;Ljava/lang/String;)V

    .line 90
    .line 91
    .line 92
    return-void
.end method

.method private static final showDevOptionsDialog$lambda$0(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devSettings:Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;

    .line 2
    .line 3
    invoke-interface {v0}, Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;->isJSDevModeEnabled()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devSettings:Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;

    .line 10
    .line 11
    invoke-interface {v0}, Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;->isHotModuleReplacementEnabled()Z

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    if-eqz v0, :cond_0

    .line 16
    .line 17
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->applicationContext:Landroid/content/Context;

    .line 18
    .line 19
    sget v1, Lcom/facebook/react/R$string;->catalyst_hot_reloading_auto_disable:I

    .line 20
    .line 21
    invoke-virtual {v0, v1}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object v1

    .line 25
    const/4 v2, 0x1

    .line 26
    invoke-static {v0, v1, v2}, Landroid/widget/Toast;->makeText(Landroid/content/Context;Ljava/lang/CharSequence;I)Landroid/widget/Toast;

    .line 27
    .line 28
    .line 29
    move-result-object v0

    .line 30
    invoke-virtual {v0}, Landroid/widget/Toast;->show()V

    .line 31
    .line 32
    .line 33
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devSettings:Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;

    .line 34
    .line 35
    const/4 v1, 0x0

    .line 36
    invoke-interface {v0, v1}, Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;->setHotModuleReplacementEnabled(Z)V

    .line 37
    .line 38
    .line 39
    :cond_0
    invoke-interface {p0}, Lcom/facebook/react/devsupport/interfaces/DevSupportManager;->handleReloadJS()V

    .line 40
    .line 41
    .line 42
    return-void
.end method

.method private static final showDevOptionsDialog$lambda$1(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    const/4 v1, 0x1

    .line 3
    invoke-static {p0, v0, v1, v0}, Lcom/facebook/react/devsupport/interfaces/DevSupportManager;->openDebugger$default(Lcom/facebook/react/devsupport/interfaces/DevSupportManager;Ljava/lang/String;ILjava/lang/Object;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method private static final showDevOptionsDialog$lambda$10(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devSettings:Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;

    .line 2
    .line 3
    invoke-interface {v0}, Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;->isFpsDebugEnabled()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_1

    .line 8
    .line 9
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->reactInstanceDevHelper:Lcom/facebook/react/devsupport/ReactInstanceDevHelper;

    .line 10
    .line 11
    invoke-interface {v0}, Lcom/facebook/react/devsupport/ReactInstanceDevHelper;->getCurrentActivity()Landroid/app/Activity;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    if-nez v0, :cond_0

    .line 16
    .line 17
    const-string v0, "ReactNative"

    .line 18
    .line 19
    const-string v1, "Unable to get reference to react activity"

    .line 20
    .line 21
    invoke-static {v0, v1}, Lgq0;->g(Ljava/lang/String;Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    goto :goto_0

    .line 25
    :cond_0
    sget-object v1, Lcom/facebook/react/devsupport/DebugOverlayController;->Companion:Lcom/facebook/react/devsupport/DebugOverlayController$Companion;

    .line 26
    .line 27
    invoke-virtual {v1, v0}, Lcom/facebook/react/devsupport/DebugOverlayController$Companion;->requestPermission(Landroid/content/Context;)V

    .line 28
    .line 29
    .line 30
    :cond_1
    :goto_0
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devSettings:Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;

    .line 31
    .line 32
    invoke-interface {p0}, Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;->isFpsDebugEnabled()Z

    .line 33
    .line 34
    .line 35
    move-result v0

    .line 36
    xor-int/lit8 v0, v0, 0x1

    .line 37
    .line 38
    invoke-interface {p0, v0}, Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;->setFpsDebugEnabled(Z)V

    .line 39
    .line 40
    .line 41
    return-void
.end method

.method private static final showDevOptionsDialog$lambda$11(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 3

    .line 1
    new-instance v0, Landroid/content/Intent;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->applicationContext:Landroid/content/Context;

    .line 4
    .line 5
    const-class v2, Lcom/facebook/react/devsupport/DevSettingsActivity;

    .line 6
    .line 7
    invoke-direct {v0, v1, v2}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 8
    .line 9
    .line 10
    const/high16 v1, 0x10000000

    .line 11
    .line 12
    invoke-virtual {v0, v1}, Landroid/content/Intent;->setFlags(I)Landroid/content/Intent;

    .line 13
    .line 14
    .line 15
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->applicationContext:Landroid/content/Context;

    .line 16
    .line 17
    invoke-virtual {p0, v0}, Landroid/content/Context;->startActivity(Landroid/content/Intent;)V

    .line 18
    .line 19
    .line 20
    return-void
.end method

.method private static final showDevOptionsDialog$lambda$14([Lcom/facebook/react/devsupport/interfaces/DevOptionHandler;Lcom/facebook/react/devsupport/DevSupportManagerBase;Landroid/content/DialogInterface;I)V
    .locals 0

    .line 1
    aget-object p0, p0, p3

    .line 2
    .line 3
    invoke-interface {p0}, Lcom/facebook/react/devsupport/interfaces/DevOptionHandler;->onOptionSelected()V

    .line 4
    .line 5
    .line 6
    const/4 p0, 0x0

    .line 7
    iput-object p0, p1, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devOptionsDialog:Landroid/app/AlertDialog;

    .line 8
    .line 9
    return-void
.end method

.method private static final showDevOptionsDialog$lambda$15(Lcom/facebook/react/devsupport/DevSupportManagerBase;Landroid/content/DialogInterface;)V
    .locals 0

    .line 1
    const/4 p1, 0x0

    .line 2
    iput-object p1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devOptionsDialog:Landroid/app/AlertDialog;

    .line 3
    .line 4
    return-void
.end method

.method private static final showDevOptionsDialog$lambda$16(Landroid/content/DialogInterface;ILandroid/view/KeyEvent;)Z
    .locals 1

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    const/16 v0, 0x52

    .line 8
    .line 9
    if-eq p1, v0, :cond_0

    .line 10
    .line 11
    const/4 p0, 0x0

    .line 12
    return p0

    .line 13
    :cond_0
    invoke-virtual {p2}, Landroid/view/KeyEvent;->getAction()I

    .line 14
    .line 15
    .line 16
    move-result p1

    .line 17
    const/4 p2, 0x1

    .line 18
    if-ne p1, p2, :cond_1

    .line 19
    .line 20
    invoke-interface {p0}, Landroid/content/DialogInterface;->cancel()V

    .line 21
    .line 22
    .line 23
    :cond_1
    return p2
.end method

.method private static final showDevOptionsDialog$lambda$2(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 2

    .line 1
    new-instance v0, Lme0;

    .line 2
    .line 3
    const/4 v1, 0x2

    .line 4
    invoke-direct {v0, p0, v1}, Lme0;-><init>(Lcom/facebook/react/devsupport/DevSupportManagerBase;B)V

    .line 5
    .line 6
    .line 7
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method private static final showDevOptionsDialog$lambda$2$0(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->reactInstanceDevHelper:Lcom/facebook/react/devsupport/ReactInstanceDevHelper;

    .line 2
    .line 3
    instance-of v1, v0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorDevHelper;

    .line 4
    .line 5
    if-eqz v1, :cond_0

    .line 6
    .line 7
    check-cast v0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorDevHelper;

    .line 8
    .line 9
    invoke-interface {v0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorDevHelper;->getInspectorTarget()Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorInspectorTarget;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    if-eqz v0, :cond_0

    .line 14
    .line 15
    invoke-interface {v0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorInspectorTargetBinding;->pauseAndAnalyzeBackgroundTrace()Z

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    if-nez v0, :cond_0

    .line 20
    .line 21
    sget-object v0, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;->PERFORMANCE:Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 22
    .line 23
    invoke-virtual {v0}, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;->toString()Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    invoke-virtual {p0, v0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->openDebugger(Ljava/lang/String;)V

    .line 28
    .line 29
    .line 30
    :cond_0
    return-void
.end method

.method private static final showDevOptionsDialog$lambda$3(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 1

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->reactInstanceDevHelper:Lcom/facebook/react/devsupport/ReactInstanceDevHelper;

    .line 2
    .line 3
    instance-of v0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorDevHelper;

    .line 4
    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    check-cast p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorDevHelper;

    .line 8
    .line 9
    invoke-interface {p0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorDevHelper;->getInspectorTarget()Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorInspectorTarget;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    if-eqz p0, :cond_0

    .line 14
    .line 15
    invoke-interface {p0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorInspectorTargetBinding;->resumeBackgroundTrace()V

    .line 16
    .line 17
    .line 18
    :cond_0
    return-void
.end method

.method private static final showDevOptionsDialog$lambda$4()V
    .locals 0

    .line 1
    return-void
.end method

.method private static final showDevOptionsDialog$lambda$5(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->perfMonitorOverlayManager:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->disable()V

    .line 6
    .line 7
    .line 8
    :cond_0
    return-void
.end method

.method private static final showDevOptionsDialog$lambda$6(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->perfMonitorOverlayManager:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->enable()V

    .line 6
    .line 7
    .line 8
    :cond_0
    return-void
.end method

.method private static final showDevOptionsDialog$lambda$7(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->reactInstanceDevHelper:Lcom/facebook/react/devsupport/ReactInstanceDevHelper;

    .line 2
    .line 3
    invoke-interface {v0}, Lcom/facebook/react/devsupport/ReactInstanceDevHelper;->getCurrentActivity()Landroid/app/Activity;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-virtual {v0}, Landroid/app/Activity;->isFinishing()Z

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    if-nez v1, :cond_0

    .line 14
    .line 15
    sget-object v1, Lcom/facebook/react/devsupport/ChangeBundleLocationDialog;->INSTANCE:Lcom/facebook/react/devsupport/ChangeBundleLocationDialog;

    .line 16
    .line 17
    iget-object v2, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devSettings:Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;

    .line 18
    .line 19
    new-instance v3, Lle0;

    .line 20
    .line 21
    invoke-direct {v3, p0}, Lle0;-><init>(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V

    .line 22
    .line 23
    .line 24
    invoke-virtual {v1, v0, v2, v3}, Lcom/facebook/react/devsupport/ChangeBundleLocationDialog;->show(Landroid/content/Context;Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;Lcom/facebook/react/devsupport/ChangeBundleLocationDialog$ChangeBundleLocationDialogListener;)V

    .line 25
    .line 26
    .line 27
    return-void

    .line 28
    :cond_0
    const-string p0, "ReactNative"

    .line 29
    .line 30
    const-string v0, "Unable to launch change bundle location because react activity is not available"

    .line 31
    .line 32
    invoke-static {p0, v0}, Lgq0;->g(Ljava/lang/String;Ljava/lang/String;)V

    .line 33
    .line 34
    .line 35
    return-void
.end method

.method private static final showDevOptionsDialog$lambda$7$0(Lcom/facebook/react/devsupport/DevSupportManagerBase;Ljava/lang/String;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devSettings:Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;

    .line 5
    .line 6
    invoke-interface {v0}, Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;->getPackagerConnectionSettings()Lcom/facebook/react/packagerconnection/PackagerConnectionSettings;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    invoke-virtual {v0, p1}, Lcom/facebook/react/packagerconnection/PackagerConnectionSettings;->setDebugServerHost(Ljava/lang/String;)V

    .line 11
    .line 12
    .line 13
    invoke-interface {p0}, Lcom/facebook/react/devsupport/interfaces/DevSupportManager;->handleReloadJS()V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method private static final showDevOptionsDialog$lambda$8(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devSettings:Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;

    .line 2
    .line 3
    invoke-interface {v0}, Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;->isElementInspectorEnabled()Z

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    xor-int/lit8 v1, v1, 0x1

    .line 8
    .line 9
    invoke-interface {v0, v1}, Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;->setElementInspectorEnabled(Z)V

    .line 10
    .line 11
    .line 12
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->reactInstanceDevHelper:Lcom/facebook/react/devsupport/ReactInstanceDevHelper;

    .line 13
    .line 14
    invoke-interface {p0}, Lcom/facebook/react/devsupport/ReactInstanceDevHelper;->toggleElementInspector()V

    .line 15
    .line 16
    .line 17
    return-void
.end method

.method private static final showDevOptionsDialog$lambda$9(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devSettings:Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;

    .line 2
    .line 3
    invoke-interface {v0}, Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;->isHotModuleReplacementEnabled()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    xor-int/lit8 v1, v0, 0x1

    .line 8
    .line 9
    iget-object v2, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devSettings:Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;

    .line 10
    .line 11
    invoke-interface {v2, v1}, Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;->setHotModuleReplacementEnabled(Z)V

    .line 12
    .line 13
    .line 14
    iget-object v1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->currentReactContext:Lcom/facebook/react/bridge/ReactContext;

    .line 15
    .line 16
    if-eqz v1, :cond_1

    .line 17
    .line 18
    const-class v2, Lcom/facebook/react/devsupport/HMRClient;

    .line 19
    .line 20
    if-nez v0, :cond_0

    .line 21
    .line 22
    invoke-virtual {v1, v2}, Lcom/facebook/react/bridge/ReactContext;->getJSModule(Ljava/lang/Class;)Lcom/facebook/react/bridge/JavaScriptModule;

    .line 23
    .line 24
    .line 25
    move-result-object v1

    .line 26
    check-cast v1, Lcom/facebook/react/devsupport/HMRClient;

    .line 27
    .line 28
    if-eqz v1, :cond_1

    .line 29
    .line 30
    invoke-interface {v1}, Lcom/facebook/react/devsupport/HMRClient;->enable()V

    .line 31
    .line 32
    .line 33
    goto :goto_0

    .line 34
    :cond_0
    invoke-virtual {v1, v2}, Lcom/facebook/react/bridge/ReactContext;->getJSModule(Ljava/lang/Class;)Lcom/facebook/react/bridge/JavaScriptModule;

    .line 35
    .line 36
    .line 37
    move-result-object v1

    .line 38
    check-cast v1, Lcom/facebook/react/devsupport/HMRClient;

    .line 39
    .line 40
    if-eqz v1, :cond_1

    .line 41
    .line 42
    invoke-interface {v1}, Lcom/facebook/react/devsupport/HMRClient;->disable()V

    .line 43
    .line 44
    .line 45
    :cond_1
    :goto_0
    if-nez v0, :cond_2

    .line 46
    .line 47
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devSettings:Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;

    .line 48
    .line 49
    invoke-interface {v0}, Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;->isJSDevModeEnabled()Z

    .line 50
    .line 51
    .line 52
    move-result v0

    .line 53
    if-nez v0, :cond_2

    .line 54
    .line 55
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->applicationContext:Landroid/content/Context;

    .line 56
    .line 57
    sget v1, Lcom/facebook/react/R$string;->catalyst_hot_reloading_auto_enable:I

    .line 58
    .line 59
    invoke-virtual {v0, v1}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 60
    .line 61
    .line 62
    move-result-object v1

    .line 63
    const/4 v2, 0x1

    .line 64
    invoke-static {v0, v1, v2}, Landroid/widget/Toast;->makeText(Landroid/content/Context;Ljava/lang/CharSequence;I)Landroid/widget/Toast;

    .line 65
    .line 66
    .line 67
    move-result-object v0

    .line 68
    invoke-virtual {v0}, Landroid/widget/Toast;->show()V

    .line 69
    .line 70
    .line 71
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devSettings:Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;

    .line 72
    .line 73
    invoke-interface {v0, v2}, Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;->setJSDevModeEnabled(Z)V

    .line 74
    .line 75
    .line 76
    invoke-interface {p0}, Lcom/facebook/react/devsupport/interfaces/DevSupportManager;->handleReloadJS()V

    .line 77
    .line 78
    .line 79
    :cond_2
    return-void
.end method

.method private final showNewError(Ljava/lang/String;[Lcom/facebook/react/devsupport/interfaces/StackFrame;ILcom/facebook/react/devsupport/interfaces/ErrorType;)V
    .locals 6

    .line 1
    new-instance v0, Lne0;

    .line 2
    .line 3
    move-object v1, p0

    .line 4
    move-object v2, p1

    .line 5
    move-object v3, p2

    .line 6
    move v4, p3

    .line 7
    move-object v5, p4

    .line 8
    invoke-direct/range {v0 .. v5}, Lne0;-><init>(Lcom/facebook/react/devsupport/DevSupportManagerBase;Ljava/lang/String;[Lcom/facebook/react/devsupport/interfaces/StackFrame;ILcom/facebook/react/devsupport/interfaces/ErrorType;)V

    .line 9
    .line 10
    .line 11
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method private static final showNewError$lambda$0(Lcom/facebook/react/devsupport/DevSupportManagerBase;Ljava/lang/String;[Lcom/facebook/react/devsupport/interfaces/StackFrame;ILcom/facebook/react/devsupport/interfaces/ErrorType;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->updateLastErrorInfo(Ljava/lang/String;[Lcom/facebook/react/devsupport/interfaces/StackFrame;ILcom/facebook/react/devsupport/interfaces/ErrorType;)V

    .line 2
    .line 3
    .line 4
    iget-object p1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->redBoxSurfaceDelegate:Lcom/facebook/react/common/SurfaceDelegate;

    .line 5
    .line 6
    if-nez p1, :cond_1

    .line 7
    .line 8
    const-string p1, "RedBox"

    .line 9
    .line 10
    invoke-virtual {p0, p1}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->createSurfaceDelegate(Ljava/lang/String;)Lcom/facebook/react/common/SurfaceDelegate;

    .line 11
    .line 12
    .line 13
    move-result-object p2

    .line 14
    if-nez p2, :cond_0

    .line 15
    .line 16
    new-instance p2, Lcom/facebook/react/devsupport/RedBoxDialogSurfaceDelegate;

    .line 17
    .line 18
    invoke-direct {p2, p0}, Lcom/facebook/react/devsupport/RedBoxDialogSurfaceDelegate;-><init>(Lcom/facebook/react/devsupport/interfaces/DevSupportManager;)V

    .line 19
    .line 20
    .line 21
    invoke-virtual {p2, p1}, Lcom/facebook/react/devsupport/RedBoxDialogSurfaceDelegate;->createContentView(Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    :cond_0
    move-object p1, p2

    .line 25
    iput-object p1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->redBoxSurfaceDelegate:Lcom/facebook/react/common/SurfaceDelegate;

    .line 26
    .line 27
    :cond_1
    if-eqz p1, :cond_2

    .line 28
    .line 29
    invoke-interface {p1}, Lcom/facebook/react/common/SurfaceDelegate;->isShowing()Z

    .line 30
    .line 31
    .line 32
    move-result p1

    .line 33
    const/4 p2, 0x1

    .line 34
    if-ne p1, p2, :cond_2

    .line 35
    .line 36
    return-void

    .line 37
    :cond_2
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->redBoxSurfaceDelegate:Lcom/facebook/react/common/SurfaceDelegate;

    .line 38
    .line 39
    if-eqz p0, :cond_3

    .line 40
    .line 41
    invoke-interface {p0}, Lcom/facebook/react/common/SurfaceDelegate;->show()V

    .line 42
    .line 43
    .line 44
    :cond_3
    return-void
.end method

.method private final startShakeDetector()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->applicationContext:Landroid/content/Context;

    .line 2
    .line 3
    const-string v1, "sensor"

    .line 4
    .line 5
    invoke-virtual {v0, v1}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    check-cast v0, Landroid/hardware/SensorManager;

    .line 13
    .line 14
    iget-object v1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->shakeDetector:Lcom/facebook/react/common/ShakeDetector;

    .line 15
    .line 16
    invoke-virtual {v1, v0}, Lcom/facebook/react/common/ShakeDetector;->start(Landroid/hardware/SensorManager;)V

    .line 17
    .line 18
    .line 19
    const/4 v0, 0x1

    .line 20
    iput-boolean v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->isShakeDetectorStarted:Z

    .line 21
    .line 22
    return-void
.end method

.method private final stopShakeDetector()V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->shakeDetector:Lcom/facebook/react/common/ShakeDetector;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/facebook/react/common/ShakeDetector;->stop()V

    .line 4
    .line 5
    .line 6
    const/4 v0, 0x0

    .line 7
    iput-boolean v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->isShakeDetectorStarted:Z

    .line 8
    .line 9
    return-void
.end method

.method public static synthetic t(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->showDevOptionsDialog$lambda$8(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final toggleElementInspector$lambda$0(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devSettings:Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;

    .line 2
    .line 3
    invoke-interface {v0}, Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;->isElementInspectorEnabled()Z

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    xor-int/lit8 v1, v1, 0x1

    .line 8
    .line 9
    invoke-interface {v0, v1}, Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;->setElementInspectorEnabled(Z)V

    .line 10
    .line 11
    .line 12
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->reactInstanceDevHelper:Lcom/facebook/react/devsupport/ReactInstanceDevHelper;

    .line 13
    .line 14
    invoke-interface {p0}, Lcom/facebook/react/devsupport/ReactInstanceDevHelper;->toggleElementInspector()V

    .line 15
    .line 16
    .line 17
    return-void
.end method

.method public static synthetic u(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->reloadSettings$lambda$0(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final updateLastErrorInfo(Ljava/lang/String;[Lcom/facebook/react/devsupport/interfaces/StackFrame;ILcom/facebook/react/devsupport/interfaces/ErrorType;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->lastErrorTitle:Ljava/lang/String;

    .line 2
    .line 3
    iput-object p2, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->lastErrorStack:[Lcom/facebook/react/devsupport/interfaces/StackFrame;

    .line 4
    .line 5
    iput p3, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->lastErrorCookie:I

    .line 6
    .line 7
    iput-object p4, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->lastErrorType:Lcom/facebook/react/devsupport/interfaces/ErrorType;

    .line 8
    .line 9
    return-void
.end method

.method public static synthetic v(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->showDevOptionsDialog$lambda$2$0(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic w(Lcom/facebook/react/devsupport/DevSupportManagerBase;Z)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->setHotModuleReplacementEnabled$lambda$0(Lcom/facebook/react/devsupport/DevSupportManagerBase;Z)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic x(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->showDevOptionsDialog$lambda$2(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic y(Lcom/facebook/react/devsupport/DevSupportManagerBase;Z)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->setFpsDebugEnabled$lambda$0(Lcom/facebook/react/devsupport/DevSupportManagerBase;Z)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic z([Lcom/facebook/react/devsupport/interfaces/DevOptionHandler;Lcom/facebook/react/devsupport/DevSupportManagerBase;Landroid/content/DialogInterface;I)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->showDevOptionsDialog$lambda$14([Lcom/facebook/react/devsupport/interfaces/DevOptionHandler;Lcom/facebook/react/devsupport/DevSupportManagerBase;Landroid/content/DialogInterface;I)V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public addCustomDevOption(Ljava/lang/String;Lcom/facebook/react/devsupport/interfaces/DevOptionHandler;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->customDevOptions:Ljava/util/LinkedHashMap;

    .line 8
    .line 9
    invoke-interface {p0, p1, p2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public createRootView(Ljava/lang/String;)Landroid/view/View;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->reactInstanceDevHelper:Lcom/facebook/react/devsupport/ReactInstanceDevHelper;

    .line 5
    .line 6
    invoke-interface {p0, p1}, Lcom/facebook/react/devsupport/ReactInstanceDevHelper;->createRootView(Ljava/lang/String;)Landroid/view/View;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0
.end method

.method public createSurfaceDelegate(Ljava/lang/String;)Lcom/facebook/react/common/SurfaceDelegate;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->surfaceDelegateFactory:Lcom/facebook/react/common/SurfaceDelegateFactory;

    .line 5
    .line 6
    if-eqz p0, :cond_0

    .line 7
    .line 8
    invoke-interface {p0, p1}, Lcom/facebook/react/common/SurfaceDelegateFactory;->createSurfaceDelegate(Ljava/lang/String;)Lcom/facebook/react/common/SurfaceDelegate;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0

    .line 13
    :cond_0
    const/4 p0, 0x0

    .line 14
    return-object p0
.end method

.method public destroyRootView(Landroid/view/View;)V
    .locals 0

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->reactInstanceDevHelper:Lcom/facebook/react/devsupport/ReactInstanceDevHelper;

    .line 4
    .line 5
    invoke-interface {p0, p1}, Lcom/facebook/react/devsupport/ReactInstanceDevHelper;->destroyRootView(Landroid/view/View;)V

    .line 6
    .line 7
    .line 8
    :cond_0
    return-void
.end method

.method public downloadBundleResourceFromUrlSync(Ljava/lang/String;Ljava/io/File;)Ljava/io/File;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devServerHelper:Lcom/facebook/react/devsupport/DevServerHelper;

    .line 8
    .line 9
    invoke-virtual {p0, p1, p2}, Lcom/facebook/react/devsupport/DevServerHelper;->downloadBundleResourceFromUrlSync(Ljava/lang/String;Ljava/io/File;)Ljava/io/File;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method public final getApplicationContext()Landroid/content/Context;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->applicationContext:Landroid/content/Context;

    .line 2
    .line 3
    return-object p0
.end method

.method public getBundleFilePath()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->bundleFilePath:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public getCurrentActivity()Landroid/app/Activity;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->reactInstanceDevHelper:Lcom/facebook/react/devsupport/ReactInstanceDevHelper;

    .line 2
    .line 3
    invoke-interface {p0}, Lcom/facebook/react/devsupport/ReactInstanceDevHelper;->getCurrentActivity()Landroid/app/Activity;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final getCurrentReactContext()Lcom/facebook/react/bridge/ReactContext;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->currentReactContext:Lcom/facebook/react/bridge/ReactContext;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getDevLoadingViewManager()Lcom/facebook/react/devsupport/interfaces/DevLoadingViewManager;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devLoadingViewManager:Lcom/facebook/react/devsupport/interfaces/DevLoadingViewManager;

    .line 2
    .line 3
    return-object p0
.end method

.method public getDevMenuEnabled()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devMenuEnabled:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getDevServerHelper()Lcom/facebook/react/devsupport/DevServerHelper;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devServerHelper:Lcom/facebook/react/devsupport/DevServerHelper;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getDevSettings()Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devSettings:Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getDevSupportEnabled()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->isDevSupportEnabled:Z

    .line 2
    .line 3
    return p0
.end method

.method public getDownloadedJSBundleFile()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->jsBundleDownloadedFile:Ljava/io/File;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    return-object p0
.end method

.method public final getJSAppBundleName()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->jsAppBundleName:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public getKeyboardShortcutsEnabled()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->keyboardShortcutsEnabled:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getLastErrorCookie()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->lastErrorCookie:I

    .line 2
    .line 3
    return p0
.end method

.method public final getLastErrorStack()[Lcom/facebook/react/devsupport/interfaces/StackFrame;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->lastErrorStack:[Lcom/facebook/react/devsupport/interfaces/StackFrame;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLastErrorTitle()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->lastErrorTitle:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLastErrorType()Lcom/facebook/react/devsupport/interfaces/ErrorType;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->lastErrorType:Lcom/facebook/react/devsupport/interfaces/ErrorType;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getReactInstanceDevHelper()Lcom/facebook/react/devsupport/ReactInstanceDevHelper;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->reactInstanceDevHelper:Lcom/facebook/react/devsupport/ReactInstanceDevHelper;

    .line 2
    .line 3
    return-object p0
.end method

.method public getRedBoxHandler()Lcom/facebook/react/devsupport/interfaces/RedBoxHandler;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->redBoxHandler:Lcom/facebook/react/devsupport/interfaces/RedBoxHandler;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getShakeGestureEnabled()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->shakeGestureEnabled:Z

    .line 2
    .line 3
    return p0
.end method

.method public getSourceMapUrl()Ljava/lang/String;
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->jsAppBundleName:Ljava/lang/String;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devServerHelper:Lcom/facebook/react/devsupport/DevServerHelper;

    .line 6
    .line 7
    invoke-virtual {p0, v0}, Lcom/facebook/react/devsupport/DevServerHelper;->getSourceMapUrl(Ljava/lang/String;)Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    return-object p0

    .line 14
    :cond_0
    const-string p0, ""

    .line 15
    .line 16
    return-object p0
.end method

.method public getSourceUrl()Ljava/lang/String;
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->jsAppBundleName:Ljava/lang/String;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devServerHelper:Lcom/facebook/react/devsupport/DevServerHelper;

    .line 6
    .line 7
    invoke-virtual {p0, v0}, Lcom/facebook/react/devsupport/DevServerHelper;->getSourceUrl(Ljava/lang/String;)Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    return-object p0

    .line 14
    :cond_0
    const-string p0, ""

    .line 15
    .line 16
    return-object p0
.end method

.method public abstract getUniqueTag()Ljava/lang/String;
.end method

.method public handleException(Ljava/lang/Exception;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-boolean v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->isDevSupportEnabled:Z

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    invoke-direct {p0, p1}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->logJSException(Ljava/lang/Exception;)V

    .line 9
    .line 10
    .line 11
    return-void

    .line 12
    :cond_0
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->defaultJSExceptionHandler:Lcom/facebook/react/bridge/DefaultJSExceptionHandler;

    .line 13
    .line 14
    invoke-virtual {p0, p1}, Lcom/facebook/react/bridge/DefaultJSExceptionHandler;->handleException(Ljava/lang/Exception;)V

    .line 15
    .line 16
    .line 17
    return-void
.end method

.method public hasUpToDateJSBundleInCache()Z
    .locals 8

    .line 1
    iget-boolean v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->isDevSupportEnabled:Z

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_1

    .line 5
    .line 6
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->jsBundleDownloadedFile:Ljava/io/File;

    .line 7
    .line 8
    invoke-virtual {v0}, Ljava/io/File;->exists()Z

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    if-eqz v0, :cond_1

    .line 13
    .line 14
    :try_start_0
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->applicationContext:Landroid/content/Context;

    .line 15
    .line 16
    invoke-virtual {v0}, Landroid/content/Context;->getPackageName()Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    iget-object v2, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->applicationContext:Landroid/content/Context;

    .line 21
    .line 22
    invoke-virtual {v2}, Landroid/content/Context;->getPackageManager()Landroid/content/pm/PackageManager;

    .line 23
    .line 24
    .line 25
    move-result-object v2

    .line 26
    if-eqz v2, :cond_1

    .line 27
    .line 28
    invoke-virtual {v2, v0, v1}, Landroid/content/pm/PackageManager;->getPackageInfo(Ljava/lang/String;I)Landroid/content/pm/PackageInfo;

    .line 29
    .line 30
    .line 31
    move-result-object v2

    .line 32
    iget-object v3, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->jsBundleDownloadedFile:Ljava/io/File;

    .line 33
    .line 34
    invoke-virtual {v3}, Ljava/io/File;->lastModified()J

    .line 35
    .line 36
    .line 37
    move-result-wide v3

    .line 38
    iget-wide v5, v2, Landroid/content/pm/PackageInfo;->lastUpdateTime:J

    .line 39
    .line 40
    cmp-long v2, v3, v5

    .line 41
    .line 42
    if-lez v2, :cond_1

    .line 43
    .line 44
    new-instance v2, Ljava/io/File;

    .line 45
    .line 46
    sget-object v3, Ljava/util/Locale;->US:Ljava/util/Locale;

    .line 47
    .line 48
    const-string v4, "/data/local/tmp/exopackage/%s//secondary-dex"

    .line 49
    .line 50
    filled-new-array {v0}, [Ljava/lang/Object;

    .line 51
    .line 52
    .line 53
    move-result-object v0

    .line 54
    const/4 v5, 0x1

    .line 55
    invoke-static {v0, v5}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 56
    .line 57
    .line 58
    move-result-object v0

    .line 59
    invoke-static {v3, v4, v0}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 60
    .line 61
    .line 62
    move-result-object v0

    .line 63
    invoke-direct {v2, v0}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 64
    .line 65
    .line 66
    invoke-virtual {v2}, Ljava/io/File;->exists()Z

    .line 67
    .line 68
    .line 69
    move-result v0

    .line 70
    if-eqz v0, :cond_0

    .line 71
    .line 72
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->jsBundleDownloadedFile:Ljava/io/File;

    .line 73
    .line 74
    invoke-virtual {p0}, Ljava/io/File;->lastModified()J

    .line 75
    .line 76
    .line 77
    move-result-wide v3

    .line 78
    invoke-virtual {v2}, Ljava/io/File;->lastModified()J

    .line 79
    .line 80
    .line 81
    move-result-wide v6
    :try_end_0
    .catch Landroid/content/pm/PackageManager$NameNotFoundException; {:try_start_0 .. :try_end_0} :catch_0

    .line 82
    cmp-long p0, v3, v6

    .line 83
    .line 84
    if-lez p0, :cond_1

    .line 85
    .line 86
    :cond_0
    return v5

    .line 87
    :catch_0
    const-string p0, "ReactNative"

    .line 88
    .line 89
    const-string v0, "DevSupport is unable to get current app info"

    .line 90
    .line 91
    invoke-static {p0, v0}, Lgq0;->g(Ljava/lang/String;Ljava/lang/String;)V

    .line 92
    .line 93
    .line 94
    :cond_1
    return v1
.end method

.method public final hideDevLoadingView()V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devLoadingViewManager:Lcom/facebook/react/devsupport/interfaces/DevLoadingViewManager;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-interface {v0}, Lcom/facebook/react/devsupport/interfaces/DevLoadingViewManager;->hide()V

    .line 6
    .line 7
    .line 8
    :cond_0
    const/4 v0, 0x0

    .line 9
    iput-boolean v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devLoadingViewVisible:Z

    .line 10
    .line 11
    return-void
.end method

.method public hidePausedInDebuggerOverlay()V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->pausedInDebuggerOverlayManager:Lcom/facebook/react/devsupport/interfaces/PausedInDebuggerOverlayManager;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-interface {p0}, Lcom/facebook/react/devsupport/interfaces/PausedInDebuggerOverlayManager;->hidePausedInDebuggerOverlay()V

    .line 6
    .line 7
    .line 8
    :cond_0
    return-void
.end method

.method public hideRedboxDialog()V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->redBoxSurfaceDelegate:Lcom/facebook/react/common/SurfaceDelegate;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-interface {p0}, Lcom/facebook/react/common/SurfaceDelegate;->hide()V

    .line 6
    .line 7
    .line 8
    :cond_0
    return-void
.end method

.method public isPackagerRunning(Lcom/facebook/react/devsupport/interfaces/PackagerStatusCallback;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lv5;

    .line 5
    .line 6
    const/16 v1, 0x18

    .line 7
    .line 8
    invoke-direct {v0, p0, p1, v1}, Lv5;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 9
    .line 10
    .line 11
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->packagerLocationCustomizer:Lcom/facebook/react/devsupport/interfaces/DevSupportManager$PackagerLocationCustomizer;

    .line 12
    .line 13
    if-eqz p0, :cond_0

    .line 14
    .line 15
    invoke-interface {p0, v0}, Lcom/facebook/react/devsupport/interfaces/DevSupportManager$PackagerLocationCustomizer;->run(Ljava/lang/Runnable;)V

    .line 16
    .line 17
    .line 18
    return-void

    .line 19
    :cond_0
    invoke-virtual {v0}, Lv5;->run()V

    .line 20
    .line 21
    .line 22
    return-void
.end method

.method public onNewReactContextCreated(Lcom/facebook/react/bridge/ReactContext;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-boolean v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->perfMonitorInitialized:Z

    .line 5
    .line 6
    if-nez v0, :cond_3

    .line 7
    .line 8
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->reactInstanceDevHelper:Lcom/facebook/react/devsupport/ReactInstanceDevHelper;

    .line 9
    .line 10
    instance-of v1, v0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorDevHelper;

    .line 11
    .line 12
    if-eqz v1, :cond_3

    .line 13
    .line 14
    iget-object v1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->perfMonitorOverlayManager:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;

    .line 15
    .line 16
    if-eqz v1, :cond_0

    .line 17
    .line 18
    check-cast v0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorDevHelper;

    .line 19
    .line 20
    invoke-interface {v0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorDevHelper;->getInspectorTarget()Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorInspectorTarget;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    if-eqz v0, :cond_0

    .line 25
    .line 26
    invoke-interface {v0, v1}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorEventDispatcher;->addPerfMonitorListener(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorUpdateListener;)V

    .line 27
    .line 28
    .line 29
    :cond_0
    iget-boolean v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->isPackagerConnected:Z

    .line 30
    .line 31
    if-eqz v0, :cond_2

    .line 32
    .line 33
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->perfMonitorOverlayManager:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;

    .line 34
    .line 35
    if-eqz v0, :cond_1

    .line 36
    .line 37
    invoke-virtual {v0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->enable()V

    .line 38
    .line 39
    .line 40
    :cond_1
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->perfMonitorOverlayManager:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;

    .line 41
    .line 42
    if-eqz v0, :cond_2

    .line 43
    .line 44
    invoke-virtual {v0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->startBackgroundTrace()V

    .line 45
    .line 46
    .line 47
    :cond_2
    const/4 v0, 0x1

    .line 48
    iput-boolean v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->perfMonitorInitialized:Z

    .line 49
    .line 50
    :cond_3
    invoke-direct {p0, p1}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->resetCurrentContext(Lcom/facebook/react/bridge/ReactContext;)V

    .line 51
    .line 52
    .line 53
    return-void
.end method

.method public onReactInstanceDestroyed(Lcom/facebook/react/bridge/ReactContext;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->currentReactContext:Lcom/facebook/react/bridge/ReactContext;

    .line 5
    .line 6
    if-ne p1, v0, :cond_0

    .line 7
    .line 8
    const/4 p1, 0x0

    .line 9
    invoke-direct {p0, p1}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->resetCurrentContext(Lcom/facebook/react/bridge/ReactContext;)V

    .line 10
    .line 11
    .line 12
    :cond_0
    invoke-static {}, Ljava/lang/System;->gc()V

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public openDebugger(Ljava/lang/String;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devServerHelper:Lcom/facebook/react/devsupport/DevServerHelper;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->currentReactContext:Lcom/facebook/react/bridge/ReactContext;

    .line 4
    .line 5
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->applicationContext:Landroid/content/Context;

    .line 6
    .line 7
    sget v2, Lcom/facebook/react/R$string;->catalyst_open_debugger_error:I

    .line 8
    .line 9
    invoke-virtual {p0, v2}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-virtual {v0, v1, p0, p1}, Lcom/facebook/react/devsupport/DevServerHelper;->openDebugger(Lcom/facebook/react/bridge/ReactContext;Ljava/lang/String;Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public processErrorCustomizers(Landroid/util/Pair;)Landroid/util/Pair;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/util/Pair<",
            "Ljava/lang/String;",
            "[",
            "Lcom/facebook/react/devsupport/interfaces/StackFrame;",
            ">;)",
            "Landroid/util/Pair<",
            "Ljava/lang/String;",
            "[",
            "Lcom/facebook/react/devsupport/interfaces/StackFrame;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->errorCustomizers:Ljava/util/List;

    .line 5
    .line 6
    invoke-interface {p0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    move-object v0, p1

    .line 11
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    if-eqz v1, :cond_0

    .line 16
    .line 17
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    check-cast v0, Lcom/facebook/react/devsupport/interfaces/ErrorCustomizer;

    .line 22
    .line 23
    invoke-interface {v0, p1}, Lcom/facebook/react/devsupport/interfaces/ErrorCustomizer;->customizeErrorInfo(Landroid/util/Pair;)Landroid/util/Pair;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    goto :goto_0

    .line 28
    :cond_0
    return-object v0
.end method

.method public registerErrorCustomizer(Lcom/facebook/react/devsupport/interfaces/ErrorCustomizer;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->errorCustomizers:Ljava/util/List;

    .line 5
    .line 6
    invoke-interface {p0, p1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public reloadJSFromServer(Ljava/lang/String;Lcom/facebook/react/devsupport/interfaces/BundleLoadCallback;)V
    .locals 9

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    sget-object v0, Lcom/facebook/react/bridge/ReactMarkerConstants;->DOWNLOAD_START:Lcom/facebook/react/bridge/ReactMarkerConstants;

    .line 8
    .line 9
    invoke-static {v0}, Lcom/facebook/react/bridge/ReactMarker;->logMarker(Lcom/facebook/react/bridge/ReactMarkerConstants;)V

    .line 10
    .line 11
    .line 12
    invoke-direct {p0, p1}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->showDevLoadingViewForUrl(Ljava/lang/String;)V

    .line 13
    .line 14
    .line 15
    new-instance v5, Lcom/facebook/react/devsupport/BundleDownloader$BundleInfo;

    .line 16
    .line 17
    invoke-direct {v5}, Lcom/facebook/react/devsupport/BundleDownloader$BundleInfo;-><init>()V

    .line 18
    .line 19
    .line 20
    iget-object v1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devServerHelper:Lcom/facebook/react/devsupport/DevServerHelper;

    .line 21
    .line 22
    new-instance v2, Lcom/facebook/react/devsupport/DevSupportManagerBase$reloadJSFromServer$1;

    .line 23
    .line 24
    invoke-direct {v2, p0, v5, p2}, Lcom/facebook/react/devsupport/DevSupportManagerBase$reloadJSFromServer$1;-><init>(Lcom/facebook/react/devsupport/DevSupportManagerBase;Lcom/facebook/react/devsupport/BundleDownloader$BundleInfo;Lcom/facebook/react/devsupport/interfaces/BundleLoadCallback;)V

    .line 25
    .line 26
    .line 27
    iget-object v3, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->jsBundleDownloadedFile:Ljava/io/File;

    .line 28
    .line 29
    const/16 v7, 0x10

    .line 30
    .line 31
    const/4 v8, 0x0

    .line 32
    const/4 v6, 0x0

    .line 33
    move-object v4, p1

    .line 34
    invoke-static/range {v1 .. v8}, Lcom/facebook/react/devsupport/DevServerHelper;->downloadBundleFromURL$default(Lcom/facebook/react/devsupport/DevServerHelper;Lcom/facebook/react/devsupport/interfaces/DevBundleDownloadListener;Ljava/io/File;Ljava/lang/String;Lcom/facebook/react/devsupport/BundleDownloader$BundleInfo;Led2;ILjava/lang/Object;)V

    .line 35
    .line 36
    .line 37
    return-void
.end method

.method public reloadSettings()V
    .locals 2

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/UiThreadUtil;->isOnUiThread()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    invoke-direct {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->reload()V

    .line 8
    .line 9
    .line 10
    return-void

    .line 11
    :cond_0
    new-instance v0, Lme0;

    .line 12
    .line 13
    const/4 v1, 0x1

    .line 14
    invoke-direct {v0, p0, v1}, Lme0;-><init>(Lcom/facebook/react/devsupport/DevSupportManagerBase;B)V

    .line 15
    .line 16
    .line 17
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 18
    .line 19
    .line 20
    return-void
.end method

.method public setAdditionalOptionForPackager(Ljava/lang/String;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devSettings:Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;

    .line 8
    .line 9
    invoke-interface {p0}, Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;->getPackagerConnectionSettings()Lcom/facebook/react/packagerconnection/PackagerConnectionSettings;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-virtual {p0, p1, p2}, Lcom/facebook/react/packagerconnection/PackagerConnectionSettings;->setAdditionalOptionForPackager(Ljava/lang/String;Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public setBundleFilePath(Ljava/lang/String;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->bundleFilePath:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public final setDevLoadingViewManager(Lcom/facebook/react/devsupport/interfaces/DevLoadingViewManager;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devLoadingViewManager:Lcom/facebook/react/devsupport/interfaces/DevLoadingViewManager;

    .line 2
    .line 3
    return-void
.end method

.method public setDevMenuEnabled(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devMenuEnabled:Z

    .line 2
    .line 3
    return-void
.end method

.method public final setDevSupportEnabled(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->isDevSupportEnabled:Z

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->reloadSettings()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setFpsDebugEnabled(Z)V
    .locals 2

    .line 1
    iget-boolean v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->isDevSupportEnabled:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    new-instance v0, Lke0;

    .line 7
    .line 8
    const/4 v1, 0x0

    .line 9
    invoke-direct {v0, p0, p1, v1}, Lke0;-><init>(Lcom/facebook/react/devsupport/DevSupportManagerBase;ZB)V

    .line 10
    .line 11
    .line 12
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public setHotModuleReplacementEnabled(Z)V
    .locals 2

    .line 1
    iget-boolean v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->isDevSupportEnabled:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    new-instance v0, Lke0;

    .line 7
    .line 8
    const/4 v1, 0x1

    .line 9
    invoke-direct {v0, p0, p1, v1}, Lke0;-><init>(Lcom/facebook/react/devsupport/DevSupportManagerBase;ZB)V

    .line 10
    .line 11
    .line 12
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public final setJsAppBundleName(Ljava/lang/String;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->jsAppBundleName:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public setKeyboardShortcutsEnabled(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->keyboardShortcutsEnabled:Z

    .line 2
    .line 3
    return-void
.end method

.method public final setLastErrorCookie(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->lastErrorCookie:I

    .line 2
    .line 3
    return-void
.end method

.method public final setLastErrorStack([Lcom/facebook/react/devsupport/interfaces/StackFrame;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->lastErrorStack:[Lcom/facebook/react/devsupport/interfaces/StackFrame;

    .line 2
    .line 3
    return-void
.end method

.method public final setLastErrorTitle(Ljava/lang/String;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->lastErrorTitle:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public final setLastErrorType(Lcom/facebook/react/devsupport/interfaces/ErrorType;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->lastErrorType:Lcom/facebook/react/devsupport/interfaces/ErrorType;

    .line 2
    .line 3
    return-void
.end method

.method public setPackagerLocationCustomizer(Lcom/facebook/react/devsupport/interfaces/DevSupportManager$PackagerLocationCustomizer;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->packagerLocationCustomizer:Lcom/facebook/react/devsupport/interfaces/DevSupportManager$PackagerLocationCustomizer;

    .line 5
    .line 6
    return-void
.end method

.method public final setShakeGestureEnabled(Z)V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->shakeGestureEnabled:Z

    .line 2
    .line 3
    if-ne v0, p1, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    if-eqz p1, :cond_1

    .line 7
    .line 8
    invoke-direct {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->startShakeDetector()V

    .line 9
    .line 10
    .line 11
    goto :goto_0

    .line 12
    :cond_1
    invoke-direct {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->stopShakeDetector()V

    .line 13
    .line 14
    .line 15
    :goto_0
    iput-boolean p1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->shakeGestureEnabled:Z

    .line 16
    .line 17
    return-void
.end method

.method public final setTracingStateProvider$ReactAndroid(Lcom/facebook/react/devsupport/inspector/TracingStateProvider;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->tracingStateProvider:Lcom/facebook/react/devsupport/inspector/TracingStateProvider;

    .line 2
    .line 3
    return-void
.end method

.method public final showDevLoadingViewForRemoteJSEnabled()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devLoadingViewManager:Lcom/facebook/react/devsupport/interfaces/DevLoadingViewManager;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-object v1, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->applicationContext:Landroid/content/Context;

    .line 6
    .line 7
    sget v2, Lcom/facebook/react/R$string;->catalyst_debug_connecting:I

    .line 8
    .line 9
    invoke-virtual {v1, v2}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-interface {v0, v1}, Lcom/facebook/react/devsupport/interfaces/DevLoadingViewManager;->showMessage(Ljava/lang/String;)V

    .line 17
    .line 18
    .line 19
    :cond_0
    const/4 v0, 0x1

    .line 20
    iput-boolean v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devLoadingViewVisible:Z

    .line 21
    .line 22
    return-void
.end method

.method public showDevOptionsDialog()V
    .locals 11

    .line 1
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devOptionsDialog:Landroid/app/AlertDialog;

    .line 2
    .line 3
    if-nez v0, :cond_1b

    .line 4
    .line 5
    iget-boolean v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->isDevSupportEnabled:Z

    .line 6
    .line 7
    if-eqz v0, :cond_1b

    .line 8
    .line 9
    invoke-virtual {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->getDevMenuEnabled()Z

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    if-eqz v0, :cond_1b

    .line 14
    .line 15
    invoke-static {}, Landroid/app/ActivityManager;->isUserAMonkey()Z

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    if-nez v0, :cond_1b

    .line 20
    .line 21
    new-instance v0, Ljava/util/LinkedHashMap;

    .line 22
    .line 23
    invoke-direct {v0}, Ljava/util/LinkedHashMap;-><init>()V

    .line 24
    .line 25
    .line 26
    new-instance v1, Ljava/util/HashSet;

    .line 27
    .line 28
    invoke-direct {v1}, Ljava/util/HashSet;-><init>()V

    .line 29
    .line 30
    .line 31
    iget-object v2, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->applicationContext:Landroid/content/Context;

    .line 32
    .line 33
    sget v3, Lcom/facebook/react/R$string;->catalyst_reload:I

    .line 34
    .line 35
    invoke-virtual {v2, v3}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 36
    .line 37
    .line 38
    move-result-object v2

    .line 39
    new-instance v3, Lie0;

    .line 40
    .line 41
    const/16 v4, 0x8

    .line 42
    .line 43
    invoke-direct {v3, p0, v4}, Lie0;-><init>(Ljava/lang/Object;B)V

    .line 44
    .line 45
    .line 46
    invoke-interface {v0, v2, v3}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    iget-object v2, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devSettings:Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;

    .line 50
    .line 51
    invoke-interface {v2}, Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;->isDeviceDebugEnabled()Z

    .line 52
    .line 53
    .line 54
    move-result v2

    .line 55
    const/4 v3, 0x0

    .line 56
    if-eqz v2, :cond_2

    .line 57
    .line 58
    iget-boolean v2, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->isPackagerConnected:Z

    .line 59
    .line 60
    iget-object v4, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->applicationContext:Landroid/content/Context;

    .line 61
    .line 62
    if-eqz v2, :cond_0

    .line 63
    .line 64
    sget v5, Lcom/facebook/react/R$string;->catalyst_debug_open:I

    .line 65
    .line 66
    goto :goto_0

    .line 67
    :cond_0
    sget v5, Lcom/facebook/react/R$string;->catalyst_debug_open_disabled:I

    .line 68
    .line 69
    :goto_0
    invoke-virtual {v4, v5}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 70
    .line 71
    .line 72
    move-result-object v4

    .line 73
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 74
    .line 75
    .line 76
    if-nez v2, :cond_1

    .line 77
    .line 78
    invoke-virtual {v1, v4}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 79
    .line 80
    .line 81
    :cond_1
    new-instance v2, Lie0;

    .line 82
    .line 83
    invoke-direct {v2, p0, v3}, Lie0;-><init>(Ljava/lang/Object;B)V

    .line 84
    .line 85
    .line 86
    invoke-interface {v0, v4, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 87
    .line 88
    .line 89
    :cond_2
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->perfMonitorV2Enabled()Z

    .line 90
    .line 91
    .line 92
    move-result v2

    .line 93
    const/4 v4, 0x3

    .line 94
    const/4 v5, 0x1

    .line 95
    if-eqz v2, :cond_d

    .line 96
    .line 97
    iget-boolean v2, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->isPackagerConnected:Z

    .line 98
    .line 99
    iget-object v6, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->tracingStateProvider:Lcom/facebook/react/devsupport/inspector/TracingStateProvider;

    .line 100
    .line 101
    if-eqz v6, :cond_3

    .line 102
    .line 103
    invoke-interface {v6}, Lcom/facebook/react/devsupport/inspector/TracingStateProvider;->getTracingState()Lcom/facebook/react/devsupport/inspector/TracingState;

    .line 104
    .line 105
    .line 106
    move-result-object v6

    .line 107
    if-nez v6, :cond_4

    .line 108
    .line 109
    :cond_3
    sget-object v6, Lcom/facebook/react/devsupport/inspector/TracingState;->DISABLED:Lcom/facebook/react/devsupport/inspector/TracingState;

    .line 110
    .line 111
    :cond_4
    sget-object v7, Lcom/facebook/react/devsupport/DevSupportManagerBase$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 112
    .line 113
    invoke-virtual {v6}, Ljava/lang/Enum;->ordinal()I

    .line 114
    .line 115
    .line 116
    move-result v8

    .line 117
    aget v8, v7, v8

    .line 118
    .line 119
    const/4 v9, 0x2

    .line 120
    if-eq v8, v5, :cond_7

    .line 121
    .line 122
    if-eq v8, v9, :cond_6

    .line 123
    .line 124
    if-ne v8, v4, :cond_5

    .line 125
    .line 126
    iget-object v8, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->applicationContext:Landroid/content/Context;

    .line 127
    .line 128
    sget v10, Lcom/facebook/react/R$string;->catalyst_performance_disabled:I

    .line 129
    .line 130
    invoke-virtual {v8, v10}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 131
    .line 132
    .line 133
    move-result-object v8

    .line 134
    goto :goto_1

    .line 135
    :cond_5
    invoke-static {}, Lw41;->a()V

    .line 136
    .line 137
    .line 138
    return-void

    .line 139
    :cond_6
    iget-object v8, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->applicationContext:Landroid/content/Context;

    .line 140
    .line 141
    sget v10, Lcom/facebook/react/R$string;->catalyst_performance_cdp:I

    .line 142
    .line 143
    invoke-virtual {v8, v10}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 144
    .line 145
    .line 146
    move-result-object v8

    .line 147
    goto :goto_1

    .line 148
    :cond_7
    iget-object v8, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->applicationContext:Landroid/content/Context;

    .line 149
    .line 150
    sget v10, Lcom/facebook/react/R$string;->catalyst_performance_background:I

    .line 151
    .line 152
    invoke-virtual {v8, v10}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 153
    .line 154
    .line 155
    move-result-object v8

    .line 156
    :goto_1
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 157
    .line 158
    .line 159
    if-eqz v2, :cond_8

    .line 160
    .line 161
    sget-object v2, Lcom/facebook/react/devsupport/inspector/TracingState;->ENABLED_IN_CDP_MODE:Lcom/facebook/react/devsupport/inspector/TracingState;

    .line 162
    .line 163
    if-ne v6, v2, :cond_9

    .line 164
    .line 165
    :cond_8
    invoke-virtual {v1, v8}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 166
    .line 167
    .line 168
    :cond_9
    invoke-virtual {v6}, Ljava/lang/Enum;->ordinal()I

    .line 169
    .line 170
    .line 171
    move-result v2

    .line 172
    aget v2, v7, v2

    .line 173
    .line 174
    if-eq v2, v5, :cond_c

    .line 175
    .line 176
    if-eq v2, v9, :cond_b

    .line 177
    .line 178
    if-ne v2, v4, :cond_a

    .line 179
    .line 180
    new-instance v2, Lie0;

    .line 181
    .line 182
    invoke-direct {v2, p0, v9}, Lie0;-><init>(Ljava/lang/Object;B)V

    .line 183
    .line 184
    .line 185
    goto :goto_2

    .line 186
    :cond_a
    invoke-static {}, Lw41;->a()V

    .line 187
    .line 188
    .line 189
    return-void

    .line 190
    :cond_b
    new-instance v2, Lje0;

    .line 191
    .line 192
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 193
    .line 194
    .line 195
    goto :goto_2

    .line 196
    :cond_c
    new-instance v2, Lie0;

    .line 197
    .line 198
    invoke-direct {v2, p0, v5}, Lie0;-><init>(Ljava/lang/Object;B)V

    .line 199
    .line 200
    .line 201
    :goto_2
    invoke-interface {v0, v8, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 202
    .line 203
    .line 204
    :cond_d
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->perfMonitorV2Enabled()Z

    .line 205
    .line 206
    .line 207
    move-result v2

    .line 208
    if-eqz v2, :cond_11

    .line 209
    .line 210
    iget-boolean v2, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->isPackagerConnected:Z

    .line 211
    .line 212
    iget-object v6, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->perfMonitorOverlayManager:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;

    .line 213
    .line 214
    if-eqz v6, :cond_e

    .line 215
    .line 216
    invoke-virtual {v6}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->isEnabled()Z

    .line 217
    .line 218
    .line 219
    move-result v6

    .line 220
    if-ne v6, v5, :cond_e

    .line 221
    .line 222
    iget-object v6, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->applicationContext:Landroid/content/Context;

    .line 223
    .line 224
    sget v7, Lcom/facebook/react/R$string;->catalyst_performance_disable:I

    .line 225
    .line 226
    invoke-virtual {v6, v7}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 227
    .line 228
    .line 229
    move-result-object v6

    .line 230
    goto :goto_3

    .line 231
    :cond_e
    iget-object v6, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->applicationContext:Landroid/content/Context;

    .line 232
    .line 233
    sget v7, Lcom/facebook/react/R$string;->catalyst_performance_enable:I

    .line 234
    .line 235
    invoke-virtual {v6, v7}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 236
    .line 237
    .line 238
    move-result-object v6

    .line 239
    :goto_3
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 240
    .line 241
    .line 242
    if-nez v2, :cond_f

    .line 243
    .line 244
    invoke-virtual {v1, v6}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 245
    .line 246
    .line 247
    :cond_f
    iget-object v2, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->perfMonitorOverlayManager:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;

    .line 248
    .line 249
    if-eqz v2, :cond_10

    .line 250
    .line 251
    invoke-virtual {v2}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->isEnabled()Z

    .line 252
    .line 253
    .line 254
    move-result v2

    .line 255
    if-ne v2, v5, :cond_10

    .line 256
    .line 257
    new-instance v2, Lie0;

    .line 258
    .line 259
    invoke-direct {v2, p0, v4}, Lie0;-><init>(Ljava/lang/Object;B)V

    .line 260
    .line 261
    .line 262
    goto :goto_4

    .line 263
    :cond_10
    new-instance v2, Lie0;

    .line 264
    .line 265
    const/4 v4, 0x4

    .line 266
    invoke-direct {v2, p0, v4}, Lie0;-><init>(Ljava/lang/Object;B)V

    .line 267
    .line 268
    .line 269
    :goto_4
    invoke-interface {v0, v6, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 270
    .line 271
    .line 272
    :cond_11
    iget-object v2, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->applicationContext:Landroid/content/Context;

    .line 273
    .line 274
    sget v4, Lcom/facebook/react/R$string;->catalyst_change_bundle_location:I

    .line 275
    .line 276
    invoke-virtual {v2, v4}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 277
    .line 278
    .line 279
    move-result-object v2

    .line 280
    new-instance v4, Lie0;

    .line 281
    .line 282
    const/4 v6, 0x5

    .line 283
    invoke-direct {v4, p0, v6}, Lie0;-><init>(Ljava/lang/Object;B)V

    .line 284
    .line 285
    .line 286
    invoke-interface {v0, v2, v4}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 287
    .line 288
    .line 289
    iget-object v2, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->applicationContext:Landroid/content/Context;

    .line 290
    .line 291
    sget v4, Lcom/facebook/react/R$string;->catalyst_inspector_toggle:I

    .line 292
    .line 293
    invoke-virtual {v2, v4}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 294
    .line 295
    .line 296
    move-result-object v2

    .line 297
    new-instance v4, Lie0;

    .line 298
    .line 299
    const/4 v6, 0x6

    .line 300
    invoke-direct {v4, p0, v6}, Lie0;-><init>(Ljava/lang/Object;B)V

    .line 301
    .line 302
    .line 303
    invoke-interface {v0, v2, v4}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 304
    .line 305
    .line 306
    iget-object v2, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devSettings:Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;

    .line 307
    .line 308
    invoke-interface {v2}, Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;->isHotModuleReplacementEnabled()Z

    .line 309
    .line 310
    .line 311
    move-result v2

    .line 312
    iget-object v4, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->applicationContext:Landroid/content/Context;

    .line 313
    .line 314
    if-eqz v2, :cond_12

    .line 315
    .line 316
    sget v2, Lcom/facebook/react/R$string;->catalyst_hot_reloading_stop:I

    .line 317
    .line 318
    invoke-virtual {v4, v2}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 319
    .line 320
    .line 321
    move-result-object v2

    .line 322
    goto :goto_5

    .line 323
    :cond_12
    sget v2, Lcom/facebook/react/R$string;->catalyst_hot_reloading:I

    .line 324
    .line 325
    invoke-virtual {v4, v2}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 326
    .line 327
    .line 328
    move-result-object v2

    .line 329
    :goto_5
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 330
    .line 331
    .line 332
    new-instance v4, Lie0;

    .line 333
    .line 334
    const/4 v6, 0x7

    .line 335
    invoke-direct {v4, p0, v6}, Lie0;-><init>(Ljava/lang/Object;B)V

    .line 336
    .line 337
    .line 338
    invoke-interface {v0, v2, v4}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 339
    .line 340
    .line 341
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->perfMonitorV2Enabled()Z

    .line 342
    .line 343
    .line 344
    move-result v2

    .line 345
    if-nez v2, :cond_14

    .line 346
    .line 347
    iget-object v2, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devSettings:Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;

    .line 348
    .line 349
    invoke-interface {v2}, Lcom/facebook/react/modules/debug/interfaces/DeveloperSettings;->isFpsDebugEnabled()Z

    .line 350
    .line 351
    .line 352
    move-result v2

    .line 353
    iget-object v4, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->applicationContext:Landroid/content/Context;

    .line 354
    .line 355
    if-eqz v2, :cond_13

    .line 356
    .line 357
    sget v2, Lcom/facebook/react/R$string;->catalyst_perf_monitor_stop:I

    .line 358
    .line 359
    invoke-virtual {v4, v2}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 360
    .line 361
    .line 362
    move-result-object v2

    .line 363
    goto :goto_6

    .line 364
    :cond_13
    sget v2, Lcom/facebook/react/R$string;->catalyst_perf_monitor:I

    .line 365
    .line 366
    invoke-virtual {v4, v2}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 367
    .line 368
    .line 369
    move-result-object v2

    .line 370
    :goto_6
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 371
    .line 372
    .line 373
    new-instance v4, Lie0;

    .line 374
    .line 375
    const/16 v6, 0x9

    .line 376
    .line 377
    invoke-direct {v4, p0, v6}, Lie0;-><init>(Ljava/lang/Object;B)V

    .line 378
    .line 379
    .line 380
    invoke-interface {v0, v2, v4}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 381
    .line 382
    .line 383
    iget-object v2, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->applicationContext:Landroid/content/Context;

    .line 384
    .line 385
    sget v4, Lcom/facebook/react/R$string;->catalyst_settings:I

    .line 386
    .line 387
    invoke-virtual {v2, v4}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 388
    .line 389
    .line 390
    move-result-object v2

    .line 391
    new-instance v4, Lie0;

    .line 392
    .line 393
    const/16 v6, 0xa

    .line 394
    .line 395
    invoke-direct {v4, p0, v6}, Lie0;-><init>(Ljava/lang/Object;B)V

    .line 396
    .line 397
    .line 398
    invoke-interface {v0, v2, v4}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 399
    .line 400
    .line 401
    :cond_14
    iget-object v2, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->customDevOptions:Ljava/util/LinkedHashMap;

    .line 402
    .line 403
    invoke-interface {v2}, Ljava/util/Map;->isEmpty()Z

    .line 404
    .line 405
    .line 406
    move-result v2

    .line 407
    if-nez v2, :cond_15

    .line 408
    .line 409
    iget-object v2, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->customDevOptions:Ljava/util/LinkedHashMap;

    .line 410
    .line 411
    invoke-virtual {v0, v2}, Ljava/util/AbstractMap;->putAll(Ljava/util/Map;)V

    .line 412
    .line 413
    .line 414
    :cond_15
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->values()Ljava/util/Collection;

    .line 415
    .line 416
    .line 417
    move-result-object v2

    .line 418
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 419
    .line 420
    .line 421
    new-array v4, v3, [Lcom/facebook/react/devsupport/interfaces/DevOptionHandler;

    .line 422
    .line 423
    invoke-interface {v2, v4}, Ljava/util/Collection;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 424
    .line 425
    .line 426
    move-result-object v2

    .line 427
    check-cast v2, [Lcom/facebook/react/devsupport/interfaces/DevOptionHandler;

    .line 428
    .line 429
    iget-object v4, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->reactInstanceDevHelper:Lcom/facebook/react/devsupport/ReactInstanceDevHelper;

    .line 430
    .line 431
    invoke-interface {v4}, Lcom/facebook/react/devsupport/ReactInstanceDevHelper;->getCurrentActivity()Landroid/app/Activity;

    .line 432
    .line 433
    .line 434
    move-result-object v4

    .line 435
    if-eqz v4, :cond_1a

    .line 436
    .line 437
    invoke-virtual {v4}, Landroid/app/Activity;->isFinishing()Z

    .line 438
    .line 439
    .line 440
    move-result v6

    .line 441
    if-nez v6, :cond_1a

    .line 442
    .line 443
    new-instance v6, Landroid/widget/LinearLayout;

    .line 444
    .line 445
    invoke-direct {v6, v4}, Landroid/widget/LinearLayout;-><init>(Landroid/content/Context;)V

    .line 446
    .line 447
    .line 448
    invoke-virtual {v6, v5}, Landroid/widget/LinearLayout;->setOrientation(I)V

    .line 449
    .line 450
    .line 451
    new-instance v7, Landroid/widget/TextView;

    .line 452
    .line 453
    invoke-direct {v7, v4}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 454
    .line 455
    .line 456
    sget v8, Lcom/facebook/react/R$string;->catalyst_dev_menu_header:I

    .line 457
    .line 458
    invoke-virtual {v4, v8}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 459
    .line 460
    .line 461
    move-result-object v8

    .line 462
    invoke-virtual {v7, v8}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 463
    .line 464
    .line 465
    const/16 v8, 0x32

    .line 466
    .line 467
    invoke-virtual {v7, v3, v8, v3, v3}, Landroid/widget/TextView;->setPadding(IIII)V

    .line 468
    .line 469
    .line 470
    const/16 v8, 0x11

    .line 471
    .line 472
    invoke-virtual {v7, v8}, Landroid/widget/TextView;->setGravity(I)V

    .line 473
    .line 474
    .line 475
    const/high16 v9, 0x41800000    # 16.0f

    .line 476
    .line 477
    invoke-virtual {v7, v9}, Landroid/widget/TextView;->setTextSize(F)V

    .line 478
    .line 479
    .line 480
    invoke-virtual {v7}, Landroid/widget/TextView;->getTypeface()Landroid/graphics/Typeface;

    .line 481
    .line 482
    .line 483
    move-result-object v9

    .line 484
    invoke-virtual {v7, v9, v5}, Landroid/widget/TextView;->setTypeface(Landroid/graphics/Typeface;I)V

    .line 485
    .line 486
    .line 487
    invoke-virtual {v6, v7}, Landroid/view/ViewGroup;->addView(Landroid/view/View;)V

    .line 488
    .line 489
    .line 490
    invoke-direct {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->getJSExecutorDescription()Ljava/lang/String;

    .line 491
    .line 492
    .line 493
    move-result-object v5

    .line 494
    if-eqz v5, :cond_16

    .line 495
    .line 496
    new-instance v7, Landroid/widget/TextView;

    .line 497
    .line 498
    invoke-direct {v7, v4}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 499
    .line 500
    .line 501
    sget v9, Lcom/facebook/react/R$string;->catalyst_dev_menu_sub_header:I

    .line 502
    .line 503
    filled-new-array {v5}, [Ljava/lang/Object;

    .line 504
    .line 505
    .line 506
    move-result-object v5

    .line 507
    invoke-virtual {v4, v9, v5}, Landroid/content/Context;->getString(I[Ljava/lang/Object;)Ljava/lang/String;

    .line 508
    .line 509
    .line 510
    move-result-object v5

    .line 511
    invoke-virtual {v7, v5}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 512
    .line 513
    .line 514
    const/16 v5, 0x14

    .line 515
    .line 516
    invoke-virtual {v7, v3, v5, v3, v3}, Landroid/widget/TextView;->setPadding(IIII)V

    .line 517
    .line 518
    .line 519
    invoke-virtual {v7, v8}, Landroid/widget/TextView;->setGravity(I)V

    .line 520
    .line 521
    .line 522
    const/high16 v5, 0x41600000    # 14.0f

    .line 523
    .line 524
    invoke-virtual {v7, v5}, Landroid/widget/TextView;->setTextSize(F)V

    .line 525
    .line 526
    .line 527
    invoke-virtual {v6, v7}, Landroid/view/ViewGroup;->addView(Landroid/view/View;)V

    .line 528
    .line 529
    .line 530
    :cond_16
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->keySet()Ljava/util/Set;

    .line 531
    .line 532
    .line 533
    move-result-object v0

    .line 534
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 535
    .line 536
    .line 537
    new-array v5, v3, [Ljava/lang/String;

    .line 538
    .line 539
    invoke-interface {v0, v5}, Ljava/util/Collection;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 540
    .line 541
    .line 542
    move-result-object v0

    .line 543
    check-cast v0, [Ljava/lang/String;

    .line 544
    .line 545
    new-instance v5, Lcom/facebook/react/devsupport/DevSupportManagerBase$showDevOptionsDialog$adapter$1;

    .line 546
    .line 547
    invoke-direct {v5, v4, v1, p0, v0}, Lcom/facebook/react/devsupport/DevSupportManagerBase$showDevOptionsDialog$adapter$1;-><init>(Landroid/app/Activity;Ljava/util/Set;Lcom/facebook/react/devsupport/DevSupportManagerBase;[Ljava/lang/String;)V

    .line 548
    .line 549
    .line 550
    new-instance v0, Landroid/app/AlertDialog$Builder;

    .line 551
    .line 552
    invoke-direct {v0, v4}, Landroid/app/AlertDialog$Builder;-><init>(Landroid/content/Context;)V

    .line 553
    .line 554
    .line 555
    invoke-virtual {v0, v6}, Landroid/app/AlertDialog$Builder;->setCustomTitle(Landroid/view/View;)Landroid/app/AlertDialog$Builder;

    .line 556
    .line 557
    .line 558
    move-result-object v0

    .line 559
    new-instance v1, Loe0;

    .line 560
    .line 561
    invoke-direct {v1, v2, p0}, Loe0;-><init>([Lcom/facebook/react/devsupport/interfaces/DevOptionHandler;Lcom/facebook/react/devsupport/DevSupportManagerBase;)V

    .line 562
    .line 563
    .line 564
    invoke-virtual {v0, v5, v1}, Landroid/app/AlertDialog$Builder;->setAdapter(Landroid/widget/ListAdapter;Landroid/content/DialogInterface$OnClickListener;)Landroid/app/AlertDialog$Builder;

    .line 565
    .line 566
    .line 567
    move-result-object v0

    .line 568
    new-instance v1, Lge0;

    .line 569
    .line 570
    invoke-direct {v1, p0, v3}, Lge0;-><init>(Ljava/lang/Object;B)V

    .line 571
    .line 572
    .line 573
    invoke-virtual {v0, v1}, Landroid/app/AlertDialog$Builder;->setOnCancelListener(Landroid/content/DialogInterface$OnCancelListener;)Landroid/app/AlertDialog$Builder;

    .line 574
    .line 575
    .line 576
    move-result-object v0

    .line 577
    new-instance v1, Lhe0;

    .line 578
    .line 579
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 580
    .line 581
    .line 582
    invoke-virtual {v0, v1}, Landroid/app/AlertDialog$Builder;->setOnKeyListener(Landroid/content/DialogInterface$OnKeyListener;)Landroid/app/AlertDialog$Builder;

    .line 583
    .line 584
    .line 585
    move-result-object v0

    .line 586
    invoke-virtual {v0}, Landroid/app/AlertDialog$Builder;->create()Landroid/app/AlertDialog;

    .line 587
    .line 588
    .line 589
    move-result-object v0

    .line 590
    iput-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devOptionsDialog:Landroid/app/AlertDialog;

    .line 591
    .line 592
    if-eqz v0, :cond_17

    .line 593
    .line 594
    invoke-virtual {v0}, Landroid/app/Dialog;->show()V

    .line 595
    .line 596
    .line 597
    :cond_17
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 598
    .line 599
    const/16 v1, 0x1e

    .line 600
    .line 601
    if-gt v0, v1, :cond_19

    .line 602
    .line 603
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devOptionsDialog:Landroid/app/AlertDialog;

    .line 604
    .line 605
    if-eqz v0, :cond_19

    .line 606
    .line 607
    invoke-virtual {v0}, Landroid/app/AlertDialog;->getListView()Landroid/widget/ListView;

    .line 608
    .line 609
    .line 610
    move-result-object v0

    .line 611
    if-eqz v0, :cond_19

    .line 612
    .line 613
    invoke-virtual {v4}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 614
    .line 615
    .line 616
    move-result-object v1

    .line 617
    invoke-virtual {v1}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 618
    .line 619
    .line 620
    move-result-object v1

    .line 621
    iget v1, v1, Landroid/util/DisplayMetrics;->heightPixels:I

    .line 622
    .line 623
    int-to-double v1, v1

    .line 624
    const-wide v3, 0x3fe6666666666666L    # 0.7

    .line 625
    .line 626
    .line 627
    .line 628
    .line 629
    mul-double/2addr v1, v3

    .line 630
    double-to-int v1, v1

    .line 631
    invoke-virtual {v0}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    .line 632
    .line 633
    .line 634
    move-result-object v2

    .line 635
    if-nez v2, :cond_18

    .line 636
    .line 637
    new-instance v2, Landroid/view/ViewGroup$LayoutParams;

    .line 638
    .line 639
    const/4 v3, -0x1

    .line 640
    const/4 v4, -0x2

    .line 641
    invoke-direct {v2, v3, v4}, Landroid/view/ViewGroup$LayoutParams;-><init>(II)V

    .line 642
    .line 643
    .line 644
    :cond_18
    iput v1, v2, Landroid/view/ViewGroup$LayoutParams;->height:I

    .line 645
    .line 646
    invoke-virtual {v0, v2}, Landroid/view/View;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 647
    .line 648
    .line 649
    :cond_19
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->currentReactContext:Lcom/facebook/react/bridge/ReactContext;

    .line 650
    .line 651
    if-eqz p0, :cond_1b

    .line 652
    .line 653
    const-class v0, Lcom/facebook/react/modules/core/RCTNativeAppEventEmitter;

    .line 654
    .line 655
    invoke-virtual {p0, v0}, Lcom/facebook/react/bridge/ReactContext;->getJSModule(Ljava/lang/Class;)Lcom/facebook/react/bridge/JavaScriptModule;

    .line 656
    .line 657
    .line 658
    move-result-object p0

    .line 659
    check-cast p0, Lcom/facebook/react/modules/core/RCTNativeAppEventEmitter;

    .line 660
    .line 661
    if-eqz p0, :cond_1b

    .line 662
    .line 663
    const-string v0, "RCTDevMenuShown"

    .line 664
    .line 665
    const/4 v1, 0x0

    .line 666
    invoke-interface {p0, v0, v1}, Lcom/facebook/react/modules/core/RCTNativeAppEventEmitter;->emit(Ljava/lang/String;Ljava/lang/Object;)V

    .line 667
    .line 668
    .line 669
    return-void

    .line 670
    :cond_1a
    const-string p0, "ReactNative"

    .line 671
    .line 672
    const-string v0, "Unable to launch dev options menu because react activity isn\'t available"

    .line 673
    .line 674
    invoke-static {p0, v0}, Lgq0;->g(Ljava/lang/String;Ljava/lang/String;)V

    .line 675
    .line 676
    .line 677
    :cond_1b
    return-void
.end method

.method public showNewJSError(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;I)V
    .locals 1

    .line 1
    invoke-static {p2}, Lcom/facebook/react/devsupport/StackTraceHelper;->convertJsStackTrace(Lcom/facebook/react/bridge/ReadableArray;)[Lcom/facebook/react/devsupport/interfaces/StackFrame;

    .line 2
    .line 3
    .line 4
    move-result-object p2

    .line 5
    sget-object v0, Lcom/facebook/react/devsupport/interfaces/ErrorType;->JS:Lcom/facebook/react/devsupport/interfaces/ErrorType;

    .line 6
    .line 7
    invoke-direct {p0, p1, p2, p3, v0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->showNewError(Ljava/lang/String;[Lcom/facebook/react/devsupport/interfaces/StackFrame;ILcom/facebook/react/devsupport/interfaces/ErrorType;)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public showNewJavaError(Ljava/lang/String;Ljava/lang/Throwable;)V
    .locals 2

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-string v0, "ReactNative"

    .line 5
    .line 6
    const-string v1, "Exception in native call"

    .line 7
    .line 8
    invoke-static {v0, v1, p2}, Lgq0;->h(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 9
    .line 10
    .line 11
    invoke-static {p2}, Lcom/facebook/react/devsupport/StackTraceHelper;->convertJavaStackTrace(Ljava/lang/Throwable;)[Lcom/facebook/react/devsupport/interfaces/StackFrame;

    .line 12
    .line 13
    .line 14
    move-result-object p2

    .line 15
    const/4 v0, -0x1

    .line 16
    sget-object v1, Lcom/facebook/react/devsupport/interfaces/ErrorType;->NATIVE:Lcom/facebook/react/devsupport/interfaces/ErrorType;

    .line 17
    .line 18
    invoke-direct {p0, p1, p2, v0, v1}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->showNewError(Ljava/lang/String;[Lcom/facebook/react/devsupport/interfaces/StackFrame;ILcom/facebook/react/devsupport/interfaces/ErrorType;)V

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method public showPausedInDebuggerOverlay(Ljava/lang/String;Lcom/facebook/react/devsupport/interfaces/DevSupportManager$PausedInDebuggerOverlayCommandListener;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->pausedInDebuggerOverlayManager:Lcom/facebook/react/devsupport/interfaces/PausedInDebuggerOverlayManager;

    .line 8
    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/devsupport/interfaces/PausedInDebuggerOverlayManager;->showPausedInDebuggerOverlay(Ljava/lang/String;Lcom/facebook/react/devsupport/interfaces/DevSupportManager$PausedInDebuggerOverlayCommandListener;)V

    .line 12
    .line 13
    .line 14
    :cond_0
    return-void
.end method

.method public startInspector()V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->isDevSupportEnabled:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devServerHelper:Lcom/facebook/react/devsupport/DevServerHelper;

    .line 6
    .line 7
    invoke-virtual {p0}, Lcom/facebook/react/devsupport/DevServerHelper;->openInspectorConnection()V

    .line 8
    .line 9
    .line 10
    :cond_0
    return-void
.end method

.method public stopInspector()V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->devServerHelper:Lcom/facebook/react/devsupport/DevServerHelper;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/facebook/react/devsupport/DevServerHelper;->closeInspectorConnection()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public toggleElementInspector()V
    .locals 2

    .line 1
    iget-boolean v0, p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;->isDevSupportEnabled:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    new-instance v0, Lme0;

    .line 7
    .line 8
    const/4 v1, 0x0

    .line 9
    invoke-direct {v0, p0, v1}, Lme0;-><init>(Lcom/facebook/react/devsupport/DevSupportManagerBase;B)V

    .line 10
    .line 11
    .line 12
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 13
    .line 14
    .line 15
    return-void
.end method
