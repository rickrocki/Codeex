.class public final Lq61;
.super Lcom/margelo/nitro/camera/HybridDepthSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lwu1;


# instance fields
.field public final W:Lad1;

.field public final X:Lcom/margelo/nitro/camera/CameraOrientation;

.field public final Y:Z

.field public Z:Lng0;


# direct methods
.method public constructor <init>(Lad1;Lcom/margelo/nitro/camera/CameraOrientation;Z)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/margelo/nitro/camera/HybridDepthSpec;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lq61;->W:Lad1;

    .line 8
    .line 9
    iput-object p2, p0, Lq61;->X:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 10
    .line 11
    iput-boolean p3, p0, Lq61;->Y:Z

    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final convert(Lcom/margelo/nitro/camera/DepthPixelFormat;)Lcom/margelo/nitro/camera/HybridDepthSpec;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Ljava/lang/Error;

    .line 5
    .line 6
    new-instance v0, Ljava/lang/StringBuilder;

    .line 7
    .line 8
    const-string v1, "Depth Data conversion to "

    .line 9
    .line 10
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 11
    .line 12
    .line 13
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 14
    .line 15
    .line 16
    const-string p1, " is not supported!"

    .line 17
    .line 18
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    invoke-direct {p0, p1}, Ljava/lang/Error;-><init>(Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    throw p0
.end method

.method public final convertAsync(Lcom/margelo/nitro/camera/DepthPixelFormat;)Lcom/margelo/nitro/core/Promise;
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 5
    .line 6
    new-instance v1, Lap;

    .line 7
    .line 8
    const/4 v2, 0x4

    .line 9
    const/4 v3, 0x0

    .line 10
    invoke-direct {v1, p0, p1, v3, v2}, Lap;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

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

.method public final convertCameraPointToDepthPoint(Lcom/margelo/nitro/camera/Point;)Lcom/margelo/nitro/camera/Point;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lq61;->W:Lad1;

    .line 5
    .line 6
    iget-object p0, p0, Lad1;->d0:Ljava/lang/Object;

    .line 7
    .line 8
    check-cast p0, Lnc1;

    .line 9
    .line 10
    invoke-interface {p0}, Lnc1;->b()Landroid/graphics/Matrix;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    invoke-static {p0, p1}, Lkj3;->a(Landroid/graphics/Matrix;Lcom/margelo/nitro/camera/Point;)Lcom/margelo/nitro/camera/Point;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    return-object p0
.end method

.method public final convertDepthPointToCameraPoint(Lcom/margelo/nitro/camera/Point;)Lcom/margelo/nitro/camera/Point;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Landroid/graphics/Matrix;

    .line 5
    .line 6
    invoke-direct {v0}, Landroid/graphics/Matrix;-><init>()V

    .line 7
    .line 8
    .line 9
    iget-object p0, p0, Lq61;->W:Lad1;

    .line 10
    .line 11
    iget-object p0, p0, Lad1;->d0:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast p0, Lnc1;

    .line 14
    .line 15
    invoke-interface {p0}, Lnc1;->b()Landroid/graphics/Matrix;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    invoke-virtual {p0, v0}, Landroid/graphics/Matrix;->invert(Landroid/graphics/Matrix;)Z

    .line 20
    .line 21
    .line 22
    invoke-static {v0, p1}, Lkj3;->a(Landroid/graphics/Matrix;Lcom/margelo/nitro/camera/Point;)Lcom/margelo/nitro/camera/Point;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    return-object p0
.end method

.method public final dispose()V
    .locals 1

    .line 1
    invoke-super {p0}, Lcom/margelo/nitro/core/HybridObject;->dispose()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lq61;->W:Lad1;

    .line 5
    .line 6
    invoke-virtual {v0}, Lov0;->close()V

    .line 7
    .line 8
    .line 9
    iget-object p0, p0, Lq61;->Z:Lng0;

    .line 10
    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    iget-object p0, p0, Lng0;->b:Lsy0;

    .line 14
    .line 15
    invoke-interface {p0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    :cond_0
    return-void
.end method

.method public final getAvailableDepthPixelFormats()[Lcom/margelo/nitro/camera/DepthPixelFormat;
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    new-array p0, p0, [Lcom/margelo/nitro/camera/DepthPixelFormat;

    .line 3
    .line 4
    return-object p0
.end method

.method public final getBytesPerRow()D
    .locals 2

    .line 1
    iget-object p0, p0, Lq61;->W:Lad1;

    .line 2
    .line 3
    iget-object p0, p0, Lov0;->X:Lcd1;

    .line 4
    .line 5
    invoke-interface {p0}, Lcd1;->m()[Lbd1;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    array-length v0, p0

    .line 13
    const/4 v1, 0x1

    .line 14
    if-ne v0, v1, :cond_0

    .line 15
    .line 16
    const/4 v0, 0x0

    .line 17
    aget-object p0, p0, v0

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    const/4 p0, 0x0

    .line 21
    :goto_0
    if-nez p0, :cond_1

    .line 22
    .line 23
    const-wide/16 v0, 0x0

    .line 24
    .line 25
    return-wide v0

    .line 26
    :cond_1
    invoke-interface {p0}, Lxc1;->v()I

    .line 27
    .line 28
    .line 29
    move-result p0

    .line 30
    int-to-double v0, p0

    .line 31
    return-wide v0
.end method

.method public final getCameraCalibrationData()Lcom/margelo/nitro/camera/HybridCameraCalibrationDataSpec;
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return-object p0
.end method

.method public final getDepthData()Lcom/margelo/nitro/core/ArrayBuffer;
    .locals 1

    .line 1
    iget-object v0, p0, Lq61;->Z:Lng0;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-object p0, v0, Lng0;->a:Lcom/margelo/nitro/core/ArrayBuffer;

    .line 6
    .line 7
    return-object p0

    .line 8
    :cond_0
    iget-object v0, p0, Lq61;->W:Lad1;

    .line 9
    .line 10
    invoke-static {v0}, Leq1;->b(Lcd1;)Lng0;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    iput-object v0, p0, Lq61;->Z:Lng0;

    .line 15
    .line 16
    iget-object p0, v0, Lng0;->a:Lcom/margelo/nitro/core/ArrayBuffer;

    .line 17
    .line 18
    return-object p0
.end method

.method public final getDepthDataAccuracy()Lcom/margelo/nitro/camera/DepthDataAccuracy;
    .locals 0

    .line 1
    sget-object p0, Lcom/margelo/nitro/camera/DepthDataAccuracy;->ABSOLUTE:Lcom/margelo/nitro/camera/DepthDataAccuracy;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getDepthDataQuality()Lcom/margelo/nitro/camera/DepthDataQuality;
    .locals 0

    .line 1
    sget-object p0, Lcom/margelo/nitro/camera/DepthDataQuality;->UNKNOWN:Lcom/margelo/nitro/camera/DepthDataQuality;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getHeight()D
    .locals 2

    .line 1
    iget-object p0, p0, Lq61;->W:Lad1;

    .line 2
    .line 3
    iget p0, p0, Lad1;->b0:I

    .line 4
    .line 5
    int-to-double v0, p0

    .line 6
    return-wide v0
.end method

.method public final getMemorySize()J
    .locals 2

    .line 1
    iget-object p0, p0, Lq61;->W:Lad1;

    .line 2
    .line 3
    iget v0, p0, Lad1;->a0:I

    .line 4
    .line 5
    iget p0, p0, Lad1;->b0:I

    .line 6
    .line 7
    mul-int/2addr p0, v0

    .line 8
    int-to-long v0, p0

    .line 9
    const/4 p0, 0x2

    .line 10
    shl-long/2addr v0, p0

    .line 11
    return-wide v0
.end method

.method public final getNativeBuffer()Lcom/margelo/nitro/camera/NativeBuffer;
    .locals 0

    .line 1
    iget-object p0, p0, Lq61;->W:Lad1;

    .line 2
    .line 3
    invoke-static {p0}, Lso1;->b(Lad1;)Lcom/margelo/nitro/camera/NativeBuffer;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final getOrientation()Lcom/margelo/nitro/camera/CameraOrientation;
    .locals 0

    .line 1
    iget-object p0, p0, Lq61;->X:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPixelFormat()Lcom/margelo/nitro/camera/DepthPixelFormat;
    .locals 1

    .line 1
    iget-object p0, p0, Lq61;->W:Lad1;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lov0;->X:Lcd1;

    .line 7
    .line 8
    invoke-interface {p0}, Lcd1;->getFormat()I

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    const/16 v0, 0x101

    .line 13
    .line 14
    if-eq p0, v0, :cond_1

    .line 15
    .line 16
    const v0, 0x44363159

    .line 17
    .line 18
    .line 19
    if-eq p0, v0, :cond_0

    .line 20
    .line 21
    sget-object p0, Lcom/margelo/nitro/camera/DepthPixelFormat;->UNKNOWN:Lcom/margelo/nitro/camera/DepthPixelFormat;

    .line 22
    .line 23
    return-object p0

    .line 24
    :cond_0
    sget-object p0, Lcom/margelo/nitro/camera/DepthPixelFormat;->DEPTH_16_BIT:Lcom/margelo/nitro/camera/DepthPixelFormat;

    .line 25
    .line 26
    return-object p0

    .line 27
    :cond_1
    sget-object p0, Lcom/margelo/nitro/camera/DepthPixelFormat;->DEPTH_POINT_CLOUD_32_BIT:Lcom/margelo/nitro/camera/DepthPixelFormat;

    .line 28
    .line 29
    return-object p0
.end method

.method public final getTimestamp()D
    .locals 2

    .line 1
    iget-object p0, p0, Lq61;->W:Lad1;

    .line 2
    .line 3
    iget-object p0, p0, Lad1;->d0:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast p0, Lnc1;

    .line 6
    .line 7
    invoke-interface {p0}, Lnc1;->h()J

    .line 8
    .line 9
    .line 10
    move-result-wide v0

    .line 11
    long-to-double v0, v0

    .line 12
    return-wide v0
.end method

.method public final getWidth()D
    .locals 2

    .line 1
    iget-object p0, p0, Lq61;->W:Lad1;

    .line 2
    .line 3
    iget p0, p0, Lad1;->a0:I

    .line 4
    .line 5
    int-to-double v0, p0

    .line 6
    return-wide v0
.end method

.method public final isDepthDataFiltered()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final isMirrored()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lq61;->Y:Z

    .line 2
    .line 3
    return p0
.end method

.method public final isValid()Z
    .locals 0

    .line 1
    :try_start_0
    iget-object p0, p0, Lq61;->W:Lad1;

    .line 2
    .line 3
    invoke-virtual {p0}, Lov0;->getFormat()I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 4
    .line 5
    .line 6
    const/4 p0, 0x1

    .line 7
    return p0

    .line 8
    :catchall_0
    const/4 p0, 0x0

    .line 9
    return p0
.end method

.method public final k()Lcd1;
    .locals 0

    .line 1
    iget-object p0, p0, Lq61;->W:Lad1;

    .line 2
    .line 3
    return-object p0
.end method

.method public final rotate(Lcom/margelo/nitro/camera/CameraOrientation;Z)Lcom/margelo/nitro/camera/HybridDepthSpec;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Ljava/lang/Error;

    .line 5
    .line 6
    const-string p1, "Rotating Depth Buffers is not supported!"

    .line 7
    .line 8
    invoke-direct {p0, p1}, Ljava/lang/Error;-><init>(Ljava/lang/String;)V

    .line 9
    .line 10
    .line 11
    throw p0
.end method

.method public final rotateAsync(Lcom/margelo/nitro/camera/CameraOrientation;Z)Lcom/margelo/nitro/core/Promise;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 5
    .line 6
    new-instance v1, Lq80;

    .line 7
    .line 8
    const/4 v2, 0x0

    .line 9
    invoke-direct {v1, p0, p1, p2, v2}, Lq80;-><init>(Lq61;Lcom/margelo/nitro/camera/CameraOrientation;ZLq60;)V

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

.method public final toFrame()Lcom/margelo/nitro/camera/HybridFrameSpec;
    .locals 3

    .line 1
    new-instance v0, Lx61;

    .line 2
    .line 3
    iget-object v1, p0, Lq61;->X:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 4
    .line 5
    iget-boolean v2, p0, Lq61;->Y:Z

    .line 6
    .line 7
    iget-object p0, p0, Lq61;->W:Lad1;

    .line 8
    .line 9
    invoke-direct {v0, p0, v1, v2}, Lx61;-><init>(Lad1;Lcom/margelo/nitro/camera/CameraOrientation;Z)V

    .line 10
    .line 11
    .line 12
    return-object v0
.end method

.method public final toFrameAsync()Lcom/margelo/nitro/core/Promise;
    .locals 4

    .line 1
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 2
    .line 3
    new-instance v1, Lmv;

    .line 4
    .line 5
    const/4 v2, 0x3

    .line 6
    const/4 v3, 0x0

    .line 7
    invoke-direct {v1, p0, v3, v2}, Lmv;-><init>(Ljava/lang/Object;Lq60;B)V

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
