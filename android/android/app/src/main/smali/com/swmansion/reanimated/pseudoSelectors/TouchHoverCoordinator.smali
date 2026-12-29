.class public final Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;
    }
.end annotation


# instance fields
.field private final hoverCallbacks:Ljava/util/LinkedHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/LinkedHashMap<",
            "Landroid/view/View;",
            "Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;",
            ">;"
        }
    .end annotation
.end field

.field private final hoverHostRefs:Ljava/util/HashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/HashMap<",
            "Landroid/view/View;",
            "Ljava/lang/Integer;",
            ">;"
        }
    .end annotation
.end field

.field private final hoveredViews:Ljava/util/LinkedHashSet;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/LinkedHashSet<",
            "Landroid/view/View;",
            ">;"
        }
    .end annotation
.end field

.field private final observedWindows:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Ljava/lang/ref/WeakReference<",
            "Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;",
            ">;>;"
        }
    .end annotation
.end field

.field private final onWindowTouch:Lkotlin/jvm/functions/Function2;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/jvm/functions/Function2;"
        }
    .end annotation
.end field

.field private settledGestureDownTime:J

.field private final tmpCoords:[F

.field private final tmpLocation:[I

.field private windowObserverRetainCount:I


# direct methods
.method public constructor <init>()V
    .locals 2

    .line 51
    const/4 v0, 0x0

    const/4 v1, 0x1

    invoke-direct {p0, v0, v1, v0}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;-><init>(Lkotlin/jvm/functions/Function2;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    return-void
.end method

.method public constructor <init>(Lkotlin/jvm/functions/Function2;)V
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/functions/Function2;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->onWindowTouch:Lkotlin/jvm/functions/Function2;

    .line 8
    .line 9
    new-instance p1, Ljava/util/LinkedHashMap;

    .line 10
    .line 11
    invoke-direct {p1}, Ljava/util/LinkedHashMap;-><init>()V

    .line 12
    .line 13
    .line 14
    iput-object p1, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hoverCallbacks:Ljava/util/LinkedHashMap;

    .line 15
    .line 16
    new-instance p1, Ljava/util/LinkedHashSet;

    .line 17
    .line 18
    invoke-direct {p1}, Ljava/util/LinkedHashSet;-><init>()V

    .line 19
    .line 20
    .line 21
    iput-object p1, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hoveredViews:Ljava/util/LinkedHashSet;

    .line 22
    .line 23
    new-instance p1, Ljava/util/HashMap;

    .line 24
    .line 25
    invoke-direct {p1}, Ljava/util/HashMap;-><init>()V

    .line 26
    .line 27
    .line 28
    iput-object p1, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hoverHostRefs:Ljava/util/HashMap;

    .line 29
    .line 30
    const/4 p1, 0x2

    .line 31
    new-array v0, p1, [I

    .line 32
    .line 33
    iput-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->tmpLocation:[I

    .line 34
    .line 35
    new-array p1, p1, [F

    .line 36
    .line 37
    iput-object p1, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->tmpCoords:[F

    .line 38
    .line 39
    const-wide/high16 v0, -0x8000000000000000L

    .line 40
    .line 41
    iput-wide v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->settledGestureDownTime:J

    .line 42
    .line 43
    new-instance p1, Ljava/util/ArrayList;

    .line 44
    .line 45
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 46
    .line 47
    .line 48
    iput-object p1, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->observedWindows:Ljava/util/List;

    .line 49
    .line 50
    return-void
.end method

.method public synthetic constructor <init>(Lkotlin/jvm/functions/Function2;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    and-int/lit8 p2, p2, 0x1

    if-eqz p2, :cond_0

    .line 52
    new-instance p1, Ld30;

    const/16 p2, 0x17

    invoke-direct {p1, p2}, Ld30;-><init>(B)V

    .line 53
    :cond_0
    invoke-direct {p0, p1}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;-><init>(Lkotlin/jvm/functions/Function2;)V

    return-void
.end method

.method private static final _init_$lambda$0(Landroid/view/ViewGroup;Landroid/view/MotionEvent;)Ln13;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object p0, Ln13;->a:Ln13;

    .line 5
    .line 6
    return-object p0
.end method

.method public static synthetic a(Landroid/view/ViewGroup;Landroid/view/MotionEvent;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->_init_$lambda$0(Landroid/view/ViewGroup;Landroid/view/MotionEvent;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$getOnWindowTouch$p(Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;)Lkotlin/jvm/functions/Function2;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->onWindowTouch:Lkotlin/jvm/functions/Function2;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$reconcile(Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;Landroid/view/ViewGroup;FF)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->reconcile(Landroid/view/ViewGroup;FF)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$settleHover(Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;Landroid/view/ViewGroup;Landroid/view/MotionEvent;[F)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->settleHover(Landroid/view/ViewGroup;Landroid/view/MotionEvent;[F)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final acquireHoverListener(Landroid/view/View;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hoverHostRefs:Ljava/util/HashMap;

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
    iget-object v1, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hoverHostRefs:Ljava/util/HashMap;

    .line 22
    .line 23
    add-int/lit8 v2, v0, 0x1

    .line 24
    .line 25
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 26
    .line 27
    .line 28
    move-result-object v2

    .line 29
    invoke-interface {v1, p1, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    if-nez v0, :cond_0

    .line 33
    .line 34
    new-instance v0, Loy2;

    .line 35
    .line 36
    invoke-direct {v0, p0, p1}, Loy2;-><init>(Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;Landroid/view/View;)V

    .line 37
    .line 38
    .line 39
    invoke-virtual {p1, v0}, Landroid/view/View;->setOnHoverListener(Landroid/view/View$OnHoverListener;)V

    .line 40
    .line 41
    .line 42
    :cond_0
    return-void
.end method

.method private static final acquireHoverListener$lambda$0(Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;Landroid/view/View;Landroid/view/View;Landroid/view/MotionEvent;)Z
    .locals 1

    .line 1
    invoke-virtual {p3}, Landroid/view/MotionEvent;->getActionMasked()I

    .line 2
    .line 3
    .line 4
    move-result p2

    .line 5
    const/4 v0, 0x7

    .line 6
    if-eq p2, v0, :cond_0

    .line 7
    .line 8
    const/16 v0, 0x9

    .line 9
    .line 10
    if-eq p2, v0, :cond_0

    .line 11
    .line 12
    const/16 p1, 0xa

    .line 13
    .line 14
    if-ne p2, p1, :cond_1

    .line 15
    .line 16
    invoke-direct {p0}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->clearAll()V

    .line 17
    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    invoke-virtual {p3}, Landroid/view/MotionEvent;->getRawX()F

    .line 21
    .line 22
    .line 23
    move-result p2

    .line 24
    invoke-virtual {p3}, Landroid/view/MotionEvent;->getRawY()F

    .line 25
    .line 26
    .line 27
    move-result p3

    .line 28
    invoke-virtual {p0, p1, p2, p3}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->recompute(Landroid/view/View;FF)V

    .line 29
    .line 30
    .line 31
    :cond_1
    :goto_0
    const/4 p0, 0x0

    .line 32
    return p0
.end method

.method private final activityWindow(Landroid/view/View;)Landroid/view/Window;
    .locals 1

    .line 1
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    :goto_0
    instance-of v0, p0, Landroid/content/ContextWrapper;

    .line 6
    .line 7
    if-eqz v0, :cond_2

    .line 8
    .line 9
    instance-of v0, p0, Landroid/app/Activity;

    .line 10
    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    check-cast p0, Landroid/app/Activity;

    .line 14
    .line 15
    invoke-virtual {p0}, Landroid/app/Activity;->getWindow()Landroid/view/Window;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0

    .line 20
    :cond_0
    instance-of v0, p0, Lcom/facebook/react/bridge/ReactContext;

    .line 21
    .line 22
    if-eqz v0, :cond_1

    .line 23
    .line 24
    move-object v0, p0

    .line 25
    check-cast v0, Lcom/facebook/react/bridge/ReactContext;

    .line 26
    .line 27
    invoke-virtual {v0}, Lcom/facebook/react/bridge/ReactContext;->getCurrentActivity()Landroid/app/Activity;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    if-eqz v0, :cond_1

    .line 32
    .line 33
    invoke-virtual {v0}, Landroid/app/Activity;->getWindow()Landroid/view/Window;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    return-object p0

    .line 38
    :cond_1
    check-cast p0, Landroid/content/ContextWrapper;

    .line 39
    .line 40
    invoke-virtual {p0}, Landroid/content/ContextWrapper;->getBaseContext()Landroid/content/Context;

    .line 41
    .line 42
    .line 43
    move-result-object p0

    .line 44
    goto :goto_0

    .line 45
    :cond_2
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 46
    .line 47
    .line 48
    move-result-object p0

    .line 49
    instance-of p1, p0, Lcom/facebook/react/bridge/ReactContext;

    .line 50
    .line 51
    const/4 v0, 0x0

    .line 52
    if-eqz p1, :cond_3

    .line 53
    .line 54
    check-cast p0, Lcom/facebook/react/bridge/ReactContext;

    .line 55
    .line 56
    goto :goto_1

    .line 57
    :cond_3
    move-object p0, v0

    .line 58
    :goto_1
    if-eqz p0, :cond_4

    .line 59
    .line 60
    invoke-virtual {p0}, Lcom/facebook/react/bridge/ReactContext;->getCurrentActivity()Landroid/app/Activity;

    .line 61
    .line 62
    .line 63
    move-result-object p0

    .line 64
    if-eqz p0, :cond_4

    .line 65
    .line 66
    invoke-virtual {p0}, Landroid/app/Activity;->getWindow()Landroid/view/Window;

    .line 67
    .line 68
    .line 69
    move-result-object p0

    .line 70
    return-object p0

    .line 71
    :cond_4
    return-object v0
.end method

.method public static synthetic b(Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;Ljava/lang/ref/WeakReference;)Z
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->installObserverOnWindow$lambda$0(Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;Ljava/lang/ref/WeakReference;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static synthetic c(Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;Landroid/view/View;Landroid/view/View;Landroid/view/MotionEvent;)Z
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->acquireHoverListener$lambda$0(Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;Landroid/view/View;Landroid/view/View;Landroid/view/MotionEvent;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private final clearAll()V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hoveredViews:Ljava/util/LinkedHashSet;

    .line 2
    .line 3
    invoke-static {v0}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    :cond_0
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    if-eqz v1, :cond_1

    .line 16
    .line 17
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    check-cast v1, Landroid/view/View;

    .line 22
    .line 23
    iget-object v2, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hoverCallbacks:Ljava/util/LinkedHashMap;

    .line 24
    .line 25
    invoke-virtual {v2, v1}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object v2

    .line 29
    check-cast v2, Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;

    .line 30
    .line 31
    if-eqz v2, :cond_0

    .line 32
    .line 33
    const/4 v3, 0x0

    .line 34
    invoke-direct {p0, v1, v2, v3}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->setHovered(Landroid/view/View;Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;Z)V

    .line 35
    .line 36
    .line 37
    goto :goto_0

    .line 38
    :cond_1
    return-void
.end method

.method private final clearHoverForWindow(Landroid/view/Window;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hoveredViews:Ljava/util/LinkedHashSet;

    .line 9
    .line 10
    invoke-static {v0}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    :cond_0
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 19
    .line 20
    .line 21
    move-result v1

    .line 22
    if-eqz v1, :cond_1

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
    invoke-virtual {v1}, Landroid/view/View;->getRootView()Landroid/view/View;

    .line 31
    .line 32
    .line 33
    move-result-object v2

    .line 34
    if-ne v2, p1, :cond_0

    .line 35
    .line 36
    iget-object v2, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hoverCallbacks:Ljava/util/LinkedHashMap;

    .line 37
    .line 38
    invoke-virtual {v2, v1}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    move-result-object v2

    .line 42
    check-cast v2, Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;

    .line 43
    .line 44
    if-eqz v2, :cond_0

    .line 45
    .line 46
    const/4 v3, 0x0

    .line 47
    invoke-direct {p0, v1, v2, v3}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->setHovered(Landroid/view/View;Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;Z)V

    .line 48
    .line 49
    .line 50
    goto :goto_0

    .line 51
    :cond_1
    return-void
.end method

.method public static synthetic d(Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;Ljava/lang/ref/WeakReference;)Z
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->removeActivityWindowObservers$lambda$0(Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;Ljava/lang/ref/WeakReference;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private final ensureWindowObserver(Landroid/view/View;)V
    .locals 1

    .line 1
    invoke-direct {p0, p1}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->activityWindow(Landroid/view/View;)Landroid/view/Window;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    if-nez p1, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    const/4 v0, 0x0

    .line 9
    invoke-direct {p0, p1, v0}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->installObserverOnWindow(Landroid/view/Window;Z)V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method private final hitTestPath(Landroid/view/ViewGroup;FF)Ljava/util/List;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/view/ViewGroup;",
            "FF)",
            "Ljava/util/List<",
            "Ljava/lang/Integer;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->tmpLocation:[I

    .line 2
    .line 3
    invoke-virtual {p1, v0}, Landroid/view/View;->getLocationOnScreen([I)V

    .line 4
    .line 5
    .line 6
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->tmpLocation:[I

    .line 7
    .line 8
    const/4 v1, 0x0

    .line 9
    aget v1, v0, v1

    .line 10
    .line 11
    int-to-float v1, v1

    .line 12
    sub-float/2addr p2, v1

    .line 13
    const/4 v1, 0x1

    .line 14
    aget v0, v0, v1

    .line 15
    .line 16
    int-to-float v0, v0

    .line 17
    sub-float/2addr p3, v0

    .line 18
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->tmpCoords:[F

    .line 19
    .line 20
    invoke-static {p2, p3, p1, p0}, Lcom/facebook/react/uimanager/TouchTargetHelper;->findTargetPathAndCoordinatesForTouch(FFLandroid/view/ViewGroup;[F)Ljava/util/List;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    new-instance p1, Ljava/util/ArrayList;

    .line 25
    .line 26
    const/16 p2, 0xa

    .line 27
    .line 28
    invoke-static {p0, p2}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 29
    .line 30
    .line 31
    move-result p2

    .line 32
    invoke-direct {p1, p2}, Ljava/util/ArrayList;-><init>(I)V

    .line 33
    .line 34
    .line 35
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 40
    .line 41
    .line 42
    move-result p2

    .line 43
    if-eqz p2, :cond_0

    .line 44
    .line 45
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 46
    .line 47
    .line 48
    move-result-object p2

    .line 49
    check-cast p2, Lcom/facebook/react/uimanager/TouchTargetHelper$ViewTarget;

    .line 50
    .line 51
    invoke-virtual {p2}, Lcom/facebook/react/uimanager/TouchTargetHelper$ViewTarget;->getViewId()I

    .line 52
    .line 53
    .line 54
    move-result p2

    .line 55
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 56
    .line 57
    .line 58
    move-result-object p2

    .line 59
    invoke-interface {p1, p2}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 60
    .line 61
    .line 62
    goto :goto_0

    .line 63
    :cond_0
    return-object p1
.end method

.method private final installObserverOnWindow(Landroid/view/Window;Z)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->observedWindows:Ljava/util/List;

    .line 2
    .line 3
    new-instance v1, Lny2;

    .line 4
    .line 5
    const/4 v2, 0x1

    .line 6
    invoke-direct {v1, p0, v2}, Lny2;-><init>(Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;B)V

    .line 7
    .line 8
    .line 9
    invoke-static {v0, v1}, Lv20;->r(Ljava/util/List;Lkotlin/jvm/functions/Function1;)V

    .line 10
    .line 11
    .line 12
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->observedWindows:Ljava/util/List;

    .line 13
    .line 14
    if-eqz v0, :cond_0

    .line 15
    .line 16
    invoke-interface {v0}, Ljava/util/Collection;->isEmpty()Z

    .line 17
    .line 18
    .line 19
    move-result v1

    .line 20
    if-nez v1, :cond_2

    .line 21
    .line 22
    :cond_0
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    :cond_1
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 27
    .line 28
    .line 29
    move-result v1

    .line 30
    if-eqz v1, :cond_2

    .line 31
    .line 32
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    move-result-object v1

    .line 36
    check-cast v1, Ljava/lang/ref/WeakReference;

    .line 37
    .line 38
    invoke-direct {p0, v1}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->liveWindow(Ljava/lang/ref/WeakReference;)Landroid/view/Window;

    .line 39
    .line 40
    .line 41
    move-result-object v1

    .line 42
    if-ne v1, p1, :cond_1

    .line 43
    .line 44
    goto :goto_0

    .line 45
    :cond_2
    invoke-virtual {p1}, Landroid/view/Window;->getCallback()Landroid/view/Window$Callback;

    .line 46
    .line 47
    .line 48
    move-result-object v0

    .line 49
    if-nez v0, :cond_3

    .line 50
    .line 51
    :goto_0
    return-void

    .line 52
    :cond_3
    new-instance v1, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;

    .line 53
    .line 54
    invoke-direct {v1, p0, p1, v0, p2}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;-><init>(Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;Landroid/view/Window;Landroid/view/Window$Callback;Z)V

    .line 55
    .line 56
    .line 57
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->observedWindows:Ljava/util/List;

    .line 58
    .line 59
    new-instance p2, Ljava/lang/ref/WeakReference;

    .line 60
    .line 61
    invoke-direct {p2, v1}, Ljava/lang/ref/WeakReference;-><init>(Ljava/lang/Object;)V

    .line 62
    .line 63
    .line 64
    invoke-interface {p0, p2}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 65
    .line 66
    .line 67
    invoke-virtual {p1, v1}, Landroid/view/Window;->setCallback(Landroid/view/Window$Callback;)V

    .line 68
    .line 69
    .line 70
    return-void
.end method

.method private static final installObserverOnWindow$lambda$0(Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;Ljava/lang/ref/WeakReference;)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->liveWindow(Ljava/lang/ref/WeakReference;)Landroid/view/Window;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    if-nez p0, :cond_0

    .line 9
    .line 10
    const/4 p0, 0x1

    .line 11
    return p0

    .line 12
    :cond_0
    const/4 p0, 0x0

    .line 13
    return p0
.end method

.method private final liveWindow(Ljava/lang/ref/WeakReference;)Landroid/view/Window;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/ref/WeakReference<",
            "Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;",
            ">;)",
            "Landroid/view/Window;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;

    .line 6
    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    invoke-virtual {p0}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->getWindowRef()Ljava/lang/ref/WeakReference;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    if-eqz p0, :cond_0

    .line 14
    .line 15
    invoke-virtual {p0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    check-cast p0, Landroid/view/Window;

    .line 20
    .line 21
    return-object p0

    .line 22
    :cond_0
    const/4 p0, 0x0

    .line 23
    return-object p0
.end method

.method private final movedBeyondSlop(Landroid/view/ViewGroup;FF)Z
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    if-eqz p1, :cond_0

    .line 3
    .line 4
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    if-nez p1, :cond_2

    .line 9
    .line 10
    :cond_0
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hoverCallbacks:Ljava/util/LinkedHashMap;

    .line 11
    .line 12
    invoke-virtual {p0}, Ljava/util/LinkedHashMap;->keySet()Ljava/util/Set;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    invoke-static {p0}, Lp20;->z(Ljava/lang/Iterable;)Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    check-cast p0, Landroid/view/View;

    .line 24
    .line 25
    if-eqz p0, :cond_1

    .line 26
    .line 27
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    :goto_0
    move-object p1, p0

    .line 32
    goto :goto_1

    .line 33
    :cond_1
    const/4 p0, 0x0

    .line 34
    goto :goto_0

    .line 35
    :goto_1
    if-nez p1, :cond_2

    .line 36
    .line 37
    return v0

    .line 38
    :cond_2
    invoke-static {p1}, Landroid/view/ViewConfiguration;->get(Landroid/content/Context;)Landroid/view/ViewConfiguration;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    invoke-virtual {p0}, Landroid/view/ViewConfiguration;->getScaledTouchSlop()I

    .line 43
    .line 44
    .line 45
    move-result p0

    .line 46
    int-to-float p0, p0

    .line 47
    mul-float/2addr p2, p2

    .line 48
    mul-float/2addr p3, p3

    .line 49
    add-float/2addr p3, p2

    .line 50
    mul-float/2addr p0, p0

    .line 51
    cmpl-float p0, p3, p0

    .line 52
    .line 53
    if-lez p0, :cond_3

    .line 54
    .line 55
    return v0

    .line 56
    :cond_3
    const/4 p0, 0x0

    .line 57
    return p0
.end method

.method private final reconcile(Landroid/view/ViewGroup;FF)V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hoverCallbacks:Ljava/util/LinkedHashMap;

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
    if-nez p1, :cond_0

    .line 10
    .line 11
    sget-object p1, Lvk0;->W:Lvk0;

    .line 12
    .line 13
    goto :goto_0

    .line 14
    :cond_0
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hitTestPath(Landroid/view/ViewGroup;FF)Ljava/util/List;

    .line 15
    .line 16
    .line 17
    move-result-object p1

    .line 18
    :goto_0
    iget-object p2, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hoverCallbacks:Ljava/util/LinkedHashMap;

    .line 19
    .line 20
    invoke-interface {p2}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 21
    .line 22
    .line 23
    move-result-object p2

    .line 24
    invoke-interface {p2}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 25
    .line 26
    .line 27
    move-result-object p2

    .line 28
    :goto_1
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 29
    .line 30
    .line 31
    move-result p3

    .line 32
    if-eqz p3, :cond_1

    .line 33
    .line 34
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    move-result-object p3

    .line 38
    check-cast p3, Ljava/util/Map$Entry;

    .line 39
    .line 40
    invoke-interface {p3}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    move-result-object v0

    .line 44
    check-cast v0, Landroid/view/View;

    .line 45
    .line 46
    invoke-interface {p3}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object p3

    .line 50
    check-cast p3, Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;

    .line 51
    .line 52
    invoke-virtual {v0}, Landroid/view/View;->getId()I

    .line 53
    .line 54
    .line 55
    move-result v1

    .line 56
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 57
    .line 58
    .line 59
    move-result-object v1

    .line 60
    invoke-interface {p1, v1}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 61
    .line 62
    .line 63
    move-result v1

    .line 64
    invoke-direct {p0, v0, p3, v1}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->setHovered(Landroid/view/View;Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;Z)V

    .line 65
    .line 66
    .line 67
    goto :goto_1

    .line 68
    :cond_1
    return-void
.end method

.method private final releaseHoverListener(Landroid/view/View;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hoverHostRefs:Ljava/util/HashMap;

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
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hoverHostRefs:Ljava/util/HashMap;

    .line 22
    .line 23
    const/4 v1, 0x1

    .line 24
    if-le v0, v1, :cond_0

    .line 25
    .line 26
    sub-int/2addr v0, v1

    .line 27
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    invoke-interface {p0, p1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    return-void

    .line 35
    :cond_0
    invoke-virtual {p0, p1}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    const/4 p0, 0x0

    .line 39
    invoke-virtual {p1, p0}, Landroid/view/View;->setOnHoverListener(Landroid/view/View$OnHoverListener;)V

    .line 40
    .line 41
    .line 42
    return-void
.end method

.method private final removeActivityWindowObservers()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->observedWindows:Ljava/util/List;

    .line 2
    .line 3
    new-instance v1, Lny2;

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v1, p0, v2}, Lny2;-><init>(Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;B)V

    .line 7
    .line 8
    .line 9
    invoke-static {v0, v1}, Lv20;->r(Ljava/util/List;Lkotlin/jvm/functions/Function1;)V

    .line 10
    .line 11
    .line 12
    invoke-direct {p0}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->clearAll()V

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method private static final removeActivityWindowObservers$lambda$0(Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;Ljava/lang/ref/WeakReference;)Z
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    check-cast p1, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;

    .line 9
    .line 10
    const/4 v0, 0x1

    .line 11
    if-nez p1, :cond_0

    .line 12
    .line 13
    return v0

    .line 14
    :cond_0
    invoke-virtual {p1}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->isExtra()Z

    .line 15
    .line 16
    .line 17
    move-result v1

    .line 18
    if-eqz v1, :cond_1

    .line 19
    .line 20
    const/4 p0, 0x0

    .line 21
    return p0

    .line 22
    :cond_1
    invoke-direct {p0, p1}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->restoreCallback(Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;)V

    .line 23
    .line 24
    .line 25
    return v0
.end method

.method private final removeObserverFromWindow(Landroid/view/Window;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->observedWindows:Ljava/util/List;

    .line 2
    .line 3
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    :cond_0
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    if-eqz v1, :cond_2

    .line 12
    .line 13
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    check-cast v1, Ljava/lang/ref/WeakReference;

    .line 18
    .line 19
    invoke-virtual {v1}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object v1

    .line 23
    check-cast v1, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;

    .line 24
    .line 25
    if-nez v1, :cond_1

    .line 26
    .line 27
    invoke-interface {v0}, Ljava/util/Iterator;->remove()V

    .line 28
    .line 29
    .line 30
    goto :goto_0

    .line 31
    :cond_1
    invoke-virtual {v1}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->getWindowRef()Ljava/lang/ref/WeakReference;

    .line 32
    .line 33
    .line 34
    move-result-object v2

    .line 35
    invoke-virtual {v2}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-result-object v2

    .line 39
    if-ne v2, p1, :cond_0

    .line 40
    .line 41
    invoke-direct {p0, v1}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->restoreCallback(Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;)V

    .line 42
    .line 43
    .line 44
    invoke-interface {v0}, Ljava/util/Iterator;->remove()V

    .line 45
    .line 46
    .line 47
    goto :goto_0

    .line 48
    :cond_2
    return-void
.end method

.method private final restoreCallback(Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->getWindowRef()Ljava/lang/ref/WeakReference;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Landroid/view/Window;

    .line 10
    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    invoke-virtual {p0}, Landroid/view/Window;->getCallback()Landroid/view/Window$Callback;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    if-ne v0, p1, :cond_0

    .line 18
    .line 19
    invoke-virtual {p1}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->getOriginal()Landroid/view/Window$Callback;

    .line 20
    .line 21
    .line 22
    move-result-object p1

    .line 23
    invoke-virtual {p0, p1}, Landroid/view/Window;->setCallback(Landroid/view/Window$Callback;)V

    .line 24
    .line 25
    .line 26
    :cond_0
    return-void
.end method

.method private final setHovered(Landroid/view/View;Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;Z)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hoveredViews:Ljava/util/LinkedHashSet;

    .line 2
    .line 3
    invoke-virtual {v0, p1}, Ljava/util/AbstractCollection;->contains(Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-ne v0, p3, :cond_0

    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hoveredViews:Ljava/util/LinkedHashSet;

    .line 11
    .line 12
    if-eqz p3, :cond_1

    .line 13
    .line 14
    invoke-virtual {p0, p1}, Ljava/util/AbstractCollection;->add(Ljava/lang/Object;)Z

    .line 15
    .line 16
    .line 17
    goto :goto_0

    .line 18
    :cond_1
    invoke-virtual {p0, p1}, Ljava/util/AbstractCollection;->remove(Ljava/lang/Object;)Z

    .line 19
    .line 20
    .line 21
    :goto_0
    invoke-virtual {p2, p3}, Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;->onSelectorStateChanged(Z)V

    .line 22
    .line 23
    .line 24
    return-void
.end method

.method private final settleHover(Landroid/view/ViewGroup;Landroid/view/MotionEvent;[F)V
    .locals 5

    .line 1
    invoke-virtual {p0, p2}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->isGestureSettled(Landroid/view/MotionEvent;)Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-nez v0, :cond_3

    .line 6
    .line 7
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getDownTime()J

    .line 8
    .line 9
    .line 10
    move-result-wide v0

    .line 11
    iput-wide v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->settledGestureDownTime:J

    .line 12
    .line 13
    const/4 v0, 0x0

    .line 14
    invoke-virtual {p2, v0}, Landroid/view/MotionEvent;->findPointerIndex(I)I

    .line 15
    .line 16
    .line 17
    move-result v1

    .line 18
    if-ltz v1, :cond_3

    .line 19
    .line 20
    iget-object v2, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hoveredViews:Ljava/util/LinkedHashSet;

    .line 21
    .line 22
    invoke-virtual {v2}, Ljava/util/AbstractCollection;->isEmpty()Z

    .line 23
    .line 24
    .line 25
    move-result v2

    .line 26
    if-nez v2, :cond_3

    .line 27
    .line 28
    invoke-virtual {p2, v1}, Landroid/view/MotionEvent;->getX(I)F

    .line 29
    .line 30
    .line 31
    move-result v2

    .line 32
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getRawX()F

    .line 33
    .line 34
    .line 35
    move-result v3

    .line 36
    invoke-virtual {p2, v0}, Landroid/view/MotionEvent;->getX(I)F

    .line 37
    .line 38
    .line 39
    move-result v4

    .line 40
    sub-float/2addr v3, v4

    .line 41
    add-float/2addr v3, v2

    .line 42
    invoke-virtual {p2, v1}, Landroid/view/MotionEvent;->getY(I)F

    .line 43
    .line 44
    .line 45
    move-result v1

    .line 46
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getRawY()F

    .line 47
    .line 48
    .line 49
    move-result v2

    .line 50
    invoke-virtual {p2, v0}, Landroid/view/MotionEvent;->getY(I)F

    .line 51
    .line 52
    .line 53
    move-result p2

    .line 54
    sub-float/2addr v2, p2

    .line 55
    add-float/2addr v2, v1

    .line 56
    if-eqz p3, :cond_0

    .line 57
    .line 58
    aget p2, p3, v0

    .line 59
    .line 60
    sub-float p2, v3, p2

    .line 61
    .line 62
    const/4 v1, 0x1

    .line 63
    aget p3, p3, v1

    .line 64
    .line 65
    sub-float p3, v2, p3

    .line 66
    .line 67
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->movedBeyondSlop(Landroid/view/ViewGroup;FF)Z

    .line 68
    .line 69
    .line 70
    move-result p2

    .line 71
    if-eqz p2, :cond_3

    .line 72
    .line 73
    :cond_0
    if-nez p1, :cond_1

    .line 74
    .line 75
    sget-object p1, Lvk0;->W:Lvk0;

    .line 76
    .line 77
    goto :goto_0

    .line 78
    :cond_1
    invoke-direct {p0, p1, v3, v2}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hitTestPath(Landroid/view/ViewGroup;FF)Ljava/util/List;

    .line 79
    .line 80
    .line 81
    move-result-object p1

    .line 82
    :goto_0
    iget-object p2, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hoveredViews:Ljava/util/LinkedHashSet;

    .line 83
    .line 84
    invoke-static {p2}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 85
    .line 86
    .line 87
    move-result-object p2

    .line 88
    invoke-interface {p2}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 89
    .line 90
    .line 91
    move-result-object p2

    .line 92
    :cond_2
    :goto_1
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 93
    .line 94
    .line 95
    move-result p3

    .line 96
    if-eqz p3, :cond_3

    .line 97
    .line 98
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 99
    .line 100
    .line 101
    move-result-object p3

    .line 102
    check-cast p3, Landroid/view/View;

    .line 103
    .line 104
    invoke-virtual {p3}, Landroid/view/View;->getId()I

    .line 105
    .line 106
    .line 107
    move-result v1

    .line 108
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 109
    .line 110
    .line 111
    move-result-object v1

    .line 112
    invoke-interface {p1, v1}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 113
    .line 114
    .line 115
    move-result v1

    .line 116
    if-nez v1, :cond_2

    .line 117
    .line 118
    iget-object v1, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hoverCallbacks:Ljava/util/LinkedHashMap;

    .line 119
    .line 120
    invoke-virtual {v1, p3}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 121
    .line 122
    .line 123
    move-result-object v1

    .line 124
    check-cast v1, Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;

    .line 125
    .line 126
    if-eqz v1, :cond_2

    .line 127
    .line 128
    invoke-direct {p0, p3, v1, v0}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->setHovered(Landroid/view/View;Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;Z)V

    .line 129
    .line 130
    .line 131
    goto :goto_1

    .line 132
    :cond_3
    return-void
.end method

.method private final unhoverWhere(Lkotlin/jvm/functions/Function1;)V
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
        }
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hoveredViews:Ljava/util/LinkedHashSet;

    .line 2
    .line 3
    invoke-static {v0}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    :cond_0
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    if-eqz v1, :cond_1

    .line 16
    .line 17
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    check-cast v1, Landroid/view/View;

    .line 22
    .line 23
    invoke-interface {p1, v1}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    move-result-object v2

    .line 27
    check-cast v2, Ljava/lang/Boolean;

    .line 28
    .line 29
    invoke-virtual {v2}, Ljava/lang/Boolean;->booleanValue()Z

    .line 30
    .line 31
    .line 32
    move-result v2

    .line 33
    if-eqz v2, :cond_0

    .line 34
    .line 35
    iget-object v2, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hoverCallbacks:Ljava/util/LinkedHashMap;

    .line 36
    .line 37
    invoke-virtual {v2, v1}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 38
    .line 39
    .line 40
    move-result-object v2

    .line 41
    check-cast v2, Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;

    .line 42
    .line 43
    if-eqz v2, :cond_0

    .line 44
    .line 45
    const/4 v3, 0x0

    .line 46
    invoke-direct {p0, v1, v2, v3}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->setHovered(Landroid/view/View;Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;Z)V

    .line 47
    .line 48
    .line 49
    goto :goto_0

    .line 50
    :cond_1
    return-void
.end method


# virtual methods
.method public final hitTestTagsAt(Landroid/view/View;FF)Ljava/util/List;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/view/View;",
            "FF)",
            "Ljava/util/List<",
            "Ljava/lang/Integer;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Landroid/view/View;->getRootView()Landroid/view/View;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    instance-of v0, p1, Landroid/view/ViewGroup;

    .line 9
    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    check-cast p1, Landroid/view/ViewGroup;

    .line 13
    .line 14
    goto :goto_0

    .line 15
    :cond_0
    const/4 p1, 0x0

    .line 16
    :goto_0
    if-nez p1, :cond_1

    .line 17
    .line 18
    sget-object p0, Lvk0;->W:Lvk0;

    .line 19
    .line 20
    return-object p0

    .line 21
    :cond_1
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hitTestPath(Landroid/view/ViewGroup;FF)Ljava/util/List;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    return-object p0
.end method

.method public final isGestureSettled(Landroid/view/MotionEvent;)Z
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getDownTime()J

    .line 5
    .line 6
    .line 7
    move-result-wide v0

    .line 8
    iget-wide p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->settledGestureDownTime:J

    .line 9
    .line 10
    cmp-long p0, v0, p0

    .line 11
    .line 12
    if-nez p0, :cond_0

    .line 13
    .line 14
    const/4 p0, 0x1

    .line 15
    return p0

    .line 16
    :cond_0
    const/4 p0, 0x0

    .line 17
    return p0
.end method

.method public final isWindowObserved(Landroid/view/View;)Z
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Landroid/view/View;->getRootView()Landroid/view/View;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->observedWindows:Ljava/util/List;

    .line 9
    .line 10
    const/4 v1, 0x0

    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    invoke-interface {v0}, Ljava/util/Collection;->isEmpty()Z

    .line 14
    .line 15
    .line 16
    move-result v2

    .line 17
    if-eqz v2, :cond_0

    .line 18
    .line 19
    return v1

    .line 20
    :cond_0
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    :cond_1
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 25
    .line 26
    .line 27
    move-result v2

    .line 28
    if-eqz v2, :cond_3

    .line 29
    .line 30
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object v2

    .line 34
    check-cast v2, Ljava/lang/ref/WeakReference;

    .line 35
    .line 36
    invoke-direct {p0, v2}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->liveWindow(Ljava/lang/ref/WeakReference;)Landroid/view/Window;

    .line 37
    .line 38
    .line 39
    move-result-object v2

    .line 40
    if-eqz v2, :cond_2

    .line 41
    .line 42
    invoke-virtual {v2}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    .line 43
    .line 44
    .line 45
    move-result-object v2

    .line 46
    goto :goto_0

    .line 47
    :cond_2
    const/4 v2, 0x0

    .line 48
    :goto_0
    if-ne v2, p1, :cond_1

    .line 49
    .line 50
    const/4 p0, 0x1

    .line 51
    return p0

    .line 52
    :cond_3
    return v1
.end method

.method public final observeExtraWindow(Landroid/view/Window;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x1

    .line 5
    invoke-direct {p0, p1, v0}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->installObserverOnWindow(Landroid/view/Window;Z)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public final onViewTouchCancel(Landroid/view/View;Landroid/view/MotionEvent;)V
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
    invoke-virtual {p0, p1}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->isWindowObserved(Landroid/view/View;)Z

    .line 8
    .line 9
    .line 10
    move-result p1

    .line 11
    if-nez p1, :cond_0

    .line 12
    .line 13
    invoke-virtual {p0, p2}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->isGestureSettled(Landroid/view/MotionEvent;)Z

    .line 14
    .line 15
    .line 16
    move-result p1

    .line 17
    if-nez p1, :cond_0

    .line 18
    .line 19
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getDownTime()J

    .line 20
    .line 21
    .line 22
    move-result-wide p1

    .line 23
    iput-wide p1, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->settledGestureDownTime:J

    .line 24
    .line 25
    invoke-direct {p0}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->clearAll()V

    .line 26
    .line 27
    .line 28
    :cond_0
    return-void
.end method

.method public final onViewTouchUp(Landroid/view/View;Landroid/view/MotionEvent;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0, p1}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->isWindowObserved(Landroid/view/View;)Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    return-void

    .line 14
    :cond_0
    invoke-virtual {p1}, Landroid/view/View;->getRootView()Landroid/view/View;

    .line 15
    .line 16
    .line 17
    move-result-object p1

    .line 18
    instance-of v0, p1, Landroid/view/ViewGroup;

    .line 19
    .line 20
    const/4 v1, 0x0

    .line 21
    if-eqz v0, :cond_1

    .line 22
    .line 23
    check-cast p1, Landroid/view/ViewGroup;

    .line 24
    .line 25
    goto :goto_0

    .line 26
    :cond_1
    move-object p1, v1

    .line 27
    :goto_0
    invoke-direct {p0, p1, p2, v1}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->settleHover(Landroid/view/ViewGroup;Landroid/view/MotionEvent;[F)V

    .line 28
    .line 29
    .line 30
    return-void
.end method

.method public final recompute(Landroid/view/View;FF)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Landroid/view/View;->getRootView()Landroid/view/View;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    instance-of v0, p1, Landroid/view/ViewGroup;

    .line 9
    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    check-cast p1, Landroid/view/ViewGroup;

    .line 13
    .line 14
    goto :goto_0

    .line 15
    :cond_0
    const/4 p1, 0x0

    .line 16
    :goto_0
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->reconcile(Landroid/view/ViewGroup;FF)V

    .line 17
    .line 18
    .line 19
    return-void
.end method

.method public final register(Landroid/view/View;Landroid/view/View;Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;)V
    .locals 1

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
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hoverCallbacks:Ljava/util/LinkedHashMap;

    .line 11
    .line 12
    invoke-interface {v0, p1, p3}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    invoke-direct {p0, p2}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->acquireHoverListener(Landroid/view/View;)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {p0, p1}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->retainWindowObserver(Landroid/view/View;)V

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method public final releaseWindowObserver()V
    .locals 1

    .line 1
    iget v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->windowObserverRetainCount:I

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    add-int/lit8 v0, v0, -0x1

    .line 6
    .line 7
    iput v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->windowObserverRetainCount:I

    .line 8
    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    invoke-direct {p0}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->removeActivityWindowObservers()V

    .line 12
    .line 13
    .line 14
    :cond_0
    return-void
.end method

.method public final retainWindowObserver(Landroid/view/View;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->windowObserverRetainCount:I

    .line 5
    .line 6
    add-int/lit8 v0, v0, 0x1

    .line 7
    .line 8
    iput v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->windowObserverRetainCount:I

    .line 9
    .line 10
    invoke-direct {p0, p1}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->ensureWindowObserver(Landroid/view/View;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public final stopObservingExtraWindow(Landroid/view/Window;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->removeObserverFromWindow(Landroid/view/Window;)V

    .line 5
    .line 6
    .line 7
    invoke-direct {p0, p1}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->clearHoverForWindow(Landroid/view/Window;)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public final uninstall()V
    .locals 3

    .line 1
    const/4 v0, 0x0

    .line 2
    iput v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->windowObserverRetainCount:I

    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->observedWindows:Ljava/util/List;

    .line 5
    .line 6
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    :cond_0
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    if-eqz v1, :cond_1

    .line 15
    .line 16
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    check-cast v1, Ljava/lang/ref/WeakReference;

    .line 21
    .line 22
    invoke-virtual {v1}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v1

    .line 26
    check-cast v1, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;

    .line 27
    .line 28
    if-eqz v1, :cond_0

    .line 29
    .line 30
    invoke-direct {p0, v1}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->restoreCallback(Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;)V

    .line 31
    .line 32
    .line 33
    goto :goto_0

    .line 34
    :cond_1
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->observedWindows:Ljava/util/List;

    .line 35
    .line 36
    invoke-interface {v0}, Ljava/util/List;->clear()V

    .line 37
    .line 38
    .line 39
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hoverHostRefs:Ljava/util/HashMap;

    .line 40
    .line 41
    invoke-virtual {v0}, Ljava/util/HashMap;->keySet()Ljava/util/Set;

    .line 42
    .line 43
    .line 44
    move-result-object v0

    .line 45
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 46
    .line 47
    .line 48
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 49
    .line 50
    .line 51
    move-result-object v0

    .line 52
    :goto_1
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 53
    .line 54
    .line 55
    move-result v1

    .line 56
    if-eqz v1, :cond_2

    .line 57
    .line 58
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    move-result-object v1

    .line 62
    check-cast v1, Landroid/view/View;

    .line 63
    .line 64
    const/4 v2, 0x0

    .line 65
    invoke-virtual {v1, v2}, Landroid/view/View;->setOnHoverListener(Landroid/view/View$OnHoverListener;)V

    .line 66
    .line 67
    .line 68
    goto :goto_1

    .line 69
    :cond_2
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hoverHostRefs:Ljava/util/HashMap;

    .line 70
    .line 71
    invoke-virtual {v0}, Ljava/util/HashMap;->clear()V

    .line 72
    .line 73
    .line 74
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hoverCallbacks:Ljava/util/LinkedHashMap;

    .line 75
    .line 76
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->clear()V

    .line 77
    .line 78
    .line 79
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hoveredViews:Ljava/util/LinkedHashSet;

    .line 80
    .line 81
    invoke-virtual {p0}, Ljava/util/AbstractCollection;->clear()V

    .line 82
    .line 83
    .line 84
    return-void
.end method

.method public final unregister(Landroid/view/View;Landroid/view/View;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hoverCallbacks:Ljava/util/LinkedHashMap;

    .line 8
    .line 9
    invoke-virtual {v0, p1}, Ljava/util/AbstractMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    check-cast v0, Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;

    .line 14
    .line 15
    iget-object v1, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->hoveredViews:Ljava/util/LinkedHashSet;

    .line 16
    .line 17
    invoke-virtual {v1, p1}, Ljava/util/AbstractCollection;->remove(Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result p1

    .line 21
    if-eqz p1, :cond_0

    .line 22
    .line 23
    if-eqz v0, :cond_0

    .line 24
    .line 25
    const/4 p1, 0x0

    .line 26
    invoke-virtual {v0, p1}, Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;->onSelectorStateChanged(Z)V

    .line 27
    .line 28
    .line 29
    :cond_0
    invoke-direct {p0, p2}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->releaseHoverListener(Landroid/view/View;)V

    .line 30
    .line 31
    .line 32
    invoke-virtual {p0}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->releaseWindowObserver()V

    .line 33
    .line 34
    .line 35
    return-void
.end method
