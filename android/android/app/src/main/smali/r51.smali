.class public final Lr51;
.super Lcom/margelo/nitro/camera/HybridCameraControllerSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final W:Lfq;

.field public final X:Lw51;

.field public Y:Landroid/animation/ValueAnimator;


# direct methods
.method public constructor <init>(Lfq;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/camera/HybridCameraControllerSpec;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lr51;->W:Lfq;

    .line 5
    .line 6
    new-instance v0, Lw51;

    .line 7
    .line 8
    invoke-interface {p1}, Lfq;->a()Lzs;

    .line 9
    .line 10
    .line 11
    move-result-object p1

    .line 12
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    invoke-direct {v0, p1}, Lw51;-><init>(Lzs;)V

    .line 16
    .line 17
    .line 18
    iput-object v0, p0, Lr51;->X:Lw51;

    .line 19
    .line 20
    return-void
.end method


# virtual methods
.method public final addSubjectAreaChangedListener(Lsy0;)Lcom/margelo/nitro/camera/ListenerSubscription;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/margelo/nitro/camera/ListenerSubscription;

    .line 5
    .line 6
    new-instance p1, Lz3;

    .line 7
    .line 8
    const/16 v0, 0x11

    .line 9
    .line 10
    invoke-direct {p1, v0}, Lz3;-><init>(B)V

    .line 11
    .line 12
    .line 13
    invoke-direct {p0, p1}, Lcom/margelo/nitro/camera/ListenerSubscription;-><init>(Lsy0;)V

    .line 14
    .line 15
    .line 16
    return-object p0
.end method

.method public final cancelZoomAnimation()Lcom/margelo/nitro/core/Promise;
    .locals 1

    .line 1
    iget-object v0, p0, Lr51;->Y:Landroid/animation/ValueAnimator;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {v0}, Landroid/animation/ValueAnimator;->cancel()V

    .line 6
    .line 7
    .line 8
    :cond_0
    const/4 v0, 0x0

    .line 9
    iput-object v0, p0, Lr51;->Y:Landroid/animation/ValueAnimator;

    .line 10
    .line 11
    sget-object p0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 12
    .line 13
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    new-instance p0, Lcom/margelo/nitro/core/Promise;

    .line 20
    .line 21
    invoke-direct {p0}, Lcom/margelo/nitro/core/Promise;-><init>()V

    .line 22
    .line 23
    .line 24
    sget-object v0, Ln13;->a:Ln13;

    .line 25
    .line 26
    invoke-virtual {p0, v0}, Lcom/margelo/nitro/core/Promise;->resolve(Ljava/lang/Object;)V

    .line 27
    .line 28
    .line 29
    return-object p0
.end method

.method public final configure(Lcom/margelo/nitro/camera/CameraControllerConfiguration;)Lcom/margelo/nitro/core/Promise;
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 5
    .line 6
    new-instance v1, Lm51;

    .line 7
    .line 8
    const/4 v2, 0x0

    .line 9
    const/4 v3, 0x0

    .line 10
    invoke-direct {v1, p1, p0, v3, v2}, Lm51;-><init>(Ljava/lang/Object;Lcom/margelo/nitro/core/HybridObject;Lq60;B)V

    .line 11
    .line 12
    .line 13
    invoke-static {v0, v1}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method public final convertWhiteBalanceTemperatureAndTintValues(Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint;)Lcom/margelo/nitro/camera/WhiteBalanceGains;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Ljava/lang/Error;

    .line 5
    .line 6
    const-string p1, "Locking White Balance Gains is not yet supported on Android! You can use AWB metering locks (`focusTo(point, { modes: [\'AWB\'], adaptiveness: \'locked\' })`) instead."

    .line 7
    .line 8
    invoke-direct {p0, p1}, Ljava/lang/Error;-><init>(Ljava/lang/String;)V

    .line 9
    .line 10
    .line 11
    throw p0
.end method

.method public final enableTorchWithStrength(D)Lcom/margelo/nitro/core/Promise;
    .locals 3

    .line 1
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 2
    .line 3
    new-instance v1, Ln51;

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v1, p0, p1, p2, v2}, Ln51;-><init>(Lr51;DLq60;)V

    .line 7
    .line 8
    .line 9
    invoke-static {v0, v1}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method public final focusTo(Lcom/margelo/nitro/camera/HybridMeteringPointSpec;Lcom/margelo/nitro/camera/FocusOptions;)Lcom/margelo/nitro/core/Promise;
    .locals 7

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 8
    .line 9
    new-instance v1, Lm51;

    .line 10
    .line 11
    const/4 v6, 0x1

    .line 12
    const/4 v5, 0x0

    .line 13
    move-object v4, p0

    .line 14
    move-object v2, p1

    .line 15
    move-object v3, p2

    .line 16
    invoke-direct/range {v1 .. v6}, Lm51;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 17
    .line 18
    .line 19
    invoke-static {v0, v1}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0
.end method

.method public final getDevice()Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;
    .locals 0

    .line 1
    iget-object p0, p0, Lr51;->X:Lw51;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getDisplayableZoomFactor()D
    .locals 4

    .line 1
    invoke-virtual {p0}, Lr51;->getZoom()D

    .line 2
    .line 3
    .line 4
    move-result-wide v0

    .line 5
    iget-object p0, p0, Lr51;->W:Lfq;

    .line 6
    .line 7
    invoke-interface {p0}, Lfq;->a()Lzs;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-interface {p0}, Lzs;->x0()F

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    float-to-double v2, p0

    .line 16
    mul-double/2addr v0, v2

    .line 17
    return-wide v0
.end method

.method public final getExposureBias()D
    .locals 2

    .line 1
    iget-object p0, p0, Lr51;->W:Lfq;

    .line 2
    .line 3
    invoke-interface {p0}, Lfq;->a()Lzs;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-interface {p0}, Lzs;->O()Lqn0;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    iget p0, p0, Lqn0;->b:I

    .line 12
    .line 13
    int-to-double v0, p0

    .line 14
    return-wide v0
.end method

.method public final getExposureDuration()D
    .locals 2

    .line 1
    const-wide/16 v0, 0x0

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getExposureMode()Lcom/margelo/nitro/camera/ExposureMode;
    .locals 0

    .line 1
    sget-object p0, Lcom/margelo/nitro/camera/ExposureMode;->CONTINUOUS_AUTO_EXPOSURE:Lcom/margelo/nitro/camera/ExposureMode;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getFocusMode()Lcom/margelo/nitro/camera/FocusMode;
    .locals 0

    .line 1
    sget-object p0, Lcom/margelo/nitro/camera/FocusMode;->CONTINUOUS_AUTO_FOCUS:Lcom/margelo/nitro/camera/FocusMode;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getIso()D
    .locals 2

    .line 1
    const-wide/16 v0, 0x0

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getLensPosition()D
    .locals 2

    .line 1
    const-wide/16 v0, 0x0

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getMaxExposureDuration()D
    .locals 2

    .line 1
    const-wide/16 v0, 0x0

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getMaxISO()D
    .locals 2

    .line 1
    const-wide/16 v0, 0x0

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getMaxZoom()D
    .locals 2

    .line 1
    iget-object p0, p0, Lr51;->W:Lfq;

    .line 2
    .line 3
    invoke-interface {p0}, Lfq;->a()Lzs;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-interface {p0}, Lzs;->v0()Landroidx/lifecycle/b;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-virtual {p0}, Landroidx/lifecycle/b;->d()Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    check-cast p0, Lgd3;

    .line 16
    .line 17
    if-eqz p0, :cond_0

    .line 18
    .line 19
    invoke-virtual {p0}, Lgd3;->c()F

    .line 20
    .line 21
    .line 22
    move-result p0

    .line 23
    float-to-double v0, p0

    .line 24
    return-wide v0

    .line 25
    :cond_0
    const-wide/high16 v0, 0x3ff0000000000000L    # 1.0

    .line 26
    .line 27
    return-wide v0
.end method

.method public final getMinExposureDuration()D
    .locals 2

    .line 1
    const-wide/16 v0, 0x0

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getMinISO()D
    .locals 2

    .line 1
    const-wide/16 v0, 0x0

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getMinZoom()D
    .locals 2

    .line 1
    iget-object p0, p0, Lr51;->W:Lfq;

    .line 2
    .line 3
    invoke-interface {p0}, Lfq;->a()Lzs;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-interface {p0}, Lzs;->v0()Landroidx/lifecycle/b;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-virtual {p0}, Landroidx/lifecycle/b;->d()Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    check-cast p0, Lgd3;

    .line 16
    .line 17
    if-eqz p0, :cond_0

    .line 18
    .line 19
    invoke-virtual {p0}, Lgd3;->d()F

    .line 20
    .line 21
    .line 22
    move-result p0

    .line 23
    float-to-double v0, p0

    .line 24
    return-wide v0

    .line 25
    :cond_0
    const-wide/high16 v0, 0x3ff0000000000000L    # 1.0

    .line 26
    .line 27
    return-wide v0
.end method

.method public final getTorchMode()Lcom/margelo/nitro/camera/TorchMode;
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/TorchMode;->Companion:Lmy2;

    .line 2
    .line 3
    iget-object p0, p0, Lr51;->W:Lfq;

    .line 4
    .line 5
    invoke-interface {p0}, Lfq;->a()Lzs;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-interface {p0}, Lzs;->s()Landroidx/lifecycle/b;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-virtual {p0}, Landroidx/lifecycle/b;->d()Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    check-cast p0, Ljava/lang/Integer;

    .line 18
    .line 19
    if-eqz p0, :cond_0

    .line 20
    .line 21
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 22
    .line 23
    .line 24
    move-result p0

    .line 25
    goto :goto_0

    .line 26
    :cond_0
    const/4 p0, 0x0

    .line 27
    :goto_0
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 28
    .line 29
    .line 30
    if-eqz p0, :cond_2

    .line 31
    .line 32
    const/4 v0, 0x1

    .line 33
    if-eq p0, v0, :cond_1

    .line 34
    .line 35
    sget-object p0, Lcom/margelo/nitro/camera/TorchMode;->OFF:Lcom/margelo/nitro/camera/TorchMode;

    .line 36
    .line 37
    return-object p0

    .line 38
    :cond_1
    sget-object p0, Lcom/margelo/nitro/camera/TorchMode;->ON:Lcom/margelo/nitro/camera/TorchMode;

    .line 39
    .line 40
    return-object p0

    .line 41
    :cond_2
    sget-object p0, Lcom/margelo/nitro/camera/TorchMode;->OFF:Lcom/margelo/nitro/camera/TorchMode;

    .line 42
    .line 43
    return-object p0
.end method

.method public final getTorchStrength()D
    .locals 2

    .line 1
    iget-object p0, p0, Lr51;->W:Lfq;

    .line 2
    .line 3
    invoke-interface {p0}, Lfq;->a()Lzs;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-interface {p0}, Lzs;->Y()Landroidx/lifecycle/b;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-virtual {p0}, Landroidx/lifecycle/b;->d()Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    check-cast p0, Ljava/lang/Integer;

    .line 16
    .line 17
    if-eqz p0, :cond_0

    .line 18
    .line 19
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 20
    .line 21
    .line 22
    move-result p0

    .line 23
    int-to-double v0, p0

    .line 24
    return-wide v0

    .line 25
    :cond_0
    const-wide/16 v0, 0x0

    .line 26
    .line 27
    return-wide v0
.end method

.method public final getWhiteBalanceGains()Lcom/margelo/nitro/camera/WhiteBalanceGains;
    .locals 7

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/WhiteBalanceGains;

    .line 2
    .line 3
    const-wide/16 v3, 0x0

    .line 4
    .line 5
    const-wide/16 v5, 0x0

    .line 6
    .line 7
    const-wide/16 v1, 0x0

    .line 8
    .line 9
    invoke-direct/range {v0 .. v6}, Lcom/margelo/nitro/camera/WhiteBalanceGains;-><init>(DDD)V

    .line 10
    .line 11
    .line 12
    return-object v0
.end method

.method public final getWhiteBalanceMode()Lcom/margelo/nitro/camera/WhiteBalanceMode;
    .locals 0

    .line 1
    sget-object p0, Lcom/margelo/nitro/camera/WhiteBalanceMode;->CONTINUOUS_AUTO_WHITE_BALANCE:Lcom/margelo/nitro/camera/WhiteBalanceMode;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getZoom()D
    .locals 2

    .line 1
    iget-object p0, p0, Lr51;->W:Lfq;

    .line 2
    .line 3
    invoke-interface {p0}, Lfq;->a()Lzs;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-interface {p0}, Lzs;->v0()Landroidx/lifecycle/b;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-virtual {p0}, Landroidx/lifecycle/b;->d()Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    check-cast p0, Lgd3;

    .line 16
    .line 17
    if-eqz p0, :cond_0

    .line 18
    .line 19
    invoke-virtual {p0}, Lgd3;->e()F

    .line 20
    .line 21
    .line 22
    move-result p0

    .line 23
    float-to-double v0, p0

    .line 24
    return-wide v0

    .line 25
    :cond_0
    const-wide/high16 v0, 0x3ff0000000000000L    # 1.0

    .line 26
    .line 27
    return-wide v0
.end method

.method public final isConnected()Z
    .locals 2

    .line 1
    iget-object p0, p0, Lr51;->W:Lfq;

    .line 2
    .line 3
    invoke-interface {p0}, Lfq;->a()Lzs;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-interface {p0}, Lzs;->h()Landroidx/lifecycle/b;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-virtual {p0}, Landroidx/lifecycle/b;->d()Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    check-cast p0, Lxd;

    .line 16
    .line 17
    const/4 v0, 0x0

    .line 18
    if-eqz p0, :cond_0

    .line 19
    .line 20
    iget p0, p0, Lxd;->a:I

    .line 21
    .line 22
    goto :goto_0

    .line 23
    :cond_0
    move p0, v0

    .line 24
    :goto_0
    const/4 v1, 0x3

    .line 25
    if-ne p0, v1, :cond_1

    .line 26
    .line 27
    const/4 p0, 0x1

    .line 28
    return p0

    .line 29
    :cond_1
    return v0
.end method

.method public final isDistortionCorrectionEnabled()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final isLowLightBoostEnabled()Z
    .locals 1

    .line 1
    iget-object p0, p0, Lr51;->W:Lfq;

    .line 2
    .line 3
    invoke-interface {p0}, Lfq;->a()Lzs;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-interface {p0}, Lzs;->p0()Landroidx/lifecycle/b;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-virtual {p0}, Landroidx/lifecycle/b;->d()Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    check-cast p0, Ljava/lang/Integer;

    .line 16
    .line 17
    if-eqz p0, :cond_0

    .line 18
    .line 19
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 20
    .line 21
    .line 22
    move-result p0

    .line 23
    const/4 v0, -0x1

    .line 24
    if-eq p0, v0, :cond_1

    .line 25
    .line 26
    :cond_0
    const/4 p0, 0x1

    .line 27
    return p0

    .line 28
    :cond_1
    const/4 p0, 0x0

    .line 29
    return p0
.end method

.method public final isSmoothAutoFocusEnabled()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final isSuspended()Z
    .locals 1

    .line 1
    iget-object p0, p0, Lr51;->W:Lfq;

    .line 2
    .line 3
    invoke-interface {p0}, Lfq;->a()Lzs;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-interface {p0}, Lzs;->h()Landroidx/lifecycle/b;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-virtual {p0}, Landroidx/lifecycle/b;->d()Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    check-cast p0, Lxd;

    .line 16
    .line 17
    if-eqz p0, :cond_0

    .line 18
    .line 19
    iget-object p0, p0, Lxd;->b:Lyd;

    .line 20
    .line 21
    if-eqz p0, :cond_0

    .line 22
    .line 23
    iget-byte p0, p0, Lyd;->a:B

    .line 24
    .line 25
    const/4 v0, 0x7

    .line 26
    if-ne p0, v0, :cond_0

    .line 27
    .line 28
    const/4 p0, 0x1

    .line 29
    return p0

    .line 30
    :cond_0
    const/4 p0, 0x0

    .line 31
    return p0
.end method

.method public final isUsedByAnotherApp()Z
    .locals 1

    .line 1
    iget-object p0, p0, Lr51;->W:Lfq;

    .line 2
    .line 3
    invoke-interface {p0}, Lfq;->a()Lzs;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-interface {p0}, Lzs;->h()Landroidx/lifecycle/b;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-virtual {p0}, Landroidx/lifecycle/b;->d()Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    check-cast p0, Lxd;

    .line 16
    .line 17
    if-eqz p0, :cond_0

    .line 18
    .line 19
    iget-object p0, p0, Lxd;->b:Lyd;

    .line 20
    .line 21
    if-eqz p0, :cond_0

    .line 22
    .line 23
    iget-byte p0, p0, Lyd;->a:B

    .line 24
    .line 25
    const/4 v0, 0x2

    .line 26
    if-ne p0, v0, :cond_0

    .line 27
    .line 28
    const/4 p0, 0x1

    .line 29
    return p0

    .line 30
    :cond_0
    const/4 p0, 0x0

    .line 31
    return p0
.end method

.method public final lockCurrentExposure()Lcom/margelo/nitro/core/Promise;
    .locals 1

    .line 1
    new-instance p0, Ljava/lang/Error;

    .line 2
    .line 3
    const-string v0, "Locking Exposure to manual duration/ISO values is not yet supported on Android! You can use Exposure Bias (`setExposureBias(...)`) or AE metering locks (`focusTo(point, { modes: [\'AE\'], adaptiveness: \'locked\' })`) instead."

    .line 4
    .line 5
    invoke-direct {p0, v0}, Ljava/lang/Error;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    throw p0
.end method

.method public final lockCurrentFocus()Lcom/margelo/nitro/core/Promise;
    .locals 1

    .line 1
    new-instance p0, Ljava/lang/Error;

    .line 2
    .line 3
    const-string v0, "Setting Focus Lens Position is not yet supported on Android! You can use AF metering locks (`focusTo(point, { modes: [\'AF\'], adaptiveness: \'locked\' })`) instead."

    .line 4
    .line 5
    invoke-direct {p0, v0}, Ljava/lang/Error;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    throw p0
.end method

.method public final lockCurrentWhiteBalance()Lcom/margelo/nitro/core/Promise;
    .locals 1

    .line 1
    new-instance p0, Ljava/lang/Error;

    .line 2
    .line 3
    const-string v0, "Locking White Balance Gains is not yet supported on Android! You can use AWB metering locks (`focusTo(point, { modes: [\'AWB\'], adaptiveness: \'locked\' })`) instead."

    .line 4
    .line 5
    invoke-direct {p0, v0}, Ljava/lang/Error;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    throw p0
.end method

.method public final resetFocus()Lcom/margelo/nitro/core/Promise;
    .locals 4

    .line 1
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 2
    .line 3
    new-instance v1, Lpo;

    .line 4
    .line 5
    const/4 v2, 0x4

    .line 6
    const/4 v3, 0x0

    .line 7
    invoke-direct {v1, p0, v3, v2}, Lpo;-><init>(Ljava/lang/Object;Lq60;B)V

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

.method public final setExposureBias(D)Lcom/margelo/nitro/core/Promise;
    .locals 7

    .line 1
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 2
    .line 3
    new-instance v1, Lp51;

    .line 4
    .line 5
    const/4 v6, 0x0

    .line 6
    const/4 v5, 0x0

    .line 7
    move-object v2, p0

    .line 8
    move-wide v3, p1

    .line 9
    invoke-direct/range {v1 .. v6}, Lp51;-><init>(Lr51;DLq60;B)V

    .line 10
    .line 11
    .line 12
    invoke-static {v0, v1}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0
.end method

.method public final setExposureLocked(DD)Lcom/margelo/nitro/core/Promise;
    .locals 0

    .line 1
    new-instance p0, Ljava/lang/Error;

    .line 2
    .line 3
    const-string p1, "Locking Exposure to manual duration/ISO values is not yet supported on Android! You can use Exposure Bias (`setExposureBias(...)`) or AE metering locks (`focusTo(point, { modes: [\'AE\'], adaptiveness: \'locked\' })`) instead."

    .line 4
    .line 5
    invoke-direct {p0, p1}, Ljava/lang/Error;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    throw p0
.end method

.method public final setFocusLocked(D)Lcom/margelo/nitro/core/Promise;
    .locals 0

    .line 1
    new-instance p0, Ljava/lang/Error;

    .line 2
    .line 3
    const-string p1, "Setting Focus Lens Position is not yet supported on Android! You can use AF metering locks (`focusTo(point, { modes: [\'AF\'], adaptiveness: \'locked\' })`) instead."

    .line 4
    .line 5
    invoke-direct {p0, p1}, Ljava/lang/Error;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    throw p0
.end method

.method public final setTorchMode(Lcom/margelo/nitro/camera/TorchMode;)Lcom/margelo/nitro/core/Promise;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 5
    .line 6
    new-instance v1, Lga0;

    .line 7
    .line 8
    const/4 v2, 0x0

    .line 9
    invoke-direct {v1, p1, p0, v2}, Lga0;-><init>(Lcom/margelo/nitro/camera/TorchMode;Lr51;Lq60;)V

    .line 10
    .line 11
    .line 12
    invoke-static {v0, v1}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0
.end method

.method public final setWhiteBalanceLocked(Lcom/margelo/nitro/camera/WhiteBalanceGains;)Lcom/margelo/nitro/core/Promise;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Ljava/lang/Error;

    .line 5
    .line 6
    const-string p1, "Locking White Balance Gains is not yet supported on Android! You can use AWB metering locks (`focusTo(point, { modes: [\'AWB\'], adaptiveness: \'locked\' })`) instead."

    .line 7
    .line 8
    invoke-direct {p0, p1}, Ljava/lang/Error;-><init>(Ljava/lang/String;)V

    .line 9
    .line 10
    .line 11
    throw p0
.end method

.method public final setZoom(D)Lcom/margelo/nitro/core/Promise;
    .locals 7

    .line 1
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 2
    .line 3
    new-instance v1, Lp51;

    .line 4
    .line 5
    const/4 v6, 0x1

    .line 6
    const/4 v5, 0x0

    .line 7
    move-object v2, p0

    .line 8
    move-wide v3, p1

    .line 9
    invoke-direct/range {v1 .. v6}, Lp51;-><init>(Lr51;DLq60;B)V

    .line 10
    .line 11
    .line 12
    invoke-static {v0, v1}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0
.end method

.method public final startZoomAnimation(DD)Lcom/margelo/nitro/core/Promise;
    .locals 3

    .line 1
    new-instance v0, Lcom/margelo/nitro/core/Promise;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/margelo/nitro/core/Promise;-><init>()V

    .line 4
    .line 5
    .line 6
    iget-object v1, p0, Lr51;->Y:Landroid/animation/ValueAnimator;

    .line 7
    .line 8
    if-eqz v1, :cond_0

    .line 9
    .line 10
    invoke-virtual {v1}, Landroid/animation/ValueAnimator;->cancel()V

    .line 11
    .line 12
    .line 13
    :cond_0
    invoke-virtual {p0}, Lr51;->getZoom()D

    .line 14
    .line 15
    .line 16
    move-result-wide v1

    .line 17
    double-to-float v1, v1

    .line 18
    double-to-float p1, p1

    .line 19
    const/4 p2, 0x2

    .line 20
    new-array p2, p2, [F

    .line 21
    .line 22
    const/4 v2, 0x0

    .line 23
    aput v1, p2, v2

    .line 24
    .line 25
    const/4 v1, 0x1

    .line 26
    aput p1, p2, v1

    .line 27
    .line 28
    invoke-static {p2}, Landroid/animation/ValueAnimator;->ofFloat([F)Landroid/animation/ValueAnimator;

    .line 29
    .line 30
    .line 31
    move-result-object p1

    .line 32
    double-to-long p2, p3

    .line 33
    invoke-virtual {p1, p2, p3}, Landroid/animation/ValueAnimator;->setDuration(J)Landroid/animation/ValueAnimator;

    .line 34
    .line 35
    .line 36
    new-instance p2, Ll51;

    .line 37
    .line 38
    invoke-direct {p2, p1, p0, v2}, Ll51;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 39
    .line 40
    .line 41
    invoke-virtual {p1, p2}, Landroid/animation/ValueAnimator;->addUpdateListener(Landroid/animation/ValueAnimator$AnimatorUpdateListener;)V

    .line 42
    .line 43
    .line 44
    new-instance p2, Lc10;

    .line 45
    .line 46
    invoke-direct {p2, v0, p1}, Lc10;-><init>(Lcom/margelo/nitro/core/Promise;Landroid/animation/ValueAnimator;)V

    .line 47
    .line 48
    .line 49
    invoke-virtual {p1, p2}, Landroid/animation/Animator;->addListener(Landroid/animation/Animator$AnimatorListener;)V

    .line 50
    .line 51
    .line 52
    invoke-virtual {p1}, Landroid/animation/ValueAnimator;->start()V

    .line 53
    .line 54
    .line 55
    iput-object p1, p0, Lr51;->Y:Landroid/animation/ValueAnimator;

    .line 56
    .line 57
    return-object v0
.end method
