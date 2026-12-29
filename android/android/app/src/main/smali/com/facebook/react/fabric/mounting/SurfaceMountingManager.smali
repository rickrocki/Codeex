.class public final Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;,
        Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$PendingViewEvent;,
        Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;
    }
.end annotation


# static fields
.field private static final Companion:Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;

.field private static final PROP_OPACITY:Ljava/lang/String; = "opacity"

.field private static final PROP_TRANSFORM:Ljava/lang/String; = "transform"

.field private static final SHOW_CHANGED_VIEW_HIERARCHIES:Z

.field private static final TAG:Ljava/lang/String;


# instance fields
.field private context:Lcom/facebook/react/uimanager/ThemedReactContext;

.field private final erroneouslyReaddedReactTags:Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Set<",
            "Ljava/lang/Integer;",
            ">;"
        }
    .end annotation
.end field

.field private volatile isRootViewAttached:Z

.field private volatile isStopped:Z

.field private jsResponderHandler:Lcom/facebook/react/touch/JSResponderHandler;

.field private mountItemExecutor:Lcom/facebook/react/fabric/mounting/MountingManager$MountItemExecutor;

.field private final onViewAttachMountItems:Ljava/util/Queue;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Queue<",
            "Lcom/facebook/react/fabric/mounting/mountitems/MountItem;",
            ">;"
        }
    .end annotation
.end field

.field private final registryLock:Ljava/util/concurrent/locks/ReentrantReadWriteLock;

.field private rootViewManager:Lcom/facebook/react/uimanager/ViewManager;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lcom/facebook/react/uimanager/ViewManager<",
            "Landroid/view/View;",
            "*>;"
        }
    .end annotation
.end field

.field private final surfaceId:I

.field private tagSetForStoppedSurface:Lvn2;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lvn2;"
        }
    .end annotation
.end field

.field private final tagToSynchronousMountProps:Lvn2;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lvn2;"
        }
    .end annotation
.end field

.field private final tagToViewState:Lau1;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lau1;"
        }
    .end annotation
.end field

.field private final viewManagerRegistry:Lcom/facebook/react/uimanager/ViewManagerRegistry;

.field private final viewsToDeleteAfterTouchFinishes:Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Set<",
            "Ljava/lang/Integer;",
            ">;"
        }
    .end annotation
.end field

.field private final viewsWithActiveTouches:Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Set<",
            "Ljava/lang/Integer;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->Companion:Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;

    .line 8
    .line 9
    const-string v0, "SurfaceMountingManager"

    .line 10
    .line 11
    sput-object v0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->TAG:Ljava/lang/String;

    .line 12
    .line 13
    sget-object v0, Lcom/facebook/react/common/build/ReactBuildConfig;->INSTANCE:Lcom/facebook/react/common/build/ReactBuildConfig;

    .line 14
    .line 15
    const/4 v0, 0x0

    .line 16
    sput-boolean v0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->SHOW_CHANGED_VIEW_HIERARCHIES:Z

    .line 17
    .line 18
    return-void
.end method

.method public constructor <init>(ILcom/facebook/react/touch/JSResponderHandler;Lcom/facebook/react/uimanager/ViewManagerRegistry;Lcom/facebook/react/uimanager/RootViewManager;Lcom/facebook/react/fabric/mounting/MountingManager$MountItemExecutor;Lcom/facebook/react/uimanager/ThemedReactContext;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 17
    .line 18
    .line 19
    iput p1, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->surfaceId:I

    .line 20
    .line 21
    iput-object p6, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->context:Lcom/facebook/react/uimanager/ThemedReactContext;

    .line 22
    .line 23
    new-instance p1, Lau1;

    .line 24
    .line 25
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 26
    .line 27
    .line 28
    sget-object p6, Lli3;->a:[J

    .line 29
    .line 30
    iput-object p6, p1, Lau1;->a:[J

    .line 31
    .line 32
    sget-object p6, Lqf1;->a:[I

    .line 33
    .line 34
    iput-object p6, p1, Lau1;->b:[I

    .line 35
    .line 36
    sget-object p6, Lag1;->b:[Ljava/lang/Object;

    .line 37
    .line 38
    iput-object p6, p1, Lau1;->c:[Ljava/lang/Object;

    .line 39
    .line 40
    const/4 p6, 0x6

    .line 41
    invoke-virtual {p1, p6}, Lau1;->d(I)V

    .line 42
    .line 43
    .line 44
    iput-object p1, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->tagToViewState:Lau1;

    .line 45
    .line 46
    new-instance p1, Ljava/util/concurrent/locks/ReentrantReadWriteLock;

    .line 47
    .line 48
    invoke-direct {p1}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;-><init>()V

    .line 49
    .line 50
    .line 51
    iput-object p1, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->registryLock:Ljava/util/concurrent/locks/ReentrantReadWriteLock;

    .line 52
    .line 53
    new-instance p1, Ljava/util/ArrayDeque;

    .line 54
    .line 55
    invoke-direct {p1}, Ljava/util/ArrayDeque;-><init>()V

    .line 56
    .line 57
    .line 58
    iput-object p1, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->onViewAttachMountItems:Ljava/util/Queue;

    .line 59
    .line 60
    iput-object p2, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->jsResponderHandler:Lcom/facebook/react/touch/JSResponderHandler;

    .line 61
    .line 62
    iput-object p3, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->viewManagerRegistry:Lcom/facebook/react/uimanager/ViewManagerRegistry;

    .line 63
    .line 64
    iput-object p4, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->rootViewManager:Lcom/facebook/react/uimanager/ViewManager;

    .line 65
    .line 66
    iput-object p5, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->mountItemExecutor:Lcom/facebook/react/fabric/mounting/MountingManager$MountItemExecutor;

    .line 67
    .line 68
    new-instance p1, Ljava/util/HashSet;

    .line 69
    .line 70
    invoke-direct {p1}, Ljava/util/HashSet;-><init>()V

    .line 71
    .line 72
    .line 73
    iput-object p1, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->erroneouslyReaddedReactTags:Ljava/util/Set;

    .line 74
    .line 75
    new-instance p1, Ljava/util/HashSet;

    .line 76
    .line 77
    invoke-direct {p1}, Ljava/util/HashSet;-><init>()V

    .line 78
    .line 79
    .line 80
    iput-object p1, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->viewsWithActiveTouches:Ljava/util/Set;

    .line 81
    .line 82
    new-instance p1, Ljava/util/HashSet;

    .line 83
    .line 84
    invoke-direct {p1}, Ljava/util/HashSet;-><init>()V

    .line 85
    .line 86
    .line 87
    iput-object p1, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->viewsToDeleteAfterTouchFinishes:Ljava/util/Set;

    .line 88
    .line 89
    new-instance p1, Lvn2;

    .line 90
    .line 91
    const/4 p2, 0x0

    .line 92
    invoke-direct {p1, p2}, Lvn2;-><init>(I)V

    .line 93
    .line 94
    .line 95
    iput-object p1, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->tagToSynchronousMountProps:Lvn2;

    .line 96
    .line 97
    return-void
.end method

.method public static synthetic a(IIILandroid/view/View;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->addViewAt$lambda$2(IIILandroid/view/View;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$executeMountItemsOnViewAttach(Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->executeMountItemsOnViewAttach()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getTAG$cp()Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->TAG:Ljava/lang/String;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$setRootViewAttached$p(Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->isRootViewAttached:Z

    .line 2
    .line 3
    return-void
.end method

.method private static final addViewAt$lambda$2(IIILandroid/view/View;)V
    .locals 4

    .line 1
    sget-object v0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->TAG:Ljava/lang/String;

    .line 2
    .line 3
    const-string v1, "] -> ["

    .line 4
    .line 5
    const-string v2, "] idx: "

    .line 6
    .line 7
    const-string v3, "addViewAt: ["

    .line 8
    .line 9
    invoke-static {v3, v1, p0, p1, v2}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-virtual {p0, p2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 14
    .line 15
    .line 16
    const-string p1, " AFTER"

    .line 17
    .line 18
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    invoke-static {v0, p0}, Lgq0;->g(Ljava/lang/String;Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    sget-object p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->Companion:Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;

    .line 29
    .line 30
    check-cast p3, Landroid/view/ViewGroup;

    .line 31
    .line 32
    const/4 p1, 0x0

    .line 33
    invoke-static {p0, p3, p1}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;->access$logViewHierarchy(Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;Landroid/view/ViewGroup;Z)V

    .line 34
    .line 35
    .line 36
    return-void
.end method

.method public static synthetic b(Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->stopSurface$lambda$1(Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic c(IILnc2;Landroid/view/View;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->removeViewAt$lambda$1(IILnc2;Landroid/view/View;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final createViewUnsafe(Ljava/lang/String;ILcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/uimanager/StateWrapper;Lcom/facebook/react/fabric/events/EventEmitterWrapper;Z)V
    .locals 7

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    const-string v1, "SurfaceMountingManager::createViewUnsafe("

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 9
    .line 10
    .line 11
    const-string v1, ")"

    .line 12
    .line 13
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 14
    .line 15
    .line 16
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    invoke-static {v0}, Lyy3;->g(Ljava/lang/String;)Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    invoke-static {v0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    move-object v0, p3

    .line 28
    :try_start_0
    new-instance p3, Lcom/facebook/react/uimanager/ReactStylesDiffMap;

    .line 29
    .line 30
    invoke-direct {p3, v0}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;-><init>(Lcom/facebook/react/bridge/ReadableMap;)V

    .line 31
    .line 32
    .line 33
    new-instance v0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;

    .line 34
    .line 35
    const/16 v5, 0xe

    .line 36
    .line 37
    const/4 v6, 0x0

    .line 38
    const/4 v2, 0x0

    .line 39
    const/4 v3, 0x0

    .line 40
    const/4 v4, 0x0

    .line 41
    move v1, p2

    .line 42
    invoke-direct/range {v0 .. v6}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;-><init>(ILandroid/view/View;Lcom/facebook/react/uimanager/ViewManager;ZILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 43
    .line 44
    .line 45
    invoke-virtual {v0, p3}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->setCurrentProps(Lcom/facebook/react/uimanager/ReactStylesDiffMap;)V

    .line 46
    .line 47
    .line 48
    invoke-virtual {v0, p4}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->setStateWrapper(Lcom/facebook/react/uimanager/StateWrapper;)V

    .line 49
    .line 50
    .line 51
    invoke-virtual {v0, p5}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->setEventEmitter(Lcom/facebook/react/fabric/events/EventEmitterWrapper;)V

    .line 52
    .line 53
    .line 54
    iget-object p2, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->registryLock:Ljava/util/concurrent/locks/ReentrantReadWriteLock;

    .line 55
    .line 56
    invoke-virtual {p2}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->readLock()Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;

    .line 57
    .line 58
    .line 59
    move-result-object p5

    .line 60
    invoke-virtual {p2}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->getWriteHoldCount()I

    .line 61
    .line 62
    .line 63
    move-result v2

    .line 64
    const/4 v3, 0x0

    .line 65
    if-nez v2, :cond_0

    .line 66
    .line 67
    invoke-virtual {p2}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->getReadHoldCount()I

    .line 68
    .line 69
    .line 70
    move-result v2

    .line 71
    goto :goto_0

    .line 72
    :cond_0
    move v2, v3

    .line 73
    :goto_0
    move v4, v3

    .line 74
    :goto_1
    if-ge v4, v2, :cond_1

    .line 75
    .line 76
    invoke-virtual {p5}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 77
    .line 78
    .line 79
    add-int/lit8 v4, v4, 0x1

    .line 80
    .line 81
    goto :goto_1

    .line 82
    :cond_1
    invoke-virtual {p2}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->writeLock()Ljava/util/concurrent/locks/ReentrantReadWriteLock$WriteLock;

    .line 83
    .line 84
    .line 85
    move-result-object p2

    .line 86
    invoke-virtual {p2}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$WriteLock;->lock()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 87
    .line 88
    .line 89
    :try_start_1
    iget-object v4, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->tagToViewState:Lau1;

    .line 90
    .line 91
    invoke-virtual {v4, v1, v0}, Lau1;->f(ILjava/lang/Object;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 92
    .line 93
    .line 94
    :goto_2
    if-ge v3, v2, :cond_2

    .line 95
    .line 96
    :try_start_2
    invoke-virtual {p5}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->lock()V

    .line 97
    .line 98
    .line 99
    add-int/lit8 v3, v3, 0x1

    .line 100
    .line 101
    goto :goto_2

    .line 102
    :cond_2
    invoke-virtual {p2}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$WriteLock;->unlock()V

    .line 103
    .line 104
    .line 105
    if-eqz p6, :cond_5

    .line 106
    .line 107
    iget-object p2, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->viewManagerRegistry:Lcom/facebook/react/uimanager/ViewManagerRegistry;

    .line 108
    .line 109
    if-eqz p2, :cond_3

    .line 110
    .line 111
    invoke-virtual {p2, p1}, Lcom/facebook/react/uimanager/ViewManagerRegistry;->get(Ljava/lang/String;)Lcom/facebook/react/uimanager/ViewManager;

    .line 112
    .line 113
    .line 114
    move-result-object p1

    .line 115
    goto :goto_3

    .line 116
    :cond_3
    const/4 p1, 0x0

    .line 117
    :goto_3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 118
    .line 119
    .line 120
    iget-object p2, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->context:Lcom/facebook/react/uimanager/ThemedReactContext;

    .line 121
    .line 122
    if-eqz p2, :cond_4

    .line 123
    .line 124
    iget-object p5, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->jsResponderHandler:Lcom/facebook/react/touch/JSResponderHandler;

    .line 125
    .line 126
    move-object p0, p1

    .line 127
    move p1, v1

    .line 128
    invoke-virtual/range {p0 .. p5}, Lcom/facebook/react/uimanager/ViewManager;->createView(ILcom/facebook/react/uimanager/ThemedReactContext;Lcom/facebook/react/uimanager/ReactStylesDiffMap;Lcom/facebook/react/uimanager/StateWrapper;Lcom/facebook/react/touch/JSResponderHandler;)Landroid/view/View;

    .line 129
    .line 130
    .line 131
    move-result-object p1

    .line 132
    invoke-virtual {v0, p1}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->setView(Landroid/view/View;)V

    .line 133
    .line 134
    .line 135
    invoke-virtual {v0, p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->setViewManager(Lcom/facebook/react/uimanager/ViewManager;)V

    .line 136
    .line 137
    .line 138
    goto :goto_4

    .line 139
    :cond_4
    const-string p0, "Required value was null."

    .line 140
    .line 141
    new-instance p1, Ljava/lang/IllegalStateException;

    .line 142
    .line 143
    invoke-direct {p1, p0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 144
    .line 145
    .line 146
    throw p1
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 147
    :cond_5
    :goto_4
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 148
    .line 149
    .line 150
    return-void

    .line 151
    :catchall_0
    move-exception v0

    .line 152
    move-object p0, v0

    .line 153
    :goto_5
    if-ge v3, v2, :cond_6

    .line 154
    .line 155
    :try_start_3
    invoke-virtual {p5}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->lock()V

    .line 156
    .line 157
    .line 158
    add-int/lit8 v3, v3, 0x1

    .line 159
    .line 160
    goto :goto_5

    .line 161
    :cond_6
    invoke-virtual {p2}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$WriteLock;->unlock()V

    .line 162
    .line 163
    .line 164
    throw p0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 165
    :catchall_1
    move-exception v0

    .line 166
    move-object p0, v0

    .line 167
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 168
    .line 169
    .line 170
    throw p0
.end method

.method private final executeMountItemsOnViewAttach()V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->mountItemExecutor:Lcom/facebook/react/fabric/mounting/MountingManager$MountItemExecutor;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-object p0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->onViewAttachMountItems:Ljava/util/Queue;

    .line 6
    .line 7
    invoke-interface {v0, p0}, Lcom/facebook/react/fabric/mounting/MountingManager$MountItemExecutor;->executeItems(Ljava/util/Queue;)V

    .line 8
    .line 9
    .line 10
    return-void

    .line 11
    :cond_0
    const-string p0, "Required value was null."

    .line 12
    .line 13
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method private final getNullableViewState(I)Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->registryLock:Ljava/util/concurrent/locks/ReentrantReadWriteLock;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->readLock()Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->lock()V

    .line 8
    .line 9
    .line 10
    :try_start_0
    iget-object p0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->tagToViewState:Lau1;

    .line 11
    .line 12
    invoke-virtual {p0, p1}, Lau1;->c(I)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 17
    .line 18
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 19
    .line 20
    .line 21
    return-object p0

    .line 22
    :catchall_0
    move-exception p0

    .line 23
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 24
    .line 25
    .line 26
    throw p0
.end method

.method private static synthetic getRootViewManager$annotations()V
    .locals 0

    .line 1
    return-void
.end method

.method private final onViewStateDeleted(Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getStateWrapper()Lcom/facebook/react/uimanager/StateWrapper;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    invoke-interface {p0}, Lcom/facebook/react/uimanager/StateWrapper;->destroyState()V

    .line 8
    .line 9
    .line 10
    :cond_0
    const/4 p0, 0x0

    .line 11
    invoke-virtual {p1, p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->setStateWrapper(Lcom/facebook/react/uimanager/StateWrapper;)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {p1}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getEventEmitter()Lcom/facebook/react/fabric/events/EventEmitterWrapper;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    if-eqz v0, :cond_1

    .line 19
    .line 20
    invoke-virtual {v0}, Lcom/facebook/react/fabric/events/EventEmitterWrapper;->destroy()V

    .line 21
    .line 22
    .line 23
    :cond_1
    invoke-virtual {p1, p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->setEventEmitter(Lcom/facebook/react/fabric/events/EventEmitterWrapper;)V

    .line 24
    .line 25
    .line 26
    invoke-virtual {p1}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getViewManager()Lcom/facebook/react/uimanager/ViewManager;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    invoke-virtual {p1}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->isRoot()Z

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    if-nez v0, :cond_3

    .line 35
    .line 36
    if-eqz p0, :cond_3

    .line 37
    .line 38
    invoke-virtual {p1}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getView()Landroid/view/View;

    .line 39
    .line 40
    .line 41
    move-result-object p1

    .line 42
    if-eqz p1, :cond_2

    .line 43
    .line 44
    invoke-virtual {p0, p1}, Lcom/facebook/react/uimanager/ViewManager;->onDropViewInstance(Landroid/view/View;)V

    .line 45
    .line 46
    .line 47
    return-void

    .line 48
    :cond_2
    const-string p0, "Required value was null."

    .line 49
    .line 50
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 51
    .line 52
    .line 53
    :cond_3
    return-void
.end method

.method private static final removeViewAt$lambda$1(IILnc2;Landroid/view/View;)V
    .locals 4

    .line 1
    sget-object v0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->TAG:Ljava/lang/String;

    .line 2
    .line 3
    iget p2, p2, Lnc2;->W:I

    .line 4
    .line 5
    const-string v1, "] -> ["

    .line 6
    .line 7
    const-string v2, "] idx: "

    .line 8
    .line 9
    const-string v3, "removeViewAt: ["

    .line 10
    .line 11
    invoke-static {v3, v1, p0, p1, v2}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    invoke-virtual {p0, p2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    const-string p1, " AFTER"

    .line 19
    .line 20
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    invoke-static {v0, p0}, Lgq0;->g(Ljava/lang/String;Ljava/lang/String;)V

    .line 28
    .line 29
    .line 30
    sget-object p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->Companion:Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;

    .line 31
    .line 32
    check-cast p3, Landroid/view/ViewGroup;

    .line 33
    .line 34
    const/4 p1, 0x0

    .line 35
    invoke-static {p0, p3, p1}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;->access$logViewHierarchy(Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;Landroid/view/ViewGroup;Z)V

    .line 36
    .line 37
    .line 38
    return-void
.end method

.method private static final stopSurface$lambda$1(Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;)V
    .locals 24

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->enableViewRecycling()Z

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    iget-object v1, v0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->viewManagerRegistry:Lcom/facebook/react/uimanager/ViewManagerRegistry;

    .line 10
    .line 11
    if-eqz v1, :cond_0

    .line 12
    .line 13
    iget v2, v0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->surfaceId:I

    .line 14
    .line 15
    invoke-virtual {v1, v2}, Lcom/facebook/react/uimanager/ViewManagerRegistry;->onSurfaceStopped(I)V

    .line 16
    .line 17
    .line 18
    :cond_0
    new-instance v1, Lvn2;

    .line 19
    .line 20
    const/4 v2, 0x0

    .line 21
    invoke-direct {v1, v2}, Lvn2;-><init>(I)V

    .line 22
    .line 23
    .line 24
    iput-object v1, v0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->tagSetForStoppedSurface:Lvn2;

    .line 25
    .line 26
    iget-object v3, v0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->registryLock:Ljava/util/concurrent/locks/ReentrantReadWriteLock;

    .line 27
    .line 28
    invoke-virtual {v3}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->readLock()Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;

    .line 29
    .line 30
    .line 31
    move-result-object v4

    .line 32
    invoke-virtual {v3}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->getWriteHoldCount()I

    .line 33
    .line 34
    .line 35
    move-result v5

    .line 36
    if-nez v5, :cond_1

    .line 37
    .line 38
    invoke-virtual {v3}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->getReadHoldCount()I

    .line 39
    .line 40
    .line 41
    move-result v5

    .line 42
    goto :goto_0

    .line 43
    :cond_1
    move v5, v2

    .line 44
    :goto_0
    move v6, v2

    .line 45
    :goto_1
    if-ge v6, v5, :cond_2

    .line 46
    .line 47
    invoke-virtual {v4}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 48
    .line 49
    .line 50
    add-int/lit8 v6, v6, 0x1

    .line 51
    .line 52
    goto :goto_1

    .line 53
    :cond_2
    invoke-virtual {v3}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->writeLock()Ljava/util/concurrent/locks/ReentrantReadWriteLock$WriteLock;

    .line 54
    .line 55
    .line 56
    move-result-object v3

    .line 57
    invoke-virtual {v3}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$WriteLock;->lock()V

    .line 58
    .line 59
    .line 60
    :try_start_0
    new-instance v6, Ljava/util/ArrayList;

    .line 61
    .line 62
    iget-object v7, v0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->tagToViewState:Lau1;

    .line 63
    .line 64
    iget v7, v7, Lau1;->e:I

    .line 65
    .line 66
    invoke-direct {v6, v7}, Ljava/util/ArrayList;-><init>(I)V

    .line 67
    .line 68
    .line 69
    iget-object v7, v0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->tagToViewState:Lau1;

    .line 70
    .line 71
    iget-object v8, v7, Lau1;->b:[I

    .line 72
    .line 73
    iget-object v9, v7, Lau1;->c:[Ljava/lang/Object;

    .line 74
    .line 75
    iget-object v7, v7, Lau1;->a:[J

    .line 76
    .line 77
    array-length v10, v7
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_4

    .line 78
    add-int/lit8 v10, v10, -0x2

    .line 79
    .line 80
    const/4 v13, 0x7

    .line 81
    if-ltz v10, :cond_6

    .line 82
    .line 83
    move v14, v2

    .line 84
    const-wide/16 v15, 0xff

    .line 85
    .line 86
    :goto_2
    :try_start_1
    aget-wide v11, v7, v14
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 87
    .line 88
    move-object/from16 v17, v3

    .line 89
    .line 90
    not-long v2, v11

    .line 91
    shl-long/2addr v2, v13

    .line 92
    and-long/2addr v2, v11

    .line 93
    const-wide v18, -0x7f7f7f7f7f7f7f80L    # -2.937446524422997E-306

    .line 94
    .line 95
    .line 96
    .line 97
    .line 98
    and-long v2, v2, v18

    .line 99
    .line 100
    cmp-long v2, v2, v18

    .line 101
    .line 102
    if-eqz v2, :cond_5

    .line 103
    .line 104
    sub-int v2, v14, v10

    .line 105
    .line 106
    not-int v2, v2

    .line 107
    ushr-int/lit8 v2, v2, 0x1f

    .line 108
    .line 109
    const/16 v3, 0x8

    .line 110
    .line 111
    rsub-int/lit8 v2, v2, 0x8

    .line 112
    .line 113
    move-wide/from16 v18, v15

    .line 114
    .line 115
    const/4 v15, 0x0

    .line 116
    :goto_3
    if-ge v15, v2, :cond_4

    .line 117
    .line 118
    and-long v20, v11, v18

    .line 119
    .line 120
    const-wide/16 v22, 0x80

    .line 121
    .line 122
    cmp-long v16, v20, v22

    .line 123
    .line 124
    if-gez v16, :cond_3

    .line 125
    .line 126
    shl-int/lit8 v16, v14, 0x3

    .line 127
    .line 128
    add-int v16, v16, v15

    .line 129
    .line 130
    move/from16 v20, v13

    .line 131
    .line 132
    :try_start_2
    aget v13, v8, v16

    .line 133
    .line 134
    aget-object v16, v9, v16

    .line 135
    .line 136
    move/from16 v21, v3

    .line 137
    .line 138
    move-object/from16 v3, v16

    .line 139
    .line 140
    check-cast v3, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;

    .line 141
    .line 142
    invoke-static {v1, v13, v0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManagerKt;->access$set(Lvn2;ILjava/lang/Object;)V

    .line 143
    .line 144
    .line 145
    invoke-virtual {v6, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 146
    .line 147
    .line 148
    goto :goto_4

    .line 149
    :cond_3
    move/from16 v21, v3

    .line 150
    .line 151
    move/from16 v20, v13

    .line 152
    .line 153
    :goto_4
    shr-long v11, v11, v21

    .line 154
    .line 155
    add-int/lit8 v15, v15, 0x1

    .line 156
    .line 157
    move/from16 v13, v20

    .line 158
    .line 159
    move/from16 v3, v21

    .line 160
    .line 161
    goto :goto_3

    .line 162
    :cond_4
    move/from16 v20, v13

    .line 163
    .line 164
    if-ne v2, v3, :cond_7

    .line 165
    .line 166
    goto :goto_5

    .line 167
    :cond_5
    move/from16 v20, v13

    .line 168
    .line 169
    move-wide/from16 v18, v15

    .line 170
    .line 171
    :goto_5
    if-eq v14, v10, :cond_7

    .line 172
    .line 173
    add-int/lit8 v14, v14, 0x1

    .line 174
    .line 175
    move-object/from16 v3, v17

    .line 176
    .line 177
    move-wide/from16 v15, v18

    .line 178
    .line 179
    move/from16 v13, v20

    .line 180
    .line 181
    goto :goto_2

    .line 182
    :catchall_0
    move-exception v0

    .line 183
    move-object/from16 v17, v3

    .line 184
    .line 185
    :goto_6
    const/4 v7, 0x0

    .line 186
    goto/16 :goto_b

    .line 187
    .line 188
    :cond_6
    move-object/from16 v17, v3

    .line 189
    .line 190
    move/from16 v20, v13

    .line 191
    .line 192
    const-wide/16 v18, 0xff

    .line 193
    .line 194
    :cond_7
    iget-object v1, v0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->tagToViewState:Lau1;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_3

    .line 195
    .line 196
    const/4 v2, 0x0

    .line 197
    :try_start_3
    iput v2, v1, Lau1;->e:I
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 198
    .line 199
    :try_start_4
    iget-object v2, v1, Lau1;->a:[J

    .line 200
    .line 201
    sget-object v3, Lli3;->a:[J

    .line 202
    .line 203
    if-eq v2, v3, :cond_8

    .line 204
    .line 205
    invoke-static {v2}, Lbb;->r([J)V

    .line 206
    .line 207
    .line 208
    iget-object v2, v1, Lau1;->a:[J

    .line 209
    .line 210
    iget v3, v1, Lau1;->d:I

    .line 211
    .line 212
    shr-int/lit8 v7, v3, 0x3

    .line 213
    .line 214
    and-int/lit8 v3, v3, 0x7

    .line 215
    .line 216
    shl-int/lit8 v3, v3, 0x3

    .line 217
    .line 218
    aget-wide v8, v2, v7

    .line 219
    .line 220
    shl-long v11, v18, v3

    .line 221
    .line 222
    not-long v13, v11

    .line 223
    and-long/2addr v8, v13

    .line 224
    or-long/2addr v8, v11

    .line 225
    aput-wide v8, v2, v7

    .line 226
    .line 227
    :cond_8
    iget-object v2, v1, Lau1;->c:[Ljava/lang/Object;

    .line 228
    .line 229
    iget v3, v1, Lau1;->d:I
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_3

    .line 230
    .line 231
    const/4 v7, 0x0

    .line 232
    :try_start_5
    invoke-static {v2, v7, v3}, Lbb;->p([Ljava/lang/Object;II)V
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 233
    .line 234
    .line 235
    :try_start_6
    iget v2, v1, Lau1;->d:I

    .line 236
    .line 237
    move/from16 v3, v20

    .line 238
    .line 239
    if-ne v2, v3, :cond_9

    .line 240
    .line 241
    const/4 v2, 0x6

    .line 242
    goto :goto_7

    .line 243
    :cond_9
    div-int/lit8 v3, v2, 0x8

    .line 244
    .line 245
    sub-int/2addr v2, v3

    .line 246
    :goto_7
    iget v3, v1, Lau1;->e:I

    .line 247
    .line 248
    sub-int/2addr v2, v3

    .line 249
    iput v2, v1, Lau1;->f:I
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_3

    .line 250
    .line 251
    const/4 v2, 0x0

    .line 252
    :goto_8
    if-ge v2, v5, :cond_a

    .line 253
    .line 254
    invoke-virtual {v4}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->lock()V

    .line 255
    .line 256
    .line 257
    add-int/lit8 v2, v2, 0x1

    .line 258
    .line 259
    goto :goto_8

    .line 260
    :cond_a
    invoke-virtual/range {v17 .. v17}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$WriteLock;->unlock()V

    .line 261
    .line 262
    .line 263
    invoke-virtual {v6}, Ljava/util/ArrayList;->iterator()Ljava/util/Iterator;

    .line 264
    .line 265
    .line 266
    move-result-object v1

    .line 267
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 268
    .line 269
    .line 270
    :goto_9
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 271
    .line 272
    .line 273
    move-result v2

    .line 274
    if-eqz v2, :cond_b

    .line 275
    .line 276
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 277
    .line 278
    .line 279
    move-result-object v2

    .line 280
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 281
    .line 282
    .line 283
    check-cast v2, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;

    .line 284
    .line 285
    invoke-direct {v0, v2}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->onViewStateDeleted(Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;)V

    .line 286
    .line 287
    .line 288
    goto :goto_9

    .line 289
    :cond_b
    const/4 v1, 0x0

    .line 290
    iput-object v1, v0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->jsResponderHandler:Lcom/facebook/react/touch/JSResponderHandler;

    .line 291
    .line 292
    iput-object v1, v0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->rootViewManager:Lcom/facebook/react/uimanager/ViewManager;

    .line 293
    .line 294
    iput-object v1, v0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->mountItemExecutor:Lcom/facebook/react/fabric/mounting/MountingManager$MountItemExecutor;

    .line 295
    .line 296
    iput-object v1, v0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->context:Lcom/facebook/react/uimanager/ThemedReactContext;

    .line 297
    .line 298
    iget-object v2, v0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->onViewAttachMountItems:Ljava/util/Queue;

    .line 299
    .line 300
    invoke-interface {v2}, Ljava/util/Collection;->clear()V

    .line 301
    .line 302
    .line 303
    iget-object v2, v0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->tagToSynchronousMountProps:Lvn2;

    .line 304
    .line 305
    iget v3, v2, Lvn2;->Z:I

    .line 306
    .line 307
    iget-object v4, v2, Lvn2;->Y:[Ljava/lang/Object;

    .line 308
    .line 309
    const/4 v5, 0x0

    .line 310
    :goto_a
    if-ge v5, v3, :cond_c

    .line 311
    .line 312
    aput-object v1, v4, v5

    .line 313
    .line 314
    add-int/lit8 v5, v5, 0x1

    .line 315
    .line 316
    goto :goto_a

    .line 317
    :cond_c
    const/4 v7, 0x0

    .line 318
    iput v7, v2, Lvn2;->Z:I

    .line 319
    .line 320
    iput-boolean v7, v2, Lvn2;->W:Z

    .line 321
    .line 322
    sget-object v1, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->TAG:Ljava/lang/String;

    .line 323
    .line 324
    iget v0, v0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->surfaceId:I

    .line 325
    .line 326
    new-instance v2, Ljava/lang/StringBuilder;

    .line 327
    .line 328
    const-string v3, "Surface ["

    .line 329
    .line 330
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 331
    .line 332
    .line 333
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 334
    .line 335
    .line 336
    const-string v0, "] was stopped on SurfaceMountingManager."

    .line 337
    .line 338
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 339
    .line 340
    .line 341
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 342
    .line 343
    .line 344
    move-result-object v0

    .line 345
    invoke-static {v1, v0}, Lgq0;->g(Ljava/lang/String;Ljava/lang/String;)V

    .line 346
    .line 347
    .line 348
    return-void

    .line 349
    :catchall_1
    move-exception v0

    .line 350
    goto :goto_b

    .line 351
    :catchall_2
    move-exception v0

    .line 352
    move v7, v2

    .line 353
    goto :goto_b

    .line 354
    :catchall_3
    move-exception v0

    .line 355
    goto/16 :goto_6

    .line 356
    .line 357
    :catchall_4
    move-exception v0

    .line 358
    move v7, v2

    .line 359
    move-object/from16 v17, v3

    .line 360
    .line 361
    :goto_b
    move v2, v7

    .line 362
    :goto_c
    if-ge v2, v5, :cond_d

    .line 363
    .line 364
    invoke-virtual {v4}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->lock()V

    .line 365
    .line 366
    .line 367
    add-int/lit8 v2, v2, 0x1

    .line 368
    .line 369
    goto :goto_c

    .line 370
    :cond_d
    invoke-virtual/range {v17 .. v17}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$WriteLock;->unlock()V

    .line 371
    .line 372
    .line 373
    throw v0
.end method

.method private final updateProps(ILcom/facebook/react/bridge/ReadableMap;Z)V
    .locals 3

    .line 1
    iget-boolean v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->isStopped:Z

    .line 2
    .line 3
    if-nez v0, :cond_3

    .line 4
    .line 5
    invoke-direct {p0, p1}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->getNullableViewState(I)Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    new-instance p0, Lcom/facebook/react/bridge/ReactNoCrashSoftException;

    .line 12
    .line 13
    const-string p2, "Unable to find viewState for tag "

    .line 14
    .line 15
    const-string p3, " for updateProps"

    .line 16
    .line 17
    invoke-static {p2, p1, p3}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactNoCrashSoftException;-><init>(Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    const-string p1, "SurfaceMountingManager:MissingViewState"

    .line 25
    .line 26
    invoke-static {p1, p0}, Lcom/facebook/react/bridge/ReactSoftExceptionLogger;->logSoftException(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 27
    .line 28
    .line 29
    return-void

    .line 30
    :cond_0
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->overrideBySynchronousMountPropsAtMountingAndroid()Z

    .line 31
    .line 32
    .line 33
    move-result v1

    .line 34
    const-string v2, "Required value was null."

    .line 35
    .line 36
    if-eqz v1, :cond_2

    .line 37
    .line 38
    if-nez p3, :cond_2

    .line 39
    .line 40
    iget-object p3, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->tagToSynchronousMountProps:Lvn2;

    .line 41
    .line 42
    invoke-virtual {p3, p1}, Lvn2;->a(I)Z

    .line 43
    .line 44
    .line 45
    move-result p3

    .line 46
    if-eqz p3, :cond_2

    .line 47
    .line 48
    new-instance p3, Lcom/facebook/react/bridge/WritableNativeMap;

    .line 49
    .line 50
    invoke-direct {p3}, Lcom/facebook/react/bridge/WritableNativeMap;-><init>()V

    .line 51
    .line 52
    .line 53
    invoke-virtual {p3, p2}, Lcom/facebook/react/bridge/WritableNativeMap;->merge(Lcom/facebook/react/bridge/ReadableMap;)V

    .line 54
    .line 55
    .line 56
    iget-object p0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->tagToSynchronousMountProps:Lvn2;

    .line 57
    .line 58
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 59
    .line 60
    .line 61
    invoke-static {p0, p1}, Lwi3;->a(Lvn2;I)Ljava/lang/Object;

    .line 62
    .line 63
    .line 64
    move-result-object p0

    .line 65
    if-eqz p0, :cond_1

    .line 66
    .line 67
    check-cast p0, Ljava/util/Map;

    .line 68
    .line 69
    sget-object p1, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->Companion:Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;

    .line 70
    .line 71
    invoke-static {p1, p0, p3}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;->access$overridePropsReadableMap(Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;Ljava/util/Map;Lcom/facebook/react/bridge/WritableMap;)V

    .line 72
    .line 73
    .line 74
    new-instance p0, Lcom/facebook/react/uimanager/ReactStylesDiffMap;

    .line 75
    .line 76
    invoke-direct {p0, p3}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;-><init>(Lcom/facebook/react/bridge/ReadableMap;)V

    .line 77
    .line 78
    .line 79
    invoke-virtual {v0, p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->setCurrentProps(Lcom/facebook/react/uimanager/ReactStylesDiffMap;)V

    .line 80
    .line 81
    .line 82
    goto :goto_0

    .line 83
    :cond_1
    invoke-static {v2}, Lyt2;->d(Ljava/lang/String;)V

    .line 84
    .line 85
    .line 86
    return-void

    .line 87
    :cond_2
    new-instance p0, Lcom/facebook/react/uimanager/ReactStylesDiffMap;

    .line 88
    .line 89
    invoke-direct {p0, p2}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;-><init>(Lcom/facebook/react/bridge/ReadableMap;)V

    .line 90
    .line 91
    .line 92
    invoke-virtual {v0, p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->setCurrentProps(Lcom/facebook/react/uimanager/ReactStylesDiffMap;)V

    .line 93
    .line 94
    .line 95
    :goto_0
    invoke-virtual {v0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getView()Landroid/view/View;

    .line 96
    .line 97
    .line 98
    move-result-object p0

    .line 99
    if-nez p0, :cond_4

    .line 100
    .line 101
    :cond_3
    return-void

    .line 102
    :cond_4
    invoke-virtual {v0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getViewManager()Lcom/facebook/react/uimanager/ViewManager;

    .line 103
    .line 104
    .line 105
    move-result-object p1

    .line 106
    if-eqz p1, :cond_5

    .line 107
    .line 108
    invoke-virtual {v0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getCurrentProps()Lcom/facebook/react/uimanager/ReactStylesDiffMap;

    .line 109
    .line 110
    .line 111
    move-result-object p2

    .line 112
    invoke-virtual {p1, p0, p2}, Lcom/facebook/react/uimanager/ViewManager;->updateProperties(Landroid/view/View;Lcom/facebook/react/uimanager/ReactStylesDiffMap;)V

    .line 113
    .line 114
    .line 115
    return-void

    .line 116
    :cond_5
    invoke-static {v2}, Lyt2;->d(Ljava/lang/String;)V

    .line 117
    .line 118
    .line 119
    return-void
.end method


# virtual methods
.method public final addViewAt(III)V
    .locals 20

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move/from16 v1, p1

    .line 4
    .line 5
    move/from16 v2, p2

    .line 6
    .line 7
    move/from16 v3, p3

    .line 8
    .line 9
    const-string v4, "] at index "

    .line 10
    .line 11
    const-string v5, "addViewAt: failed to insert view ["

    .line 12
    .line 13
    invoke-static {}, Lcom/facebook/react/bridge/UiThreadUtil;->assertOnUiThread()V

    .line 14
    .line 15
    .line 16
    iget-boolean v6, v0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->isStopped:Z

    .line 17
    .line 18
    if-nez v6, :cond_7

    .line 19
    .line 20
    invoke-direct/range {p0 .. p1}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->getNullableViewState(I)Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;

    .line 21
    .line 22
    .line 23
    move-result-object v6

    .line 24
    const-string v7, "] for addViewAt"

    .line 25
    .line 26
    const-string v8, "Unable to find viewState for tag: ["

    .line 27
    .line 28
    const-string v9, "SurfaceMountingManager:MissingViewState"

    .line 29
    .line 30
    if-nez v6, :cond_0

    .line 31
    .line 32
    new-instance v0, Lcom/facebook/react/bridge/ReactNoCrashSoftException;

    .line 33
    .line 34
    invoke-static {v8, v1, v7}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object v1

    .line 38
    invoke-direct {v0, v1}, Lcom/facebook/react/bridge/ReactNoCrashSoftException;-><init>(Ljava/lang/String;)V

    .line 39
    .line 40
    .line 41
    invoke-static {v9, v0}, Lcom/facebook/react/bridge/ReactSoftExceptionLogger;->logSoftException(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 42
    .line 43
    .line 44
    return-void

    .line 45
    :cond_0
    invoke-virtual {v6}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getView()Landroid/view/View;

    .line 46
    .line 47
    .line 48
    move-result-object v10

    .line 49
    if-eqz v10, :cond_a

    .line 50
    .line 51
    instance-of v11, v10, Landroid/view/ViewGroup;

    .line 52
    .line 53
    const-string v12, "] into parent ["

    .line 54
    .line 55
    if-eqz v11, :cond_9

    .line 56
    .line 57
    invoke-direct {v0, v2}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->getNullableViewState(I)Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;

    .line 58
    .line 59
    .line 60
    move-result-object v11

    .line 61
    if-nez v11, :cond_1

    .line 62
    .line 63
    new-instance v0, Lcom/facebook/react/bridge/ReactNoCrashSoftException;

    .line 64
    .line 65
    invoke-static {v8, v2, v7}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 66
    .line 67
    .line 68
    move-result-object v1

    .line 69
    invoke-direct {v0, v1}, Lcom/facebook/react/bridge/ReactNoCrashSoftException;-><init>(Ljava/lang/String;)V

    .line 70
    .line 71
    .line 72
    invoke-static {v9, v0}, Lcom/facebook/react/bridge/ReactSoftExceptionLogger;->logSoftException(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 73
    .line 74
    .line 75
    return-void

    .line 76
    :cond_1
    invoke-virtual {v11}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getView()Landroid/view/View;

    .line 77
    .line 78
    .line 79
    move-result-object v7

    .line 80
    if-eqz v7, :cond_8

    .line 81
    .line 82
    sget-boolean v8, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->SHOW_CHANGED_VIEW_HIERARCHIES:Z

    .line 83
    .line 84
    if-eqz v8, :cond_2

    .line 85
    .line 86
    sget-object v9, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->TAG:Ljava/lang/String;

    .line 87
    .line 88
    const-string v11, "] -> ["

    .line 89
    .line 90
    const-string v13, "] idx: "

    .line 91
    .line 92
    const-string v14, "addViewAt: ["

    .line 93
    .line 94
    invoke-static {v14, v11, v2, v1, v13}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 95
    .line 96
    .line 97
    move-result-object v11

    .line 98
    invoke-virtual {v11, v3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 99
    .line 100
    .line 101
    const-string v13, " BEFORE"

    .line 102
    .line 103
    invoke-virtual {v11, v13}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 104
    .line 105
    .line 106
    invoke-virtual {v11}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 107
    .line 108
    .line 109
    move-result-object v11

    .line 110
    invoke-static {v9, v11}, Lgq0;->g(Ljava/lang/String;Ljava/lang/String;)V

    .line 111
    .line 112
    .line 113
    sget-object v9, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->Companion:Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;

    .line 114
    .line 115
    move-object v11, v10

    .line 116
    check-cast v11, Landroid/view/ViewGroup;

    .line 117
    .line 118
    const/4 v13, 0x0

    .line 119
    invoke-static {v9, v11, v13}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;->access$logViewHierarchy(Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;Landroid/view/ViewGroup;Z)V

    .line 120
    .line 121
    .line 122
    :cond_2
    invoke-virtual {v7}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 123
    .line 124
    .line 125
    move-result-object v9

    .line 126
    instance-of v11, v9, Landroid/view/ViewGroup;

    .line 127
    .line 128
    const/4 v13, -0x1

    .line 129
    if-eqz v11, :cond_3

    .line 130
    .line 131
    move-object v11, v9

    .line 132
    check-cast v11, Landroid/view/ViewGroup;

    .line 133
    .line 134
    invoke-virtual {v11, v7}, Landroid/view/ViewGroup;->indexOfChild(Landroid/view/View;)I

    .line 135
    .line 136
    .line 137
    move-result v14

    .line 138
    if-ne v14, v13, :cond_3

    .line 139
    .line 140
    invoke-virtual {v11, v7}, Landroid/view/ViewGroup;->endViewTransition(Landroid/view/View;)V

    .line 141
    .line 142
    .line 143
    invoke-virtual {v7}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 144
    .line 145
    .line 146
    move-result-object v9

    .line 147
    :cond_3
    if-eqz v9, :cond_6

    .line 148
    .line 149
    instance-of v11, v9, Landroid/view/ViewGroup;

    .line 150
    .line 151
    if-eqz v11, :cond_4

    .line 152
    .line 153
    move-object v13, v9

    .line 154
    check-cast v13, Landroid/view/ViewGroup;

    .line 155
    .line 156
    invoke-virtual {v13}, Landroid/view/View;->getId()I

    .line 157
    .line 158
    .line 159
    move-result v13

    .line 160
    :cond_4
    sget-object v14, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->TAG:Ljava/lang/String;

    .line 161
    .line 162
    new-instance v15, Ljava/lang/IllegalStateException;

    .line 163
    .line 164
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 165
    .line 166
    .line 167
    move-result-object v16

    .line 168
    move/from16 v17, v8

    .line 169
    .line 170
    invoke-virtual/range {v16 .. v16}, Ljava/lang/Class;->getSimpleName()Ljava/lang/String;

    .line 171
    .line 172
    .line 173
    move-result-object v8

    .line 174
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 175
    .line 176
    .line 177
    move-result-object v16

    .line 178
    move-object/from16 v18, v9

    .line 179
    .line 180
    invoke-virtual/range {v16 .. v16}, Ljava/lang/Class;->getSimpleName()Ljava/lang/String;

    .line 181
    .line 182
    .line 183
    move-result-object v9

    .line 184
    move/from16 v16, v11

    .line 185
    .line 186
    const-string v11, "addViewAt: cannot insert view ["

    .line 187
    .line 188
    move-object/from16 v19, v4

    .line 189
    .line 190
    const-string v4, "]: View already has a parent: ["

    .line 191
    .line 192
    invoke-static {v11, v12, v2, v1, v4}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 193
    .line 194
    .line 195
    move-result-object v4

    .line 196
    invoke-virtual {v4, v13}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 197
    .line 198
    .line 199
    const-string v11, "] Parent: "

    .line 200
    .line 201
    invoke-virtual {v4, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 202
    .line 203
    .line 204
    invoke-virtual {v4, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 205
    .line 206
    .line 207
    const-string v8, " View: "

    .line 208
    .line 209
    invoke-virtual {v4, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 210
    .line 211
    .line 212
    invoke-virtual {v4, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 213
    .line 214
    .line 215
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 216
    .line 217
    .line 218
    move-result-object v4

    .line 219
    invoke-direct {v15, v4}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 220
    .line 221
    .line 222
    invoke-static {v14, v15}, Lcom/facebook/react/bridge/ReactSoftExceptionLogger;->logSoftException(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 223
    .line 224
    .line 225
    if-eqz v16, :cond_5

    .line 226
    .line 227
    move-object/from16 v9, v18

    .line 228
    .line 229
    check-cast v9, Landroid/view/ViewGroup;

    .line 230
    .line 231
    invoke-virtual {v9, v7}, Landroid/view/ViewGroup;->removeView(Landroid/view/View;)V

    .line 232
    .line 233
    .line 234
    :cond_5
    iget-object v0, v0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->erroneouslyReaddedReactTags:Ljava/util/Set;

    .line 235
    .line 236
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 237
    .line 238
    .line 239
    move-result-object v4

    .line 240
    invoke-interface {v0, v4}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 241
    .line 242
    .line 243
    goto :goto_0

    .line 244
    :cond_6
    move-object/from16 v19, v4

    .line 245
    .line 246
    move/from16 v17, v8

    .line 247
    .line 248
    :goto_0
    :try_start_0
    sget-object v0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->Companion:Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;

    .line 249
    .line 250
    invoke-static {v0, v6}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;->access$getViewGroupManager(Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;)Lcom/facebook/react/uimanager/IViewGroupManager;

    .line 251
    .line 252
    .line 253
    move-result-object v0

    .line 254
    invoke-interface {v0, v10, v7, v3}, Lcom/facebook/react/uimanager/IViewGroupManager;->addView(Landroid/view/View;Landroid/view/View;I)V
    :try_end_0
    .catch Ljava/lang/IllegalStateException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/IndexOutOfBoundsException; {:try_start_0 .. :try_end_0} :catch_0

    .line 255
    .line 256
    .line 257
    if-eqz v17, :cond_7

    .line 258
    .line 259
    new-instance v0, Lvs2;

    .line 260
    .line 261
    invoke-direct {v0, v2, v1, v3, v10}, Lvs2;-><init>(IIILandroid/view/View;)V

    .line 262
    .line 263
    .line 264
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 265
    .line 266
    .line 267
    :cond_7
    return-void

    .line 268
    :catch_0
    move-exception v0

    .line 269
    new-instance v4, Ljava/lang/IllegalStateException;

    .line 270
    .line 271
    move-object/from16 v6, v19

    .line 272
    .line 273
    invoke-static {v5, v12, v2, v1, v6}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 274
    .line 275
    .line 276
    move-result-object v1

    .line 277
    invoke-virtual {v1, v3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 278
    .line 279
    .line 280
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 281
    .line 282
    .line 283
    move-result-object v1

    .line 284
    invoke-direct {v4, v1, v0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 285
    .line 286
    .line 287
    throw v4

    .line 288
    :catch_1
    move-exception v0

    .line 289
    move-object/from16 v6, v19

    .line 290
    .line 291
    new-instance v4, Ljava/lang/IllegalStateException;

    .line 292
    .line 293
    invoke-static {v5, v12, v2, v1, v6}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 294
    .line 295
    .line 296
    move-result-object v1

    .line 297
    invoke-virtual {v1, v3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 298
    .line 299
    .line 300
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 301
    .line 302
    .line 303
    move-result-object v1

    .line 304
    invoke-direct {v4, v1, v0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 305
    .line 306
    .line 307
    throw v4

    .line 308
    :cond_8
    new-instance v0, Ljava/lang/StringBuilder;

    .line 309
    .line 310
    const-string v1, "Unable to find view for viewState "

    .line 311
    .line 312
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 313
    .line 314
    .line 315
    invoke-virtual {v0, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 316
    .line 317
    .line 318
    const-string v1, " and tag "

    .line 319
    .line 320
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 321
    .line 322
    .line 323
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 324
    .line 325
    .line 326
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 327
    .line 328
    .line 329
    move-result-object v0

    .line 330
    new-instance v1, Ljava/lang/IllegalStateException;

    .line 331
    .line 332
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 333
    .line 334
    .line 335
    move-result-object v0

    .line 336
    invoke-direct {v1, v0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 337
    .line 338
    .line 339
    throw v1

    .line 340
    :cond_9
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 341
    .line 342
    .line 343
    move-result-object v0

    .line 344
    invoke-virtual {v0}, Ljava/lang/Class;->getSimpleName()Ljava/lang/String;

    .line 345
    .line 346
    .line 347
    move-result-object v0

    .line 348
    const-string v3, "Unable to add a view into a non-ViewGroup "

    .line 349
    .line 350
    const-string v4, " when inserting ["

    .line 351
    .line 352
    invoke-static {v3, v0, v4, v12, v2}, Les2;->n(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;I)Ljava/lang/StringBuilder;

    .line 353
    .line 354
    .line 355
    move-result-object v0

    .line 356
    const-string v2, "]"

    .line 357
    .line 358
    invoke-static {v0, v1, v2}, Les2;->l(Ljava/lang/StringBuilder;ILjava/lang/String;)Ljava/lang/String;

    .line 359
    .line 360
    .line 361
    move-result-object v0

    .line 362
    sget-object v1, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->TAG:Ljava/lang/String;

    .line 363
    .line 364
    invoke-static {v1, v0}, Lgq0;->g(Ljava/lang/String;Ljava/lang/String;)V

    .line 365
    .line 366
    .line 367
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 368
    .line 369
    .line 370
    return-void

    .line 371
    :cond_a
    const-string v0, "Unable to find parentView for tag "

    .line 372
    .line 373
    invoke-static {v1, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 374
    .line 375
    .line 376
    move-result-object v0

    .line 377
    invoke-static {v0}, Lyt2;->b(Ljava/lang/Object;)V

    .line 378
    .line 379
    .line 380
    return-void
.end method

.method public final applyViewSnapshot(ILandroid/graphics/Bitmap;)V
    .locals 1

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->getNullableViewState(I)Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    if-eqz p0, :cond_0

    .line 9
    .line 10
    invoke-virtual {p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getView()Landroid/view/View;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    if-eqz p0, :cond_0

    .line 15
    .line 16
    invoke-virtual {p0}, Landroid/view/View;->getResources()Landroid/content/res/Resources;

    .line 17
    .line 18
    .line 19
    move-result-object p1

    .line 20
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    new-instance v0, Landroid/graphics/drawable/BitmapDrawable;

    .line 24
    .line 25
    invoke-direct {v0, p1, p2}, Landroid/graphics/drawable/BitmapDrawable;-><init>(Landroid/content/res/Resources;Landroid/graphics/Bitmap;)V

    .line 26
    .line 27
    .line 28
    invoke-virtual {p0, v0}, Landroid/view/View;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 29
    .line 30
    .line 31
    :cond_0
    return-void
.end method

.method public final attachRootView(Landroid/view/View;Lcom/facebook/react/uimanager/ThemedReactContext;)V
    .locals 8

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iput-object p2, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->context:Lcom/facebook/react/uimanager/ThemedReactContext;

    .line 8
    .line 9
    iget-boolean p2, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->isStopped:Z

    .line 10
    .line 11
    if-eqz p2, :cond_0

    .line 12
    .line 13
    sget-object p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->TAG:Ljava/lang/String;

    .line 14
    .line 15
    new-instance p1, Ljava/lang/IllegalStateException;

    .line 16
    .line 17
    const-string p2, "Trying to attach root view to a stopped surface"

    .line 18
    .line 19
    invoke-direct {p1, p2}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    invoke-static {p0, p1}, Lcom/facebook/react/bridge/ReactSoftExceptionLogger;->logSoftException(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 23
    .line 24
    .line 25
    return-void

    .line 26
    :cond_0
    iget-object p2, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->registryLock:Ljava/util/concurrent/locks/ReentrantReadWriteLock;

    .line 27
    .line 28
    invoke-virtual {p2}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->readLock()Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;

    .line 29
    .line 30
    .line 31
    move-result-object v0

    .line 32
    invoke-virtual {p2}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->getWriteHoldCount()I

    .line 33
    .line 34
    .line 35
    move-result v1

    .line 36
    const/4 v2, 0x0

    .line 37
    if-nez v1, :cond_1

    .line 38
    .line 39
    invoke-virtual {p2}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->getReadHoldCount()I

    .line 40
    .line 41
    .line 42
    move-result v1

    .line 43
    goto :goto_0

    .line 44
    :cond_1
    move v1, v2

    .line 45
    :goto_0
    move v3, v2

    .line 46
    :goto_1
    if-ge v3, v1, :cond_2

    .line 47
    .line 48
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 49
    .line 50
    .line 51
    add-int/lit8 v3, v3, 0x1

    .line 52
    .line 53
    goto :goto_1

    .line 54
    :cond_2
    invoke-virtual {p2}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->writeLock()Ljava/util/concurrent/locks/ReentrantReadWriteLock$WriteLock;

    .line 55
    .line 56
    .line 57
    move-result-object p2

    .line 58
    invoke-virtual {p2}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$WriteLock;->lock()V

    .line 59
    .line 60
    .line 61
    :try_start_0
    iget-object v3, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->tagToViewState:Lau1;

    .line 62
    .line 63
    iget v4, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->surfaceId:I

    .line 64
    .line 65
    new-instance v5, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;

    .line 66
    .line 67
    iget-object v6, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->rootViewManager:Lcom/facebook/react/uimanager/ViewManager;

    .line 68
    .line 69
    const/4 v7, 0x1

    .line 70
    invoke-direct {v5, v4, p1, v6, v7}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;-><init>(ILandroid/view/View;Lcom/facebook/react/uimanager/ViewManager;Z)V

    .line 71
    .line 72
    .line 73
    invoke-virtual {v3, v4, v5}, Lau1;->f(ILjava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 74
    .line 75
    .line 76
    :goto_2
    if-ge v2, v1, :cond_3

    .line 77
    .line 78
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->lock()V

    .line 79
    .line 80
    .line 81
    add-int/lit8 v2, v2, 0x1

    .line 82
    .line 83
    goto :goto_2

    .line 84
    :cond_3
    invoke-virtual {p2}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$WriteLock;->unlock()V

    .line 85
    .line 86
    .line 87
    iget-object p2, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->context:Lcom/facebook/react/uimanager/ThemedReactContext;

    .line 88
    .line 89
    if-eqz p2, :cond_5

    .line 90
    .line 91
    new-instance v0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$attachRootView$runnable$1;

    .line 92
    .line 93
    invoke-direct {v0, p0, p1, p2}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$attachRootView$runnable$1;-><init>(Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;Landroid/view/View;Lcom/facebook/react/uimanager/ThemedReactContext;)V

    .line 94
    .line 95
    .line 96
    invoke-static {}, Lcom/facebook/react/bridge/UiThreadUtil;->isOnUiThread()Z

    .line 97
    .line 98
    .line 99
    move-result p0

    .line 100
    if-eqz p0, :cond_4

    .line 101
    .line 102
    invoke-interface {v0}, Ljava/lang/Runnable;->run()V

    .line 103
    .line 104
    .line 105
    return-void

    .line 106
    :cond_4
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 107
    .line 108
    .line 109
    return-void

    .line 110
    :cond_5
    const-string p0, "Required value was null."

    .line 111
    .line 112
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 113
    .line 114
    .line 115
    return-void

    .line 116
    :catchall_0
    move-exception p0

    .line 117
    :goto_3
    if-ge v2, v1, :cond_6

    .line 118
    .line 119
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->lock()V

    .line 120
    .line 121
    .line 122
    add-int/lit8 v2, v2, 0x1

    .line 123
    .line 124
    goto :goto_3

    .line 125
    :cond_6
    invoke-virtual {p2}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$WriteLock;->unlock()V

    .line 126
    .line 127
    .line 128
    throw p0
.end method

.method public final createView$ReactAndroid(Ljava/lang/String;ILcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/uimanager/StateWrapper;Lcom/facebook/react/fabric/events/EventEmitterWrapper;Z)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-boolean v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->isStopped:Z

    .line 8
    .line 9
    if-nez v0, :cond_1

    .line 10
    .line 11
    invoke-direct {p0, p2}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->getNullableViewState(I)Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    if-eqz v0, :cond_0

    .line 16
    .line 17
    invoke-virtual {v0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getView()Landroid/view/View;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    goto :goto_0

    .line 22
    :cond_0
    const/4 v0, 0x0

    .line 23
    :goto_0
    if-eqz v0, :cond_2

    .line 24
    .line 25
    :cond_1
    return-void

    .line 26
    :cond_2
    invoke-direct/range {p0 .. p6}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->createViewUnsafe(Ljava/lang/String;ILcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/uimanager/StateWrapper;Lcom/facebook/react/fabric/events/EventEmitterWrapper;Z)V

    .line 27
    .line 28
    .line 29
    return-void
.end method

.method public final deleteView(I)V
    .locals 6

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/UiThreadUtil;->assertOnUiThread()V

    .line 2
    .line 3
    .line 4
    iget-boolean v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->isStopped:Z

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    return-void

    .line 9
    :cond_0
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->overrideBySynchronousMountPropsAtMountingAndroid()Z

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    if-eqz v0, :cond_1

    .line 14
    .line 15
    iget-object v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->tagToSynchronousMountProps:Lvn2;

    .line 16
    .line 17
    invoke-virtual {v0, p1}, Lvn2;->a(I)Z

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    if-eqz v0, :cond_1

    .line 22
    .line 23
    iget-object v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->tagToSynchronousMountProps:Lvn2;

    .line 24
    .line 25
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    iget-object v1, v0, Lvn2;->X:[I

    .line 29
    .line 30
    iget v2, v0, Lvn2;->Z:I

    .line 31
    .line 32
    invoke-static {v2, p1, v1}, Lag1;->c(II[I)I

    .line 33
    .line 34
    .line 35
    move-result v1

    .line 36
    if-ltz v1, :cond_1

    .line 37
    .line 38
    iget-object v2, v0, Lvn2;->Y:[Ljava/lang/Object;

    .line 39
    .line 40
    aget-object v3, v2, v1

    .line 41
    .line 42
    sget-object v4, Lwi3;->c:Ljava/lang/Object;

    .line 43
    .line 44
    if-eq v3, v4, :cond_1

    .line 45
    .line 46
    aput-object v4, v2, v1

    .line 47
    .line 48
    const/4 v1, 0x1

    .line 49
    iput-boolean v1, v0, Lvn2;->W:Z

    .line 50
    .line 51
    :cond_1
    invoke-direct {p0, p1}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->getNullableViewState(I)Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;

    .line 52
    .line 53
    .line 54
    move-result-object v0

    .line 55
    if-nez v0, :cond_2

    .line 56
    .line 57
    new-instance p0, Lcom/facebook/react/bridge/ReactNoCrashSoftException;

    .line 58
    .line 59
    const-string v0, "Unable to find viewState for tag "

    .line 60
    .line 61
    const-string v1, " for deleteView"

    .line 62
    .line 63
    invoke-static {v0, p1, v1}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 64
    .line 65
    .line 66
    move-result-object p1

    .line 67
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactNoCrashSoftException;-><init>(Ljava/lang/String;)V

    .line 68
    .line 69
    .line 70
    const-string p1, "SurfaceMountingManager:MissingViewState"

    .line 71
    .line 72
    invoke-static {p1, p0}, Lcom/facebook/react/bridge/ReactSoftExceptionLogger;->logSoftException(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 73
    .line 74
    .line 75
    return-void

    .line 76
    :cond_2
    iget-object v1, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->viewsWithActiveTouches:Ljava/util/Set;

    .line 77
    .line 78
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 79
    .line 80
    .line 81
    move-result-object v2

    .line 82
    invoke-interface {v1, v2}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 83
    .line 84
    .line 85
    move-result v1

    .line 86
    if-eqz v1, :cond_3

    .line 87
    .line 88
    iget-object p0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->viewsToDeleteAfterTouchFinishes:Ljava/util/Set;

    .line 89
    .line 90
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 91
    .line 92
    .line 93
    move-result-object p1

    .line 94
    invoke-interface {p0, p1}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 95
    .line 96
    .line 97
    return-void

    .line 98
    :cond_3
    iget-object v1, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->registryLock:Ljava/util/concurrent/locks/ReentrantReadWriteLock;

    .line 99
    .line 100
    invoke-virtual {v1}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->readLock()Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;

    .line 101
    .line 102
    .line 103
    move-result-object v2

    .line 104
    invoke-virtual {v1}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->getWriteHoldCount()I

    .line 105
    .line 106
    .line 107
    move-result v3

    .line 108
    const/4 v4, 0x0

    .line 109
    if-nez v3, :cond_4

    .line 110
    .line 111
    invoke-virtual {v1}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->getReadHoldCount()I

    .line 112
    .line 113
    .line 114
    move-result v3

    .line 115
    goto :goto_0

    .line 116
    :cond_4
    move v3, v4

    .line 117
    :goto_0
    move v5, v4

    .line 118
    :goto_1
    if-ge v5, v3, :cond_5

    .line 119
    .line 120
    invoke-virtual {v2}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 121
    .line 122
    .line 123
    add-int/lit8 v5, v5, 0x1

    .line 124
    .line 125
    goto :goto_1

    .line 126
    :cond_5
    invoke-virtual {v1}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->writeLock()Ljava/util/concurrent/locks/ReentrantReadWriteLock$WriteLock;

    .line 127
    .line 128
    .line 129
    move-result-object v1

    .line 130
    invoke-virtual {v1}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$WriteLock;->lock()V

    .line 131
    .line 132
    .line 133
    :try_start_0
    iget-object v5, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->tagToViewState:Lau1;

    .line 134
    .line 135
    invoke-virtual {v5, p1}, Lau1;->e(I)Ljava/lang/Object;

    .line 136
    .line 137
    .line 138
    move-result-object p1

    .line 139
    check-cast p1, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 140
    .line 141
    :goto_2
    if-ge v4, v3, :cond_6

    .line 142
    .line 143
    invoke-virtual {v2}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->lock()V

    .line 144
    .line 145
    .line 146
    add-int/lit8 v4, v4, 0x1

    .line 147
    .line 148
    goto :goto_2

    .line 149
    :cond_6
    invoke-virtual {v1}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$WriteLock;->unlock()V

    .line 150
    .line 151
    .line 152
    invoke-direct {p0, v0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->onViewStateDeleted(Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;)V

    .line 153
    .line 154
    .line 155
    return-void

    .line 156
    :catchall_0
    move-exception p0

    .line 157
    :goto_3
    if-ge v4, v3, :cond_7

    .line 158
    .line 159
    invoke-virtual {v2}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->lock()V

    .line 160
    .line 161
    .line 162
    add-int/lit8 v4, v4, 0x1

    .line 163
    .line 164
    goto :goto_3

    .line 165
    :cond_7
    invoke-virtual {v1}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$WriteLock;->unlock()V

    .line 166
    .line 167
    .line 168
    throw p0
.end method

.method public final dispatchEvent$ReactAndroid(ILjava/lang/String;ZLcom/facebook/react/bridge/WritableMap;IJ)V
    .locals 7

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->getNullableViewState(I)Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    if-nez p0, :cond_0

    .line 9
    .line 10
    sget-object p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->TAG:Ljava/lang/String;

    .line 11
    .line 12
    const-string p3, "Unable to invoke event: %s for reactTag: %d"

    .line 13
    .line 14
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 15
    .line 16
    .line 17
    move-result-object p1

    .line 18
    invoke-static {p0, p3, p2, p1}, Lgq0;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Integer;)V

    .line 19
    .line 20
    .line 21
    return-void

    .line 22
    :cond_0
    invoke-virtual {p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getEventEmitter()Lcom/facebook/react/fabric/events/EventEmitterWrapper;

    .line 23
    .line 24
    .line 25
    move-result-object p1

    .line 26
    if-nez p1, :cond_1

    .line 27
    .line 28
    monitor-enter p0

    .line 29
    :try_start_0
    invoke-virtual {p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getEventEmitter()Lcom/facebook/react/fabric/events/EventEmitterWrapper;

    .line 30
    .line 31
    .line 32
    move-result-object p1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 33
    if-eqz p1, :cond_2

    .line 34
    .line 35
    monitor-exit p0

    .line 36
    :cond_1
    move v4, p3

    .line 37
    move-object p3, p2

    .line 38
    move-object p2, p1

    .line 39
    goto :goto_0

    .line 40
    :cond_2
    :try_start_1
    invoke-virtual {p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getPendingEventQueue()Ljava/util/Queue;

    .line 41
    .line 42
    .line 43
    move-result-object p1

    .line 44
    if-nez p1, :cond_3

    .line 45
    .line 46
    new-instance p1, Ljava/util/LinkedList;

    .line 47
    .line 48
    invoke-direct {p1}, Ljava/util/LinkedList;-><init>()V

    .line 49
    .line 50
    .line 51
    invoke-virtual {p0, p1}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->setPendingEventQueue(Ljava/util/Queue;)V

    .line 52
    .line 53
    .line 54
    :cond_3
    new-instance v0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$PendingViewEvent;

    .line 55
    .line 56
    move-object v1, p2

    .line 57
    move v4, p3

    .line 58
    move-object v2, p4

    .line 59
    move v3, p5

    .line 60
    move-wide v5, p6

    .line 61
    invoke-direct/range {v0 .. v6}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$PendingViewEvent;-><init>(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;IZJ)V

    .line 62
    .line 63
    .line 64
    invoke-interface {p1, v0}, Ljava/util/Queue;->add(Ljava/lang/Object;)Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 65
    .line 66
    .line 67
    monitor-exit p0

    .line 68
    return-void

    .line 69
    :catchall_0
    move-exception v0

    .line 70
    move-object p1, v0

    .line 71
    monitor-exit p0

    .line 72
    throw p1

    .line 73
    :goto_0
    invoke-virtual {p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getPendingEventQueue()Ljava/util/Queue;

    .line 74
    .line 75
    .line 76
    move-result-object p1

    .line 77
    if-eqz p1, :cond_4

    .line 78
    .line 79
    monitor-enter p0

    .line 80
    monitor-exit p0

    .line 81
    invoke-virtual {p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getPendingEventQueue()Ljava/util/Queue;

    .line 82
    .line 83
    .line 84
    :cond_4
    if-eqz v4, :cond_5

    .line 85
    .line 86
    invoke-virtual {p2, p3, p4, p6, p7}, Lcom/facebook/react/fabric/events/EventEmitterWrapper;->dispatchUnique(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;J)V

    .line 87
    .line 88
    .line 89
    return-void

    .line 90
    :cond_5
    invoke-virtual/range {p2 .. p7}, Lcom/facebook/react/fabric/events/EventEmitterWrapper;->dispatch(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;IJ)V

    .line 91
    .line 92
    .line 93
    return-void
.end method

.method public final experimental_prefetchResources(ILjava/lang/String;Lcom/facebook/react/common/mapbuffer/MapBuffer;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/common/annotations/UnstableReactNativeAPI;
    .end annotation

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-boolean v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->isStopped:Z

    .line 5
    .line 6
    if-nez v0, :cond_1

    .line 7
    .line 8
    iget-object v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->viewManagerRegistry:Lcom/facebook/react/uimanager/ViewManagerRegistry;

    .line 9
    .line 10
    if-eqz v0, :cond_1

    .line 11
    .line 12
    invoke-virtual {v0, p2}, Lcom/facebook/react/uimanager/ViewManagerRegistry;->get(Ljava/lang/String;)Lcom/facebook/react/uimanager/ViewManager;

    .line 13
    .line 14
    .line 15
    move-result-object p2

    .line 16
    if-eqz p2, :cond_1

    .line 17
    .line 18
    iget-object p0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->context:Lcom/facebook/react/uimanager/ThemedReactContext;

    .line 19
    .line 20
    if-eqz p0, :cond_0

    .line 21
    .line 22
    invoke-virtual {p2, p1, p0, p3}, Lcom/facebook/react/uimanager/ViewManager;->experimental_prefetchResources(ILcom/facebook/react/uimanager/ThemedReactContext;Lcom/facebook/react/common/mapbuffer/MapBuffer;)V

    .line 23
    .line 24
    .line 25
    return-void

    .line 26
    :cond_0
    const-string p0, "Required value was null."

    .line 27
    .line 28
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    :cond_1
    return-void
.end method

.method public final getContext()Lcom/facebook/react/uimanager/ThemedReactContext;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->context:Lcom/facebook/react/uimanager/ThemedReactContext;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getEventEmitter$ReactAndroid(I)Lcom/facebook/react/fabric/events/EventEmitterWrapper;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->getNullableViewState(I)Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    invoke-virtual {p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getEventEmitter()Lcom/facebook/react/fabric/events/EventEmitterWrapper;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0

    .line 12
    :cond_0
    const/4 p0, 0x0

    .line 13
    return-object p0
.end method

.method public final getSurfaceId()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->surfaceId:I

    .line 2
    .line 3
    return p0
.end method

.method public final getView(I)Landroid/view/View;
    .locals 6

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->getNullableViewState(I)Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    invoke-virtual {v0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getView()Landroid/view/View;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    return-object v0

    .line 14
    :cond_0
    new-instance v0, Lcom/facebook/react/uimanager/IllegalViewOperationException;

    .line 15
    .line 16
    iget v1, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->surfaceId:I

    .line 17
    .line 18
    iget-boolean v2, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->isStopped:Z

    .line 19
    .line 20
    iget-boolean p0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->isRootViewAttached:Z

    .line 21
    .line 22
    const-string v3, ". Surface "

    .line 23
    .line 24
    const-string v4, " stopped: "

    .line 25
    .line 26
    const-string v5, "Unable to find view for tag "

    .line 27
    .line 28
    invoke-static {v5, v3, p1, v1, v4}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 29
    .line 30
    .line 31
    move-result-object p1

    .line 32
    invoke-virtual {p1, v2}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    const-string v1, ", rootViewAttached: "

    .line 36
    .line 37
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    invoke-direct {v0, p0}, Lcom/facebook/react/uimanager/IllegalViewOperationException;-><init>(Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    throw v0
.end method

.method public final getViewExists(I)Z
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->tagSetForStoppedSurface:Lvn2;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {v0, p1}, Lvn2;->a(I)Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    const/4 v1, 0x1

    .line 10
    if-ne v0, v1, :cond_0

    .line 11
    .line 12
    return v1

    .line 13
    :cond_0
    iget-object v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->registryLock:Ljava/util/concurrent/locks/ReentrantReadWriteLock;

    .line 14
    .line 15
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->readLock()Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->lock()V

    .line 20
    .line 21
    .line 22
    :try_start_0
    iget-object p0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->tagToViewState:Lau1;

    .line 23
    .line 24
    invoke-virtual {p0, p1}, Lau1;->a(I)Z

    .line 25
    .line 26
    .line 27
    move-result p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 28
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 29
    .line 30
    .line 31
    return p0

    .line 32
    :catchall_0
    move-exception p0

    .line 33
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 34
    .line 35
    .line 36
    throw p0
.end method

.method public final isRootViewAttached()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->isRootViewAttached:Z

    .line 2
    .line 3
    return p0
.end method

.method public final isStopped()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->isStopped:Z

    .line 2
    .line 3
    return p0
.end method

.method public final markActiveTouchForTag(I)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->viewsWithActiveTouches:Ljava/util/Set;

    .line 2
    .line 3
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    invoke-interface {p0, p1}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public final preallocateView(Ljava/lang/String;ILcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/uimanager/StateWrapper;Z)V
    .locals 8

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-static {}, Lcom/facebook/react/bridge/UiThreadUtil;->assertOnUiThread()V

    .line 8
    .line 9
    .line 10
    iget-boolean v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->isStopped:Z

    .line 11
    .line 12
    if-nez v0, :cond_0

    .line 13
    .line 14
    invoke-direct {p0, p2}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->getNullableViewState(I)Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    if-eqz v0, :cond_1

    .line 19
    .line 20
    :cond_0
    return-void

    .line 21
    :cond_1
    const/4 v6, 0x0

    .line 22
    move-object v1, p0

    .line 23
    move-object v2, p1

    .line 24
    move v3, p2

    .line 25
    move-object v4, p3

    .line 26
    move-object v5, p4

    .line 27
    move v7, p5

    .line 28
    invoke-direct/range {v1 .. v7}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->createViewUnsafe(Ljava/lang/String;ILcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/uimanager/StateWrapper;Lcom/facebook/react/fabric/events/EventEmitterWrapper;Z)V

    .line 29
    .line 30
    .line 31
    return-void
.end method

.method public final printSurfaceState()V
    .locals 17

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    sget-object v1, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->TAG:Ljava/lang/String;

    .line 4
    .line 5
    iget v2, v0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->surfaceId:I

    .line 6
    .line 7
    new-instance v3, Ljava/lang/StringBuilder;

    .line 8
    .line 9
    const-string v4, "Views created for surface "

    .line 10
    .line 11
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 15
    .line 16
    .line 17
    const-string v2, ":"

    .line 18
    .line 19
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object v2

    .line 26
    invoke-static {v1, v2}, Lgq0;->g(Ljava/lang/String;Ljava/lang/String;)V

    .line 27
    .line 28
    .line 29
    iget-object v1, v0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->registryLock:Ljava/util/concurrent/locks/ReentrantReadWriteLock;

    .line 30
    .line 31
    invoke-virtual {v1}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->readLock()Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;

    .line 32
    .line 33
    .line 34
    move-result-object v1

    .line 35
    invoke-virtual {v1}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->lock()V

    .line 36
    .line 37
    .line 38
    :try_start_0
    iget-object v0, v0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->tagToViewState:Lau1;

    .line 39
    .line 40
    iget-object v2, v0, Lau1;->c:[Ljava/lang/Object;

    .line 41
    .line 42
    iget-object v0, v0, Lau1;->a:[J

    .line 43
    .line 44
    array-length v3, v0

    .line 45
    add-int/lit8 v3, v3, -0x2

    .line 46
    .line 47
    if-ltz v3, :cond_6

    .line 48
    .line 49
    const/4 v5, 0x0

    .line 50
    :goto_0
    aget-wide v6, v0, v5

    .line 51
    .line 52
    not-long v8, v6

    .line 53
    const/4 v10, 0x7

    .line 54
    shl-long/2addr v8, v10

    .line 55
    and-long/2addr v8, v6

    .line 56
    const-wide v10, -0x7f7f7f7f7f7f7f80L    # -2.937446524422997E-306

    .line 57
    .line 58
    .line 59
    .line 60
    .line 61
    and-long/2addr v8, v10

    .line 62
    cmp-long v8, v8, v10

    .line 63
    .line 64
    if-eqz v8, :cond_5

    .line 65
    .line 66
    sub-int v8, v5, v3

    .line 67
    .line 68
    not-int v8, v8

    .line 69
    ushr-int/lit8 v8, v8, 0x1f

    .line 70
    .line 71
    const/16 v9, 0x8

    .line 72
    .line 73
    rsub-int/lit8 v8, v8, 0x8

    .line 74
    .line 75
    const/4 v10, 0x0

    .line 76
    :goto_1
    if-ge v10, v8, :cond_4

    .line 77
    .line 78
    const-wide/16 v11, 0xff

    .line 79
    .line 80
    and-long/2addr v11, v6

    .line 81
    const-wide/16 v13, 0x80

    .line 82
    .line 83
    cmp-long v11, v11, v13

    .line 84
    .line 85
    if-gez v11, :cond_3

    .line 86
    .line 87
    shl-int/lit8 v11, v5, 0x3

    .line 88
    .line 89
    add-int/2addr v11, v10

    .line 90
    aget-object v11, v2, v11

    .line 91
    .line 92
    check-cast v11, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;

    .line 93
    .line 94
    invoke-virtual {v11}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getViewManager()Lcom/facebook/react/uimanager/ViewManager;

    .line 95
    .line 96
    .line 97
    move-result-object v12

    .line 98
    const/4 v13, 0x0

    .line 99
    if-eqz v12, :cond_0

    .line 100
    .line 101
    invoke-virtual {v12}, Lcom/facebook/react/uimanager/ViewManager;->getName()Ljava/lang/String;

    .line 102
    .line 103
    .line 104
    move-result-object v12

    .line 105
    goto :goto_2

    .line 106
    :cond_0
    move-object v12, v13

    .line 107
    :goto_2
    invoke-virtual {v11}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getView()Landroid/view/View;

    .line 108
    .line 109
    .line 110
    move-result-object v14

    .line 111
    if-eqz v14, :cond_1

    .line 112
    .line 113
    invoke-virtual {v14}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 114
    .line 115
    .line 116
    move-result-object v14

    .line 117
    check-cast v14, Landroid/view/View;

    .line 118
    .line 119
    goto :goto_3

    .line 120
    :cond_1
    move-object v14, v13

    .line 121
    :goto_3
    if-eqz v14, :cond_2

    .line 122
    .line 123
    invoke-virtual {v14}, Landroid/view/View;->getId()I

    .line 124
    .line 125
    .line 126
    move-result v13

    .line 127
    invoke-static {v13}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 128
    .line 129
    .line 130
    move-result-object v13

    .line 131
    :cond_2
    sget-object v14, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->TAG:Ljava/lang/String;

    .line 132
    .line 133
    invoke-virtual {v11}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getReactTag()I

    .line 134
    .line 135
    .line 136
    move-result v15

    .line 137
    invoke-virtual {v11}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->isRoot()Z

    .line 138
    .line 139
    .line 140
    move-result v11

    .line 141
    new-instance v4, Ljava/lang/StringBuilder;

    .line 142
    .line 143
    invoke-direct {v4}, Ljava/lang/StringBuilder;-><init>()V

    .line 144
    .line 145
    .line 146
    move/from16 v16, v9

    .line 147
    .line 148
    const-string v9, "<"

    .line 149
    .line 150
    invoke-virtual {v4, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 151
    .line 152
    .line 153
    invoke-virtual {v4, v12}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 154
    .line 155
    .line 156
    const-string v9, " id="

    .line 157
    .line 158
    invoke-virtual {v4, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 159
    .line 160
    .line 161
    invoke-virtual {v4, v15}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 162
    .line 163
    .line 164
    const-string v9, " parentTag="

    .line 165
    .line 166
    invoke-virtual {v4, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 167
    .line 168
    .line 169
    invoke-virtual {v4, v13}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 170
    .line 171
    .line 172
    const-string v9, " isRoot="

    .line 173
    .line 174
    invoke-virtual {v4, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 175
    .line 176
    .line 177
    invoke-virtual {v4, v11}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 178
    .line 179
    .line 180
    const-string v9, " />"

    .line 181
    .line 182
    invoke-virtual {v4, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 183
    .line 184
    .line 185
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 186
    .line 187
    .line 188
    move-result-object v4

    .line 189
    invoke-static {v14, v4}, Lgq0;->g(Ljava/lang/String;Ljava/lang/String;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 190
    .line 191
    .line 192
    goto :goto_4

    .line 193
    :cond_3
    move/from16 v16, v9

    .line 194
    .line 195
    :goto_4
    shr-long v6, v6, v16

    .line 196
    .line 197
    add-int/lit8 v10, v10, 0x1

    .line 198
    .line 199
    move/from16 v9, v16

    .line 200
    .line 201
    goto :goto_1

    .line 202
    :cond_4
    move v4, v9

    .line 203
    if-ne v8, v4, :cond_6

    .line 204
    .line 205
    :cond_5
    if-eq v5, v3, :cond_6

    .line 206
    .line 207
    add-int/lit8 v5, v5, 0x1

    .line 208
    .line 209
    goto/16 :goto_0

    .line 210
    .line 211
    :cond_6
    invoke-virtual {v1}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 212
    .line 213
    .line 214
    return-void

    .line 215
    :catchall_0
    move-exception v0

    .line 216
    invoke-virtual {v1}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 217
    .line 218
    .line 219
    throw v0
.end method

.method public final receiveCommand(IILcom/facebook/react/bridge/ReadableArray;)V
    .locals 1

    .line 83
    iget-boolean v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->isStopped:Z

    if-eqz v0, :cond_0

    return-void

    .line 84
    :cond_0
    invoke-direct {p0, p1}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->getNullableViewState(I)Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;

    move-result-object p0

    if-eqz p0, :cond_3

    .line 85
    invoke-virtual {p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getViewManager()Lcom/facebook/react/uimanager/ViewManager;

    move-result-object v0

    if-eqz v0, :cond_2

    .line 86
    invoke-virtual {p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getView()Landroid/view/View;

    move-result-object p0

    if-eqz p0, :cond_1

    .line 87
    invoke-virtual {v0, p0, p2, p3}, Lcom/facebook/react/uimanager/ViewManager;->receiveCommand(Landroid/view/View;ILcom/facebook/react/bridge/ReadableArray;)V

    return-void

    .line 88
    :cond_1
    new-instance p0, Lcom/facebook/react/bridge/RetryableMountingLayerException;

    const-string p2, "Unable to find viewState view for tag "

    .line 89
    invoke-static {p1, p2}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    move-result-object p1

    .line 90
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/RetryableMountingLayerException;-><init>(Ljava/lang/String;)V

    throw p0

    .line 91
    :cond_2
    new-instance p0, Lcom/facebook/react/bridge/RetryableMountingLayerException;

    const-string p2, "Unable to find viewManager for tag "

    .line 92
    invoke-static {p1, p2}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    move-result-object p1

    .line 93
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/RetryableMountingLayerException;-><init>(Ljava/lang/String;)V

    throw p0

    .line 94
    :cond_3
    new-instance p0, Lcom/facebook/react/bridge/RetryableMountingLayerException;

    .line 95
    const-string p3, "Unable to find viewState for tag "

    const-string v0, " for commandId "

    .line 96
    invoke-static {p1, p2, p3, v0}, Lc70;->g(IILjava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object p1

    .line 97
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/RetryableMountingLayerException;-><init>(Ljava/lang/String;)V

    throw p0
.end method

.method public final receiveCommand(ILjava/lang/String;Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 1

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-boolean v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->isStopped:Z

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    return-void

    .line 9
    :cond_0
    invoke-direct {p0, p1}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->getNullableViewState(I)Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    if-eqz p0, :cond_3

    .line 14
    .line 15
    invoke-virtual {p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getViewManager()Lcom/facebook/react/uimanager/ViewManager;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    if-eqz v0, :cond_2

    .line 20
    .line 21
    invoke-virtual {p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getView()Landroid/view/View;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    if-eqz p0, :cond_1

    .line 26
    .line 27
    invoke-virtual {v0, p0, p2, p3}, Lcom/facebook/react/uimanager/ViewManager;->receiveCommand(Landroid/view/View;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 28
    .line 29
    .line 30
    return-void

    .line 31
    :cond_1
    new-instance p0, Lcom/facebook/react/bridge/RetryableMountingLayerException;

    .line 32
    .line 33
    const-string p2, "Unable to find viewState view for tag "

    .line 34
    .line 35
    invoke-static {p1, p2}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 36
    .line 37
    .line 38
    move-result-object p1

    .line 39
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/RetryableMountingLayerException;-><init>(Ljava/lang/String;)V

    .line 40
    .line 41
    .line 42
    throw p0

    .line 43
    :cond_2
    new-instance p0, Lcom/facebook/react/bridge/RetryableMountingLayerException;

    .line 44
    .line 45
    const-string p2, "Unable to find viewState manager for tag "

    .line 46
    .line 47
    invoke-static {p1, p2}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object p1

    .line 51
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/RetryableMountingLayerException;-><init>(Ljava/lang/String;)V

    .line 52
    .line 53
    .line 54
    throw p0

    .line 55
    :cond_3
    new-instance p0, Lcom/facebook/react/bridge/RetryableMountingLayerException;

    .line 56
    .line 57
    new-instance p3, Ljava/lang/StringBuilder;

    .line 58
    .line 59
    const-string v0, "Unable to find viewState for tag "

    .line 60
    .line 61
    invoke-direct {p3, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 62
    .line 63
    .line 64
    invoke-virtual {p3, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 65
    .line 66
    .line 67
    const-string p1, " for commandId "

    .line 68
    .line 69
    invoke-virtual {p3, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 70
    .line 71
    .line 72
    invoke-virtual {p3, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 73
    .line 74
    .line 75
    invoke-virtual {p3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 76
    .line 77
    .line 78
    move-result-object p1

    .line 79
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/RetryableMountingLayerException;-><init>(Ljava/lang/String;)V

    .line 80
    .line 81
    .line 82
    throw p0
.end method

.method public final removeViewAt(III)V
    .locals 11

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/UiThreadUtil;->assertOnUiThread()V

    .line 2
    .line 3
    .line 4
    iget-boolean v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->isStopped:Z

    .line 5
    .line 6
    if-nez v0, :cond_9

    .line 7
    .line 8
    iget-object v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->erroneouslyReaddedReactTags:Ljava/util/Set;

    .line 9
    .line 10
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    invoke-interface {v0, v1}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 15
    .line 16
    .line 17
    move-result v0

    .line 18
    const-string v1, "]"

    .line 19
    .line 20
    if-eqz v0, :cond_0

    .line 21
    .line 22
    sget-object p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->TAG:Ljava/lang/String;

    .line 23
    .line 24
    new-instance p2, Lcom/facebook/react/uimanager/IllegalViewOperationException;

    .line 25
    .line 26
    const-string p3, "removeViewAt tried to remove a React View that was actually reused. This indicates a bug in the Differ (specifically instruction ordering). ["

    .line 27
    .line 28
    invoke-static {p3, p1, v1}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object p1

    .line 32
    invoke-direct {p2, p1}, Lcom/facebook/react/uimanager/IllegalViewOperationException;-><init>(Ljava/lang/String;)V

    .line 33
    .line 34
    .line 35
    invoke-static {p0, p2}, Lcom/facebook/react/bridge/ReactSoftExceptionLogger;->logSoftException(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 36
    .line 37
    .line 38
    return-void

    .line 39
    :cond_0
    invoke-direct {p0, p2}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->getNullableViewState(I)Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    if-nez p0, :cond_1

    .line 44
    .line 45
    new-instance p0, Lcom/facebook/react/bridge/ReactNoCrashSoftException;

    .line 46
    .line 47
    const-string p1, "Unable to find viewState for tag: ["

    .line 48
    .line 49
    const-string p3, "] for removeViewAt"

    .line 50
    .line 51
    invoke-static {p1, p2, p3}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 52
    .line 53
    .line 54
    move-result-object p1

    .line 55
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactNoCrashSoftException;-><init>(Ljava/lang/String;)V

    .line 56
    .line 57
    .line 58
    const-string p1, "SurfaceMountingManager:MissingViewState"

    .line 59
    .line 60
    invoke-static {p1, p0}, Lcom/facebook/react/bridge/ReactSoftExceptionLogger;->logSoftException(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 61
    .line 62
    .line 63
    return-void

    .line 64
    :cond_1
    invoke-virtual {p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getView()Landroid/view/View;

    .line 65
    .line 66
    .line 67
    move-result-object v0

    .line 68
    if-eqz v0, :cond_a

    .line 69
    .line 70
    instance-of v2, v0, Landroid/view/ViewGroup;

    .line 71
    .line 72
    if-nez v2, :cond_2

    .line 73
    .line 74
    sget-object p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->TAG:Ljava/lang/String;

    .line 75
    .line 76
    new-instance p3, Lcom/facebook/react/bridge/ReactNoCrashSoftException;

    .line 77
    .line 78
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 79
    .line 80
    .line 81
    move-result-object v0

    .line 82
    invoke-virtual {v0}, Ljava/lang/Class;->getSimpleName()Ljava/lang/String;

    .line 83
    .line 84
    .line 85
    move-result-object v0

    .line 86
    const-string v2, " when removing ["

    .line 87
    .line 88
    const-string v3, "] from parent ["

    .line 89
    .line 90
    const-string v4, "Unable to remove a view from a non-ViewGroup "

    .line 91
    .line 92
    invoke-static {v4, v0, v2, v3, p1}, Les2;->n(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;I)Ljava/lang/StringBuilder;

    .line 93
    .line 94
    .line 95
    move-result-object p1

    .line 96
    invoke-static {p1, p2, v1}, Les2;->l(Ljava/lang/StringBuilder;ILjava/lang/String;)Ljava/lang/String;

    .line 97
    .line 98
    .line 99
    move-result-object p1

    .line 100
    invoke-direct {p3, p1}, Lcom/facebook/react/bridge/ReactNoCrashSoftException;-><init>(Ljava/lang/String;)V

    .line 101
    .line 102
    .line 103
    invoke-static {p0, p3}, Lcom/facebook/react/bridge/ReactSoftExceptionLogger;->logSoftException(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 104
    .line 105
    .line 106
    return-void

    .line 107
    :cond_2
    sget-boolean v1, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->SHOW_CHANGED_VIEW_HIERARCHIES:Z

    .line 108
    .line 109
    const/4 v2, 0x0

    .line 110
    const-string v3, "] -> ["

    .line 111
    .line 112
    const-string v4, "removeViewAt: ["

    .line 113
    .line 114
    if-eqz v1, :cond_3

    .line 115
    .line 116
    sget-object v1, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->TAG:Ljava/lang/String;

    .line 117
    .line 118
    const-string v5, "] idx: "

    .line 119
    .line 120
    invoke-static {v4, v3, p1, p2, v5}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 121
    .line 122
    .line 123
    move-result-object v5

    .line 124
    invoke-virtual {v5, p3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 125
    .line 126
    .line 127
    const-string v6, " BEFORE"

    .line 128
    .line 129
    invoke-virtual {v5, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 130
    .line 131
    .line 132
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 133
    .line 134
    .line 135
    move-result-object v5

    .line 136
    invoke-static {v1, v5}, Lgq0;->g(Ljava/lang/String;Ljava/lang/String;)V

    .line 137
    .line 138
    .line 139
    sget-object v1, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->Companion:Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;

    .line 140
    .line 141
    move-object v5, v0

    .line 142
    check-cast v5, Landroid/view/ViewGroup;

    .line 143
    .line 144
    invoke-static {v1, v5, v2}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;->access$logViewHierarchy(Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;Landroid/view/ViewGroup;Z)V

    .line 145
    .line 146
    .line 147
    :cond_3
    sget-object v1, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->Companion:Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;

    .line 148
    .line 149
    invoke-static {v1, p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;->access$getViewGroupManager(Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;)Lcom/facebook/react/uimanager/IViewGroupManager;

    .line 150
    .line 151
    .line 152
    move-result-object p0

    .line 153
    invoke-interface {p0, v0, p3}, Lcom/facebook/react/uimanager/IViewGroupManager;->getChildAt(Landroid/view/View;I)Landroid/view/View;

    .line 154
    .line 155
    .line 156
    move-result-object v1

    .line 157
    const/4 v5, -0x1

    .line 158
    if-eqz v1, :cond_4

    .line 159
    .line 160
    invoke-virtual {v1}, Landroid/view/View;->getId()I

    .line 161
    .line 162
    .line 163
    move-result v1

    .line 164
    goto :goto_0

    .line 165
    :cond_4
    move v1, v5

    .line 166
    :goto_0
    new-instance v6, Lnc2;

    .line 167
    .line 168
    invoke-direct {v6}, Ljava/lang/Object;-><init>()V

    .line 169
    .line 170
    .line 171
    iput p3, v6, Lnc2;->W:I

    .line 172
    .line 173
    const/4 v7, 0x1

    .line 174
    if-eq v1, p1, :cond_8

    .line 175
    .line 176
    move-object v8, v0

    .line 177
    check-cast v8, Landroid/view/ViewGroup;

    .line 178
    .line 179
    invoke-virtual {v8}, Landroid/view/ViewGroup;->getChildCount()I

    .line 180
    .line 181
    .line 182
    move-result v9

    .line 183
    :goto_1
    if-ge v2, v9, :cond_5

    .line 184
    .line 185
    invoke-virtual {v8, v2}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 186
    .line 187
    .line 188
    move-result-object v10

    .line 189
    invoke-virtual {v10}, Landroid/view/View;->getId()I

    .line 190
    .line 191
    .line 192
    move-result v10

    .line 193
    if-eq v10, p1, :cond_6

    .line 194
    .line 195
    add-int/lit8 v2, v2, 0x1

    .line 196
    .line 197
    goto :goto_1

    .line 198
    :cond_5
    move v2, v5

    .line 199
    :cond_6
    if-ne v2, v5, :cond_7

    .line 200
    .line 201
    sget-object p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->TAG:Ljava/lang/String;

    .line 202
    .line 203
    const-string v0, "] @"

    .line 204
    .line 205
    invoke-static {v4, v3, p1, p2, v0}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 206
    .line 207
    .line 208
    move-result-object p1

    .line 209
    invoke-virtual {p1, p3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 210
    .line 211
    .line 212
    const-string p2, ": view already removed from parent! Children in parent: "

    .line 213
    .line 214
    invoke-virtual {p1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 215
    .line 216
    .line 217
    invoke-virtual {p1, v9}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 218
    .line 219
    .line 220
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 221
    .line 222
    .line 223
    move-result-object p1

    .line 224
    invoke-static {p0, p1}, Lgq0;->g(Ljava/lang/String;Ljava/lang/String;)V

    .line 225
    .line 226
    .line 227
    return-void

    .line 228
    :cond_7
    sget-object v3, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->Companion:Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;

    .line 229
    .line 230
    invoke-static {v3, v8, v7}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;->access$logViewHierarchy(Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;Landroid/view/ViewGroup;Z)V

    .line 231
    .line 232
    .line 233
    sget-object v3, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->TAG:Ljava/lang/String;

    .line 234
    .line 235
    new-instance v4, Lcom/facebook/react/bridge/ReactNoCrashSoftException;

    .line 236
    .line 237
    const-string v5, "] of parent ["

    .line 238
    .line 239
    const-string v8, "] at index "

    .line 240
    .line 241
    const-string v9, "Tried to remove view ["

    .line 242
    .line 243
    invoke-static {v9, v5, p1, p2, v8}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 244
    .line 245
    .line 246
    move-result-object v5

    .line 247
    const-string v8, ", but got view tag "

    .line 248
    .line 249
    const-string v9, " - actual index of view: "

    .line 250
    .line 251
    invoke-static {v5, p3, v8, v1, v9}, Les2;->u(Ljava/lang/StringBuilder;ILjava/lang/String;ILjava/lang/String;)V

    .line 252
    .line 253
    .line 254
    invoke-virtual {v5, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 255
    .line 256
    .line 257
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 258
    .line 259
    .line 260
    move-result-object p3

    .line 261
    invoke-direct {v4, p3}, Lcom/facebook/react/bridge/ReactNoCrashSoftException;-><init>(Ljava/lang/String;)V

    .line 262
    .line 263
    .line 264
    invoke-static {v3, v4}, Lcom/facebook/react/bridge/ReactSoftExceptionLogger;->logSoftException(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 265
    .line 266
    .line 267
    iput v2, v6, Lnc2;->W:I

    .line 268
    .line 269
    move p3, v2

    .line 270
    :cond_8
    :try_start_0
    invoke-interface {p0, v0, p3}, Lcom/facebook/react/uimanager/IViewGroupManager;->removeViewAt(Landroid/view/View;I)V
    :try_end_0
    .catch Ljava/lang/RuntimeException; {:try_start_0 .. :try_end_0} :catch_0

    .line 271
    .line 272
    .line 273
    sget-boolean p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->SHOW_CHANGED_VIEW_HIERARCHIES:Z

    .line 274
    .line 275
    if-eqz p0, :cond_9

    .line 276
    .line 277
    new-instance p0, Lkc;

    .line 278
    .line 279
    invoke-direct {p0, p1, p2, v6, v0}, Lkc;-><init>(IILnc2;Landroid/view/View;)V

    .line 280
    .line 281
    .line 282
    invoke-static {p0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 283
    .line 284
    .line 285
    :cond_9
    return-void

    .line 286
    :catch_0
    move-exception p1

    .line 287
    invoke-interface {p0, v0}, Lcom/facebook/react/uimanager/IViewGroupManager;->getChildCount(Landroid/view/View;)I

    .line 288
    .line 289
    .line 290
    move-result p0

    .line 291
    sget-object p2, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->Companion:Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;

    .line 292
    .line 293
    check-cast v0, Landroid/view/ViewGroup;

    .line 294
    .line 295
    invoke-static {p2, v0, v7}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;->access$logViewHierarchy(Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;Landroid/view/ViewGroup;Z)V

    .line 296
    .line 297
    .line 298
    new-instance p2, Ljava/lang/IllegalStateException;

    .line 299
    .line 300
    iget p3, v6, Lnc2;->W:I

    .line 301
    .line 302
    invoke-virtual {v0}, Landroid/view/View;->getId()I

    .line 303
    .line 304
    .line 305
    move-result v0

    .line 306
    const-string v1, " from parent ViewGroup ["

    .line 307
    .line 308
    const-string v2, "], only "

    .line 309
    .line 310
    const-string v3, "Cannot remove child at index "

    .line 311
    .line 312
    invoke-static {v3, v1, p3, v0, v2}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 313
    .line 314
    .line 315
    move-result-object p3

    .line 316
    const-string v0, " children in parent. Warning: childCount may be incorrect!"

    .line 317
    .line 318
    invoke-static {p3, p0, v0}, Les2;->l(Ljava/lang/StringBuilder;ILjava/lang/String;)Ljava/lang/String;

    .line 319
    .line 320
    .line 321
    move-result-object p0

    .line 322
    invoke-direct {p2, p0, p1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 323
    .line 324
    .line 325
    throw p2

    .line 326
    :cond_a
    const-string p0, "Unable to find parentView for tag "

    .line 327
    .line 328
    invoke-static {p2, p0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 329
    .line 330
    .line 331
    move-result-object p0

    .line 332
    invoke-static {p0}, Lyt2;->b(Ljava/lang/Object;)V

    .line 333
    .line 334
    .line 335
    return-void
.end method

.method public final scheduleMountItemOnViewAttach$ReactAndroid(Lcom/facebook/react/fabric/mounting/mountitems/MountItem;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->onViewAttachMountItems:Ljava/util/Queue;

    .line 5
    .line 6
    invoke-interface {p0, p1}, Ljava/util/Queue;->add(Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final sendAccessibilityEvent(II)V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->isStopped:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    invoke-direct {p0, p1}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->getNullableViewState(I)Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    if-eqz p0, :cond_1

    .line 11
    .line 12
    invoke-virtual {p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getView()Landroid/view/View;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    goto :goto_0

    .line 17
    :cond_1
    const/4 p0, 0x0

    .line 18
    :goto_0
    if-nez p0, :cond_2

    .line 19
    .line 20
    new-instance p0, Lcom/facebook/react/bridge/ReactNoCrashSoftException;

    .line 21
    .line 22
    const-string p2, "Unable to find viewState for tag "

    .line 23
    .line 24
    const-string v0, " for sendAccessibilityEvent"

    .line 25
    .line 26
    invoke-static {p2, p1, v0}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object p1

    .line 30
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactNoCrashSoftException;-><init>(Ljava/lang/String;)V

    .line 31
    .line 32
    .line 33
    const-string p1, "SurfaceMountingManager:MissingViewState"

    .line 34
    .line 35
    invoke-static {p1, p0}, Lcom/facebook/react/bridge/ReactSoftExceptionLogger;->logSoftException(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 36
    .line 37
    .line 38
    return-void

    .line 39
    :cond_2
    invoke-virtual {p0, p2}, Landroid/view/View;->sendAccessibilityEvent(I)V

    .line 40
    .line 41
    .line 42
    return-void
.end method

.method public final declared-synchronized setJSResponder(IIZ)V
    .locals 4

    .line 1
    const-string v0, "Cannot block native responder on ["

    .line 2
    .line 3
    const-string v1, "Unable to find viewState for tag "

    .line 4
    .line 5
    monitor-enter p0

    .line 6
    :try_start_0
    invoke-static {}, Lcom/facebook/react/bridge/UiThreadUtil;->assertOnUiThread()V

    .line 7
    .line 8
    .line 9
    iget-boolean v2, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->isStopped:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 10
    .line 11
    if-eqz v2, :cond_0

    .line 12
    .line 13
    monitor-exit p0

    .line 14
    return-void

    .line 15
    :cond_0
    :try_start_1
    iget-object v2, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->jsResponderHandler:Lcom/facebook/react/touch/JSResponderHandler;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 16
    .line 17
    if-nez v2, :cond_1

    .line 18
    .line 19
    monitor-exit p0

    .line 20
    return-void

    .line 21
    :cond_1
    const/4 v3, 0x0

    .line 22
    if-nez p3, :cond_2

    .line 23
    .line 24
    :try_start_2
    invoke-virtual {v2, p2, v3}, Lcom/facebook/react/touch/JSResponderHandler;->setJSResponder(ILandroid/view/ViewParent;)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 25
    .line 26
    .line 27
    monitor-exit p0

    .line 28
    return-void

    .line 29
    :cond_2
    :try_start_3
    invoke-direct {p0, p1}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->getNullableViewState(I)Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;

    .line 30
    .line 31
    .line 32
    move-result-object p3

    .line 33
    if-eqz p3, :cond_3

    .line 34
    .line 35
    invoke-virtual {p3}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getView()Landroid/view/View;

    .line 36
    .line 37
    .line 38
    move-result-object v3

    .line 39
    :cond_3
    if-nez v3, :cond_4

    .line 40
    .line 41
    const-string p2, "SurfaceMountingManager:MissingViewState"

    .line 42
    .line 43
    new-instance p3, Lcom/facebook/react/bridge/ReactNoCrashSoftException;

    .line 44
    .line 45
    new-instance v0, Ljava/lang/StringBuilder;

    .line 46
    .line 47
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    const-string p1, " for setJSResponder"

    .line 54
    .line 55
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 56
    .line 57
    .line 58
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object p1

    .line 62
    invoke-direct {p3, p1}, Lcom/facebook/react/bridge/ReactNoCrashSoftException;-><init>(Ljava/lang/String;)V

    .line 63
    .line 64
    .line 65
    invoke-static {p2, p3}, Lcom/facebook/react/bridge/ReactSoftExceptionLogger;->logSoftException(Ljava/lang/String;Ljava/lang/Throwable;)V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 66
    .line 67
    .line 68
    monitor-exit p0

    .line 69
    return-void

    .line 70
    :cond_4
    if-eq p2, p1, :cond_5

    .line 71
    .line 72
    :try_start_4
    instance-of v1, v3, Landroid/view/ViewParent;

    .line 73
    .line 74
    if-eqz v1, :cond_5

    .line 75
    .line 76
    check-cast v3, Landroid/view/ViewParent;

    .line 77
    .line 78
    invoke-virtual {v2, p2, v3}, Lcom/facebook/react/touch/JSResponderHandler;->setJSResponder(ILandroid/view/ViewParent;)V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 79
    .line 80
    .line 81
    monitor-exit p0

    .line 82
    return-void

    .line 83
    :cond_5
    :try_start_5
    invoke-virtual {p3}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->isRoot()Z

    .line 84
    .line 85
    .line 86
    move-result p3

    .line 87
    if-eqz p3, :cond_6

    .line 88
    .line 89
    new-instance p3, Ljava/lang/StringBuilder;

    .line 90
    .line 91
    invoke-direct {p3, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 92
    .line 93
    .line 94
    invoke-virtual {p3, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 95
    .line 96
    .line 97
    const-string p1, "] that is a root view"

    .line 98
    .line 99
    invoke-virtual {p3, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 100
    .line 101
    .line 102
    invoke-virtual {p3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 103
    .line 104
    .line 105
    move-result-object p1

    .line 106
    invoke-static {p1}, Lcom/facebook/react/bridge/SoftAssertions;->assertUnreachable(Ljava/lang/String;)V

    .line 107
    .line 108
    .line 109
    :cond_6
    invoke-virtual {v3}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 110
    .line 111
    .line 112
    move-result-object p1

    .line 113
    invoke-virtual {v2, p2, p1}, Lcom/facebook/react/touch/JSResponderHandler;->setJSResponder(ILandroid/view/ViewParent;)V
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_0

    .line 114
    .line 115
    .line 116
    monitor-exit p0

    .line 117
    return-void

    .line 118
    :goto_0
    :try_start_6
    monitor-exit p0
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_0

    .line 119
    throw p1

    .line 120
    :catchall_0
    move-exception p1

    .line 121
    goto :goto_0
.end method

.method public final stopSurface()V
    .locals 15

    .line 1
    sget-object v0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->TAG:Ljava/lang/String;

    .line 2
    .line 3
    iget v1, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->surfaceId:I

    .line 4
    .line 5
    new-instance v2, Ljava/lang/StringBuilder;

    .line 6
    .line 7
    const-string v3, "Stopping surface ["

    .line 8
    .line 9
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 10
    .line 11
    .line 12
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 13
    .line 14
    .line 15
    const-string v1, "]"

    .line 16
    .line 17
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 18
    .line 19
    .line 20
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object v1

    .line 24
    invoke-static {v0, v1}, Lgq0;->g(Ljava/lang/String;Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    iget-boolean v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->isStopped:Z

    .line 28
    .line 29
    if-eqz v0, :cond_0

    .line 30
    .line 31
    return-void

    .line 32
    :cond_0
    const/4 v0, 0x1

    .line 33
    iput-boolean v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->isStopped:Z

    .line 34
    .line 35
    iget-object v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->registryLock:Ljava/util/concurrent/locks/ReentrantReadWriteLock;

    .line 36
    .line 37
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->readLock()Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;

    .line 38
    .line 39
    .line 40
    move-result-object v0

    .line 41
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->lock()V

    .line 42
    .line 43
    .line 44
    :try_start_0
    iget-object v1, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->tagToViewState:Lau1;

    .line 45
    .line 46
    iget-object v2, v1, Lau1;->c:[Ljava/lang/Object;

    .line 47
    .line 48
    iget-object v1, v1, Lau1;->a:[J

    .line 49
    .line 50
    array-length v3, v1

    .line 51
    add-int/lit8 v3, v3, -0x2

    .line 52
    .line 53
    if-ltz v3, :cond_6

    .line 54
    .line 55
    const/4 v4, 0x0

    .line 56
    move v5, v4

    .line 57
    :goto_0
    aget-wide v6, v1, v5

    .line 58
    .line 59
    not-long v8, v6

    .line 60
    const/4 v10, 0x7

    .line 61
    shl-long/2addr v8, v10

    .line 62
    and-long/2addr v8, v6

    .line 63
    const-wide v10, -0x7f7f7f7f7f7f7f80L    # -2.937446524422997E-306

    .line 64
    .line 65
    .line 66
    .line 67
    .line 68
    and-long/2addr v8, v10

    .line 69
    cmp-long v8, v8, v10

    .line 70
    .line 71
    if-eqz v8, :cond_5

    .line 72
    .line 73
    sub-int v8, v5, v3

    .line 74
    .line 75
    not-int v8, v8

    .line 76
    ushr-int/lit8 v8, v8, 0x1f

    .line 77
    .line 78
    const/16 v9, 0x8

    .line 79
    .line 80
    rsub-int/lit8 v8, v8, 0x8

    .line 81
    .line 82
    move v10, v4

    .line 83
    :goto_1
    if-ge v10, v8, :cond_4

    .line 84
    .line 85
    const-wide/16 v11, 0xff

    .line 86
    .line 87
    and-long/2addr v11, v6

    .line 88
    const-wide/16 v13, 0x80

    .line 89
    .line 90
    cmp-long v11, v11, v13

    .line 91
    .line 92
    if-gez v11, :cond_3

    .line 93
    .line 94
    shl-int/lit8 v11, v5, 0x3

    .line 95
    .line 96
    add-int/2addr v11, v10

    .line 97
    aget-object v11, v2, v11

    .line 98
    .line 99
    check-cast v11, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;

    .line 100
    .line 101
    invoke-virtual {v11}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getStateWrapper()Lcom/facebook/react/uimanager/StateWrapper;

    .line 102
    .line 103
    .line 104
    move-result-object v12

    .line 105
    if-eqz v12, :cond_1

    .line 106
    .line 107
    invoke-interface {v12}, Lcom/facebook/react/uimanager/StateWrapper;->destroyState()V

    .line 108
    .line 109
    .line 110
    :cond_1
    const/4 v12, 0x0

    .line 111
    invoke-virtual {v11, v12}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->setStateWrapper(Lcom/facebook/react/uimanager/StateWrapper;)V

    .line 112
    .line 113
    .line 114
    invoke-virtual {v11}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getEventEmitter()Lcom/facebook/react/fabric/events/EventEmitterWrapper;

    .line 115
    .line 116
    .line 117
    move-result-object v13

    .line 118
    if-eqz v13, :cond_2

    .line 119
    .line 120
    invoke-virtual {v13}, Lcom/facebook/react/fabric/events/EventEmitterWrapper;->destroy()V

    .line 121
    .line 122
    .line 123
    :cond_2
    invoke-virtual {v11, v12}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->setEventEmitter(Lcom/facebook/react/fabric/events/EventEmitterWrapper;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 124
    .line 125
    .line 126
    :cond_3
    shr-long/2addr v6, v9

    .line 127
    add-int/lit8 v10, v10, 0x1

    .line 128
    .line 129
    goto :goto_1

    .line 130
    :cond_4
    if-ne v8, v9, :cond_6

    .line 131
    .line 132
    :cond_5
    if-eq v5, v3, :cond_6

    .line 133
    .line 134
    add-int/lit8 v5, v5, 0x1

    .line 135
    .line 136
    goto :goto_0

    .line 137
    :cond_6
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 138
    .line 139
    .line 140
    new-instance v0, Lpm2;

    .line 141
    .line 142
    const/4 v1, 0x6

    .line 143
    invoke-direct {v0, p0, v1}, Lpm2;-><init>(Ljava/lang/Object;B)V

    .line 144
    .line 145
    .line 146
    invoke-static {}, Lcom/facebook/react/bridge/UiThreadUtil;->isOnUiThread()Z

    .line 147
    .line 148
    .line 149
    move-result p0

    .line 150
    if-eqz p0, :cond_7

    .line 151
    .line 152
    invoke-virtual {v0}, Lpm2;->run()V

    .line 153
    .line 154
    .line 155
    return-void

    .line 156
    :cond_7
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 157
    .line 158
    .line 159
    return-void

    .line 160
    :catchall_0
    move-exception p0

    .line 161
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 162
    .line 163
    .line 164
    throw p0
.end method

.method public final storeSynchronousMountPropsOverride(ILcom/facebook/react/bridge/ReadableMap;)V
    .locals 3

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->overrideBySynchronousMountPropsAtMountingAndroid()Z

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    if-eqz v0, :cond_2

    .line 9
    .line 10
    sget-object v0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->Companion:Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;

    .line 11
    .line 12
    invoke-static {v0, p2}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;->access$getAnimatedPropsMap(Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;Lcom/facebook/react/bridge/ReadableMap;)Ljava/util/Map;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    iget-object v2, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->tagToSynchronousMountProps:Lvn2;

    .line 17
    .line 18
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    invoke-static {v2, p1}, Lwi3;->a(Lvn2;I)Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object v2

    .line 25
    check-cast v2, Ljava/util/Map;

    .line 26
    .line 27
    if-nez v2, :cond_0

    .line 28
    .line 29
    new-instance v2, Ljava/util/LinkedHashMap;

    .line 30
    .line 31
    invoke-direct {v2}, Ljava/util/LinkedHashMap;-><init>()V

    .line 32
    .line 33
    .line 34
    :cond_0
    invoke-static {v0, p2, v2}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;->access$clearAnimatedNullPropsMapKeys(Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$Companion;Lcom/facebook/react/bridge/ReadableMap;Ljava/util/Map;)V

    .line 35
    .line 36
    .line 37
    invoke-interface {v2, v1}, Ljava/util/Map;->putAll(Ljava/util/Map;)V

    .line 38
    .line 39
    .line 40
    invoke-interface {v2}, Ljava/util/Map;->isEmpty()Z

    .line 41
    .line 42
    .line 43
    move-result p2

    .line 44
    iget-object p0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->tagToSynchronousMountProps:Lvn2;

    .line 45
    .line 46
    if-eqz p2, :cond_1

    .line 47
    .line 48
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 49
    .line 50
    .line 51
    iget-object p2, p0, Lvn2;->X:[I

    .line 52
    .line 53
    iget v0, p0, Lvn2;->Z:I

    .line 54
    .line 55
    invoke-static {v0, p1, p2}, Lag1;->c(II[I)I

    .line 56
    .line 57
    .line 58
    move-result p1

    .line 59
    if-ltz p1, :cond_2

    .line 60
    .line 61
    iget-object p2, p0, Lvn2;->Y:[Ljava/lang/Object;

    .line 62
    .line 63
    aget-object v0, p2, p1

    .line 64
    .line 65
    sget-object v1, Lwi3;->c:Ljava/lang/Object;

    .line 66
    .line 67
    if-eq v0, v1, :cond_2

    .line 68
    .line 69
    aput-object v1, p2, p1

    .line 70
    .line 71
    const/4 p1, 0x1

    .line 72
    iput-boolean p1, p0, Lvn2;->W:Z

    .line 73
    .line 74
    return-void

    .line 75
    :cond_1
    invoke-static {p0, p1, v2}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManagerKt;->access$set(Lvn2;ILjava/lang/Object;)V

    .line 76
    .line 77
    .line 78
    :cond_2
    return-void
.end method

.method public final sweepActiveTouchForTag(I)V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->viewsWithActiveTouches:Ljava/util/Set;

    .line 2
    .line 3
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    invoke-interface {v0, v1}, Ljava/util/Set;->remove(Ljava/lang/Object;)Z

    .line 8
    .line 9
    .line 10
    iget-object v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->viewsToDeleteAfterTouchFinishes:Ljava/util/Set;

    .line 11
    .line 12
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    invoke-interface {v0, v1}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    if-eqz v0, :cond_0

    .line 21
    .line 22
    iget-object v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->viewsToDeleteAfterTouchFinishes:Ljava/util/Set;

    .line 23
    .line 24
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 25
    .line 26
    .line 27
    move-result-object v1

    .line 28
    invoke-interface {v0, v1}, Ljava/util/Set;->remove(Ljava/lang/Object;)Z

    .line 29
    .line 30
    .line 31
    invoke-virtual {p0, p1}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->deleteView(I)V

    .line 32
    .line 33
    .line 34
    :cond_0
    return-void
.end method

.method public final updateEventEmitter$ReactAndroid(ILcom/facebook/react/fabric/events/EventEmitterWrapper;)V
    .locals 12

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {}, Lcom/facebook/react/bridge/UiThreadUtil;->assertOnUiThread()V

    .line 5
    .line 6
    .line 7
    iget-boolean v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->isStopped:Z

    .line 8
    .line 9
    if-nez v0, :cond_5

    .line 10
    .line 11
    iget-object v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->registryLock:Ljava/util/concurrent/locks/ReentrantReadWriteLock;

    .line 12
    .line 13
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->readLock()Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->getWriteHoldCount()I

    .line 18
    .line 19
    .line 20
    move-result v2

    .line 21
    const/4 v3, 0x0

    .line 22
    if-nez v2, :cond_0

    .line 23
    .line 24
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->getReadHoldCount()I

    .line 25
    .line 26
    .line 27
    move-result v2

    .line 28
    goto :goto_0

    .line 29
    :cond_0
    move v2, v3

    .line 30
    :goto_0
    move v4, v3

    .line 31
    :goto_1
    if-ge v4, v2, :cond_1

    .line 32
    .line 33
    invoke-virtual {v1}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 34
    .line 35
    .line 36
    add-int/lit8 v4, v4, 0x1

    .line 37
    .line 38
    goto :goto_1

    .line 39
    :cond_1
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->writeLock()Ljava/util/concurrent/locks/ReentrantReadWriteLock$WriteLock;

    .line 40
    .line 41
    .line 42
    move-result-object v4

    .line 43
    invoke-virtual {v4}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$WriteLock;->lock()V

    .line 44
    .line 45
    .line 46
    :try_start_0
    iget-object p0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->tagToViewState:Lau1;

    .line 47
    .line 48
    invoke-virtual {p0, p1}, Lau1;->c(I)Ljava/lang/Object;

    .line 49
    .line 50
    .line 51
    move-result-object v0

    .line 52
    if-nez v0, :cond_2

    .line 53
    .line 54
    new-instance v5, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;

    .line 55
    .line 56
    const/16 v10, 0xe

    .line 57
    .line 58
    const/4 v11, 0x0

    .line 59
    const/4 v7, 0x0

    .line 60
    const/4 v8, 0x0

    .line 61
    const/4 v9, 0x0

    .line 62
    move v6, p1

    .line 63
    invoke-direct/range {v5 .. v11}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;-><init>(ILandroid/view/View;Lcom/facebook/react/uimanager/ViewManager;ZILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 64
    .line 65
    .line 66
    invoke-virtual {p0, v6, v5}, Lau1;->f(ILjava/lang/Object;)V

    .line 67
    .line 68
    .line 69
    move-object v0, v5

    .line 70
    :cond_2
    move-object p0, v0

    .line 71
    check-cast p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 72
    .line 73
    :goto_2
    if-ge v3, v2, :cond_3

    .line 74
    .line 75
    invoke-virtual {v1}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->lock()V

    .line 76
    .line 77
    .line 78
    add-int/lit8 v3, v3, 0x1

    .line 79
    .line 80
    goto :goto_2

    .line 81
    :cond_3
    invoke-virtual {v4}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$WriteLock;->unlock()V

    .line 82
    .line 83
    .line 84
    invoke-virtual {p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getEventEmitter()Lcom/facebook/react/fabric/events/EventEmitterWrapper;

    .line 85
    .line 86
    .line 87
    move-result-object p1

    .line 88
    monitor-enter p0

    .line 89
    :try_start_1
    invoke-virtual {p0, p2}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->setEventEmitter(Lcom/facebook/react/fabric/events/EventEmitterWrapper;)V

    .line 90
    .line 91
    .line 92
    invoke-virtual {p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getPendingEventQueue()Ljava/util/Queue;

    .line 93
    .line 94
    .line 95
    move-result-object v0

    .line 96
    if-eqz v0, :cond_4

    .line 97
    .line 98
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 99
    .line 100
    .line 101
    move-result-object v0

    .line 102
    :goto_3
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 103
    .line 104
    .line 105
    move-result v1

    .line 106
    if-eqz v1, :cond_4

    .line 107
    .line 108
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 109
    .line 110
    .line 111
    move-result-object v1

    .line 112
    check-cast v1, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$PendingViewEvent;

    .line 113
    .line 114
    invoke-virtual {v1, p2}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$PendingViewEvent;->dispatch(Lcom/facebook/react/fabric/events/EventEmitterWrapper;)V

    .line 115
    .line 116
    .line 117
    goto :goto_3

    .line 118
    :cond_4
    const/4 v0, 0x0

    .line 119
    invoke-virtual {p0, v0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->setPendingEventQueue(Ljava/util/Queue;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 120
    .line 121
    .line 122
    monitor-exit p0

    .line 123
    invoke-static {p1, p2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 124
    .line 125
    .line 126
    move-result p0

    .line 127
    if-nez p0, :cond_5

    .line 128
    .line 129
    if-eqz p1, :cond_5

    .line 130
    .line 131
    invoke-virtual {p1}, Lcom/facebook/react/fabric/events/EventEmitterWrapper;->destroy()V

    .line 132
    .line 133
    .line 134
    :cond_5
    return-void

    .line 135
    :catchall_0
    move-exception v0

    .line 136
    move-object p1, v0

    .line 137
    monitor-exit p0

    .line 138
    throw p1

    .line 139
    :catchall_1
    move-exception v0

    .line 140
    move-object p0, v0

    .line 141
    :goto_4
    if-ge v3, v2, :cond_6

    .line 142
    .line 143
    invoke-virtual {v1}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->lock()V

    .line 144
    .line 145
    .line 146
    add-int/lit8 v3, v3, 0x1

    .line 147
    .line 148
    goto :goto_4

    .line 149
    :cond_6
    invoke-virtual {v4}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$WriteLock;->unlock()V

    .line 150
    .line 151
    .line 152
    throw p0
.end method

.method public final updateLayout(IIIIIIII)V
    .locals 6

    .line 1
    iget-boolean v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->isStopped:Z

    .line 2
    .line 3
    if-nez v0, :cond_9

    .line 4
    .line 5
    invoke-direct {p0, p1}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->getNullableViewState(I)Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    const-string v1, " for updateLayout"

    .line 10
    .line 11
    const-string v2, "Unable to find viewState for tag "

    .line 12
    .line 13
    const-string v3, "SurfaceMountingManager:MissingViewState"

    .line 14
    .line 15
    if-nez v0, :cond_0

    .line 16
    .line 17
    new-instance p0, Lcom/facebook/react/bridge/ReactNoCrashSoftException;

    .line 18
    .line 19
    invoke-static {v2, p1, v1}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object p1

    .line 23
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactNoCrashSoftException;-><init>(Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    invoke-static {v3, p0}, Lcom/facebook/react/bridge/ReactSoftExceptionLogger;->logSoftException(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 27
    .line 28
    .line 29
    return-void

    .line 30
    :cond_0
    invoke-virtual {v0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->isRoot()Z

    .line 31
    .line 32
    .line 33
    move-result p1

    .line 34
    if-nez p1, :cond_9

    .line 35
    .line 36
    invoke-virtual {v0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getView()Landroid/view/View;

    .line 37
    .line 38
    .line 39
    move-result-object p1

    .line 40
    if-eqz p1, :cond_9

    .line 41
    .line 42
    const/4 v0, 0x0

    .line 43
    const/4 v4, 0x1

    .line 44
    if-eq p8, v4, :cond_1

    .line 45
    .line 46
    const/4 v5, 0x2

    .line 47
    if-eq p8, v5, :cond_2

    .line 48
    .line 49
    move v4, v5

    .line 50
    goto :goto_0

    .line 51
    :cond_1
    move v4, v0

    .line 52
    :cond_2
    :goto_0
    invoke-virtual {p1, v4}, Landroid/view/View;->setLayoutDirection(I)V

    .line 53
    .line 54
    .line 55
    const/high16 p8, 0x40000000    # 2.0f

    .line 56
    .line 57
    invoke-static {p5, p8}, Landroid/view/View$MeasureSpec;->makeMeasureSpec(II)I

    .line 58
    .line 59
    .line 60
    move-result v4

    .line 61
    invoke-static {p6, p8}, Landroid/view/View$MeasureSpec;->makeMeasureSpec(II)I

    .line 62
    .line 63
    .line 64
    move-result p8

    .line 65
    invoke-virtual {p1, v4, p8}, Landroid/view/View;->measure(II)V

    .line 66
    .line 67
    .line 68
    invoke-virtual {p1}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 69
    .line 70
    .line 71
    move-result-object p8

    .line 72
    instance-of v4, p8, Lcom/facebook/react/uimanager/RootView;

    .line 73
    .line 74
    if-eqz v4, :cond_3

    .line 75
    .line 76
    invoke-interface {p8}, Landroid/view/ViewParent;->requestLayout()V

    .line 77
    .line 78
    .line 79
    :cond_3
    invoke-direct {p0, p2}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->getNullableViewState(I)Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;

    .line 80
    .line 81
    .line 82
    move-result-object p0

    .line 83
    if-nez p0, :cond_4

    .line 84
    .line 85
    new-instance p0, Lcom/facebook/react/bridge/ReactNoCrashSoftException;

    .line 86
    .line 87
    invoke-static {v2, p2, v1}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 88
    .line 89
    .line 90
    move-result-object p2

    .line 91
    invoke-direct {p0, p2}, Lcom/facebook/react/bridge/ReactNoCrashSoftException;-><init>(Ljava/lang/String;)V

    .line 92
    .line 93
    .line 94
    invoke-static {v3, p0}, Lcom/facebook/react/bridge/ReactSoftExceptionLogger;->logSoftException(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 95
    .line 96
    .line 97
    goto :goto_1

    .line 98
    :cond_4
    invoke-virtual {p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getViewManager()Lcom/facebook/react/uimanager/ViewManager;

    .line 99
    .line 100
    .line 101
    move-result-object p2

    .line 102
    if-eqz p2, :cond_5

    .line 103
    .line 104
    invoke-virtual {p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getViewManager()Lcom/facebook/react/uimanager/ViewManager;

    .line 105
    .line 106
    .line 107
    move-result-object p0

    .line 108
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 109
    .line 110
    .line 111
    check-cast p0, Lcom/facebook/react/uimanager/IViewGroupManager;

    .line 112
    .line 113
    goto :goto_2

    .line 114
    :cond_5
    :goto_1
    const/4 p0, 0x0

    .line 115
    :goto_2
    if-eqz p0, :cond_6

    .line 116
    .line 117
    invoke-interface {p0}, Lcom/facebook/react/uimanager/IViewManagerWithChildren;->needsCustomLayoutForChildren()Z

    .line 118
    .line 119
    .line 120
    move-result p0

    .line 121
    if-nez p0, :cond_7

    .line 122
    .line 123
    :cond_6
    add-int/2addr p5, p3

    .line 124
    add-int/2addr p6, p4

    .line 125
    invoke-virtual {p1, p3, p4, p5, p6}, Landroid/view/View;->layout(IIII)V

    .line 126
    .line 127
    .line 128
    :cond_7
    if-nez p7, :cond_8

    .line 129
    .line 130
    const/4 v0, 0x4

    .line 131
    :cond_8
    invoke-virtual {p1}, Landroid/view/View;->getVisibility()I

    .line 132
    .line 133
    .line 134
    move-result p0

    .line 135
    if-eq p0, v0, :cond_9

    .line 136
    .line 137
    invoke-virtual {p1, v0}, Landroid/view/View;->setVisibility(I)V

    .line 138
    .line 139
    .line 140
    :cond_9
    return-void
.end method

.method public final updateOverflowInset(IIIII)V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->isStopped:Z

    .line 2
    .line 3
    if-nez v0, :cond_1

    .line 4
    .line 5
    invoke-direct {p0, p1}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->getNullableViewState(I)Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    if-nez p0, :cond_0

    .line 10
    .line 11
    new-instance p0, Lcom/facebook/react/bridge/ReactNoCrashSoftException;

    .line 12
    .line 13
    const-string p2, "Unable to find viewState for tag "

    .line 14
    .line 15
    const-string p3, " for updateOverflowInset"

    .line 16
    .line 17
    invoke-static {p2, p1, p3}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactNoCrashSoftException;-><init>(Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    const-string p1, "SurfaceMountingManager:MissingViewState"

    .line 25
    .line 26
    invoke-static {p1, p0}, Lcom/facebook/react/bridge/ReactSoftExceptionLogger;->logSoftException(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 27
    .line 28
    .line 29
    return-void

    .line 30
    :cond_0
    invoke-virtual {p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->isRoot()Z

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    if-nez v0, :cond_1

    .line 35
    .line 36
    invoke-virtual {p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getView()Landroid/view/View;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    if-eqz p0, :cond_2

    .line 41
    .line 42
    instance-of p1, p0, Lcom/facebook/react/uimanager/ReactOverflowViewWithInset;

    .line 43
    .line 44
    if-eqz p1, :cond_1

    .line 45
    .line 46
    check-cast p0, Lcom/facebook/react/uimanager/ReactOverflowViewWithInset;

    .line 47
    .line 48
    invoke-interface {p0, p2, p3, p4, p5}, Lcom/facebook/react/uimanager/ReactOverflowViewWithInset;->setOverflowInset(IIII)V

    .line 49
    .line 50
    .line 51
    :cond_1
    return-void

    .line 52
    :cond_2
    const-string p0, "Unable to find View for tag: "

    .line 53
    .line 54
    invoke-static {p1, p0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 55
    .line 56
    .line 57
    move-result-object p0

    .line 58
    invoke-static {p0}, Lyt2;->b(Ljava/lang/Object;)V

    .line 59
    .line 60
    .line 61
    return-void
.end method

.method public final updatePadding(IIIII)V
    .locals 7

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/UiThreadUtil;->assertOnUiThread()V

    .line 2
    .line 3
    .line 4
    iget-boolean v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->isStopped:Z

    .line 5
    .line 6
    if-nez v0, :cond_1

    .line 7
    .line 8
    invoke-direct {p0, p1}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->getNullableViewState(I)Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    if-nez p0, :cond_0

    .line 13
    .line 14
    new-instance p0, Lcom/facebook/react/bridge/ReactNoCrashSoftException;

    .line 15
    .line 16
    const-string p2, "Unable to find viewState for tag "

    .line 17
    .line 18
    const-string p3, " for updatePadding"

    .line 19
    .line 20
    invoke-static {p2, p1, p3}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object p1

    .line 24
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactNoCrashSoftException;-><init>(Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    const-string p1, "SurfaceMountingManager:MissingViewState"

    .line 28
    .line 29
    invoke-static {p1, p0}, Lcom/facebook/react/bridge/ReactSoftExceptionLogger;->logSoftException(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 30
    .line 31
    .line 32
    return-void

    .line 33
    :cond_0
    invoke-virtual {p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->isRoot()Z

    .line 34
    .line 35
    .line 36
    move-result v0

    .line 37
    if-eqz v0, :cond_2

    .line 38
    .line 39
    :cond_1
    return-void

    .line 40
    :cond_2
    invoke-virtual {p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getView()Landroid/view/View;

    .line 41
    .line 42
    .line 43
    move-result-object v2

    .line 44
    if-eqz v2, :cond_4

    .line 45
    .line 46
    invoke-virtual {p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getViewManager()Lcom/facebook/react/uimanager/ViewManager;

    .line 47
    .line 48
    .line 49
    move-result-object v1

    .line 50
    if-eqz v1, :cond_3

    .line 51
    .line 52
    move v3, p2

    .line 53
    move v4, p3

    .line 54
    move v5, p4

    .line 55
    move v6, p5

    .line 56
    invoke-virtual/range {v1 .. v6}, Lcom/facebook/react/uimanager/ViewManager;->setPadding(Landroid/view/View;IIII)V

    .line 57
    .line 58
    .line 59
    return-void

    .line 60
    :cond_3
    const-string p1, "Unable to find ViewManager for view: "

    .line 61
    .line 62
    invoke-static {p0, p1}, Lw41;->c(Ljava/lang/Object;Ljava/lang/String;)V

    .line 63
    .line 64
    .line 65
    return-void

    .line 66
    :cond_4
    const-string p0, "Unable to find View for tag: "

    .line 67
    .line 68
    invoke-static {p1, p0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 69
    .line 70
    .line 71
    move-result-object p0

    .line 72
    invoke-static {p0}, Lyt2;->b(Ljava/lang/Object;)V

    .line 73
    .line 74
    .line 75
    return-void
.end method

.method public final updateProps(ILcom/facebook/react/bridge/ReadableMap;)V
    .locals 1

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    const/4 v0, 0x0

    .line 120
    invoke-direct {p0, p1, p2, v0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->updateProps(ILcom/facebook/react/bridge/ReadableMap;Z)V

    return-void
.end method

.method public final updatePropsSynchronously(ILcom/facebook/react/bridge/ReadableMap;)V
    .locals 1

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x1

    .line 5
    invoke-direct {p0, p1, p2, v0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->updateProps(ILcom/facebook/react/bridge/ReadableMap;Z)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public final updateState(ILcom/facebook/react/uimanager/StateWrapper;)V
    .locals 2

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/UiThreadUtil;->assertOnUiThread()V

    .line 2
    .line 3
    .line 4
    iget-boolean v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->isStopped:Z

    .line 5
    .line 6
    if-nez v0, :cond_2

    .line 7
    .line 8
    invoke-direct {p0, p1}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->getNullableViewState(I)Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    if-nez p0, :cond_0

    .line 13
    .line 14
    new-instance p0, Lcom/facebook/react/bridge/ReactNoCrashSoftException;

    .line 15
    .line 16
    const-string p2, "Unable to find viewState for tag "

    .line 17
    .line 18
    const-string v0, " for updateState"

    .line 19
    .line 20
    invoke-static {p2, p1, v0}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object p1

    .line 24
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactNoCrashSoftException;-><init>(Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    const-string p1, "SurfaceMountingManager:MissingViewState"

    .line 28
    .line 29
    invoke-static {p1, p0}, Lcom/facebook/react/bridge/ReactSoftExceptionLogger;->logSoftException(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 30
    .line 31
    .line 32
    return-void

    .line 33
    :cond_0
    invoke-virtual {p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getStateWrapper()Lcom/facebook/react/uimanager/StateWrapper;

    .line 34
    .line 35
    .line 36
    move-result-object v0

    .line 37
    invoke-virtual {p0, p2}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->setStateWrapper(Lcom/facebook/react/uimanager/StateWrapper;)V

    .line 38
    .line 39
    .line 40
    invoke-virtual {p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getViewManager()Lcom/facebook/react/uimanager/ViewManager;

    .line 41
    .line 42
    .line 43
    move-result-object v1

    .line 44
    if-eqz v1, :cond_4

    .line 45
    .line 46
    invoke-virtual {p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getView()Landroid/view/View;

    .line 47
    .line 48
    .line 49
    move-result-object p1

    .line 50
    if-eqz p1, :cond_3

    .line 51
    .line 52
    invoke-virtual {p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->getCurrentProps()Lcom/facebook/react/uimanager/ReactStylesDiffMap;

    .line 53
    .line 54
    .line 55
    move-result-object p0

    .line 56
    invoke-virtual {v1, p1, p0, p2}, Lcom/facebook/react/uimanager/ViewManager;->updateState(Landroid/view/View;Lcom/facebook/react/uimanager/ReactStylesDiffMap;Lcom/facebook/react/uimanager/StateWrapper;)Ljava/lang/Object;

    .line 57
    .line 58
    .line 59
    move-result-object p0

    .line 60
    if-eqz p0, :cond_1

    .line 61
    .line 62
    invoke-virtual {v1, p1, p0}, Lcom/facebook/react/uimanager/ViewManager;->updateExtraData(Landroid/view/View;Ljava/lang/Object;)V

    .line 63
    .line 64
    .line 65
    :cond_1
    if-eqz v0, :cond_2

    .line 66
    .line 67
    invoke-interface {v0}, Lcom/facebook/react/uimanager/StateWrapper;->destroyState()V

    .line 68
    .line 69
    .line 70
    :cond_2
    return-void

    .line 71
    :cond_3
    const-string p0, "Required value was null."

    .line 72
    .line 73
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 74
    .line 75
    .line 76
    return-void

    .line 77
    :cond_4
    const-string p0, "Unable to find ViewManager for tag: "

    .line 78
    .line 79
    invoke-static {p1, p0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 80
    .line 81
    .line 82
    move-result-object p0

    .line 83
    invoke-static {p0}, Lyt2;->b(Ljava/lang/Object;)V

    .line 84
    .line 85
    .line 86
    return-void
.end method
