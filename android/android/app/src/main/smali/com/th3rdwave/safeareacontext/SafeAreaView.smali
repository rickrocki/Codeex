.class public final Lcom/th3rdwave/safeareacontext/SafeAreaView;
.super Lcom/facebook/react/views/view/ReactViewGroup;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/view/ViewTreeObserver$OnPreDrawListener;


# instance fields
.field private mCornerAdaptation:Lcom/th3rdwave/safeareacontext/CornerAdaptation;

.field private final mDispatchedInsets:Lcom/th3rdwave/safeareacontext/DispatchedWindowInsets;

.field private mEdges:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;

.field private mInsets:Lcom/th3rdwave/safeareacontext/EdgeInsets;

.field private mLastCorners:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Landroid/view/RoundedCorner;",
            ">;"
        }
    .end annotation
.end field

.field private mLastProviderFrame:Lcom/th3rdwave/safeareacontext/Rect;

.field private mLastSafeAreaInsets:Lcom/th3rdwave/safeareacontext/EdgeInsets;

.field private mMode:Lcom/th3rdwave/safeareacontext/SafeAreaViewMode;

.field private mProviderView:Landroid/view/View;

.field private mStateWrapper:Lcom/facebook/react/uimanager/StateWrapper;


# direct methods
.method public constructor <init>(Landroid/content/Context;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/views/view/ReactViewGroup;-><init>(Landroid/content/Context;)V

    .line 2
    .line 3
    .line 4
    sget-object p1, Lcom/th3rdwave/safeareacontext/SafeAreaViewMode;->PADDING:Lcom/th3rdwave/safeareacontext/SafeAreaViewMode;

    .line 5
    .line 6
    iput-object p1, p0, Lcom/th3rdwave/safeareacontext/SafeAreaView;->mMode:Lcom/th3rdwave/safeareacontext/SafeAreaViewMode;

    .line 7
    .line 8
    sget-object p1, Lcom/th3rdwave/safeareacontext/CornerAdaptation;->NONE:Lcom/th3rdwave/safeareacontext/CornerAdaptation;

    .line 9
    .line 10
    iput-object p1, p0, Lcom/th3rdwave/safeareacontext/SafeAreaView;->mCornerAdaptation:Lcom/th3rdwave/safeareacontext/CornerAdaptation;

    .line 11
    .line 12
    new-instance p1, Lcom/th3rdwave/safeareacontext/DispatchedWindowInsets;

    .line 13
    .line 14
    invoke-direct {p1}, Lcom/th3rdwave/safeareacontext/DispatchedWindowInsets;-><init>()V

    .line 15
    .line 16
    .line 17
    iput-object p1, p0, Lcom/th3rdwave/safeareacontext/SafeAreaView;->mDispatchedInsets:Lcom/th3rdwave/safeareacontext/DispatchedWindowInsets;

    .line 18
    .line 19
    return-void
.end method

.method private final findProvider()Landroid/view/View;
    .locals 2

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    :goto_0
    if-eqz v0, :cond_1

    .line 6
    .line 7
    instance-of v1, v0, Lcom/th3rdwave/safeareacontext/SafeAreaProvider;

    .line 8
    .line 9
    if-eqz v1, :cond_0

    .line 10
    .line 11
    check-cast v0, Landroid/view/View;

    .line 12
    .line 13
    return-object v0

    .line 14
    :cond_0
    invoke-interface {v0}, Landroid/view/ViewParent;->getParent()Landroid/view/ViewParent;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    goto :goto_0

    .line 19
    :cond_1
    return-object p0
.end method

.method private final maybeUpdateInsets()Z
    .locals 6

    .line 1
    iget-object v0, p0, Lcom/th3rdwave/safeareacontext/SafeAreaView;->mProviderView:Landroid/view/View;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-nez v0, :cond_0

    .line 5
    .line 6
    return v1

    .line 7
    :cond_0
    instance-of v2, v0, Lcom/th3rdwave/safeareacontext/SafeAreaProvider;

    .line 8
    .line 9
    if-eqz v2, :cond_1

    .line 10
    .line 11
    move-object v2, v0

    .line 12
    check-cast v2, Lcom/th3rdwave/safeareacontext/SafeAreaProvider;

    .line 13
    .line 14
    invoke-virtual {v2}, Lcom/th3rdwave/safeareacontext/SafeAreaProvider;->getDispatchedWindowInsets$com_dsh_mobile_react_native_safe_area_context_release()Landroid/view/WindowInsets;

    .line 15
    .line 16
    .line 17
    move-result-object v2

    .line 18
    goto :goto_0

    .line 19
    :cond_1
    iget-object v2, p0, Lcom/th3rdwave/safeareacontext/SafeAreaView;->mDispatchedInsets:Lcom/th3rdwave/safeareacontext/DispatchedWindowInsets;

    .line 20
    .line 21
    invoke-virtual {v2, p0}, Lcom/th3rdwave/safeareacontext/DispatchedWindowInsets;->get(Landroid/view/View;)Landroid/view/WindowInsets;

    .line 22
    .line 23
    .line 24
    move-result-object v2

    .line 25
    :goto_0
    invoke-static {v0, v2}, Lcom/th3rdwave/safeareacontext/SafeAreaUtilsKt;->getSafeAreaInsets(Landroid/view/View;Landroid/view/WindowInsets;)Lcom/th3rdwave/safeareacontext/EdgeInsets;

    .line 26
    .line 27
    .line 28
    move-result-object v2

    .line 29
    if-nez v2, :cond_2

    .line 30
    .line 31
    return v1

    .line 32
    :cond_2
    iget-object v3, p0, Lcom/th3rdwave/safeareacontext/SafeAreaView;->mCornerAdaptation:Lcom/th3rdwave/safeareacontext/CornerAdaptation;

    .line 33
    .line 34
    sget-object v4, Lcom/th3rdwave/safeareacontext/CornerAdaptation;->NONE:Lcom/th3rdwave/safeareacontext/CornerAdaptation;

    .line 35
    .line 36
    if-eq v3, v4, :cond_5

    .line 37
    .line 38
    invoke-virtual {v0}, Landroid/view/View;->getRootView()Landroid/view/View;

    .line 39
    .line 40
    .line 41
    move-result-object v3

    .line 42
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 43
    .line 44
    .line 45
    check-cast v3, Landroid/view/ViewGroup;

    .line 46
    .line 47
    invoke-static {v3, v0}, Lcom/th3rdwave/safeareacontext/SafeAreaUtilsKt;->getFrame(Landroid/view/ViewGroup;Landroid/view/View;)Lcom/th3rdwave/safeareacontext/Rect;

    .line 48
    .line 49
    .line 50
    move-result-object v3

    .line 51
    if-nez v3, :cond_3

    .line 52
    .line 53
    return v1

    .line 54
    :cond_3
    invoke-static {v0}, Lcom/th3rdwave/safeareacontext/SafeAreaCornerAdaptationKt;->getRoundedCorners(Landroid/view/View;)Ljava/util/List;

    .line 55
    .line 56
    .line 57
    move-result-object v4

    .line 58
    iget-object v5, p0, Lcom/th3rdwave/safeareacontext/SafeAreaView;->mLastSafeAreaInsets:Lcom/th3rdwave/safeareacontext/EdgeInsets;

    .line 59
    .line 60
    invoke-static {v5, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 61
    .line 62
    .line 63
    move-result v5

    .line 64
    if-eqz v5, :cond_4

    .line 65
    .line 66
    iget-object v5, p0, Lcom/th3rdwave/safeareacontext/SafeAreaView;->mLastProviderFrame:Lcom/th3rdwave/safeareacontext/Rect;

    .line 67
    .line 68
    invoke-static {v5, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 69
    .line 70
    .line 71
    move-result v5

    .line 72
    if-eqz v5, :cond_4

    .line 73
    .line 74
    iget-object v5, p0, Lcom/th3rdwave/safeareacontext/SafeAreaView;->mLastCorners:Ljava/util/List;

    .line 75
    .line 76
    invoke-static {v5, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 77
    .line 78
    .line 79
    move-result v5

    .line 80
    if-eqz v5, :cond_4

    .line 81
    .line 82
    return v1

    .line 83
    :cond_4
    iput-object v2, p0, Lcom/th3rdwave/safeareacontext/SafeAreaView;->mLastSafeAreaInsets:Lcom/th3rdwave/safeareacontext/EdgeInsets;

    .line 84
    .line 85
    iput-object v3, p0, Lcom/th3rdwave/safeareacontext/SafeAreaView;->mLastProviderFrame:Lcom/th3rdwave/safeareacontext/Rect;

    .line 86
    .line 87
    iput-object v4, p0, Lcom/th3rdwave/safeareacontext/SafeAreaView;->mLastCorners:Ljava/util/List;

    .line 88
    .line 89
    iget-object v3, p0, Lcom/th3rdwave/safeareacontext/SafeAreaView;->mCornerAdaptation:Lcom/th3rdwave/safeareacontext/CornerAdaptation;

    .line 90
    .line 91
    invoke-static {v0, v2, v4, v3}, Lcom/th3rdwave/safeareacontext/SafeAreaCornerAdaptationKt;->getCornerAdaptedInsets(Landroid/view/View;Lcom/th3rdwave/safeareacontext/EdgeInsets;Ljava/util/List;Lcom/th3rdwave/safeareacontext/CornerAdaptation;)Lcom/th3rdwave/safeareacontext/EdgeInsets;

    .line 92
    .line 93
    .line 94
    move-result-object v2

    .line 95
    :cond_5
    iget-object v0, p0, Lcom/th3rdwave/safeareacontext/SafeAreaView;->mInsets:Lcom/th3rdwave/safeareacontext/EdgeInsets;

    .line 96
    .line 97
    invoke-static {v0, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 98
    .line 99
    .line 100
    move-result v0

    .line 101
    if-nez v0, :cond_6

    .line 102
    .line 103
    iput-object v2, p0, Lcom/th3rdwave/safeareacontext/SafeAreaView;->mInsets:Lcom/th3rdwave/safeareacontext/EdgeInsets;

    .line 104
    .line 105
    invoke-direct {p0}, Lcom/th3rdwave/safeareacontext/SafeAreaView;->updateInsets()V

    .line 106
    .line 107
    .line 108
    const/4 p0, 0x1

    .line 109
    return p0

    .line 110
    :cond_6
    return v1
.end method

.method private final updateInsets()V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/th3rdwave/safeareacontext/SafeAreaView;->mInsets:Lcom/th3rdwave/safeareacontext/EdgeInsets;

    .line 2
    .line 3
    if-eqz v0, :cond_2

    .line 4
    .line 5
    iget-object v1, p0, Lcom/th3rdwave/safeareacontext/SafeAreaView;->mEdges:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;

    .line 6
    .line 7
    if-nez v1, :cond_0

    .line 8
    .line 9
    new-instance v1, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;

    .line 10
    .line 11
    sget-object v2, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;->ADDITIVE:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 12
    .line 13
    invoke-direct {v1, v2, v2, v2, v2}, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;-><init>(Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;)V

    .line 14
    .line 15
    .line 16
    :cond_0
    invoke-virtual {p0}, Lcom/th3rdwave/safeareacontext/SafeAreaView;->getStateWrapper()Lcom/facebook/react/uimanager/StateWrapper;

    .line 17
    .line 18
    .line 19
    move-result-object v2

    .line 20
    if-eqz v2, :cond_1

    .line 21
    .line 22
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    const-string v1, "insets"

    .line 27
    .line 28
    invoke-static {v0}, Lcom/th3rdwave/safeareacontext/SerializationUtilsKt;->edgeInsetsToJsMap(Lcom/th3rdwave/safeareacontext/EdgeInsets;)Lcom/facebook/react/bridge/WritableMap;

    .line 29
    .line 30
    .line 31
    move-result-object v0

    .line 32
    invoke-interface {p0, v1, v0}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 33
    .line 34
    .line 35
    invoke-interface {v2, p0}, Lcom/facebook/react/uimanager/StateWrapper;->updateState(Lcom/facebook/react/bridge/WritableMap;)V

    .line 36
    .line 37
    .line 38
    return-void

    .line 39
    :cond_1
    new-instance v2, Lcom/th3rdwave/safeareacontext/SafeAreaViewLocalData;

    .line 40
    .line 41
    iget-object v3, p0, Lcom/th3rdwave/safeareacontext/SafeAreaView;->mMode:Lcom/th3rdwave/safeareacontext/SafeAreaViewMode;

    .line 42
    .line 43
    invoke-direct {v2, v0, v3, v1}, Lcom/th3rdwave/safeareacontext/SafeAreaViewLocalData;-><init>(Lcom/th3rdwave/safeareacontext/EdgeInsets;Lcom/th3rdwave/safeareacontext/SafeAreaViewMode;Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;)V

    .line 44
    .line 45
    .line 46
    invoke-static {p0}, Lcom/th3rdwave/safeareacontext/UIManagerHelperCompatKt;->getReactContext(Landroid/view/View;)Lcom/facebook/react/bridge/ReactContext;

    .line 47
    .line 48
    .line 49
    move-result-object v0

    .line 50
    const-class v1, Lcom/facebook/react/uimanager/UIManagerModule;

    .line 51
    .line 52
    invoke-virtual {v0, v1}, Lcom/facebook/react/bridge/ReactContext;->getNativeModule(Ljava/lang/Class;)Lcom/facebook/react/bridge/NativeModule;

    .line 53
    .line 54
    .line 55
    move-result-object v0

    .line 56
    check-cast v0, Lcom/facebook/react/uimanager/UIManagerModule;

    .line 57
    .line 58
    if-eqz v0, :cond_2

    .line 59
    .line 60
    invoke-virtual {p0}, Landroid/view/View;->getId()I

    .line 61
    .line 62
    .line 63
    move-result p0

    .line 64
    invoke-virtual {v0, p0, v2}, Lcom/facebook/react/uimanager/UIManagerModule;->setViewLocalData(ILjava/lang/Object;)V

    .line 65
    .line 66
    .line 67
    :cond_2
    return-void
.end method


# virtual methods
.method public dispatchApplyWindowInsets(Landroid/view/WindowInsets;)Landroid/view/WindowInsets;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/th3rdwave/safeareacontext/SafeAreaView;->mDispatchedInsets:Lcom/th3rdwave/safeareacontext/DispatchedWindowInsets;

    .line 5
    .line 6
    invoke-virtual {v0, p0, p1}, Lcom/th3rdwave/safeareacontext/DispatchedWindowInsets;->update(Landroid/view/View;Landroid/view/WindowInsets;)V

    .line 7
    .line 8
    .line 9
    invoke-super {p0, p1}, Landroid/view/View;->dispatchApplyWindowInsets(Landroid/view/WindowInsets;)Landroid/view/WindowInsets;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    return-object p0
.end method

.method public final getStateWrapper()Lcom/facebook/react/uimanager/StateWrapper;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/th3rdwave/safeareacontext/SafeAreaView;->mStateWrapper:Lcom/facebook/react/uimanager/StateWrapper;

    .line 2
    .line 3
    return-object p0
.end method

.method public onAttachedToWindow()V
    .locals 1

    .line 1
    invoke-super {p0}, Lcom/facebook/react/views/view/ReactViewGroup;->onAttachedToWindow()V

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/th3rdwave/safeareacontext/SafeAreaView;->findProvider()Landroid/view/View;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    iput-object v0, p0, Lcom/th3rdwave/safeareacontext/SafeAreaView;->mProviderView:Landroid/view/View;

    .line 9
    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    invoke-virtual {v0}, Landroid/view/View;->getViewTreeObserver()Landroid/view/ViewTreeObserver;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    if-eqz v0, :cond_0

    .line 17
    .line 18
    invoke-virtual {v0, p0}, Landroid/view/ViewTreeObserver;->addOnPreDrawListener(Landroid/view/ViewTreeObserver$OnPreDrawListener;)V

    .line 19
    .line 20
    .line 21
    :cond_0
    iget-object v0, p0, Lcom/th3rdwave/safeareacontext/SafeAreaView;->mProviderView:Landroid/view/View;

    .line 22
    .line 23
    if-ne v0, p0, :cond_1

    .line 24
    .line 25
    invoke-virtual {p0}, Landroid/view/View;->requestApplyInsets()V

    .line 26
    .line 27
    .line 28
    :cond_1
    invoke-direct {p0}, Lcom/th3rdwave/safeareacontext/SafeAreaView;->maybeUpdateInsets()Z

    .line 29
    .line 30
    .line 31
    return-void
.end method

.method public onDetachedFromWindow()V
    .locals 1

    .line 1
    invoke-super {p0}, Landroid/view/View;->onDetachedFromWindow()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/th3rdwave/safeareacontext/SafeAreaView;->mProviderView:Landroid/view/View;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    invoke-virtual {v0}, Landroid/view/View;->getViewTreeObserver()Landroid/view/ViewTreeObserver;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    if-eqz v0, :cond_0

    .line 13
    .line 14
    invoke-virtual {v0, p0}, Landroid/view/ViewTreeObserver;->removeOnPreDrawListener(Landroid/view/ViewTreeObserver$OnPreDrawListener;)V

    .line 15
    .line 16
    .line 17
    :cond_0
    const/4 v0, 0x0

    .line 18
    iput-object v0, p0, Lcom/th3rdwave/safeareacontext/SafeAreaView;->mProviderView:Landroid/view/View;

    .line 19
    .line 20
    iput-object v0, p0, Lcom/th3rdwave/safeareacontext/SafeAreaView;->mLastSafeAreaInsets:Lcom/th3rdwave/safeareacontext/EdgeInsets;

    .line 21
    .line 22
    iget-object p0, p0, Lcom/th3rdwave/safeareacontext/SafeAreaView;->mDispatchedInsets:Lcom/th3rdwave/safeareacontext/DispatchedWindowInsets;

    .line 23
    .line 24
    invoke-virtual {p0}, Lcom/th3rdwave/safeareacontext/DispatchedWindowInsets;->clear()V

    .line 25
    .line 26
    .line 27
    return-void
.end method

.method public onPreDraw()Z
    .locals 1

    .line 1
    invoke-direct {p0}, Lcom/th3rdwave/safeareacontext/SafeAreaView;->maybeUpdateInsets()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    invoke-virtual {p0}, Lcom/facebook/react/views/view/ReactViewGroup;->requestLayout()V

    .line 8
    .line 9
    .line 10
    :cond_0
    xor-int/lit8 v0, v0, 0x1

    .line 11
    .line 12
    return v0
.end method

.method public final setCornerAdaptation(Lcom/th3rdwave/safeareacontext/CornerAdaptation;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/th3rdwave/safeareacontext/SafeAreaView;->mCornerAdaptation:Lcom/th3rdwave/safeareacontext/CornerAdaptation;

    .line 5
    .line 6
    const/4 p1, 0x0

    .line 7
    iput-object p1, p0, Lcom/th3rdwave/safeareacontext/SafeAreaView;->mLastSafeAreaInsets:Lcom/th3rdwave/safeareacontext/EdgeInsets;

    .line 8
    .line 9
    invoke-direct {p0}, Lcom/th3rdwave/safeareacontext/SafeAreaView;->maybeUpdateInsets()Z

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public final setEdges(Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/th3rdwave/safeareacontext/SafeAreaView;->mEdges:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;

    .line 5
    .line 6
    invoke-direct {p0}, Lcom/th3rdwave/safeareacontext/SafeAreaView;->updateInsets()V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final setMode(Lcom/th3rdwave/safeareacontext/SafeAreaViewMode;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/th3rdwave/safeareacontext/SafeAreaView;->mMode:Lcom/th3rdwave/safeareacontext/SafeAreaViewMode;

    .line 5
    .line 6
    invoke-direct {p0}, Lcom/th3rdwave/safeareacontext/SafeAreaView;->updateInsets()V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final setStateWrapper(Lcom/facebook/react/uimanager/StateWrapper;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/th3rdwave/safeareacontext/SafeAreaView;->mStateWrapper:Lcom/facebook/react/uimanager/StateWrapper;

    .line 2
    .line 3
    return-void
.end method
