.class public Lcom/facebook/react/views/scroll/ReactNestedScrollView;
.super Landroidx/core/widget/NestedScrollView;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/uimanager/ReactClippingViewGroup;
.implements Landroid/view/ViewGroup$OnHierarchyChangeListener;
.implements Landroid/view/View$OnLayoutChangeListener;
.implements Lcom/facebook/react/views/scroll/ReactAccessibleScrollView;
.implements Lcom/facebook/react/uimanager/ReactOverflowViewWithInset;
.implements Lcom/facebook/react/views/scroll/ReactScrollViewHelper$HasScrollState;
.implements Lcom/facebook/react/views/scroll/ReactScrollViewHelper$HasStateWrapper;
.implements Lcom/facebook/react/views/scroll/ReactScrollViewHelper$HasFlingAnimator;
.implements Lcom/facebook/react/views/scroll/ReactScrollViewHelper$HasScrollEventThrottle;
.implements Lcom/facebook/react/views/scroll/ReactScrollViewHelper$HasSmoothScroll;
.implements Lcom/facebook/react/views/scroll/VirtualViewContainer;
.implements Lcom/facebook/react/uimanager/HasChildPressedStateDelay;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/views/scroll/ReactNestedScrollView$Companion;,
        Lcom/facebook/react/views/scroll/ReactNestedScrollView$WhenMappings;
    }
.end annotation


# static fields
.field private static final Companion:Lcom/facebook/react/views/scroll/ReactNestedScrollView$Companion;

.field private static final UNSET_CONTENT_OFFSET:I = -0x1

.field private static scrollerField:Ljava/lang/reflect/Field;

.field private static triedToGetScrollerField:Z


# instance fields
.field private _overflow:Lcom/facebook/react/uimanager/style/Overflow;

.field private _overflowInset:Landroid/graphics/Rect;

.field private _reactScrollViewScrollState:Lcom/facebook/react/views/scroll/ReactScrollViewHelper$ReactScrollViewScrollState;

.field private _removeClippedSubviews:Z

.field private _virtualViewContainerState:Lcom/facebook/react/views/scroll/VirtualViewContainerState;

.field private activelyScrolling:Z

.field private clippingRect:Landroid/graphics/Rect;

.field private contentView:Landroid/view/View;

.field private currentContentOffset:Lcom/facebook/react/bridge/ReadableMap;

.field private final defaultFlingAnimator:Landroid/animation/ValueAnimator;

.field private disableIntervalMomentum:Z

.field private dragging:Z

.field private emittedOverScrollSinceScrollBegin:Z

.field private endBackground:Landroid/graphics/drawable/Drawable;

.field private endFillColor:I

.field private fadingEdgeLengthEnd:I

.field private fadingEdgeLengthStart:I

.field private final fpsListener:Lcom/facebook/react/views/scroll/FpsListener;

.field private hasChildPressedStateDelay:Ljava/lang/Boolean;

.field private lastScrollDispatchTime:J

.field private maintainVisibleContentPositionHelper:Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper<",
            "Lcom/facebook/react/views/scroll/ReactNestedScrollView;",
            ">;"
        }
    .end annotation
.end field

.field private final onScrollDispatchHelper:Lcom/facebook/react/views/scroll/OnScrollDispatchHelper;

.field private pagingEnabled:Z

.field private pendingContentOffsetX:I

.field private pendingContentOffsetY:I

.field private pointerEvents:Lcom/facebook/react/uimanager/PointerEvents;

.field private postTouchRunnable:Ljava/lang/Runnable;

.field private scrollEnabled:Z

.field private scrollEventThrottle:I

.field private scrollPerfTag:Ljava/lang/String;

.field private final scroller:Landroid/widget/OverScroller;

.field private scrollsChildToFocus:Z

.field private sendMomentumEvents:Z

.field private snapInterval:I

.field private snapOffsets:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Ljava/lang/Integer;",
            ">;"
        }
    .end annotation
.end field

.field private snapToAlignment:I

.field private snapToEnd:Z

.field private snapToStart:Z

.field private stateWrapper:Lcom/facebook/react/uimanager/StateWrapper;

.field private final tempRect:Landroid/graphics/Rect;

.field private final velocityHelper:Lcom/facebook/react/views/scroll/VelocityHelper;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/views/scroll/ReactNestedScrollView$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/views/scroll/ReactNestedScrollView$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->Companion:Lcom/facebook/react/views/scroll/ReactNestedScrollView$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Landroid/content/Context;)V
    .locals 2

    .line 131
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    const/4 v0, 0x0

    const/4 v1, 0x2

    invoke-direct {p0, p1, v0, v1, v0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;-><init>(Landroid/content/Context;Lcom/facebook/react/views/scroll/FpsListener;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    return-void
.end method

.method public constructor <init>(Landroid/content/Context;Lcom/facebook/react/views/scroll/FpsListener;)V
    .locals 12

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Landroidx/core/widget/NestedScrollView;-><init>(Landroid/content/Context;)V

    .line 5
    .line 6
    .line 7
    iput-object p2, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->fpsListener:Lcom/facebook/react/views/scroll/FpsListener;

    .line 8
    .line 9
    const/4 p1, 0x1

    .line 10
    iput-boolean p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scrollEnabled:Z

    .line 11
    .line 12
    sget-object p2, Lcom/facebook/react/uimanager/PointerEvents;->AUTO:Lcom/facebook/react/uimanager/PointerEvents;

    .line 13
    .line 14
    iput-object p2, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->pointerEvents:Lcom/facebook/react/uimanager/PointerEvents;

    .line 15
    .line 16
    new-instance p2, Lcom/facebook/react/views/scroll/OnScrollDispatchHelper;

    .line 17
    .line 18
    invoke-direct {p2}, Lcom/facebook/react/views/scroll/OnScrollDispatchHelper;-><init>()V

    .line 19
    .line 20
    .line 21
    iput-object p2, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->onScrollDispatchHelper:Lcom/facebook/react/views/scroll/OnScrollDispatchHelper;

    .line 22
    .line 23
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getOverScrollerFromParent()Landroid/widget/OverScroller;

    .line 24
    .line 25
    .line 26
    move-result-object p2

    .line 27
    iput-object p2, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scroller:Landroid/widget/OverScroller;

    .line 28
    .line 29
    new-instance p2, Lcom/facebook/react/views/scroll/VelocityHelper;

    .line 30
    .line 31
    invoke-direct {p2}, Lcom/facebook/react/views/scroll/VelocityHelper;-><init>()V

    .line 32
    .line 33
    .line 34
    iput-object p2, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->velocityHelper:Lcom/facebook/react/views/scroll/VelocityHelper;

    .line 35
    .line 36
    new-instance p2, Landroid/graphics/Rect;

    .line 37
    .line 38
    invoke-direct {p2}, Landroid/graphics/Rect;-><init>()V

    .line 39
    .line 40
    .line 41
    iput-object p2, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->tempRect:Landroid/graphics/Rect;

    .line 42
    .line 43
    const/4 p2, 0x0

    .line 44
    filled-new-array {p2, p2}, [I

    .line 45
    .line 46
    .line 47
    move-result-object v0

    .line 48
    const-string v1, "scrollY"

    .line 49
    .line 50
    invoke-static {p0, v1, v0}, Landroid/animation/ObjectAnimator;->ofInt(Ljava/lang/Object;Ljava/lang/String;[I)Landroid/animation/ObjectAnimator;

    .line 51
    .line 52
    .line 53
    move-result-object v0

    .line 54
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 55
    .line 56
    .line 57
    iput-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->defaultFlingAnimator:Landroid/animation/ValueAnimator;

    .line 58
    .line 59
    new-instance v0, Landroid/graphics/Rect;

    .line 60
    .line 61
    invoke-direct {v0}, Landroid/graphics/Rect;-><init>()V

    .line 62
    .line 63
    .line 64
    iput-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->_overflowInset:Landroid/graphics/Rect;

    .line 65
    .line 66
    new-instance v1, Lcom/facebook/react/views/scroll/ReactScrollViewHelper$ReactScrollViewScrollState;

    .line 67
    .line 68
    const/16 v10, 0xff

    .line 69
    .line 70
    const/4 v11, 0x0

    .line 71
    const/4 v2, 0x0

    .line 72
    const/4 v3, 0x0

    .line 73
    const/4 v4, 0x0

    .line 74
    const/4 v5, 0x0

    .line 75
    const/4 v6, 0x0

    .line 76
    const/4 v7, 0x0

    .line 77
    const/4 v8, 0x0

    .line 78
    const/4 v9, 0x0

    .line 79
    invoke-direct/range {v1 .. v11}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper$ReactScrollViewScrollState;-><init>(Landroid/graphics/Point;IILandroid/graphics/Point;ZZFZILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 80
    .line 81
    .line 82
    iput-object v1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->_reactScrollViewScrollState:Lcom/facebook/react/views/scroll/ReactScrollViewHelper$ReactScrollViewScrollState;

    .line 83
    .line 84
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->enablePropsUpdateReconciliationAndroid()Z

    .line 85
    .line 86
    .line 87
    move-result v0

    .line 88
    if-eqz v0, :cond_0

    .line 89
    .line 90
    sget-object v0, Lcom/facebook/react/uimanager/style/Overflow;->VISIBLE:Lcom/facebook/react/uimanager/style/Overflow;

    .line 91
    .line 92
    goto :goto_0

    .line 93
    :cond_0
    sget-object v0, Lcom/facebook/react/uimanager/style/Overflow;->SCROLL:Lcom/facebook/react/uimanager/style/Overflow;

    .line 94
    .line 95
    :goto_0
    iput-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->_overflow:Lcom/facebook/react/uimanager/style/Overflow;

    .line 96
    .line 97
    iput-boolean p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->snapToStart:Z

    .line 98
    .line 99
    iput-boolean p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->snapToEnd:Z

    .line 100
    .line 101
    const/4 v0, -0x1

    .line 102
    iput v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->pendingContentOffsetX:I

    .line 103
    .line 104
    iput v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->pendingContentOffsetY:I

    .line 105
    .line 106
    iput-boolean p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scrollsChildToFocus:Z

    .line 107
    .line 108
    invoke-virtual {p0, p0}, Landroid/view/ViewGroup;->setOnHierarchyChangeListener(Landroid/view/ViewGroup$OnHierarchyChangeListener;)V

    .line 109
    .line 110
    .line 111
    const/high16 p1, 0x2000000

    .line 112
    .line 113
    invoke-virtual {p0, p1}, Landroid/view/View;->setScrollBarStyle(I)V

    .line 114
    .line 115
    .line 116
    invoke-virtual {p0, p2}, Landroid/view/ViewGroup;->setClipChildren(Z)V

    .line 117
    .line 118
    .line 119
    new-instance p1, Lcom/facebook/react/views/scroll/ReactScrollViewAccessibilityDelegate;

    .line 120
    .line 121
    invoke-direct {p1}, Lcom/facebook/react/views/scroll/ReactScrollViewAccessibilityDelegate;-><init>()V

    .line 122
    .line 123
    .line 124
    invoke-static {p0, p1}, Lu63;->m(Landroid/view/View;Lt0;)V

    .line 125
    .line 126
    .line 127
    invoke-direct {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->initView()V

    .line 128
    .line 129
    .line 130
    return-void
.end method

.method public synthetic constructor <init>(Landroid/content/Context;Lcom/facebook/react/views/scroll/FpsListener;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    and-int/lit8 p3, p3, 0x2

    if-eqz p3, :cond_0

    const/4 p2, 0x0

    .line 132
    :cond_0
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;-><init>(Landroid/content/Context;Lcom/facebook/react/views/scroll/FpsListener;)V

    return-void
.end method

.method public static final synthetic access$disableFpsListener(Lcom/facebook/react/views/scroll/ReactNestedScrollView;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->disableFpsListener()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$flingAndSnap(Lcom/facebook/react/views/scroll/ReactNestedScrollView;I)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->flingAndSnap(I)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getActivelyScrolling$p(Lcom/facebook/react/views/scroll/ReactNestedScrollView;)Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->activelyScrolling:Z

    .line 2
    .line 3
    return p0
.end method

.method public static final synthetic access$getPagingEnabled$p(Lcom/facebook/react/views/scroll/ReactNestedScrollView;)Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->pagingEnabled:Z

    .line 2
    .line 3
    return p0
.end method

.method public static final synthetic access$getSendMomentumEvents$p(Lcom/facebook/react/views/scroll/ReactNestedScrollView;)Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->sendMomentumEvents:Z

    .line 2
    .line 3
    return p0
.end method

.method public static final synthetic access$setActivelyScrolling$p(Lcom/facebook/react/views/scroll/ReactNestedScrollView;Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->activelyScrolling:Z

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setPostTouchRunnable$p(Lcom/facebook/react/views/scroll/ReactNestedScrollView;Ljava/lang/Runnable;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->postTouchRunnable:Ljava/lang/Runnable;

    .line 2
    .line 3
    return-void
.end method

.method private final cancelPostTouchScrolling()V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->postTouchRunnable:Ljava/lang/Runnable;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0, v0}, Landroid/view/View;->removeCallbacks(Ljava/lang/Runnable;)Z

    .line 6
    .line 7
    .line 8
    const/4 v0, 0x0

    .line 9
    iput-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->postTouchRunnable:Ljava/lang/Runnable;

    .line 10
    .line 11
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getFlingAnimator()Landroid/animation/ValueAnimator;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    invoke-virtual {p0}, Landroid/animation/ValueAnimator;->cancel()V

    .line 16
    .line 17
    .line 18
    :cond_0
    return-void
.end method

.method private final correctFlingVelocityY(I)I
    .locals 2

    .line 1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 v1, 0x1c

    .line 4
    .line 5
    if-eq v0, v1, :cond_0

    .line 6
    .line 7
    return p1

    .line 8
    :cond_0
    iget-object p0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->onScrollDispatchHelper:Lcom/facebook/react/views/scroll/OnScrollDispatchHelper;

    .line 9
    .line 10
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/OnScrollDispatchHelper;->getYFlingVelocity()F

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    invoke-static {p0}, Ljava/lang/Math;->signum(F)F

    .line 15
    .line 16
    .line 17
    move-result p0

    .line 18
    const/4 v0, 0x0

    .line 19
    cmpg-float v0, p0, v0

    .line 20
    .line 21
    if-nez v0, :cond_1

    .line 22
    .line 23
    int-to-float p0, p1

    .line 24
    invoke-static {p0}, Ljava/lang/Math;->signum(F)F

    .line 25
    .line 26
    .line 27
    move-result p0

    .line 28
    :cond_1
    invoke-static {p1}, Ljava/lang/Math;->abs(I)I

    .line 29
    .line 30
    .line 31
    move-result p1

    .line 32
    int-to-float p1, p1

    .line 33
    mul-float/2addr p1, p0

    .line 34
    float-to-int p0, p1

    .line 35
    return p0
.end method

.method private final disableFpsListener()V
    .locals 2

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->isScrollPerfLoggingEnabled()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_2

    .line 6
    .line 7
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->fpsListener:Lcom/facebook/react/views/scroll/FpsListener;

    .line 8
    .line 9
    const-string v1, "Required value was null."

    .line 10
    .line 11
    if-eqz v0, :cond_1

    .line 12
    .line 13
    iget-object p0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scrollPerfTag:Ljava/lang/String;

    .line 14
    .line 15
    if-eqz p0, :cond_0

    .line 16
    .line 17
    invoke-interface {v0, p0}, Lcom/facebook/react/views/scroll/FpsListener;->disable(Ljava/lang/String;)V

    .line 18
    .line 19
    .line 20
    return-void

    .line 21
    :cond_0
    invoke-static {v1}, Lyt2;->d(Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    return-void

    .line 25
    :cond_1
    invoke-static {v1}, Lyt2;->d(Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    :cond_2
    return-void
.end method

.method private static final dispatchGenericMotionEvent$lambda$0(Lcom/facebook/react/views/scroll/ReactNestedScrollView;F)V
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->postTouchRunnable:Ljava/lang/Runnable;

    .line 3
    .line 4
    invoke-static {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollViewKt;->access$isVerticallyInverted(Landroid/view/View;)Z

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    invoke-static {p1}, Ljava/lang/Math;->signum(F)F

    .line 9
    .line 10
    .line 11
    move-result p1

    .line 12
    if-nez v0, :cond_0

    .line 13
    .line 14
    neg-float p1, p1

    .line 15
    :cond_0
    float-to-int p1, p1

    .line 16
    iget-boolean v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->disableIntervalMomentum:Z

    .line 17
    .line 18
    const/4 v1, 0x0

    .line 19
    if-eqz v0, :cond_1

    .line 20
    .line 21
    move p1, v1

    .line 22
    :cond_1
    invoke-direct {p0, p1}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->flingAndSnap(I)V

    .line 23
    .line 24
    .line 25
    invoke-direct {p0, v1, p1}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->handlePostTouchScrolling(II)V

    .line 26
    .line 27
    .line 28
    return-void
.end method

.method private final enableFpsListener()V
    .locals 2

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->isScrollPerfLoggingEnabled()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_2

    .line 6
    .line 7
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->fpsListener:Lcom/facebook/react/views/scroll/FpsListener;

    .line 8
    .line 9
    const-string v1, "Required value was null."

    .line 10
    .line 11
    if-eqz v0, :cond_1

    .line 12
    .line 13
    iget-object p0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scrollPerfTag:Ljava/lang/String;

    .line 14
    .line 15
    if-eqz p0, :cond_0

    .line 16
    .line 17
    invoke-interface {v0, p0}, Lcom/facebook/react/views/scroll/FpsListener;->enable(Ljava/lang/String;)V

    .line 18
    .line 19
    .line 20
    return-void

    .line 21
    :cond_0
    invoke-static {v1}, Lyt2;->d(Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    return-void

    .line 25
    :cond_1
    invoke-static {v1}, Lyt2;->d(Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    :cond_2
    return-void
.end method

.method private final flingAndSnap(I)V
    .locals 28

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    invoke-virtual {v0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    if-gtz v1, :cond_0

    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    iget v1, v0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->snapInterval:I

    .line 11
    .line 12
    if-nez v1, :cond_1

    .line 13
    .line 14
    iget-object v1, v0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->snapOffsets:Ljava/util/List;

    .line 15
    .line 16
    if-nez v1, :cond_1

    .line 17
    .line 18
    iget v1, v0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->snapToAlignment:I

    .line 19
    .line 20
    if-nez v1, :cond_1

    .line 21
    .line 22
    invoke-direct/range {p0 .. p1}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->smoothScrollAndSnap(I)V

    .line 23
    .line 24
    .line 25
    return-void

    .line 26
    :cond_1
    invoke-virtual {v0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getFlingAnimator()Landroid/animation/ValueAnimator;

    .line 27
    .line 28
    .line 29
    move-result-object v1

    .line 30
    iget-object v2, v0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->defaultFlingAnimator:Landroid/animation/ValueAnimator;

    .line 31
    .line 32
    const/4 v3, 0x1

    .line 33
    const/4 v4, 0x0

    .line 34
    if-eq v1, v2, :cond_2

    .line 35
    .line 36
    move v1, v3

    .line 37
    goto :goto_0

    .line 38
    :cond_2
    move v1, v4

    .line 39
    :goto_0
    invoke-direct {v0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getMaxScrollY()I

    .line 40
    .line 41
    .line 42
    move-result v2

    .line 43
    invoke-direct/range {p0 .. p1}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->predictFinalScrollPosition(I)I

    .line 44
    .line 45
    .line 46
    move-result v5

    .line 47
    iget-boolean v6, v0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->disableIntervalMomentum:Z

    .line 48
    .line 49
    if-eqz v6, :cond_3

    .line 50
    .line 51
    invoke-virtual {v0}, Landroid/view/View;->getScrollY()I

    .line 52
    .line 53
    .line 54
    move-result v5

    .line 55
    :cond_3
    invoke-virtual {v0}, Landroid/view/View;->getHeight()I

    .line 56
    .line 57
    .line 58
    move-result v6

    .line 59
    invoke-virtual {v0}, Landroid/view/View;->getPaddingBottom()I

    .line 60
    .line 61
    .line 62
    move-result v7

    .line 63
    sub-int/2addr v6, v7

    .line 64
    invoke-virtual {v0}, Landroid/view/View;->getPaddingTop()I

    .line 65
    .line 66
    .line 67
    move-result v7

    .line 68
    sub-int/2addr v6, v7

    .line 69
    iget-object v7, v0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->snapOffsets:Ljava/util/List;

    .line 70
    .line 71
    if-eqz v7, :cond_6

    .line 72
    .line 73
    invoke-interface {v7, v4}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 74
    .line 75
    .line 76
    move-result-object v9

    .line 77
    check-cast v9, Ljava/lang/Number;

    .line 78
    .line 79
    invoke-virtual {v9}, Ljava/lang/Number;->intValue()I

    .line 80
    .line 81
    .line 82
    move-result v9

    .line 83
    invoke-interface {v7}, Ljava/util/List;->size()I

    .line 84
    .line 85
    .line 86
    move-result v10

    .line 87
    sub-int/2addr v10, v3

    .line 88
    invoke-interface {v7, v10}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 89
    .line 90
    .line 91
    move-result-object v10

    .line 92
    check-cast v10, Ljava/lang/Number;

    .line 93
    .line 94
    invoke-virtual {v10}, Ljava/lang/Number;->intValue()I

    .line 95
    .line 96
    .line 97
    move-result v10

    .line 98
    invoke-interface {v7}, Ljava/util/Collection;->size()I

    .line 99
    .line 100
    .line 101
    move-result v11

    .line 102
    move v14, v2

    .line 103
    move v12, v4

    .line 104
    move v13, v12

    .line 105
    :goto_1
    if-ge v12, v11, :cond_f

    .line 106
    .line 107
    invoke-interface {v7, v12}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 108
    .line 109
    .line 110
    move-result-object v15

    .line 111
    check-cast v15, Ljava/lang/Number;

    .line 112
    .line 113
    invoke-virtual {v15}, Ljava/lang/Number;->intValue()I

    .line 114
    .line 115
    .line 116
    move-result v15

    .line 117
    if-gt v15, v5, :cond_4

    .line 118
    .line 119
    sub-int v8, v5, v15

    .line 120
    .line 121
    sub-int v3, v5, v13

    .line 122
    .line 123
    if-ge v8, v3, :cond_4

    .line 124
    .line 125
    move v13, v15

    .line 126
    :cond_4
    if-lt v15, v5, :cond_5

    .line 127
    .line 128
    sub-int v3, v15, v5

    .line 129
    .line 130
    sub-int v8, v14, v5

    .line 131
    .line 132
    if-ge v3, v8, :cond_5

    .line 133
    .line 134
    move v14, v15

    .line 135
    :cond_5
    add-int/lit8 v12, v12, 0x1

    .line 136
    .line 137
    goto :goto_1

    .line 138
    :cond_6
    iget v3, v0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->snapToAlignment:I

    .line 139
    .line 140
    if-eqz v3, :cond_e

    .line 141
    .line 142
    iget v7, v0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->snapInterval:I

    .line 143
    .line 144
    if-lez v7, :cond_7

    .line 145
    .line 146
    int-to-double v8, v5

    .line 147
    int-to-double v10, v7

    .line 148
    div-double/2addr v8, v10

    .line 149
    invoke-static {v8, v9}, Ljava/lang/Math;->floor(D)D

    .line 150
    .line 151
    .line 152
    move-result-wide v10

    .line 153
    iget v7, v0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->snapInterval:I

    .line 154
    .line 155
    int-to-double v12, v7

    .line 156
    mul-double/2addr v10, v12

    .line 157
    double-to-int v10, v10

    .line 158
    invoke-direct {v0, v3, v10, v7, v6}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getItemStartOffset(IIII)I

    .line 159
    .line 160
    .line 161
    move-result v3

    .line 162
    invoke-static {v3, v4}, Ljava/lang/Math;->max(II)I

    .line 163
    .line 164
    .line 165
    move-result v13

    .line 166
    iget v3, v0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->snapToAlignment:I

    .line 167
    .line 168
    invoke-static {v8, v9}, Ljava/lang/Math;->ceil(D)D

    .line 169
    .line 170
    .line 171
    move-result-wide v7

    .line 172
    iget v9, v0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->snapInterval:I

    .line 173
    .line 174
    int-to-double v10, v9

    .line 175
    mul-double/2addr v7, v10

    .line 176
    double-to-int v7, v7

    .line 177
    invoke-direct {v0, v3, v7, v9, v6}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getItemStartOffset(IIII)I

    .line 178
    .line 179
    .line 180
    move-result v3

    .line 181
    invoke-static {v3, v2}, Ljava/lang/Math;->min(II)I

    .line 182
    .line 183
    .line 184
    move-result v14

    .line 185
    :goto_2
    move v10, v2

    .line 186
    move v9, v4

    .line 187
    goto/16 :goto_6

    .line 188
    .line 189
    :cond_7
    invoke-direct {v0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getContentView()Landroid/view/View;

    .line 190
    .line 191
    .line 192
    move-result-object v3

    .line 193
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 194
    .line 195
    .line 196
    check-cast v3, Landroid/view/ViewGroup;

    .line 197
    .line 198
    invoke-virtual {v3}, Landroid/view/ViewGroup;->getChildCount()I

    .line 199
    .line 200
    .line 201
    move-result v7

    .line 202
    move v10, v2

    .line 203
    move v11, v10

    .line 204
    move v8, v4

    .line 205
    move v9, v8

    .line 206
    move v12, v9

    .line 207
    :goto_3
    if-ge v8, v7, :cond_d

    .line 208
    .line 209
    invoke-virtual {v3, v8}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 210
    .line 211
    .line 212
    move-result-object v13

    .line 213
    iget v14, v0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->snapToAlignment:I

    .line 214
    .line 215
    const/4 v15, 0x1

    .line 216
    if-eq v14, v15, :cond_a

    .line 217
    .line 218
    const/4 v15, 0x2

    .line 219
    if-eq v14, v15, :cond_9

    .line 220
    .line 221
    const/4 v15, 0x3

    .line 222
    if-ne v14, v15, :cond_8

    .line 223
    .line 224
    invoke-virtual {v13}, Landroid/view/View;->getTop()I

    .line 225
    .line 226
    .line 227
    move-result v14

    .line 228
    invoke-virtual {v13}, Landroid/view/View;->getHeight()I

    .line 229
    .line 230
    .line 231
    move-result v13

    .line 232
    sub-int v13, v6, v13

    .line 233
    .line 234
    :goto_4
    sub-int/2addr v14, v13

    .line 235
    goto :goto_5

    .line 236
    :cond_8
    const-string v0, "Invalid SnapToAlignment value: "

    .line 237
    .line 238
    invoke-static {v14, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 239
    .line 240
    .line 241
    move-result-object v0

    .line 242
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 243
    .line 244
    .line 245
    return-void

    .line 246
    :cond_9
    invoke-virtual {v13}, Landroid/view/View;->getTop()I

    .line 247
    .line 248
    .line 249
    move-result v14

    .line 250
    invoke-virtual {v13}, Landroid/view/View;->getHeight()I

    .line 251
    .line 252
    .line 253
    move-result v13

    .line 254
    sub-int v13, v6, v13

    .line 255
    .line 256
    const/16 v16, 0x2

    .line 257
    .line 258
    div-int/lit8 v13, v13, 0x2

    .line 259
    .line 260
    goto :goto_4

    .line 261
    :cond_a
    invoke-virtual {v13}, Landroid/view/View;->getTop()I

    .line 262
    .line 263
    .line 264
    move-result v14

    .line 265
    :goto_5
    if-gt v14, v5, :cond_b

    .line 266
    .line 267
    sub-int v13, v5, v14

    .line 268
    .line 269
    sub-int v15, v5, v9

    .line 270
    .line 271
    if-ge v13, v15, :cond_b

    .line 272
    .line 273
    move v9, v14

    .line 274
    :cond_b
    if-lt v14, v5, :cond_c

    .line 275
    .line 276
    sub-int v13, v14, v5

    .line 277
    .line 278
    sub-int v15, v11, v5

    .line 279
    .line 280
    if-ge v13, v15, :cond_c

    .line 281
    .line 282
    move v11, v14

    .line 283
    :cond_c
    invoke-static {v10, v14}, Ljava/lang/Math;->min(II)I

    .line 284
    .line 285
    .line 286
    move-result v10

    .line 287
    invoke-static {v12, v14}, Ljava/lang/Math;->max(II)I

    .line 288
    .line 289
    .line 290
    move-result v12

    .line 291
    add-int/lit8 v8, v8, 0x1

    .line 292
    .line 293
    goto :goto_3

    .line 294
    :cond_d
    invoke-static {v9, v10}, Ljava/lang/Math;->max(II)I

    .line 295
    .line 296
    .line 297
    move-result v13

    .line 298
    invoke-static {v11, v12}, Ljava/lang/Math;->min(II)I

    .line 299
    .line 300
    .line 301
    move-result v14

    .line 302
    goto :goto_2

    .line 303
    :cond_e
    invoke-direct {v0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getSnapInterval()I

    .line 304
    .line 305
    .line 306
    move-result v3

    .line 307
    int-to-double v7, v3

    .line 308
    int-to-double v9, v5

    .line 309
    div-double/2addr v9, v7

    .line 310
    invoke-static {v9, v10}, Ljava/lang/Math;->floor(D)D

    .line 311
    .line 312
    .line 313
    move-result-wide v11

    .line 314
    mul-double/2addr v11, v7

    .line 315
    double-to-int v13, v11

    .line 316
    invoke-static {v9, v10}, Ljava/lang/Math;->ceil(D)D

    .line 317
    .line 318
    .line 319
    move-result-wide v9

    .line 320
    mul-double/2addr v9, v7

    .line 321
    double-to-int v3, v9

    .line 322
    invoke-static {v3, v2}, Ljava/lang/Math;->min(II)I

    .line 323
    .line 324
    .line 325
    move-result v14

    .line 326
    goto/16 :goto_2

    .line 327
    .line 328
    :cond_f
    :goto_6
    sub-int v3, v5, v13

    .line 329
    .line 330
    invoke-static {v3}, Ljava/lang/Math;->abs(I)I

    .line 331
    .line 332
    .line 333
    move-result v7

    .line 334
    sub-int v8, v14, v5

    .line 335
    .line 336
    invoke-static {v8}, Ljava/lang/Math;->abs(I)I

    .line 337
    .line 338
    .line 339
    move-result v11

    .line 340
    if-ge v7, v11, :cond_10

    .line 341
    .line 342
    move v7, v13

    .line 343
    goto :goto_7

    .line 344
    :cond_10
    move v7, v14

    .line 345
    :goto_7
    iget-boolean v11, v0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->snapToEnd:Z

    .line 346
    .line 347
    if-nez v11, :cond_11

    .line 348
    .line 349
    if-lt v5, v10, :cond_11

    .line 350
    .line 351
    invoke-virtual {v0}, Landroid/view/View;->getScrollY()I

    .line 352
    .line 353
    .line 354
    move-result v3

    .line 355
    if-ge v3, v10, :cond_12

    .line 356
    .line 357
    move/from16 v3, p1

    .line 358
    .line 359
    move v5, v10

    .line 360
    goto :goto_a

    .line 361
    :cond_11
    iget-boolean v10, v0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->snapToStart:Z

    .line 362
    .line 363
    if-nez v10, :cond_13

    .line 364
    .line 365
    if-gt v5, v9, :cond_13

    .line 366
    .line 367
    invoke-virtual {v0}, Landroid/view/View;->getScrollY()I

    .line 368
    .line 369
    .line 370
    move-result v3

    .line 371
    if-le v3, v9, :cond_12

    .line 372
    .line 373
    move/from16 v3, p1

    .line 374
    .line 375
    move v5, v9

    .line 376
    goto :goto_a

    .line 377
    :cond_12
    move/from16 v3, p1

    .line 378
    .line 379
    goto :goto_a

    .line 380
    :cond_13
    const-wide/high16 v9, 0x4024000000000000L    # 10.0

    .line 381
    .line 382
    if-lez p1, :cond_15

    .line 383
    .line 384
    if-nez v1, :cond_14

    .line 385
    .line 386
    int-to-double v7, v8

    .line 387
    mul-double/2addr v7, v9

    .line 388
    double-to-int v3, v7

    .line 389
    add-int v3, p1, v3

    .line 390
    .line 391
    goto :goto_8

    .line 392
    :cond_14
    move/from16 v3, p1

    .line 393
    .line 394
    :goto_8
    move v5, v14

    .line 395
    goto :goto_a

    .line 396
    :cond_15
    if-gez p1, :cond_17

    .line 397
    .line 398
    if-nez v1, :cond_16

    .line 399
    .line 400
    int-to-double v7, v3

    .line 401
    mul-double/2addr v7, v9

    .line 402
    double-to-int v3, v7

    .line 403
    sub-int v3, p1, v3

    .line 404
    .line 405
    goto :goto_9

    .line 406
    :cond_16
    move/from16 v3, p1

    .line 407
    .line 408
    :goto_9
    move v5, v13

    .line 409
    goto :goto_a

    .line 410
    :cond_17
    move/from16 v3, p1

    .line 411
    .line 412
    move v5, v7

    .line 413
    :goto_a
    invoke-static {v4, v5}, Ljava/lang/Math;->max(II)I

    .line 414
    .line 415
    .line 416
    move-result v5

    .line 417
    invoke-static {v5, v2}, Ljava/lang/Math;->min(II)I

    .line 418
    .line 419
    .line 420
    move-result v5

    .line 421
    if-nez v1, :cond_1a

    .line 422
    .line 423
    iget-object v1, v0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scroller:Landroid/widget/OverScroller;

    .line 424
    .line 425
    if-eqz v1, :cond_1a

    .line 426
    .line 427
    const/4 v15, 0x1

    .line 428
    iput-boolean v15, v0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->activelyScrolling:Z

    .line 429
    .line 430
    invoke-virtual {v0}, Landroid/view/View;->getScrollX()I

    .line 431
    .line 432
    .line 433
    move-result v18

    .line 434
    invoke-virtual {v0}, Landroid/view/View;->getScrollY()I

    .line 435
    .line 436
    .line 437
    move-result v19

    .line 438
    if-eqz v3, :cond_18

    .line 439
    .line 440
    :goto_b
    move/from16 v21, v3

    .line 441
    .line 442
    goto :goto_c

    .line 443
    :cond_18
    invoke-virtual {v0}, Landroid/view/View;->getScrollY()I

    .line 444
    .line 445
    .line 446
    move-result v3

    .line 447
    sub-int v3, v5, v3

    .line 448
    .line 449
    goto :goto_b

    .line 450
    :goto_c
    if-eqz v5, :cond_19

    .line 451
    .line 452
    if-eq v5, v2, :cond_19

    .line 453
    .line 454
    :goto_d
    move/from16 v27, v4

    .line 455
    .line 456
    goto :goto_e

    .line 457
    :cond_19
    const/16 v16, 0x2

    .line 458
    .line 459
    div-int/lit8 v4, v6, 0x2

    .line 460
    .line 461
    goto :goto_d

    .line 462
    :goto_e
    const/16 v20, 0x0

    .line 463
    .line 464
    const/16 v22, 0x0

    .line 465
    .line 466
    const/16 v23, 0x0

    .line 467
    .line 468
    const/16 v26, 0x0

    .line 469
    .line 470
    move/from16 v25, v5

    .line 471
    .line 472
    move-object/from16 v17, v1

    .line 473
    .line 474
    move/from16 v24, v5

    .line 475
    .line 476
    invoke-virtual/range {v17 .. v27}, Landroid/widget/OverScroller;->fling(IIIIIIIIII)V

    .line 477
    .line 478
    .line 479
    invoke-virtual {v0}, Landroid/view/View;->postInvalidateOnAnimation()V

    .line 480
    .line 481
    .line 482
    return-void

    .line 483
    :cond_1a
    move v1, v5

    .line 484
    invoke-virtual {v0}, Landroid/view/View;->getScrollX()I

    .line 485
    .line 486
    .line 487
    move-result v2

    .line 488
    invoke-virtual {v0, v2, v1}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->reactSmoothScrollTo(II)V

    .line 489
    .line 490
    .line 491
    return-void
.end method

.method private final getContentView()Landroid/view/View;
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-virtual {p0, v0}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 3
    .line 4
    .line 5
    move-result-object p0

    .line 6
    return-object p0
.end method

.method private final getItemStartOffset(IIII)I
    .locals 0

    .line 1
    const/4 p0, 0x1

    .line 2
    if-eq p1, p0, :cond_2

    .line 3
    .line 4
    const/4 p0, 0x2

    .line 5
    if-eq p1, p0, :cond_1

    .line 6
    .line 7
    const/4 p0, 0x3

    .line 8
    if-ne p1, p0, :cond_0

    .line 9
    .line 10
    sub-int/2addr p4, p3

    .line 11
    :goto_0
    sub-int/2addr p2, p4

    .line 12
    return p2

    .line 13
    :cond_0
    const-string p0, "Invalid SnapToAlignment value: "

    .line 14
    .line 15
    invoke-static {p1, p0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    const/4 p0, 0x0

    .line 23
    return p0

    .line 24
    :cond_1
    sub-int/2addr p4, p3

    .line 25
    div-int/2addr p4, p0

    .line 26
    goto :goto_0

    .line 27
    :cond_2
    return p2
.end method

.method private final getMaxScrollY()I
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->contentView:Landroid/view/View;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_0

    .line 5
    .line 6
    invoke-virtual {v0}, Landroid/view/View;->getHeight()I

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    goto :goto_0

    .line 11
    :cond_0
    move v0, v1

    .line 12
    :goto_0
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 13
    .line 14
    .line 15
    move-result v2

    .line 16
    invoke-virtual {p0}, Landroid/view/View;->getPaddingBottom()I

    .line 17
    .line 18
    .line 19
    move-result v3

    .line 20
    sub-int/2addr v2, v3

    .line 21
    invoke-virtual {p0}, Landroid/view/View;->getPaddingTop()I

    .line 22
    .line 23
    .line 24
    move-result p0

    .line 25
    sub-int/2addr v2, p0

    .line 26
    sub-int/2addr v0, v2

    .line 27
    invoke-static {v1, v0}, Ljava/lang/Math;->max(II)I

    .line 28
    .line 29
    .line 30
    move-result p0

    .line 31
    return p0
.end method

.method private final getScrollDelta(Landroid/view/View;)I
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->tempRect:Landroid/graphics/Rect;

    .line 2
    .line 3
    invoke-virtual {p1, v0}, Landroid/view/View;->getDrawingRect(Landroid/graphics/Rect;)V

    .line 4
    .line 5
    .line 6
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->tempRect:Landroid/graphics/Rect;

    .line 7
    .line 8
    invoke-virtual {p0, p1, v0}, Landroid/view/ViewGroup;->offsetDescendantRectToMyCoords(Landroid/view/View;Landroid/graphics/Rect;)V

    .line 9
    .line 10
    .line 11
    iget-object p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->tempRect:Landroid/graphics/Rect;

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Landroidx/core/widget/NestedScrollView;->computeScrollDeltaToGetChildRectOnScreen(Landroid/graphics/Rect;)I

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    return p0
.end method

.method private final getSnapInterval()I
    .locals 1

    .line 1
    iget v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->snapInterval:I

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return v0

    .line 6
    :cond_0
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 7
    .line 8
    .line 9
    move-result p0

    .line 10
    return p0
.end method

.method private final handlePostTouchScrolling(II)V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->postTouchRunnable:Ljava/lang/Runnable;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    iget-boolean v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->sendMomentumEvents:Z

    .line 7
    .line 8
    if-eqz v0, :cond_1

    .line 9
    .line 10
    invoke-direct {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->enableFpsListener()V

    .line 11
    .line 12
    .line 13
    invoke-static {p0, p1, p2}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper;->emitScrollMomentumBeginEvent(Landroid/view/ViewGroup;II)V

    .line 14
    .line 15
    .line 16
    :cond_1
    const/4 p1, 0x0

    .line 17
    iput-boolean p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->activelyScrolling:Z

    .line 18
    .line 19
    new-instance p1, Lcom/facebook/react/views/scroll/ReactNestedScrollView$handlePostTouchScrolling$1;

    .line 20
    .line 21
    invoke-direct {p1, p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView$handlePostTouchScrolling$1;-><init>(Lcom/facebook/react/views/scroll/ReactNestedScrollView;)V

    .line 22
    .line 23
    .line 24
    iput-object p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->postTouchRunnable:Ljava/lang/Runnable;

    .line 25
    .line 26
    const-wide/16 v0, 0x14

    .line 27
    .line 28
    invoke-virtual {p0, p1, v0, v1}, Landroid/view/View;->postOnAnimationDelayed(Ljava/lang/Runnable;J)V

    .line 29
    .line 30
    .line 31
    return-void
.end method

.method public static synthetic i(Lcom/facebook/react/views/scroll/ReactNestedScrollView;F)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->dispatchGenericMotionEvent$lambda$0(Lcom/facebook/react/views/scroll/ReactNestedScrollView;F)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final initView()V
    .locals 15

    .line 1
    new-instance v0, Landroid/graphics/Rect;

    .line 2
    .line 3
    invoke-direct {v0}, Landroid/graphics/Rect;-><init>()V

    .line 4
    .line 5
    .line 6
    iput-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->_overflowInset:Landroid/graphics/Rect;

    .line 7
    .line 8
    const/4 v0, 0x0

    .line 9
    iput-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->_virtualViewContainerState:Lcom/facebook/react/views/scroll/VirtualViewContainerState;

    .line 10
    .line 11
    const/4 v1, 0x0

    .line 12
    iput-boolean v1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->activelyScrolling:Z

    .line 13
    .line 14
    iput-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->clippingRect:Landroid/graphics/Rect;

    .line 15
    .line 16
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->enablePropsUpdateReconciliationAndroid()Z

    .line 17
    .line 18
    .line 19
    move-result v2

    .line 20
    if-eqz v2, :cond_0

    .line 21
    .line 22
    sget-object v2, Lcom/facebook/react/uimanager/style/Overflow;->VISIBLE:Lcom/facebook/react/uimanager/style/Overflow;

    .line 23
    .line 24
    goto :goto_0

    .line 25
    :cond_0
    sget-object v2, Lcom/facebook/react/uimanager/style/Overflow;->SCROLL:Lcom/facebook/react/uimanager/style/Overflow;

    .line 26
    .line 27
    :goto_0
    iput-object v2, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->_overflow:Lcom/facebook/react/uimanager/style/Overflow;

    .line 28
    .line 29
    iput-boolean v1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->dragging:Z

    .line 30
    .line 31
    iput-boolean v1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->pagingEnabled:Z

    .line 32
    .line 33
    iput-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->postTouchRunnable:Ljava/lang/Runnable;

    .line 34
    .line 35
    iput-boolean v1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->_removeClippedSubviews:Z

    .line 36
    .line 37
    const/4 v2, 0x1

    .line 38
    invoke-virtual {p0, v2}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->setScrollEnabled(Z)V

    .line 39
    .line 40
    .line 41
    iput-boolean v1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->sendMomentumEvents:Z

    .line 42
    .line 43
    iput-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scrollPerfTag:Ljava/lang/String;

    .line 44
    .line 45
    iput-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->endBackground:Landroid/graphics/drawable/Drawable;

    .line 46
    .line 47
    iput v1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->endFillColor:I

    .line 48
    .line 49
    iput-boolean v1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->disableIntervalMomentum:Z

    .line 50
    .line 51
    iput v1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->snapInterval:I

    .line 52
    .line 53
    iput-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->snapOffsets:Ljava/util/List;

    .line 54
    .line 55
    iput-boolean v2, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->snapToStart:Z

    .line 56
    .line 57
    iput-boolean v2, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->snapToEnd:Z

    .line 58
    .line 59
    iput v1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->snapToAlignment:I

    .line 60
    .line 61
    iput-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->contentView:Landroid/view/View;

    .line 62
    .line 63
    iput-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->currentContentOffset:Lcom/facebook/react/bridge/ReadableMap;

    .line 64
    .line 65
    const/4 v3, -0x1

    .line 66
    iput v3, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->pendingContentOffsetX:I

    .line 67
    .line 68
    iput v3, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->pendingContentOffsetY:I

    .line 69
    .line 70
    invoke-virtual {p0, v0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->setStateWrapper(Lcom/facebook/react/uimanager/StateWrapper;)V

    .line 71
    .line 72
    .line 73
    new-instance v4, Lcom/facebook/react/views/scroll/ReactScrollViewHelper$ReactScrollViewScrollState;

    .line 74
    .line 75
    const/16 v13, 0xff

    .line 76
    .line 77
    const/4 v14, 0x0

    .line 78
    const/4 v5, 0x0

    .line 79
    const/4 v6, 0x0

    .line 80
    const/4 v7, 0x0

    .line 81
    const/4 v8, 0x0

    .line 82
    const/4 v9, 0x0

    .line 83
    const/4 v10, 0x0

    .line 84
    const/4 v11, 0x0

    .line 85
    const/4 v12, 0x0

    .line 86
    invoke-direct/range {v4 .. v14}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper$ReactScrollViewScrollState;-><init>(Landroid/graphics/Point;IILandroid/graphics/Point;ZZFZILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 87
    .line 88
    .line 89
    iput-object v4, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->_reactScrollViewScrollState:Lcom/facebook/react/views/scroll/ReactScrollViewHelper$ReactScrollViewScrollState;

    .line 90
    .line 91
    sget-object v3, Lcom/facebook/react/uimanager/PointerEvents;->AUTO:Lcom/facebook/react/uimanager/PointerEvents;

    .line 92
    .line 93
    invoke-virtual {p0, v3}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->setPointerEvents(Lcom/facebook/react/uimanager/PointerEvents;)V

    .line 94
    .line 95
    .line 96
    const-wide/16 v3, 0x0

    .line 97
    .line 98
    invoke-virtual {p0, v3, v4}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->setLastScrollDispatchTime(J)V

    .line 99
    .line 100
    .line 101
    invoke-virtual {p0, v1}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->setScrollEventThrottle(I)V

    .line 102
    .line 103
    .line 104
    iput-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->maintainVisibleContentPositionHelper:Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;

    .line 105
    .line 106
    invoke-virtual {p0, v1}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->setFadingEdgeLengthStart(I)V

    .line 107
    .line 108
    .line 109
    invoke-virtual {p0, v1}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->setFadingEdgeLengthEnd(I)V

    .line 110
    .line 111
    .line 112
    iput-boolean v1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->emittedOverScrollSinceScrollBegin:Z

    .line 113
    .line 114
    iput-boolean v2, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scrollsChildToFocus:Z

    .line 115
    .line 116
    return-void
.end method

.method private final isContentReady()Z
    .locals 1

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getContentView()Landroid/view/View;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    if-eqz p0, :cond_0

    .line 18
    .line 19
    const/4 p0, 0x1

    .line 20
    return p0

    .line 21
    :cond_0
    const/4 p0, 0x0

    .line 22
    return p0
.end method

.method private final isScrollPerfLoggingEnabled()Z
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->fpsListener:Lcom/facebook/react/views/scroll/FpsListener;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-object p0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scrollPerfTag:Ljava/lang/String;

    .line 6
    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    invoke-interface {p0}, Ljava/lang/CharSequence;->length()I

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    if-eqz p0, :cond_0

    .line 14
    .line 15
    const/4 p0, 0x1

    .line 16
    return p0

    .line 17
    :cond_0
    const/4 p0, 0x0

    .line 18
    return p0
.end method

.method private final predictFinalScrollPosition(I)I
    .locals 2

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getFlingAnimator()Landroid/animation/ValueAnimator;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    iget-object v1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->defaultFlingAnimator:Landroid/animation/ValueAnimator;

    .line 6
    .line 7
    if-ne v0, v1, :cond_0

    .line 8
    .line 9
    invoke-direct {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getMaxScrollY()I

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    const/4 v1, 0x0

    .line 14
    invoke-static {p0, v1, p1, v1, v0}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper;->predictFinalScrollPosition(Landroid/view/ViewGroup;IIII)Landroid/graphics/Point;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    iget p0, p0, Landroid/graphics/Point;->y:I

    .line 19
    .line 20
    return p0

    .line 21
    :cond_0
    invoke-virtual {p0}, Landroid/view/View;->getScrollY()I

    .line 22
    .line 23
    .line 24
    move-result v0

    .line 25
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getReactScrollViewScrollState()Lcom/facebook/react/views/scroll/ReactScrollViewHelper$ReactScrollViewScrollState;

    .line 26
    .line 27
    .line 28
    move-result-object v1

    .line 29
    invoke-virtual {v1}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper$ReactScrollViewScrollState;->getFinalAnimatedPositionScroll()Landroid/graphics/Point;

    .line 30
    .line 31
    .line 32
    move-result-object v1

    .line 33
    iget v1, v1, Landroid/graphics/Point;->y:I

    .line 34
    .line 35
    invoke-static {p0, v0, v1, p1}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper;->getNextFlingStartValue(Landroid/view/ViewGroup;III)I

    .line 36
    .line 37
    .line 38
    move-result v0

    .line 39
    invoke-virtual {p0, p1}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getFlingExtrapolatedDistance(I)I

    .line 40
    .line 41
    .line 42
    move-result p0

    .line 43
    add-int/2addr p0, v0

    .line 44
    return p0
.end method

.method private final recreateFlingAnimation(I)V
    .locals 11

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getFlingAnimator()Landroid/animation/ValueAnimator;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0}, Landroid/animation/ValueAnimator;->isRunning()Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getFlingAnimator()Landroid/animation/ValueAnimator;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    invoke-virtual {v0}, Landroid/animation/ValueAnimator;->cancel()V

    .line 16
    .line 17
    .line 18
    :cond_0
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scroller:Landroid/widget/OverScroller;

    .line 19
    .line 20
    if-eqz v0, :cond_2

    .line 21
    .line 22
    invoke-virtual {v0}, Landroid/widget/OverScroller;->isFinished()Z

    .line 23
    .line 24
    .line 25
    move-result v0

    .line 26
    if-nez v0, :cond_2

    .line 27
    .line 28
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scroller:Landroid/widget/OverScroller;

    .line 29
    .line 30
    invoke-virtual {v0}, Landroid/widget/OverScroller;->getCurrY()I

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    iget-object v1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scroller:Landroid/widget/OverScroller;

    .line 35
    .line 36
    invoke-virtual {v1}, Landroid/widget/OverScroller;->computeScrollOffset()Z

    .line 37
    .line 38
    .line 39
    move-result v1

    .line 40
    iget-object v2, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scroller:Landroid/widget/OverScroller;

    .line 41
    .line 42
    const/4 v3, 0x1

    .line 43
    invoke-virtual {v2, v3}, Landroid/widget/OverScroller;->forceFinished(Z)V

    .line 44
    .line 45
    .line 46
    if-eqz v1, :cond_1

    .line 47
    .line 48
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scroller:Landroid/widget/OverScroller;

    .line 49
    .line 50
    invoke-virtual {v0}, Landroid/widget/OverScroller;->getFinalY()I

    .line 51
    .line 52
    .line 53
    move-result v0

    .line 54
    iget-object v1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scroller:Landroid/widget/OverScroller;

    .line 55
    .line 56
    invoke-virtual {v1}, Landroid/widget/OverScroller;->getStartY()I

    .line 57
    .line 58
    .line 59
    move-result v1

    .line 60
    sub-int/2addr v0, v1

    .line 61
    int-to-float v0, v0

    .line 62
    invoke-static {v0}, Ljava/lang/Math;->signum(F)F

    .line 63
    .line 64
    .line 65
    move-result v0

    .line 66
    iget-object v1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scroller:Landroid/widget/OverScroller;

    .line 67
    .line 68
    invoke-virtual {v1}, Landroid/widget/OverScroller;->getCurrVelocity()F

    .line 69
    .line 70
    .line 71
    move-result v1

    .line 72
    mul-float/2addr v1, v0

    .line 73
    iget-object v2, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scroller:Landroid/widget/OverScroller;

    .line 74
    .line 75
    invoke-virtual {p0}, Landroid/view/View;->getScrollX()I

    .line 76
    .line 77
    .line 78
    move-result v3

    .line 79
    float-to-int v6, v1

    .line 80
    const/4 v9, 0x0

    .line 81
    const v10, 0x7fffffff

    .line 82
    .line 83
    .line 84
    const/4 v5, 0x0

    .line 85
    const/4 v7, 0x0

    .line 86
    const/4 v8, 0x0

    .line 87
    move v4, p1

    .line 88
    invoke-virtual/range {v2 .. v10}, Landroid/widget/OverScroller;->fling(IIIIIIII)V

    .line 89
    .line 90
    .line 91
    return-void

    .line 92
    :cond_1
    move v4, p1

    .line 93
    invoke-virtual {p0}, Landroid/view/View;->getScrollX()I

    .line 94
    .line 95
    .line 96
    move-result p1

    .line 97
    iget-object v1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scroller:Landroid/widget/OverScroller;

    .line 98
    .line 99
    invoke-virtual {v1}, Landroid/widget/OverScroller;->getCurrY()I

    .line 100
    .line 101
    .line 102
    move-result v1

    .line 103
    sub-int/2addr v1, v0

    .line 104
    add-int/2addr v1, v4

    .line 105
    invoke-virtual {p0, p1, v1}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scrollTo(II)V

    .line 106
    .line 107
    .line 108
    :cond_2
    return-void
.end method

.method private final scrollToChild(Landroid/view/View;)V
    .locals 4

    .line 1
    const/4 v0, 0x0

    .line 2
    move-object v1, p1

    .line 3
    move-object v2, v0

    .line 4
    :goto_0
    if-eqz v1, :cond_2

    .line 5
    .line 6
    if-eq v1, p0, :cond_2

    .line 7
    .line 8
    instance-of v3, v1, Lcom/facebook/react/views/scroll/ReactNestedScrollView;

    .line 9
    .line 10
    if-eqz v3, :cond_0

    .line 11
    .line 12
    move-object v2, v1

    .line 13
    :cond_0
    invoke-virtual {v1}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    instance-of v3, v1, Landroid/view/View;

    .line 18
    .line 19
    if-eqz v3, :cond_1

    .line 20
    .line 21
    check-cast v1, Landroid/view/View;

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_1
    move-object v1, v0

    .line 25
    goto :goto_0

    .line 26
    :cond_2
    if-eqz v2, :cond_3

    .line 27
    .line 28
    move-object p1, v2

    .line 29
    :cond_3
    new-instance v0, Landroid/graphics/Rect;

    .line 30
    .line 31
    invoke-direct {v0}, Landroid/graphics/Rect;-><init>()V

    .line 32
    .line 33
    .line 34
    invoke-virtual {p1, v0}, Landroid/view/View;->getDrawingRect(Landroid/graphics/Rect;)V

    .line 35
    .line 36
    .line 37
    invoke-virtual {p0, p1, v0}, Landroid/view/ViewGroup;->offsetDescendantRectToMyCoords(Landroid/view/View;Landroid/graphics/Rect;)V

    .line 38
    .line 39
    .line 40
    invoke-virtual {p0, v0}, Landroidx/core/widget/NestedScrollView;->computeScrollDeltaToGetChildRectOnScreen(Landroid/graphics/Rect;)I

    .line 41
    .line 42
    .line 43
    move-result p1

    .line 44
    if-eqz p1, :cond_4

    .line 45
    .line 46
    const/4 v0, 0x0

    .line 47
    invoke-virtual {p0, v0, p1}, Landroid/view/View;->scrollBy(II)V

    .line 48
    .line 49
    .line 50
    :cond_4
    return-void
.end method

.method private final setPendingContentOffsets(II)V
    .locals 1

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->isContentReady()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    const/4 p1, -0x1

    .line 8
    iput p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->pendingContentOffsetX:I

    .line 9
    .line 10
    iput p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->pendingContentOffsetY:I

    .line 11
    .line 12
    return-void

    .line 13
    :cond_0
    iput p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->pendingContentOffsetX:I

    .line 14
    .line 15
    iput p2, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->pendingContentOffsetY:I

    .line 16
    .line 17
    return-void
.end method

.method private final smoothScrollAndSnap(I)V
    .locals 11

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getSnapInterval()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    int-to-double v0, v0

    .line 6
    invoke-virtual {p0}, Landroid/view/View;->getScrollY()I

    .line 7
    .line 8
    .line 9
    move-result v2

    .line 10
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getReactScrollViewScrollState()Lcom/facebook/react/views/scroll/ReactScrollViewHelper$ReactScrollViewScrollState;

    .line 11
    .line 12
    .line 13
    move-result-object v3

    .line 14
    invoke-virtual {v3}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper$ReactScrollViewScrollState;->getFinalAnimatedPositionScroll()Landroid/graphics/Point;

    .line 15
    .line 16
    .line 17
    move-result-object v3

    .line 18
    iget v3, v3, Landroid/graphics/Point;->y:I

    .line 19
    .line 20
    invoke-static {p0, v2, v3, p1}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper;->getNextFlingStartValue(Landroid/view/ViewGroup;III)I

    .line 21
    .line 22
    .line 23
    move-result v2

    .line 24
    int-to-double v2, v2

    .line 25
    invoke-direct {p0, p1}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->predictFinalScrollPosition(I)I

    .line 26
    .line 27
    .line 28
    move-result v4

    .line 29
    int-to-double v4, v4

    .line 30
    div-double v6, v2, v0

    .line 31
    .line 32
    invoke-static {v6, v7}, Ljava/lang/Math;->floor(D)D

    .line 33
    .line 34
    .line 35
    move-result-wide v8

    .line 36
    double-to-int v8, v8

    .line 37
    invoke-static {v6, v7}, Ljava/lang/Math;->ceil(D)D

    .line 38
    .line 39
    .line 40
    move-result-wide v9

    .line 41
    double-to-int v9, v9

    .line 42
    invoke-static {v6, v7}, Ljava/lang/Math;->rint(D)D

    .line 43
    .line 44
    .line 45
    move-result-wide v6

    .line 46
    double-to-int v6, v6

    .line 47
    div-double/2addr v4, v0

    .line 48
    invoke-static {v4, v5}, Ljava/lang/Math;->rint(D)D

    .line 49
    .line 50
    .line 51
    move-result-wide v4

    .line 52
    double-to-int v4, v4

    .line 53
    if-lez p1, :cond_0

    .line 54
    .line 55
    if-ne v9, v8, :cond_0

    .line 56
    .line 57
    add-int/lit8 v9, v9, 0x1

    .line 58
    .line 59
    goto :goto_0

    .line 60
    :cond_0
    if-gez p1, :cond_1

    .line 61
    .line 62
    if-ne v8, v9, :cond_1

    .line 63
    .line 64
    add-int/lit8 v8, v8, -0x1

    .line 65
    .line 66
    :cond_1
    :goto_0
    if-lez p1, :cond_2

    .line 67
    .line 68
    if-ge v6, v9, :cond_2

    .line 69
    .line 70
    if-le v4, v8, :cond_2

    .line 71
    .line 72
    move v6, v9

    .line 73
    goto :goto_1

    .line 74
    :cond_2
    if-gez p1, :cond_3

    .line 75
    .line 76
    if-le v6, v8, :cond_3

    .line 77
    .line 78
    if-ge v4, v9, :cond_3

    .line 79
    .line 80
    move v6, v8

    .line 81
    :cond_3
    :goto_1
    int-to-double v4, v6

    .line 82
    mul-double/2addr v4, v0

    .line 83
    cmpg-double p1, v4, v2

    .line 84
    .line 85
    if-nez p1, :cond_4

    .line 86
    .line 87
    return-void

    .line 88
    :cond_4
    const/4 p1, 0x1

    .line 89
    iput-boolean p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->activelyScrolling:Z

    .line 90
    .line 91
    invoke-virtual {p0}, Landroid/view/View;->getScrollX()I

    .line 92
    .line 93
    .line 94
    move-result p1

    .line 95
    double-to-int v0, v4

    .line 96
    invoke-virtual {p0, p1, v0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->reactSmoothScrollTo(II)V

    .line 97
    .line 98
    .line 99
    return-void
.end method

.method private final updateScrollAwayState(II)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->_reactScrollViewScrollState:Lcom/facebook/react/views/scroll/ReactScrollViewHelper$ReactScrollViewScrollState;

    .line 2
    .line 3
    invoke-virtual {v0, p1}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper$ReactScrollViewScrollState;->setScrollAwayPaddingTop(I)V

    .line 4
    .line 5
    .line 6
    iget-object p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->_reactScrollViewScrollState:Lcom/facebook/react/views/scroll/ReactScrollViewHelper$ReactScrollViewScrollState;

    .line 7
    .line 8
    invoke-virtual {p1, p2}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper$ReactScrollViewScrollState;->setScrollAwayPaddingBottom(I)V

    .line 9
    .line 10
    .line 11
    invoke-static {p0}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper;->forceUpdateState(Landroid/view/ViewGroup;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method private final updateView()V
    .locals 0

    .line 1
    return-void
.end method


# virtual methods
.method public abortAnimation()V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scroller:Landroid/widget/OverScroller;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {v0}, Landroid/widget/OverScroller;->isFinished()Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    iget-object p0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scroller:Landroid/widget/OverScroller;

    .line 12
    .line 13
    invoke-virtual {p0}, Landroid/widget/OverScroller;->abortAnimation()V

    .line 14
    .line 15
    .line 16
    :cond_0
    return-void
.end method

.method public dispatchGenericMotionEvent(Landroid/view/MotionEvent;)Z
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getScrollEnabled()Z

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    const/4 v1, 0x0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    sget-object v0, Lcom/facebook/react/uimanager/PointerEvents;->Companion:Lcom/facebook/react/uimanager/PointerEvents$Companion;

    .line 12
    .line 13
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getPointerEvents()Lcom/facebook/react/uimanager/PointerEvents;

    .line 14
    .line 15
    .line 16
    move-result-object v2

    .line 17
    invoke-virtual {v0, v2}, Lcom/facebook/react/uimanager/PointerEvents$Companion;->canChildrenBeTouchTarget(Lcom/facebook/react/uimanager/PointerEvents;)Z

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    if-nez v0, :cond_1

    .line 22
    .line 23
    :cond_0
    return v1

    .line 24
    :cond_1
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getActionMasked()I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    const/16 v2, 0x8

    .line 29
    .line 30
    if-ne v0, v2, :cond_5

    .line 31
    .line 32
    const/16 v0, 0x9

    .line 33
    .line 34
    invoke-virtual {p1, v0}, Landroid/view/MotionEvent;->getAxisValue(I)F

    .line 35
    .line 36
    .line 37
    move-result v0

    .line 38
    const/4 v2, 0x0

    .line 39
    cmpg-float v2, v0, v2

    .line 40
    .line 41
    if-eqz v2, :cond_5

    .line 42
    .line 43
    invoke-direct {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->enableFpsListener()V

    .line 44
    .line 45
    .line 46
    invoke-super {p0, p1}, Landroid/view/View;->dispatchGenericMotionEvent(Landroid/view/MotionEvent;)Z

    .line 47
    .line 48
    .line 49
    move-result p1

    .line 50
    if-eqz p1, :cond_4

    .line 51
    .line 52
    iget-boolean v2, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->pagingEnabled:Z

    .line 53
    .line 54
    if-nez v2, :cond_2

    .line 55
    .line 56
    iget v2, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->snapInterval:I

    .line 57
    .line 58
    if-nez v2, :cond_2

    .line 59
    .line 60
    iget-object v2, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->snapOffsets:Ljava/util/List;

    .line 61
    .line 62
    if-nez v2, :cond_2

    .line 63
    .line 64
    iget v2, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->snapToAlignment:I

    .line 65
    .line 66
    if-eqz v2, :cond_4

    .line 67
    .line 68
    :cond_2
    iget-object v1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->postTouchRunnable:Ljava/lang/Runnable;

    .line 69
    .line 70
    if-eqz v1, :cond_3

    .line 71
    .line 72
    invoke-virtual {p0, v1}, Landroid/view/View;->removeCallbacks(Ljava/lang/Runnable;)Z

    .line 73
    .line 74
    .line 75
    const/4 v1, 0x0

    .line 76
    iput-object v1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->postTouchRunnable:Ljava/lang/Runnable;

    .line 77
    .line 78
    :cond_3
    new-instance v1, Lo92;

    .line 79
    .line 80
    const/4 v2, 0x1

    .line 81
    invoke-direct {v1, p0, v0, v2}, Lo92;-><init>(Landroid/widget/FrameLayout;FB)V

    .line 82
    .line 83
    .line 84
    iput-object v1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->postTouchRunnable:Ljava/lang/Runnable;

    .line 85
    .line 86
    const-wide/16 v2, 0x14

    .line 87
    .line 88
    invoke-virtual {p0, v1, v2, v3}, Landroid/view/View;->postOnAnimationDelayed(Ljava/lang/Runnable;J)V

    .line 89
    .line 90
    .line 91
    return p1

    .line 92
    :cond_4
    invoke-direct {p0, v1, v1}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->handlePostTouchScrolling(II)V

    .line 93
    .line 94
    .line 95
    return p1

    .line 96
    :cond_5
    invoke-super {p0, p1}, Landroid/view/View;->dispatchGenericMotionEvent(Landroid/view/MotionEvent;)Z

    .line 97
    .line 98
    .line 99
    move-result p0

    .line 100
    return p0
.end method

.method public dispatchTouchEvent(Landroid/view/MotionEvent;)Z
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getActionMasked()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    if-nez v0, :cond_0

    .line 9
    .line 10
    invoke-virtual {p0}, Landroidx/core/widget/NestedScrollView;->stopNestedScroll()V

    .line 11
    .line 12
    .line 13
    :cond_0
    invoke-super {p0, p1}, Landroid/view/View;->dispatchTouchEvent(Landroid/view/MotionEvent;)Z

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    return p0
.end method

.method public draw(Landroid/graphics/Canvas;)V
    .locals 5

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->endFillColor:I

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    invoke-direct {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getContentView()Landroid/view/View;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    iget-object v1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->endBackground:Landroid/graphics/drawable/Drawable;

    .line 13
    .line 14
    if-eqz v1, :cond_0

    .line 15
    .line 16
    if-eqz v0, :cond_0

    .line 17
    .line 18
    invoke-virtual {v0}, Landroid/view/View;->getBottom()I

    .line 19
    .line 20
    .line 21
    move-result v2

    .line 22
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 23
    .line 24
    .line 25
    move-result v3

    .line 26
    if-ge v2, v3, :cond_0

    .line 27
    .line 28
    invoke-virtual {v0}, Landroid/view/View;->getBottom()I

    .line 29
    .line 30
    .line 31
    move-result v0

    .line 32
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 33
    .line 34
    .line 35
    move-result v2

    .line 36
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 37
    .line 38
    .line 39
    move-result v3

    .line 40
    const/4 v4, 0x0

    .line 41
    invoke-virtual {v1, v4, v0, v2, v3}, Landroid/graphics/drawable/Drawable;->setBounds(IIII)V

    .line 42
    .line 43
    .line 44
    invoke-virtual {v1, p1}, Landroid/graphics/drawable/Drawable;->draw(Landroid/graphics/Canvas;)V

    .line 45
    .line 46
    .line 47
    :cond_0
    invoke-super {p0, p1}, Landroidx/core/widget/NestedScrollView;->draw(Landroid/graphics/Canvas;)V

    .line 48
    .line 49
    .line 50
    return-void
.end method

.method public executeKeyEvent(Landroid/view/KeyEvent;)Z
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Landroid/view/KeyEvent;->getKeyCode()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getScrollEnabled()Z

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    if-nez v1, :cond_1

    .line 13
    .line 14
    const/16 v1, 0x13

    .line 15
    .line 16
    if-eq v0, v1, :cond_0

    .line 17
    .line 18
    const/16 v1, 0x14

    .line 19
    .line 20
    if-ne v0, v1, :cond_1

    .line 21
    .line 22
    :cond_0
    const/4 p0, 0x0

    .line 23
    return p0

    .line 24
    :cond_1
    invoke-super {p0, p1}, Landroidx/core/widget/NestedScrollView;->executeKeyEvent(Landroid/view/KeyEvent;)Z

    .line 25
    .line 26
    .line 27
    move-result p0

    .line 28
    return p0
.end method

.method public flashScrollIndicators()V
    .locals 0

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->awakenScrollBars()Z

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public fling(I)V
    .locals 11

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->correctFlingVelocityY(I)I

    .line 2
    .line 3
    .line 4
    move-result v4

    .line 5
    iget-boolean p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->pagingEnabled:Z

    .line 6
    .line 7
    if-eqz p1, :cond_0

    .line 8
    .line 9
    invoke-direct {p0, v4}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->flingAndSnap(I)V

    .line 10
    .line 11
    .line 12
    goto :goto_0

    .line 13
    :cond_0
    iget-object p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scroller:Landroid/widget/OverScroller;

    .line 14
    .line 15
    if-eqz p1, :cond_1

    .line 16
    .line 17
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 18
    .line 19
    .line 20
    move-result p1

    .line 21
    invoke-virtual {p0}, Landroid/view/View;->getPaddingBottom()I

    .line 22
    .line 23
    .line 24
    move-result v0

    .line 25
    sub-int/2addr p1, v0

    .line 26
    invoke-virtual {p0}, Landroid/view/View;->getPaddingTop()I

    .line 27
    .line 28
    .line 29
    move-result v0

    .line 30
    sub-int/2addr p1, v0

    .line 31
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scroller:Landroid/widget/OverScroller;

    .line 32
    .line 33
    invoke-virtual {p0}, Landroid/view/View;->getScrollX()I

    .line 34
    .line 35
    .line 36
    move-result v1

    .line 37
    invoke-virtual {p0}, Landroid/view/View;->getScrollY()I

    .line 38
    .line 39
    .line 40
    move-result v2

    .line 41
    div-int/lit8 v10, p1, 0x2

    .line 42
    .line 43
    const/4 v3, 0x0

    .line 44
    const/4 v5, 0x0

    .line 45
    const/4 v6, 0x0

    .line 46
    const/4 v7, 0x0

    .line 47
    const v8, 0x7fffffff

    .line 48
    .line 49
    .line 50
    const/4 v9, 0x0

    .line 51
    invoke-virtual/range {v0 .. v10}, Landroid/widget/OverScroller;->fling(IIIIIIIIII)V

    .line 52
    .line 53
    .line 54
    invoke-virtual {p0}, Landroid/view/View;->postInvalidateOnAnimation()V

    .line 55
    .line 56
    .line 57
    goto :goto_0

    .line 58
    :cond_1
    invoke-super {p0, v4}, Landroidx/core/widget/NestedScrollView;->fling(I)V

    .line 59
    .line 60
    .line 61
    :goto_0
    const/4 p1, 0x0

    .line 62
    invoke-direct {p0, p1, v4}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->handlePostTouchScrolling(II)V

    .line 63
    .line 64
    .line 65
    return-void
.end method

.method public focusSearch(Landroid/view/View;I)Landroid/view/View;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-super {p0, p1, p2}, Landroid/view/ViewGroup;->focusSearch(Landroid/view/View;I)Landroid/view/View;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->enableCustomFocusSearchOnClippedElementsAndroid()Z

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    if-eqz v1, :cond_1

    .line 13
    .line 14
    if-eqz v0, :cond_0

    .line 15
    .line 16
    invoke-virtual {v0}, Landroid/view/View;->getId()I

    .line 17
    .line 18
    .line 19
    move-result v1

    .line 20
    invoke-virtual {p0, v1}, Landroid/view/View;->findViewById(I)Landroid/view/View;

    .line 21
    .line 22
    .line 23
    move-result-object v1

    .line 24
    if-eqz v1, :cond_0

    .line 25
    .line 26
    return-object v0

    .line 27
    :cond_0
    invoke-static {p0, p1, p2}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper;->findNextFocusableView(Landroid/view/ViewGroup;Landroid/view/View;I)Landroid/view/View;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    if-eqz p0, :cond_1

    .line 32
    .line 33
    return-object p0

    .line 34
    :cond_1
    return-object v0
.end method

.method public getBottomFadingEdgeStrength()F
    .locals 2

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getFadingEdgeLengthStart()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    int-to-float v0, v0

    .line 6
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getFadingEdgeLengthEnd()I

    .line 7
    .line 8
    .line 9
    move-result v1

    .line 10
    int-to-float v1, v1

    .line 11
    invoke-static {v0, v1}, Ljava/lang/Math;->max(FF)F

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getFadingEdgeLengthEnd()I

    .line 16
    .line 17
    .line 18
    move-result p0

    .line 19
    int-to-float p0, p0

    .line 20
    div-float/2addr p0, v0

    .line 21
    return p0
.end method

.method public getChildVisibleRect(Landroid/view/View;Landroid/graphics/Rect;Landroid/graphics/Point;)Z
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
    invoke-super {p0, p1, p2, p3}, Landroid/view/ViewGroup;->getChildVisibleRect(Landroid/view/View;Landroid/graphics/Rect;Landroid/graphics/Point;)Z

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    return p0
.end method

.method public getClippingRect(Landroid/graphics/Rect;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->clippingRect:Landroid/graphics/Rect;

    .line 5
    .line 6
    if-eqz p0, :cond_0

    .line 7
    .line 8
    invoke-virtual {p1, p0}, Landroid/graphics/Rect;->set(Landroid/graphics/Rect;)V

    .line 9
    .line 10
    .line 11
    return-void

    .line 12
    :cond_0
    const-string p0, "Required value was null."

    .line 13
    .line 14
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 15
    .line 16
    .line 17
    return-void
.end method

.method public getFadingEdgeLengthEnd()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->fadingEdgeLengthEnd:I

    .line 2
    .line 3
    return p0
.end method

.method public getFadingEdgeLengthStart()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->fadingEdgeLengthStart:I

    .line 2
    .line 3
    return p0
.end method

.method public getFlingAnimator()Landroid/animation/ValueAnimator;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->defaultFlingAnimator:Landroid/animation/ValueAnimator;

    .line 2
    .line 3
    return-object p0
.end method

.method public getFlingExtrapolatedDistance(I)I
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-direct {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getMaxScrollY()I

    .line 3
    .line 4
    .line 5
    move-result v1

    .line 6
    invoke-static {p0, v0, p1, v0, v1}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper;->predictFinalScrollPosition(Landroid/view/ViewGroup;IIII)Landroid/graphics/Point;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    iget p0, p0, Landroid/graphics/Point;->y:I

    .line 11
    .line 12
    return p0
.end method

.method public getHasChildPressedStateDelay()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->hasChildPressedStateDelay:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public getLastScrollDispatchTime()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->lastScrollDispatchTime:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public getOverScrollerFromParent()Landroid/widget/OverScroller;
    .locals 4

    .line 1
    sget-boolean v0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->triedToGetScrollerField:Z

    .line 2
    .line 3
    const-string v1, "ReactNative"

    .line 4
    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    const/4 v0, 0x1

    .line 8
    sput-boolean v0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->triedToGetScrollerField:Z

    .line 9
    .line 10
    :try_start_0
    const-class v2, Landroidx/core/widget/NestedScrollView;

    .line 11
    .line 12
    const-string v3, "mScroller"

    .line 13
    .line 14
    invoke-virtual {v2, v3}, Ljava/lang/Class;->getDeclaredField(Ljava/lang/String;)Ljava/lang/reflect/Field;

    .line 15
    .line 16
    .line 17
    move-result-object v2

    .line 18
    sput-object v2, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scrollerField:Ljava/lang/reflect/Field;

    .line 19
    .line 20
    if-eqz v2, :cond_0

    .line 21
    .line 22
    invoke-virtual {v2, v0}, Ljava/lang/reflect/AccessibleObject;->setAccessible(Z)V
    :try_end_0
    .catch Ljava/lang/NoSuchFieldException; {:try_start_0 .. :try_end_0} :catch_0

    .line 23
    .line 24
    .line 25
    goto :goto_0

    .line 26
    :catch_0
    const-string v0, "Failed to get mScroller field for NestedScrollView! This app will exhibit the bounce-back scrolling bug :("

    .line 27
    .line 28
    invoke-static {v1, v0}, Lgq0;->w(Ljava/lang/String;Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    :cond_0
    :goto_0
    sget-object v0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scrollerField:Ljava/lang/reflect/Field;

    .line 32
    .line 33
    const/4 v2, 0x0

    .line 34
    if-nez v0, :cond_1

    .line 35
    .line 36
    return-object v2

    .line 37
    :cond_1
    :try_start_1
    invoke-virtual {v0, p0}, Ljava/lang/reflect/Field;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    instance-of v0, p0, Landroid/widget/OverScroller;

    .line 42
    .line 43
    if-eqz v0, :cond_2

    .line 44
    .line 45
    check-cast p0, Landroid/widget/OverScroller;

    .line 46
    .line 47
    move-object v2, p0

    .line 48
    goto :goto_1

    .line 49
    :cond_2
    const-string p0, "Failed to cast mScroller field in NestedScrollView (probably due to OEM changes to AOSP)! This app will exhibit the bounce-back scrolling bug :("

    .line 50
    .line 51
    invoke-static {v1, p0}, Lgq0;->w(Ljava/lang/String;Ljava/lang/String;)V
    :try_end_1
    .catch Ljava/lang/IllegalAccessException; {:try_start_1 .. :try_end_1} :catch_1

    .line 52
    .line 53
    .line 54
    :goto_1
    return-object v2

    .line 55
    :catch_1
    move-exception p0

    .line 56
    const-string v0, "Failed to get mScroller from NestedScrollView!"

    .line 57
    .line 58
    invoke-static {v0, p0}, Lp42;->i(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 59
    .line 60
    .line 61
    return-object v2
.end method

.method public getOverflow()Ljava/lang/String;
    .locals 1

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->_overflow:Lcom/facebook/react/uimanager/style/Overflow;

    .line 2
    .line 3
    sget-object v0, Lcom/facebook/react/views/scroll/ReactNestedScrollView$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 4
    .line 5
    invoke-virtual {p0}, Ljava/lang/Enum;->ordinal()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    aget p0, v0, p0

    .line 10
    .line 11
    const/4 v0, 0x1

    .line 12
    if-eq p0, v0, :cond_2

    .line 13
    .line 14
    const/4 v0, 0x2

    .line 15
    if-eq p0, v0, :cond_1

    .line 16
    .line 17
    const/4 v0, 0x3

    .line 18
    if-ne p0, v0, :cond_0

    .line 19
    .line 20
    const-string p0, "visible"

    .line 21
    .line 22
    return-object p0

    .line 23
    :cond_0
    invoke-static {}, Lw41;->a()V

    .line 24
    .line 25
    .line 26
    const/4 p0, 0x0

    .line 27
    return-object p0

    .line 28
    :cond_1
    const-string p0, "scroll"

    .line 29
    .line 30
    return-object p0

    .line 31
    :cond_2
    const-string p0, "hidden"

    .line 32
    .line 33
    return-object p0
.end method

.method public getOverflowInset()Landroid/graphics/Rect;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->_overflowInset:Landroid/graphics/Rect;

    .line 2
    .line 3
    return-object p0
.end method

.method public getPointerEvents()Lcom/facebook/react/uimanager/PointerEvents;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->pointerEvents:Lcom/facebook/react/uimanager/PointerEvents;

    .line 2
    .line 3
    return-object p0
.end method

.method public getReactScrollViewScrollState()Lcom/facebook/react/views/scroll/ReactScrollViewHelper$ReactScrollViewScrollState;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->_reactScrollViewScrollState:Lcom/facebook/react/views/scroll/ReactScrollViewHelper$ReactScrollViewScrollState;

    .line 2
    .line 3
    return-object p0
.end method

.method public getRemoveClippedSubviews()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->_removeClippedSubviews:Z

    .line 2
    .line 3
    return p0
.end method

.method public getScrollEnabled()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scrollEnabled:Z

    .line 2
    .line 3
    return p0
.end method

.method public getScrollEventThrottle()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scrollEventThrottle:I

    .line 2
    .line 3
    return p0
.end method

.method public getStateWrapper()Lcom/facebook/react/uimanager/StateWrapper;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->stateWrapper:Lcom/facebook/react/uimanager/StateWrapper;

    .line 2
    .line 3
    return-object p0
.end method

.method public getTopFadingEdgeStrength()F
    .locals 2

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getFadingEdgeLengthStart()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    int-to-float v0, v0

    .line 6
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getFadingEdgeLengthEnd()I

    .line 7
    .line 8
    .line 9
    move-result v1

    .line 10
    int-to-float v1, v1

    .line 11
    invoke-static {v0, v1}, Ljava/lang/Math;->max(FF)F

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getFadingEdgeLengthStart()I

    .line 16
    .line 17
    .line 18
    move-result p0

    .line 19
    int-to-float p0, p0

    .line 20
    div-float/2addr p0, v0

    .line 21
    return p0
.end method

.method public getVirtualViewContainerState()Lcom/facebook/react/views/scroll/VirtualViewContainerState;
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->_virtualViewContainerState:Lcom/facebook/react/views/scroll/VirtualViewContainerState;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    sget-object v0, Lcom/facebook/react/views/scroll/VirtualViewContainerState;->Companion:Lcom/facebook/react/views/scroll/VirtualViewContainerState$Companion;

    .line 6
    .line 7
    invoke-virtual {v0, p0}, Lcom/facebook/react/views/scroll/VirtualViewContainerState$Companion;->create(Landroid/view/ViewGroup;)Lcom/facebook/react/views/scroll/VirtualViewContainerState;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    iput-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->_virtualViewContainerState:Lcom/facebook/react/views/scroll/VirtualViewContainerState;

    .line 12
    .line 13
    :cond_0
    return-object v0
.end method

.method public handleInterceptedTouchEvent(Landroid/view/MotionEvent;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->shouldTriggerResponderTransferOnScrollAndroid()Z

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    if-nez v0, :cond_0

    .line 9
    .line 10
    invoke-static {p0, p1}, Lcom/facebook/react/uimanager/events/NativeGestureUtil;->notifyNativeGestureStarted(Landroid/view/View;Landroid/view/MotionEvent;)V

    .line 11
    .line 12
    .line 13
    :cond_0
    invoke-static {p0}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper;->emitScrollBeginDragEvent(Landroid/view/ViewGroup;)V

    .line 14
    .line 15
    .line 16
    const/4 p1, 0x1

    .line 17
    iput-boolean p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->dragging:Z

    .line 18
    .line 19
    const/4 p1, 0x0

    .line 20
    iput-boolean p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->emittedOverScrollSinceScrollBegin:Z

    .line 21
    .line 22
    invoke-direct {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->enableFpsListener()V

    .line 23
    .line 24
    .line 25
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getFlingAnimator()Landroid/animation/ValueAnimator;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    invoke-virtual {p0}, Landroid/animation/ValueAnimator;->cancel()V

    .line 30
    .line 31
    .line 32
    return-void
.end method

.method public isPartiallyScrolledInView(Landroid/view/View;)Z
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getScrollDelta(Landroid/view/View;)I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    iget-object v1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->tempRect:Landroid/graphics/Rect;

    .line 9
    .line 10
    invoke-virtual {p1, v1}, Landroid/view/View;->getDrawingRect(Landroid/graphics/Rect;)V

    .line 11
    .line 12
    .line 13
    if-eqz v0, :cond_0

    .line 14
    .line 15
    invoke-static {v0}, Ljava/lang/Math;->abs(I)I

    .line 16
    .line 17
    .line 18
    move-result p1

    .line 19
    iget-object p0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->tempRect:Landroid/graphics/Rect;

    .line 20
    .line 21
    invoke-virtual {p0}, Landroid/graphics/Rect;->width()I

    .line 22
    .line 23
    .line 24
    move-result p0

    .line 25
    if-ge p1, p0, :cond_0

    .line 26
    .line 27
    const/4 p0, 0x1

    .line 28
    return p0

    .line 29
    :cond_0
    const/4 p0, 0x0

    .line 30
    return p0
.end method

.method public onAttachedToWindow()V
    .locals 1

    .line 1
    invoke-super {p0}, Landroidx/core/widget/NestedScrollView;->onAttachedToWindow()V

    .line 2
    .line 3
    .line 4
    iget-boolean v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->_removeClippedSubviews:Z

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->updateClippingRect()V

    .line 9
    .line 10
    .line 11
    :cond_0
    iget-object p0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->maintainVisibleContentPositionHelper:Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;

    .line 12
    .line 13
    if-eqz p0, :cond_1

    .line 14
    .line 15
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->start()V

    .line 16
    .line 17
    .line 18
    :cond_1
    return-void
.end method

.method public onChildViewAdded(Landroid/view/View;Landroid/view/View;)V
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
    iput-object p2, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->contentView:Landroid/view/View;

    .line 8
    .line 9
    invoke-virtual {p2, p0}, Landroid/view/View;->addOnLayoutChangeListener(Landroid/view/View$OnLayoutChangeListener;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public onChildViewRemoved(Landroid/view/View;Landroid/view/View;)V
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
    iget-object p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->contentView:Landroid/view/View;

    .line 8
    .line 9
    if-eqz p1, :cond_0

    .line 10
    .line 11
    invoke-virtual {p1, p0}, Landroid/view/View;->removeOnLayoutChangeListener(Landroid/view/View$OnLayoutChangeListener;)V

    .line 12
    .line 13
    .line 14
    :cond_0
    const/4 p1, 0x0

    .line 15
    iput-object p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->contentView:Landroid/view/View;

    .line 16
    .line 17
    return-void
.end method

.method public onDetachedFromWindow()V
    .locals 0

    .line 1
    invoke-super {p0}, Landroid/view/View;->onDetachedFromWindow()V

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->maintainVisibleContentPositionHelper:Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;

    .line 5
    .line 6
    if-eqz p0, :cond_0

    .line 7
    .line 8
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->stop()V

    .line 9
    .line 10
    .line 11
    :cond_0
    return-void
.end method

.method public onDraw(Landroid/graphics/Canvas;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->_overflow:Lcom/facebook/react/uimanager/style/Overflow;

    .line 5
    .line 6
    sget-object v1, Lcom/facebook/react/uimanager/style/Overflow;->VISIBLE:Lcom/facebook/react/uimanager/style/Overflow;

    .line 7
    .line 8
    if-eq v0, v1, :cond_0

    .line 9
    .line 10
    invoke-static {p0, p1}, Lcom/facebook/react/uimanager/BackgroundStyleApplicator;->clipToPaddingBox(Landroid/view/View;Landroid/graphics/Canvas;)V

    .line 11
    .line 12
    .line 13
    :cond_0
    invoke-super {p0, p1}, Landroid/view/View;->onDraw(Landroid/graphics/Canvas;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public onGenericMotionEvent(Landroid/view/MotionEvent;)Z
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getActionMasked()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    const/16 v1, 0x8

    .line 9
    .line 10
    if-ne v0, v1, :cond_0

    .line 11
    .line 12
    invoke-static {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollViewKt;->access$isVerticallyInverted(Landroid/view/View;)Z

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    if-eqz v0, :cond_0

    .line 17
    .line 18
    invoke-static {p1}, Lcom/facebook/react/views/scroll/ReactNestedScrollViewKt;->access$obtainWithInvertedVerticalScroll(Landroid/view/MotionEvent;)Landroid/view/MotionEvent;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    :try_start_0
    invoke-super {p0, p1}, Landroidx/core/widget/NestedScrollView;->onGenericMotionEvent(Landroid/view/MotionEvent;)Z

    .line 23
    .line 24
    .line 25
    move-result p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 26
    invoke-virtual {p1}, Landroid/view/MotionEvent;->recycle()V

    .line 27
    .line 28
    .line 29
    return p0

    .line 30
    :catchall_0
    move-exception p0

    .line 31
    invoke-virtual {p1}, Landroid/view/MotionEvent;->recycle()V

    .line 32
    .line 33
    .line 34
    throw p0

    .line 35
    :cond_0
    invoke-super {p0, p1}, Landroidx/core/widget/NestedScrollView;->onGenericMotionEvent(Landroid/view/MotionEvent;)Z

    .line 36
    .line 37
    .line 38
    move-result p0

    .line 39
    return p0
.end method

.method public onInitializeAccessibilityNodeInfo(Landroid/view/accessibility/AccessibilityNodeInfo;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-super {p0, p1}, Landroid/view/View;->onInitializeAccessibilityNodeInfo(Landroid/view/accessibility/AccessibilityNodeInfo;)V

    .line 5
    .line 6
    .line 7
    sget v0, Lcom/facebook/react/R$id;->react_test_id:I

    .line 8
    .line 9
    invoke-virtual {p0, v0}, Landroid/view/View;->getTag(I)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    instance-of v0, p0, Ljava/lang/String;

    .line 14
    .line 15
    if-eqz v0, :cond_0

    .line 16
    .line 17
    check-cast p0, Ljava/lang/String;

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    const/4 p0, 0x0

    .line 21
    :goto_0
    if-eqz p0, :cond_1

    .line 22
    .line 23
    invoke-virtual {p1, p0}, Landroid/view/accessibility/AccessibilityNodeInfo;->setViewIdResourceName(Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    :cond_1
    return-void
.end method

.method public onInterceptTouchEvent(Landroid/view/MotionEvent;)Z
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getScrollEnabled()Z

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    const/4 v1, 0x0

    .line 9
    if-eqz v0, :cond_1

    .line 10
    .line 11
    sget-object v0, Lcom/facebook/react/uimanager/PointerEvents;->Companion:Lcom/facebook/react/uimanager/PointerEvents$Companion;

    .line 12
    .line 13
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getPointerEvents()Lcom/facebook/react/uimanager/PointerEvents;

    .line 14
    .line 15
    .line 16
    move-result-object v2

    .line 17
    invoke-virtual {v0, v2}, Lcom/facebook/react/uimanager/PointerEvents$Companion;->canChildrenBeTouchTarget(Lcom/facebook/react/uimanager/PointerEvents;)Z

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    const/4 v2, 0x1

    .line 22
    if-nez v0, :cond_0

    .line 23
    .line 24
    return v2

    .line 25
    :cond_0
    :try_start_0
    invoke-super {p0, p1}, Landroidx/core/widget/NestedScrollView;->onInterceptTouchEvent(Landroid/view/MotionEvent;)Z

    .line 26
    .line 27
    .line 28
    move-result v0

    .line 29
    if-eqz v0, :cond_1

    .line 30
    .line 31
    invoke-virtual {p0, p1}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->handleInterceptedTouchEvent(Landroid/view/MotionEvent;)V
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 32
    .line 33
    .line 34
    return v2

    .line 35
    :cond_1
    return v1

    .line 36
    :catch_0
    move-exception p0

    .line 37
    const-string p1, "ReactNative"

    .line 38
    .line 39
    const-string v0, "Error intercepting touch event."

    .line 40
    .line 41
    invoke-static {p1, v0, p0}, Lgq0;->x(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 42
    .line 43
    .line 44
    return v1
.end method

.method public onLayout(ZIIII)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->isContentReady()Z

    .line 2
    .line 3
    .line 4
    move-result p1

    .line 5
    if-eqz p1, :cond_2

    .line 6
    .line 7
    iget p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->pendingContentOffsetX:I

    .line 8
    .line 9
    const/4 p2, -0x1

    .line 10
    if-ne p1, p2, :cond_0

    .line 11
    .line 12
    invoke-virtual {p0}, Landroid/view/View;->getScrollX()I

    .line 13
    .line 14
    .line 15
    move-result p1

    .line 16
    :cond_0
    iget p3, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->pendingContentOffsetY:I

    .line 17
    .line 18
    if-ne p3, p2, :cond_1

    .line 19
    .line 20
    invoke-virtual {p0}, Landroid/view/View;->getScrollY()I

    .line 21
    .line 22
    .line 23
    move-result p3

    .line 24
    :cond_1
    invoke-virtual {p0, p1, p3}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scrollTo(II)V

    .line 25
    .line 26
    .line 27
    :cond_2
    invoke-static {p0}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper;->emitLayoutEvent(Landroid/view/ViewGroup;)V

    .line 28
    .line 29
    .line 30
    iget-object p0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->_virtualViewContainerState:Lcom/facebook/react/views/scroll/VirtualViewContainerState;

    .line 31
    .line 32
    if-eqz p0, :cond_3

    .line 33
    .line 34
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/VirtualViewContainerState;->updateState()V

    .line 35
    .line 36
    .line 37
    :cond_3
    return-void
.end method

.method public onLayoutChange(Landroid/view/View;IIIIIIII)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->contentView:Landroid/view/View;

    .line 5
    .line 6
    if-nez p1, :cond_0

    .line 7
    .line 8
    return-void

    .line 9
    :cond_0
    invoke-virtual {p0}, Landroid/view/View;->isShown()Z

    .line 10
    .line 11
    .line 12
    move-result p1

    .line 13
    if-eqz p1, :cond_1

    .line 14
    .line 15
    invoke-direct {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->isContentReady()Z

    .line 16
    .line 17
    .line 18
    move-result p1

    .line 19
    if-eqz p1, :cond_1

    .line 20
    .line 21
    invoke-virtual {p0}, Landroid/view/View;->getScrollY()I

    .line 22
    .line 23
    .line 24
    move-result p1

    .line 25
    invoke-direct {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getMaxScrollY()I

    .line 26
    .line 27
    .line 28
    move-result p2

    .line 29
    if-le p1, p2, :cond_1

    .line 30
    .line 31
    invoke-virtual {p0}, Landroid/view/View;->getScrollX()I

    .line 32
    .line 33
    .line 34
    move-result p1

    .line 35
    invoke-virtual {p0, p1, p2}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scrollTo(II)V

    .line 36
    .line 37
    .line 38
    :cond_1
    invoke-static {p0}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper;->emitLayoutChangeEvent(Landroid/view/ViewGroup;)V

    .line 39
    .line 40
    .line 41
    return-void
.end method

.method public onMeasure(II)V
    .locals 0

    .line 1
    invoke-static {p1, p2}, Lcom/facebook/react/uimanager/MeasureSpecAssertions;->assertExplicitMeasureSpec(II)V

    .line 2
    .line 3
    .line 4
    invoke-static {p1}, Landroid/view/View$MeasureSpec;->getSize(I)I

    .line 5
    .line 6
    .line 7
    move-result p1

    .line 8
    invoke-static {p2}, Landroid/view/View$MeasureSpec;->getSize(I)I

    .line 9
    .line 10
    .line 11
    move-result p2

    .line 12
    invoke-virtual {p0, p1, p2}, Landroid/view/View;->setMeasuredDimension(II)V

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public onOverScrolled(IIZZ)V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scroller:Landroid/widget/OverScroller;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-object v1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->contentView:Landroid/view/View;

    .line 6
    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    invoke-virtual {v0}, Landroid/widget/OverScroller;->isFinished()Z

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    if-nez v0, :cond_0

    .line 14
    .line 15
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scroller:Landroid/widget/OverScroller;

    .line 16
    .line 17
    invoke-virtual {v0}, Landroid/widget/OverScroller;->getCurrY()I

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    iget-object v1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scroller:Landroid/widget/OverScroller;

    .line 22
    .line 23
    invoke-virtual {v1}, Landroid/widget/OverScroller;->getFinalY()I

    .line 24
    .line 25
    .line 26
    move-result v1

    .line 27
    if-eq v0, v1, :cond_0

    .line 28
    .line 29
    invoke-direct {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getMaxScrollY()I

    .line 30
    .line 31
    .line 32
    move-result v0

    .line 33
    if-lt p2, v0, :cond_0

    .line 34
    .line 35
    iget-object p2, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scroller:Landroid/widget/OverScroller;

    .line 36
    .line 37
    invoke-virtual {p2}, Landroid/widget/OverScroller;->abortAnimation()V

    .line 38
    .line 39
    .line 40
    move p2, v0

    .line 41
    :cond_0
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->shouldTriggerResponderTransferOnScrollAndroid()Z

    .line 42
    .line 43
    .line 44
    move-result v0

    .line 45
    if-eqz v0, :cond_1

    .line 46
    .line 47
    if-eqz p4, :cond_1

    .line 48
    .line 49
    iget-boolean v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->emittedOverScrollSinceScrollBegin:Z

    .line 50
    .line 51
    if-nez v0, :cond_1

    .line 52
    .line 53
    const/4 v0, 0x0

    .line 54
    invoke-static {p0, v0, v0}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper;->emitScrollEvent(Landroid/view/ViewGroup;FF)V

    .line 55
    .line 56
    .line 57
    const/4 v0, 0x1

    .line 58
    iput-boolean v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->emittedOverScrollSinceScrollBegin:Z

    .line 59
    .line 60
    :cond_1
    invoke-super {p0, p1, p2, p3, p4}, Landroidx/core/widget/NestedScrollView;->onOverScrolled(IIZZ)V

    .line 61
    .line 62
    .line 63
    return-void
.end method

.method public onScrollChanged(IIII)V
    .locals 1

    .line 1
    const-string v0, "ReactNestedScrollView.onScrollChanged"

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
    :try_start_0
    invoke-super {p0, p1, p2, p3, p4}, Landroidx/core/widget/NestedScrollView;->onScrollChanged(IIII)V

    .line 11
    .line 12
    .line 13
    const/4 p3, 0x1

    .line 14
    iput-boolean p3, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->activelyScrolling:Z

    .line 15
    .line 16
    iget-object p3, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->onScrollDispatchHelper:Lcom/facebook/react/views/scroll/OnScrollDispatchHelper;

    .line 17
    .line 18
    invoke-virtual {p3, p1, p2}, Lcom/facebook/react/views/scroll/OnScrollDispatchHelper;->onScrollChanged(II)Z

    .line 19
    .line 20
    .line 21
    move-result p1

    .line 22
    if-eqz p1, :cond_1

    .line 23
    .line 24
    iget-boolean p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->_removeClippedSubviews:Z

    .line 25
    .line 26
    if-eqz p1, :cond_0

    .line 27
    .line 28
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->updateClippingRect()V

    .line 29
    .line 30
    .line 31
    :cond_0
    iget-object p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->onScrollDispatchHelper:Lcom/facebook/react/views/scroll/OnScrollDispatchHelper;

    .line 32
    .line 33
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/OnScrollDispatchHelper;->getXFlingVelocity()F

    .line 34
    .line 35
    .line 36
    move-result p1

    .line 37
    iget-object p2, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->onScrollDispatchHelper:Lcom/facebook/react/views/scroll/OnScrollDispatchHelper;

    .line 38
    .line 39
    invoke-virtual {p2}, Lcom/facebook/react/views/scroll/OnScrollDispatchHelper;->getYFlingVelocity()F

    .line 40
    .line 41
    .line 42
    move-result p2

    .line 43
    invoke-static {p0, p1, p2}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper;->updateStateOnScrollChanged(Landroid/view/ViewGroup;FF)V

    .line 44
    .line 45
    .line 46
    iget-object p0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->_virtualViewContainerState:Lcom/facebook/react/views/scroll/VirtualViewContainerState;

    .line 47
    .line 48
    if-eqz p0, :cond_1

    .line 49
    .line 50
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/VirtualViewContainerState;->updateState()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 51
    .line 52
    .line 53
    :cond_1
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 54
    .line 55
    .line 56
    return-void

    .line 57
    :catchall_0
    move-exception p0

    .line 58
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 59
    .line 60
    .line 61
    throw p0
.end method

.method public onSizeChanged(IIII)V
    .locals 0

    .line 1
    invoke-super {p0, p1, p2, p3, p4}, Landroidx/core/widget/NestedScrollView;->onSizeChanged(IIII)V

    .line 2
    .line 3
    .line 4
    iget-boolean p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->_removeClippedSubviews:Z

    .line 5
    .line 6
    if-eqz p1, :cond_0

    .line 7
    .line 8
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->updateClippingRect()V

    .line 9
    .line 10
    .line 11
    :cond_0
    iget-object p0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->_virtualViewContainerState:Lcom/facebook/react/views/scroll/VirtualViewContainerState;

    .line 12
    .line 13
    if-eqz p0, :cond_1

    .line 14
    .line 15
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/VirtualViewContainerState;->updateState()V

    .line 16
    .line 17
    .line 18
    :cond_1
    return-void
.end method

.method public onTouchEvent(Landroid/view/MotionEvent;)Z
    .locals 5

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getScrollEnabled()Z

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    const/4 v1, 0x0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    sget-object v0, Lcom/facebook/react/uimanager/PointerEvents;->Companion:Lcom/facebook/react/uimanager/PointerEvents$Companion;

    .line 12
    .line 13
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getPointerEvents()Lcom/facebook/react/uimanager/PointerEvents;

    .line 14
    .line 15
    .line 16
    move-result-object v2

    .line 17
    invoke-virtual {v0, v2}, Lcom/facebook/react/uimanager/PointerEvents$Companion;->canBeTouchTarget(Lcom/facebook/react/uimanager/PointerEvents;)Z

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    if-nez v0, :cond_1

    .line 22
    .line 23
    :cond_0
    return v1

    .line 24
    :cond_1
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->velocityHelper:Lcom/facebook/react/views/scroll/VelocityHelper;

    .line 25
    .line 26
    invoke-virtual {v0, p1}, Lcom/facebook/react/views/scroll/VelocityHelper;->calculateVelocity(Landroid/view/MotionEvent;)V

    .line 27
    .line 28
    .line 29
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getActionMasked()I

    .line 30
    .line 31
    .line 32
    move-result v0

    .line 33
    const/4 v2, 0x1

    .line 34
    if-eq v0, v2, :cond_2

    .line 35
    .line 36
    const/4 v2, 0x3

    .line 37
    if-ne v0, v2, :cond_4

    .line 38
    .line 39
    :cond_2
    iget-boolean v2, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->dragging:Z

    .line 40
    .line 41
    if-eqz v2, :cond_4

    .line 42
    .line 43
    invoke-static {p0}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper;->updateFabricScrollState(Landroid/view/ViewGroup;)V

    .line 44
    .line 45
    .line 46
    iget-object v2, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->velocityHelper:Lcom/facebook/react/views/scroll/VelocityHelper;

    .line 47
    .line 48
    invoke-virtual {v2}, Lcom/facebook/react/views/scroll/VelocityHelper;->getXVelocity()F

    .line 49
    .line 50
    .line 51
    move-result v2

    .line 52
    iget-object v3, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->velocityHelper:Lcom/facebook/react/views/scroll/VelocityHelper;

    .line 53
    .line 54
    invoke-virtual {v3}, Lcom/facebook/react/views/scroll/VelocityHelper;->getYVelocity()F

    .line 55
    .line 56
    .line 57
    move-result v3

    .line 58
    invoke-static {p0, v2, v3}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper;->emitScrollEndDragEvent(Landroid/view/ViewGroup;FF)V

    .line 59
    .line 60
    .line 61
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->shouldTriggerResponderTransferOnScrollAndroid()Z

    .line 62
    .line 63
    .line 64
    move-result v4

    .line 65
    if-nez v4, :cond_3

    .line 66
    .line 67
    invoke-static {p0, p1}, Lcom/facebook/react/uimanager/events/NativeGestureUtil;->notifyNativeGestureEnded(Landroid/view/View;Landroid/view/MotionEvent;)V

    .line 68
    .line 69
    .line 70
    :cond_3
    iput-boolean v1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->dragging:Z

    .line 71
    .line 72
    invoke-static {v2}, Ljava/lang/Math;->round(F)I

    .line 73
    .line 74
    .line 75
    move-result v2

    .line 76
    invoke-static {v3}, Ljava/lang/Math;->round(F)I

    .line 77
    .line 78
    .line 79
    move-result v3

    .line 80
    invoke-direct {p0, v2, v3}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->handlePostTouchScrolling(II)V

    .line 81
    .line 82
    .line 83
    :cond_4
    if-nez v0, :cond_5

    .line 84
    .line 85
    invoke-direct {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->cancelPostTouchScrolling()V

    .line 86
    .line 87
    .line 88
    :cond_5
    :try_start_0
    invoke-super {p0, p1}, Landroidx/core/widget/NestedScrollView;->onTouchEvent(Landroid/view/MotionEvent;)Z

    .line 89
    .line 90
    .line 91
    move-result p0
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 92
    return p0

    .line 93
    :catch_0
    move-exception p0

    .line 94
    const-string p1, "ReactNative"

    .line 95
    .line 96
    const-string v0, "Error handling touch event."

    .line 97
    .line 98
    invoke-static {p1, v0, p0}, Lgq0;->x(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 99
    .line 100
    .line 101
    return v1
.end method

.method public reactSmoothScrollTo(II)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper;->smoothScrollTo(Landroid/view/ViewGroup;II)V

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->setPendingContentOffsets(II)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public final recycleView$ReactAndroid()V
    .locals 1

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->initView()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    invoke-virtual {p0}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    check-cast v0, Landroid/view/ViewGroup;

    .line 18
    .line 19
    invoke-virtual {v0, p0}, Landroid/view/ViewGroup;->removeView(Landroid/view/View;)V

    .line 20
    .line 21
    .line 22
    :cond_0
    invoke-direct {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->updateView()V

    .line 23
    .line 24
    .line 25
    return-void
.end method

.method public requestChildFocus(Landroid/view/View;Landroid/view/View;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    if-eqz p2, :cond_0

    .line 5
    .line 6
    iget-boolean v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scrollsChildToFocus:Z

    .line 7
    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    invoke-direct {p0, p2}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scrollToChild(Landroid/view/View;)V

    .line 11
    .line 12
    .line 13
    :cond_0
    invoke-virtual {p0, p1, p2}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->requestChildFocusWithoutScroll(Landroid/view/View;Landroid/view/View;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public requestChildFocusWithoutScroll(Landroid/view/View;Landroid/view/View;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-super {p0, p1, p2}, Landroidx/core/widget/NestedScrollView;->requestChildFocus(Landroid/view/View;Landroid/view/View;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public requestChildRectangleOnScreen(Landroid/view/View;Landroid/graphics/Rect;Z)Z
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
    iget-boolean v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scrollsChildToFocus:Z

    .line 8
    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    const/4 p0, 0x0

    .line 12
    return p0

    .line 13
    :cond_0
    invoke-super {p0, p1, p2, p3}, Landroidx/core/widget/NestedScrollView;->requestChildRectangleOnScreen(Landroid/view/View;Landroid/graphics/Rect;Z)Z

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    return p0
.end method

.method public scrollTo(II)V
    .locals 0

    .line 1
    invoke-super {p0, p1, p2}, Landroidx/core/widget/NestedScrollView;->scrollTo(II)V

    .line 2
    .line 3
    .line 4
    invoke-static {p0}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper;->updateFabricScrollState(Landroid/view/ViewGroup;)V

    .line 5
    .line 6
    .line 7
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->setPendingContentOffsets(II)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public scrollToPreservingMomentum(II)V
    .locals 0

    .line 1
    invoke-virtual {p0, p1, p2}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scrollTo(II)V

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p2}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->recreateFlingAnimation(I)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public setBackgroundColor(I)V
    .locals 0

    .line 1
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    invoke-static {p0, p1}, Lcom/facebook/react/uimanager/BackgroundStyleApplicator;->setBackgroundColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public setBorderColor(ILjava/lang/Integer;)V
    .locals 1

    .line 1
    invoke-static {}, Lcom/facebook/react/uimanager/style/LogicalEdge;->getEntries()Lkotlin/enums/EnumEntries;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-interface {v0, p1}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object p1

    .line 9
    check-cast p1, Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 10
    .line 11
    invoke-static {p0, p1, p2}, Lcom/facebook/react/uimanager/BackgroundStyleApplicator;->setBorderColor(Landroid/view/View;Lcom/facebook/react/uimanager/style/LogicalEdge;Ljava/lang/Integer;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method public setBorderRadius(F)V
    .locals 1

    .line 35
    sget-object v0, Lcom/facebook/react/uimanager/style/BorderRadiusProp;->BORDER_RADIUS:Lcom/facebook/react/uimanager/style/BorderRadiusProp;

    invoke-virtual {v0}, Ljava/lang/Enum;->ordinal()I

    move-result v0

    invoke-virtual {p0, p1, v0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->setBorderRadius(FI)V

    return-void
.end method

.method public setBorderRadius(FI)V
    .locals 2

    .line 1
    invoke-static {p1}, Ljava/lang/Float;->isNaN(F)Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    const/4 p1, 0x0

    .line 8
    goto :goto_0

    .line 9
    :cond_0
    new-instance v0, Lcom/facebook/react/uimanager/LengthPercentage;

    .line 10
    .line 11
    invoke-static {p1}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 12
    .line 13
    .line 14
    move-result p1

    .line 15
    sget-object v1, Lcom/facebook/react/uimanager/LengthPercentageType;->POINT:Lcom/facebook/react/uimanager/LengthPercentageType;

    .line 16
    .line 17
    invoke-direct {v0, p1, v1}, Lcom/facebook/react/uimanager/LengthPercentage;-><init>(FLcom/facebook/react/uimanager/LengthPercentageType;)V

    .line 18
    .line 19
    .line 20
    move-object p1, v0

    .line 21
    :goto_0
    invoke-static {}, Lcom/facebook/react/uimanager/style/BorderRadiusProp;->getEntries()Lkotlin/enums/EnumEntries;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    invoke-interface {v0, p2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object p2

    .line 29
    check-cast p2, Lcom/facebook/react/uimanager/style/BorderRadiusProp;

    .line 30
    .line 31
    invoke-static {p0, p2, p1}, Lcom/facebook/react/uimanager/BackgroundStyleApplicator;->setBorderRadius(Landroid/view/View;Lcom/facebook/react/uimanager/style/BorderRadiusProp;Lcom/facebook/react/uimanager/LengthPercentage;)V

    .line 32
    .line 33
    .line 34
    return-void
.end method

.method public setBorderStyle(Ljava/lang/String;)V
    .locals 1

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    const/4 p1, 0x0

    .line 4
    goto :goto_0

    .line 5
    :cond_0
    sget-object v0, Lcom/facebook/react/uimanager/style/BorderStyle;->Companion:Lcom/facebook/react/uimanager/style/BorderStyle$Companion;

    .line 6
    .line 7
    invoke-virtual {v0, p1}, Lcom/facebook/react/uimanager/style/BorderStyle$Companion;->fromString(Ljava/lang/String;)Lcom/facebook/react/uimanager/style/BorderStyle;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    :goto_0
    invoke-static {p0, p1}, Lcom/facebook/react/uimanager/BackgroundStyleApplicator;->setBorderStyle(Landroid/view/View;Lcom/facebook/react/uimanager/style/BorderStyle;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method public setBorderWidth(IF)V
    .locals 1

    .line 1
    invoke-static {}, Lcom/facebook/react/uimanager/style/LogicalEdge;->getEntries()Lkotlin/enums/EnumEntries;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-interface {v0, p1}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object p1

    .line 9
    check-cast p1, Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 10
    .line 11
    invoke-static {p2}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 12
    .line 13
    .line 14
    move-result p2

    .line 15
    invoke-static {p2}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 16
    .line 17
    .line 18
    move-result-object p2

    .line 19
    invoke-static {p0, p1, p2}, Lcom/facebook/react/uimanager/BackgroundStyleApplicator;->setBorderWidth(Landroid/view/View;Lcom/facebook/react/uimanager/style/LogicalEdge;Ljava/lang/Float;)V

    .line 20
    .line 21
    .line 22
    return-void
.end method

.method public setContentOffset(Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 6

    .line 1
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->currentContentOffset:Lcom/facebook/react/bridge/ReadableMap;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-static {v0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    return-void

    .line 12
    :cond_0
    iput-object p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->currentContentOffset:Lcom/facebook/react/bridge/ReadableMap;

    .line 13
    .line 14
    if-eqz p1, :cond_3

    .line 15
    .line 16
    const-string v0, "x"

    .line 17
    .line 18
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 19
    .line 20
    .line 21
    move-result v1

    .line 22
    const-wide/16 v2, 0x0

    .line 23
    .line 24
    if-eqz v1, :cond_1

    .line 25
    .line 26
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 27
    .line 28
    .line 29
    move-result-wide v0

    .line 30
    goto :goto_0

    .line 31
    :cond_1
    move-wide v0, v2

    .line 32
    :goto_0
    const-string v4, "y"

    .line 33
    .line 34
    invoke-interface {p1, v4}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 35
    .line 36
    .line 37
    move-result v5

    .line 38
    if-eqz v5, :cond_2

    .line 39
    .line 40
    invoke-interface {p1, v4}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 41
    .line 42
    .line 43
    move-result-wide v2

    .line 44
    :cond_2
    invoke-static {v0, v1}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(D)F

    .line 45
    .line 46
    .line 47
    move-result p1

    .line 48
    float-to-int p1, p1

    .line 49
    invoke-static {v2, v3}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(D)F

    .line 50
    .line 51
    .line 52
    move-result v0

    .line 53
    float-to-int v0, v0

    .line 54
    invoke-virtual {p0, p1, v0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scrollTo(II)V

    .line 55
    .line 56
    .line 57
    return-void

    .line 58
    :cond_3
    const/4 p1, 0x0

    .line 59
    invoke-virtual {p0, p1, p1}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scrollTo(II)V

    .line 60
    .line 61
    .line 62
    return-void
.end method

.method public setDecelerationRate(F)V
    .locals 1

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getReactScrollViewScrollState()Lcom/facebook/react/views/scroll/ReactScrollViewHelper$ReactScrollViewScrollState;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0, p1}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper$ReactScrollViewScrollState;->setDecelerationRate(F)V

    .line 6
    .line 7
    .line 8
    iget-object p0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scroller:Landroid/widget/OverScroller;

    .line 9
    .line 10
    if-eqz p0, :cond_0

    .line 11
    .line 12
    const/high16 v0, 0x3f800000    # 1.0f

    .line 13
    .line 14
    sub-float/2addr v0, p1

    .line 15
    invoke-virtual {p0, v0}, Landroid/widget/OverScroller;->setFriction(F)V

    .line 16
    .line 17
    .line 18
    :cond_0
    return-void
.end method

.method public setDisableIntervalMomentum(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->disableIntervalMomentum:Z

    .line 2
    .line 3
    return-void
.end method

.method public setEndFillColor(I)V
    .locals 1

    .line 1
    iget v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->endFillColor:I

    .line 2
    .line 3
    if-eq p1, v0, :cond_0

    .line 4
    .line 5
    iput p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->endFillColor:I

    .line 6
    .line 7
    new-instance p1, Landroid/graphics/drawable/ColorDrawable;

    .line 8
    .line 9
    iget v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->endFillColor:I

    .line 10
    .line 11
    invoke-direct {p1, v0}, Landroid/graphics/drawable/ColorDrawable;-><init>(I)V

    .line 12
    .line 13
    .line 14
    iput-object p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->endBackground:Landroid/graphics/drawable/Drawable;

    .line 15
    .line 16
    :cond_0
    return-void
.end method

.method public setFadingEdgeLengthEnd(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->fadingEdgeLengthEnd:I

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/view/View;->invalidate()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setFadingEdgeLengthStart(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->fadingEdgeLengthStart:I

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/view/View;->invalidate()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setHasChildPressedStateDelay(Ljava/lang/Boolean;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->hasChildPressedStateDelay:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-void
.end method

.method public setLastScrollDispatchTime(J)V
    .locals 0

    .line 1
    iput-wide p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->lastScrollDispatchTime:J

    .line 2
    .line 3
    return-void
.end method

.method public setMaintainVisibleContentPosition$ReactAndroid(Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper$Config;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->maintainVisibleContentPositionHelper:Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;

    .line 2
    .line 3
    if-eqz p1, :cond_0

    .line 4
    .line 5
    if-nez v0, :cond_2

    .line 6
    .line 7
    new-instance v0, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;

    .line 8
    .line 9
    const/4 v1, 0x0

    .line 10
    invoke-direct {v0, p0, v1}, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;-><init>(Landroid/view/ViewGroup;Z)V

    .line 11
    .line 12
    .line 13
    invoke-virtual {v0}, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->start()V

    .line 14
    .line 15
    .line 16
    iput-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->maintainVisibleContentPositionHelper:Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;

    .line 17
    .line 18
    goto :goto_0

    .line 19
    :cond_0
    if-eqz v0, :cond_2

    .line 20
    .line 21
    if-eqz v0, :cond_1

    .line 22
    .line 23
    invoke-virtual {v0}, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->stop()V

    .line 24
    .line 25
    .line 26
    :cond_1
    const/4 v0, 0x0

    .line 27
    iput-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->maintainVisibleContentPositionHelper:Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;

    .line 28
    .line 29
    :cond_2
    :goto_0
    if-eqz v0, :cond_3

    .line 30
    .line 31
    invoke-virtual {v0, p1}, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->setConfig(Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper$Config;)V

    .line 32
    .line 33
    .line 34
    :cond_3
    return-void
.end method

.method public setOverflow(Ljava/lang/String;)V
    .locals 2

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    sget-object p1, Lcom/facebook/react/uimanager/style/Overflow;->SCROLL:Lcom/facebook/react/uimanager/style/Overflow;

    .line 4
    .line 5
    goto :goto_1

    .line 6
    :cond_0
    sget-object v0, Lcom/facebook/react/uimanager/style/Overflow;->Companion:Lcom/facebook/react/uimanager/style/Overflow$Companion;

    .line 7
    .line 8
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->enablePropsUpdateReconciliationAndroid()Z

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    if-eqz v1, :cond_1

    .line 13
    .line 14
    sget-object v1, Lcom/facebook/react/uimanager/style/Overflow;->VISIBLE:Lcom/facebook/react/uimanager/style/Overflow;

    .line 15
    .line 16
    goto :goto_0

    .line 17
    :cond_1
    sget-object v1, Lcom/facebook/react/uimanager/style/Overflow;->SCROLL:Lcom/facebook/react/uimanager/style/Overflow;

    .line 18
    .line 19
    :goto_0
    invoke-virtual {v0, p1, v1}, Lcom/facebook/react/uimanager/style/Overflow$Companion;->fromString(Ljava/lang/String;Lcom/facebook/react/uimanager/style/Overflow;)Lcom/facebook/react/uimanager/style/Overflow;

    .line 20
    .line 21
    .line 22
    move-result-object p1

    .line 23
    :goto_1
    iput-object p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->_overflow:Lcom/facebook/react/uimanager/style/Overflow;

    .line 24
    .line 25
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getPointerEvents()Lcom/facebook/react/uimanager/PointerEvents;

    .line 26
    .line 27
    .line 28
    move-result-object p1

    .line 29
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->_overflow:Lcom/facebook/react/uimanager/style/Overflow;

    .line 30
    .line 31
    invoke-static {p0, p1, v0}, Lcom/facebook/react/views/view/ImportantForInteractionHelper;->setImportantForInteraction(Landroid/view/View;Lcom/facebook/react/uimanager/PointerEvents;Lcom/facebook/react/uimanager/style/Overflow;)V

    .line 32
    .line 33
    .line 34
    invoke-virtual {p0}, Landroid/view/View;->invalidate()V

    .line 35
    .line 36
    .line 37
    return-void
.end method

.method public setOverflowInset(IIII)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->_overflowInset:Landroid/graphics/Rect;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2, p3, p4}, Landroid/graphics/Rect;->set(IIII)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setPagingEnabled(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->pagingEnabled:Z

    .line 2
    .line 3
    return-void
.end method

.method public setPointerEvents(Lcom/facebook/react/uimanager/PointerEvents;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->pointerEvents:Lcom/facebook/react/uimanager/PointerEvents;

    .line 5
    .line 6
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->_overflow:Lcom/facebook/react/uimanager/style/Overflow;

    .line 7
    .line 8
    invoke-static {p0, p1, v0}, Lcom/facebook/react/views/view/ImportantForInteractionHelper;->setImportantForInteraction(Landroid/view/View;Lcom/facebook/react/uimanager/PointerEvents;Lcom/facebook/react/uimanager/style/Overflow;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public setReactScrollViewScrollState(Lcom/facebook/react/views/scroll/ReactScrollViewHelper$ReactScrollViewScrollState;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->_reactScrollViewScrollState:Lcom/facebook/react/views/scroll/ReactScrollViewHelper$ReactScrollViewScrollState;

    .line 5
    .line 6
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->enableViewCulling()Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-nez v0, :cond_0

    .line 11
    .line 12
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->useTraitHiddenOnAndroid()Z

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    if-nez v0, :cond_0

    .line 17
    .line 18
    return-void

    .line 19
    :cond_0
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper$ReactScrollViewScrollState;->getScrollAwayPaddingTop()I

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper$ReactScrollViewScrollState;->getScrollAwayPaddingBottom()I

    .line 24
    .line 25
    .line 26
    move-result v1

    .line 27
    const/4 v2, 0x0

    .line 28
    invoke-virtual {p0, v0, v1, v2}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->setScrollAwayPaddingEnabledUnstable(IIZ)V

    .line 29
    .line 30
    .line 31
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper$ReactScrollViewScrollState;->getLastStateUpdateScroll()Landroid/graphics/Point;

    .line 32
    .line 33
    .line 34
    move-result-object p1

    .line 35
    iget v0, p1, Landroid/graphics/Point;->x:I

    .line 36
    .line 37
    iget p1, p1, Landroid/graphics/Point;->y:I

    .line 38
    .line 39
    invoke-virtual {p0, v0, p1}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scrollTo(II)V

    .line 40
    .line 41
    .line 42
    return-void
.end method

.method public setRemoveClippedSubviews(Z)V
    .locals 1

    .line 1
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->disableSubviewClippingAndroid()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    if-eqz p1, :cond_1

    .line 9
    .line 10
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->clippingRect:Landroid/graphics/Rect;

    .line 11
    .line 12
    if-nez v0, :cond_1

    .line 13
    .line 14
    new-instance v0, Landroid/graphics/Rect;

    .line 15
    .line 16
    invoke-direct {v0}, Landroid/graphics/Rect;-><init>()V

    .line 17
    .line 18
    .line 19
    iput-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->clippingRect:Landroid/graphics/Rect;

    .line 20
    .line 21
    :cond_1
    iput-boolean p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->_removeClippedSubviews:Z

    .line 22
    .line 23
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->updateClippingRect()V

    .line 24
    .line 25
    .line 26
    return-void
.end method

.method public setScrollAwayPaddingEnabledUnstable(II)V
    .locals 1

    const/4 v0, 0x1

    .line 47
    invoke-virtual {p0, p1, p2, v0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->setScrollAwayPaddingEnabledUnstable(IIZ)V

    return-void
.end method

.method public setScrollAwayPaddingEnabledUnstable(IIZ)V
    .locals 5

    .line 1
    invoke-virtual {p0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x1

    .line 6
    if-gt v0, v1, :cond_3

    .line 7
    .line 8
    if-lez v0, :cond_1

    .line 9
    .line 10
    const/4 v1, 0x0

    .line 11
    move v2, v1

    .line 12
    :goto_0
    if-ge v2, v0, :cond_0

    .line 13
    .line 14
    invoke-virtual {p0, v2}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 15
    .line 16
    .line 17
    move-result-object v3

    .line 18
    int-to-float v4, p1

    .line 19
    invoke-virtual {v3, v4}, Landroid/view/View;->setTranslationY(F)V

    .line 20
    .line 21
    .line 22
    add-int/lit8 v2, v2, 0x1

    .line 23
    .line 24
    goto :goto_0

    .line 25
    :cond_0
    add-int v0, p1, p2

    .line 26
    .line 27
    invoke-virtual {p0, v1, v1, v1, v0}, Landroid/view/View;->setPadding(IIII)V

    .line 28
    .line 29
    .line 30
    :cond_1
    if-eqz p3, :cond_2

    .line 31
    .line 32
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->updateScrollAwayState(II)V

    .line 33
    .line 34
    .line 35
    :cond_2
    iget-boolean p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->_removeClippedSubviews:Z

    .line 36
    .line 37
    invoke-virtual {p0, p1}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->setRemoveClippedSubviews(Z)V

    .line 38
    .line 39
    .line 40
    return-void

    .line 41
    :cond_3
    const-string p0, "React Native NestedScrollView should not have more than one child, it should have exactly 1 child; a content View"

    .line 42
    .line 43
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 44
    .line 45
    .line 46
    return-void
.end method

.method public setScrollEnabled(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scrollEnabled:Z

    .line 2
    .line 3
    return-void
.end method

.method public setScrollEventThrottle(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scrollEventThrottle:I

    .line 2
    .line 3
    return-void
.end method

.method public setScrollPerfTag(Ljava/lang/String;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scrollPerfTag:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public setScrollsChildToFocus(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->scrollsChildToFocus:Z

    .line 2
    .line 3
    return-void
.end method

.method public setSendMomentumEvents(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->sendMomentumEvents:Z

    .line 2
    .line 3
    return-void
.end method

.method public setSnapInterval(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->snapInterval:I

    .line 2
    .line 3
    return-void
.end method

.method public setSnapOffsets(Ljava/util/List;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Ljava/lang/Integer;",
            ">;)V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->snapOffsets:Ljava/util/List;

    .line 2
    .line 3
    return-void
.end method

.method public setSnapToAlignment(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->snapToAlignment:I

    .line 2
    .line 3
    return-void
.end method

.method public setSnapToEnd(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->snapToEnd:Z

    .line 2
    .line 3
    return-void
.end method

.method public setSnapToStart(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->snapToStart:Z

    .line 2
    .line 3
    return-void
.end method

.method public setStateWrapper(Lcom/facebook/react/uimanager/StateWrapper;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->stateWrapper:Lcom/facebook/react/uimanager/StateWrapper;

    .line 2
    .line 3
    return-void
.end method

.method public shouldDelayChildPressedState()Z
    .locals 0

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getHasChildPressedStateDelay()Ljava/lang/Boolean;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    invoke-virtual {p0}, Ljava/lang/Boolean;->booleanValue()Z

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    return p0

    .line 12
    :cond_0
    const/4 p0, 0x1

    .line 13
    return p0
.end method

.method public startFlingAnimator(II)V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->defaultFlingAnimator:Landroid/animation/ValueAnimator;

    .line 2
    .line 3
    invoke-virtual {v0}, Landroid/animation/ValueAnimator;->cancel()V

    .line 4
    .line 5
    .line 6
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    invoke-static {v0}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper;->getDefaultScrollAnimationDuration(Landroid/content/Context;)I

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    iget-object v1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->defaultFlingAnimator:Landroid/animation/ValueAnimator;

    .line 15
    .line 16
    int-to-long v2, v0

    .line 17
    invoke-virtual {v1, v2, v3}, Landroid/animation/ValueAnimator;->setDuration(J)Landroid/animation/ValueAnimator;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    filled-new-array {p1, p2}, [I

    .line 22
    .line 23
    .line 24
    move-result-object v2

    .line 25
    invoke-virtual {v1, v2}, Landroid/animation/ValueAnimator;->setIntValues([I)V

    .line 26
    .line 27
    .line 28
    iget-object v1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->defaultFlingAnimator:Landroid/animation/ValueAnimator;

    .line 29
    .line 30
    invoke-virtual {v1}, Landroid/animation/ValueAnimator;->start()V

    .line 31
    .line 32
    .line 33
    iget-boolean v1, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->sendMomentumEvents:Z

    .line 34
    .line 35
    if-eqz v1, :cond_1

    .line 36
    .line 37
    const/4 v1, 0x0

    .line 38
    if-lez v0, :cond_0

    .line 39
    .line 40
    sub-int/2addr p2, p1

    .line 41
    div-int/2addr p2, v0

    .line 42
    goto :goto_0

    .line 43
    :cond_0
    move p2, v1

    .line 44
    :goto_0
    invoke-static {p0, v1, p2}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper;->emitScrollMomentumBeginEvent(Landroid/view/ViewGroup;II)V

    .line 45
    .line 46
    .line 47
    invoke-static {p0}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper;->dispatchMomentumEndOnAnimationEnd(Landroid/view/ViewGroup;)V

    .line 48
    .line 49
    .line 50
    :cond_1
    return-void
.end method

.method public updateClippingRect()V
    .locals 1

    const/4 v0, 0x0

    .line 52
    invoke-virtual {p0, v0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->updateClippingRect(Ljava/util/Set;)V

    return-void
.end method

.method public updateClippingRect(Ljava/util/Set;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/Set<",
            "Ljava/lang/Integer;",
            ">;)V"
        }
    .end annotation

    .line 1
    iget-boolean v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->_removeClippedSubviews:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    const-string v0, "ReactNestedScrollView.updateClippingRect"

    .line 7
    .line 8
    invoke-static {v0}, Lyy3;->g(Ljava/lang/String;)Ljava/lang/String;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    invoke-static {v0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 13
    .line 14
    .line 15
    :try_start_0
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->clippingRect:Landroid/graphics/Rect;

    .line 16
    .line 17
    if-eqz v0, :cond_2

    .line 18
    .line 19
    invoke-static {p0, v0}, Lcom/facebook/react/uimanager/ReactClippingViewGroupHelper;->calculateClippingRect(Landroid/view/View;Landroid/graphics/Rect;)V

    .line 20
    .line 21
    .line 22
    invoke-direct {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->getContentView()Landroid/view/View;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    instance-of v0, p0, Lcom/facebook/react/uimanager/ReactClippingViewGroup;

    .line 27
    .line 28
    if-eqz v0, :cond_1

    .line 29
    .line 30
    check-cast p0, Lcom/facebook/react/uimanager/ReactClippingViewGroup;

    .line 31
    .line 32
    invoke-interface {p0, p1}, Lcom/facebook/react/uimanager/ReactClippingViewGroup;->updateClippingRect(Ljava/util/Set;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 33
    .line 34
    .line 35
    :cond_1
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 36
    .line 37
    .line 38
    return-void

    .line 39
    :cond_2
    :try_start_1
    const-string p0, "Required value was null."

    .line 40
    .line 41
    new-instance p1, Ljava/lang/IllegalStateException;

    .line 42
    .line 43
    invoke-direct {p1, p0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 44
    .line 45
    .line 46
    throw p1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 47
    :catchall_0
    move-exception p0

    .line 48
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 49
    .line 50
    .line 51
    throw p0
.end method
