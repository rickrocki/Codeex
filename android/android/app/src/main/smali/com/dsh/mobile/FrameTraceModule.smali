.class public final Lcom/dsh/mobile/FrameTraceModule;
.super Lcom/facebook/react/bridge/ReactContextBaseJavaModule;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/bridge/LifecycleEventListener;


# instance fields
.field private final activityListener:Lcom/dsh/mobile/FrameTraceModule$activityListener$1;

.field private final context:Lcom/facebook/react/bridge/ReactApplicationContext;

.field private final frame:Lcom/dsh/mobile/FrameTraceModule$frame$1;

.field private frameRun:D

.field private lastFrameAt:D

.field private final main:Landroid/os/Handler;

.field private paused:Z

.field private volatile pickerId:I

.field private final sampler:Lcom/dsh/mobile/ActionTraceMainSampler;


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactContextBaseJavaModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/dsh/mobile/FrameTraceModule;->context:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 8
    .line 9
    new-instance v0, Landroid/os/Handler;

    .line 10
    .line 11
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    invoke-direct {v0, v1}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 16
    .line 17
    .line 18
    iput-object v0, p0, Lcom/dsh/mobile/FrameTraceModule;->main:Landroid/os/Handler;

    .line 19
    .line 20
    new-instance v0, Lcom/dsh/mobile/ActionTraceMainSampler;

    .line 21
    .line 22
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 23
    .line 24
    .line 25
    move-result-object v1

    .line 26
    invoke-virtual {v1}, Landroid/os/Looper;->getThread()Ljava/lang/Thread;

    .line 27
    .line 28
    .line 29
    move-result-object v1

    .line 30
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 31
    .line 32
    .line 33
    invoke-direct {v0, v1}, Lcom/dsh/mobile/ActionTraceMainSampler;-><init>(Ljava/lang/Thread;)V

    .line 34
    .line 35
    .line 36
    iput-object v0, p0, Lcom/dsh/mobile/FrameTraceModule;->sampler:Lcom/dsh/mobile/ActionTraceMainSampler;

    .line 37
    .line 38
    new-instance v0, Lcom/dsh/mobile/FrameTraceModule$activityListener$1;

    .line 39
    .line 40
    invoke-direct {v0, p0}, Lcom/dsh/mobile/FrameTraceModule$activityListener$1;-><init>(Lcom/dsh/mobile/FrameTraceModule;)V

    .line 41
    .line 42
    .line 43
    iput-object v0, p0, Lcom/dsh/mobile/FrameTraceModule;->activityListener:Lcom/dsh/mobile/FrameTraceModule$activityListener$1;

    .line 44
    .line 45
    invoke-virtual {p1, v0}, Lcom/facebook/react/bridge/ReactContext;->addActivityEventListener(Lcom/facebook/react/bridge/ActivityEventListener;)V

    .line 46
    .line 47
    .line 48
    invoke-virtual {p1, p0}, Lcom/facebook/react/bridge/ReactContext;->addLifecycleEventListener(Lcom/facebook/react/bridge/LifecycleEventListener;)V

    .line 49
    .line 50
    .line 51
    new-instance p1, Lcom/dsh/mobile/FrameTraceModule$frame$1;

    .line 52
    .line 53
    invoke-direct {p1, p0}, Lcom/dsh/mobile/FrameTraceModule$frame$1;-><init>(Lcom/dsh/mobile/FrameTraceModule;)V

    .line 54
    .line 55
    .line 56
    iput-object p1, p0, Lcom/dsh/mobile/FrameTraceModule;->frame:Lcom/dsh/mobile/FrameTraceModule$frame$1;

    .line 57
    .line 58
    return-void
.end method

.method public static synthetic a(Lcom/dsh/mobile/FrameTraceModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/FrameTraceModule;->invalidate$lambda$0(Lcom/dsh/mobile/FrameTraceModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getFrameRun$p(Lcom/dsh/mobile/FrameTraceModule;)D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/FrameTraceModule;->frameRun:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public static final synthetic access$getLastFrameAt$p(Lcom/dsh/mobile/FrameTraceModule;)D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/FrameTraceModule;->lastFrameAt:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public static final synthetic access$getPaused$p(Lcom/dsh/mobile/FrameTraceModule;)Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/FrameTraceModule;->paused:Z

    .line 2
    .line 3
    return p0
.end method

.method public static final synthetic access$getPickerId$p(Lcom/dsh/mobile/FrameTraceModule;)I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/FrameTraceModule;->pickerId:I

    .line 2
    .line 3
    return p0
.end method

.method public static final synthetic access$getSampler$p(Lcom/dsh/mobile/FrameTraceModule;)Lcom/dsh/mobile/ActionTraceMainSampler;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/FrameTraceModule;->sampler:Lcom/dsh/mobile/ActionTraceMainSampler;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$setLastFrameAt$p(Lcom/dsh/mobile/FrameTraceModule;D)V
    .locals 0

    .line 1
    iput-wide p1, p0, Lcom/dsh/mobile/FrameTraceModule;->lastFrameAt:D

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setPickerId$p(Lcom/dsh/mobile/FrameTraceModule;I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/dsh/mobile/FrameTraceModule;->pickerId:I

    .line 2
    .line 3
    return-void
.end method

.method public static synthetic b(Lcom/dsh/mobile/FrameTraceModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/FrameTraceModule;->onHostResume$lambda$0(Lcom/dsh/mobile/FrameTraceModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic c(Lcom/dsh/mobile/FrameTraceModule;D)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/FrameTraceModule;->startAction$lambda$0(Lcom/dsh/mobile/FrameTraceModule;D)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic d(Lcom/dsh/mobile/FrameTraceModule;DLcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/dsh/mobile/FrameTraceModule;->finishAction$lambda$0(Lcom/dsh/mobile/FrameTraceModule;DLcom/facebook/react/bridge/Promise;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic e(Lcom/dsh/mobile/FrameTraceModule;Z)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/FrameTraceModule;->pauseAction$lambda$0(Lcom/dsh/mobile/FrameTraceModule;Z)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic f(Lcom/dsh/mobile/FrameTraceModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/FrameTraceModule;->onHostPause$lambda$0(Lcom/dsh/mobile/FrameTraceModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final finishAction$lambda$0(Lcom/dsh/mobile/FrameTraceModule;DLcom/facebook/react/bridge/Promise;)V
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/FrameTraceModule;->frameRun:D

    .line 2
    .line 3
    cmpg-double v0, v0, p1

    .line 4
    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    iget-object v0, p0, Lcom/dsh/mobile/FrameTraceModule;->sampler:Lcom/dsh/mobile/ActionTraceMainSampler;

    .line 8
    .line 9
    invoke-virtual {v0, p1, p2}, Lcom/dsh/mobile/ActionTraceMainSampler;->stop(D)V

    .line 10
    .line 11
    .line 12
    const-wide/16 v0, 0x0

    .line 13
    .line 14
    iput-wide v0, p0, Lcom/dsh/mobile/FrameTraceModule;->frameRun:D

    .line 15
    .line 16
    iput-wide v0, p0, Lcom/dsh/mobile/FrameTraceModule;->lastFrameAt:D

    .line 17
    .line 18
    const/4 v0, 0x0

    .line 19
    iput v0, p0, Lcom/dsh/mobile/FrameTraceModule;->pickerId:I

    .line 20
    .line 21
    invoke-static {}, Landroid/view/Choreographer;->getInstance()Landroid/view/Choreographer;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    iget-object p0, p0, Lcom/dsh/mobile/FrameTraceModule;->frame:Lcom/dsh/mobile/FrameTraceModule$frame$1;

    .line 26
    .line 27
    invoke-virtual {v0, p0}, Landroid/view/Choreographer;->removeFrameCallback(Landroid/view/Choreographer$FrameCallback;)V

    .line 28
    .line 29
    .line 30
    :cond_0
    sget-object p0, Lcom/dsh/mobile/ActionTraceRecorder;->INSTANCE:Lcom/dsh/mobile/ActionTraceRecorder;

    .line 31
    .line 32
    const/4 v0, 0x1

    .line 33
    invoke-virtual {p0, p1, p2, v0}, Lcom/dsh/mobile/ActionTraceRecorder;->drain(DZ)Lcom/facebook/react/bridge/WritableMap;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    invoke-interface {p3, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 38
    .line 39
    .line 40
    return-void
.end method

.method private static final invalidate$lambda$0(Lcom/dsh/mobile/FrameTraceModule;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/FrameTraceModule;->sampler:Lcom/dsh/mobile/ActionTraceMainSampler;

    .line 2
    .line 3
    iget-wide v1, p0, Lcom/dsh/mobile/FrameTraceModule;->frameRun:D

    .line 4
    .line 5
    invoke-virtual {v0, v1, v2}, Lcom/dsh/mobile/ActionTraceMainSampler;->stop(D)V

    .line 6
    .line 7
    .line 8
    const-wide/16 v0, 0x0

    .line 9
    .line 10
    iput-wide v0, p0, Lcom/dsh/mobile/FrameTraceModule;->frameRun:D

    .line 11
    .line 12
    invoke-static {}, Landroid/view/Choreographer;->getInstance()Landroid/view/Choreographer;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    iget-object p0, p0, Lcom/dsh/mobile/FrameTraceModule;->frame:Lcom/dsh/mobile/FrameTraceModule$frame$1;

    .line 17
    .line 18
    invoke-virtual {v0, p0}, Landroid/view/Choreographer;->removeFrameCallback(Landroid/view/Choreographer$FrameCallback;)V

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method private static final onHostPause$lambda$0(Lcom/dsh/mobile/FrameTraceModule;)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    invoke-direct {p0, v0}, Lcom/dsh/mobile/FrameTraceModule;->pause(Z)V

    .line 3
    .line 4
    .line 5
    return-void
.end method

.method private static final onHostResume$lambda$0(Lcom/dsh/mobile/FrameTraceModule;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-direct {p0, v0}, Lcom/dsh/mobile/FrameTraceModule;->pause(Z)V

    .line 3
    .line 4
    .line 5
    return-void
.end method

.method private final pause(Z)V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/FrameTraceModule;->sampler:Lcom/dsh/mobile/ActionTraceMainSampler;

    .line 2
    .line 3
    invoke-virtual {v0, p1}, Lcom/dsh/mobile/ActionTraceMainSampler;->pause(Z)V

    .line 4
    .line 5
    .line 6
    iget-boolean v0, p0, Lcom/dsh/mobile/FrameTraceModule;->paused:Z

    .line 7
    .line 8
    if-eq v0, p1, :cond_0

    .line 9
    .line 10
    iput-boolean p1, p0, Lcom/dsh/mobile/FrameTraceModule;->paused:Z

    .line 11
    .line 12
    const-wide/16 v0, 0x0

    .line 13
    .line 14
    iput-wide v0, p0, Lcom/dsh/mobile/FrameTraceModule;->lastFrameAt:D

    .line 15
    .line 16
    invoke-static {}, Landroid/view/Choreographer;->getInstance()Landroid/view/Choreographer;

    .line 17
    .line 18
    .line 19
    move-result-object v2

    .line 20
    iget-object v3, p0, Lcom/dsh/mobile/FrameTraceModule;->frame:Lcom/dsh/mobile/FrameTraceModule$frame$1;

    .line 21
    .line 22
    invoke-virtual {v2, v3}, Landroid/view/Choreographer;->removeFrameCallback(Landroid/view/Choreographer$FrameCallback;)V

    .line 23
    .line 24
    .line 25
    if-nez p1, :cond_0

    .line 26
    .line 27
    iget-wide v2, p0, Lcom/dsh/mobile/FrameTraceModule;->frameRun:D

    .line 28
    .line 29
    cmpg-double p1, v2, v0

    .line 30
    .line 31
    if-eqz p1, :cond_0

    .line 32
    .line 33
    invoke-static {}, Landroid/view/Choreographer;->getInstance()Landroid/view/Choreographer;

    .line 34
    .line 35
    .line 36
    move-result-object p1

    .line 37
    iget-object p0, p0, Lcom/dsh/mobile/FrameTraceModule;->frame:Lcom/dsh/mobile/FrameTraceModule$frame$1;

    .line 38
    .line 39
    invoke-virtual {p1, p0}, Landroid/view/Choreographer;->postFrameCallback(Landroid/view/Choreographer$FrameCallback;)V

    .line 40
    .line 41
    .line 42
    :cond_0
    return-void
.end method

.method private static final pauseAction$lambda$0(Lcom/dsh/mobile/FrameTraceModule;Z)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/FrameTraceModule;->pause(Z)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final startAction$lambda$0(Lcom/dsh/mobile/FrameTraceModule;D)V
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-wide/from16 v1, p1

    .line 4
    .line 5
    invoke-static {}, Landroid/view/Choreographer;->getInstance()Landroid/view/Choreographer;

    .line 6
    .line 7
    .line 8
    move-result-object v3

    .line 9
    iget-object v4, v0, Lcom/dsh/mobile/FrameTraceModule;->frame:Lcom/dsh/mobile/FrameTraceModule$frame$1;

    .line 10
    .line 11
    invoke-virtual {v3, v4}, Landroid/view/Choreographer;->removeFrameCallback(Landroid/view/Choreographer$FrameCallback;)V

    .line 12
    .line 13
    .line 14
    iput-wide v1, v0, Lcom/dsh/mobile/FrameTraceModule;->frameRun:D

    .line 15
    .line 16
    const-wide/16 v3, 0x0

    .line 17
    .line 18
    iput-wide v3, v0, Lcom/dsh/mobile/FrameTraceModule;->lastFrameAt:D

    .line 19
    .line 20
    const/4 v3, 0x0

    .line 21
    iput-boolean v3, v0, Lcom/dsh/mobile/FrameTraceModule;->paused:Z

    .line 22
    .line 23
    iget-object v3, v0, Lcom/dsh/mobile/FrameTraceModule;->sampler:Lcom/dsh/mobile/ActionTraceMainSampler;

    .line 24
    .line 25
    invoke-virtual {v3, v1, v2}, Lcom/dsh/mobile/ActionTraceMainSampler;->start(D)V

    .line 26
    .line 27
    .line 28
    sget-object v4, Lcom/dsh/mobile/ActionTraceRecorder;->INSTANCE:Lcom/dsh/mobile/ActionTraceRecorder;

    .line 29
    .line 30
    const/16 v17, 0x5e

    .line 31
    .line 32
    const/16 v18, 0x0

    .line 33
    .line 34
    const-string v5, "native:observer-start"

    .line 35
    .line 36
    const-wide/16 v6, 0x0

    .line 37
    .line 38
    const-wide/16 v8, 0x0

    .line 39
    .line 40
    const-wide/16 v10, 0x0

    .line 41
    .line 42
    const-wide/16 v12, 0x0

    .line 43
    .line 44
    const-string v14, "picker=android frames=main stack=java threshold=100ms"

    .line 45
    .line 46
    const-wide/16 v15, 0x0

    .line 47
    .line 48
    invoke-static/range {v4 .. v18}, Lcom/dsh/mobile/ActionTraceRecorder;->record$default(Lcom/dsh/mobile/ActionTraceRecorder;Ljava/lang/String;DDDDLjava/lang/String;DILjava/lang/Object;)V

    .line 49
    .line 50
    .line 51
    invoke-static {}, Landroid/view/Choreographer;->getInstance()Landroid/view/Choreographer;

    .line 52
    .line 53
    .line 54
    move-result-object v1

    .line 55
    iget-object v0, v0, Lcom/dsh/mobile/FrameTraceModule;->frame:Lcom/dsh/mobile/FrameTraceModule$frame$1;

    .line 56
    .line 57
    invoke-virtual {v1, v0}, Landroid/view/Choreographer;->postFrameCallback(Landroid/view/Choreographer$FrameCallback;)V

    .line 58
    .line 59
    .line 60
    return-void
.end method


# virtual methods
.method public final drainAction(DLcom/facebook/react/bridge/Promise;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object p0, Lcom/dsh/mobile/ActionTraceRecorder;->INSTANCE:Lcom/dsh/mobile/ActionTraceRecorder;

    .line 5
    .line 6
    const/4 v0, 0x0

    .line 7
    invoke-virtual {p0, p1, p2, v0}, Lcom/dsh/mobile/ActionTraceRecorder;->drain(DZ)Lcom/facebook/react/bridge/WritableMap;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-interface {p3, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method public final finishAction(DLcom/facebook/react/bridge/Promise;)V
    .locals 7
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/dsh/mobile/FrameTraceModule;->sampler:Lcom/dsh/mobile/ActionTraceMainSampler;

    .line 5
    .line 6
    invoke-virtual {v0, p1, p2}, Lcom/dsh/mobile/ActionTraceMainSampler;->stop(D)V

    .line 7
    .line 8
    .line 9
    iget-object v0, p0, Lcom/dsh/mobile/FrameTraceModule;->main:Landroid/os/Handler;

    .line 10
    .line 11
    new-instance v1, Lfy0;

    .line 12
    .line 13
    const/4 v6, 0x0

    .line 14
    move-object v2, p0

    .line 15
    move-wide v3, p1

    .line 16
    move-object v5, p3

    .line 17
    invoke-direct/range {v1 .. v6}, Lfy0;-><init>(Lcom/facebook/react/bridge/ReactContextBaseJavaModule;DLcom/facebook/react/bridge/Promise;B)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 21
    .line 22
    .line 23
    return-void
.end method

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "DSHFrameTrace"

    .line 2
    .line 3
    return-object p0
.end method

.method public invalidate()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/FrameTraceModule;->context:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/dsh/mobile/FrameTraceModule;->activityListener:Lcom/dsh/mobile/FrameTraceModule$activityListener$1;

    .line 4
    .line 5
    invoke-virtual {v0, v1}, Lcom/facebook/react/bridge/ReactContext;->removeActivityEventListener(Lcom/facebook/react/bridge/ActivityEventListener;)V

    .line 6
    .line 7
    .line 8
    iget-object v0, p0, Lcom/dsh/mobile/FrameTraceModule;->context:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 9
    .line 10
    invoke-virtual {v0, p0}, Lcom/facebook/react/bridge/ReactContext;->removeLifecycleEventListener(Lcom/facebook/react/bridge/LifecycleEventListener;)V

    .line 11
    .line 12
    .line 13
    iget-object v0, p0, Lcom/dsh/mobile/FrameTraceModule;->main:Landroid/os/Handler;

    .line 14
    .line 15
    new-instance v1, Ley0;

    .line 16
    .line 17
    const/4 v2, 0x1

    .line 18
    invoke-direct {v1, p0, v2}, Ley0;-><init>(Lcom/dsh/mobile/FrameTraceModule;B)V

    .line 19
    .line 20
    .line 21
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 22
    .line 23
    .line 24
    invoke-super {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->invalidate()V

    .line 25
    .line 26
    .line 27
    return-void
.end method

.method public onHostDestroy()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/FrameTraceModule;->sampler:Lcom/dsh/mobile/ActionTraceMainSampler;

    .line 2
    .line 3
    iget-wide v1, p0, Lcom/dsh/mobile/FrameTraceModule;->frameRun:D

    .line 4
    .line 5
    invoke-virtual {v0, v1, v2}, Lcom/dsh/mobile/ActionTraceMainSampler;->stop(D)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public onHostPause()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/FrameTraceModule;->sampler:Lcom/dsh/mobile/ActionTraceMainSampler;

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    invoke-virtual {v0, v1}, Lcom/dsh/mobile/ActionTraceMainSampler;->pause(Z)V

    .line 5
    .line 6
    .line 7
    iget-object v0, p0, Lcom/dsh/mobile/FrameTraceModule;->main:Landroid/os/Handler;

    .line 8
    .line 9
    new-instance v1, Ley0;

    .line 10
    .line 11
    const/4 v2, 0x0

    .line 12
    invoke-direct {v1, p0, v2}, Ley0;-><init>(Lcom/dsh/mobile/FrameTraceModule;B)V

    .line 13
    .line 14
    .line 15
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method public onHostResume()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/FrameTraceModule;->main:Landroid/os/Handler;

    .line 2
    .line 3
    new-instance v1, Ley0;

    .line 4
    .line 5
    const/4 v2, 0x2

    .line 6
    invoke-direct {v1, p0, v2}, Ley0;-><init>(Lcom/dsh/mobile/FrameTraceModule;B)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public final pauseAction(Z)V
    .locals 3
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/FrameTraceModule;->main:Landroid/os/Handler;

    .line 2
    .line 3
    new-instance v1, Loc;

    .line 4
    .line 5
    const/4 v2, 0x4

    .line 6
    invoke-direct {v1, p0, p1, v2}, Loc;-><init>(Ljava/lang/Object;ZB)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public final startAction(DZ)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    sget-object v0, Lcom/dsh/mobile/ActionTraceRecorder;->INSTANCE:Lcom/dsh/mobile/ActionTraceRecorder;

    .line 2
    .line 3
    invoke-virtual {v0, p1, p2, p3}, Lcom/dsh/mobile/ActionTraceRecorder;->start(DZ)V

    .line 4
    .line 5
    .line 6
    const/4 p3, 0x0

    .line 7
    iput p3, p0, Lcom/dsh/mobile/FrameTraceModule;->pickerId:I

    .line 8
    .line 9
    iget-object p3, p0, Lcom/dsh/mobile/FrameTraceModule;->main:Landroid/os/Handler;

    .line 10
    .line 11
    new-instance v0, Lo2;

    .line 12
    .line 13
    const/4 v1, 0x2

    .line 14
    invoke-direct {v0, p0, p1, p2, v1}, Lo2;-><init>(Ljava/lang/Object;DB)V

    .line 15
    .line 16
    .line 17
    invoke-virtual {p3, v0}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 18
    .line 19
    .line 20
    return-void
.end method

.method public final watchMediaPicker(I)V
    .locals 4
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    sget-object v0, Lcom/dsh/mobile/ActionTraceRecorder;->INSTANCE:Lcom/dsh/mobile/ActionTraceRecorder;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/dsh/mobile/ActionTraceRecorder;->token()D

    .line 4
    .line 5
    .line 6
    move-result-wide v0

    .line 7
    const-wide/16 v2, 0x0

    .line 8
    .line 9
    cmpg-double v0, v0, v2

    .line 10
    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    iput p1, p0, Lcom/dsh/mobile/FrameTraceModule;->pickerId:I

    .line 14
    .line 15
    :cond_0
    return-void
.end method
