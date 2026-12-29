.class public final Lcom/facebook/react/ReactInstanceManagerBuilder;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/ReactInstanceManagerBuilder$Companion;
    }
.end annotation


# static fields
.field private static final Companion:Lcom/facebook/react/ReactInstanceManagerBuilder$Companion;

.field private static final TAG:Ljava/lang/String;


# instance fields
.field private application:Landroid/app/Application;

.field private choreographerProvider:Lcom/facebook/react/internal/ChoreographerProvider;

.field private currentActivity:Landroid/app/Activity;

.field private customPackagerCommandHandlers:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "+",
            "Lcom/facebook/react/packagerconnection/RequestHandler;",
            ">;"
        }
    .end annotation
.end field

.field private defaultHardwareBackBtnHandler:Lcom/facebook/react/modules/core/DefaultHardwareBackBtnHandler;

.field private devBundleDownloadListener:Lcom/facebook/react/devsupport/interfaces/DevBundleDownloadListener;

.field private devLoadingViewManager:Lcom/facebook/react/devsupport/interfaces/DevLoadingViewManager;

.field private devSupportManagerFactory:Lcom/facebook/react/devsupport/DevSupportManagerFactory;

.field private initialLifecycleState:Lcom/facebook/react/common/LifecycleState;

.field private javaScriptExecutorFactory:Lcom/facebook/react/bridge/JavaScriptExecutorFactory;

.field private jsBundleAssetUrl:Ljava/lang/String;

.field private jsBundleLoader:Lcom/facebook/react/bridge/JSBundleLoader;

.field private jsExceptionHandler:Lcom/facebook/react/bridge/JSExceptionHandler;

.field private jsMainModulePath:Ljava/lang/String;

.field private keepActivity:Z

.field private lazyViewManagersEnabled:Z

.field private minNumShakes:I

.field private minTimeLeftInFrameForNonBatchedOperationMs:I

.field private final packages:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lcom/facebook/react/ReactPackage;",
            ">;"
        }
    .end annotation
.end field

.field private pausedInDebuggerOverlayManager:Lcom/facebook/react/devsupport/interfaces/PausedInDebuggerOverlayManager;

.field private redBoxHandler:Lcom/facebook/react/devsupport/interfaces/RedBoxHandler;

.field private requireActivity:Z

.field private surfaceDelegateFactory:Lcom/facebook/react/common/SurfaceDelegateFactory;

.field private tmmDelegateBuilder:Lcom/facebook/react/ReactPackageTurboModuleManagerDelegate$Builder;

.field private uiManagerProvider:Lcom/facebook/react/bridge/UIManagerProvider;

.field private useDeveloperSupport:Z


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/ReactInstanceManagerBuilder$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/ReactInstanceManagerBuilder$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->Companion:Lcom/facebook/react/ReactInstanceManagerBuilder$Companion;

    .line 8
    .line 9
    const-string v0, "ReactInstanceManagerBuilder"

    .line 10
    .line 11
    sput-object v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->TAG:Ljava/lang/String;

    .line 12
    .line 13
    sget-object v1, Lcom/facebook/react/common/annotations/internal/LegacyArchitectureLogLevel;->ERROR:Lcom/facebook/react/common/annotations/internal/LegacyArchitectureLogLevel;

    .line 14
    .line 15
    invoke-static {v0, v1}, Lcom/facebook/react/common/annotations/internal/LegacyArchitectureLogger;->assertLegacyArchitecture(Ljava/lang/String;Lcom/facebook/react/common/annotations/internal/LegacyArchitectureLogLevel;)V

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Ljava/util/ArrayList;

    .line 5
    .line 6
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->packages:Ljava/util/List;

    .line 10
    .line 11
    const/4 v0, 0x1

    .line 12
    iput v0, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->minNumShakes:I

    .line 13
    .line 14
    const/4 v0, -0x1

    .line 15
    iput v0, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->minTimeLeftInFrameForNonBatchedOperationMs:I

    .line 16
    .line 17
    return-void
.end method

.method private final getDefaultJSExecutorFactory(Ljava/lang/String;Ljava/lang/String;Landroid/content/Context;)Lcom/facebook/react/bridge/JavaScriptExecutorFactory;
    .locals 0

    .line 1
    invoke-static {p3}, Lcom/facebook/react/ReactInstanceManager;->initializeSoLoaderIfNecessary(Landroid/content/Context;)V

    .line 2
    .line 3
    .line 4
    :try_start_0
    sget-object p0, Lcom/facebook/hermes/reactexecutor/HermesExecutor;->a:Lk31;

    .line 5
    .line 6
    sget-object p0, Lcom/facebook/hermes/reactexecutor/HermesExecutor;->b:Ljava/lang/String;

    .line 7
    .line 8
    if-nez p0, :cond_1

    .line 9
    .line 10
    const-string p0, "hermesvm"

    .line 11
    .line 12
    invoke-static {p0}, Lcom/facebook/soloader/SoLoader;->l(Ljava/lang/String;)V

    .line 13
    .line 14
    .line 15
    const-string p0, "hermes_executor"

    .line 16
    .line 17
    invoke-static {p0}, Lcom/facebook/soloader/SoLoader;->l(Ljava/lang/String;)V

    .line 18
    .line 19
    .line 20
    sget-boolean p0, Lcom/facebook/react/common/build/ReactBuildConfig;->DEBUG:Z

    .line 21
    .line 22
    if-eqz p0, :cond_0

    .line 23
    .line 24
    const-string p0, "Debug"

    .line 25
    .line 26
    goto :goto_0

    .line 27
    :cond_0
    const-string p0, "Release"

    .line 28
    .line 29
    :goto_0
    sput-object p0, Lcom/facebook/hermes/reactexecutor/HermesExecutor;->b:Ljava/lang/String;

    .line 30
    .line 31
    :cond_1
    new-instance p0, Lhw1;

    .line 32
    .line 33
    const/16 p1, 0xf

    .line 34
    .line 35
    invoke-direct {p0, p1}, Lhw1;-><init>(B)V
    :try_end_0
    .catch Ljava/lang/UnsatisfiedLinkError; {:try_start_0 .. :try_end_0} :catch_0

    .line 36
    .line 37
    .line 38
    return-object p0

    .line 39
    :catch_0
    sget-object p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->TAG:Ljava/lang/String;

    .line 40
    .line 41
    const-string p1, "Unable to load Hermes. Your application is not built correctly and will fail to execute"

    .line 42
    .line 43
    invoke-static {p0, p1}, Lgq0;->g(Ljava/lang/String;Ljava/lang/String;)V

    .line 44
    .line 45
    .line 46
    const/4 p0, 0x0

    .line 47
    return-object p0
.end method


# virtual methods
.method public final addPackage(Lcom/facebook/react/ReactPackage;)Lcom/facebook/react/ReactInstanceManagerBuilder;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->packages:Ljava/util/List;

    .line 5
    .line 6
    invoke-interface {v0, p1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    return-object p0
.end method

.method public final addPackages(Ljava/util/List;)Lcom/facebook/react/ReactInstanceManagerBuilder;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "+",
            "Lcom/facebook/react/ReactPackage;",
            ">;)",
            "Lcom/facebook/react/ReactInstanceManagerBuilder;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->packages:Ljava/util/List;

    .line 5
    .line 6
    invoke-interface {v0, p1}, Ljava/util/List;->addAll(Ljava/util/Collection;)Z

    .line 7
    .line 8
    .line 9
    return-object p0
.end method

.method public final build()Lcom/facebook/react/ReactInstanceManager;
    .locals 27

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-object v1, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->application:Landroid/app/Application;

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    if-eqz v1, :cond_7

    .line 7
    .line 8
    iget-object v3, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->initialLifecycleState:Lcom/facebook/react/common/LifecycleState;

    .line 9
    .line 10
    sget-object v4, Lcom/facebook/react/common/LifecycleState;->RESUMED:Lcom/facebook/react/common/LifecycleState;

    .line 11
    .line 12
    if-ne v3, v4, :cond_0

    .line 13
    .line 14
    iget-object v3, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->currentActivity:Landroid/app/Activity;

    .line 15
    .line 16
    if-nez v3, :cond_0

    .line 17
    .line 18
    const-string v0, "Activity needs to be set if initial lifecycle state is resumed"

    .line 19
    .line 20
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 21
    .line 22
    .line 23
    return-object v2

    .line 24
    :cond_0
    iget-boolean v3, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->useDeveloperSupport:Z

    .line 25
    .line 26
    if-nez v3, :cond_1

    .line 27
    .line 28
    iget-object v3, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->jsBundleAssetUrl:Ljava/lang/String;

    .line 29
    .line 30
    if-nez v3, :cond_1

    .line 31
    .line 32
    iget-object v3, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->jsBundleLoader:Lcom/facebook/react/bridge/JSBundleLoader;

    .line 33
    .line 34
    if-nez v3, :cond_1

    .line 35
    .line 36
    const-string v0, "JS Bundle File or Asset URL has to be provided when dev support is disabled"

    .line 37
    .line 38
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 39
    .line 40
    .line 41
    return-object v2

    .line 42
    :cond_1
    iget-object v3, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->jsMainModulePath:Ljava/lang/String;

    .line 43
    .line 44
    if-nez v3, :cond_2

    .line 45
    .line 46
    iget-object v3, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->jsBundleAssetUrl:Ljava/lang/String;

    .line 47
    .line 48
    if-nez v3, :cond_2

    .line 49
    .line 50
    iget-object v3, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->jsBundleLoader:Lcom/facebook/react/bridge/JSBundleLoader;

    .line 51
    .line 52
    if-nez v3, :cond_2

    .line 53
    .line 54
    const-string v0, "Either MainModulePath or JS Bundle File needs to be provided"

    .line 55
    .line 56
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 57
    .line 58
    .line 59
    return-object v2

    .line 60
    :cond_2
    invoke-virtual {v1}, Landroid/content/Context;->getPackageName()Ljava/lang/String;

    .line 61
    .line 62
    .line 63
    move-result-object v3

    .line 64
    invoke-static {}, Lcom/facebook/react/modules/systeminfo/AndroidInfoHelpers;->getFriendlyDeviceName()Ljava/lang/String;

    .line 65
    .line 66
    .line 67
    move-result-object v4

    .line 68
    iget-object v5, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->jsBundleAssetUrl:Ljava/lang/String;

    .line 69
    .line 70
    move-object v6, v2

    .line 71
    iget-object v2, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->currentActivity:Landroid/app/Activity;

    .line 72
    .line 73
    iget-object v7, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->defaultHardwareBackBtnHandler:Lcom/facebook/react/modules/core/DefaultHardwareBackBtnHandler;

    .line 74
    .line 75
    iget-object v8, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->javaScriptExecutorFactory:Lcom/facebook/react/bridge/JavaScriptExecutorFactory;

    .line 76
    .line 77
    if-nez v8, :cond_3

    .line 78
    .line 79
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 80
    .line 81
    .line 82
    invoke-virtual {v1}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 83
    .line 84
    .line 85
    move-result-object v8

    .line 86
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 87
    .line 88
    .line 89
    invoke-direct {v0, v3, v4, v8}, Lcom/facebook/react/ReactInstanceManagerBuilder;->getDefaultJSExecutorFactory(Ljava/lang/String;Ljava/lang/String;Landroid/content/Context;)Lcom/facebook/react/bridge/JavaScriptExecutorFactory;

    .line 90
    .line 91
    .line 92
    move-result-object v8

    .line 93
    :cond_3
    move-object v4, v8

    .line 94
    iget-object v3, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->jsBundleLoader:Lcom/facebook/react/bridge/JSBundleLoader;

    .line 95
    .line 96
    if-nez v3, :cond_4

    .line 97
    .line 98
    if-eqz v5, :cond_4

    .line 99
    .line 100
    sget-object v3, Lcom/facebook/react/bridge/JSBundleLoader;->Companion:Lcom/facebook/react/bridge/JSBundleLoader$Companion;

    .line 101
    .line 102
    const/4 v8, 0x0

    .line 103
    invoke-virtual {v3, v1, v5, v8}, Lcom/facebook/react/bridge/JSBundleLoader$Companion;->createAssetLoader(Landroid/content/Context;Ljava/lang/String;Z)Lcom/facebook/react/bridge/JSBundleLoader;

    .line 104
    .line 105
    .line 106
    move-result-object v3

    .line 107
    :cond_4
    move-object v5, v3

    .line 108
    move-object v3, v6

    .line 109
    iget-object v6, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->jsMainModulePath:Ljava/lang/String;

    .line 110
    .line 111
    move-object v8, v3

    .line 112
    move-object v3, v7

    .line 113
    iget-object v7, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->packages:Ljava/util/List;

    .line 114
    .line 115
    move-object v9, v8

    .line 116
    iget-boolean v8, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->useDeveloperSupport:Z

    .line 117
    .line 118
    iget-object v10, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->devSupportManagerFactory:Lcom/facebook/react/devsupport/DevSupportManagerFactory;

    .line 119
    .line 120
    if-nez v10, :cond_5

    .line 121
    .line 122
    new-instance v10, Lcom/facebook/react/devsupport/DefaultDevSupportManagerFactory;

    .line 123
    .line 124
    invoke-direct {v10}, Lcom/facebook/react/devsupport/DefaultDevSupportManagerFactory;-><init>()V

    .line 125
    .line 126
    .line 127
    :cond_5
    iget-boolean v11, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->requireActivity:Z

    .line 128
    .line 129
    move-object v12, v9

    .line 130
    move-object v9, v10

    .line 131
    move v10, v11

    .line 132
    iget-boolean v11, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->keepActivity:Z

    .line 133
    .line 134
    move-object v13, v12

    .line 135
    iget-object v12, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->initialLifecycleState:Lcom/facebook/react/common/LifecycleState;

    .line 136
    .line 137
    if-eqz v12, :cond_6

    .line 138
    .line 139
    iget-object v13, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->jsExceptionHandler:Lcom/facebook/react/bridge/JSExceptionHandler;

    .line 140
    .line 141
    iget-object v14, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->redBoxHandler:Lcom/facebook/react/devsupport/interfaces/RedBoxHandler;

    .line 142
    .line 143
    iget-boolean v15, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->lazyViewManagersEnabled:Z

    .line 144
    .line 145
    move-object/from16 v16, v1

    .line 146
    .line 147
    iget-object v1, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->devBundleDownloadListener:Lcom/facebook/react/devsupport/interfaces/DevBundleDownloadListener;

    .line 148
    .line 149
    move-object/from16 v17, v1

    .line 150
    .line 151
    iget v1, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->minNumShakes:I

    .line 152
    .line 153
    move/from16 v18, v1

    .line 154
    .line 155
    iget v1, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->minTimeLeftInFrameForNonBatchedOperationMs:I

    .line 156
    .line 157
    move/from16 v19, v1

    .line 158
    .line 159
    iget-object v1, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->uiManagerProvider:Lcom/facebook/react/bridge/UIManagerProvider;

    .line 160
    .line 161
    move-object/from16 v20, v1

    .line 162
    .line 163
    iget-object v1, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->customPackagerCommandHandlers:Ljava/util/Map;

    .line 164
    .line 165
    move-object/from16 v21, v1

    .line 166
    .line 167
    iget-object v1, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->tmmDelegateBuilder:Lcom/facebook/react/ReactPackageTurboModuleManagerDelegate$Builder;

    .line 168
    .line 169
    move-object/from16 v22, v1

    .line 170
    .line 171
    iget-object v1, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->surfaceDelegateFactory:Lcom/facebook/react/common/SurfaceDelegateFactory;

    .line 172
    .line 173
    move-object/from16 v23, v1

    .line 174
    .line 175
    iget-object v1, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->devLoadingViewManager:Lcom/facebook/react/devsupport/interfaces/DevLoadingViewManager;

    .line 176
    .line 177
    move-object/from16 v24, v1

    .line 178
    .line 179
    iget-object v1, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->choreographerProvider:Lcom/facebook/react/internal/ChoreographerProvider;

    .line 180
    .line 181
    iget-object v0, v0, Lcom/facebook/react/ReactInstanceManagerBuilder;->pausedInDebuggerOverlayManager:Lcom/facebook/react/devsupport/interfaces/PausedInDebuggerOverlayManager;

    .line 182
    .line 183
    move-object/from16 v25, v0

    .line 184
    .line 185
    new-instance v0, Lcom/facebook/react/ReactInstanceManager;

    .line 186
    .line 187
    move-object/from16 v26, v24

    .line 188
    .line 189
    move-object/from16 v24, v1

    .line 190
    .line 191
    move-object/from16 v1, v16

    .line 192
    .line 193
    move-object/from16 v16, v17

    .line 194
    .line 195
    move/from16 v17, v18

    .line 196
    .line 197
    move/from16 v18, v19

    .line 198
    .line 199
    move-object/from16 v19, v20

    .line 200
    .line 201
    move-object/from16 v20, v21

    .line 202
    .line 203
    move-object/from16 v21, v22

    .line 204
    .line 205
    move-object/from16 v22, v23

    .line 206
    .line 207
    move-object/from16 v23, v26

    .line 208
    .line 209
    invoke-direct/range {v0 .. v25}, Lcom/facebook/react/ReactInstanceManager;-><init>(Landroid/content/Context;Landroid/app/Activity;Lcom/facebook/react/modules/core/DefaultHardwareBackBtnHandler;Lcom/facebook/react/bridge/JavaScriptExecutorFactory;Lcom/facebook/react/bridge/JSBundleLoader;Ljava/lang/String;Ljava/util/List;ZLcom/facebook/react/devsupport/DevSupportManagerFactory;ZZLcom/facebook/react/common/LifecycleState;Lcom/facebook/react/bridge/JSExceptionHandler;Lcom/facebook/react/devsupport/interfaces/RedBoxHandler;ZLcom/facebook/react/devsupport/interfaces/DevBundleDownloadListener;IILcom/facebook/react/bridge/UIManagerProvider;Ljava/util/Map;Lcom/facebook/react/ReactPackageTurboModuleManagerDelegate$Builder;Lcom/facebook/react/common/SurfaceDelegateFactory;Lcom/facebook/react/devsupport/interfaces/DevLoadingViewManager;Lcom/facebook/react/internal/ChoreographerProvider;Lcom/facebook/react/devsupport/interfaces/PausedInDebuggerOverlayManager;)V

    .line 210
    .line 211
    .line 212
    return-object v0

    .line 213
    :cond_6
    const-string v0, "Initial lifecycle state was not set"

    .line 214
    .line 215
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 216
    .line 217
    .line 218
    return-object v13

    .line 219
    :cond_7
    move-object v13, v2

    .line 220
    const-string v0, "Application property has not been set with this builder"

    .line 221
    .line 222
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 223
    .line 224
    .line 225
    return-object v13
.end method

.method public final setApplication(Landroid/app/Application;)Lcom/facebook/react/ReactInstanceManagerBuilder;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->application:Landroid/app/Application;

    .line 5
    .line 6
    return-object p0
.end method

.method public final setBundleAssetName(Ljava/lang/String;)Lcom/facebook/react/ReactInstanceManagerBuilder;
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    if-nez p1, :cond_0

    .line 3
    .line 4
    move-object p1, v0

    .line 5
    goto :goto_0

    .line 6
    :cond_0
    const-string v1, "assets://"

    .line 7
    .line 8
    invoke-virtual {v1, p1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 9
    .line 10
    .line 11
    move-result-object p1

    .line 12
    :goto_0
    iput-object p1, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->jsBundleAssetUrl:Ljava/lang/String;

    .line 13
    .line 14
    iput-object v0, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->jsBundleLoader:Lcom/facebook/react/bridge/JSBundleLoader;

    .line 15
    .line 16
    return-object p0
.end method

.method public final setChoreographerProvider(Lcom/facebook/react/internal/ChoreographerProvider;)Lcom/facebook/react/ReactInstanceManagerBuilder;
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->choreographerProvider:Lcom/facebook/react/internal/ChoreographerProvider;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setCurrentActivity(Landroid/app/Activity;)Lcom/facebook/react/ReactInstanceManagerBuilder;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->currentActivity:Landroid/app/Activity;

    .line 5
    .line 6
    return-object p0
.end method

.method public final setCustomPackagerCommandHandlers(Ljava/util/Map;)Lcom/facebook/react/ReactInstanceManagerBuilder;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "+",
            "Lcom/facebook/react/packagerconnection/RequestHandler;",
            ">;)",
            "Lcom/facebook/react/ReactInstanceManagerBuilder;"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->customPackagerCommandHandlers:Ljava/util/Map;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setDefaultHardwareBackBtnHandler(Lcom/facebook/react/modules/core/DefaultHardwareBackBtnHandler;)Lcom/facebook/react/ReactInstanceManagerBuilder;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->defaultHardwareBackBtnHandler:Lcom/facebook/react/modules/core/DefaultHardwareBackBtnHandler;

    .line 5
    .line 6
    return-object p0
.end method

.method public final setDevBundleDownloadListener(Lcom/facebook/react/devsupport/interfaces/DevBundleDownloadListener;)Lcom/facebook/react/ReactInstanceManagerBuilder;
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->devBundleDownloadListener:Lcom/facebook/react/devsupport/interfaces/DevBundleDownloadListener;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setDevLoadingViewManager(Lcom/facebook/react/devsupport/interfaces/DevLoadingViewManager;)Lcom/facebook/react/ReactInstanceManagerBuilder;
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->devLoadingViewManager:Lcom/facebook/react/devsupport/interfaces/DevLoadingViewManager;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setDevSupportManagerFactory(Lcom/facebook/react/devsupport/DevSupportManagerFactory;)Lcom/facebook/react/ReactInstanceManagerBuilder;
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->devSupportManagerFactory:Lcom/facebook/react/devsupport/DevSupportManagerFactory;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setInitialLifecycleState(Lcom/facebook/react/common/LifecycleState;)Lcom/facebook/react/ReactInstanceManagerBuilder;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->initialLifecycleState:Lcom/facebook/react/common/LifecycleState;

    .line 5
    .line 6
    return-object p0
.end method

.method public final setJSBundleFile(Ljava/lang/String;)Lcom/facebook/react/ReactInstanceManagerBuilder;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    const-string v1, "assets://"

    .line 6
    .line 7
    invoke-static {p1, v1, v0}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    iput-object p1, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->jsBundleAssetUrl:Ljava/lang/String;

    .line 14
    .line 15
    const/4 p1, 0x0

    .line 16
    iput-object p1, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->jsBundleLoader:Lcom/facebook/react/bridge/JSBundleLoader;

    .line 17
    .line 18
    return-object p0

    .line 19
    :cond_0
    sget-object v0, Lcom/facebook/react/bridge/JSBundleLoader;->Companion:Lcom/facebook/react/bridge/JSBundleLoader$Companion;

    .line 20
    .line 21
    invoke-virtual {v0, p1}, Lcom/facebook/react/bridge/JSBundleLoader$Companion;->createFileLoader(Ljava/lang/String;)Lcom/facebook/react/bridge/JSBundleLoader;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    invoke-virtual {p0, p1}, Lcom/facebook/react/ReactInstanceManagerBuilder;->setJSBundleLoader(Lcom/facebook/react/bridge/JSBundleLoader;)Lcom/facebook/react/ReactInstanceManagerBuilder;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    return-object p0
.end method

.method public final setJSBundleLoader(Lcom/facebook/react/bridge/JSBundleLoader;)Lcom/facebook/react/ReactInstanceManagerBuilder;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->jsBundleLoader:Lcom/facebook/react/bridge/JSBundleLoader;

    .line 5
    .line 6
    const/4 p1, 0x0

    .line 7
    iput-object p1, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->jsBundleAssetUrl:Ljava/lang/String;

    .line 8
    .line 9
    return-object p0
.end method

.method public final setJSExceptionHandler(Lcom/facebook/react/bridge/JSExceptionHandler;)Lcom/facebook/react/ReactInstanceManagerBuilder;
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->jsExceptionHandler:Lcom/facebook/react/bridge/JSExceptionHandler;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setJSMainModulePath(Ljava/lang/String;)Lcom/facebook/react/ReactInstanceManagerBuilder;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->jsMainModulePath:Ljava/lang/String;

    .line 5
    .line 6
    return-object p0
.end method

.method public final setJavaScriptExecutorFactory(Lcom/facebook/react/bridge/JavaScriptExecutorFactory;)Lcom/facebook/react/ReactInstanceManagerBuilder;
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->javaScriptExecutorFactory:Lcom/facebook/react/bridge/JavaScriptExecutorFactory;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setKeepActivity(Z)Lcom/facebook/react/ReactInstanceManagerBuilder;
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->keepActivity:Z

    .line 2
    .line 3
    return-object p0
.end method

.method public final setLazyViewManagersEnabled(Z)Lcom/facebook/react/ReactInstanceManagerBuilder;
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->lazyViewManagersEnabled:Z

    .line 2
    .line 3
    return-object p0
.end method

.method public final setMinNumShakes(I)Lcom/facebook/react/ReactInstanceManagerBuilder;
    .locals 0

    .line 1
    iput p1, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->minNumShakes:I

    .line 2
    .line 3
    return-object p0
.end method

.method public final setMinTimeLeftInFrameForNonBatchedOperationMs(I)Lcom/facebook/react/ReactInstanceManagerBuilder;
    .locals 0

    .line 1
    iput p1, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->minTimeLeftInFrameForNonBatchedOperationMs:I

    .line 2
    .line 3
    return-object p0
.end method

.method public final setPausedInDebuggerOverlayManager(Lcom/facebook/react/devsupport/interfaces/PausedInDebuggerOverlayManager;)Lcom/facebook/react/ReactInstanceManagerBuilder;
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->pausedInDebuggerOverlayManager:Lcom/facebook/react/devsupport/interfaces/PausedInDebuggerOverlayManager;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setReactPackageTurboModuleManagerDelegateBuilder(Lcom/facebook/react/ReactPackageTurboModuleManagerDelegate$Builder;)Lcom/facebook/react/ReactInstanceManagerBuilder;
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->tmmDelegateBuilder:Lcom/facebook/react/ReactPackageTurboModuleManagerDelegate$Builder;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setRedBoxHandler(Lcom/facebook/react/devsupport/interfaces/RedBoxHandler;)Lcom/facebook/react/ReactInstanceManagerBuilder;
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->redBoxHandler:Lcom/facebook/react/devsupport/interfaces/RedBoxHandler;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setRequireActivity(Z)Lcom/facebook/react/ReactInstanceManagerBuilder;
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->requireActivity:Z

    .line 2
    .line 3
    return-object p0
.end method

.method public final setSurfaceDelegateFactory(Lcom/facebook/react/common/SurfaceDelegateFactory;)Lcom/facebook/react/ReactInstanceManagerBuilder;
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->surfaceDelegateFactory:Lcom/facebook/react/common/SurfaceDelegateFactory;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setUIManagerProvider(Lcom/facebook/react/bridge/UIManagerProvider;)Lcom/facebook/react/ReactInstanceManagerBuilder;
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->uiManagerProvider:Lcom/facebook/react/bridge/UIManagerProvider;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setUseDeveloperSupport(Z)Lcom/facebook/react/ReactInstanceManagerBuilder;
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/facebook/react/ReactInstanceManagerBuilder;->useDeveloperSupport:Z

    .line 2
    .line 3
    return-object p0
.end method
