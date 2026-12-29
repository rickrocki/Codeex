.class public final Lc91;
.super Lcom/margelo/nitro/camera/HybridPreviewViewSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/view/View$OnTouchListener;
.implements Lnx1;


# instance fields
.field public final W:Lh52;

.field public final X:Ln60;

.field public Y:Lcom/margelo/nitro/camera/HybridCameraPreviewOutputSpec;

.field public Z:Lsy0;

.field public a0:Lsy0;

.field public b0:Lcom/margelo/nitro/camera/PreviewImplementationMode;

.field public c0:[Lcom/margelo/nitro/camera/HybridGestureControllerSpec;

.field public d0:Lcom/margelo/nitro/camera/PreviewResizeMode;

.field public e0:Z

.field public final f0:Los1;

.field public g0:Landroid/graphics/Matrix;

.field public final h0:F


# direct methods
.method public constructor <init>(Lcom/facebook/react/uimanager/ThemedReactContext;)V
    .locals 3

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/camera/HybridPreviewViewSpec;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lh52;

    .line 5
    .line 6
    invoke-direct {v0, p1}, Lh52;-><init>(Landroid/content/Context;)V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lc91;->W:Lh52;

    .line 10
    .line 11
    sget-object v1, Lhg0;->a:Lec0;

    .line 12
    .line 13
    sget-object v1, Lqo1;->a:Lu21;

    .line 14
    .line 15
    iget-object v1, v1, Lu21;->a0:Lu21;

    .line 16
    .line 17
    invoke-static {v1}, Lyy3;->a(Lg70;)Ln60;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    iput-object v1, p0, Lc91;->X:Ln60;

    .line 22
    .line 23
    sget-object v1, Lcom/margelo/nitro/camera/PreviewImplementationMode;->PERFORMANCE:Lcom/margelo/nitro/camera/PreviewImplementationMode;

    .line 24
    .line 25
    iput-object v1, p0, Lc91;->b0:Lcom/margelo/nitro/camera/PreviewImplementationMode;

    .line 26
    .line 27
    sget-object v1, Lcom/margelo/nitro/camera/PreviewResizeMode;->COVER:Lcom/margelo/nitro/camera/PreviewResizeMode;

    .line 28
    .line 29
    iput-object v1, p0, Lc91;->d0:Lcom/margelo/nitro/camera/PreviewResizeMode;

    .line 30
    .line 31
    new-instance v1, Lz63;

    .line 32
    .line 33
    invoke-direct {v1, v0}, Lz63;-><init>(Lh52;)V

    .line 34
    .line 35
    .line 36
    invoke-virtual {v0, v1}, Landroid/view/ViewGroup;->setOnHierarchyChangeListener(Landroid/view/ViewGroup$OnHierarchyChangeListener;)V

    .line 37
    .line 38
    .line 39
    invoke-virtual {v0}, Lh52;->getPreviewStreamState()Landroidx/lifecycle/b;

    .line 40
    .line 41
    .line 42
    move-result-object v1

    .line 43
    invoke-virtual {v1, p0}, Landroidx/lifecycle/b;->f(Lnx1;)V

    .line 44
    .line 45
    .line 46
    new-instance v1, La91;

    .line 47
    .line 48
    const/4 v2, 0x0

    .line 49
    invoke-direct {v1, p0, v2}, La91;-><init>(Ljava/lang/Object;B)V

    .line 50
    .line 51
    .line 52
    invoke-virtual {v0, v1}, Landroid/view/View;->addOnLayoutChangeListener(Landroid/view/View$OnLayoutChangeListener;)V

    .line 53
    .line 54
    .line 55
    invoke-virtual {v0, p0}, Landroid/view/View;->setOnTouchListener(Landroid/view/View$OnTouchListener;)V

    .line 56
    .line 57
    .line 58
    invoke-virtual {v0}, Lh52;->getMeteringPointFactory()Los1;

    .line 59
    .line 60
    .line 61
    move-result-object v0

    .line 62
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 63
    .line 64
    .line 65
    iput-object v0, p0, Lc91;->f0:Los1;

    .line 66
    .line 67
    invoke-virtual {p1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 68
    .line 69
    .line 70
    move-result-object p1

    .line 71
    invoke-virtual {p1}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 72
    .line 73
    .line 74
    move-result-object p1

    .line 75
    iget p1, p1, Landroid/util/DisplayMetrics;->density:F

    .line 76
    .line 77
    iput p1, p0, Lc91;->h0:F

    .line 78
    .line 79
    return-void
.end method


# virtual methods
.method public final convertCameraPointToViewPoint(Lcom/margelo/nitro/camera/Point;)Lcom/margelo/nitro/camera/Point;
    .locals 5

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lc91;->g0:Landroid/graphics/Matrix;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    invoke-static {v0, p1}, Lkj3;->a(Landroid/graphics/Matrix;Lcom/margelo/nitro/camera/Point;)Lcom/margelo/nitro/camera/Point;

    .line 9
    .line 10
    .line 11
    move-result-object p1

    .line 12
    new-instance v0, Lcom/margelo/nitro/camera/Point;

    .line 13
    .line 14
    invoke-virtual {p1}, Lcom/margelo/nitro/camera/Point;->getX()D

    .line 15
    .line 16
    .line 17
    move-result-wide v1

    .line 18
    iget p0, p0, Lc91;->h0:F

    .line 19
    .line 20
    float-to-double v3, p0

    .line 21
    div-double/2addr v1, v3

    .line 22
    invoke-virtual {p1}, Lcom/margelo/nitro/camera/Point;->getY()D

    .line 23
    .line 24
    .line 25
    move-result-wide v3

    .line 26
    float-to-double p0, p0

    .line 27
    div-double/2addr v3, p0

    .line 28
    invoke-direct {v0, v1, v2, v3, v4}, Lcom/margelo/nitro/camera/Point;-><init>(DD)V

    .line 29
    .line 30
    .line 31
    return-object v0

    .line 32
    :cond_0
    const-string p0, "Cannot convert camera point to view point - PreviewView isn\'t ready yet!"

    .line 33
    .line 34
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 35
    .line 36
    .line 37
    const/4 p0, 0x0

    .line 38
    return-object p0
.end method

.method public final convertScannedObjectCoordinatesToViewCoordinates(Lcom/margelo/nitro/camera/HybridScannedObjectSpec;)Lcom/margelo/nitro/camera/HybridScannedObjectSpec;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Ljava/lang/Error;

    .line 5
    .line 6
    const-string p1, "Transforming Scanned Objects into View Coordinates is not supported on Android!"

    .line 7
    .line 8
    invoke-direct {p0, p1}, Ljava/lang/Error;-><init>(Ljava/lang/String;)V

    .line 9
    .line 10
    .line 11
    throw p0
.end method

.method public final convertViewPointToCameraPoint(Lcom/margelo/nitro/camera/Point;)Lcom/margelo/nitro/camera/Point;
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lc91;->g0:Landroid/graphics/Matrix;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    new-instance v1, Landroid/graphics/Matrix;

    .line 9
    .line 10
    invoke-direct {v1}, Landroid/graphics/Matrix;-><init>()V

    .line 11
    .line 12
    .line 13
    invoke-virtual {v0, v1}, Landroid/graphics/Matrix;->invert(Landroid/graphics/Matrix;)Z

    .line 14
    .line 15
    .line 16
    new-instance v0, Lcom/margelo/nitro/camera/Point;

    .line 17
    .line 18
    invoke-virtual {p1}, Lcom/margelo/nitro/camera/Point;->getX()D

    .line 19
    .line 20
    .line 21
    move-result-wide v2

    .line 22
    iget p0, p0, Lc91;->h0:F

    .line 23
    .line 24
    float-to-double v4, p0

    .line 25
    mul-double/2addr v2, v4

    .line 26
    invoke-virtual {p1}, Lcom/margelo/nitro/camera/Point;->getY()D

    .line 27
    .line 28
    .line 29
    move-result-wide v4

    .line 30
    float-to-double p0, p0

    .line 31
    mul-double/2addr v4, p0

    .line 32
    invoke-direct {v0, v2, v3, v4, v5}, Lcom/margelo/nitro/camera/Point;-><init>(DD)V

    .line 33
    .line 34
    .line 35
    invoke-static {v1, v0}, Lkj3;->a(Landroid/graphics/Matrix;Lcom/margelo/nitro/camera/Point;)Lcom/margelo/nitro/camera/Point;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    return-object p0

    .line 40
    :cond_0
    const-string p0, "Cannot convert view point to camera point - PreviewView isn\'t ready yet!"

    .line 41
    .line 42
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 43
    .line 44
    .line 45
    const/4 p0, 0x0

    .line 46
    return-object p0
.end method

.method public final createMeteringPoint(DDLjava/lang/Double;)Lcom/margelo/nitro/camera/HybridMeteringPointSpec;
    .locals 7

    .line 1
    iget v0, p0, Lc91;->h0:F

    .line 2
    .line 3
    float-to-double v1, v0

    .line 4
    mul-double/2addr v1, p1

    .line 5
    float-to-double v3, v0

    .line 6
    mul-double/2addr v3, p3

    .line 7
    iget-object p0, p0, Lc91;->f0:Los1;

    .line 8
    .line 9
    double-to-float v0, v1

    .line 10
    double-to-float v1, v3

    .line 11
    if-eqz p5, :cond_0

    .line 12
    .line 13
    invoke-virtual {p5}, Ljava/lang/Double;->doubleValue()D

    .line 14
    .line 15
    .line 16
    move-result-wide v2

    .line 17
    double-to-float v2, v2

    .line 18
    invoke-virtual {p0, v0, v1, v2}, Los1;->b(FFF)Lns1;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    :goto_0
    move-object v6, p0

    .line 23
    goto :goto_1

    .line 24
    :cond_0
    const v2, 0x3e19999a    # 0.15f

    .line 25
    .line 26
    .line 27
    invoke-virtual {p0, v0, v1, v2}, Los1;->b(FFF)Lns1;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    goto :goto_0

    .line 32
    :goto_1
    new-instance v0, Lf81;

    .line 33
    .line 34
    move-wide v1, p1

    .line 35
    move-wide v3, p3

    .line 36
    move-object v5, p5

    .line 37
    invoke-direct/range {v0 .. v6}, Lf81;-><init>(DDLjava/lang/Double;Lns1;)V

    .line 38
    .line 39
    .line 40
    return-object v0
.end method

.method public final dispose()V
    .locals 1

    .line 1
    invoke-super {p0}, Lcom/margelo/nitro/core/HybridObject;->dispose()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lc91;->W:Lh52;

    .line 5
    .line 6
    invoke-virtual {v0}, Lh52;->getPreviewStreamState()Landroidx/lifecycle/b;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    invoke-virtual {v0, p0}, Landroidx/lifecycle/b;->i(Lnx1;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public final getGestureControllers()[Lcom/margelo/nitro/camera/HybridGestureControllerSpec;
    .locals 0

    .line 1
    iget-object p0, p0, Lc91;->c0:[Lcom/margelo/nitro/camera/HybridGestureControllerSpec;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getImplementationMode()Lcom/margelo/nitro/camera/PreviewImplementationMode;
    .locals 0

    .line 1
    iget-object p0, p0, Lc91;->b0:Lcom/margelo/nitro/camera/PreviewImplementationMode;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOnPreviewStarted()Lsy0;
    .locals 0

    .line 1
    iget-object p0, p0, Lc91;->Z:Lsy0;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOnPreviewStopped()Lsy0;
    .locals 0

    .line 1
    iget-object p0, p0, Lc91;->a0:Lsy0;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPreviewOutput()Lcom/margelo/nitro/camera/HybridCameraPreviewOutputSpec;
    .locals 0

    .line 1
    iget-object p0, p0, Lc91;->Y:Lcom/margelo/nitro/camera/HybridCameraPreviewOutputSpec;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getResizeMode()Lcom/margelo/nitro/camera/PreviewResizeMode;
    .locals 0

    .line 1
    iget-object p0, p0, Lc91;->d0:Lcom/margelo/nitro/camera/PreviewResizeMode;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getView()Landroid/view/View;
    .locals 0

    .line 1
    iget-object p0, p0, Lc91;->W:Lh52;

    .line 2
    .line 3
    return-object p0
.end method

.method public final i(Ljava/lang/Object;)V
    .locals 2

    .line 1
    check-cast p1, Lg52;

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    sget-object v0, Lg52;->X:Lg52;

    .line 7
    .line 8
    if-ne p1, v0, :cond_0

    .line 9
    .line 10
    const/4 p1, 0x1

    .line 11
    goto :goto_0

    .line 12
    :cond_0
    const/4 p1, 0x0

    .line 13
    :goto_0
    iget-object v0, p0, Lc91;->W:Lh52;

    .line 14
    .line 15
    invoke-virtual {v0}, Lh52;->getSensorToViewTransform()Landroid/graphics/Matrix;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    if-eqz v0, :cond_1

    .line 20
    .line 21
    iput-object v0, p0, Lc91;->g0:Landroid/graphics/Matrix;

    .line 22
    .line 23
    :cond_1
    iget-boolean v0, p0, Lc91;->e0:Z

    .line 24
    .line 25
    if-eq v0, p1, :cond_3

    .line 26
    .line 27
    const-string v0, "HybridPreviewViewSpec"

    .line 28
    .line 29
    if-eqz p1, :cond_2

    .line 30
    .line 31
    const-string v1, "PreviewView started!"

    .line 32
    .line 33
    invoke-static {v0, v1}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 34
    .line 35
    .line 36
    iget-object v0, p0, Lc91;->Z:Lsy0;

    .line 37
    .line 38
    if-eqz v0, :cond_3

    .line 39
    .line 40
    invoke-interface {v0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    goto :goto_1

    .line 44
    :cond_2
    const-string v1, "PreviewView stopped!"

    .line 45
    .line 46
    invoke-static {v0, v1}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 47
    .line 48
    .line 49
    iget-object v0, p0, Lc91;->a0:Lsy0;

    .line 50
    .line 51
    if-eqz v0, :cond_3

    .line 52
    .line 53
    invoke-interface {v0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 54
    .line 55
    .line 56
    :cond_3
    :goto_1
    iput-boolean p1, p0, Lc91;->e0:Z

    .line 57
    .line 58
    return-void
.end method

.method public final l(Lcom/margelo/nitro/camera/HybridCameraPreviewOutputSpec;)V
    .locals 1

    .line 1
    instance-of v0, p1, Lz81;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    check-cast p1, Lz81;

    .line 6
    .line 7
    goto :goto_0

    .line 8
    :cond_0
    const/4 p1, 0x0

    .line 9
    :goto_0
    if-eqz p1, :cond_2

    .line 10
    .line 11
    iget-object p0, p0, Lc91;->W:Lh52;

    .line 12
    .line 13
    invoke-virtual {p0}, Lh52;->getSurfaceProvider()Lr42;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    iput-object p0, p1, Lz81;->Y:Lr42;

    .line 21
    .line 22
    iget-object p1, p1, Lz81;->X:Ls42;

    .line 23
    .line 24
    if-eqz p1, :cond_1

    .line 25
    .line 26
    invoke-virtual {p1, p0}, Ls42;->K(Lr42;)V

    .line 27
    .line 28
    .line 29
    :cond_1
    return-void

    .line 30
    :cond_2
    const-string p0, "PreviewOutput is not of type `NativePreviewOutput`!"

    .line 31
    .line 32
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 33
    .line 34
    .line 35
    return-void
.end method

.method public final onTouch(Landroid/view/View;Landroid/view/MotionEvent;)Z
    .locals 5

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object p0, p0, Lc91;->c0:[Lcom/margelo/nitro/camera/HybridGestureControllerSpec;

    .line 8
    .line 9
    const/4 v0, 0x0

    .line 10
    if-nez p0, :cond_0

    .line 11
    .line 12
    new-array p0, v0, [Lcom/margelo/nitro/camera/HybridGestureControllerSpec;

    .line 13
    .line 14
    :cond_0
    array-length v1, p0

    .line 15
    move v2, v0

    .line 16
    :goto_0
    if-ge v2, v1, :cond_2

    .line 17
    .line 18
    aget-object v3, p0, v2

    .line 19
    .line 20
    instance-of v4, v3, Lxu1;

    .line 21
    .line 22
    if-eqz v4, :cond_1

    .line 23
    .line 24
    check-cast v3, Lxu1;

    .line 25
    .line 26
    invoke-interface {v3, p1, p2}, Lxu1;->c(Landroid/view/View;Landroid/view/MotionEvent;)Z

    .line 27
    .line 28
    .line 29
    move-result v3

    .line 30
    if-eqz v3, :cond_1

    .line 31
    .line 32
    const/4 p0, 0x1

    .line 33
    return p0

    .line 34
    :cond_1
    add-int/lit8 v2, v2, 0x1

    .line 35
    .line 36
    goto :goto_0

    .line 37
    :cond_2
    return v0
.end method

.method public final setGestureControllers([Lcom/margelo/nitro/camera/HybridGestureControllerSpec;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lc91;->c0:[Lcom/margelo/nitro/camera/HybridGestureControllerSpec;

    .line 2
    .line 3
    return-void
.end method

.method public final setImplementationMode(Lcom/margelo/nitro/camera/PreviewImplementationMode;)V
    .locals 3

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    sget-object p1, Lcom/margelo/nitro/camera/PreviewImplementationMode;->PERFORMANCE:Lcom/margelo/nitro/camera/PreviewImplementationMode;

    .line 4
    .line 5
    :cond_0
    iget-object v0, p0, Lc91;->b0:Lcom/margelo/nitro/camera/PreviewImplementationMode;

    .line 6
    .line 7
    if-eq p1, v0, :cond_1

    .line 8
    .line 9
    iput-object p1, p0, Lc91;->b0:Lcom/margelo/nitro/camera/PreviewImplementationMode;

    .line 10
    .line 11
    new-instance v0, Llc;

    .line 12
    .line 13
    const/4 v1, 0x7

    .line 14
    const/4 v2, 0x0

    .line 15
    invoke-direct {v0, p0, p1, v2, v1}, Llc;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 16
    .line 17
    .line 18
    const/4 p1, 0x3

    .line 19
    iget-object p0, p0, Lc91;->X:Ln60;

    .line 20
    .line 21
    invoke-static {p0, v2, v2, v0, p1}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 22
    .line 23
    .line 24
    :cond_1
    return-void
.end method

.method public final setOnPreviewStarted(Lsy0;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lc91;->Z:Lsy0;

    .line 2
    .line 3
    return-void
.end method

.method public final setOnPreviewStopped(Lsy0;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lc91;->a0:Lsy0;

    .line 2
    .line 3
    return-void
.end method

.method public final setPreviewOutput(Lcom/margelo/nitro/camera/HybridCameraPreviewOutputSpec;)V
    .locals 6

    .line 1
    iget-object v0, p0, Lc91;->Y:Lcom/margelo/nitro/camera/HybridCameraPreviewOutputSpec;

    .line 2
    .line 3
    const/4 v1, 0x3

    .line 4
    const/4 v2, 0x0

    .line 5
    iget-object v3, p0, Lc91;->X:Ln60;

    .line 6
    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    new-instance v4, Lb91;

    .line 10
    .line 11
    const/4 v5, 0x0

    .line 12
    invoke-direct {v4, p0, v0, v2, v5}, Lb91;-><init>(Lc91;Lcom/margelo/nitro/camera/HybridCameraPreviewOutputSpec;Lq60;B)V

    .line 13
    .line 14
    .line 15
    invoke-static {v3, v2, v2, v4, v1}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 16
    .line 17
    .line 18
    :cond_0
    iput-object p1, p0, Lc91;->Y:Lcom/margelo/nitro/camera/HybridCameraPreviewOutputSpec;

    .line 19
    .line 20
    if-eqz p1, :cond_1

    .line 21
    .line 22
    new-instance v0, Lb91;

    .line 23
    .line 24
    const/4 v4, 0x1

    .line 25
    invoke-direct {v0, p0, p1, v2, v4}, Lb91;-><init>(Lc91;Lcom/margelo/nitro/camera/HybridCameraPreviewOutputSpec;Lq60;B)V

    .line 26
    .line 27
    .line 28
    invoke-static {v3, v2, v2, v0, v1}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 29
    .line 30
    .line 31
    :cond_1
    return-void
.end method

.method public final setResizeMode(Lcom/margelo/nitro/camera/PreviewResizeMode;)V
    .locals 3

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    sget-object p1, Lcom/margelo/nitro/camera/PreviewResizeMode;->COVER:Lcom/margelo/nitro/camera/PreviewResizeMode;

    .line 4
    .line 5
    :cond_0
    iget-object v0, p0, Lc91;->d0:Lcom/margelo/nitro/camera/PreviewResizeMode;

    .line 6
    .line 7
    if-eq p1, v0, :cond_1

    .line 8
    .line 9
    iput-object p1, p0, Lc91;->d0:Lcom/margelo/nitro/camera/PreviewResizeMode;

    .line 10
    .line 11
    new-instance v0, Llc;

    .line 12
    .line 13
    const/16 v1, 0x8

    .line 14
    .line 15
    const/4 v2, 0x0

    .line 16
    invoke-direct {v0, p0, p1, v2, v1}, Llc;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 17
    .line 18
    .line 19
    const/4 p1, 0x3

    .line 20
    iget-object p0, p0, Lc91;->X:Ln60;

    .line 21
    .line 22
    invoke-static {p0, v2, v2, v0, p1}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 23
    .line 24
    .line 25
    :cond_1
    return-void
.end method

.method public final takeSnapshot()Lcom/margelo/nitro/core/Promise;
    .locals 4

    .line 1
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 2
    .line 3
    new-instance v1, Lmv;

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    const/4 v3, 0x4

    .line 7
    invoke-direct {v1, p0, v2, v3}, Lmv;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 8
    .line 9
    .line 10
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    iget-object p0, p0, Lc91;->X:Ln60;

    .line 14
    .line 15
    invoke-static {p0, v1}, Lv62;->a(Lp70;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0
.end method
