.class public final Lcom/margelo/nitro/camera/VisionCamera;
.super Lcom/margelo/nitro/camera/HybridCameraFactorySpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final cameraProviderFuture:Lom1;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lom1;"
        }
    .end annotation
.end field

.field private final normalizedMeteringPointFactory$delegate:Lkotlin/Lazy;


# direct methods
.method public constructor <init>()V
    .locals 2

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/camera/HybridCameraFactorySpec;-><init>()V

    .line 2
    .line 3
    .line 4
    sget-object v0, Lu52;->X:Lu52;

    .line 5
    .line 6
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/VisionCamera;->getContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    invoke-static {v0}, Luv3;->b(Landroid/content/ContextWrapper;)Lrz;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    iput-object v0, p0, Lcom/margelo/nitro/camera/VisionCamera;->cameraProviderFuture:Lom1;

    .line 15
    .line 16
    new-instance v0, Lji1;

    .line 17
    .line 18
    const/16 v1, 0x1b

    .line 19
    .line 20
    invoke-direct {v0, v1}, Lji1;-><init>(B)V

    .line 21
    .line 22
    .line 23
    new-instance v1, Lxt2;

    .line 24
    .line 25
    invoke-direct {v1, v0}, Lxt2;-><init>(Lsy0;)V

    .line 26
    .line 27
    .line 28
    iput-object v1, p0, Lcom/margelo/nitro/camera/VisionCamera;->normalizedMeteringPointFactory$delegate:Lkotlin/Lazy;

    .line 29
    .line 30
    return-void
.end method

.method private final getNormalizedMeteringPointFactory()Lws2;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/VisionCamera;->normalizedMeteringPointFactory$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lws2;

    .line 8
    .line 9
    return-object p0
.end method

.method public static synthetic l()Lws2;
    .locals 1

    .line 1
    invoke-static {}, Lcom/margelo/nitro/camera/VisionCamera;->normalizedMeteringPointFactory_delegate$lambda$0()Lws2;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method private static final normalizedMeteringPointFactory_delegate$lambda$0()Lws2;
    .locals 1

    .line 1
    new-instance v0, Lws2;

    .line 2
    .line 3
    invoke-direct {v0}, Los1;-><init>()V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method


# virtual methods
.method public createCameraSession(Z)Lcom/margelo/nitro/core/Promise;
    .locals 3
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(Z)",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/camera/HybridCameraSessionSpec;",
            ">;"
        }
    .end annotation

    .line 1
    sget-object p1, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 2
    .line 3
    new-instance v0, Lo83;

    .line 4
    .line 5
    const/4 v1, 0x0

    .line 6
    const/4 v2, 0x0

    .line 7
    invoke-direct {v0, p0, v2, v1}, Lo83;-><init>(Lcom/margelo/nitro/camera/VisionCamera;Lq60;B)V

    .line 8
    .line 9
    .line 10
    invoke-static {p1, v0}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    return-object p0
.end method

.method public createDepthFrameOutput(Lcom/margelo/nitro/camera/DepthFrameOutputOptions;)Lcom/margelo/nitro/camera/HybridCameraDepthFrameOutputSpec;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lt61;

    .line 5
    .line 6
    invoke-direct {p0, p1}, Lt61;-><init>(Lcom/margelo/nitro/camera/DepthFrameOutputOptions;)V

    .line 7
    .line 8
    .line 9
    return-object p0
.end method

.method public createDeviceFactory()Lcom/margelo/nitro/core/Promise;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/camera/HybridCameraDeviceFactorySpec;",
            ">;"
        }
    .end annotation

    .line 1
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 2
    .line 3
    new-instance v1, Lo83;

    .line 4
    .line 5
    const/4 v2, 0x1

    .line 6
    const/4 v3, 0x0

    .line 7
    invoke-direct {v1, p0, v3, v2}, Lo83;-><init>(Lcom/margelo/nitro/camera/VisionCamera;Lq60;B)V

    .line 8
    .line 9
    .line 10
    invoke-static {v0, v1}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    return-object p0
.end method

.method public createFrameOutput(Lcom/margelo/nitro/camera/FrameOutputOptions;)Lcom/margelo/nitro/camera/HybridCameraFrameOutputSpec;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, La71;

    .line 5
    .line 6
    invoke-direct {p0, p1}, La71;-><init>(Lcom/margelo/nitro/camera/FrameOutputOptions;)V

    .line 7
    .line 8
    .line 9
    return-object p0
.end method

.method public createFrameRenderer()Lcom/margelo/nitro/camera/HybridFrameRendererSpec;
    .locals 0

    .line 1
    new-instance p0, Ld71;

    .line 2
    .line 3
    invoke-direct {p0}, Lcom/margelo/nitro/camera/HybridFrameRendererSpec;-><init>()V

    .line 4
    .line 5
    .line 6
    return-object p0
.end method

.method public createNormalizedMeteringPoint(DDLjava/lang/Double;)Lcom/margelo/nitro/camera/HybridMeteringPointSpec;
    .locals 7

    .line 1
    if-eqz p5, :cond_0

    .line 2
    .line 3
    invoke-direct {p0}, Lcom/margelo/nitro/camera/VisionCamera;->getNormalizedMeteringPointFactory()Lws2;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    double-to-float v0, p1

    .line 8
    double-to-float v1, p3

    .line 9
    invoke-virtual {p5}, Ljava/lang/Double;->doubleValue()D

    .line 10
    .line 11
    .line 12
    move-result-wide v2

    .line 13
    double-to-float v2, v2

    .line 14
    invoke-virtual {p0, v0, v1, v2}, Los1;->b(FFF)Lns1;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    :goto_0
    move-object v6, p0

    .line 19
    goto :goto_1

    .line 20
    :cond_0
    invoke-direct {p0}, Lcom/margelo/nitro/camera/VisionCamera;->getNormalizedMeteringPointFactory()Lws2;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    double-to-float v0, p1

    .line 25
    double-to-float v1, p3

    .line 26
    const v2, 0x3e19999a    # 0.15f

    .line 27
    .line 28
    .line 29
    invoke-virtual {p0, v0, v1, v2}, Los1;->b(FFF)Lns1;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    goto :goto_0

    .line 34
    :goto_1
    new-instance v0, Lf81;

    .line 35
    .line 36
    move-wide v1, p1

    .line 37
    move-wide v3, p3

    .line 38
    move-object v5, p5

    .line 39
    invoke-direct/range {v0 .. v6}, Lf81;-><init>(DDLjava/lang/Double;Lns1;)V

    .line 40
    .line 41
    .line 42
    return-object v0
.end method

.method public createObjectOutput(Lcom/margelo/nitro/camera/ObjectOutputOptions;)Lcom/margelo/nitro/camera/HybridCameraObjectOutputSpec;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Ljava/lang/Error;

    .line 5
    .line 6
    const-string p1, "CameraObjectOutput is not available on Android!"

    .line 7
    .line 8
    invoke-direct {p0, p1}, Ljava/lang/Error;-><init>(Ljava/lang/String;)V

    .line 9
    .line 10
    .line 11
    throw p0
.end method

.method public createOrientationManager(Lcom/margelo/nitro/camera/OrientationSource;)Lcom/margelo/nitro/camera/HybridOrientationManagerSpec;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object p0, Ln83;->a:[I

    .line 5
    .line 6
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    aget p0, p0, v0

    .line 11
    .line 12
    const/4 v0, 0x1

    .line 13
    if-eq p0, v0, :cond_1

    .line 14
    .line 15
    const/4 v0, 0x2

    .line 16
    if-ne p0, v0, :cond_0

    .line 17
    .line 18
    new-instance p0, Lw61;

    .line 19
    .line 20
    invoke-direct {p0}, Lw61;-><init>()V

    .line 21
    .line 22
    .line 23
    return-object p0

    .line 24
    :cond_0
    invoke-static {p1}, Loy3;->c(Ljava/lang/Object;)V

    .line 25
    .line 26
    .line 27
    const/4 p0, 0x0

    .line 28
    throw p0

    .line 29
    :cond_1
    new-instance p0, Ld81;

    .line 30
    .line 31
    invoke-direct {p0}, Ld81;-><init>()V

    .line 32
    .line 33
    .line 34
    return-object p0
.end method

.method public createOutputSynchronizer([Lcom/margelo/nitro/camera/HybridCameraOutputSpec;)Lcom/margelo/nitro/camera/HybridCameraOutputSynchronizerSpec;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Ljava/lang/Error;

    .line 5
    .line 6
    const-string p1, "OutputSynchronizer is not available on Android!"

    .line 7
    .line 8
    invoke-direct {p0, p1}, Ljava/lang/Error;-><init>(Ljava/lang/String;)V

    .line 9
    .line 10
    .line 11
    throw p0
.end method

.method public createPhotoOutput(Lcom/margelo/nitro/camera/PhotoOutputOptions;)Lcom/margelo/nitro/camera/HybridCameraPhotoOutputSpec;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lv81;

    .line 5
    .line 6
    invoke-direct {p0, p1}, Lv81;-><init>(Lcom/margelo/nitro/camera/PhotoOutputOptions;)V

    .line 7
    .line 8
    .line 9
    return-object p0
.end method

.method public createPreviewOutput()Lcom/margelo/nitro/camera/HybridCameraPreviewOutputSpec;
    .locals 0

    .line 1
    new-instance p0, Lz81;

    .line 2
    .line 3
    invoke-direct {p0}, Lz81;-><init>()V

    .line 4
    .line 5
    .line 6
    return-object p0
.end method

.method public createTapToFocusGestureController()Lcom/margelo/nitro/camera/HybridTapToFocusGestureControllerSpec;
    .locals 0

    .line 1
    new-instance p0, Ll91;

    .line 2
    .line 3
    invoke-direct {p0}, Ll91;-><init>()V

    .line 4
    .line 5
    .line 6
    return-object p0
.end method

.method public createVideoOutput(Lcom/margelo/nitro/camera/VideoOutputOptions;)Lcom/margelo/nitro/camera/HybridCameraVideoOutputSpec;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lo91;

    .line 5
    .line 6
    invoke-direct {p0, p1}, Lo91;-><init>(Lcom/margelo/nitro/camera/VideoOutputOptions;)V

    .line 7
    .line 8
    .line 9
    return-object p0
.end method

.method public createZoomGestureController()Lcom/margelo/nitro/camera/HybridZoomGestureControllerSpec;
    .locals 0

    .line 1
    new-instance p0, Lv91;

    .line 2
    .line 3
    invoke-direct {p0}, Lv91;-><init>()V

    .line 4
    .line 5
    .line 6
    return-object p0
.end method

.method public getCameraPermissionStatus()Lcom/margelo/nitro/camera/PermissionStatus;
    .locals 1

    .line 1
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/VisionCamera;->getContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    const-string v0, "android.permission.CAMERA"

    .line 6
    .line 7
    invoke-static {p0, v0}, Liw3;->a(Lcom/facebook/react/bridge/ReactApplicationContext;Ljava/lang/String;)Lcom/margelo/nitro/camera/PermissionStatus;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0
.end method

.method public final getCameraProviderFuture()Lom1;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lom1;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/VisionCamera;->cameraProviderFuture:Lom1;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getContext()Lcom/facebook/react/bridge/ReactApplicationContext;
    .locals 0

    .line 1
    sget-object p0, Lcom/margelo/nitro/NitroModules;->Companion:Lcw1;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-static {}, Lcom/margelo/nitro/NitroModules;->access$getApplicationContext$cp()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    if-eqz p0, :cond_0

    .line 11
    .line 12
    return-object p0

    .line 13
    :cond_0
    const-string p0, "No ApplicationContext set!"

    .line 14
    .line 15
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    const/4 p0, 0x0

    .line 19
    return-object p0
.end method

.method public getMicrophonePermissionStatus()Lcom/margelo/nitro/camera/PermissionStatus;
    .locals 1

    .line 1
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/VisionCamera;->getContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    const-string v0, "android.permission.RECORD_AUDIO"

    .line 6
    .line 7
    invoke-static {p0, v0}, Liw3;->a(Lcom/facebook/react/bridge/ReactApplicationContext;Ljava/lang/String;)Lcom/margelo/nitro/camera/PermissionStatus;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0
.end method

.method public getSupportsMultiCamSessions()Z
    .locals 1

    .line 1
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/VisionCamera;->getContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Landroid/content/Context;->getPackageManager()Landroid/content/pm/PackageManager;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    const-string v0, "android.hardware.camera.concurrent"

    .line 10
    .line 11
    invoke-virtual {p0, v0}, Landroid/content/pm/PackageManager;->hasSystemFeature(Ljava/lang/String;)Z

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    return p0
.end method

.method public requestCameraPermission()Lcom/margelo/nitro/core/Promise;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lcom/margelo/nitro/core/Promise<",
            "Ljava/lang/Boolean;",
            ">;"
        }
    .end annotation

    .line 1
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 2
    .line 3
    new-instance v1, Lo83;

    .line 4
    .line 5
    const/4 v2, 0x2

    .line 6
    const/4 v3, 0x0

    .line 7
    invoke-direct {v1, p0, v3, v2}, Lo83;-><init>(Lcom/margelo/nitro/camera/VisionCamera;Lq60;B)V

    .line 8
    .line 9
    .line 10
    invoke-static {v0, v1}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    return-object p0
.end method

.method public requestMicrophonePermission()Lcom/margelo/nitro/core/Promise;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lcom/margelo/nitro/core/Promise<",
            "Ljava/lang/Boolean;",
            ">;"
        }
    .end annotation

    .line 1
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 2
    .line 3
    new-instance v1, Lo83;

    .line 4
    .line 5
    const/4 v2, 0x3

    .line 6
    const/4 v3, 0x0

    .line 7
    invoke-direct {v1, p0, v3, v2}, Lo83;-><init>(Lcom/margelo/nitro/camera/VisionCamera;Lq60;B)V

    .line 8
    .line 9
    .line 10
    invoke-static {v0, v1}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    return-object p0
.end method

.method public resolveConstraints(Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;[Lcom/margelo/nitro/camera/CameraOutputConfiguration;[Lcom/margelo/nitro/camera/Constraint;Ljava/lang/Boolean;)Lcom/margelo/nitro/core/Promise;
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;",
            "[",
            "Lcom/margelo/nitro/camera/CameraOutputConfiguration;",
            "[",
            "Lcom/margelo/nitro/camera/Constraint;",
            "Ljava/lang/Boolean;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/camera/HybridCameraSessionConfigSpec;",
            ">;"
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
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    sget-object p0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 11
    .line 12
    new-instance v0, Llv;

    .line 13
    .line 14
    const/4 v5, 0x4

    .line 15
    const/4 v4, 0x0

    .line 16
    move-object v1, p1

    .line 17
    move-object v2, p2

    .line 18
    move-object v3, p3

    .line 19
    invoke-direct/range {v0 .. v5}, Llv;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 20
    .line 21
    .line 22
    invoke-static {p0, v0}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    return-object p0
.end method
