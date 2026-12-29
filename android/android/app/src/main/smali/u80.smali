.class public final synthetic Lu80;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcz1;
.implements Lbt2;
.implements Lcom/facebook/react/views/modal/ReactModalHostView$OnRequestCloseListener;
.implements Ldn;


# instance fields
.field public final synthetic W:Ljava/lang/Object;

.field public final synthetic X:Ljava/lang/Object;

.field public final synthetic Y:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lu80;->W:Ljava/lang/Object;

    .line 2
    .line 3
    iput-object p2, p0, Lu80;->X:Ljava/lang/Object;

    .line 4
    .line 5
    iput-object p3, p0, Lu80;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final a(Lvf;)V
    .locals 7

    .line 1
    iget-object v0, p0, Lu80;->W:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Leo2;

    .line 4
    .line 5
    iget-object v1, p0, Lu80;->X:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v1, Lgt;

    .line 8
    .line 9
    iget-object p0, p0, Lu80;->Y:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast p0, Lct2;

    .line 12
    .line 13
    iget-object v0, v0, Leo2;->X:Ljava/lang/Object;

    .line 14
    .line 15
    check-cast v0, Lh52;

    .line 16
    .line 17
    new-instance v2, Ljava/lang/StringBuilder;

    .line 18
    .line 19
    const-string v3, "Preview transformation info updated. "

    .line 20
    .line 21
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object v2

    .line 31
    const-string v3, "PreviewView"

    .line 32
    .line 33
    invoke-static {v3, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    invoke-interface {v1}, Lgt;->s()Ldt;

    .line 37
    .line 38
    .line 39
    move-result-object v1

    .line 40
    invoke-interface {v1}, Lzs;->W()I

    .line 41
    .line 42
    .line 43
    move-result v1

    .line 44
    const/4 v2, 0x0

    .line 45
    const/4 v3, 0x1

    .line 46
    if-nez v1, :cond_0

    .line 47
    .line 48
    move v1, v3

    .line 49
    goto :goto_0

    .line 50
    :cond_0
    move v1, v2

    .line 51
    :goto_0
    iget-object v4, v0, Lh52;->c0:Ld52;

    .line 52
    .line 53
    iget-object p0, p0, Lct2;->b:Landroid/util/Size;

    .line 54
    .line 55
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 56
    .line 57
    .line 58
    new-instance v5, Ljava/lang/StringBuilder;

    .line 59
    .line 60
    const-string v6, "Transformation info set: "

    .line 61
    .line 62
    invoke-direct {v5, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 63
    .line 64
    .line 65
    invoke-virtual {v5, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 66
    .line 67
    .line 68
    const-string v6, " "

    .line 69
    .line 70
    invoke-virtual {v5, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 71
    .line 72
    .line 73
    invoke-virtual {v5, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 74
    .line 75
    .line 76
    invoke-virtual {v5, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 77
    .line 78
    .line 79
    invoke-virtual {v5, v1}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 80
    .line 81
    .line 82
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 83
    .line 84
    .line 85
    move-result-object v5

    .line 86
    const-string v6, "PreviewTransform"

    .line 87
    .line 88
    invoke-static {v6, v5}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 89
    .line 90
    .line 91
    iget-object v5, p1, Lvf;->a:Landroid/graphics/Rect;

    .line 92
    .line 93
    iput-object v5, v4, Ld52;->b:Landroid/graphics/Rect;

    .line 94
    .line 95
    iget v5, p1, Lvf;->b:I

    .line 96
    .line 97
    iput v5, v4, Ld52;->c:I

    .line 98
    .line 99
    iget v5, p1, Lvf;->c:I

    .line 100
    .line 101
    iput v5, v4, Ld52;->e:I

    .line 102
    .line 103
    iput-object p0, v4, Ld52;->a:Landroid/util/Size;

    .line 104
    .line 105
    iput-boolean v1, v4, Ld52;->f:Z

    .line 106
    .line 107
    iget-boolean p0, p1, Lvf;->d:Z

    .line 108
    .line 109
    iput-boolean p0, v4, Ld52;->g:Z

    .line 110
    .line 111
    iget-object p0, p1, Lvf;->e:Landroid/graphics/Matrix;

    .line 112
    .line 113
    iput-object p0, v4, Ld52;->d:Landroid/graphics/Matrix;

    .line 114
    .line 115
    const/4 p0, -0x1

    .line 116
    if-eq v5, p0, :cond_2

    .line 117
    .line 118
    iget-object p0, v0, Lh52;->a0:Li52;

    .line 119
    .line 120
    if-eqz p0, :cond_1

    .line 121
    .line 122
    instance-of p0, p0, Lgt2;

    .line 123
    .line 124
    if-nez p0, :cond_2

    .line 125
    .line 126
    :cond_1
    iput-boolean v2, v0, Lh52;->d0:Z

    .line 127
    .line 128
    goto :goto_1

    .line 129
    :cond_2
    iput-boolean v3, v0, Lh52;->d0:Z

    .line 130
    .line 131
    :goto_1
    invoke-virtual {v0}, Lh52;->a()V

    .line 132
    .line 133
    .line 134
    return-void
.end method

.method public final b()V
    .locals 4

    .line 1
    iget-object v0, p0, Lu80;->W:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Leo2;

    .line 4
    .line 5
    iget-object v1, p0, Lu80;->X:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v1, Lc52;

    .line 8
    .line 9
    iget-object p0, p0, Lu80;->Y:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast p0, Lgt;

    .line 12
    .line 13
    iget-object v0, v0, Leo2;->X:Ljava/lang/Object;

    .line 14
    .line 15
    check-cast v0, Lh52;

    .line 16
    .line 17
    iget-object v0, v0, Lh52;->f0:Ljava/util/concurrent/atomic/AtomicReference;

    .line 18
    .line 19
    :cond_0
    const/4 v2, 0x0

    .line 20
    invoke-virtual {v0, v1, v2}, Ljava/util/concurrent/atomic/AtomicReference;->compareAndSet(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 21
    .line 22
    .line 23
    move-result v3

    .line 24
    if-eqz v3, :cond_1

    .line 25
    .line 26
    sget-object v0, Lg52;->W:Lg52;

    .line 27
    .line 28
    invoke-virtual {v1, v0}, Lc52;->b(Lg52;)V

    .line 29
    .line 30
    .line 31
    goto :goto_0

    .line 32
    :cond_1
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicReference;->get()Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    move-result-object v3

    .line 36
    if-eq v3, v1, :cond_0

    .line 37
    .line 38
    :goto_0
    iget-object v0, v1, Lc52;->e:Luz0;

    .line 39
    .line 40
    if-eqz v0, :cond_2

    .line 41
    .line 42
    const/4 v3, 0x0

    .line 43
    invoke-interface {v0, v3}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 44
    .line 45
    .line 46
    iput-object v2, v1, Lc52;->e:Luz0;

    .line 47
    .line 48
    :cond_2
    invoke-interface {p0}, Lgt;->h()Lix1;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    invoke-interface {p0, v1}, Lix1;->y(Lhx1;)V

    .line 53
    .line 54
    .line 55
    return-void
.end method

.method public final onComplete(Ljv2;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lu80;->W:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Landroid/app/Activity;

    .line 4
    .line 5
    iget-object v1, p0, Lu80;->X:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v1, Lk11;

    .line 8
    .line 9
    iget-object p0, p0, Lu80;->Y:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast p0, Lcom/dsh/mobile/DSHGoogleAuthModule;

    .line 12
    .line 13
    invoke-static {v0, v1, p0, p1}, Lcom/dsh/mobile/DSHGoogleAuthModule;->c(Landroid/app/Activity;Lk11;Lcom/dsh/mobile/DSHGoogleAuthModule;Ljv2;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public final onRequestClose(Landroid/content/DialogInterface;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lu80;->W:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lcom/facebook/react/uimanager/events/EventDispatcher;

    .line 4
    .line 5
    iget-object v1, p0, Lu80;->X:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v1, Lcom/facebook/react/uimanager/ThemedReactContext;

    .line 8
    .line 9
    iget-object p0, p0, Lu80;->Y:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast p0, Lcom/facebook/react/views/modal/ReactModalHostView;

    .line 12
    .line 13
    invoke-static {v0, v1, p0, p1}, Lcom/facebook/react/views/modal/ReactModalHostManager;->b(Lcom/facebook/react/uimanager/events/EventDispatcher;Lcom/facebook/react/uimanager/ThemedReactContext;Lcom/facebook/react/views/modal/ReactModalHostView;Landroid/content/DialogInterface;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public final s(Lcn;)Ljava/lang/Object;
    .locals 6

    .line 1
    iget-object v0, p0, Lu80;->W:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lt53;

    .line 4
    .line 5
    iget-object v1, p0, Lu80;->X:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v1, Lct2;

    .line 8
    .line 9
    iget-object p0, p0, Lu80;->Y:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast p0, Lbg;

    .line 12
    .line 13
    const-string v2, "VideoEncoderSession"

    .line 14
    .line 15
    :try_start_0
    iget-object v3, v0, Lt53;->c:Lp42;

    .line 16
    .line 17
    iget-object v4, v0, Lt53;->a:Ljava/util/concurrent/Executor;

    .line 18
    .line 19
    iget v5, v1, Lct2;->g:I

    .line 20
    .line 21
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    new-instance v3, Lbm0;

    .line 25
    .line 26
    invoke-direct {v3, v4, p0, v5}, Lbm0;-><init>(Ljava/util/concurrent/Executor;Lml0;I)V

    .line 27
    .line 28
    .line 29
    iput-object v3, v0, Lt53;->d:Lbm0;
    :try_end_0
    .catch Ldg1; {:try_start_0 .. :try_end_0} :catch_0

    .line 30
    .line 31
    iget-object p0, v3, Lbm0;->f:Lgl0;

    .line 32
    .line 33
    instance-of v3, p0, Lam0;

    .line 34
    .line 35
    if-nez v3, :cond_0

    .line 36
    .line 37
    new-instance p0, Ljava/lang/AssertionError;

    .line 38
    .line 39
    const-string v1, "The EncoderInput of video isn\'t a SurfaceInput."

    .line 40
    .line 41
    invoke-direct {p0, v1}, Ljava/lang/AssertionError;-><init>(Ljava/lang/Object;)V

    .line 42
    .line 43
    .line 44
    invoke-virtual {p1, p0}, Lcn;->d(Ljava/lang/Throwable;)Z

    .line 45
    .line 46
    .line 47
    goto :goto_1

    .line 48
    :cond_0
    check-cast p0, Lam0;

    .line 49
    .line 50
    iget-object v3, p0, Lam0;->W:Ljava/lang/Object;

    .line 51
    .line 52
    monitor-enter v3

    .line 53
    :try_start_1
    iget-object v4, p0, Lam0;->X:Landroid/view/Surface;

    .line 54
    .line 55
    if-nez v4, :cond_1

    .line 56
    .line 57
    invoke-static {}, Landroid/media/MediaCodec;->createPersistentInputSurface()Landroid/view/Surface;

    .line 58
    .line 59
    .line 60
    move-result-object v4

    .line 61
    iput-object v4, p0, Lam0;->X:Landroid/view/Surface;

    .line 62
    .line 63
    :cond_1
    monitor-exit v3
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 64
    iput-object v4, v0, Lt53;->e:Landroid/view/Surface;

    .line 65
    .line 66
    new-instance p0, Ljava/lang/StringBuilder;

    .line 67
    .line 68
    const-string v3, "provide surface: "

    .line 69
    .line 70
    invoke-direct {p0, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 71
    .line 72
    .line 73
    invoke-virtual {p0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 74
    .line 75
    .line 76
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 77
    .line 78
    .line 79
    move-result-object p0

    .line 80
    invoke-static {v2, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 81
    .line 82
    .line 83
    iget-object p0, v0, Lt53;->b:Lzj2;

    .line 84
    .line 85
    new-instance v2, Lwb2;

    .line 86
    .line 87
    const/4 v3, 0x4

    .line 88
    invoke-direct {v2, v0, v3}, Lwb2;-><init>(Ljava/lang/Object;B)V

    .line 89
    .line 90
    .line 91
    invoke-virtual {v1, v4, p0, v2}, Lct2;->a(Landroid/view/Surface;Ljava/util/concurrent/Executor;Lz50;)V

    .line 92
    .line 93
    .line 94
    iput v3, v0, Lt53;->g:I

    .line 95
    .line 96
    iget-object p0, v0, Lt53;->d:Lbm0;

    .line 97
    .line 98
    invoke-virtual {p1, p0}, Lcn;->b(Ljava/lang/Object;)Z

    .line 99
    .line 100
    .line 101
    goto :goto_1

    .line 102
    :goto_0
    :try_start_2
    monitor-exit v3
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 103
    throw p0

    .line 104
    :catchall_0
    move-exception p0

    .line 105
    goto :goto_0

    .line 106
    :catch_0
    move-exception p0

    .line 107
    const-string v1, "Unable to initialize video encoder."

    .line 108
    .line 109
    invoke-static {v2, v1, p0}, Lzi3;->d(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 110
    .line 111
    .line 112
    invoke-virtual {p1, p0}, Lcn;->d(Ljava/lang/Throwable;)Z

    .line 113
    .line 114
    .line 115
    :goto_1
    new-instance p0, Ljava/lang/StringBuilder;

    .line 116
    .line 117
    const-string p1, "ConfigureVideoEncoderFuture "

    .line 118
    .line 119
    invoke-direct {p0, p1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 120
    .line 121
    .line 122
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 123
    .line 124
    .line 125
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 126
    .line 127
    .line 128
    move-result-object p0

    .line 129
    return-object p0
.end method
