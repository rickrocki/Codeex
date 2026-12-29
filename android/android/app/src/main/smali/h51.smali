.class public final Lh51;
.super Lcom/margelo/nitro/camera/HybridCameraOutputSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Leb1;
.implements Lvu1;


# instance fields
.field public final W:Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;

.field public final X:Lcom/margelo/nitro/camera/MediaType;

.field public Y:Lcom/margelo/nitro/camera/CameraOrientation;

.field public final Z:Lcom/margelo/nitro/camera/MirrorMode;

.field public a0:Ljb1;

.field public final b0:Ljava/util/concurrent/ExecutorService;

.field public final c0:Lcom/google/mlkit/vision/barcode/BarcodeScanner;

.field public final d0:Ljava/util/concurrent/atomic/AtomicBoolean;

.field public final e0:Landroid/util/Size;


# direct methods
.method public constructor <init>(Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;)V
    .locals 2

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/camera/HybridCameraOutputSpec;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lh51;->W:Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;

    .line 5
    .line 6
    sget-object v0, Lcom/margelo/nitro/camera/MediaType;->VIDEO:Lcom/margelo/nitro/camera/MediaType;

    .line 7
    .line 8
    iput-object v0, p0, Lh51;->X:Lcom/margelo/nitro/camera/MediaType;

    .line 9
    .line 10
    sget-object v0, Lcom/margelo/nitro/camera/CameraOrientation;->UP:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 11
    .line 12
    iput-object v0, p0, Lh51;->Y:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 13
    .line 14
    sget-object v0, Lcom/margelo/nitro/camera/MirrorMode;->AUTO:Lcom/margelo/nitro/camera/MirrorMode;

    .line 15
    .line 16
    iput-object v0, p0, Lh51;->Z:Lcom/margelo/nitro/camera/MirrorMode;

    .line 17
    .line 18
    invoke-static {}, Ljava/util/concurrent/Executors;->newSingleThreadExecutor()Ljava/util/concurrent/ExecutorService;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    iput-object v0, p0, Lh51;->b0:Ljava/util/concurrent/ExecutorService;

    .line 23
    .line 24
    new-instance v0, Lcom/google/mlkit/vision/barcode/BarcodeScannerOptions$Builder;

    .line 25
    .line 26
    invoke-direct {v0}, Lcom/google/mlkit/vision/barcode/BarcodeScannerOptions$Builder;-><init>()V

    .line 27
    .line 28
    .line 29
    invoke-virtual {p1}, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->getBarcodeFormats()[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 30
    .line 31
    .line 32
    move-result-object p1

    .line 33
    invoke-static {v0, p1}, Lsg;->a(Lcom/google/mlkit/vision/barcode/BarcodeScannerOptions$Builder;[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;)V

    .line 34
    .line 35
    .line 36
    invoke-virtual {v0}, Lcom/google/mlkit/vision/barcode/BarcodeScannerOptions$Builder;->build()Lcom/google/mlkit/vision/barcode/BarcodeScannerOptions;

    .line 37
    .line 38
    .line 39
    move-result-object p1

    .line 40
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 41
    .line 42
    .line 43
    invoke-static {p1}, Lcom/google/mlkit/vision/barcode/BarcodeScanning;->getClient(Lcom/google/mlkit/vision/barcode/BarcodeScannerOptions;)Lcom/google/mlkit/vision/barcode/BarcodeScanner;

    .line 44
    .line 45
    .line 46
    move-result-object p1

    .line 47
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 48
    .line 49
    .line 50
    iput-object p1, p0, Lh51;->c0:Lcom/google/mlkit/vision/barcode/BarcodeScanner;

    .line 51
    .line 52
    new-instance p1, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 53
    .line 54
    const/4 v0, 0x0

    .line 55
    invoke-direct {p1, v0}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    .line 56
    .line 57
    .line 58
    iput-object p1, p0, Lh51;->d0:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 59
    .line 60
    new-instance p1, Landroid/util/Size;

    .line 61
    .line 62
    const/16 v0, 0x500

    .line 63
    .line 64
    const/16 v1, 0x2d0

    .line 65
    .line 66
    invoke-direct {p1, v0, v1}, Landroid/util/Size;-><init>(II)V

    .line 67
    .line 68
    .line 69
    iput-object p1, p0, Lh51;->e0:Landroid/util/Size;

    .line 70
    .line 71
    return-void
.end method


# virtual methods
.method public final b()Lcom/margelo/nitro/camera/MirrorMode;
    .locals 0

    .line 1
    iget-object p0, p0, Lh51;->Z:Lcom/margelo/nitro/camera/MirrorMode;

    .line 2
    .line 3
    return-object p0
.end method

.method public final dispose()V
    .locals 5

    .line 1
    invoke-super {p0}, Lcom/margelo/nitro/core/HybridObject;->dispose()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lh51;->c0:Lcom/google/mlkit/vision/barcode/BarcodeScanner;

    .line 5
    .line 6
    invoke-interface {v0}, Lcom/google/mlkit/vision/barcode/BarcodeScanner;->close()V

    .line 7
    .line 8
    .line 9
    iget-object p0, p0, Lh51;->b0:Ljava/util/concurrent/ExecutorService;

    .line 10
    .line 11
    instance-of v0, p0, Ljava/lang/AutoCloseable;

    .line 12
    .line 13
    if-eqz v0, :cond_0

    .line 14
    .line 15
    invoke-interface {p0}, Ljava/lang/AutoCloseable;->close()V

    .line 16
    .line 17
    .line 18
    return-void

    .line 19
    :cond_0
    if-eqz p0, :cond_4

    .line 20
    .line 21
    invoke-static {}, Ljava/util/concurrent/ForkJoinPool;->commonPool()Ljava/util/concurrent/ForkJoinPool;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    if-eq p0, v0, :cond_3

    .line 26
    .line 27
    invoke-interface {p0}, Ljava/util/concurrent/ExecutorService;->isTerminated()Z

    .line 28
    .line 29
    .line 30
    move-result v0

    .line 31
    if-nez v0, :cond_3

    .line 32
    .line 33
    invoke-interface {p0}, Ljava/util/concurrent/ExecutorService;->shutdown()V

    .line 34
    .line 35
    .line 36
    const/4 v1, 0x0

    .line 37
    :cond_1
    :goto_0
    if-nez v0, :cond_2

    .line 38
    .line 39
    :try_start_0
    sget-object v2, Ljava/util/concurrent/TimeUnit;->DAYS:Ljava/util/concurrent/TimeUnit;

    .line 40
    .line 41
    const-wide/16 v3, 0x1

    .line 42
    .line 43
    invoke-interface {p0, v3, v4, v2}, Ljava/util/concurrent/ExecutorService;->awaitTermination(JLjava/util/concurrent/TimeUnit;)Z

    .line 44
    .line 45
    .line 46
    move-result v0
    :try_end_0
    .catch Ljava/lang/InterruptedException; {:try_start_0 .. :try_end_0} :catch_0

    .line 47
    goto :goto_0

    .line 48
    :catch_0
    if-nez v1, :cond_1

    .line 49
    .line 50
    invoke-interface {p0}, Ljava/util/concurrent/ExecutorService;->shutdownNow()Ljava/util/List;

    .line 51
    .line 52
    .line 53
    const/4 v1, 0x1

    .line 54
    goto :goto_0

    .line 55
    :cond_2
    if-eqz v1, :cond_3

    .line 56
    .line 57
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 58
    .line 59
    .line 60
    move-result-object p0

    .line 61
    invoke-virtual {p0}, Ljava/lang/Thread;->interrupt()V

    .line 62
    .line 63
    .line 64
    :cond_3
    return-void

    .line 65
    :cond_4
    instance-of v0, p0, Landroid/content/res/TypedArray;

    .line 66
    .line 67
    if-eqz v0, :cond_5

    .line 68
    .line 69
    check-cast p0, Landroid/content/res/TypedArray;

    .line 70
    .line 71
    invoke-virtual {p0}, Landroid/content/res/TypedArray;->recycle()V

    .line 72
    .line 73
    .line 74
    return-void

    .line 75
    :cond_5
    instance-of v0, p0, Landroid/media/MediaMetadataRetriever;

    .line 76
    .line 77
    if-eqz v0, :cond_6

    .line 78
    .line 79
    check-cast p0, Landroid/media/MediaMetadataRetriever;

    .line 80
    .line 81
    invoke-virtual {p0}, Landroid/media/MediaMetadataRetriever;->release()V

    .line 82
    .line 83
    .line 84
    return-void

    .line 85
    :cond_6
    instance-of v0, p0, Landroid/media/MediaDrm;

    .line 86
    .line 87
    if-eqz v0, :cond_7

    .line 88
    .line 89
    check-cast p0, Landroid/media/MediaDrm;

    .line 90
    .line 91
    invoke-virtual {p0}, Landroid/media/MediaDrm;->release()V

    .line 92
    .line 93
    .line 94
    return-void

    .line 95
    :cond_7
    invoke-static {}, Lp42;->a()V

    .line 96
    .line 97
    .line 98
    return-void
.end method

.method public final f(Lcom/margelo/nitro/camera/MirrorMode;Ltu1;)Luu1;
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p1, p0, Lh51;->W:Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;

    .line 5
    .line 6
    invoke-virtual {p1}, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->getOutputResolution()Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputResolution;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    sget-object p2, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputResolution;->FULL:Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputResolution;

    .line 11
    .line 12
    if-ne p1, p2, :cond_0

    .line 13
    .line 14
    sget-object p1, Lee2;->c:Lee2;

    .line 15
    .line 16
    goto :goto_0

    .line 17
    :cond_0
    new-instance p1, Lee2;

    .line 18
    .line 19
    iget-object p2, p0, Lh51;->e0:Landroid/util/Size;

    .line 20
    .line 21
    invoke-direct {p1, p2}, Lee2;-><init>(Landroid/util/Size;)V

    .line 22
    .line 23
    .line 24
    :goto_0
    sget-object p2, Lgw1;->Y:Lgw1;

    .line 25
    .line 26
    new-instance v0, Lde2;

    .line 27
    .line 28
    const/4 v1, 0x0

    .line 29
    const/4 v2, 0x1

    .line 30
    invoke-direct {v0, p2, p1, v1, v2}, Lde2;-><init>(Lgw1;Lee2;Lb70;I)V

    .line 31
    .line 32
    .line 33
    new-instance p1, Lgb1;

    .line 34
    .line 35
    const/4 p2, 0x0

    .line 36
    invoke-direct {p1, p2}, Lgb1;-><init>(B)V

    .line 37
    .line 38
    .line 39
    sget-object v1, Lnb1;->a0:Lce;

    .line 40
    .line 41
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 42
    .line 43
    .line 44
    move-result-object v2

    .line 45
    iget-object v3, p1, Lgb1;->X:Lcu1;

    .line 46
    .line 47
    invoke-virtual {v3, v1, v2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 48
    .line 49
    .line 50
    sget-object v1, Lnb1;->c0:Lce;

    .line 51
    .line 52
    sget-object v2, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 53
    .line 54
    invoke-virtual {v3, v1, v2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 55
    .line 56
    .line 57
    sget-object v1, Lrc1;->y:Lce;

    .line 58
    .line 59
    invoke-virtual {v3, v1, v0}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 60
    .line 61
    .line 62
    sget-object v0, Lnb1;->X:Lce;

    .line 63
    .line 64
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 65
    .line 66
    .line 67
    move-result-object p2

    .line 68
    invoke-virtual {v3, v0, p2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 69
    .line 70
    .line 71
    invoke-virtual {p1}, Lgb1;->a()Ljb1;

    .line 72
    .line 73
    .line 74
    move-result-object p1

    .line 75
    new-instance p2, Luu1;

    .line 76
    .line 77
    new-instance v0, Lr2;

    .line 78
    .line 79
    const/4 v1, 0x7

    .line 80
    invoke-direct {v0, p0, p1, v1}, Lr2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 81
    .line 82
    .line 83
    invoke-direct {p2, p1, v0}, Luu1;-><init>(Lk23;Lsy0;)V

    .line 84
    .line 85
    .line 86
    return-object p2
.end method

.method public final g(Lad1;)V
    .locals 5

    .line 1
    iget-object v0, p0, Lh51;->d0:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    const/4 v2, 0x0

    .line 5
    :try_start_0
    invoke-virtual {v0, v2, v1}, Ljava/util/concurrent/atomic/AtomicBoolean;->compareAndSet(ZZ)Z

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    if-nez v1, :cond_0

    .line 10
    .line 11
    invoke-virtual {p1}, Lov0;->close()V

    .line 12
    .line 13
    .line 14
    return-void

    .line 15
    :cond_0
    iget-object v1, p1, Lov0;->X:Lcd1;

    .line 16
    .line 17
    invoke-interface {v1}, Lcd1;->k()Landroid/media/Image;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    if-eqz v1, :cond_1

    .line 22
    .line 23
    iget-object v3, p1, Lad1;->d0:Ljava/lang/Object;

    .line 24
    .line 25
    check-cast v3, Lnc1;

    .line 26
    .line 27
    invoke-interface {v3}, Lnc1;->a()I

    .line 28
    .line 29
    .line 30
    move-result v3

    .line 31
    invoke-static {v1, v3}, Lcom/google/mlkit/vision/common/InputImage;->fromMediaImage(Landroid/media/Image;I)Lcom/google/mlkit/vision/common/InputImage;

    .line 32
    .line 33
    .line 34
    move-result-object v1

    .line 35
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 36
    .line 37
    .line 38
    iget-object v3, p0, Lh51;->c0:Lcom/google/mlkit/vision/barcode/BarcodeScanner;

    .line 39
    .line 40
    invoke-interface {v3, v1}, Lcom/google/mlkit/vision/barcode/BarcodeScanner;->process(Lcom/google/mlkit/vision/common/InputImage;)Ljv2;

    .line 41
    .line 42
    .line 43
    move-result-object v1

    .line 44
    new-instance v3, Lg51;

    .line 45
    .line 46
    invoke-direct {v3, p0}, Lg51;-><init>(Lh51;)V

    .line 47
    .line 48
    .line 49
    check-cast v1, Lf24;

    .line 50
    .line 51
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 52
    .line 53
    .line 54
    sget-object v4, Lpv2;->a:Llg1;

    .line 55
    .line 56
    invoke-virtual {v1, v4, v3}, Lf24;->c(Ljava/util/concurrent/Executor;Lkz1;)Lf24;

    .line 57
    .line 58
    .line 59
    new-instance v3, Lg51;

    .line 60
    .line 61
    invoke-direct {v3, p0}, Lg51;-><init>(Lh51;)V

    .line 62
    .line 63
    .line 64
    invoke-virtual {v1, v4, v3}, Lf24;->b(Ljava/util/concurrent/Executor;Lfz1;)Lf24;

    .line 65
    .line 66
    .line 67
    new-instance v3, Lql;

    .line 68
    .line 69
    const/4 v4, 0x5

    .line 70
    invoke-direct {v3, p1, p0, v4}, Lql;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 71
    .line 72
    .line 73
    invoke-virtual {v1, v3}, Lf24;->a(Lcz1;)Lf24;

    .line 74
    .line 75
    .line 76
    return-void

    .line 77
    :cond_1
    new-instance v1, Ljava/lang/Error;

    .line 78
    .line 79
    const-string v3, "`ImageProxy` does not have an `Image`!"

    .line 80
    .line 81
    invoke-direct {v1, v3}, Ljava/lang/Error;-><init>(Ljava/lang/String;)V

    .line 82
    .line 83
    .line 84
    throw v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 85
    :catchall_0
    move-exception v1

    .line 86
    invoke-virtual {p1}, Lov0;->close()V

    .line 87
    .line 88
    .line 89
    invoke-virtual {v0, v2}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 90
    .line 91
    .line 92
    iget-object p0, p0, Lh51;->W:Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;

    .line 93
    .line 94
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->getOnError()Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__exception_ptr;

    .line 95
    .line 96
    .line 97
    move-result-object p0

    .line 98
    invoke-interface {p0, v1}, Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__exception_ptr;->invoke(Ljava/lang/Throwable;)V

    .line 99
    .line 100
    .line 101
    return-void
.end method

.method public final getCurrentResolution()Lcom/margelo/nitro/camera/Size;
    .locals 0

    .line 1
    iget-object p0, p0, Lh51;->a0:Ljb1;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Lk23;->k()Lnu0;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    iget-object p0, p0, Lnu0;->X:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast p0, Lkf;

    .line 14
    .line 15
    iget-object p0, p0, Lkf;->a:Landroid/util/Size;

    .line 16
    .line 17
    invoke-static {p0}, Lnx3;->d(Landroid/util/Size;)Lcom/margelo/nitro/camera/Size;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    return-object p0

    .line 22
    :cond_0
    const/4 p0, 0x0

    .line 23
    return-object p0
.end method

.method public final getMediaType()Lcom/margelo/nitro/camera/MediaType;
    .locals 0

    .line 1
    iget-object p0, p0, Lh51;->X:Lcom/margelo/nitro/camera/MediaType;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOutputOrientation()Lcom/margelo/nitro/camera/CameraOrientation;
    .locals 0

    .line 1
    iget-object p0, p0, Lh51;->Y:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setOutputOrientation(Lcom/margelo/nitro/camera/CameraOrientation;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lh51;->Y:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 5
    .line 6
    iget-object p0, p0, Lh51;->a0:Ljb1;

    .line 7
    .line 8
    if-eqz p0, :cond_0

    .line 9
    .line 10
    invoke-static {p1}, Lpx3;->c(Lcom/margelo/nitro/camera/CameraOrientation;)I

    .line 11
    .line 12
    .line 13
    move-result p1

    .line 14
    invoke-virtual {p0, p1}, Lk23;->E(I)Z

    .line 15
    .line 16
    .line 17
    move-result p1

    .line 18
    if-eqz p1, :cond_0

    .line 19
    .line 20
    invoke-virtual {p0}, Ljb1;->O()V

    .line 21
    .line 22
    .line 23
    :cond_0
    return-void
.end method
