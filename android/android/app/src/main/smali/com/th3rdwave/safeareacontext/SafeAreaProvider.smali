.class public final Lcom/th3rdwave/safeareacontext/SafeAreaProvider;
.super Lcom/facebook/react/views/view/ReactViewGroup;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/view/ViewTreeObserver$OnPreDrawListener;


# instance fields
.field private final mDispatchedInsets:Lcom/th3rdwave/safeareacontext/DispatchedWindowInsets;

.field private mInsetsChangeHandler:Liz0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Liz0;"
        }
    .end annotation
.end field

.field private mLastCorners:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Landroid/view/RoundedCorner;",
            ">;"
        }
    .end annotation
.end field

.field private mLastFrame:Lcom/th3rdwave/safeareacontext/Rect;

.field private mLastInsets:Lcom/th3rdwave/safeareacontext/EdgeInsets;


# direct methods
.method public constructor <init>(Landroid/content/Context;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/views/view/ReactViewGroup;-><init>(Landroid/content/Context;)V

    .line 2
    .line 3
    .line 4
    new-instance p1, Lcom/th3rdwave/safeareacontext/DispatchedWindowInsets;

    .line 5
    .line 6
    invoke-direct {p1}, Lcom/th3rdwave/safeareacontext/DispatchedWindowInsets;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object p1, p0, Lcom/th3rdwave/safeareacontext/SafeAreaProvider;->mDispatchedInsets:Lcom/th3rdwave/safeareacontext/DispatchedWindowInsets;

    .line 10
    .line 11
    return-void
.end method

.method private final maybeUpdateInsets()V
    .locals 7

    .line 1
    iget-object v0, p0, Lcom/th3rdwave/safeareacontext/SafeAreaProvider;->mInsetsChangeHandler:Liz0;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Lcom/th3rdwave/safeareacontext/SafeAreaProvider;->getDispatchedWindowInsets$com_dsh_mobile_react_native_safe_area_context_release()Landroid/view/WindowInsets;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    invoke-static {p0, v1}, Lcom/th3rdwave/safeareacontext/SafeAreaUtilsKt;->getSafeAreaInsets(Landroid/view/View;Landroid/view/WindowInsets;)Lcom/th3rdwave/safeareacontext/EdgeInsets;

    .line 10
    .line 11
    .line 12
    move-result-object v2

    .line 13
    if-eqz v2, :cond_0

    .line 14
    .line 15
    invoke-virtual {p0}, Landroid/view/View;->getRootView()Landroid/view/View;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    check-cast v1, Landroid/view/ViewGroup;

    .line 23
    .line 24
    invoke-static {v1, p0}, Lcom/th3rdwave/safeareacontext/SafeAreaUtilsKt;->getFrame(Landroid/view/ViewGroup;Landroid/view/View;)Lcom/th3rdwave/safeareacontext/Rect;

    .line 25
    .line 26
    .line 27
    move-result-object v5

    .line 28
    if-eqz v5, :cond_0

    .line 29
    .line 30
    invoke-static {p0}, Lcom/th3rdwave/safeareacontext/SafeAreaCornerAdaptationKt;->getRoundedCorners(Landroid/view/View;)Ljava/util/List;

    .line 31
    .line 32
    .line 33
    move-result-object v6

    .line 34
    iget-object v1, p0, Lcom/th3rdwave/safeareacontext/SafeAreaProvider;->mLastInsets:Lcom/th3rdwave/safeareacontext/EdgeInsets;

    .line 35
    .line 36
    invoke-static {v1, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 37
    .line 38
    .line 39
    move-result v1

    .line 40
    if-eqz v1, :cond_1

    .line 41
    .line 42
    iget-object v1, p0, Lcom/th3rdwave/safeareacontext/SafeAreaProvider;->mLastFrame:Lcom/th3rdwave/safeareacontext/Rect;

    .line 43
    .line 44
    invoke-static {v1, v5}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 45
    .line 46
    .line 47
    move-result v1

    .line 48
    if-eqz v1, :cond_1

    .line 49
    .line 50
    iget-object v1, p0, Lcom/th3rdwave/safeareacontext/SafeAreaProvider;->mLastCorners:Ljava/util/List;

    .line 51
    .line 52
    invoke-static {v1, v6}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 53
    .line 54
    .line 55
    move-result v1

    .line 56
    if-eqz v1, :cond_1

    .line 57
    .line 58
    :cond_0
    return-void

    .line 59
    :cond_1
    sget-object v1, Lcom/th3rdwave/safeareacontext/CornerAdaptation;->VERTICAL:Lcom/th3rdwave/safeareacontext/CornerAdaptation;

    .line 60
    .line 61
    invoke-static {p0, v2, v6, v1}, Lcom/th3rdwave/safeareacontext/SafeAreaCornerAdaptationKt;->getCornerAdaptedInsets(Landroid/view/View;Lcom/th3rdwave/safeareacontext/EdgeInsets;Ljava/util/List;Lcom/th3rdwave/safeareacontext/CornerAdaptation;)Lcom/th3rdwave/safeareacontext/EdgeInsets;

    .line 62
    .line 63
    .line 64
    move-result-object v3

    .line 65
    sget-object v1, Lcom/th3rdwave/safeareacontext/CornerAdaptation;->HORIZONTAL:Lcom/th3rdwave/safeareacontext/CornerAdaptation;

    .line 66
    .line 67
    invoke-static {p0, v2, v6, v1}, Lcom/th3rdwave/safeareacontext/SafeAreaCornerAdaptationKt;->getCornerAdaptedInsets(Landroid/view/View;Lcom/th3rdwave/safeareacontext/EdgeInsets;Ljava/util/List;Lcom/th3rdwave/safeareacontext/CornerAdaptation;)Lcom/th3rdwave/safeareacontext/EdgeInsets;

    .line 68
    .line 69
    .line 70
    move-result-object v4

    .line 71
    move-object v1, p0

    .line 72
    invoke-interface/range {v0 .. v5}, Liz0;->invoke(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 73
    .line 74
    .line 75
    iput-object v2, v1, Lcom/th3rdwave/safeareacontext/SafeAreaProvider;->mLastInsets:Lcom/th3rdwave/safeareacontext/EdgeInsets;

    .line 76
    .line 77
    iput-object v5, v1, Lcom/th3rdwave/safeareacontext/SafeAreaProvider;->mLastFrame:Lcom/th3rdwave/safeareacontext/Rect;

    .line 78
    .line 79
    iput-object v6, v1, Lcom/th3rdwave/safeareacontext/SafeAreaProvider;->mLastCorners:Ljava/util/List;

    .line 80
    .line 81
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
    iget-object v0, p0, Lcom/th3rdwave/safeareacontext/SafeAreaProvider;->mDispatchedInsets:Lcom/th3rdwave/safeareacontext/DispatchedWindowInsets;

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

.method public final getDispatchedWindowInsets$com_dsh_mobile_react_native_safe_area_context_release()Landroid/view/WindowInsets;
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/th3rdwave/safeareacontext/SafeAreaProvider;->mDispatchedInsets:Lcom/th3rdwave/safeareacontext/DispatchedWindowInsets;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/th3rdwave/safeareacontext/DispatchedWindowInsets;->get(Landroid/view/View;)Landroid/view/WindowInsets;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public onAttachedToWindow()V
    .locals 1

    .line 1
    invoke-super {p0}, Lcom/facebook/react/views/view/ReactViewGroup;->onAttachedToWindow()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Landroid/view/View;->getViewTreeObserver()Landroid/view/ViewTreeObserver;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    invoke-virtual {v0, p0}, Landroid/view/ViewTreeObserver;->addOnPreDrawListener(Landroid/view/ViewTreeObserver$OnPreDrawListener;)V

    .line 9
    .line 10
    .line 11
    invoke-virtual {p0}, Landroid/view/View;->requestApplyInsets()V

    .line 12
    .line 13
    .line 14
    invoke-direct {p0}, Lcom/th3rdwave/safeareacontext/SafeAreaProvider;->maybeUpdateInsets()V

    .line 15
    .line 16
    .line 17
    return-void
.end method

.method public onDetachedFromWindow()V
    .locals 1

    .line 1
    invoke-super {p0}, Landroid/view/View;->onDetachedFromWindow()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Landroid/view/View;->getViewTreeObserver()Landroid/view/ViewTreeObserver;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    invoke-virtual {v0, p0}, Landroid/view/ViewTreeObserver;->removeOnPreDrawListener(Landroid/view/ViewTreeObserver$OnPreDrawListener;)V

    .line 9
    .line 10
    .line 11
    iget-object p0, p0, Lcom/th3rdwave/safeareacontext/SafeAreaProvider;->mDispatchedInsets:Lcom/th3rdwave/safeareacontext/DispatchedWindowInsets;

    .line 12
    .line 13
    invoke-virtual {p0}, Lcom/th3rdwave/safeareacontext/DispatchedWindowInsets;->clear()V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public onPreDraw()Z
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/th3rdwave/safeareacontext/SafeAreaProvider;->maybeUpdateInsets()V

    .line 2
    .line 3
    .line 4
    const/4 p0, 0x1

    .line 5
    return p0
.end method

.method public final setOnInsetsChangeHandler(Liz0;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Liz0;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/th3rdwave/safeareacontext/SafeAreaProvider;->mInsetsChangeHandler:Liz0;

    .line 2
    .line 3
    invoke-direct {p0}, Lcom/th3rdwave/safeareacontext/SafeAreaProvider;->maybeUpdateInsets()V

    .line 4
    .line 5
    .line 6
    return-void
.end method
