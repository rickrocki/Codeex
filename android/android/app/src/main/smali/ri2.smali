.class public final synthetic Lri2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lzb1;
.implements Ldn;
.implements Lty1;
.implements Lhd1;


# instance fields
.field public final synthetic W:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Lj53;Lhk2;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p2, p0, Lri2;->W:Ljava/lang/Object;

    .line 5
    .line 6
    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;)V
    .locals 0

    .line 7
    iput-object p1, p0, Lri2;->W:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public final b(Lid1;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lri2;->W:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lid3;

    .line 4
    .line 5
    :try_start_0
    invoke-interface {p1}, Lid1;->e()Lcd1;

    .line 6
    .line 7
    .line 8
    move-result-object p1

    .line 9
    if-eqz p1, :cond_0

    .line 10
    .line 11
    iget-object p0, p0, Lid3;->c:Lkd3;

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lkd3;->d(Lcd1;)V
    :try_end_0
    .catch Ljava/lang/IllegalStateException; {:try_start_0 .. :try_end_0} :catch_0

    .line 14
    .line 15
    .line 16
    return-void

    .line 17
    :catch_0
    invoke-static {}, Lzi3;->g()Z

    .line 18
    .line 19
    .line 20
    move-result p0

    .line 21
    if-eqz p0, :cond_0

    .line 22
    .line 23
    const-string p0, "Failed to acquire latest image"

    .line 24
    .line 25
    const-string p1, "CXCP"

    .line 26
    .line 27
    invoke-static {p1, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 28
    .line 29
    .line 30
    :cond_0
    return-void
.end method

.method public final c()V
    .locals 3

    .line 1
    iget-object p0, p0, Lri2;->W:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lsi2;

    .line 4
    .line 5
    iget-object v0, p0, Lsi2;->b:Ljava/lang/Object;

    .line 6
    .line 7
    monitor-enter v0

    .line 8
    :try_start_0
    iget-object v1, p0, Lsi2;->d:Lzb1;

    .line 9
    .line 10
    if-nez v1, :cond_0

    .line 11
    .line 12
    const-string v1, "ScreenFlashWrapper"

    .line 13
    .line 14
    const-string v2, "apply: pendingListener is null!"

    .line 15
    .line 16
    invoke-static {v1, v2}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 17
    .line 18
    .line 19
    :cond_0
    invoke-virtual {p0}, Lsi2;->c()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 20
    .line 21
    .line 22
    monitor-exit v0

    .line 23
    return-void

    .line 24
    :catchall_0
    move-exception p0

    .line 25
    monitor-exit v0

    .line 26
    throw p0
.end method

.method public final l(Landroid/view/View;Lhb3;)Lhb3;
    .locals 0

    .line 1
    iget-object p0, p0, Lri2;->W:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lcom/swmansion/reanimated/keyboard/WindowsInsetsManager;

    .line 4
    .line 5
    invoke-static {p0, p1, p2}, Lcom/swmansion/reanimated/keyboard/WindowsInsetsManager;->a(Lcom/swmansion/reanimated/keyboard/WindowsInsetsManager;Landroid/view/View;Lhb3;)Lhb3;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method

.method public final s(Lcn;)Ljava/lang/Object;
    .locals 5

    .line 1
    iget-object p0, p0, Lri2;->W:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lhk2;

    .line 4
    .line 5
    invoke-virtual {p1}, Ljava/lang/Object;->hashCode()I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    iget-object v1, p0, Lgk2;->b:Lhx;

    .line 14
    .line 15
    iget-object v1, v1, Lhx;->b0:Ljava/lang/Object;

    .line 16
    .line 17
    check-cast v1, Lgu1;

    .line 18
    .line 19
    iget-object v1, v1, Lmu2;->a:Landroid/util/ArrayMap;

    .line 20
    .line 21
    const-string v2, "androidx.camera.video.VideoCapture.streamUpdate"

    .line 22
    .line 23
    invoke-virtual {v1, v2, v0}, Landroid/util/ArrayMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    new-instance v0, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 27
    .line 28
    const/4 v1, 0x0

    .line 29
    invoke-direct {v0, v1}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    .line 30
    .line 31
    .line 32
    new-instance v1, Lf53;

    .line 33
    .line 34
    invoke-direct {v1, v0, p1, p0}, Lf53;-><init>(Ljava/util/concurrent/atomic/AtomicBoolean;Lcn;Lhk2;)V

    .line 35
    .line 36
    .line 37
    new-instance v3, Li72;

    .line 38
    .line 39
    const/16 v4, 0x9

    .line 40
    .line 41
    invoke-direct {v3, v0, p0, v1, v4}, Li72;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 42
    .line 43
    .line 44
    invoke-static {}, Lif0;->a()Lif0;

    .line 45
    .line 46
    .line 47
    move-result-object v0

    .line 48
    invoke-virtual {p1, v3, v0}, Lcn;->a(Ljava/lang/Runnable;Ljava/util/concurrent/Executor;)V

    .line 49
    .line 50
    .line 51
    iget-object p0, p0, Lgk2;->b:Lhx;

    .line 52
    .line 53
    invoke-virtual {p0, v1}, Lhx;->c(Lqq;)V

    .line 54
    .line 55
    .line 56
    invoke-virtual {p1}, Ljava/lang/Object;->hashCode()I

    .line 57
    .line 58
    .line 59
    move-result p0

    .line 60
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 61
    .line 62
    .line 63
    move-result-object p0

    .line 64
    filled-new-array {v2, p0}, [Ljava/lang/Object;

    .line 65
    .line 66
    .line 67
    move-result-object p0

    .line 68
    const-string p1, "%s[0x%x]"

    .line 69
    .line 70
    invoke-static {p1, p0}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 71
    .line 72
    .line 73
    move-result-object p0

    .line 74
    return-object p0
.end method
