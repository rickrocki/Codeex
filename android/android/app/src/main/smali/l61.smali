.class public final Ll61;
.super Lcom/margelo/nitro/camera/HybridCameraSessionSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lv2;


# instance fields
.field public final W:Lu52;

.field public final X:Lh80;

.field public final Y:Ln60;

.field public Z:Lw2;

.field public final a0:Ljava/util/ArrayList;

.field public final b0:Ljava/util/ArrayList;

.field public final c0:Ljava/util/ArrayList;

.field public final d0:Ljava/util/ArrayList;

.field public final e0:Ljava/util/ArrayList;


# direct methods
.method public constructor <init>(Lu52;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/margelo/nitro/camera/HybridCameraSessionSpec;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Ll61;->W:Lu52;

    .line 8
    .line 9
    new-instance p1, Lh80;

    .line 10
    .line 11
    sget-object v0, Lcom/margelo/nitro/NitroModules;->Companion:Lcw1;

    .line 12
    .line 13
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-static {}, Lcom/margelo/nitro/NitroModules;->access$getApplicationContext$cp()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    if-eqz v0, :cond_0

    .line 21
    .line 22
    invoke-direct {p1, v0}, Lh80;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 23
    .line 24
    .line 25
    iput-object p1, p0, Ll61;->X:Lh80;

    .line 26
    .line 27
    sget-object p1, Lhg0;->a:Lec0;

    .line 28
    .line 29
    sget-object p1, Lqo1;->a:Lu21;

    .line 30
    .line 31
    invoke-static {p1}, Lyy3;->a(Lg70;)Ln60;

    .line 32
    .line 33
    .line 34
    move-result-object p1

    .line 35
    iput-object p1, p0, Ll61;->Y:Ln60;

    .line 36
    .line 37
    new-instance p1, Ljava/util/ArrayList;

    .line 38
    .line 39
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 40
    .line 41
    .line 42
    iput-object p1, p0, Ll61;->a0:Ljava/util/ArrayList;

    .line 43
    .line 44
    new-instance p1, Ljava/util/ArrayList;

    .line 45
    .line 46
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 47
    .line 48
    .line 49
    iput-object p1, p0, Ll61;->b0:Ljava/util/ArrayList;

    .line 50
    .line 51
    new-instance p1, Ljava/util/ArrayList;

    .line 52
    .line 53
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 54
    .line 55
    .line 56
    iput-object p1, p0, Ll61;->c0:Ljava/util/ArrayList;

    .line 57
    .line 58
    new-instance p1, Ljava/util/ArrayList;

    .line 59
    .line 60
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 61
    .line 62
    .line 63
    iput-object p1, p0, Ll61;->d0:Ljava/util/ArrayList;

    .line 64
    .line 65
    new-instance p1, Ljava/util/ArrayList;

    .line 66
    .line 67
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 68
    .line 69
    .line 70
    iput-object p1, p0, Ll61;->e0:Ljava/util/ArrayList;

    .line 71
    .line 72
    return-void

    .line 73
    :cond_0
    const-string p0, "No Context!"

    .line 74
    .line 75
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 76
    .line 77
    .line 78
    const/4 p0, 0x0

    .line 79
    throw p0
.end method


# virtual methods
.method public final addOnErrorListener(Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/camera/ListenerSubscription;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Ll61;->c0:Ljava/util/ArrayList;

    .line 5
    .line 6
    invoke-virtual {v0, p1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    new-instance v0, Lcom/margelo/nitro/camera/ListenerSubscription;

    .line 10
    .line 11
    new-instance v1, Li61;

    .line 12
    .line 13
    const/4 v2, 0x0

    .line 14
    invoke-direct {v1, p0, p1, v2}, Li61;-><init>(Ll61;Lkotlin/jvm/functions/Function1;B)V

    .line 15
    .line 16
    .line 17
    invoke-direct {v0, v1}, Lcom/margelo/nitro/camera/ListenerSubscription;-><init>(Lsy0;)V

    .line 18
    .line 19
    .line 20
    return-object v0
.end method

.method public final addOnInterruptionEndedListener(Lsy0;)Lcom/margelo/nitro/camera/ListenerSubscription;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Ll61;->e0:Ljava/util/ArrayList;

    .line 5
    .line 6
    invoke-virtual {v0, p1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    new-instance v0, Lcom/margelo/nitro/camera/ListenerSubscription;

    .line 10
    .line 11
    new-instance v1, Lj61;

    .line 12
    .line 13
    const/4 v2, 0x1

    .line 14
    invoke-direct {v1, p0, p1, v2}, Lj61;-><init>(Ll61;Lsy0;B)V

    .line 15
    .line 16
    .line 17
    invoke-direct {v0, v1}, Lcom/margelo/nitro/camera/ListenerSubscription;-><init>(Lsy0;)V

    .line 18
    .line 19
    .line 20
    return-object v0
.end method

.method public final addOnInterruptionStartedListener(Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/camera/ListenerSubscription;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Ll61;->d0:Ljava/util/ArrayList;

    .line 5
    .line 6
    invoke-virtual {v0, p1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    new-instance v0, Lcom/margelo/nitro/camera/ListenerSubscription;

    .line 10
    .line 11
    new-instance v1, Li61;

    .line 12
    .line 13
    const/4 v2, 0x1

    .line 14
    invoke-direct {v1, p0, p1, v2}, Li61;-><init>(Ll61;Lkotlin/jvm/functions/Function1;B)V

    .line 15
    .line 16
    .line 17
    invoke-direct {v0, v1}, Lcom/margelo/nitro/camera/ListenerSubscription;-><init>(Lsy0;)V

    .line 18
    .line 19
    .line 20
    return-object v0
.end method

.method public final addOnStartedListener(Lsy0;)Lcom/margelo/nitro/camera/ListenerSubscription;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Ll61;->a0:Ljava/util/ArrayList;

    .line 5
    .line 6
    invoke-virtual {v0, p1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    new-instance v0, Lcom/margelo/nitro/camera/ListenerSubscription;

    .line 10
    .line 11
    new-instance v1, Lj61;

    .line 12
    .line 13
    const/4 v2, 0x2

    .line 14
    invoke-direct {v1, p0, p1, v2}, Lj61;-><init>(Ll61;Lsy0;B)V

    .line 15
    .line 16
    .line 17
    invoke-direct {v0, v1}, Lcom/margelo/nitro/camera/ListenerSubscription;-><init>(Lsy0;)V

    .line 18
    .line 19
    .line 20
    return-object v0
.end method

.method public final addOnStoppedListener(Lsy0;)Lcom/margelo/nitro/camera/ListenerSubscription;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Ll61;->b0:Ljava/util/ArrayList;

    .line 5
    .line 6
    invoke-virtual {v0, p1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    new-instance v0, Lcom/margelo/nitro/camera/ListenerSubscription;

    .line 10
    .line 11
    new-instance v1, Lj61;

    .line 12
    .line 13
    const/4 v2, 0x0

    .line 14
    invoke-direct {v1, p0, p1, v2}, Lj61;-><init>(Ll61;Lsy0;B)V

    .line 15
    .line 16
    .line 17
    invoke-direct {v0, v1}, Lcom/margelo/nitro/camera/ListenerSubscription;-><init>(Lsy0;)V

    .line 18
    .line 19
    .line 20
    return-object v0
.end method

.method public final configure([Lcom/margelo/nitro/camera/CameraSessionConnection;Lcom/margelo/nitro/camera/CameraSessionConfiguration;)Lcom/margelo/nitro/core/Promise;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object p2, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 5
    .line 6
    new-instance v0, Lap;

    .line 7
    .line 8
    const/4 v1, 0x0

    .line 9
    const/4 v2, 0x3

    .line 10
    invoke-direct {v0, p1, p0, v1, v2}, Lap;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 11
    .line 12
    .line 13
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    iget-object p0, p0, Ll61;->Y:Ln60;

    .line 17
    .line 18
    invoke-static {p0, v0}, Lv62;->a(Lp70;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0
.end method

.method public final d()V
    .locals 3

    .line 1
    iget-object p0, p0, Ll61;->e0:Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x0

    .line 8
    :goto_0
    if-ge v1, v0, :cond_0

    .line 9
    .line 10
    invoke-virtual {p0, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    move-result-object v2

    .line 14
    add-int/lit8 v1, v1, 0x1

    .line 15
    .line 16
    check-cast v2, Lsy0;

    .line 17
    .line 18
    invoke-interface {v2}, Lsy0;->invoke()Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_0
    return-void
.end method

.method public final dispose()V
    .locals 4

    .line 1
    invoke-super {p0}, Lcom/margelo/nitro/core/HybridObject;->dispose()V

    .line 2
    .line 3
    .line 4
    const-string v0, "HybridCameraSessionSpec"

    .line 5
    .line 6
    const-string v1, "Destroying CameraSession..."

    .line 7
    .line 8
    invoke-static {v0, v1}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 9
    .line 10
    .line 11
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 12
    .line 13
    new-instance v1, Lmv;

    .line 14
    .line 15
    const/4 v2, 0x0

    .line 16
    const/4 v3, 0x2

    .line 17
    invoke-direct {v1, p0, v2, v3}, Lmv;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    iget-object p0, p0, Ll61;->Y:Ln60;

    .line 24
    .line 25
    invoke-static {p0, v1}, Lv62;->a(Lp70;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 26
    .line 27
    .line 28
    sget-object p0, Lgf0;->e:Lgf0;

    .line 29
    .line 30
    iget-object v0, p0, Lgf0;->a:Ljava/util/concurrent/locks/ReentrantLock;

    .line 31
    .line 32
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantLock;->lock()V

    .line 33
    .line 34
    .line 35
    :try_start_0
    iget-object v1, p0, Lgf0;->b:Ljava/util/HashMap;

    .line 36
    .line 37
    invoke-virtual {v1}, Ljava/util/HashMap;->clear()V

    .line 38
    .line 39
    .line 40
    iget-object v1, p0, Lgf0;->c:Ljava/util/IdentityHashMap;

    .line 41
    .line 42
    invoke-virtual {v1}, Ljava/util/IdentityHashMap;->clear()V

    .line 43
    .line 44
    .line 45
    const/4 v1, 0x0

    .line 46
    iput v1, p0, Lgf0;->d:I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 47
    .line 48
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantLock;->unlock()V

    .line 49
    .line 50
    .line 51
    return-void

    .line 52
    :catchall_0
    move-exception p0

    .line 53
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantLock;->unlock()V

    .line 54
    .line 55
    .line 56
    throw p0
.end method

.method public final e()V
    .locals 3

    .line 1
    iget-object p0, p0, Ll61;->a0:Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x0

    .line 8
    :goto_0
    if-ge v1, v0, :cond_0

    .line 9
    .line 10
    invoke-virtual {p0, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    move-result-object v2

    .line 14
    add-int/lit8 v1, v1, 0x1

    .line 15
    .line 16
    check-cast v2, Lsy0;

    .line 17
    .line 18
    invoke-interface {v2}, Lsy0;->invoke()Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_0
    return-void
.end method

.method public final h(Ljava/lang/Error;)V
    .locals 3

    .line 1
    iget-object p0, p0, Ll61;->c0:Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x0

    .line 8
    :goto_0
    if-ge v1, v0, :cond_0

    .line 9
    .line 10
    invoke-virtual {p0, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    move-result-object v2

    .line 14
    add-int/lit8 v1, v1, 0x1

    .line 15
    .line 16
    check-cast v2, Lkotlin/jvm/functions/Function1;

    .line 17
    .line 18
    invoke-interface {v2, p1}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_0
    return-void
.end method

.method public final isRunning()Z
    .locals 0

    .line 1
    iget-object p0, p0, Ll61;->Z:Lw2;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-interface {p0}, Lw2;->isRunning()Z

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    return p0

    .line 10
    :cond_0
    const/4 p0, 0x0

    .line 11
    return p0
.end method

.method public final j()V
    .locals 4

    .line 1
    iget-object p0, p0, Ll61;->d0:Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x0

    .line 8
    :goto_0
    if-ge v1, v0, :cond_0

    .line 9
    .line 10
    invoke-virtual {p0, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    move-result-object v2

    .line 14
    add-int/lit8 v1, v1, 0x1

    .line 15
    .line 16
    check-cast v2, Lkotlin/jvm/functions/Function1;

    .line 17
    .line 18
    sget-object v3, Lcom/margelo/nitro/camera/InterruptionReason;->UNKNOWN:Lcom/margelo/nitro/camera/InterruptionReason;

    .line 19
    .line 20
    invoke-interface {v2, v3}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    return-void
.end method

.method public final o()V
    .locals 3

    .line 1
    iget-object p0, p0, Ll61;->b0:Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x0

    .line 8
    :goto_0
    if-ge v1, v0, :cond_0

    .line 9
    .line 10
    invoke-virtual {p0, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    move-result-object v2

    .line 14
    add-int/lit8 v1, v1, 0x1

    .line 15
    .line 16
    check-cast v2, Lsy0;

    .line 17
    .line 18
    invoke-interface {v2}, Lsy0;->invoke()Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_0
    return-void
.end method

.method public final start()Lcom/margelo/nitro/core/Promise;
    .locals 4

    .line 1
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 2
    .line 3
    new-instance v1, Lk61;

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    const/4 v3, 0x0

    .line 7
    invoke-direct {v1, p0, v2, v3}, Lk61;-><init>(Ll61;Lq60;B)V

    .line 8
    .line 9
    .line 10
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    iget-object p0, p0, Ll61;->Y:Ln60;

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

.method public final stop()Lcom/margelo/nitro/core/Promise;
    .locals 4

    .line 1
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 2
    .line 3
    new-instance v1, Lk61;

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    const/4 v3, 0x1

    .line 7
    invoke-direct {v1, p0, v2, v3}, Lk61;-><init>(Ll61;Lq60;B)V

    .line 8
    .line 9
    .line 10
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    iget-object p0, p0, Ll61;->Y:Ln60;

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
