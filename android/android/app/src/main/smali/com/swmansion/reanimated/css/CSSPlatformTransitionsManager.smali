.class public final Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command;,
        Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$HoldThenEase;,
        Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;,
        Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$RunningTransition;
    }
.end annotation


# instance fields
.field private final animators:Ljava/util/HashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/HashMap<",
            "Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;",
            "Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$RunningTransition;",
            ">;"
        }
    .end annotation
.end field

.field private final commands:Lcom/swmansion/reanimated/css/MainThreadCommandQueue;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lcom/swmansion/reanimated/css/MainThreadCommandQueue<",
            "Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command;",
            ">;"
        }
    .end annotation
.end field

.field private final easings:Ljava/util/concurrent/ConcurrentHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ConcurrentHashMap<",
            "Ljava/lang/Integer;",
            "Landroid/animation/TimeInterpolator;",
            ">;"
        }
    .end annotation
.end field

.field private final fabricUIManager:Lcom/facebook/react/fabric/FabricUIManager;

.field private final getAnimationTimestamp:Lsy0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lsy0;"
        }
    .end annotation
.end field

.field private volatile invalidated:Z

.field private final mainHandler:Landroid/os/Handler;

.field private final mountListener:Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$mountListener$1;

.field private final pendingStarts:Ljava/util/LinkedHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/LinkedHashMap<",
            "Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;",
            "Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;",
            ">;"
        }
    .end annotation
.end field

.field private final reactContext:Ljava/lang/ref/WeakReference;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/lang/ref/WeakReference<",
            "Lcom/facebook/react/bridge/ReactApplicationContext;",
            ">;"
        }
    .end annotation
.end field

.field private reactWroteSinceLastDraw:Z

.field private final reconciler:Lcom/swmansion/reanimated/css/CSSPlatformTransitionReconciler;

.field private retryScheduled:Z

.field private slowAnimationsDragFactor:D


# direct methods
.method public constructor <init>(Lcom/facebook/react/fabric/FabricUIManager;Ljava/lang/ref/WeakReference;Lsy0;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/facebook/react/fabric/FabricUIManager;",
            "Ljava/lang/ref/WeakReference<",
            "Lcom/facebook/react/bridge/ReactApplicationContext;",
            ">;",
            "Lsy0;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->fabricUIManager:Lcom/facebook/react/fabric/FabricUIManager;

    .line 14
    .line 15
    iput-object p2, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->reactContext:Ljava/lang/ref/WeakReference;

    .line 16
    .line 17
    iput-object p3, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->getAnimationTimestamp:Lsy0;

    .line 18
    .line 19
    new-instance p2, Ljava/util/HashMap;

    .line 20
    .line 21
    invoke-direct {p2}, Ljava/util/HashMap;-><init>()V

    .line 22
    .line 23
    .line 24
    iput-object p2, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->animators:Ljava/util/HashMap;

    .line 25
    .line 26
    const-wide/high16 p2, 0x3ff0000000000000L    # 1.0

    .line 27
    .line 28
    iput-wide p2, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->slowAnimationsDragFactor:D

    .line 29
    .line 30
    const/4 p2, 0x1

    .line 31
    iput-boolean p2, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->reactWroteSinceLastDraw:Z

    .line 32
    .line 33
    new-instance p2, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$mountListener$1;

    .line 34
    .line 35
    invoke-direct {p2, p0}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$mountListener$1;-><init>(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;)V

    .line 36
    .line 37
    .line 38
    iput-object p2, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->mountListener:Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$mountListener$1;

    .line 39
    .line 40
    invoke-virtual {p1, p2}, Lcom/facebook/react/fabric/FabricUIManager;->addUIManagerEventListener(Lcom/facebook/react/bridge/UIManagerListener;)V

    .line 41
    .line 42
    .line 43
    new-instance p1, Lcom/swmansion/reanimated/css/CSSPlatformTransitionReconciler;

    .line 44
    .line 45
    new-instance p2, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$reconciler$1;

    .line 46
    .line 47
    invoke-direct {p2, p0}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$reconciler$1;-><init>(Ljava/lang/Object;)V

    .line 48
    .line 49
    .line 50
    invoke-direct {p1, p2}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionReconciler;-><init>(Lsy0;)V

    .line 51
    .line 52
    .line 53
    iput-object p1, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->reconciler:Lcom/swmansion/reanimated/css/CSSPlatformTransitionReconciler;

    .line 54
    .line 55
    new-instance p1, Ljava/util/LinkedHashMap;

    .line 56
    .line 57
    invoke-direct {p1}, Ljava/util/LinkedHashMap;-><init>()V

    .line 58
    .line 59
    .line 60
    iput-object p1, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->pendingStarts:Ljava/util/LinkedHashMap;

    .line 61
    .line 62
    new-instance p1, Lcom/swmansion/reanimated/css/MainThreadCommandQueue;

    .line 63
    .line 64
    new-instance p2, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$commands$1;

    .line 65
    .line 66
    invoke-direct {p2, p0}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$commands$1;-><init>(Ljava/lang/Object;)V

    .line 67
    .line 68
    .line 69
    invoke-direct {p1, p2}, Lcom/swmansion/reanimated/css/MainThreadCommandQueue;-><init>(Lkotlin/jvm/functions/Function1;)V

    .line 70
    .line 71
    .line 72
    iput-object p1, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->commands:Lcom/swmansion/reanimated/css/MainThreadCommandQueue;

    .line 73
    .line 74
    new-instance p1, Landroid/os/Handler;

    .line 75
    .line 76
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 77
    .line 78
    .line 79
    move-result-object p2

    .line 80
    invoke-direct {p1, p2}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 81
    .line 82
    .line 83
    iput-object p1, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->mainHandler:Landroid/os/Handler;

    .line 84
    .line 85
    new-instance p1, Ljava/util/concurrent/ConcurrentHashMap;

    .line 86
    .line 87
    invoke-direct {p1}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 88
    .line 89
    .line 90
    iput-object p1, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->easings:Ljava/util/concurrent/ConcurrentHashMap;

    .line 91
    .line 92
    return-void
.end method

.method public static synthetic a(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;J)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->scheduleRetry$lambda$0(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;J)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$executeCommand(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->executeCommand(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getAnimators$p(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;)Ljava/util/HashMap;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->animators:Ljava/util/HashMap;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$onPreDraw(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;)Z
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->onPreDraw()Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static final synthetic access$setReactWroteSinceLastDraw$p(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->reactWroteSinceLastDraw:Z

    .line 2
    .line 3
    return-void
.end method

.method public static synthetic b(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->invalidate$lambda$0(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final beginStart(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;)V
    .locals 4

    .line 1
    invoke-direct {p0, p1}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->startIfMounted(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;)Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    iget-object v0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->getAnimationTimestamp:Lsy0;

    .line 8
    .line 9
    invoke-interface {v0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    check-cast v0, Ljava/lang/Number;

    .line 14
    .line 15
    invoke-virtual {v0}, Ljava/lang/Number;->longValue()J

    .line 16
    .line 17
    .line 18
    move-result-wide v0

    .line 19
    long-to-double v0, v0

    .line 20
    invoke-virtual {p1}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->getEndTimestampMs()D

    .line 21
    .line 22
    .line 23
    move-result-wide v2

    .line 24
    cmpl-double v0, v0, v2

    .line 25
    .line 26
    if-gez v0, :cond_0

    .line 27
    .line 28
    iget-object v0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->pendingStarts:Ljava/util/LinkedHashMap;

    .line 29
    .line 30
    invoke-virtual {p1}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->getKey()Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;

    .line 31
    .line 32
    .line 33
    move-result-object v1

    .line 34
    invoke-interface {v0, v1, p1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    invoke-direct {p0}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->scheduleRetry()V

    .line 38
    .line 39
    .line 40
    return-void

    .line 41
    :cond_0
    iget-object p0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->pendingStarts:Ljava/util/LinkedHashMap;

    .line 42
    .line 43
    invoke-virtual {p1}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->getKey()Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;

    .line 44
    .line 45
    .line 46
    move-result-object p1

    .line 47
    invoke-virtual {p0, p1}, Ljava/util/AbstractMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 48
    .line 49
    .line 50
    return-void
.end method

.method private final executeCommand(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command;)V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->invalidated:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    instance-of v0, p1, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;

    .line 7
    .line 8
    if-eqz v0, :cond_1

    .line 9
    .line 10
    check-cast p1, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;

    .line 11
    .line 12
    invoke-direct {p0, p1}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->beginStart(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;)V

    .line 13
    .line 14
    .line 15
    return-void

    .line 16
    :cond_1
    instance-of v0, p1, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Remove;

    .line 17
    .line 18
    if-eqz v0, :cond_2

    .line 19
    .line 20
    check-cast p1, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Remove;

    .line 21
    .line 22
    invoke-virtual {p1}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Remove;->getKey()Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;

    .line 23
    .line 24
    .line 25
    move-result-object p1

    .line 26
    invoke-direct {p0, p1}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->removeNow(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;)V

    .line 27
    .line 28
    .line 29
    return-void

    .line 30
    :cond_2
    invoke-static {p1}, Loy3;->c(Ljava/lang/Object;)V

    .line 31
    .line 32
    .line 33
    const/4 p0, 0x0

    .line 34
    throw p0
.end method

.method private static synthetic getMountListener$annotations()V
    .locals 0

    .line 1
    return-void
.end method

.method private static final invalidate$lambda$0(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->pendingStarts:Ljava/util/LinkedHashMap;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->clear()V

    .line 4
    .line 5
    .line 6
    iget-object v0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->animators:Ljava/util/HashMap;

    .line 7
    .line 8
    invoke-virtual {v0}, Ljava/util/HashMap;->values()Ljava/util/Collection;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    invoke-static {v0}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    iget-object v1, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->animators:Ljava/util/HashMap;

    .line 20
    .line 21
    invoke-virtual {v1}, Ljava/util/HashMap;->clear()V

    .line 22
    .line 23
    .line 24
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    if-eqz v1, :cond_0

    .line 33
    .line 34
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    move-result-object v1

    .line 38
    check-cast v1, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$RunningTransition;

    .line 39
    .line 40
    invoke-virtual {v1}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$RunningTransition;->getAnimator()Landroid/animation/ObjectAnimator;

    .line 41
    .line 42
    .line 43
    move-result-object v1

    .line 44
    invoke-virtual {v1}, Landroid/animation/Animator;->cancel()V

    .line 45
    .line 46
    .line 47
    goto :goto_0

    .line 48
    :cond_0
    iget-object v0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->reconciler:Lcom/swmansion/reanimated/css/CSSPlatformTransitionReconciler;

    .line 49
    .line 50
    invoke-virtual {v0}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionReconciler;->invalidate()V

    .line 51
    .line 52
    .line 53
    iget-object p0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->easings:Ljava/util/concurrent/ConcurrentHashMap;

    .line 54
    .line 55
    invoke-virtual {p0}, Ljava/util/concurrent/ConcurrentHashMap;->clear()V

    .line 56
    .line 57
    .line 58
    return-void
.end method

.method private final onPreDraw()Z
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->commands:Lcom/swmansion/reanimated/css/MainThreadCommandQueue;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/swmansion/reanimated/css/MainThreadCommandQueue;->drain()V

    .line 4
    .line 5
    .line 6
    invoke-direct {p0}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->repairClobberedValues()V

    .line 7
    .line 8
    .line 9
    iget-boolean p0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->invalidated:Z

    .line 10
    .line 11
    xor-int/lit8 p0, p0, 0x1

    .line 12
    .line 13
    return p0
.end method

.method private final removeNow(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->pendingStarts:Ljava/util/LinkedHashMap;

    .line 2
    .line 3
    invoke-virtual {v0, p1}, Ljava/util/AbstractMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->animators:Ljava/util/HashMap;

    .line 7
    .line 8
    invoke-virtual {p0, p1}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    check-cast p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$RunningTransition;

    .line 13
    .line 14
    if-eqz p0, :cond_0

    .line 15
    .line 16
    invoke-virtual {p0}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$RunningTransition;->getAnimator()Landroid/animation/ObjectAnimator;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    if-eqz p0, :cond_0

    .line 21
    .line 22
    invoke-virtual {p0}, Landroid/animation/Animator;->cancel()V

    .line 23
    .line 24
    .line 25
    :cond_0
    return-void
.end method

.method private final repairClobberedValues()V
    .locals 4

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->reactWroteSinceLastDraw:Z

    .line 2
    .line 3
    if-eqz v0, :cond_2

    .line 4
    .line 5
    const/4 v0, 0x0

    .line 6
    iput-boolean v0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->reactWroteSinceLastDraw:Z

    .line 7
    .line 8
    iget-object p0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->animators:Ljava/util/HashMap;

    .line 9
    .line 10
    invoke-virtual {p0}, Ljava/util/HashMap;->values()Ljava/util/Collection;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    :cond_0
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 22
    .line 23
    .line 24
    move-result v0

    .line 25
    if-eqz v0, :cond_2

    .line 26
    .line 27
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    check-cast v0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$RunningTransition;

    .line 32
    .line 33
    invoke-virtual {v0}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$RunningTransition;->getAnimator()Landroid/animation/ObjectAnimator;

    .line 34
    .line 35
    .line 36
    move-result-object v1

    .line 37
    invoke-virtual {v1}, Landroid/animation/ObjectAnimator;->getTarget()Ljava/lang/Object;

    .line 38
    .line 39
    .line 40
    move-result-object v1

    .line 41
    instance-of v2, v1, Landroid/view/View;

    .line 42
    .line 43
    if-eqz v2, :cond_1

    .line 44
    .line 45
    check-cast v1, Landroid/view/View;

    .line 46
    .line 47
    goto :goto_1

    .line 48
    :cond_1
    const/4 v1, 0x0

    .line 49
    :goto_1
    if-eqz v1, :cond_0

    .line 50
    .line 51
    invoke-virtual {v0}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$RunningTransition;->currentValue()F

    .line 52
    .line 53
    .line 54
    move-result v2

    .line 55
    invoke-virtual {v0}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$RunningTransition;->getWriter()Lcom/swmansion/reanimated/css/CSSPropertyWriter;

    .line 56
    .line 57
    .line 58
    move-result-object v3

    .line 59
    invoke-virtual {v3, v1, v2}, Lcom/swmansion/reanimated/css/CSSPropertyWriter;->matches(Landroid/view/View;F)Z

    .line 60
    .line 61
    .line 62
    move-result v3

    .line 63
    if-nez v3, :cond_0

    .line 64
    .line 65
    invoke-virtual {v0}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$RunningTransition;->getWriter()Lcom/swmansion/reanimated/css/CSSPropertyWriter;

    .line 66
    .line 67
    .line 68
    move-result-object v0

    .line 69
    invoke-virtual {v0, v1, v2}, Landroid/util/FloatProperty;->setValue(Ljava/lang/Object;F)V

    .line 70
    .line 71
    .line 72
    goto :goto_0

    .line 73
    :cond_2
    return-void
.end method

.method private final scheduleRetry()V
    .locals 3

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->retryScheduled:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    const/4 v0, 0x1

    .line 7
    iput-boolean v0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->retryScheduled:Z

    .line 8
    .line 9
    invoke-static {}, Landroid/view/Choreographer;->getInstance()Landroid/view/Choreographer;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    new-instance v1, Loj;

    .line 14
    .line 15
    const/4 v2, 0x1

    .line 16
    invoke-direct {v1, p0, v2}, Loj;-><init>(Ljava/lang/Object;B)V

    .line 17
    .line 18
    .line 19
    invoke-virtual {v0, v1}, Landroid/view/Choreographer;->postFrameCallback(Landroid/view/Choreographer$FrameCallback;)V

    .line 20
    .line 21
    .line 22
    return-void
.end method

.method private static final scheduleRetry$lambda$0(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;J)V
    .locals 6

    .line 1
    const/4 p1, 0x0

    .line 2
    iput-boolean p1, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->retryScheduled:Z

    .line 3
    .line 4
    iget-boolean p1, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->invalidated:Z

    .line 5
    .line 6
    if-eqz p1, :cond_0

    .line 7
    .line 8
    iget-object p0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->pendingStarts:Ljava/util/LinkedHashMap;

    .line 9
    .line 10
    invoke-virtual {p0}, Ljava/util/LinkedHashMap;->clear()V

    .line 11
    .line 12
    .line 13
    return-void

    .line 14
    :cond_0
    iget-object p1, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->getAnimationTimestamp:Lsy0;

    .line 15
    .line 16
    invoke-interface {p1}, Lsy0;->invoke()Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object p1

    .line 20
    check-cast p1, Ljava/lang/Number;

    .line 21
    .line 22
    invoke-virtual {p1}, Ljava/lang/Number;->longValue()J

    .line 23
    .line 24
    .line 25
    move-result-wide p1

    .line 26
    iget-object v0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->pendingStarts:Ljava/util/LinkedHashMap;

    .line 27
    .line 28
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->entrySet()Ljava/util/Set;

    .line 29
    .line 30
    .line 31
    move-result-object v0

    .line 32
    invoke-interface {v0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 33
    .line 34
    .line 35
    move-result-object v0

    .line 36
    :cond_1
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 37
    .line 38
    .line 39
    move-result v1

    .line 40
    if-eqz v1, :cond_3

    .line 41
    .line 42
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 43
    .line 44
    .line 45
    move-result-object v1

    .line 46
    check-cast v1, Ljava/util/Map$Entry;

    .line 47
    .line 48
    invoke-interface {v1}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 49
    .line 50
    .line 51
    move-result-object v1

    .line 52
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 53
    .line 54
    .line 55
    check-cast v1, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;

    .line 56
    .line 57
    invoke-direct {p0, v1}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->startIfMounted(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;)Z

    .line 58
    .line 59
    .line 60
    move-result v2

    .line 61
    if-nez v2, :cond_2

    .line 62
    .line 63
    long-to-double v2, p1

    .line 64
    invoke-virtual {v1}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->getEndTimestampMs()D

    .line 65
    .line 66
    .line 67
    move-result-wide v4

    .line 68
    cmpl-double v1, v2, v4

    .line 69
    .line 70
    if-ltz v1, :cond_1

    .line 71
    .line 72
    :cond_2
    invoke-interface {v0}, Ljava/util/Iterator;->remove()V

    .line 73
    .line 74
    .line 75
    goto :goto_0

    .line 76
    :cond_3
    iget-object p1, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->pendingStarts:Ljava/util/LinkedHashMap;

    .line 77
    .line 78
    invoke-interface {p1}, Ljava/util/Map;->isEmpty()Z

    .line 79
    .line 80
    .line 81
    move-result p1

    .line 82
    if-nez p1, :cond_4

    .line 83
    .line 84
    invoke-direct {p0}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->scheduleRetry()V

    .line 85
    .line 86
    .line 87
    :cond_4
    return-void
.end method

.method private final start(Landroid/view/View;Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;)V
    .locals 22

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    invoke-virtual/range {p2 .. p2}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->getKey()Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;

    .line 6
    .line 7
    .line 8
    move-result-object v2

    .line 9
    invoke-virtual/range {p2 .. p2}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->getWriter()Lcom/swmansion/reanimated/css/CSSPropertyWriter;

    .line 10
    .line 11
    .line 12
    move-result-object v3

    .line 13
    invoke-virtual/range {p2 .. p2}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->getDurationMs()D

    .line 14
    .line 15
    .line 16
    move-result-wide v4

    .line 17
    invoke-virtual/range {p2 .. p2}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->getInterpolator()Landroid/animation/TimeInterpolator;

    .line 18
    .line 19
    .line 20
    move-result-object v6

    .line 21
    iget-object v7, v0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->animators:Ljava/util/HashMap;

    .line 22
    .line 23
    invoke-virtual {v7, v2}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    move-result-object v7

    .line 27
    check-cast v7, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$RunningTransition;

    .line 28
    .line 29
    if-eqz v7, :cond_0

    .line 30
    .line 31
    invoke-virtual {v3, v1}, Lcom/swmansion/reanimated/css/CSSPropertyWriter;->resumeFrom(Landroid/view/View;)F

    .line 32
    .line 33
    .line 34
    move-result v8

    .line 35
    goto :goto_0

    .line 36
    :cond_0
    invoke-virtual/range {p2 .. p2}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->getFromValue()D

    .line 37
    .line 38
    .line 39
    move-result-wide v8

    .line 40
    double-to-float v8, v8

    .line 41
    :goto_0
    if-eqz v7, :cond_1

    .line 42
    .line 43
    invoke-virtual {v7}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$RunningTransition;->getAnimator()Landroid/animation/ObjectAnimator;

    .line 44
    .line 45
    .line 46
    move-result-object v7

    .line 47
    if-eqz v7, :cond_1

    .line 48
    .line 49
    invoke-virtual {v7}, Landroid/animation/Animator;->cancel()V

    .line 50
    .line 51
    .line 52
    :cond_1
    iget-object v7, v0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->getAnimationTimestamp:Lsy0;

    .line 53
    .line 54
    invoke-interface {v7}, Lsy0;->invoke()Ljava/lang/Object;

    .line 55
    .line 56
    .line 57
    move-result-object v7

    .line 58
    check-cast v7, Ljava/lang/Number;

    .line 59
    .line 60
    invoke-virtual {v7}, Ljava/lang/Number;->longValue()J

    .line 61
    .line 62
    .line 63
    move-result-wide v9

    .line 64
    long-to-double v9, v9

    .line 65
    invoke-virtual/range {p2 .. p2}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->getStartTimestampMs()D

    .line 66
    .line 67
    .line 68
    move-result-wide v11

    .line 69
    sub-double/2addr v9, v11

    .line 70
    cmpg-double v7, v9, v4

    .line 71
    .line 72
    if-gez v7, :cond_2

    .line 73
    .line 74
    invoke-virtual {v3, v1, v8}, Landroid/util/FloatProperty;->setValue(Ljava/lang/Object;F)V

    .line 75
    .line 76
    .line 77
    :cond_2
    invoke-virtual/range {p2 .. p2}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->getToValue()D

    .line 78
    .line 79
    .line 80
    move-result-wide v11

    .line 81
    double-to-float v7, v11

    .line 82
    const/4 v11, 0x2

    .line 83
    new-array v11, v11, [F

    .line 84
    .line 85
    const/4 v12, 0x0

    .line 86
    aput v8, v11, v12

    .line 87
    .line 88
    const/4 v12, 0x1

    .line 89
    aput v7, v11, v12

    .line 90
    .line 91
    invoke-static {v1, v3, v11}, Landroid/animation/ObjectAnimator;->ofFloat(Ljava/lang/Object;Landroid/util/Property;[F)Landroid/animation/ObjectAnimator;

    .line 92
    .line 93
    .line 94
    move-result-object v7

    .line 95
    new-instance v11, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$start$1;

    .line 96
    .line 97
    move-object/from16 v12, p2

    .line 98
    .line 99
    invoke-direct {v11, v0, v2, v12, v7}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$start$1;-><init>(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;Landroid/animation/ObjectAnimator;)V

    .line 100
    .line 101
    .line 102
    invoke-virtual {v7, v11}, Landroid/animation/Animator;->addListener(Landroid/animation/Animator$AnimatorListener;)V

    .line 103
    .line 104
    .line 105
    const-wide/16 v13, 0x0

    .line 106
    .line 107
    cmpg-double v11, v9, v13

    .line 108
    .line 109
    move-wide v15, v13

    .line 110
    if-gez v11, :cond_3

    .line 111
    .line 112
    neg-double v13, v9

    .line 113
    :cond_3
    add-double v17, v13, v4

    .line 114
    .line 115
    move-wide/from16 v19, v4

    .line 116
    .line 117
    iget-wide v4, v0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->slowAnimationsDragFactor:D

    .line 118
    .line 119
    mul-double v4, v4, v17

    .line 120
    .line 121
    invoke-virtual {v12}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->getScale()F

    .line 122
    .line 123
    .line 124
    move-result v11

    .line 125
    float-to-double v11, v11

    .line 126
    div-double/2addr v4, v11

    .line 127
    double-to-long v4, v4

    .line 128
    const-wide/16 v11, 0x1

    .line 129
    .line 130
    cmp-long v21, v4, v11

    .line 131
    .line 132
    if-gez v21, :cond_4

    .line 133
    .line 134
    move-wide v4, v11

    .line 135
    :cond_4
    invoke-virtual {v7, v4, v5}, Landroid/animation/ObjectAnimator;->setDuration(J)Landroid/animation/ObjectAnimator;

    .line 136
    .line 137
    .line 138
    cmpl-double v4, v13, v15

    .line 139
    .line 140
    if-lez v4, :cond_5

    .line 141
    .line 142
    new-instance v4, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$HoldThenEase;

    .line 143
    .line 144
    div-double v13, v13, v17

    .line 145
    .line 146
    double-to-float v5, v13

    .line 147
    invoke-direct {v4, v5, v6}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$HoldThenEase;-><init>(FLandroid/animation/TimeInterpolator;)V

    .line 148
    .line 149
    .line 150
    move-object v6, v4

    .line 151
    :cond_5
    invoke-virtual {v7, v6}, Landroid/animation/Animator;->setInterpolator(Landroid/animation/TimeInterpolator;)V

    .line 152
    .line 153
    .line 154
    cmpl-double v4, v9, v15

    .line 155
    .line 156
    if-lez v4, :cond_6

    .line 157
    .line 158
    cmpl-double v4, v19, v15

    .line 159
    .line 160
    if-lez v4, :cond_6

    .line 161
    .line 162
    div-double v9, v9, v19

    .line 163
    .line 164
    double-to-float v4, v9

    .line 165
    const/4 v5, 0x0

    .line 166
    const/high16 v6, 0x3f800000    # 1.0f

    .line 167
    .line 168
    invoke-static {v4, v5, v6}, Lhw3;->b(FFF)F

    .line 169
    .line 170
    .line 171
    move-result v4

    .line 172
    invoke-virtual {v7, v4}, Landroid/animation/ValueAnimator;->setCurrentFraction(F)V

    .line 173
    .line 174
    .line 175
    :cond_6
    invoke-virtual {v7}, Landroid/animation/ObjectAnimator;->start()V

    .line 176
    .line 177
    .line 178
    iget-object v4, v0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->animators:Ljava/util/HashMap;

    .line 179
    .line 180
    new-instance v5, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$RunningTransition;

    .line 181
    .line 182
    invoke-direct {v5, v7, v3, v8}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$RunningTransition;-><init>(Landroid/animation/ObjectAnimator;Lcom/swmansion/reanimated/css/CSSPropertyWriter;F)V

    .line 183
    .line 184
    .line 185
    invoke-interface {v4, v2, v5}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 186
    .line 187
    .line 188
    iget-object v0, v0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->reconciler:Lcom/swmansion/reanimated/css/CSSPlatformTransitionReconciler;

    .line 189
    .line 190
    invoke-virtual {v0, v1}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionReconciler;->track(Landroid/view/View;)V

    .line 191
    .line 192
    .line 193
    return-void
.end method

.method private final startIfMounted(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;)Z
    .locals 1

    .line 1
    invoke-virtual {p1}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->getKey()Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;->getViewTag()I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    invoke-direct {p0, v0}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->viewForTag(I)Landroid/view/View;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    if-nez v0, :cond_0

    .line 14
    .line 15
    const/4 p0, 0x0

    .line 16
    return p0

    .line 17
    :cond_0
    invoke-direct {p0, v0, p1}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->start(Landroid/view/View;Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;)V

    .line 18
    .line 19
    .line 20
    const/4 p0, 0x1

    .line 21
    return p0
.end method

.method private final viewForTag(I)Landroid/view/View;
    .locals 0

    .line 1
    :try_start_0
    iget-object p0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->fabricUIManager:Lcom/facebook/react/fabric/FabricUIManager;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/facebook/react/fabric/FabricUIManager;->resolveView(I)Landroid/view/View;

    .line 4
    .line 5
    .line 6
    move-result-object p0
    :try_end_0
    .catch Lcom/facebook/react/uimanager/IllegalViewOperationException; {:try_start_0 .. :try_end_0} :catch_0

    .line 7
    return-object p0

    .line 8
    :catch_0
    const/4 p0, 0x0

    .line 9
    return-object p0
.end method


# virtual methods
.method public final animateTransition(IIDDDDIZ)Z
    .locals 17

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-boolean v1, v0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->invalidated:Z

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    if-eqz v1, :cond_0

    .line 7
    .line 8
    return v2

    .line 9
    :cond_0
    invoke-static/range {p2 .. p6}, Lcom/swmansion/reanimated/css/CSSPropertyWriterKt;->cssPropertyWriterFor(IDD)Lcom/swmansion/reanimated/css/CSSPropertyWriter;

    .line 10
    .line 11
    .line 12
    move-result-object v5

    .line 13
    if-nez v5, :cond_1

    .line 14
    .line 15
    return v2

    .line 16
    :cond_1
    iget-object v1, v0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->easings:Ljava/util/concurrent/ConcurrentHashMap;

    .line 17
    .line 18
    invoke-static/range {p11 .. p11}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 19
    .line 20
    .line 21
    move-result-object v3

    .line 22
    invoke-virtual {v1, v3}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v1

    .line 26
    move-object v14, v1

    .line 27
    check-cast v14, Landroid/animation/TimeInterpolator;

    .line 28
    .line 29
    if-nez v14, :cond_2

    .line 30
    .line 31
    return v2

    .line 32
    :cond_2
    iget-object v1, v0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->reactContext:Ljava/lang/ref/WeakReference;

    .line 33
    .line 34
    invoke-virtual {v1}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    move-result-object v1

    .line 38
    check-cast v1, Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 39
    .line 40
    if-nez v1, :cond_3

    .line 41
    .line 42
    return v2

    .line 43
    :cond_3
    sget-object v3, Lcom/swmansion/reanimated/css/DurationScale;->INSTANCE:Lcom/swmansion/reanimated/css/DurationScale;

    .line 44
    .line 45
    invoke-virtual {v3, v1}, Lcom/swmansion/reanimated/css/DurationScale;->effectiveScale(Landroid/content/Context;)F

    .line 46
    .line 47
    .line 48
    move-result v15

    .line 49
    const/4 v1, 0x0

    .line 50
    cmpg-float v1, v15, v1

    .line 51
    .line 52
    if-gtz v1, :cond_4

    .line 53
    .line 54
    return v2

    .line 55
    :cond_4
    move-wide/from16 v1, p3

    .line 56
    .line 57
    move-wide/from16 v3, p5

    .line 58
    .line 59
    invoke-virtual {v5, v1, v2, v3, v4}, Lcom/swmansion/reanimated/css/CSSPropertyWriter;->animatorEndpoints(DD)Li12;

    .line 60
    .line 61
    .line 62
    move-result-object v1

    .line 63
    iget-object v2, v1, Li12;->W:Ljava/lang/Object;

    .line 64
    .line 65
    check-cast v2, Ljava/lang/Number;

    .line 66
    .line 67
    invoke-virtual {v2}, Ljava/lang/Number;->doubleValue()D

    .line 68
    .line 69
    .line 70
    move-result-wide v6

    .line 71
    iget-object v1, v1, Li12;->X:Ljava/lang/Object;

    .line 72
    .line 73
    check-cast v1, Ljava/lang/Number;

    .line 74
    .line 75
    invoke-virtual {v1}, Ljava/lang/Number;->doubleValue()D

    .line 76
    .line 77
    .line 78
    move-result-wide v8

    .line 79
    iget-object v0, v0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->commands:Lcom/swmansion/reanimated/css/MainThreadCommandQueue;

    .line 80
    .line 81
    new-instance v3, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;

    .line 82
    .line 83
    new-instance v4, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;

    .line 84
    .line 85
    move/from16 v1, p1

    .line 86
    .line 87
    move/from16 v2, p2

    .line 88
    .line 89
    invoke-direct {v4, v1, v2}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;-><init>(II)V

    .line 90
    .line 91
    .line 92
    move-wide/from16 v10, p7

    .line 93
    .line 94
    move-wide/from16 v12, p9

    .line 95
    .line 96
    move/from16 v16, p12

    .line 97
    .line 98
    invoke-direct/range {v3 .. v16}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;-><init>(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;Lcom/swmansion/reanimated/css/CSSPropertyWriter;DDDDLandroid/animation/TimeInterpolator;FZ)V

    .line 99
    .line 100
    .line 101
    invoke-virtual {v0, v3}, Lcom/swmansion/reanimated/css/MainThreadCommandQueue;->enqueue(Ljava/lang/Object;)V

    .line 102
    .line 103
    .line 104
    const/4 v0, 0x1

    .line 105
    return v0
.end method

.method public final defineEasing(II[F[F)V
    .locals 1

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object p0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->easings:Ljava/util/concurrent/ConcurrentHashMap;

    .line 8
    .line 9
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    sget-object v0, Lcom/swmansion/reanimated/css/CSSEasing;->INSTANCE:Lcom/swmansion/reanimated/css/CSSEasing;

    .line 14
    .line 15
    invoke-virtual {v0, p2, p3, p4}, Lcom/swmansion/reanimated/css/CSSEasing;->interpolator(I[F[F)Landroid/animation/TimeInterpolator;

    .line 16
    .line 17
    .line 18
    move-result-object p2

    .line 19
    invoke-interface {p0, p1, p2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    return-void
.end method

.method public final enableSlowAnimations(ZI)V
    .locals 0

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    int-to-double p1, p2

    .line 4
    goto :goto_0

    .line 5
    :cond_0
    const-wide/high16 p1, 0x3ff0000000000000L    # 1.0

    .line 6
    .line 7
    :goto_0
    iput-wide p1, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->slowAnimationsDragFactor:D

    .line 8
    .line 9
    return-void
.end method

.method public final invalidate()V
    .locals 3

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-boolean v0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->invalidated:Z

    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->fabricUIManager:Lcom/facebook/react/fabric/FabricUIManager;

    .line 5
    .line 6
    iget-object v1, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->mountListener:Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$mountListener$1;

    .line 7
    .line 8
    invoke-virtual {v0, v1}, Lcom/facebook/react/fabric/FabricUIManager;->removeUIManagerEventListener(Lcom/facebook/react/bridge/UIManagerListener;)V

    .line 9
    .line 10
    .line 11
    iget-object v0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->mainHandler:Landroid/os/Handler;

    .line 12
    .line 13
    new-instance v1, Lm6;

    .line 14
    .line 15
    const/4 v2, 0x4

    .line 16
    invoke-direct {v1, p0, v2}, Lm6;-><init>(Ljava/lang/Object;B)V

    .line 17
    .line 18
    .line 19
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 20
    .line 21
    .line 22
    return-void
.end method

.method public final onPropsWrittenSynchronously()V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-boolean v0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->reactWroteSinceLastDraw:Z

    .line 3
    .line 4
    return-void
.end method

.method public final removeTransition(II)V
    .locals 2

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->invalidated:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    iget-object p0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->commands:Lcom/swmansion/reanimated/css/MainThreadCommandQueue;

    .line 7
    .line 8
    new-instance v0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Remove;

    .line 9
    .line 10
    new-instance v1, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;

    .line 11
    .line 12
    invoke-direct {v1, p1, p2}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;-><init>(II)V

    .line 13
    .line 14
    .line 15
    invoke-direct {v0, v1}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Remove;-><init>(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {p0, v0}, Lcom/swmansion/reanimated/css/MainThreadCommandQueue;->enqueue(Ljava/lang/Object;)V

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method public final undefineEasing(I)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->easings:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    invoke-virtual {p0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    return-void
.end method
