.class public final Lcom/facebook/react/views/virtual/view/ReactVirtualView;
.super Lcom/facebook/react/views/view/ReactViewGroup;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/views/scroll/VirtualView;
.implements Landroid/view/View$OnLayoutChangeListener;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/views/virtual/view/ReactVirtualView$Companion;,
        Lcom/facebook/react/views/virtual/view/ReactVirtualView$WhenMappings;
    }
.end annotation


# static fields
.field private static final Companion:Lcom/facebook/react/views/virtual/view/ReactVirtualView$Companion;

.field private static final ENABLE_DEBUG_LOGS:Z


# instance fields
.field private final containerRelativeRect:Landroid/graphics/Rect;

.field private hadLayout:Z

.field private final lastClippingRect:Landroid/graphics/Rect;

.field private final lastContainerRelativeRect:Landroid/graphics/Rect;

.field private mode:Lcom/facebook/react/views/virtual/VirtualViewMode;

.field private modeChangeEmitter:Lcom/facebook/react/views/virtual/VirtualViewModeChangeEmitter;

.field private offsetX:I

.field private offsetY:I

.field private renderState:Lcom/facebook/react/views/virtual/VirtualViewRenderState;

.field private scrollView:Lcom/facebook/react/views/scroll/VirtualViewContainer;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/views/virtual/view/ReactVirtualView$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/views/virtual/view/ReactVirtualView$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->Companion:Lcom/facebook/react/views/virtual/view/ReactVirtualView$Companion;

    .line 8
    .line 9
    sget-object v0, Lcom/facebook/react/common/build/ReactBuildConfig;->INSTANCE:Lcom/facebook/react/common/build/ReactBuildConfig;

    .line 10
    .line 11
    const/4 v0, 0x0

    .line 12
    sput-boolean v0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->ENABLE_DEBUG_LOGS:Z

    .line 13
    .line 14
    return-void
.end method

.method public constructor <init>(Landroid/content/Context;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/react/views/view/ReactViewGroup;-><init>(Landroid/content/Context;)V

    .line 5
    .line 6
    .line 7
    sget-object p1, Lcom/facebook/react/views/virtual/VirtualViewRenderState;->Unknown:Lcom/facebook/react/views/virtual/VirtualViewRenderState;

    .line 8
    .line 9
    iput-object p1, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->renderState:Lcom/facebook/react/views/virtual/VirtualViewRenderState;

    .line 10
    .line 11
    new-instance p1, Landroid/graphics/Rect;

    .line 12
    .line 13
    invoke-direct {p1}, Landroid/graphics/Rect;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object p1, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->lastContainerRelativeRect:Landroid/graphics/Rect;

    .line 17
    .line 18
    new-instance p1, Landroid/graphics/Rect;

    .line 19
    .line 20
    invoke-direct {p1}, Landroid/graphics/Rect;-><init>()V

    .line 21
    .line 22
    .line 23
    iput-object p1, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->lastClippingRect:Landroid/graphics/Rect;

    .line 24
    .line 25
    new-instance p1, Landroid/graphics/Rect;

    .line 26
    .line 27
    invoke-direct {p1}, Landroid/graphics/Rect;-><init>()V

    .line 28
    .line 29
    .line 30
    iput-object p1, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->containerRelativeRect:Landroid/graphics/Rect;

    .line 31
    .line 32
    return-void
.end method

.method public static final synthetic access$getENABLE_DEBUG_LOGS$cp()Z
    .locals 1

    .line 1
    sget-boolean v0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->ENABLE_DEBUG_LOGS:Z

    .line 2
    .line 3
    return v0
.end method

.method private final cleanupLayoutListeners()V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-direct {p0, v0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->traverseParentStack(Z)Lcom/facebook/react/views/scroll/VirtualViewContainer;

    .line 3
    .line 4
    .line 5
    return-void
.end method

.method private final debugLog(Ljava/lang/String;Lsy0;)V
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Lsy0;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-static {}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->access$getENABLE_DEBUG_LOGS$cp()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    invoke-virtual {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->getVirtualViewID()Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    const-string v0, "ReactVirtualView:["

    .line 12
    .line 13
    const-string v1, "]:"

    .line 14
    .line 15
    invoke-static {v0, p0, v1, p1}, Lc70;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    invoke-interface {p2}, Lsy0;->invoke()Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object p1

    .line 23
    check-cast p1, Ljava/lang/String;

    .line 24
    .line 25
    invoke-static {p0, p1}, Lgq0;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    :cond_0
    return-void
.end method

.method public static synthetic debugLog$default(Lcom/facebook/react/views/virtual/view/ReactVirtualView;Ljava/lang/String;Lsy0;ILjava/lang/Object;)V
    .locals 0

    .line 1
    and-int/lit8 p3, p3, 0x2

    .line 2
    .line 3
    if-eqz p3, :cond_0

    .line 4
    .line 5
    sget-object p2, Lcom/facebook/react/views/virtual/view/ReactVirtualView$debugLog$1;->INSTANCE:Lcom/facebook/react/views/virtual/view/ReactVirtualView$debugLog$1;

    .line 6
    .line 7
    :cond_0
    invoke-static {}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->access$getENABLE_DEBUG_LOGS$cp()Z

    .line 8
    .line 9
    .line 10
    move-result p3

    .line 11
    if-eqz p3, :cond_1

    .line 12
    .line 13
    invoke-virtual {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->getVirtualViewID()Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    const-string p3, "ReactVirtualView:["

    .line 18
    .line 19
    const-string p4, "]:"

    .line 20
    .line 21
    invoke-static {p3, p0, p4, p1}, Lc70;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    invoke-interface {p2}, Lsy0;->invoke()Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object p1

    .line 29
    check-cast p1, Ljava/lang/String;

    .line 30
    .line 31
    invoke-static {p0, p1}, Lgq0;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    :cond_1
    return-void
.end method

.method private final getScrollView()Lcom/facebook/react/views/scroll/VirtualViewContainer;
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    invoke-direct {p0, v0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->traverseParentStack(Z)Lcom/facebook/react/views/scroll/VirtualViewContainer;

    .line 3
    .line 4
    .line 5
    move-result-object p0

    .line 6
    return-object p0
.end method

.method private final reportRectChangeToContainer()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->lastContainerRelativeRect:Landroid/graphics/Rect;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->getContainerRelativeRect()Landroid/graphics/Rect;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    invoke-static {}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->access$getENABLE_DEBUG_LOGS$cp()Z

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    if-eqz v0, :cond_2

    .line 18
    .line 19
    invoke-virtual {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->getVirtualViewID()Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    const-string v1, "ReactVirtualView:["

    .line 24
    .line 25
    const-string v2, "]:reportRectChangeToContainer"

    .line 26
    .line 27
    invoke-static {v1, v0, v2}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    invoke-virtual {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->getContainerRelativeRect()Landroid/graphics/Rect;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    new-instance v1, Ljava/lang/StringBuilder;

    .line 36
    .line 37
    const-string v2, "no rect change "

    .line 38
    .line 39
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 40
    .line 41
    .line 42
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 43
    .line 44
    .line 45
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 46
    .line 47
    .line 48
    move-result-object p0

    .line 49
    invoke-static {v0, p0}, Lgq0;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    return-void

    .line 53
    :cond_0
    iget-object v0, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->scrollView:Lcom/facebook/react/views/scroll/VirtualViewContainer;

    .line 54
    .line 55
    if-eqz v0, :cond_2

    .line 56
    .line 57
    invoke-interface {v0}, Lcom/facebook/react/views/scroll/VirtualViewContainer;->getVirtualViewContainerState()Lcom/facebook/react/views/scroll/VirtualViewContainerState;

    .line 58
    .line 59
    .line 60
    move-result-object v0

    .line 61
    if-eqz v0, :cond_1

    .line 62
    .line 63
    invoke-virtual {v0, p0}, Lcom/facebook/react/views/scroll/VirtualViewContainerState;->onChange(Lcom/facebook/react/views/scroll/VirtualView;)V

    .line 64
    .line 65
    .line 66
    :cond_1
    iget-object v0, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->lastContainerRelativeRect:Landroid/graphics/Rect;

    .line 67
    .line 68
    invoke-virtual {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->getContainerRelativeRect()Landroid/graphics/Rect;

    .line 69
    .line 70
    .line 71
    move-result-object p0

    .line 72
    invoke-virtual {v0, p0}, Landroid/graphics/Rect;->set(Landroid/graphics/Rect;)V

    .line 73
    .line 74
    .line 75
    :cond_2
    return-void
.end method

.method private final traverseParentStack(Z)Lcom/facebook/react/views/scroll/VirtualViewContainer;
    .locals 3

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    :goto_0
    const/4 v1, 0x0

    .line 6
    if-eqz v0, :cond_3

    .line 7
    .line 8
    instance-of v2, v0, Lcom/facebook/react/views/scroll/VirtualViewContainer;

    .line 9
    .line 10
    if-eqz v2, :cond_0

    .line 11
    .line 12
    check-cast v0, Lcom/facebook/react/views/scroll/VirtualViewContainer;

    .line 13
    .line 14
    return-object v0

    .line 15
    :cond_0
    instance-of v2, v0, Lcom/facebook/react/uimanager/ReactRoot;

    .line 16
    .line 17
    if-eqz v2, :cond_1

    .line 18
    .line 19
    return-object v1

    .line 20
    :cond_1
    instance-of v1, v0, Landroid/view/View;

    .line 21
    .line 22
    if-eqz v1, :cond_2

    .line 23
    .line 24
    move-object v1, v0

    .line 25
    check-cast v1, Landroid/view/View;

    .line 26
    .line 27
    invoke-virtual {v1, p0}, Landroid/view/View;->removeOnLayoutChangeListener(Landroid/view/View$OnLayoutChangeListener;)V

    .line 28
    .line 29
    .line 30
    if-eqz p1, :cond_2

    .line 31
    .line 32
    invoke-virtual {v1, p0}, Landroid/view/View;->addOnLayoutChangeListener(Landroid/view/View$OnLayoutChangeListener;)V

    .line 33
    .line 34
    .line 35
    :cond_2
    invoke-interface {v0}, Landroid/view/ViewParent;->getParent()Landroid/view/ViewParent;

    .line 36
    .line 37
    .line 38
    move-result-object v0

    .line 39
    goto :goto_0

    .line 40
    :cond_3
    return-object v1
.end method

.method private final updateParentOffset()V
    .locals 5

    .line 1
    iget-object v0, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->scrollView:Lcom/facebook/react/views/scroll/VirtualViewContainer;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    const/4 v1, 0x0

    .line 7
    iput v1, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->offsetX:I

    .line 8
    .line 9
    iput v1, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->offsetY:I

    .line 10
    .line 11
    invoke-virtual {p0}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    :goto_0
    if-eqz v1, :cond_2

    .line 16
    .line 17
    invoke-virtual {v1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result v2

    .line 21
    if-nez v2, :cond_2

    .line 22
    .line 23
    instance-of v2, v1, Landroid/view/View;

    .line 24
    .line 25
    if-eqz v2, :cond_1

    .line 26
    .line 27
    iget v2, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->offsetX:I

    .line 28
    .line 29
    move-object v3, v1

    .line 30
    check-cast v3, Landroid/view/View;

    .line 31
    .line 32
    invoke-virtual {v3}, Landroid/view/View;->getLeft()I

    .line 33
    .line 34
    .line 35
    move-result v4

    .line 36
    add-int/2addr v4, v2

    .line 37
    iput v4, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->offsetX:I

    .line 38
    .line 39
    iget v2, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->offsetY:I

    .line 40
    .line 41
    invoke-virtual {v3}, Landroid/view/View;->getTop()I

    .line 42
    .line 43
    .line 44
    move-result v3

    .line 45
    add-int/2addr v3, v2

    .line 46
    iput v3, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->offsetY:I

    .line 47
    .line 48
    :cond_1
    invoke-interface {v1}, Landroid/view/ViewParent;->getParent()Landroid/view/ViewParent;

    .line 49
    .line 50
    .line 51
    move-result-object v1

    .line 52
    goto :goto_0

    .line 53
    :cond_2
    invoke-virtual {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->getContainerRelativeRect()Landroid/graphics/Rect;

    .line 54
    .line 55
    .line 56
    move-result-object v0

    .line 57
    invoke-virtual {p0}, Landroid/view/View;->getLeft()I

    .line 58
    .line 59
    .line 60
    move-result v1

    .line 61
    iget v2, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->offsetX:I

    .line 62
    .line 63
    add-int/2addr v1, v2

    .line 64
    invoke-virtual {p0}, Landroid/view/View;->getTop()I

    .line 65
    .line 66
    .line 67
    move-result v2

    .line 68
    iget v3, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->offsetY:I

    .line 69
    .line 70
    add-int/2addr v2, v3

    .line 71
    invoke-virtual {p0}, Landroid/view/View;->getRight()I

    .line 72
    .line 73
    .line 74
    move-result v3

    .line 75
    iget v4, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->offsetX:I

    .line 76
    .line 77
    add-int/2addr v3, v4

    .line 78
    invoke-virtual {p0}, Landroid/view/View;->getBottom()I

    .line 79
    .line 80
    .line 81
    move-result v4

    .line 82
    iget p0, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->offsetY:I

    .line 83
    .line 84
    add-int/2addr v4, p0

    .line 85
    invoke-virtual {v0, v1, v2, v3, v4}, Landroid/graphics/Rect;->set(IIII)V

    .line 86
    .line 87
    .line 88
    return-void
.end method


# virtual methods
.method public final doAttachedToWindow$ReactAndroid()V
    .locals 2

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->getScrollView()Lcom/facebook/react/views/scroll/VirtualViewContainer;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    iput-object v0, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->scrollView:Lcom/facebook/react/views/scroll/VirtualViewContainer;

    .line 6
    .line 7
    invoke-direct {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->updateParentOffset()V

    .line 8
    .line 9
    .line 10
    iget-boolean v0, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->hadLayout:Z

    .line 11
    .line 12
    if-eqz v0, :cond_0

    .line 13
    .line 14
    invoke-direct {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->reportRectChangeToContainer()V

    .line 15
    .line 16
    .line 17
    :cond_0
    invoke-static {}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->access$getENABLE_DEBUG_LOGS$cp()Z

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    if-eqz v0, :cond_1

    .line 22
    .line 23
    invoke-virtual {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->getVirtualViewID()Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    new-instance v0, Ljava/lang/StringBuilder;

    .line 28
    .line 29
    const-string v1, "ReactVirtualView:["

    .line 30
    .line 31
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 35
    .line 36
    .line 37
    const-string p0, "]:doAttachedToWindow"

    .line 38
    .line 39
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    const-string v0, ""

    .line 47
    .line 48
    invoke-static {p0, v0}, Lgq0;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 49
    .line 50
    .line 51
    :cond_1
    return-void
.end method

.method public getContainerRelativeRect()Landroid/graphics/Rect;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->containerRelativeRect:Landroid/graphics/Rect;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getMode$ReactAndroid()Lcom/facebook/react/views/virtual/VirtualViewMode;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->mode:Lcom/facebook/react/views/virtual/VirtualViewMode;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getModeChangeEmitter$ReactAndroid()Lcom/facebook/react/views/virtual/VirtualViewModeChangeEmitter;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->modeChangeEmitter:Lcom/facebook/react/views/virtual/VirtualViewModeChangeEmitter;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getNativeId$ReactAndroid()Ljava/lang/String;
    .locals 1

    .line 1
    sget v0, Lcom/facebook/react/R$id;->view_tag_native_id:I

    .line 2
    .line 3
    invoke-virtual {p0, v0}, Landroid/view/View;->getTag(I)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    instance-of v0, p0, Ljava/lang/String;

    .line 8
    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    check-cast p0, Ljava/lang/String;

    .line 12
    .line 13
    return-object p0

    .line 14
    :cond_0
    const/4 p0, 0x0

    .line 15
    return-object p0
.end method

.method public final getRenderState$ReactAndroid()Lcom/facebook/react/views/virtual/VirtualViewRenderState;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->renderState:Lcom/facebook/react/views/virtual/VirtualViewRenderState;

    .line 2
    .line 3
    return-object p0
.end method

.method public getVirtualViewID()Ljava/lang/String;
    .locals 2

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->getNativeId$ReactAndroid()Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    const-string v0, "unknown"

    .line 8
    .line 9
    :cond_0
    invoke-virtual {p0}, Landroid/view/View;->getId()I

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    new-instance v1, Ljava/lang/StringBuilder;

    .line 14
    .line 15
    invoke-direct {v1, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    const-string v0, ":::"

    .line 19
    .line 20
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    return-object p0
.end method

.method public onAttachedToWindow()V
    .locals 0

    .line 1
    invoke-super {p0}, Lcom/facebook/react/views/view/ReactViewGroup;->onAttachedToWindow()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->doAttachedToWindow$ReactAndroid()V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public onDetachedFromWindow()V
    .locals 0

    .line 1
    invoke-super {p0}, Landroid/view/View;->onDetachedFromWindow()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->recycleView$ReactAndroid()V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public onLayout(ZIIII)V
    .locals 2

    .line 1
    invoke-super/range {p0 .. p5}, Lcom/facebook/react/views/view/ReactViewGroup;->onLayout(ZIIII)V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x1

    .line 5
    iput-boolean v0, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->hadLayout:Z

    .line 6
    .line 7
    if-eqz p1, :cond_1

    .line 8
    .line 9
    invoke-virtual {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->getContainerRelativeRect()Landroid/graphics/Rect;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    iget v0, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->offsetX:I

    .line 14
    .line 15
    add-int/2addr p2, v0

    .line 16
    iget v1, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->offsetY:I

    .line 17
    .line 18
    add-int/2addr p3, v1

    .line 19
    add-int/2addr p4, v0

    .line 20
    add-int/2addr p5, v1

    .line 21
    invoke-virtual {p1, p2, p3, p4, p5}, Landroid/graphics/Rect;->set(IIII)V

    .line 22
    .line 23
    .line 24
    invoke-static {}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->access$getENABLE_DEBUG_LOGS$cp()Z

    .line 25
    .line 26
    .line 27
    move-result p1

    .line 28
    if-eqz p1, :cond_0

    .line 29
    .line 30
    invoke-virtual {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->getVirtualViewID()Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object p1

    .line 34
    const-string p2, "ReactVirtualView:["

    .line 35
    .line 36
    const-string p3, "]:onLayout"

    .line 37
    .line 38
    invoke-static {p2, p1, p3}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object p1

    .line 42
    invoke-virtual {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->getContainerRelativeRect()Landroid/graphics/Rect;

    .line 43
    .line 44
    .line 45
    move-result-object p2

    .line 46
    new-instance p3, Ljava/lang/StringBuilder;

    .line 47
    .line 48
    const-string p4, "containerRelativeRect="

    .line 49
    .line 50
    invoke-direct {p3, p4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 51
    .line 52
    .line 53
    invoke-virtual {p3, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 54
    .line 55
    .line 56
    invoke-virtual {p3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 57
    .line 58
    .line 59
    move-result-object p2

    .line 60
    invoke-static {p1, p2}, Lgq0;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 61
    .line 62
    .line 63
    :cond_0
    invoke-direct {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->reportRectChangeToContainer()V

    .line 64
    .line 65
    .line 66
    :cond_1
    return-void
.end method

.method public onLayoutChange(Landroid/view/View;IIIIIIII)V
    .locals 0

    .line 1
    if-ne p6, p2, :cond_0

    .line 2
    .line 3
    if-ne p7, p3, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    invoke-direct {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->updateParentOffset()V

    .line 7
    .line 8
    .line 9
    invoke-static {}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->access$getENABLE_DEBUG_LOGS$cp()Z

    .line 10
    .line 11
    .line 12
    move-result p1

    .line 13
    if-eqz p1, :cond_1

    .line 14
    .line 15
    invoke-virtual {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->getVirtualViewID()Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    const-string p2, "ReactVirtualView:["

    .line 20
    .line 21
    const-string p3, "]:onLayoutChange"

    .line 22
    .line 23
    invoke-static {p2, p1, p3}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object p1

    .line 27
    invoke-virtual {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->getContainerRelativeRect()Landroid/graphics/Rect;

    .line 28
    .line 29
    .line 30
    move-result-object p2

    .line 31
    new-instance p3, Ljava/lang/StringBuilder;

    .line 32
    .line 33
    const-string p4, "containerRelativeRect="

    .line 34
    .line 35
    invoke-direct {p3, p4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 36
    .line 37
    .line 38
    invoke-virtual {p3, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 39
    .line 40
    .line 41
    invoke-virtual {p3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object p2

    .line 45
    invoke-static {p1, p2}, Lgq0;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 46
    .line 47
    .line 48
    :cond_1
    invoke-direct {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->reportRectChangeToContainer()V

    .line 49
    .line 50
    .line 51
    return-void
.end method

.method public onModeChange(Lcom/facebook/react/views/virtual/VirtualViewMode;Landroid/graphics/Rect;)V
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object v0, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->modeChangeEmitter:Lcom/facebook/react/views/virtual/VirtualViewModeChangeEmitter;

    .line 8
    .line 9
    if-eqz v0, :cond_8

    .line 10
    .line 11
    iget-object v0, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->scrollView:Lcom/facebook/react/views/scroll/VirtualViewContainer;

    .line 12
    .line 13
    if-eqz v0, :cond_8

    .line 14
    .line 15
    sget-object v0, Lcom/facebook/react/views/virtual/VirtualViewMode;->Visible:Lcom/facebook/react/views/virtual/VirtualViewMode;

    .line 16
    .line 17
    const/4 v1, 0x0

    .line 18
    if-ne p1, v0, :cond_0

    .line 19
    .line 20
    invoke-virtual {p0, v1}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->updateClippingRect(Ljava/util/Set;)V

    .line 21
    .line 22
    .line 23
    :cond_0
    iget-object v2, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->mode:Lcom/facebook/react/views/virtual/VirtualViewMode;

    .line 24
    .line 25
    const-string v3, "]:onModeChange"

    .line 26
    .line 27
    const-string v4, "ReactVirtualView:["

    .line 28
    .line 29
    if-ne p1, v2, :cond_1

    .line 30
    .line 31
    invoke-static {}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->access$getENABLE_DEBUG_LOGS$cp()Z

    .line 32
    .line 33
    .line 34
    move-result p2

    .line 35
    if-eqz p2, :cond_8

    .line 36
    .line 37
    invoke-virtual {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->getVirtualViewID()Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    invoke-static {v4, p0, v3}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object p0

    .line 45
    new-instance p2, Ljava/lang/StringBuilder;

    .line 46
    .line 47
    const-string v0, "no change "

    .line 48
    .line 49
    invoke-direct {p2, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 53
    .line 54
    .line 55
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 56
    .line 57
    .line 58
    move-result-object p1

    .line 59
    invoke-static {p0, p1}, Lgq0;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 60
    .line 61
    .line 62
    return-void

    .line 63
    :cond_1
    iput-object p1, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->mode:Lcom/facebook/react/views/virtual/VirtualViewMode;

    .line 64
    .line 65
    invoke-static {}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->access$getENABLE_DEBUG_LOGS$cp()Z

    .line 66
    .line 67
    .line 68
    move-result v5

    .line 69
    if-eqz v5, :cond_2

    .line 70
    .line 71
    invoke-virtual {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->getVirtualViewID()Ljava/lang/String;

    .line 72
    .line 73
    .line 74
    move-result-object v5

    .line 75
    invoke-static {v4, v5, v3}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 76
    .line 77
    .line 78
    move-result-object v3

    .line 79
    new-instance v4, Ljava/lang/StringBuilder;

    .line 80
    .line 81
    invoke-direct {v4}, Ljava/lang/StringBuilder;-><init>()V

    .line 82
    .line 83
    .line 84
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 85
    .line 86
    .line 87
    const-string v5, "->"

    .line 88
    .line 89
    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 90
    .line 91
    .line 92
    invoke-virtual {v4, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 93
    .line 94
    .line 95
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 96
    .line 97
    .line 98
    move-result-object v4

    .line 99
    invoke-static {v3, v4}, Lgq0;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 100
    .line 101
    .line 102
    :cond_2
    if-ne v2, v0, :cond_3

    .line 103
    .line 104
    invoke-virtual {p0, v1}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->updateClippingRect(Ljava/util/Set;)V

    .line 105
    .line 106
    .line 107
    :cond_3
    sget-object v1, Lcom/facebook/react/views/virtual/view/ReactVirtualView$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 108
    .line 109
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 110
    .line 111
    .line 112
    move-result p1

    .line 113
    aget p1, v1, p1

    .line 114
    .line 115
    const/4 v1, 0x1

    .line 116
    if-eq p1, v1, :cond_6

    .line 117
    .line 118
    const/4 v1, 0x2

    .line 119
    const/4 v3, 0x0

    .line 120
    if-eq p1, v1, :cond_5

    .line 121
    .line 122
    const/4 v0, 0x3

    .line 123
    if-ne p1, v0, :cond_4

    .line 124
    .line 125
    iget-object p1, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->modeChangeEmitter:Lcom/facebook/react/views/virtual/VirtualViewModeChangeEmitter;

    .line 126
    .line 127
    if-eqz p1, :cond_8

    .line 128
    .line 129
    sget-object v0, Lcom/facebook/react/views/virtual/VirtualViewMode;->Hidden:Lcom/facebook/react/views/virtual/VirtualViewMode;

    .line 130
    .line 131
    invoke-virtual {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->getContainerRelativeRect()Landroid/graphics/Rect;

    .line 132
    .line 133
    .line 134
    move-result-object p0

    .line 135
    invoke-interface {p1, v0, p0, p2, v3}, Lcom/facebook/react/views/virtual/VirtualViewModeChangeEmitter;->emitModeChange(Lcom/facebook/react/views/virtual/VirtualViewMode;Landroid/graphics/Rect;Landroid/graphics/Rect;Z)V

    .line 136
    .line 137
    .line 138
    return-void

    .line 139
    :cond_4
    invoke-static {}, Lw41;->a()V

    .line 140
    .line 141
    .line 142
    return-void

    .line 143
    :cond_5
    if-eq v2, v0, :cond_8

    .line 144
    .line 145
    iget-object p1, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->modeChangeEmitter:Lcom/facebook/react/views/virtual/VirtualViewModeChangeEmitter;

    .line 146
    .line 147
    if-eqz p1, :cond_8

    .line 148
    .line 149
    sget-object v0, Lcom/facebook/react/views/virtual/VirtualViewMode;->Prerender:Lcom/facebook/react/views/virtual/VirtualViewMode;

    .line 150
    .line 151
    invoke-virtual {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->getContainerRelativeRect()Landroid/graphics/Rect;

    .line 152
    .line 153
    .line 154
    move-result-object p0

    .line 155
    invoke-interface {p1, v0, p0, p2, v3}, Lcom/facebook/react/views/virtual/VirtualViewModeChangeEmitter;->emitModeChange(Lcom/facebook/react/views/virtual/VirtualViewMode;Landroid/graphics/Rect;Landroid/graphics/Rect;Z)V

    .line 156
    .line 157
    .line 158
    return-void

    .line 159
    :cond_6
    if-eqz v2, :cond_7

    .line 160
    .line 161
    sget-object p1, Lcom/facebook/react/views/virtual/VirtualViewMode;->Hidden:Lcom/facebook/react/views/virtual/VirtualViewMode;

    .line 162
    .line 163
    if-eq v2, p1, :cond_7

    .line 164
    .line 165
    iget-object p1, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->renderState:Lcom/facebook/react/views/virtual/VirtualViewRenderState;

    .line 166
    .line 167
    sget-object v2, Lcom/facebook/react/views/virtual/VirtualViewRenderState;->Rendered:Lcom/facebook/react/views/virtual/VirtualViewRenderState;

    .line 168
    .line 169
    if-eq p1, v2, :cond_8

    .line 170
    .line 171
    :cond_7
    iget-object p1, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->modeChangeEmitter:Lcom/facebook/react/views/virtual/VirtualViewModeChangeEmitter;

    .line 172
    .line 173
    if-eqz p1, :cond_8

    .line 174
    .line 175
    invoke-virtual {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->getContainerRelativeRect()Landroid/graphics/Rect;

    .line 176
    .line 177
    .line 178
    move-result-object p0

    .line 179
    invoke-interface {p1, v0, p0, p2, v1}, Lcom/facebook/react/views/virtual/VirtualViewModeChangeEmitter;->emitModeChange(Lcom/facebook/react/views/virtual/VirtualViewMode;Landroid/graphics/Rect;Landroid/graphics/Rect;Z)V

    .line 180
    .line 181
    .line 182
    :cond_8
    return-void
.end method

.method public onSizeChanged(IIII)V
    .locals 2

    .line 1
    invoke-super {p0, p1, p2, p3, p4}, Lcom/facebook/react/views/view/ReactViewGroup;->onSizeChanged(IIII)V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->getContainerRelativeRect()Landroid/graphics/Rect;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    invoke-virtual {p0}, Landroid/view/View;->getLeft()I

    .line 9
    .line 10
    .line 11
    move-result p2

    .line 12
    iget p3, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->offsetX:I

    .line 13
    .line 14
    add-int/2addr p2, p3

    .line 15
    invoke-virtual {p0}, Landroid/view/View;->getTop()I

    .line 16
    .line 17
    .line 18
    move-result p3

    .line 19
    iget p4, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->offsetY:I

    .line 20
    .line 21
    add-int/2addr p3, p4

    .line 22
    invoke-virtual {p0}, Landroid/view/View;->getRight()I

    .line 23
    .line 24
    .line 25
    move-result p4

    .line 26
    iget v0, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->offsetX:I

    .line 27
    .line 28
    add-int/2addr p4, v0

    .line 29
    invoke-virtual {p0}, Landroid/view/View;->getBottom()I

    .line 30
    .line 31
    .line 32
    move-result v0

    .line 33
    iget v1, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->offsetY:I

    .line 34
    .line 35
    add-int/2addr v0, v1

    .line 36
    invoke-virtual {p1, p2, p3, p4, v0}, Landroid/graphics/Rect;->set(IIII)V

    .line 37
    .line 38
    .line 39
    invoke-static {}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->access$getENABLE_DEBUG_LOGS$cp()Z

    .line 40
    .line 41
    .line 42
    move-result p1

    .line 43
    if-eqz p1, :cond_0

    .line 44
    .line 45
    invoke-virtual {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->getVirtualViewID()Ljava/lang/String;

    .line 46
    .line 47
    .line 48
    move-result-object p1

    .line 49
    const-string p2, "ReactVirtualView:["

    .line 50
    .line 51
    const-string p3, "]:onSizeChanged"

    .line 52
    .line 53
    invoke-static {p2, p1, p3}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 54
    .line 55
    .line 56
    move-result-object p1

    .line 57
    invoke-virtual {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->getContainerRelativeRect()Landroid/graphics/Rect;

    .line 58
    .line 59
    .line 60
    move-result-object p2

    .line 61
    new-instance p3, Ljava/lang/StringBuilder;

    .line 62
    .line 63
    const-string p4, "container="

    .line 64
    .line 65
    invoke-direct {p3, p4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 66
    .line 67
    .line 68
    invoke-virtual {p3, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 69
    .line 70
    .line 71
    invoke-virtual {p3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 72
    .line 73
    .line 74
    move-result-object p2

    .line 75
    invoke-static {p1, p2}, Lgq0;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 76
    .line 77
    .line 78
    :cond_0
    invoke-direct {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->reportRectChangeToContainer()V

    .line 79
    .line 80
    .line 81
    return-void
.end method

.method public recycleView$ReactAndroid()V
    .locals 1

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->cleanupLayoutListeners()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->scrollView:Lcom/facebook/react/views/scroll/VirtualViewContainer;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    invoke-interface {v0}, Lcom/facebook/react/views/scroll/VirtualViewContainer;->getVirtualViewContainerState()Lcom/facebook/react/views/scroll/VirtualViewContainerState;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    if-eqz v0, :cond_0

    .line 13
    .line 14
    invoke-virtual {v0, p0}, Lcom/facebook/react/views/scroll/VirtualViewContainerState;->remove(Lcom/facebook/react/views/scroll/VirtualView;)V

    .line 15
    .line 16
    .line 17
    :cond_0
    const/4 v0, 0x0

    .line 18
    iput-object v0, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->scrollView:Lcom/facebook/react/views/scroll/VirtualViewContainer;

    .line 19
    .line 20
    iput-object v0, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->mode:Lcom/facebook/react/views/virtual/VirtualViewMode;

    .line 21
    .line 22
    iput-object v0, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->modeChangeEmitter:Lcom/facebook/react/views/virtual/VirtualViewModeChangeEmitter;

    .line 23
    .line 24
    const/4 v0, 0x0

    .line 25
    iput-boolean v0, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->hadLayout:Z

    .line 26
    .line 27
    iput v0, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->offsetX:I

    .line 28
    .line 29
    iput v0, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->offsetY:I

    .line 30
    .line 31
    iget-object v0, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->lastContainerRelativeRect:Landroid/graphics/Rect;

    .line 32
    .line 33
    invoke-virtual {v0}, Landroid/graphics/Rect;->setEmpty()V

    .line 34
    .line 35
    .line 36
    iget-object v0, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->lastClippingRect:Landroid/graphics/Rect;

    .line 37
    .line 38
    invoke-virtual {v0}, Landroid/graphics/Rect;->setEmpty()V

    .line 39
    .line 40
    .line 41
    invoke-virtual {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->getContainerRelativeRect()Landroid/graphics/Rect;

    .line 42
    .line 43
    .line 44
    move-result-object p0

    .line 45
    invoke-virtual {p0}, Landroid/graphics/Rect;->setEmpty()V

    .line 46
    .line 47
    .line 48
    return-void
.end method

.method public final setMode$ReactAndroid(Lcom/facebook/react/views/virtual/VirtualViewMode;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->mode:Lcom/facebook/react/views/virtual/VirtualViewMode;

    .line 2
    .line 3
    return-void
.end method

.method public final setModeChangeEmitter$ReactAndroid(Lcom/facebook/react/views/virtual/VirtualViewModeChangeEmitter;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->modeChangeEmitter:Lcom/facebook/react/views/virtual/VirtualViewModeChangeEmitter;

    .line 2
    .line 3
    return-void
.end method

.method public final setRenderState$ReactAndroid(Lcom/facebook/react/views/virtual/VirtualViewRenderState;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->renderState:Lcom/facebook/react/views/virtual/VirtualViewRenderState;

    .line 5
    .line 6
    return-void
.end method

.method public updateClippingRect(Ljava/util/Set;)V
    .locals 3
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/Set<",
            "Ljava/lang/Integer;",
            ">;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/views/view/ReactViewGroup;->get_removeClippedSubviews$ReactAndroid()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_2

    .line 6
    .line 7
    iget-object v0, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->scrollView:Lcom/facebook/react/views/scroll/VirtualViewContainer;

    .line 8
    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    invoke-super {p0, p1}, Lcom/facebook/react/views/view/ReactViewGroup;->updateClippingRect(Ljava/util/Set;)V

    .line 12
    .line 13
    .line 14
    return-void

    .line 15
    :cond_0
    invoke-virtual {p0}, Lcom/facebook/react/views/view/ReactViewGroup;->getClippingRect$ReactAndroid()Landroid/graphics/Rect;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    const-string v1, "Required value was null."

    .line 20
    .line 21
    if-eqz v0, :cond_5

    .line 22
    .line 23
    iget-object v2, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->scrollView:Lcom/facebook/react/views/scroll/VirtualViewContainer;

    .line 24
    .line 25
    if-eqz v2, :cond_4

    .line 26
    .line 27
    check-cast v2, Lcom/facebook/react/uimanager/ReactClippingViewGroup;

    .line 28
    .line 29
    invoke-interface {v2}, Lcom/facebook/react/uimanager/ReactClippingViewGroup;->getRemoveClippedSubviews()Z

    .line 30
    .line 31
    .line 32
    move-result v1

    .line 33
    if-eqz v1, :cond_1

    .line 34
    .line 35
    invoke-interface {v2, v0}, Lcom/facebook/react/uimanager/ReactClippingViewGroup;->getClippingRect(Landroid/graphics/Rect;)V

    .line 36
    .line 37
    .line 38
    goto :goto_0

    .line 39
    :cond_1
    check-cast v2, Landroid/view/View;

    .line 40
    .line 41
    invoke-virtual {v2, v0}, Landroid/view/View;->getDrawingRect(Landroid/graphics/Rect;)V

    .line 42
    .line 43
    .line 44
    :goto_0
    invoke-virtual {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->getContainerRelativeRect()Landroid/graphics/Rect;

    .line 45
    .line 46
    .line 47
    move-result-object v1

    .line 48
    invoke-virtual {v0, v1}, Landroid/graphics/Rect;->intersect(Landroid/graphics/Rect;)Z

    .line 49
    .line 50
    .line 51
    invoke-virtual {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->getContainerRelativeRect()Landroid/graphics/Rect;

    .line 52
    .line 53
    .line 54
    move-result-object v1

    .line 55
    iget v1, v1, Landroid/graphics/Rect;->left:I

    .line 56
    .line 57
    neg-int v1, v1

    .line 58
    invoke-virtual {p0}, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->getContainerRelativeRect()Landroid/graphics/Rect;

    .line 59
    .line 60
    .line 61
    move-result-object v2

    .line 62
    iget v2, v2, Landroid/graphics/Rect;->top:I

    .line 63
    .line 64
    neg-int v2, v2

    .line 65
    invoke-virtual {v0, v1, v2}, Landroid/graphics/Rect;->offset(II)V

    .line 66
    .line 67
    .line 68
    iget-object v1, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->lastClippingRect:Landroid/graphics/Rect;

    .line 69
    .line 70
    invoke-static {v1, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 71
    .line 72
    .line 73
    move-result v1

    .line 74
    if-eqz v1, :cond_3

    .line 75
    .line 76
    :cond_2
    return-void

    .line 77
    :cond_3
    invoke-virtual {p0, v0, p1}, Lcom/facebook/react/views/view/ReactViewGroup;->updateClippingToRect$ReactAndroid(Landroid/graphics/Rect;Ljava/util/Set;)V

    .line 78
    .line 79
    .line 80
    iget-object p0, p0, Lcom/facebook/react/views/virtual/view/ReactVirtualView;->lastClippingRect:Landroid/graphics/Rect;

    .line 81
    .line 82
    invoke-virtual {p0, v0}, Landroid/graphics/Rect;->set(Landroid/graphics/Rect;)V

    .line 83
    .line 84
    .line 85
    return-void

    .line 86
    :cond_4
    invoke-static {v1}, Lyt2;->d(Ljava/lang/String;)V

    .line 87
    .line 88
    .line 89
    return-void

    .line 90
    :cond_5
    invoke-static {v1}, Lyt2;->d(Ljava/lang/String;)V

    .line 91
    .line 92
    .line 93
    return-void
.end method
