.class public final Ld5;
.super Landroid/hardware/camera2/CameraCaptureSession$StateCallback;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Lv4;

.field public final b:Lar;

.field public final c:Lvp;

.field public final d:Lmj3;

.field public final e:Landroid/os/Handler;

.field public final f:Lyb;

.field public final g:Lyb;


# direct methods
.method public constructor <init>(Lv4;Lar;Luk2;Lvp;Lmj3;Landroid/os/Handler;)V
    .locals 0

    .line 1
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Landroid/hardware/camera2/CameraCaptureSession$StateCallback;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Ld5;->a:Lv4;

    .line 11
    .line 12
    iput-object p2, p0, Ld5;->b:Lar;

    .line 13
    .line 14
    iput-object p4, p0, Ld5;->c:Lvp;

    .line 15
    .line 16
    iput-object p5, p0, Ld5;->d:Lmj3;

    .line 17
    .line 18
    iput-object p6, p0, Ld5;->e:Landroid/os/Handler;

    .line 19
    .line 20
    invoke-static {p3}, Lfv3;->d(Ljava/lang/Object;)Lyb;

    .line 21
    .line 22
    .line 23
    move-result-object p1

    .line 24
    iput-object p1, p0, Ld5;->f:Lyb;

    .line 25
    .line 26
    const/4 p1, 0x0

    .line 27
    invoke-static {p1}, Lfv3;->d(Ljava/lang/Object;)Lyb;

    .line 28
    .line 29
    .line 30
    move-result-object p1

    .line 31
    iput-object p1, p0, Ld5;->g:Lyb;

    .line 32
    .line 33
    return-void
.end method


# virtual methods
.method public final a(Landroid/hardware/camera2/CameraCaptureSession;Lvp;)Lbr;
    .locals 3

    .line 1
    iget-object v0, p0, Ld5;->g:Lyb;

    .line 2
    .line 3
    iget-object v0, v0, Lyb;->a:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast v0, Lbr;

    .line 6
    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    return-object v0

    .line 10
    :cond_0
    iget-object v0, p0, Ld5;->e:Landroid/os/Handler;

    .line 11
    .line 12
    instance-of v1, p1, Landroid/hardware/camera2/CameraConstrainedHighSpeedCaptureSession;

    .line 13
    .line 14
    iget-object v2, p0, Ld5;->a:Lv4;

    .line 15
    .line 16
    if-eqz v1, :cond_1

    .line 17
    .line 18
    new-instance v1, Lu4;

    .line 19
    .line 20
    check-cast p1, Landroid/hardware/camera2/CameraConstrainedHighSpeedCaptureSession;

    .line 21
    .line 22
    invoke-direct {v1, v2, p1, p2, v0}, Lu4;-><init>(Lv4;Landroid/hardware/camera2/CameraConstrainedHighSpeedCaptureSession;Lvp;Landroid/os/Handler;)V

    .line 23
    .line 24
    .line 25
    goto :goto_0

    .line 26
    :cond_1
    new-instance v1, Lt4;

    .line 27
    .line 28
    invoke-direct {v1, v2, p1, p2, v0}, Lt4;-><init>(Lv4;Landroid/hardware/camera2/CameraCaptureSession;Lvp;Landroid/os/Handler;)V

    .line 29
    .line 30
    .line 31
    :goto_0
    iget-object p1, p0, Ld5;->g:Lyb;

    .line 32
    .line 33
    const/4 p2, 0x0

    .line 34
    invoke-virtual {p1, p2, v1}, Lyb;->a(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 35
    .line 36
    .line 37
    move-result p1

    .line 38
    if-eqz p1, :cond_2

    .line 39
    .line 40
    return-object v1

    .line 41
    :cond_2
    iget-object p0, p0, Ld5;->g:Lyb;

    .line 42
    .line 43
    iget-object p0, p0, Lyb;->a:Ljava/lang/Object;

    .line 44
    .line 45
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 46
    .line 47
    .line 48
    check-cast p0, Lbr;

    .line 49
    .line 50
    return-object p0
.end method

.method public final onActive(Landroid/hardware/camera2/CameraCaptureSession;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Ld5;->c:Lvp;

    .line 5
    .line 6
    invoke-virtual {p0, p1, v0}, Ld5;->a(Landroid/hardware/camera2/CameraCaptureSession;Lvp;)Lbr;

    .line 7
    .line 8
    .line 9
    iget-object v0, p0, Ld5;->b:Lar;

    .line 10
    .line 11
    iget-object v1, p0, Ld5;->c:Lvp;

    .line 12
    .line 13
    invoke-virtual {p0, p1, v1}, Ld5;->a(Landroid/hardware/camera2/CameraCaptureSession;Lvp;)Lbr;

    .line 14
    .line 15
    .line 16
    move-result-object p1

    .line 17
    invoke-interface {v0, p1}, Lar;->c(Lbr;)V

    .line 18
    .line 19
    .line 20
    iget-object p1, p0, Ld5;->d:Lmj3;

    .line 21
    .line 22
    if-eqz p1, :cond_0

    .line 23
    .line 24
    iget-object p0, p0, Ld5;->a:Lv4;

    .line 25
    .line 26
    iget-object p0, p0, Lv4;->Y:Ljava/lang/String;

    .line 27
    .line 28
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 29
    .line 30
    .line 31
    iget-object p0, p1, Lmj3;->Y:Ljava/lang/Object;

    .line 32
    .line 33
    check-cast p0, Lyb;

    .line 34
    .line 35
    iget-object p0, p0, Lyb;->a:Ljava/lang/Object;

    .line 36
    .line 37
    check-cast p0, Ljava/util/List;

    .line 38
    .line 39
    invoke-interface {p0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 44
    .line 45
    .line 46
    move-result v0

    .line 47
    if-eqz v0, :cond_0

    .line 48
    .line 49
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 50
    .line 51
    .line 52
    move-result-object v0

    .line 53
    check-cast v0, Landroid/hardware/camera2/CameraCaptureSession$StateCallback;

    .line 54
    .line 55
    iget-object v1, p1, Lmj3;->X:Ljava/lang/Object;

    .line 56
    .line 57
    check-cast v1, Lxc2;

    .line 58
    .line 59
    invoke-virtual {v0, v1}, Landroid/hardware/camera2/CameraCaptureSession$StateCallback;->onActive(Landroid/hardware/camera2/CameraCaptureSession;)V

    .line 60
    .line 61
    .line 62
    goto :goto_0

    .line 63
    :cond_0
    return-void
.end method

.method public final onCaptureQueueEmpty(Landroid/hardware/camera2/CameraCaptureSession;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Ld5;->c:Lvp;

    .line 5
    .line 6
    invoke-virtual {p0, p1, v0}, Ld5;->a(Landroid/hardware/camera2/CameraCaptureSession;Lvp;)Lbr;

    .line 7
    .line 8
    .line 9
    iget-object v0, p0, Ld5;->b:Lar;

    .line 10
    .line 11
    iget-object v1, p0, Ld5;->c:Lvp;

    .line 12
    .line 13
    invoke-virtual {p0, p1, v1}, Ld5;->a(Landroid/hardware/camera2/CameraCaptureSession;Lvp;)Lbr;

    .line 14
    .line 15
    .line 16
    move-result-object p1

    .line 17
    invoke-interface {v0, p1}, Lar;->f(Lbr;)V

    .line 18
    .line 19
    .line 20
    iget-object p1, p0, Ld5;->d:Lmj3;

    .line 21
    .line 22
    if-eqz p1, :cond_1

    .line 23
    .line 24
    iget-object p0, p0, Ld5;->a:Lv4;

    .line 25
    .line 26
    iget-object p0, p0, Lv4;->Y:Ljava/lang/String;

    .line 27
    .line 28
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 29
    .line 30
    .line 31
    sget p0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 32
    .line 33
    const/16 v0, 0x1a

    .line 34
    .line 35
    if-lt p0, v0, :cond_0

    .line 36
    .line 37
    iget-object p0, p1, Lmj3;->X:Ljava/lang/Object;

    .line 38
    .line 39
    check-cast p0, Lxc2;

    .line 40
    .line 41
    iget-object p1, p1, Lmj3;->Y:Ljava/lang/Object;

    .line 42
    .line 43
    check-cast p1, Lyb;

    .line 44
    .line 45
    iget-object p1, p1, Lyb;->a:Ljava/lang/Object;

    .line 46
    .line 47
    check-cast p1, Ljava/util/List;

    .line 48
    .line 49
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 50
    .line 51
    .line 52
    move-result-object p1

    .line 53
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 54
    .line 55
    .line 56
    move-result v0

    .line 57
    if-eqz v0, :cond_1

    .line 58
    .line 59
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 60
    .line 61
    .line 62
    move-result-object v0

    .line 63
    check-cast v0, Landroid/hardware/camera2/CameraCaptureSession$StateCallback;

    .line 64
    .line 65
    invoke-static {v0, p0}, Lcr;->l(Landroid/hardware/camera2/CameraCaptureSession$StateCallback;Landroid/hardware/camera2/CameraCaptureSession;)V

    .line 66
    .line 67
    .line 68
    goto :goto_0

    .line 69
    :cond_0
    invoke-static {}, Lzi3;->g()Z

    .line 70
    .line 71
    .line 72
    move-result p0

    .line 73
    if-eqz p0, :cond_1

    .line 74
    .line 75
    const-string p0, "onCaptureQueueEmpty called for unsupported OS version."

    .line 76
    .line 77
    const-string p1, "CXCP"

    .line 78
    .line 79
    invoke-static {p1, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 80
    .line 81
    .line 82
    :cond_1
    return-void
.end method

.method public final onClosed(Landroid/hardware/camera2/CameraCaptureSession;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Ld5;->c:Lvp;

    .line 5
    .line 6
    invoke-virtual {p0, p1, v0}, Ld5;->a(Landroid/hardware/camera2/CameraCaptureSession;Lvp;)Lbr;

    .line 7
    .line 8
    .line 9
    invoke-virtual {p0, p1, v0}, Ld5;->a(Landroid/hardware/camera2/CameraCaptureSession;Lvp;)Lbr;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    iget-object v0, p0, Ld5;->b:Lar;

    .line 14
    .line 15
    invoke-interface {v0, p1}, Lar;->d(Lbr;)V

    .line 16
    .line 17
    .line 18
    iget-object p1, p0, Ld5;->f:Lyb;

    .line 19
    .line 20
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    sget-object v1, Lyb;->b:Ljava/util/concurrent/atomic/AtomicReferenceFieldUpdater;

    .line 24
    .line 25
    const/4 v2, 0x0

    .line 26
    invoke-virtual {v1, p1, v2}, Ljava/util/concurrent/atomic/AtomicReferenceFieldUpdater;->getAndSet(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    move-result-object p1

    .line 30
    check-cast p1, Luk2;

    .line 31
    .line 32
    if-eqz p1, :cond_0

    .line 33
    .line 34
    invoke-interface {p1}, Luk2;->a()V

    .line 35
    .line 36
    .line 37
    :cond_0
    invoke-interface {v0}, Luk2;->a()V

    .line 38
    .line 39
    .line 40
    iget-object p1, p0, Ld5;->d:Lmj3;

    .line 41
    .line 42
    if-eqz p1, :cond_1

    .line 43
    .line 44
    iget-object p0, p0, Ld5;->a:Lv4;

    .line 45
    .line 46
    iget-object p0, p0, Lv4;->Y:Ljava/lang/String;

    .line 47
    .line 48
    invoke-virtual {p1, p0}, Lmj3;->u(Ljava/lang/String;)V

    .line 49
    .line 50
    .line 51
    :cond_1
    return-void
.end method

.method public final onConfigureFailed(Landroid/hardware/camera2/CameraCaptureSession;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Ld5;->c:Lvp;

    .line 5
    .line 6
    invoke-virtual {p0, p1, v0}, Ld5;->a(Landroid/hardware/camera2/CameraCaptureSession;Lvp;)Lbr;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    iget-object v0, p0, Ld5;->b:Lar;

    .line 11
    .line 12
    invoke-interface {v0, p1}, Lar;->h(Lbr;)V

    .line 13
    .line 14
    .line 15
    iget-object p1, p0, Ld5;->f:Lyb;

    .line 16
    .line 17
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    sget-object v1, Lyb;->b:Ljava/util/concurrent/atomic/AtomicReferenceFieldUpdater;

    .line 21
    .line 22
    const/4 v2, 0x0

    .line 23
    invoke-virtual {v1, p1, v2}, Ljava/util/concurrent/atomic/AtomicReferenceFieldUpdater;->getAndSet(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    move-result-object p1

    .line 27
    check-cast p1, Luk2;

    .line 28
    .line 29
    if-eqz p1, :cond_0

    .line 30
    .line 31
    invoke-interface {p1}, Luk2;->a()V

    .line 32
    .line 33
    .line 34
    :cond_0
    invoke-interface {v0}, Luk2;->a()V

    .line 35
    .line 36
    .line 37
    iget-object p1, p0, Ld5;->d:Lmj3;

    .line 38
    .line 39
    if-eqz p1, :cond_1

    .line 40
    .line 41
    iget-object p0, p0, Ld5;->a:Lv4;

    .line 42
    .line 43
    iget-object p0, p0, Lv4;->Y:Ljava/lang/String;

    .line 44
    .line 45
    invoke-virtual {p1, p0}, Lmj3;->v(Ljava/lang/String;)V

    .line 46
    .line 47
    .line 48
    :cond_1
    return-void
.end method

.method public final onConfigured(Landroid/hardware/camera2/CameraCaptureSession;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Ld5;->c:Lvp;

    .line 5
    .line 6
    invoke-virtual {p0, p1, v0}, Ld5;->a(Landroid/hardware/camera2/CameraCaptureSession;Lvp;)Lbr;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    iget-object v0, p0, Ld5;->b:Lar;

    .line 11
    .line 12
    invoke-interface {v0, p1}, Lar;->g(Lbr;)V

    .line 13
    .line 14
    .line 15
    iget-object p1, p0, Ld5;->f:Lyb;

    .line 16
    .line 17
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    sget-object v0, Lyb;->b:Ljava/util/concurrent/atomic/AtomicReferenceFieldUpdater;

    .line 21
    .line 22
    const/4 v1, 0x0

    .line 23
    invoke-virtual {v0, p1, v1}, Ljava/util/concurrent/atomic/AtomicReferenceFieldUpdater;->getAndSet(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    move-result-object p1

    .line 27
    check-cast p1, Luk2;

    .line 28
    .line 29
    if-eqz p1, :cond_0

    .line 30
    .line 31
    invoke-interface {p1}, Luk2;->a()V

    .line 32
    .line 33
    .line 34
    :cond_0
    iget-object p1, p0, Ld5;->d:Lmj3;

    .line 35
    .line 36
    if-eqz p1, :cond_1

    .line 37
    .line 38
    iget-object p0, p0, Ld5;->a:Lv4;

    .line 39
    .line 40
    iget-object p0, p0, Lv4;->Y:Ljava/lang/String;

    .line 41
    .line 42
    invoke-virtual {p1, p0}, Lmj3;->x(Ljava/lang/String;)V

    .line 43
    .line 44
    .line 45
    :cond_1
    return-void
.end method

.method public final onReady(Landroid/hardware/camera2/CameraCaptureSession;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Ld5;->c:Lvp;

    .line 5
    .line 6
    invoke-virtual {p0, p1, v0}, Ld5;->a(Landroid/hardware/camera2/CameraCaptureSession;Lvp;)Lbr;

    .line 7
    .line 8
    .line 9
    iget-object v0, p0, Ld5;->b:Lar;

    .line 10
    .line 11
    iget-object v1, p0, Ld5;->c:Lvp;

    .line 12
    .line 13
    invoke-virtual {p0, p1, v1}, Ld5;->a(Landroid/hardware/camera2/CameraCaptureSession;Lvp;)Lbr;

    .line 14
    .line 15
    .line 16
    move-result-object p1

    .line 17
    invoke-interface {v0, p1}, Lar;->e(Lbr;)V

    .line 18
    .line 19
    .line 20
    iget-object p1, p0, Ld5;->d:Lmj3;

    .line 21
    .line 22
    if-eqz p1, :cond_0

    .line 23
    .line 24
    iget-object p0, p0, Ld5;->a:Lv4;

    .line 25
    .line 26
    iget-object p0, p0, Lv4;->Y:Ljava/lang/String;

    .line 27
    .line 28
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 29
    .line 30
    .line 31
    iget-object p0, p1, Lmj3;->Y:Ljava/lang/Object;

    .line 32
    .line 33
    check-cast p0, Lyb;

    .line 34
    .line 35
    iget-object p0, p0, Lyb;->a:Ljava/lang/Object;

    .line 36
    .line 37
    check-cast p0, Ljava/util/List;

    .line 38
    .line 39
    invoke-interface {p0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 44
    .line 45
    .line 46
    move-result v0

    .line 47
    if-eqz v0, :cond_0

    .line 48
    .line 49
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 50
    .line 51
    .line 52
    move-result-object v0

    .line 53
    check-cast v0, Landroid/hardware/camera2/CameraCaptureSession$StateCallback;

    .line 54
    .line 55
    iget-object v1, p1, Lmj3;->X:Ljava/lang/Object;

    .line 56
    .line 57
    check-cast v1, Lxc2;

    .line 58
    .line 59
    invoke-virtual {v0, v1}, Landroid/hardware/camera2/CameraCaptureSession$StateCallback;->onReady(Landroid/hardware/camera2/CameraCaptureSession;)V

    .line 60
    .line 61
    .line 62
    goto :goto_0

    .line 63
    :cond_0
    return-void
.end method
