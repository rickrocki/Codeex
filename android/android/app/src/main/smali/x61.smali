.class public final Lx61;
.super Lcom/margelo/nitro/camera/HybridFrameSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lwu1;


# instance fields
.field public final W:Lad1;

.field public final X:Lcom/margelo/nitro/camera/CameraOrientation;

.field public final Y:Z

.field public Z:[Lcom/margelo/nitro/camera/HybridFramePlaneSpec;

.field public a0:Lng0;


# direct methods
.method public constructor <init>(Lad1;Lcom/margelo/nitro/camera/CameraOrientation;Z)V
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
    invoke-direct {p0}, Lcom/margelo/nitro/camera/HybridFrameSpec;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lx61;->W:Lad1;

    .line 11
    .line 12
    iput-object p2, p0, Lx61;->X:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 13
    .line 14
    iput-boolean p3, p0, Lx61;->Y:Z

    .line 15
    .line 16
    return-void
.end method


# virtual methods
.method public final convertCameraPointToFramePoint(Lcom/margelo/nitro/camera/Point;)Lcom/margelo/nitro/camera/Point;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lx61;->W:Lad1;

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

.method public final convertFramePointToCameraPoint(Lcom/margelo/nitro/camera/Point;)Lcom/margelo/nitro/camera/Point;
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
    iget-object p0, p0, Lx61;->W:Lad1;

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
    .locals 4

    .line 1
    invoke-super {p0}, Lcom/margelo/nitro/core/HybridObject;->dispose()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lx61;->Z:[Lcom/margelo/nitro/camera/HybridFramePlaneSpec;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    array-length v1, v0

    .line 9
    const/4 v2, 0x0

    .line 10
    :goto_0
    if-ge v2, v1, :cond_0

    .line 11
    .line 12
    aget-object v3, v0, v2

    .line 13
    .line 14
    invoke-virtual {v3}, Lcom/margelo/nitro/core/HybridObject;->dispose()V

    .line 15
    .line 16
    .line 17
    add-int/lit8 v2, v2, 0x1

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    iget-object v0, p0, Lx61;->a0:Lng0;

    .line 21
    .line 22
    if-eqz v0, :cond_1

    .line 23
    .line 24
    iget-object v0, v0, Lng0;->b:Lsy0;

    .line 25
    .line 26
    invoke-interface {v0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    :cond_1
    iget-object p0, p0, Lx61;->W:Lad1;

    .line 30
    .line 31
    invoke-virtual {p0}, Lov0;->close()V

    .line 32
    .line 33
    .line 34
    return-void
.end method

.method public final getBytesPerRow()D
    .locals 2

    .line 1
    iget-object p0, p0, Lx61;->W:Lad1;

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

.method public final getCameraIntrinsicMatrix()[D
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return-object p0
.end method

.method public final getHasNativeBuffer()Z
    .locals 2

    .line 1
    iget-object p0, p0, Lx61;->W:Lad1;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 7
    .line 8
    const/16 v1, 0x1c

    .line 9
    .line 10
    if-lt v0, v1, :cond_0

    .line 11
    .line 12
    iget-object p0, p0, Lov0;->X:Lcd1;

    .line 13
    .line 14
    invoke-interface {p0}, Lcd1;->J0()Landroid/hardware/HardwareBuffer;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    if-eqz p0, :cond_0

    .line 19
    .line 20
    :try_start_0
    invoke-static {p0}, Lk90;->A(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 21
    .line 22
    .line 23
    const/4 v0, 0x0

    .line 24
    invoke-static {p0, v0}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 25
    .line 26
    .line 27
    const/4 p0, 0x1

    .line 28
    return p0

    .line 29
    :catchall_0
    move-exception v0

    .line 30
    :try_start_1
    throw v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 31
    :catchall_1
    move-exception v1

    .line 32
    invoke-static {p0, v0}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 33
    .line 34
    .line 35
    throw v1

    .line 36
    :cond_0
    const/4 p0, 0x0

    .line 37
    return p0
.end method

.method public final getHasPixelBuffer()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lx61;->W:Lad1;

    .line 2
    .line 3
    invoke-static {p0}, Leq1;->a(Lcd1;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final getHeight()D
    .locals 2

    .line 1
    iget-object p0, p0, Lx61;->W:Lad1;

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
    iget-object p0, p0, Lx61;->W:Lad1;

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
    iget-object p0, p0, Lx61;->W:Lad1;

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
    iget-object p0, p0, Lx61;->X:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPixelBuffer()Lcom/margelo/nitro/core/ArrayBuffer;
    .locals 1

    .line 1
    iget-object v0, p0, Lx61;->a0:Lng0;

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
    iget-object v0, p0, Lx61;->W:Lad1;

    .line 9
    .line 10
    invoke-static {v0}, Leq1;->b(Lcd1;)Lng0;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    iput-object v0, p0, Lx61;->a0:Lng0;

    .line 15
    .line 16
    iget-object p0, v0, Lng0;->a:Lcom/margelo/nitro/core/ArrayBuffer;

    .line 17
    .line 18
    return-object p0
.end method

.method public final getPixelFormat()Lcom/margelo/nitro/camera/PixelFormat;
    .locals 5

    .line 1
    iget-object p0, p0, Lx61;->W:Lad1;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    sget-object v0, Lcom/margelo/nitro/camera/PixelFormat;->Companion:Lu22;

    .line 7
    .line 8
    iget-object p0, p0, Lov0;->X:Lcd1;

    .line 9
    .line 10
    invoke-interface {p0}, Lcd1;->getFormat()I

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 15
    .line 16
    const/16 v3, 0x21

    .line 17
    .line 18
    sget-object v4, Lw22;->Z:Lw22;

    .line 19
    .line 20
    if-lt v2, v3, :cond_2

    .line 21
    .line 22
    invoke-interface {p0}, Lcd1;->k()Landroid/media/Image;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    if-eqz p0, :cond_2

    .line 27
    .line 28
    invoke-static {p0}, Lz0;->d(Landroid/media/Image;)I

    .line 29
    .line 30
    .line 31
    move-result p0

    .line 32
    invoke-static {p0}, Lz0;->c(I)I

    .line 33
    .line 34
    .line 35
    move-result p0

    .line 36
    const/high16 v2, 0x8000000

    .line 37
    .line 38
    if-eq p0, v2, :cond_1

    .line 39
    .line 40
    const/high16 v2, 0x10000000

    .line 41
    .line 42
    if-eq p0, v2, :cond_0

    .line 43
    .line 44
    const/high16 v2, 0x18000000

    .line 45
    .line 46
    if-ne p0, v2, :cond_2

    .line 47
    .line 48
    sget-object v4, Lw22;->Y:Lw22;

    .line 49
    .line 50
    goto :goto_0

    .line 51
    :cond_0
    sget-object v4, Lw22;->W:Lw22;

    .line 52
    .line 53
    goto :goto_0

    .line 54
    :cond_1
    sget-object v4, Lw22;->X:Lw22;

    .line 55
    .line 56
    :cond_2
    :goto_0
    invoke-static {v0, v1, v4}, Lfv3;->e(Lu22;ILw22;)Lcom/margelo/nitro/camera/PixelFormat;

    .line 57
    .line 58
    .line 59
    move-result-object p0

    .line 60
    return-object p0
.end method

.method public final getPlanes()[Lcom/margelo/nitro/camera/HybridFramePlaneSpec;
    .locals 6

    .line 1
    iget-object v0, p0, Lx61;->Z:[Lcom/margelo/nitro/camera/HybridFramePlaneSpec;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-object v0

    .line 6
    :cond_0
    iget-object v0, p0, Lx61;->W:Lad1;

    .line 7
    .line 8
    iget-object v0, v0, Lov0;->X:Lcd1;

    .line 9
    .line 10
    invoke-interface {v0}, Lcd1;->m()[Lbd1;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    array-length v1, v0

    .line 18
    new-array v2, v1, [Lcom/margelo/nitro/camera/HybridFramePlaneSpec;

    .line 19
    .line 20
    const/4 v3, 0x0

    .line 21
    :goto_0
    if-ge v3, v1, :cond_1

    .line 22
    .line 23
    aget-object v4, v0, v3

    .line 24
    .line 25
    new-instance v5, Lb71;

    .line 26
    .line 27
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 28
    .line 29
    .line 30
    invoke-direct {v5, v4}, Lb71;-><init>(Lbd1;)V

    .line 31
    .line 32
    .line 33
    aput-object v5, v2, v3

    .line 34
    .line 35
    add-int/lit8 v3, v3, 0x1

    .line 36
    .line 37
    goto :goto_0

    .line 38
    :cond_1
    iput-object v2, p0, Lx61;->Z:[Lcom/margelo/nitro/camera/HybridFramePlaneSpec;

    .line 39
    .line 40
    return-object v2
.end method

.method public final getTimestamp()D
    .locals 2

    .line 1
    iget-object p0, p0, Lx61;->W:Lad1;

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
    iget-object p0, p0, Lx61;->W:Lad1;

    .line 2
    .line 3
    iget p0, p0, Lad1;->a0:I

    .line 4
    .line 5
    int-to-double v0, p0

    .line 6
    return-wide v0
.end method

.method public final isMirrored()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lx61;->Y:Z

    .line 2
    .line 3
    return p0
.end method

.method public final isPlanar()Z
    .locals 1

    .line 1
    iget-object p0, p0, Lx61;->W:Lad1;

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
    array-length p0, p0

    .line 10
    const/4 v0, 0x1

    .line 11
    if-le p0, v0, :cond_0

    .line 12
    .line 13
    return v0

    .line 14
    :cond_0
    const/4 p0, 0x0

    .line 15
    return p0
.end method

.method public final isValid()Z
    .locals 0

    .line 1
    :try_start_0
    iget-object p0, p0, Lx61;->W:Lad1;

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
    iget-object p0, p0, Lx61;->W:Lad1;

    .line 2
    .line 3
    return-object p0
.end method
