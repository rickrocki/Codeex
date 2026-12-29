.class public final Lcom/facebook/react/runtime/ReactSurfaceView;
.super Lcom/facebook/react/ReactRootView;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/runtime/ReactSurfaceView$Companion;
    }
.end annotation


# static fields
.field private static final Companion:Lcom/facebook/react/runtime/ReactSurfaceView$Companion;

.field private static final TAG:Ljava/lang/String; = "ReactSurfaceView"


# instance fields
.field private heightMeasureSpec:I

.field private jsKeyDispatcher:Lcom/facebook/react/uimanager/JSKeyDispatcher;

.field private jsPointerDispatcher:Lcom/facebook/react/uimanager/JSPointerDispatcher;

.field private final jsTouchDispatcher:Lcom/facebook/react/uimanager/JSTouchDispatcher;

.field private final surface:Lcom/facebook/react/runtime/ReactSurfaceImpl;

.field private wasMeasured:Z

.field private widthMeasureSpec:I


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/runtime/ReactSurfaceView$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/runtime/ReactSurfaceView$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/runtime/ReactSurfaceView;->Companion:Lcom/facebook/react/runtime/ReactSurfaceView$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Landroid/content/Context;Lcom/facebook/react/runtime/ReactSurfaceImpl;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/react/ReactRootView;-><init>(Landroid/content/Context;)V

    .line 5
    .line 6
    .line 7
    iput-object p2, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->surface:Lcom/facebook/react/runtime/ReactSurfaceImpl;

    .line 8
    .line 9
    new-instance p1, Lcom/facebook/react/uimanager/JSTouchDispatcher;

    .line 10
    .line 11
    invoke-direct {p1, p0}, Lcom/facebook/react/uimanager/JSTouchDispatcher;-><init>(Landroid/view/ViewGroup;)V

    .line 12
    .line 13
    .line 14
    iput-object p1, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->jsTouchDispatcher:Lcom/facebook/react/uimanager/JSTouchDispatcher;

    .line 15
    .line 16
    sget-boolean p1, Lcom/facebook/react/config/ReactFeatureFlags;->dispatchPointerEvents:Z

    .line 17
    .line 18
    if-eqz p1, :cond_0

    .line 19
    .line 20
    new-instance p1, Lcom/facebook/react/uimanager/JSPointerDispatcher;

    .line 21
    .line 22
    invoke-direct {p1, p0}, Lcom/facebook/react/uimanager/JSPointerDispatcher;-><init>(Landroid/view/ViewGroup;)V

    .line 23
    .line 24
    .line 25
    iput-object p1, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->jsPointerDispatcher:Lcom/facebook/react/uimanager/JSPointerDispatcher;

    .line 26
    .line 27
    :cond_0
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->enableKeyEvents()Z

    .line 28
    .line 29
    .line 30
    move-result p1

    .line 31
    if-eqz p1, :cond_1

    .line 32
    .line 33
    new-instance p1, Lcom/facebook/react/uimanager/JSKeyDispatcher;

    .line 34
    .line 35
    invoke-direct {p1}, Lcom/facebook/react/uimanager/JSKeyDispatcher;-><init>()V

    .line 36
    .line 37
    .line 38
    iput-object p1, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->jsKeyDispatcher:Lcom/facebook/react/uimanager/JSKeyDispatcher;

    .line 39
    .line 40
    :cond_1
    return-void
.end method

.method private final getViewportOffset()Landroid/graphics/Point;
    .locals 5

    .line 1
    const/4 v0, 0x2

    .line 2
    new-array v0, v0, [I

    .line 3
    .line 4
    invoke-virtual {p0, v0}, Landroid/view/View;->getLocationInWindow([I)V

    .line 5
    .line 6
    .line 7
    invoke-static {}, Lcom/facebook/react/views/view/WindowUtilKt;->isEdgeToEdgeFeatureFlagOn()Z

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    const/4 v2, 0x1

    .line 12
    const/4 v3, 0x0

    .line 13
    if-nez v1, :cond_0

    .line 14
    .line 15
    sget-object v1, Lu63;->a:Ljava/util/WeakHashMap;

    .line 16
    .line 17
    invoke-static {p0}, Lo63;->a(Landroid/view/View;)Lhb3;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    if-eqz p0, :cond_0

    .line 22
    .line 23
    const/16 v1, 0x81

    .line 24
    .line 25
    iget-object p0, p0, Lhb3;->a:Ldb3;

    .line 26
    .line 27
    invoke-virtual {p0, v1}, Ldb3;->h(I)Lhf1;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 32
    .line 33
    .line 34
    aget v1, v0, v3

    .line 35
    .line 36
    iget v4, p0, Lhf1;->a:I

    .line 37
    .line 38
    sub-int/2addr v1, v4

    .line 39
    aput v1, v0, v3

    .line 40
    .line 41
    aget v1, v0, v2

    .line 42
    .line 43
    iget p0, p0, Lhf1;->b:I

    .line 44
    .line 45
    sub-int/2addr v1, p0

    .line 46
    aput v1, v0, v2

    .line 47
    .line 48
    :cond_0
    new-instance p0, Landroid/graphics/Point;

    .line 49
    .line 50
    aget v1, v0, v3

    .line 51
    .line 52
    aget v0, v0, v2

    .line 53
    .line 54
    invoke-direct {p0, v1, v0}, Landroid/graphics/Point;-><init>(II)V

    .line 55
    .line 56
    .line 57
    return-object p0
.end method


# virtual methods
.method public dispatchJSKeyEvent(Landroid/view/KeyEvent;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->jsKeyDispatcher:Lcom/facebook/react/uimanager/JSKeyDispatcher;

    .line 5
    .line 6
    const-string v1, "ReactSurfaceView"

    .line 7
    .line 8
    if-nez v0, :cond_0

    .line 9
    .line 10
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->enableKeyEvents()Z

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    if-eqz p0, :cond_1

    .line 15
    .line 16
    const-string p0, "Unable to dispatch key events to JS before the dispatcher is available"

    .line 17
    .line 18
    invoke-static {v1, p0}, Lgq0;->w(Ljava/lang/String;Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
    return-void

    .line 22
    :cond_0
    iget-object v0, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->surface:Lcom/facebook/react/runtime/ReactSurfaceImpl;

    .line 23
    .line 24
    invoke-virtual {v0}, Lcom/facebook/react/runtime/ReactSurfaceImpl;->getEventDispatcher$ReactAndroid()Lcom/facebook/react/uimanager/events/EventDispatcher;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    if-eqz v0, :cond_2

    .line 29
    .line 30
    iget-object v1, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->jsKeyDispatcher:Lcom/facebook/react/uimanager/JSKeyDispatcher;

    .line 31
    .line 32
    if-eqz v1, :cond_1

    .line 33
    .line 34
    iget-object p0, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->surface:Lcom/facebook/react/runtime/ReactSurfaceImpl;

    .line 35
    .line 36
    invoke-virtual {p0}, Lcom/facebook/react/runtime/ReactSurfaceImpl;->getSurfaceID()I

    .line 37
    .line 38
    .line 39
    move-result p0

    .line 40
    invoke-virtual {v1, p1, v0, p0}, Lcom/facebook/react/uimanager/JSKeyDispatcher;->handleKeyEvent(Landroid/view/KeyEvent;Lcom/facebook/react/uimanager/events/EventDispatcher;I)V

    .line 41
    .line 42
    .line 43
    :cond_1
    return-void

    .line 44
    :cond_2
    const-string p0, "Unable to dispatch key events to JS as the React instance has not been attached"

    .line 45
    .line 46
    invoke-static {v1, p0}, Lgq0;->w(Ljava/lang/String;Ljava/lang/String;)V

    .line 47
    .line 48
    .line 49
    return-void
.end method

.method public dispatchJSPointerEvent(Landroid/view/MotionEvent;Z)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->jsPointerDispatcher:Lcom/facebook/react/uimanager/JSPointerDispatcher;

    .line 5
    .line 6
    const-string v1, "ReactSurfaceView"

    .line 7
    .line 8
    if-nez v0, :cond_0

    .line 9
    .line 10
    sget-boolean p0, Lcom/facebook/react/config/ReactFeatureFlags;->dispatchPointerEvents:Z

    .line 11
    .line 12
    if-eqz p0, :cond_1

    .line 13
    .line 14
    const-string p0, "Unable to dispatch pointer events to JS before the dispatcher is available"

    .line 15
    .line 16
    invoke-static {v1, p0}, Lgq0;->w(Ljava/lang/String;Ljava/lang/String;)V

    .line 17
    .line 18
    .line 19
    return-void

    .line 20
    :cond_0
    iget-object v0, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->surface:Lcom/facebook/react/runtime/ReactSurfaceImpl;

    .line 21
    .line 22
    invoke-virtual {v0}, Lcom/facebook/react/runtime/ReactSurfaceImpl;->getEventDispatcher$ReactAndroid()Lcom/facebook/react/uimanager/events/EventDispatcher;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    if-eqz v0, :cond_2

    .line 27
    .line 28
    iget-object p0, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->jsPointerDispatcher:Lcom/facebook/react/uimanager/JSPointerDispatcher;

    .line 29
    .line 30
    if-eqz p0, :cond_1

    .line 31
    .line 32
    invoke-virtual {p0, p1, v0, p2}, Lcom/facebook/react/uimanager/JSPointerDispatcher;->handleMotionEvent(Landroid/view/MotionEvent;Lcom/facebook/react/uimanager/events/EventDispatcher;Z)V

    .line 33
    .line 34
    .line 35
    :cond_1
    return-void

    .line 36
    :cond_2
    const-string p0, "Unable to dispatch pointer events to JS as the React instance has not been attached"

    .line 37
    .line 38
    invoke-static {v1, p0}, Lgq0;->w(Ljava/lang/String;Ljava/lang/String;)V

    .line 39
    .line 40
    .line 41
    return-void
.end method

.method public dispatchJSTouchEvent(Landroid/view/MotionEvent;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->surface:Lcom/facebook/react/runtime/ReactSurfaceImpl;

    .line 5
    .line 6
    invoke-virtual {v0}, Lcom/facebook/react/runtime/ReactSurfaceImpl;->getEventDispatcher$ReactAndroid()Lcom/facebook/react/uimanager/events/EventDispatcher;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    if-eqz v0, :cond_1

    .line 11
    .line 12
    iget-object v1, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->jsTouchDispatcher:Lcom/facebook/react/uimanager/JSTouchDispatcher;

    .line 13
    .line 14
    iget-object p0, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->surface:Lcom/facebook/react/runtime/ReactSurfaceImpl;

    .line 15
    .line 16
    invoke-virtual {p0}, Lcom/facebook/react/runtime/ReactSurfaceImpl;->getReactHost$ReactAndroid()Lcom/facebook/react/runtime/ReactHostImpl;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    if-eqz p0, :cond_0

    .line 21
    .line 22
    invoke-virtual {p0}, Lcom/facebook/react/runtime/ReactHostImpl;->getCurrentReactContext()Lcom/facebook/react/bridge/ReactContext;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    goto :goto_0

    .line 27
    :cond_0
    const/4 p0, 0x0

    .line 28
    :goto_0
    invoke-virtual {v1, p1, v0, p0}, Lcom/facebook/react/uimanager/JSTouchDispatcher;->handleTouchEvent(Landroid/view/MotionEvent;Lcom/facebook/react/uimanager/events/EventDispatcher;Lcom/facebook/react/bridge/ReactContext;)V

    .line 29
    .line 30
    .line 31
    return-void

    .line 32
    :cond_1
    const-string p0, "ReactSurfaceView"

    .line 33
    .line 34
    const-string p1, "Unable to dispatch touch events to JS as the React instance has not been attached"

    .line 35
    .line 36
    invoke-static {p0, p1}, Lgq0;->w(Ljava/lang/String;Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    return-void
.end method

.method public getCurrentReactContext()Lcom/facebook/react/bridge/ReactContext;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->surface:Lcom/facebook/react/runtime/ReactSurfaceImpl;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/facebook/react/runtime/ReactSurfaceImpl;->isAttached$ReactAndroid()Z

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
    iget-object p0, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->surface:Lcom/facebook/react/runtime/ReactSurfaceImpl;

    .line 11
    .line 12
    invoke-virtual {p0}, Lcom/facebook/react/runtime/ReactSurfaceImpl;->getReactHost$ReactAndroid()Lcom/facebook/react/runtime/ReactHostImpl;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    if-eqz p0, :cond_0

    .line 17
    .line 18
    invoke-virtual {p0}, Lcom/facebook/react/runtime/ReactHostImpl;->getCurrentReactContext()Lcom/facebook/react/bridge/ReactContext;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0

    .line 23
    :cond_0
    return-object v1
.end method

.method public getJSModuleName()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->surface:Lcom/facebook/react/runtime/ReactSurfaceImpl;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/facebook/react/runtime/ReactSurfaceImpl;->getModuleName()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final getSurface$ReactAndroid()Lcom/facebook/react/runtime/ReactSurfaceImpl;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->surface:Lcom/facebook/react/runtime/ReactSurfaceImpl;

    .line 2
    .line 3
    return-object p0
.end method

.method public handleException(Ljava/lang/Throwable;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lcom/facebook/react/uimanager/IllegalViewOperationException;

    .line 5
    .line 6
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    const-string v2, ""

    .line 11
    .line 12
    invoke-static {v1, v2}, Ljava/util/Objects;->toString(Ljava/lang/Object;Ljava/lang/String;)Ljava/lang/String;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    invoke-direct {v0, v1, p0, p1}, Lcom/facebook/react/uimanager/IllegalViewOperationException;-><init>(Ljava/lang/String;Landroid/view/View;Ljava/lang/Throwable;)V

    .line 20
    .line 21
    .line 22
    iget-object p0, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->surface:Lcom/facebook/react/runtime/ReactSurfaceImpl;

    .line 23
    .line 24
    invoke-virtual {p0}, Lcom/facebook/react/runtime/ReactSurfaceImpl;->getReactHost$ReactAndroid()Lcom/facebook/react/runtime/ReactHostImpl;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    if-eqz p0, :cond_0

    .line 29
    .line 30
    invoke-virtual {p0, v0}, Lcom/facebook/react/runtime/ReactHostImpl;->handleHostException$ReactAndroid(Ljava/lang/Exception;)V

    .line 31
    .line 32
    .line 33
    return-void

    .line 34
    :cond_0
    throw v0
.end method

.method public hasActiveReactContext()Z
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->surface:Lcom/facebook/react/runtime/ReactSurfaceImpl;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/facebook/react/runtime/ReactSurfaceImpl;->isAttached$ReactAndroid()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_1

    .line 8
    .line 9
    iget-object p0, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->surface:Lcom/facebook/react/runtime/ReactSurfaceImpl;

    .line 10
    .line 11
    invoke-virtual {p0}, Lcom/facebook/react/runtime/ReactSurfaceImpl;->getReactHost$ReactAndroid()Lcom/facebook/react/runtime/ReactHostImpl;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    if-eqz p0, :cond_0

    .line 16
    .line 17
    invoke-virtual {p0}, Lcom/facebook/react/runtime/ReactHostImpl;->getCurrentReactContext()Lcom/facebook/react/bridge/ReactContext;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    goto :goto_0

    .line 22
    :cond_0
    const/4 p0, 0x0

    .line 23
    :goto_0
    if-eqz p0, :cond_1

    .line 24
    .line 25
    const/4 p0, 0x1

    .line 26
    return p0

    .line 27
    :cond_1
    const/4 p0, 0x0

    .line 28
    return p0
.end method

.method public hasActiveReactInstance()Z
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->surface:Lcom/facebook/react/runtime/ReactSurfaceImpl;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/facebook/react/runtime/ReactSurfaceImpl;->isAttached$ReactAndroid()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    iget-object p0, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->surface:Lcom/facebook/react/runtime/ReactSurfaceImpl;

    .line 10
    .line 11
    invoke-virtual {p0}, Lcom/facebook/react/runtime/ReactSurfaceImpl;->getReactHost$ReactAndroid()Lcom/facebook/react/runtime/ReactHostImpl;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    if-eqz p0, :cond_0

    .line 16
    .line 17
    invoke-virtual {p0}, Lcom/facebook/react/runtime/ReactHostImpl;->isInstanceInitialized$ReactAndroid()Z

    .line 18
    .line 19
    .line 20
    move-result p0

    .line 21
    const/4 v0, 0x1

    .line 22
    if-ne p0, v0, :cond_0

    .line 23
    .line 24
    return v0

    .line 25
    :cond_0
    const/4 p0, 0x0

    .line 26
    return p0
.end method

.method public isViewAttachedToReactInstance()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->surface:Lcom/facebook/react/runtime/ReactSurfaceImpl;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/facebook/react/runtime/ReactSurfaceImpl;->isAttached$ReactAndroid()Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public onChildEndedNativeGesture(Landroid/view/View;Landroid/view/MotionEvent;)V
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
    iget-object p1, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->surface:Lcom/facebook/react/runtime/ReactSurfaceImpl;

    .line 8
    .line 9
    invoke-virtual {p1}, Lcom/facebook/react/runtime/ReactSurfaceImpl;->getEventDispatcher$ReactAndroid()Lcom/facebook/react/uimanager/events/EventDispatcher;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    if-eqz p1, :cond_0

    .line 14
    .line 15
    iget-object v0, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->jsTouchDispatcher:Lcom/facebook/react/uimanager/JSTouchDispatcher;

    .line 16
    .line 17
    invoke-virtual {v0, p2, p1}, Lcom/facebook/react/uimanager/JSTouchDispatcher;->onChildEndedNativeGesture(Landroid/view/MotionEvent;Lcom/facebook/react/uimanager/events/EventDispatcher;)V

    .line 18
    .line 19
    .line 20
    iget-object p0, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->jsPointerDispatcher:Lcom/facebook/react/uimanager/JSPointerDispatcher;

    .line 21
    .line 22
    if-eqz p0, :cond_0

    .line 23
    .line 24
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/JSPointerDispatcher;->onChildEndedNativeGesture()V

    .line 25
    .line 26
    .line 27
    :cond_0
    return-void
.end method

.method public onChildStartedNativeGesture(Landroid/view/View;Landroid/view/MotionEvent;)V
    .locals 3

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->surface:Lcom/facebook/react/runtime/ReactSurfaceImpl;

    .line 5
    .line 6
    invoke-virtual {v0}, Lcom/facebook/react/runtime/ReactSurfaceImpl;->getEventDispatcher$ReactAndroid()Lcom/facebook/react/uimanager/events/EventDispatcher;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    if-eqz v0, :cond_1

    .line 11
    .line 12
    iget-object v1, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->jsTouchDispatcher:Lcom/facebook/react/uimanager/JSTouchDispatcher;

    .line 13
    .line 14
    iget-object v2, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->surface:Lcom/facebook/react/runtime/ReactSurfaceImpl;

    .line 15
    .line 16
    invoke-virtual {v2}, Lcom/facebook/react/runtime/ReactSurfaceImpl;->getReactHost$ReactAndroid()Lcom/facebook/react/runtime/ReactHostImpl;

    .line 17
    .line 18
    .line 19
    move-result-object v2

    .line 20
    if-eqz v2, :cond_0

    .line 21
    .line 22
    invoke-virtual {v2}, Lcom/facebook/react/runtime/ReactHostImpl;->getCurrentReactContext()Lcom/facebook/react/bridge/ReactContext;

    .line 23
    .line 24
    .line 25
    move-result-object v2

    .line 26
    goto :goto_0

    .line 27
    :cond_0
    const/4 v2, 0x0

    .line 28
    :goto_0
    invoke-virtual {v1, p2, v0, v2}, Lcom/facebook/react/uimanager/JSTouchDispatcher;->onChildStartedNativeGesture(Landroid/view/MotionEvent;Lcom/facebook/react/uimanager/events/EventDispatcher;Lcom/facebook/react/bridge/ReactContext;)V

    .line 29
    .line 30
    .line 31
    if-eqz p1, :cond_1

    .line 32
    .line 33
    iget-object p0, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->jsPointerDispatcher:Lcom/facebook/react/uimanager/JSPointerDispatcher;

    .line 34
    .line 35
    if-eqz p0, :cond_1

    .line 36
    .line 37
    invoke-virtual {p0, p1, p2, v0}, Lcom/facebook/react/uimanager/JSPointerDispatcher;->onChildStartedNativeGesture(Landroid/view/View;Landroid/view/MotionEvent;Lcom/facebook/react/uimanager/events/EventDispatcher;)V

    .line 38
    .line 39
    .line 40
    :cond_1
    return-void
.end method

.method public onFocusChanged(ZILandroid/graphics/Rect;)V
    .locals 0

    .line 1
    invoke-super {p0, p1, p2, p3}, Lcom/facebook/react/ReactRootView;->onFocusChanged(ZILandroid/graphics/Rect;)V

    .line 2
    .line 3
    .line 4
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->enableKeyEvents()Z

    .line 5
    .line 6
    .line 7
    move-result p2

    .line 8
    if-eqz p2, :cond_2

    .line 9
    .line 10
    if-eqz p1, :cond_1

    .line 11
    .line 12
    invoke-virtual {p0}, Landroid/view/ViewGroup;->getFocusedChild()Landroid/view/View;

    .line 13
    .line 14
    .line 15
    move-result-object p1

    .line 16
    if-eqz p1, :cond_0

    .line 17
    .line 18
    invoke-virtual {p1}, Landroid/view/View;->getId()I

    .line 19
    .line 20
    .line 21
    move-result p1

    .line 22
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 23
    .line 24
    .line 25
    move-result-object p1

    .line 26
    goto :goto_0

    .line 27
    :cond_0
    const/4 p1, 0x0

    .line 28
    :goto_0
    if-eqz p1, :cond_2

    .line 29
    .line 30
    iget-object p0, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->jsKeyDispatcher:Lcom/facebook/react/uimanager/JSKeyDispatcher;

    .line 31
    .line 32
    if-eqz p0, :cond_2

    .line 33
    .line 34
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 35
    .line 36
    .line 37
    move-result p1

    .line 38
    invoke-virtual {p0, p1}, Lcom/facebook/react/uimanager/JSKeyDispatcher;->setFocusedView(I)V

    .line 39
    .line 40
    .line 41
    return-void

    .line 42
    :cond_1
    iget-object p0, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->jsKeyDispatcher:Lcom/facebook/react/uimanager/JSKeyDispatcher;

    .line 43
    .line 44
    if-eqz p0, :cond_2

    .line 45
    .line 46
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/JSKeyDispatcher;->clearFocus()V

    .line 47
    .line 48
    .line 49
    :cond_2
    return-void
.end method

.method public onLayout(ZIIII)V
    .locals 0

    .line 1
    iget-boolean p2, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->wasMeasured:Z

    .line 2
    .line 3
    if-eqz p2, :cond_0

    .line 4
    .line 5
    if-eqz p1, :cond_0

    .line 6
    .line 7
    invoke-direct {p0}, Lcom/facebook/react/runtime/ReactSurfaceView;->getViewportOffset()Landroid/graphics/Point;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    iget-object p2, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->surface:Lcom/facebook/react/runtime/ReactSurfaceImpl;

    .line 12
    .line 13
    iget p3, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->widthMeasureSpec:I

    .line 14
    .line 15
    iget p0, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->heightMeasureSpec:I

    .line 16
    .line 17
    iget p4, p1, Landroid/graphics/Point;->x:I

    .line 18
    .line 19
    iget p1, p1, Landroid/graphics/Point;->y:I

    .line 20
    .line 21
    invoke-virtual {p2, p3, p0, p4, p1}, Lcom/facebook/react/runtime/ReactSurfaceImpl;->updateLayoutSpecs$ReactAndroid(IIII)V

    .line 22
    .line 23
    .line 24
    :cond_0
    return-void
.end method

.method public onMeasure(II)V
    .locals 8

    .line 1
    const-string v0, "ReactSurfaceView.onMeasure"

    .line 2
    .line 3
    invoke-static {v0}, Lyy3;->g(Ljava/lang/String;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-static {v0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    invoke-static {p1}, Landroid/view/View$MeasureSpec;->getMode(I)I

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    const/4 v1, 0x0

    .line 15
    const/high16 v2, -0x80000000

    .line 16
    .line 17
    if-eq v0, v2, :cond_0

    .line 18
    .line 19
    if-eqz v0, :cond_0

    .line 20
    .line 21
    invoke-static {p1}, Landroid/view/View$MeasureSpec;->getSize(I)I

    .line 22
    .line 23
    .line 24
    move-result v0

    .line 25
    goto :goto_1

    .line 26
    :cond_0
    invoke-virtual {p0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 27
    .line 28
    .line 29
    move-result v0

    .line 30
    move v3, v1

    .line 31
    move v4, v3

    .line 32
    :goto_0
    if-ge v4, v0, :cond_1

    .line 33
    .line 34
    invoke-virtual {p0, v4}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 35
    .line 36
    .line 37
    move-result-object v5

    .line 38
    invoke-virtual {v5}, Landroid/view/View;->getLeft()I

    .line 39
    .line 40
    .line 41
    move-result v6

    .line 42
    invoke-virtual {v5}, Landroid/view/View;->getMeasuredWidth()I

    .line 43
    .line 44
    .line 45
    move-result v7

    .line 46
    add-int/2addr v7, v6

    .line 47
    invoke-virtual {v5}, Landroid/view/View;->getPaddingLeft()I

    .line 48
    .line 49
    .line 50
    move-result v6

    .line 51
    add-int/2addr v6, v7

    .line 52
    invoke-virtual {v5}, Landroid/view/View;->getPaddingRight()I

    .line 53
    .line 54
    .line 55
    move-result v5

    .line 56
    add-int/2addr v5, v6

    .line 57
    invoke-static {v3, v5}, Ljava/lang/Math;->max(II)I

    .line 58
    .line 59
    .line 60
    move-result v3

    .line 61
    add-int/lit8 v4, v4, 0x1

    .line 62
    .line 63
    goto :goto_0

    .line 64
    :cond_1
    move v0, v3

    .line 65
    :goto_1
    invoke-static {p2}, Landroid/view/View$MeasureSpec;->getMode(I)I

    .line 66
    .line 67
    .line 68
    move-result v3

    .line 69
    if-eq v3, v2, :cond_2

    .line 70
    .line 71
    if-eqz v3, :cond_2

    .line 72
    .line 73
    invoke-static {p2}, Landroid/view/View$MeasureSpec;->getSize(I)I

    .line 74
    .line 75
    .line 76
    move-result v1

    .line 77
    goto :goto_3

    .line 78
    :cond_2
    invoke-virtual {p0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 79
    .line 80
    .line 81
    move-result v2

    .line 82
    move v3, v1

    .line 83
    :goto_2
    if-ge v1, v2, :cond_3

    .line 84
    .line 85
    invoke-virtual {p0, v1}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 86
    .line 87
    .line 88
    move-result-object v4

    .line 89
    invoke-virtual {v4}, Landroid/view/View;->getTop()I

    .line 90
    .line 91
    .line 92
    move-result v5

    .line 93
    invoke-virtual {v4}, Landroid/view/View;->getMeasuredHeight()I

    .line 94
    .line 95
    .line 96
    move-result v6

    .line 97
    add-int/2addr v6, v5

    .line 98
    invoke-virtual {v4}, Landroid/view/View;->getPaddingTop()I

    .line 99
    .line 100
    .line 101
    move-result v5

    .line 102
    add-int/2addr v5, v6

    .line 103
    invoke-virtual {v4}, Landroid/view/View;->getPaddingBottom()I

    .line 104
    .line 105
    .line 106
    move-result v4

    .line 107
    add-int/2addr v4, v5

    .line 108
    invoke-static {v3, v4}, Ljava/lang/Math;->max(II)I

    .line 109
    .line 110
    .line 111
    move-result v3

    .line 112
    add-int/lit8 v1, v1, 0x1

    .line 113
    .line 114
    goto :goto_2

    .line 115
    :cond_3
    move v1, v3

    .line 116
    :goto_3
    invoke-virtual {p0, v0, v1}, Landroid/view/View;->setMeasuredDimension(II)V

    .line 117
    .line 118
    .line 119
    const/4 v0, 0x1

    .line 120
    iput-boolean v0, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->wasMeasured:Z

    .line 121
    .line 122
    iput p1, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->widthMeasureSpec:I

    .line 123
    .line 124
    iput p2, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->heightMeasureSpec:I

    .line 125
    .line 126
    invoke-direct {p0}, Lcom/facebook/react/runtime/ReactSurfaceView;->getViewportOffset()Landroid/graphics/Point;

    .line 127
    .line 128
    .line 129
    move-result-object v0

    .line 130
    iget-object p0, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->surface:Lcom/facebook/react/runtime/ReactSurfaceImpl;

    .line 131
    .line 132
    iget v1, v0, Landroid/graphics/Point;->x:I

    .line 133
    .line 134
    iget v0, v0, Landroid/graphics/Point;->y:I

    .line 135
    .line 136
    invoke-virtual {p0, p1, p2, v1, v0}, Lcom/facebook/react/runtime/ReactSurfaceImpl;->updateLayoutSpecs$ReactAndroid(IIII)V

    .line 137
    .line 138
    .line 139
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 140
    .line 141
    .line 142
    return-void
.end method

.method public requestChildFocus(Landroid/view/View;Landroid/view/View;)V
    .locals 0

    .line 1
    invoke-super {p0, p1, p2}, Lcom/facebook/react/ReactRootView;->requestChildFocus(Landroid/view/View;Landroid/view/View;)V

    .line 2
    .line 3
    .line 4
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->enableKeyEvents()Z

    .line 5
    .line 6
    .line 7
    move-result p1

    .line 8
    if-eqz p1, :cond_1

    .line 9
    .line 10
    if-eqz p2, :cond_0

    .line 11
    .line 12
    invoke-virtual {p2}, Landroid/view/View;->getId()I

    .line 13
    .line 14
    .line 15
    move-result p1

    .line 16
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 17
    .line 18
    .line 19
    move-result-object p1

    .line 20
    goto :goto_0

    .line 21
    :cond_0
    const/4 p1, 0x0

    .line 22
    :goto_0
    if-eqz p1, :cond_1

    .line 23
    .line 24
    iget-object p0, p0, Lcom/facebook/react/runtime/ReactSurfaceView;->jsKeyDispatcher:Lcom/facebook/react/uimanager/JSKeyDispatcher;

    .line 25
    .line 26
    if-eqz p0, :cond_1

    .line 27
    .line 28
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 29
    .line 30
    .line 31
    move-result p1

    .line 32
    invoke-virtual {p0, p1}, Lcom/facebook/react/uimanager/JSKeyDispatcher;->setFocusedView(I)V

    .line 33
    .line 34
    .line 35
    :cond_1
    return-void
.end method

.method public requestDisallowInterceptTouchEvent(Z)V
    .locals 0

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    invoke-interface {p0, p1}, Landroid/view/ViewParent;->requestDisallowInterceptTouchEvent(Z)V

    .line 8
    .line 9
    .line 10
    :cond_0
    return-void
.end method
