.class public final Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$HostGesture;,
        Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$PendingAttach;
    }
.end annotation


# instance fields
.field private final activeCallbacks:Ljava/util/LinkedHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/LinkedHashMap<",
            "Landroid/view/View;",
            "Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;",
            ">;"
        }
    .end annotation
.end field

.field private final deepestCallbacks:Ljava/util/LinkedHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/LinkedHashMap<",
            "Landroid/view/View;",
            "Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;",
            ">;"
        }
    .end annotation
.end field

.field private final detachActions:Ljava/util/HashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/HashMap<",
            "Ljava/lang/String;",
            "Ljava/lang/Runnable;",
            ">;"
        }
    .end annotation
.end field

.field private extraWindowBridge:Lcom/swmansion/reanimated/pseudoSelectors/ExtraWindowObserverBridge;

.field private final fabricUIManager:Lcom/facebook/react/fabric/FabricUIManager;

.field private final focusDetachActions:Ljava/util/HashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/HashMap<",
            "Ljava/lang/String;",
            "Ljava/lang/Runnable;",
            ">;"
        }
    .end annotation
.end field

.field private final gestureByHost:Ljava/util/HashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/HashMap<",
            "Landroid/view/View;",
            "Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$HostGesture;",
            ">;"
        }
    .end annotation
.end field

.field private final hover:Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;

.field private final mountListener:Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$mountListener$1;

.field private mountListenerRegistered:Z

.field private final pendingAttaches:Ljava/util/LinkedHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/LinkedHashMap<",
            "Ljava/lang/String;",
            "Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$PendingAttach;",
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

.field private final touchHostRefs:Ljava/util/HashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/HashMap<",
            "Landroid/view/View;",
            "Ljava/lang/Integer;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>(Lcom/facebook/react/fabric/FabricUIManager;Ljava/lang/ref/WeakReference;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/facebook/react/fabric/FabricUIManager;",
            "Ljava/lang/ref/WeakReference<",
            "Lcom/facebook/react/bridge/ReactApplicationContext;",
            ">;)V"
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
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->fabricUIManager:Lcom/facebook/react/fabric/FabricUIManager;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->reactContext:Ljava/lang/ref/WeakReference;

    .line 13
    .line 14
    new-instance p1, Ljava/util/HashMap;

    .line 15
    .line 16
    invoke-direct {p1}, Ljava/util/HashMap;-><init>()V

    .line 17
    .line 18
    .line 19
    iput-object p1, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->detachActions:Ljava/util/HashMap;

    .line 20
    .line 21
    new-instance p1, Ljava/util/HashMap;

    .line 22
    .line 23
    invoke-direct {p1}, Ljava/util/HashMap;-><init>()V

    .line 24
    .line 25
    .line 26
    iput-object p1, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->focusDetachActions:Ljava/util/HashMap;

    .line 27
    .line 28
    new-instance p1, Ljava/util/LinkedHashMap;

    .line 29
    .line 30
    invoke-direct {p1}, Ljava/util/LinkedHashMap;-><init>()V

    .line 31
    .line 32
    .line 33
    iput-object p1, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->activeCallbacks:Ljava/util/LinkedHashMap;

    .line 34
    .line 35
    new-instance p1, Ljava/util/LinkedHashMap;

    .line 36
    .line 37
    invoke-direct {p1}, Ljava/util/LinkedHashMap;-><init>()V

    .line 38
    .line 39
    .line 40
    iput-object p1, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->deepestCallbacks:Ljava/util/LinkedHashMap;

    .line 41
    .line 42
    new-instance p1, Ljava/util/HashMap;

    .line 43
    .line 44
    invoke-direct {p1}, Ljava/util/HashMap;-><init>()V

    .line 45
    .line 46
    .line 47
    iput-object p1, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->touchHostRefs:Ljava/util/HashMap;

    .line 48
    .line 49
    new-instance p1, Ljava/util/HashMap;

    .line 50
    .line 51
    invoke-direct {p1}, Ljava/util/HashMap;-><init>()V

    .line 52
    .line 53
    .line 54
    iput-object p1, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->gestureByHost:Ljava/util/HashMap;

    .line 55
    .line 56
    new-instance p1, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;

    .line 57
    .line 58
    new-instance p2, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$hover$1;

    .line 59
    .line 60
    invoke-direct {p2, p0}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$hover$1;-><init>(Ljava/lang/Object;)V

    .line 61
    .line 62
    .line 63
    invoke-direct {p1, p2}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;-><init>(Lkotlin/jvm/functions/Function2;)V

    .line 64
    .line 65
    .line 66
    iput-object p1, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->hover:Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;

    .line 67
    .line 68
    new-instance p1, Lj72;

    .line 69
    .line 70
    const/4 p2, 0x1

    .line 71
    invoke-direct {p1, p0, p2}, Lj72;-><init>(Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;B)V

    .line 72
    .line 73
    .line 74
    invoke-static {p1}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 75
    .line 76
    .line 77
    new-instance p1, Ljava/util/LinkedHashMap;

    .line 78
    .line 79
    invoke-direct {p1}, Ljava/util/LinkedHashMap;-><init>()V

    .line 80
    .line 81
    .line 82
    iput-object p1, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->pendingAttaches:Ljava/util/LinkedHashMap;

    .line 83
    .line 84
    new-instance p1, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$mountListener$1;

    .line 85
    .line 86
    invoke-direct {p1, p0}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$mountListener$1;-><init>(Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;)V

    .line 87
    .line 88
    .line 89
    iput-object p1, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->mountListener:Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$mountListener$1;

    .line 90
    .line 91
    return-void
.end method

.method private static final _init_$lambda$0(Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->reactContext:Ljava/lang/ref/WeakReference;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 8
    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    new-instance v1, Lcom/swmansion/reanimated/pseudoSelectors/ExtraWindowObserverBridge;

    .line 12
    .line 13
    iget-object v2, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->hover:Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;

    .line 14
    .line 15
    invoke-direct {v1, v0, v2}, Lcom/swmansion/reanimated/pseudoSelectors/ExtraWindowObserverBridge;-><init>(Lcom/facebook/react/bridge/ReactContext;Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {v1}, Lcom/swmansion/reanimated/pseudoSelectors/ExtraWindowObserverBridge;->install()V

    .line 19
    .line 20
    .line 21
    iput-object v1, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->extraWindowBridge:Lcom/swmansion/reanimated/pseudoSelectors/ExtraWindowObserverBridge;

    .line 22
    .line 23
    :cond_0
    return-void
.end method

.method public static synthetic a(Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;Landroid/view/View;Landroid/view/View;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->attachHover$lambda$0(Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;Landroid/view/View;Landroid/view/View;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$flushPendingAttaches(Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->flushPendingAttaches()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$onWindowPressTouch(Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;Landroid/view/ViewGroup;Landroid/view/MotionEvent;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->onWindowPressTouch(Landroid/view/ViewGroup;Landroid/view/MotionEvent;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final acquireTouchListener(Landroid/view/View;)V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->touchHostRefs:Ljava/util/HashMap;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 5
    .line 6
    .line 7
    move-result-object v2

    .line 8
    invoke-virtual {v0, p1, v2}, Ljava/util/HashMap;->getOrDefault(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    check-cast v0, Ljava/lang/Number;

    .line 16
    .line 17
    invoke-virtual {v0}, Ljava/lang/Number;->intValue()I

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    iget-object v2, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->touchHostRefs:Ljava/util/HashMap;

    .line 22
    .line 23
    add-int/lit8 v3, v0, 0x1

    .line 24
    .line 25
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 26
    .line 27
    .line 28
    move-result-object v3

    .line 29
    invoke-interface {v2, p1, v3}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    if-nez v0, :cond_0

    .line 33
    .line 34
    new-instance v0, Lk72;

    .line 35
    .line 36
    invoke-direct {v0, p0, p1, v1}, Lk72;-><init>(Ljava/lang/Object;Landroid/view/KeyEvent$Callback;B)V

    .line 37
    .line 38
    .line 39
    invoke-virtual {p1, v0}, Landroid/view/View;->setOnTouchListener(Landroid/view/View$OnTouchListener;)V

    .line 40
    .line 41
    .line 42
    :cond_0
    return-void
.end method

.method private static final acquireTouchListener$lambda$0(Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;Landroid/view/View;Landroid/view/View;Landroid/view/MotionEvent;)Z
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1, p3}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->onHostTouch(Landroid/view/View;Landroid/view/MotionEvent;)Z

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    return p0
.end method

.method private static final attach$lambda$0(Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;IILcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;)V
    .locals 3

    .line 1
    invoke-direct {p0, p1}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->tryResolveView(I)Landroid/view/View;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    invoke-direct {p0, v0, p1, p2, p3}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->attachToView(Landroid/view/View;IILcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;)V

    .line 8
    .line 9
    .line 10
    return-void

    .line 11
    :cond_0
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->pendingAttaches:Ljava/util/LinkedHashMap;

    .line 12
    .line 13
    new-instance v1, Ljava/lang/StringBuilder;

    .line 14
    .line 15
    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    .line 16
    .line 17
    .line 18
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    const-string v2, ":"

    .line 22
    .line 23
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    invoke-virtual {v1, p2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object v1

    .line 33
    new-instance v2, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$PendingAttach;

    .line 34
    .line 35
    invoke-direct {v2, p1, p2, p3}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$PendingAttach;-><init>(IILcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;)V

    .line 36
    .line 37
    .line 38
    invoke-interface {v0, v1, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    invoke-direct {p0}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->ensureMountListener()V

    .line 42
    .line 43
    .line 44
    return-void
.end method

.method private final attachFocusListener(Landroid/view/View;Ljava/lang/String;Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;Lkotlin/jvm/functions/Function1;)V
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/view/View;",
            "Ljava/lang/String;",
            "Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
        }
    .end annotation

    .line 1
    new-instance v0, Lmc2;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    new-instance v1, Ln72;

    .line 7
    .line 8
    invoke-direct {v1, p4, v0, p3}, Ln72;-><init>(Lkotlin/jvm/functions/Function1;Lmc2;Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;)V

    .line 9
    .line 10
    .line 11
    invoke-virtual {p1}, Landroid/view/View;->getViewTreeObserver()Landroid/view/ViewTreeObserver;

    .line 12
    .line 13
    .line 14
    move-result-object p3

    .line 15
    invoke-virtual {p3, v1}, Landroid/view/ViewTreeObserver;->addOnGlobalFocusChangeListener(Landroid/view/ViewTreeObserver$OnGlobalFocusChangeListener;)V

    .line 16
    .line 17
    .line 18
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->focusDetachActions:Ljava/util/HashMap;

    .line 19
    .line 20
    new-instance p3, Lc62;

    .line 21
    .line 22
    const/4 p4, 0x4

    .line 23
    invoke-direct {p3, p1, v1, p4}, Lc62;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 24
    .line 25
    .line 26
    invoke-interface {p0, p2, p3}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    return-void
.end method

.method private static final attachFocusListener$lambda$0(Lkotlin/jvm/functions/Function1;Lmc2;Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;Landroid/view/View;Landroid/view/View;)V
    .locals 0

    .line 1
    invoke-interface {p0, p4}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Ljava/lang/Boolean;

    .line 6
    .line 7
    invoke-virtual {p0}, Ljava/lang/Boolean;->booleanValue()Z

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    iget-boolean p3, p1, Lmc2;->W:Z

    .line 12
    .line 13
    if-eq p0, p3, :cond_0

    .line 14
    .line 15
    iput-boolean p0, p1, Lmc2;->W:Z

    .line 16
    .line 17
    invoke-virtual {p2, p0}, Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;->onSelectorStateChanged(Z)V

    .line 18
    .line 19
    .line 20
    :cond_0
    return-void
.end method

.method private static final attachFocusListener$lambda$1(Landroid/view/View;Landroid/view/ViewTreeObserver$OnGlobalFocusChangeListener;)V
    .locals 0

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getViewTreeObserver()Landroid/view/ViewTreeObserver;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0, p1}, Landroid/view/ViewTreeObserver;->removeOnGlobalFocusChangeListener(Landroid/view/ViewTreeObserver$OnGlobalFocusChangeListener;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method private final attachHover(Landroid/view/View;Ljava/lang/String;Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;)V
    .locals 3

    .line 1
    invoke-direct {p0, p1}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->findTouchHost(Landroid/view/View;)Landroid/view/View;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-direct {p0, v0}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->acquireTouchListener(Landroid/view/View;)V

    .line 6
    .line 7
    .line 8
    iget-object v1, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->hover:Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;

    .line 9
    .line 10
    invoke-virtual {v1, p1, v0, p3}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->register(Landroid/view/View;Landroid/view/View;Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;)V

    .line 11
    .line 12
    .line 13
    iget-object p3, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->detachActions:Ljava/util/HashMap;

    .line 14
    .line 15
    new-instance v1, Li72;

    .line 16
    .line 17
    const/4 v2, 0x0

    .line 18
    invoke-direct {v1, p0, p1, v0, v2}, Li72;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 19
    .line 20
    .line 21
    invoke-interface {p3, p2, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    return-void
.end method

.method private static final attachHover$lambda$0(Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;Landroid/view/View;Landroid/view/View;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->hover:Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;

    .line 2
    .line 3
    invoke-virtual {v0, p1, p2}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->unregister(Landroid/view/View;Landroid/view/View;)V

    .line 4
    .line 5
    .line 6
    invoke-direct {p0, p2}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->releaseTouchListener(Landroid/view/View;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method private final attachPressSelector(Landroid/view/View;Ljava/lang/String;Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;Ljava/util/Map;)V
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/view/View;",
            "Ljava/lang/String;",
            "Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;",
            "Ljava/util/Map<",
            "Landroid/view/View;",
            "Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;",
            ">;)V"
        }
    .end annotation

    .line 1
    invoke-direct {p0, p1}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->findTouchHost(Landroid/view/View;)Landroid/view/View;

    .line 2
    .line 3
    .line 4
    move-result-object v4

    .line 5
    invoke-interface {p4, p1, p3}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    invoke-direct {p0, v4}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->acquireTouchListener(Landroid/view/View;)V

    .line 9
    .line 10
    .line 11
    iget-object p3, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->hover:Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;

    .line 12
    .line 13
    invoke-virtual {p3, p1}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->retainWindowObserver(Landroid/view/View;)V

    .line 14
    .line 15
    .line 16
    iget-object p3, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->detachActions:Ljava/util/HashMap;

    .line 17
    .line 18
    new-instance v0, Liq;

    .line 19
    .line 20
    const/4 v5, 0x5

    .line 21
    move-object v3, p0

    .line 22
    move-object v2, p1

    .line 23
    move-object v1, p4

    .line 24
    invoke-direct/range {v0 .. v5}, Liq;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 25
    .line 26
    .line 27
    invoke-interface {p3, p2, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    return-void
.end method

.method private static final attachPressSelector$lambda$0(Ljava/util/Map;Landroid/view/View;Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;Landroid/view/View;)V
    .locals 0

    .line 1
    invoke-interface {p0, p1}, Ljava/util/Map;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    invoke-direct {p2, p3}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->releaseTouchListener(Landroid/view/View;)V

    .line 5
    .line 6
    .line 7
    iget-object p0, p2, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->hover:Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;

    .line 8
    .line 9
    invoke-virtual {p0}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->releaseWindowObserver()V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method private final attachToView(Landroid/view/View;IILcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;)V
    .locals 1

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 4
    .line 5
    .line 6
    invoke-virtual {v0, p2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 7
    .line 8
    .line 9
    const-string p2, ":"

    .line 10
    .line 11
    invoke-virtual {v0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 12
    .line 13
    .line 14
    invoke-virtual {v0, p3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 15
    .line 16
    .line 17
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object p2

    .line 21
    if-eqz p3, :cond_4

    .line 22
    .line 23
    const/4 v0, 0x1

    .line 24
    if-eq p3, v0, :cond_3

    .line 25
    .line 26
    const/4 v0, 0x2

    .line 27
    if-eq p3, v0, :cond_2

    .line 28
    .line 29
    const/4 v0, 0x3

    .line 30
    if-eq p3, v0, :cond_1

    .line 31
    .line 32
    const/4 v0, 0x4

    .line 33
    if-eq p3, v0, :cond_0

    .line 34
    .line 35
    return-void

    .line 36
    :cond_0
    iget-object p3, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->deepestCallbacks:Ljava/util/LinkedHashMap;

    .line 37
    .line 38
    invoke-direct {p0, p1, p2, p4, p3}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->attachPressSelector(Landroid/view/View;Ljava/lang/String;Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;Ljava/util/Map;)V

    .line 39
    .line 40
    .line 41
    return-void

    .line 42
    :cond_1
    iget-object p3, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->activeCallbacks:Ljava/util/LinkedHashMap;

    .line 43
    .line 44
    invoke-direct {p0, p1, p2, p4, p3}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->attachPressSelector(Landroid/view/View;Ljava/lang/String;Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;Ljava/util/Map;)V

    .line 45
    .line 46
    .line 47
    return-void

    .line 48
    :cond_2
    invoke-direct {p0, p1, p2, p4}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->attachHover(Landroid/view/View;Ljava/lang/String;Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;)V

    .line 49
    .line 50
    .line 51
    return-void

    .line 52
    :cond_3
    new-instance p3, Ll72;

    .line 53
    .line 54
    invoke-direct {p3, p1, v0}, Ll72;-><init>(Landroid/view/View;B)V

    .line 55
    .line 56
    .line 57
    invoke-direct {p0, p1, p2, p4, p3}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->attachFocusListener(Landroid/view/View;Ljava/lang/String;Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;Lkotlin/jvm/functions/Function1;)V

    .line 58
    .line 59
    .line 60
    return-void

    .line 61
    :cond_4
    new-instance p3, Ll72;

    .line 62
    .line 63
    const/4 v0, 0x0

    .line 64
    invoke-direct {p3, p1, v0}, Ll72;-><init>(Landroid/view/View;B)V

    .line 65
    .line 66
    .line 67
    invoke-direct {p0, p1, p2, p4, p3}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->attachFocusListener(Landroid/view/View;Ljava/lang/String;Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;Lkotlin/jvm/functions/Function1;)V

    .line 68
    .line 69
    .line 70
    return-void
.end method

.method private static final attachToView$lambda$0(Landroid/view/View;Landroid/view/View;)Z
    .locals 0

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->hasFocus()Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private static final attachToView$lambda$1(Landroid/view/View;Landroid/view/View;)Z
    .locals 0

    .line 1
    if-ne p1, p0, :cond_0

    .line 2
    .line 3
    const/4 p0, 0x1

    .line 4
    return p0

    .line 5
    :cond_0
    const/4 p0, 0x0

    .line 6
    return p0
.end method

.method public static synthetic b(Lkotlin/jvm/functions/Function1;Lmc2;Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;Landroid/view/View;Landroid/view/View;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3, p4}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->attachFocusListener$lambda$0(Lkotlin/jvm/functions/Function1;Lmc2;Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;Landroid/view/View;Landroid/view/View;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final beginPress(Landroid/view/View;Landroid/view/View;FFLjava/util/List;)V
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/view/View;",
            "Landroid/view/View;",
            "FF",
            "Ljava/util/List<",
            "Ljava/lang/Integer;",
            ">;)V"
        }
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->gestureByHost:Ljava/util/HashMap;

    .line 2
    .line 3
    new-instance v1, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$HostGesture;

    .line 4
    .line 5
    invoke-direct {v1, p2, p3, p4}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$HostGesture;-><init>(Landroid/view/View;FF)V

    .line 6
    .line 7
    .line 8
    invoke-interface {v0, p1, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    const/4 p1, 0x1

    .line 12
    invoke-direct {p0, p2, p1}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->fireActiveCallbacksUpTree(Landroid/view/View;Z)V

    .line 13
    .line 14
    .line 15
    invoke-direct {p0, p2, p5}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->fireDeepestIfHit(Landroid/view/View;Ljava/util/List;)V

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method public static synthetic c(Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;Landroid/view/View;Landroid/view/View;Landroid/view/MotionEvent;)Z
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->acquireTouchListener$lambda$0(Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;Landroid/view/View;Landroid/view/View;Landroid/view/MotionEvent;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static synthetic d(Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->invalidate$lambda$0(Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final detach$lambda$0(IILcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;)V
    .locals 1

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 4
    .line 5
    .line 6
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 7
    .line 8
    .line 9
    const-string p0, ":"

    .line 10
    .line 11
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 12
    .line 13
    .line 14
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 15
    .line 16
    .line 17
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    iget-object p1, p2, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->pendingAttaches:Ljava/util/LinkedHashMap;

    .line 22
    .line 23
    invoke-virtual {p1, p0}, Ljava/util/AbstractMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    iget-object p1, p2, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->focusDetachActions:Ljava/util/HashMap;

    .line 27
    .line 28
    invoke-virtual {p1, p0}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    move-result-object p1

    .line 32
    check-cast p1, Ljava/lang/Runnable;

    .line 33
    .line 34
    if-eqz p1, :cond_0

    .line 35
    .line 36
    invoke-interface {p1}, Ljava/lang/Runnable;->run()V

    .line 37
    .line 38
    .line 39
    :cond_0
    iget-object p1, p2, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->detachActions:Ljava/util/HashMap;

    .line 40
    .line 41
    invoke-virtual {p1, p0}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 42
    .line 43
    .line 44
    move-result-object p0

    .line 45
    check-cast p0, Ljava/lang/Runnable;

    .line 46
    .line 47
    if-eqz p0, :cond_1

    .line 48
    .line 49
    invoke-interface {p0}, Ljava/lang/Runnable;->run()V

    .line 50
    .line 51
    .line 52
    :cond_1
    return-void
.end method

.method public static synthetic e(Landroid/view/View;Ln72;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->attachFocusListener$lambda$1(Landroid/view/View;Landroid/view/ViewTreeObserver$OnGlobalFocusChangeListener;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final ensureMountListener()V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->mountListenerRegistered:Z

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
    iput-boolean v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->mountListenerRegistered:Z

    .line 8
    .line 9
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->fabricUIManager:Lcom/facebook/react/fabric/FabricUIManager;

    .line 10
    .line 11
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->mountListener:Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$mountListener$1;

    .line 12
    .line 13
    invoke-virtual {v0, p0}, Lcom/facebook/react/fabric/FabricUIManager;->addUIManagerEventListener(Lcom/facebook/react/bridge/UIManagerListener;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public static synthetic f(Landroid/view/View;Landroid/view/View;)Z
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->attachToView$lambda$0(Landroid/view/View;Landroid/view/View;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private final findTouchHost(Landroid/view/View;)Landroid/view/View;
    .locals 1

    .line 1
    invoke-virtual {p1}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    :goto_0
    instance-of v0, p0, Landroid/view/View;

    .line 6
    .line 7
    if-eqz v0, :cond_1

    .line 8
    .line 9
    instance-of v0, p0, Lcom/facebook/react/uimanager/ReactCompoundView;

    .line 10
    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    check-cast p0, Landroid/view/View;

    .line 14
    .line 15
    return-object p0

    .line 16
    :cond_0
    check-cast p0, Landroid/view/View;

    .line 17
    .line 18
    invoke-virtual {p0}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    goto :goto_0

    .line 23
    :cond_1
    return-object p1
.end method

.method private final findTouchedLeaf(Landroid/view/View;Ljava/util/List;)Landroid/view/View;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/view/View;",
            "Ljava/util/List<",
            "Ljava/lang/Integer;",
            ">;)",
            "Landroid/view/View;"
        }
    .end annotation

    .line 1
    instance-of v0, p1, Lcom/facebook/react/uimanager/ReactCompoundView;

    .line 2
    .line 3
    if-eqz v0, :cond_1

    .line 4
    .line 5
    invoke-static {p2}, Lp20;->A(Ljava/util/List;)Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object p1

    .line 9
    check-cast p1, Ljava/lang/Integer;

    .line 10
    .line 11
    if-eqz p1, :cond_0

    .line 12
    .line 13
    invoke-virtual {p1}, Ljava/lang/Number;->intValue()I

    .line 14
    .line 15
    .line 16
    move-result p1

    .line 17
    invoke-direct {p0, p1}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->tryResolveView(I)Landroid/view/View;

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

    .line 24
    :cond_1
    return-object p1
.end method

.method private final fireActiveCallbacksUpTree(Landroid/view/View;Z)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->activeCallbacks:Ljava/util/LinkedHashMap;

    .line 2
    .line 3
    invoke-virtual {v0, p1}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;

    .line 8
    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    invoke-virtual {v0, p2}, Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;->onSelectorStateChanged(Z)V

    .line 12
    .line 13
    .line 14
    :cond_0
    invoke-virtual {p1}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 15
    .line 16
    .line 17
    move-result-object p1

    .line 18
    :goto_0
    if-eqz p1, :cond_2

    .line 19
    .line 20
    instance-of v0, p1, Landroid/view/View;

    .line 21
    .line 22
    if-eqz v0, :cond_1

    .line 23
    .line 24
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->activeCallbacks:Ljava/util/LinkedHashMap;

    .line 25
    .line 26
    invoke-virtual {v0, p1}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    move-result-object v0

    .line 30
    check-cast v0, Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;

    .line 31
    .line 32
    if-eqz v0, :cond_1

    .line 33
    .line 34
    invoke-virtual {v0, p2}, Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;->onSelectorStateChanged(Z)V

    .line 35
    .line 36
    .line 37
    :cond_1
    invoke-interface {p1}, Landroid/view/ViewParent;->getParent()Landroid/view/ViewParent;

    .line 38
    .line 39
    .line 40
    move-result-object p1

    .line 41
    goto :goto_0

    .line 42
    :cond_2
    return-void
.end method

.method private final fireDeepestIfHit(Landroid/view/View;Ljava/util/List;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/view/View;",
            "Ljava/util/List<",
            "Ljava/lang/Integer;",
            ">;)V"
        }
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->deepestCallbacks:Ljava/util/LinkedHashMap;

    .line 2
    .line 3
    invoke-virtual {v0, p1}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;

    .line 8
    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    invoke-direct {p0, p1, p2}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->hasDeepestDescendantAt(Landroid/view/View;Ljava/util/List;)Z

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    if-nez p0, :cond_0

    .line 16
    .line 17
    const/4 p0, 0x1

    .line 18
    invoke-virtual {v0, p0}, Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;->onSelectorStateChanged(Z)V

    .line 19
    .line 20
    .line 21
    :cond_0
    return-void
.end method

.method private final flushPendingAttaches()V
    .locals 5

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->pendingAttaches:Ljava/util/LinkedHashMap;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/AbstractMap;->isEmpty()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_1

    .line 8
    .line 9
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->pendingAttaches:Ljava/util/LinkedHashMap;

    .line 10
    .line 11
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->values()Ljava/util/Collection;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    invoke-interface {v0}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    :cond_0
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 20
    .line 21
    .line 22
    move-result v1

    .line 23
    if-eqz v1, :cond_1

    .line 24
    .line 25
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object v1

    .line 29
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 30
    .line 31
    .line 32
    check-cast v1, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$PendingAttach;

    .line 33
    .line 34
    invoke-virtual {v1}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$PendingAttach;->getTag()I

    .line 35
    .line 36
    .line 37
    move-result v2

    .line 38
    invoke-direct {p0, v2}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->tryResolveView(I)Landroid/view/View;

    .line 39
    .line 40
    .line 41
    move-result-object v2

    .line 42
    if-eqz v2, :cond_0

    .line 43
    .line 44
    invoke-interface {v0}, Ljava/util/Iterator;->remove()V

    .line 45
    .line 46
    .line 47
    invoke-virtual {v1}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$PendingAttach;->getTag()I

    .line 48
    .line 49
    .line 50
    move-result v3

    .line 51
    invoke-virtual {v1}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$PendingAttach;->getSelector()I

    .line 52
    .line 53
    .line 54
    move-result v4

    .line 55
    invoke-virtual {v1}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$PendingAttach;->getCallback()Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;

    .line 56
    .line 57
    .line 58
    move-result-object v1

    .line 59
    invoke-direct {p0, v2, v3, v4, v1}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->attachToView(Landroid/view/View;IILcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;)V

    .line 60
    .line 61
    .line 62
    goto :goto_0

    .line 63
    :cond_1
    return-void
.end method

.method public static synthetic g(Ljava/util/Map;Landroid/view/View;Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;Landroid/view/View;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->attachPressSelector$lambda$0(Ljava/util/Map;Landroid/view/View;Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;Landroid/view/View;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic h(Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->_init_$lambda$0(Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final hasDeepestDescendantAt(Landroid/view/View;Ljava/util/List;)Z
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/view/View;",
            "Ljava/util/List<",
            "Ljava/lang/Integer;",
            ">;)Z"
        }
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->deepestCallbacks:Ljava/util/LinkedHashMap;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->keySet()Ljava/util/Set;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-interface {v0}, Ljava/util/Collection;->isEmpty()Z

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    const/4 v2, 0x0

    .line 15
    if-eqz v1, :cond_0

    .line 16
    .line 17
    return v2

    .line 18
    :cond_0
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    :cond_1
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 23
    .line 24
    .line 25
    move-result v1

    .line 26
    if-eqz v1, :cond_2

    .line 27
    .line 28
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    move-result-object v1

    .line 32
    check-cast v1, Landroid/view/View;

    .line 33
    .line 34
    if-eq v1, p1, :cond_1

    .line 35
    .line 36
    invoke-virtual {v1}, Landroid/view/View;->getId()I

    .line 37
    .line 38
    .line 39
    move-result v3

    .line 40
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 41
    .line 42
    .line 43
    move-result-object v3

    .line 44
    invoke-interface {p2, v3}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 45
    .line 46
    .line 47
    move-result v3

    .line 48
    if-eqz v3, :cond_1

    .line 49
    .line 50
    invoke-direct {p0, v1, p1}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->isDescendantOf(Landroid/view/View;Landroid/view/View;)Z

    .line 51
    .line 52
    .line 53
    move-result v1

    .line 54
    if-eqz v1, :cond_1

    .line 55
    .line 56
    const/4 p0, 0x1

    .line 57
    return p0

    .line 58
    :cond_2
    return v2
.end method

.method public static synthetic i(Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;IILcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->attach$lambda$0(Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;IILcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final invalidate$lambda$0(Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->fabricUIManager:Lcom/facebook/react/fabric/FabricUIManager;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->mountListener:Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$mountListener$1;

    .line 4
    .line 5
    invoke-virtual {v0, v1}, Lcom/facebook/react/fabric/FabricUIManager;->removeUIManagerEventListener(Lcom/facebook/react/bridge/UIManagerListener;)V

    .line 6
    .line 7
    .line 8
    const/4 v0, 0x0

    .line 9
    iput-boolean v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->mountListenerRegistered:Z

    .line 10
    .line 11
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->extraWindowBridge:Lcom/swmansion/reanimated/pseudoSelectors/ExtraWindowObserverBridge;

    .line 12
    .line 13
    if-eqz v0, :cond_0

    .line 14
    .line 15
    invoke-virtual {v0}, Lcom/swmansion/reanimated/pseudoSelectors/ExtraWindowObserverBridge;->uninstall()V

    .line 16
    .line 17
    .line 18
    :cond_0
    const/4 v0, 0x0

    .line 19
    iput-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->extraWindowBridge:Lcom/swmansion/reanimated/pseudoSelectors/ExtraWindowObserverBridge;

    .line 20
    .line 21
    iget-object v1, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->hover:Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;

    .line 22
    .line 23
    invoke-virtual {v1}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->uninstall()V

    .line 24
    .line 25
    .line 26
    iget-object v1, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->touchHostRefs:Ljava/util/HashMap;

    .line 27
    .line 28
    invoke-virtual {v1}, Ljava/util/HashMap;->keySet()Ljava/util/Set;

    .line 29
    .line 30
    .line 31
    move-result-object v1

    .line 32
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 33
    .line 34
    .line 35
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 36
    .line 37
    .line 38
    move-result-object v1

    .line 39
    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 40
    .line 41
    .line 42
    move-result v2

    .line 43
    if-eqz v2, :cond_1

    .line 44
    .line 45
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 46
    .line 47
    .line 48
    move-result-object v2

    .line 49
    check-cast v2, Landroid/view/View;

    .line 50
    .line 51
    invoke-virtual {v2, v0}, Landroid/view/View;->setOnTouchListener(Landroid/view/View$OnTouchListener;)V

    .line 52
    .line 53
    .line 54
    goto :goto_0

    .line 55
    :cond_1
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->touchHostRefs:Ljava/util/HashMap;

    .line 56
    .line 57
    invoke-virtual {v0}, Ljava/util/HashMap;->clear()V

    .line 58
    .line 59
    .line 60
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->gestureByHost:Ljava/util/HashMap;

    .line 61
    .line 62
    invoke-virtual {v0}, Ljava/util/HashMap;->clear()V

    .line 63
    .line 64
    .line 65
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->activeCallbacks:Ljava/util/LinkedHashMap;

    .line 66
    .line 67
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->clear()V

    .line 68
    .line 69
    .line 70
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->deepestCallbacks:Ljava/util/LinkedHashMap;

    .line 71
    .line 72
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->clear()V

    .line 73
    .line 74
    .line 75
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->pendingAttaches:Ljava/util/LinkedHashMap;

    .line 76
    .line 77
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->clear()V

    .line 78
    .line 79
    .line 80
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->focusDetachActions:Ljava/util/HashMap;

    .line 81
    .line 82
    invoke-virtual {v0}, Ljava/util/HashMap;->values()Ljava/util/Collection;

    .line 83
    .line 84
    .line 85
    move-result-object v0

    .line 86
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 87
    .line 88
    .line 89
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 90
    .line 91
    .line 92
    move-result-object v0

    .line 93
    :goto_1
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 94
    .line 95
    .line 96
    move-result v1

    .line 97
    if-eqz v1, :cond_2

    .line 98
    .line 99
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 100
    .line 101
    .line 102
    move-result-object v1

    .line 103
    check-cast v1, Ljava/lang/Runnable;

    .line 104
    .line 105
    invoke-interface {v1}, Ljava/lang/Runnable;->run()V

    .line 106
    .line 107
    .line 108
    goto :goto_1

    .line 109
    :cond_2
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->focusDetachActions:Ljava/util/HashMap;

    .line 110
    .line 111
    invoke-virtual {v0}, Ljava/util/HashMap;->clear()V

    .line 112
    .line 113
    .line 114
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->detachActions:Ljava/util/HashMap;

    .line 115
    .line 116
    invoke-virtual {p0}, Ljava/util/HashMap;->clear()V

    .line 117
    .line 118
    .line 119
    return-void
.end method

.method private final isDescendantOf(Landroid/view/View;Landroid/view/View;)Z
    .locals 1

    .line 1
    invoke-virtual {p1}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    :goto_0
    if-eqz p0, :cond_3

    .line 6
    .line 7
    if-ne p0, p2, :cond_0

    .line 8
    .line 9
    const/4 p0, 0x1

    .line 10
    return p0

    .line 11
    :cond_0
    instance-of p1, p0, Landroid/view/View;

    .line 12
    .line 13
    const/4 v0, 0x0

    .line 14
    if-eqz p1, :cond_1

    .line 15
    .line 16
    check-cast p0, Landroid/view/View;

    .line 17
    .line 18
    goto :goto_1

    .line 19
    :cond_1
    move-object p0, v0

    .line 20
    :goto_1
    if-eqz p0, :cond_2

    .line 21
    .line 22
    invoke-virtual {p0}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    goto :goto_0

    .line 27
    :cond_2
    move-object p0, v0

    .line 28
    goto :goto_0

    .line 29
    :cond_3
    const/4 p0, 0x0

    .line 30
    return p0
.end method

.method public static synthetic j(IILcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->detach$lambda$0(IILcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic k(Landroid/view/View;Landroid/view/View;)Z
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->attachToView$lambda$1(Landroid/view/View;Landroid/view/View;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private final onHostDown(Landroid/view/View;Landroid/view/MotionEvent;)V
    .locals 9

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->hover:Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;

    .line 2
    .line 3
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getRawX()F

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getRawY()F

    .line 8
    .line 9
    .line 10
    move-result v2

    .line 11
    invoke-virtual {v0, p1, v1, v2}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hitTestTagsAt(Landroid/view/View;FF)Ljava/util/List;

    .line 12
    .line 13
    .line 14
    move-result-object v8

    .line 15
    invoke-direct {p0, p1, v8}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->findTouchedLeaf(Landroid/view/View;Ljava/util/List;)Landroid/view/View;

    .line 16
    .line 17
    .line 18
    move-result-object v5

    .line 19
    if-eqz v5, :cond_0

    .line 20
    .line 21
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getRawX()F

    .line 22
    .line 23
    .line 24
    move-result v6

    .line 25
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getRawY()F

    .line 26
    .line 27
    .line 28
    move-result v7

    .line 29
    move-object v3, p0

    .line 30
    move-object v4, p1

    .line 31
    invoke-direct/range {v3 .. v8}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->beginPress(Landroid/view/View;Landroid/view/View;FFLjava/util/List;)V

    .line 32
    .line 33
    .line 34
    goto :goto_0

    .line 35
    :cond_0
    move-object v3, p0

    .line 36
    move-object v4, p1

    .line 37
    :goto_0
    iget-object p0, v3, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->hover:Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;

    .line 38
    .line 39
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getRawX()F

    .line 40
    .line 41
    .line 42
    move-result p1

    .line 43
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getRawY()F

    .line 44
    .line 45
    .line 46
    move-result p2

    .line 47
    invoke-virtual {p0, v4, p1, p2}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->recompute(Landroid/view/View;FF)V

    .line 48
    .line 49
    .line 50
    return-void
.end method

.method private final onHostMove(Landroid/view/View;Landroid/view/MotionEvent;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->gestureByHost:Ljava/util/HashMap;

    .line 2
    .line 3
    invoke-virtual {v0, p1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$HostGesture;

    .line 8
    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getRawX()F

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    invoke-virtual {v0}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$HostGesture;->getDownX()F

    .line 16
    .line 17
    .line 18
    move-result v2

    .line 19
    sub-float/2addr v1, v2

    .line 20
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getRawY()F

    .line 21
    .line 22
    .line 23
    move-result p2

    .line 24
    invoke-virtual {v0}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$HostGesture;->getDownY()F

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    sub-float/2addr p2, v0

    .line 29
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    invoke-static {v0}, Landroid/view/ViewConfiguration;->get(Landroid/content/Context;)Landroid/view/ViewConfiguration;

    .line 34
    .line 35
    .line 36
    move-result-object v0

    .line 37
    invoke-virtual {v0}, Landroid/view/ViewConfiguration;->getScaledTouchSlop()I

    .line 38
    .line 39
    .line 40
    move-result v0

    .line 41
    int-to-float v0, v0

    .line 42
    mul-float/2addr v1, v1

    .line 43
    mul-float/2addr p2, p2

    .line 44
    add-float/2addr p2, v1

    .line 45
    mul-float/2addr v0, v0

    .line 46
    cmpl-float p2, p2, v0

    .line 47
    .line 48
    if-lez p2, :cond_0

    .line 49
    .line 50
    invoke-direct {p0, p1}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->onHostRelease(Landroid/view/View;)V

    .line 51
    .line 52
    .line 53
    :cond_0
    return-void
.end method

.method private final onHostRelease(Landroid/view/View;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->gestureByHost:Ljava/util/HashMap;

    .line 2
    .line 3
    invoke-virtual {v0, p1}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    check-cast p1, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$HostGesture;

    .line 8
    .line 9
    if-eqz p1, :cond_0

    .line 10
    .line 11
    invoke-virtual {p1}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$HostGesture;->getLeaf()Landroid/view/View;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    if-eqz p1, :cond_0

    .line 16
    .line 17
    const/4 v0, 0x0

    .line 18
    invoke-direct {p0, p1, v0}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->fireActiveCallbacksUpTree(Landroid/view/View;Z)V

    .line 19
    .line 20
    .line 21
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->deepestCallbacks:Ljava/util/LinkedHashMap;

    .line 22
    .line 23
    invoke-virtual {p0, p1}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    check-cast p0, Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;

    .line 28
    .line 29
    if-eqz p0, :cond_0

    .line 30
    .line 31
    invoke-virtual {p0, v0}, Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;->onSelectorStateChanged(Z)V

    .line 32
    .line 33
    .line 34
    :cond_0
    return-void
.end method

.method private final onHostTouch(Landroid/view/View;Landroid/view/MotionEvent;)Z
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->hover:Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;

    .line 2
    .line 3
    invoke-virtual {v0, p1}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->isWindowObserved(Landroid/view/View;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x0

    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    return v1

    .line 11
    :cond_0
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getActionMasked()I

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    if-eqz v0, :cond_4

    .line 16
    .line 17
    const/4 v2, 0x1

    .line 18
    if-eq v0, v2, :cond_3

    .line 19
    .line 20
    const/4 v2, 0x2

    .line 21
    if-eq v0, v2, :cond_2

    .line 22
    .line 23
    const/4 v2, 0x3

    .line 24
    if-eq v0, v2, :cond_1

    .line 25
    .line 26
    const/4 v2, 0x6

    .line 27
    if-ne v0, v2, :cond_5

    .line 28
    .line 29
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getActionIndex()I

    .line 30
    .line 31
    .line 32
    move-result v0

    .line 33
    invoke-virtual {p2, v0}, Landroid/view/MotionEvent;->getPointerId(I)I

    .line 34
    .line 35
    .line 36
    move-result v0

    .line 37
    if-nez v0, :cond_5

    .line 38
    .line 39
    invoke-direct {p0, p1}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->onHostRelease(Landroid/view/View;)V

    .line 40
    .line 41
    .line 42
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->hover:Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;

    .line 43
    .line 44
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->onViewTouchUp(Landroid/view/View;Landroid/view/MotionEvent;)V

    .line 45
    .line 46
    .line 47
    goto :goto_0

    .line 48
    :cond_1
    invoke-virtual {p2, v1}, Landroid/view/MotionEvent;->findPointerIndex(I)I

    .line 49
    .line 50
    .line 51
    move-result v0

    .line 52
    if-ltz v0, :cond_5

    .line 53
    .line 54
    invoke-direct {p0, p1}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->onHostRelease(Landroid/view/View;)V

    .line 55
    .line 56
    .line 57
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->hover:Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;

    .line 58
    .line 59
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->onViewTouchCancel(Landroid/view/View;Landroid/view/MotionEvent;)V

    .line 60
    .line 61
    .line 62
    goto :goto_0

    .line 63
    :cond_2
    invoke-virtual {p2, v1}, Landroid/view/MotionEvent;->findPointerIndex(I)I

    .line 64
    .line 65
    .line 66
    move-result v0

    .line 67
    if-ltz v0, :cond_5

    .line 68
    .line 69
    invoke-direct {p0, p1, p2}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->onHostMove(Landroid/view/View;Landroid/view/MotionEvent;)V

    .line 70
    .line 71
    .line 72
    goto :goto_0

    .line 73
    :cond_3
    invoke-virtual {p2, v1}, Landroid/view/MotionEvent;->findPointerIndex(I)I

    .line 74
    .line 75
    .line 76
    move-result v0

    .line 77
    if-ltz v0, :cond_5

    .line 78
    .line 79
    invoke-direct {p0, p1}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->onHostRelease(Landroid/view/View;)V

    .line 80
    .line 81
    .line 82
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->hover:Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;

    .line 83
    .line 84
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->onViewTouchUp(Landroid/view/View;Landroid/view/MotionEvent;)V

    .line 85
    .line 86
    .line 87
    goto :goto_0

    .line 88
    :cond_4
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->hover:Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;

    .line 89
    .line 90
    invoke-virtual {v0, p2}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->isGestureSettled(Landroid/view/MotionEvent;)Z

    .line 91
    .line 92
    .line 93
    move-result v0

    .line 94
    if-nez v0, :cond_5

    .line 95
    .line 96
    invoke-direct {p0, p1, p2}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->onHostDown(Landroid/view/View;Landroid/view/MotionEvent;)V

    .line 97
    .line 98
    .line 99
    :cond_5
    :goto_0
    return v1
.end method

.method private final onWindowPressTouch(Landroid/view/ViewGroup;Landroid/view/MotionEvent;)V
    .locals 1

    .line 1
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getActionMasked()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_3

    .line 6
    .line 7
    const/4 p1, 0x1

    .line 8
    if-eq v0, p1, :cond_2

    .line 9
    .line 10
    const/4 p1, 0x2

    .line 11
    if-eq v0, p1, :cond_0

    .line 12
    .line 13
    const/4 p1, 0x3

    .line 14
    if-eq v0, p1, :cond_2

    .line 15
    .line 16
    const/4 p1, 0x6

    .line 17
    if-ne v0, p1, :cond_1

    .line 18
    .line 19
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getActionIndex()I

    .line 20
    .line 21
    .line 22
    move-result p1

    .line 23
    invoke-virtual {p2, p1}, Landroid/view/MotionEvent;->getPointerId(I)I

    .line 24
    .line 25
    .line 26
    move-result p1

    .line 27
    if-nez p1, :cond_1

    .line 28
    .line 29
    invoke-direct {p0}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->releaseAllHostGestures()V

    .line 30
    .line 31
    .line 32
    return-void

    .line 33
    :cond_0
    iget-object p1, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->gestureByHost:Ljava/util/HashMap;

    .line 34
    .line 35
    invoke-virtual {p1}, Ljava/util/HashMap;->keySet()Ljava/util/Set;

    .line 36
    .line 37
    .line 38
    move-result-object p1

    .line 39
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 40
    .line 41
    .line 42
    invoke-static {p1}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 43
    .line 44
    .line 45
    move-result-object p1

    .line 46
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 47
    .line 48
    .line 49
    move-result-object p1

    .line 50
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 51
    .line 52
    .line 53
    move-result v0

    .line 54
    if-eqz v0, :cond_1

    .line 55
    .line 56
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 57
    .line 58
    .line 59
    move-result-object v0

    .line 60
    check-cast v0, Landroid/view/View;

    .line 61
    .line 62
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 63
    .line 64
    .line 65
    invoke-direct {p0, v0, p2}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->onHostMove(Landroid/view/View;Landroid/view/MotionEvent;)V

    .line 66
    .line 67
    .line 68
    goto :goto_0

    .line 69
    :cond_1
    return-void

    .line 70
    :cond_2
    invoke-direct {p0}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->releaseAllHostGestures()V

    .line 71
    .line 72
    .line 73
    return-void

    .line 74
    :cond_3
    invoke-direct {p0, p1, p2}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->windowPressDown(Landroid/view/ViewGroup;Landroid/view/MotionEvent;)V

    .line 75
    .line 76
    .line 77
    return-void
.end method

.method private final pressHostsById()Ljava/util/Map;
    .locals 5
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Ljava/lang/Integer;",
            "Landroid/view/View;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->activeCallbacks:Ljava/util/LinkedHashMap;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->keySet()Ljava/util/Set;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    iget-object v1, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->deepestCallbacks:Ljava/util/LinkedHashMap;

    .line 11
    .line 12
    invoke-virtual {v1}, Ljava/util/LinkedHashMap;->keySet()Ljava/util/Set;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    invoke-static {v0, v1}, Lwk2;->i(Ljava/util/Set;Ljava/lang/Iterable;)Ljava/util/LinkedHashSet;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    new-instance v1, Ljava/util/ArrayList;

    .line 24
    .line 25
    const/16 v2, 0xa

    .line 26
    .line 27
    invoke-static {v0, v2}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 28
    .line 29
    .line 30
    move-result v3

    .line 31
    invoke-direct {v1, v3}, Ljava/util/ArrayList;-><init>(I)V

    .line 32
    .line 33
    .line 34
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 35
    .line 36
    .line 37
    move-result-object v0

    .line 38
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 39
    .line 40
    .line 41
    move-result v3

    .line 42
    if-eqz v3, :cond_0

    .line 43
    .line 44
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    move-result-object v3

    .line 48
    check-cast v3, Landroid/view/View;

    .line 49
    .line 50
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 51
    .line 52
    .line 53
    invoke-direct {p0, v3}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->findTouchHost(Landroid/view/View;)Landroid/view/View;

    .line 54
    .line 55
    .line 56
    move-result-object v3

    .line 57
    invoke-virtual {v1, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 58
    .line 59
    .line 60
    goto :goto_0

    .line 61
    :cond_0
    invoke-static {v1, v2}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 62
    .line 63
    .line 64
    move-result p0

    .line 65
    invoke-static {p0}, Lfp1;->d(I)I

    .line 66
    .line 67
    .line 68
    move-result p0

    .line 69
    const/16 v0, 0x10

    .line 70
    .line 71
    if-ge p0, v0, :cond_1

    .line 72
    .line 73
    move p0, v0

    .line 74
    :cond_1
    new-instance v0, Ljava/util/LinkedHashMap;

    .line 75
    .line 76
    invoke-direct {v0, p0}, Ljava/util/LinkedHashMap;-><init>(I)V

    .line 77
    .line 78
    .line 79
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 80
    .line 81
    .line 82
    move-result p0

    .line 83
    const/4 v2, 0x0

    .line 84
    :goto_1
    if-ge v2, p0, :cond_2

    .line 85
    .line 86
    invoke-virtual {v1, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 87
    .line 88
    .line 89
    move-result-object v3

    .line 90
    add-int/lit8 v2, v2, 0x1

    .line 91
    .line 92
    move-object v4, v3

    .line 93
    check-cast v4, Landroid/view/View;

    .line 94
    .line 95
    invoke-virtual {v4}, Landroid/view/View;->getId()I

    .line 96
    .line 97
    .line 98
    move-result v4

    .line 99
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 100
    .line 101
    .line 102
    move-result-object v4

    .line 103
    invoke-interface {v0, v4, v3}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 104
    .line 105
    .line 106
    goto :goto_1

    .line 107
    :cond_2
    return-object v0
.end method

.method private final releaseAllHostGestures()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->gestureByHost:Ljava/util/HashMap;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/HashMap;->keySet()Ljava/util/Set;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-static {v0}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 19
    .line 20
    .line 21
    move-result v1

    .line 22
    if-eqz v1, :cond_0

    .line 23
    .line 24
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object v1

    .line 28
    check-cast v1, Landroid/view/View;

    .line 29
    .line 30
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 31
    .line 32
    .line 33
    invoke-direct {p0, v1}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->onHostRelease(Landroid/view/View;)V

    .line 34
    .line 35
    .line 36
    goto :goto_0

    .line 37
    :cond_0
    return-void
.end method

.method private final releaseTouchListener(Landroid/view/View;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->touchHostRefs:Ljava/util/HashMap;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 5
    .line 6
    .line 7
    move-result-object v1

    .line 8
    invoke-virtual {v0, p1, v1}, Ljava/util/HashMap;->getOrDefault(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    check-cast v0, Ljava/lang/Number;

    .line 16
    .line 17
    invoke-virtual {v0}, Ljava/lang/Number;->intValue()I

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    iget-object v1, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->touchHostRefs:Ljava/util/HashMap;

    .line 22
    .line 23
    const/4 v2, 0x1

    .line 24
    if-le v0, v2, :cond_0

    .line 25
    .line 26
    sub-int/2addr v0, v2

    .line 27
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    invoke-interface {v1, p1, p0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    return-void

    .line 35
    :cond_0
    invoke-virtual {v1, p1}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    invoke-direct {p0, p1}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->onHostRelease(Landroid/view/View;)V

    .line 39
    .line 40
    .line 41
    const/4 p0, 0x0

    .line 42
    invoke-virtual {p1, p0}, Landroid/view/View;->setOnTouchListener(Landroid/view/View$OnTouchListener;)V

    .line 43
    .line 44
    .line 45
    return-void
.end method

.method private final tryResolveView(I)Landroid/view/View;
    .locals 0

    .line 1
    :try_start_0
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->fabricUIManager:Lcom/facebook/react/fabric/FabricUIManager;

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

.method private final windowPressDown(Landroid/view/ViewGroup;Landroid/view/MotionEvent;)V
    .locals 10

    .line 1
    if-eqz p1, :cond_3

    .line 2
    .line 3
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->activeCallbacks:Ljava/util/LinkedHashMap;

    .line 4
    .line 5
    invoke-virtual {v0}, Ljava/util/AbstractMap;->isEmpty()Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->deepestCallbacks:Ljava/util/LinkedHashMap;

    .line 12
    .line 13
    invoke-virtual {v0}, Ljava/util/AbstractMap;->isEmpty()Z

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    if-nez v0, :cond_3

    .line 18
    .line 19
    :cond_0
    invoke-direct {p0}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->pressHostsById()Ljava/util/Map;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    iget-object v1, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->hover:Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;

    .line 24
    .line 25
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getRawX()F

    .line 26
    .line 27
    .line 28
    move-result v2

    .line 29
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getRawY()F

    .line 30
    .line 31
    .line 32
    move-result v3

    .line 33
    invoke-virtual {v1, p1, v2, v3}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hitTestTagsAt(Landroid/view/View;FF)Ljava/util/List;

    .line 34
    .line 35
    .line 36
    move-result-object v9

    .line 37
    invoke-interface {v9}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 38
    .line 39
    .line 40
    move-result-object p1

    .line 41
    :cond_1
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 42
    .line 43
    .line 44
    move-result v1

    .line 45
    if-eqz v1, :cond_2

    .line 46
    .line 47
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 48
    .line 49
    .line 50
    move-result-object v1

    .line 51
    check-cast v1, Ljava/lang/Number;

    .line 52
    .line 53
    invoke-virtual {v1}, Ljava/lang/Number;->intValue()I

    .line 54
    .line 55
    .line 56
    move-result v1

    .line 57
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 58
    .line 59
    .line 60
    move-result-object v1

    .line 61
    invoke-interface {v0, v1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 62
    .line 63
    .line 64
    move-result-object v1

    .line 65
    check-cast v1, Landroid/view/View;

    .line 66
    .line 67
    if-eqz v1, :cond_1

    .line 68
    .line 69
    :goto_0
    move-object v5, v1

    .line 70
    goto :goto_1

    .line 71
    :cond_2
    const/4 v1, 0x0

    .line 72
    goto :goto_0

    .line 73
    :goto_1
    if-eqz v5, :cond_3

    .line 74
    .line 75
    iget-object p1, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->gestureByHost:Ljava/util/HashMap;

    .line 76
    .line 77
    invoke-virtual {p1, v5}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 78
    .line 79
    .line 80
    move-result p1

    .line 81
    if-nez p1, :cond_3

    .line 82
    .line 83
    invoke-direct {p0, v5, v9}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->findTouchedLeaf(Landroid/view/View;Ljava/util/List;)Landroid/view/View;

    .line 84
    .line 85
    .line 86
    move-result-object v6

    .line 87
    if-eqz v6, :cond_3

    .line 88
    .line 89
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getRawX()F

    .line 90
    .line 91
    .line 92
    move-result v7

    .line 93
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getRawY()F

    .line 94
    .line 95
    .line 96
    move-result v8

    .line 97
    move-object v4, p0

    .line 98
    invoke-direct/range {v4 .. v9}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->beginPress(Landroid/view/View;Landroid/view/View;FFLjava/util/List;)V

    .line 99
    .line 100
    .line 101
    :cond_3
    return-void
.end method


# virtual methods
.method public final attach(IILcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;)V
    .locals 1

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lkc;

    .line 5
    .line 6
    invoke-direct {v0, p0, p1, p2, p3}, Lkc;-><init>(Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;IILcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;)V

    .line 7
    .line 8
    .line 9
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public final detach(II)V
    .locals 1

    .line 1
    new-instance v0, Lm72;

    .line 2
    .line 3
    invoke-direct {v0, p1, p2, p0}, Lm72;-><init>(IILcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;)V

    .line 4
    .line 5
    .line 6
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final invalidate()V
    .locals 2

    .line 1
    new-instance v0, Lj72;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, p0, v1}, Lj72;-><init>(Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;B)V

    .line 5
    .line 6
    .line 7
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 8
    .line 9
    .line 10
    return-void
.end method
