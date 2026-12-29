.class final Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$EditTextHook;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$NativeViewGestureHandlerHook;


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "EditTextHook"
.end annotation


# instance fields
.field private final editText:Lcom/facebook/react/views/textinput/ReactEditText;

.field private final handler:Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler;

.field private startX:F

.field private startY:F

.field private touchSlopSquared:I


# direct methods
.method public constructor <init>(Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler;Lcom/facebook/react/views/textinput/ReactEditText;)V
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
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$EditTextHook;->handler:Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$EditTextHook;->editText:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 13
    .line 14
    invoke-virtual {p2}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 15
    .line 16
    .line 17
    move-result-object p1

    .line 18
    invoke-static {p1}, Landroid/view/ViewConfiguration;->get(Landroid/content/Context;)Landroid/view/ViewConfiguration;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    invoke-virtual {p1}, Landroid/view/ViewConfiguration;->getScaledTouchSlop()I

    .line 23
    .line 24
    .line 25
    move-result p2

    .line 26
    invoke-virtual {p1}, Landroid/view/ViewConfiguration;->getScaledTouchSlop()I

    .line 27
    .line 28
    .line 29
    move-result p1

    .line 30
    mul-int/2addr p1, p2

    .line 31
    iput p1, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$EditTextHook;->touchSlopSquared:I

    .line 32
    .line 33
    return-void
.end method


# virtual methods
.method public afterGestureEnd(Landroid/view/MotionEvent;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getX()F

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    iget v1, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$EditTextHook;->startX:F

    .line 9
    .line 10
    sub-float/2addr v0, v1

    .line 11
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getX()F

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    iget v2, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$EditTextHook;->startX:F

    .line 16
    .line 17
    sub-float/2addr v1, v2

    .line 18
    mul-float/2addr v1, v0

    .line 19
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getY()F

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    iget v2, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$EditTextHook;->startY:F

    .line 24
    .line 25
    sub-float/2addr v0, v2

    .line 26
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getY()F

    .line 27
    .line 28
    .line 29
    move-result p1

    .line 30
    iget v2, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$EditTextHook;->startY:F

    .line 31
    .line 32
    sub-float/2addr p1, v2

    .line 33
    mul-float/2addr p1, v0

    .line 34
    add-float/2addr p1, v1

    .line 35
    iget v0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$EditTextHook;->touchSlopSquared:I

    .line 36
    .line 37
    int-to-float v0, v0

    .line 38
    cmpg-float p1, p1, v0

    .line 39
    .line 40
    if-gez p1, :cond_0

    .line 41
    .line 42
    iget-object p0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$EditTextHook;->editText:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 43
    .line 44
    invoke-virtual {p0}, Lcom/facebook/react/views/textinput/ReactEditText;->requestFocusFromJS()V

    .line 45
    .line 46
    .line 47
    :cond_0
    return-void
.end method

.method public bridge canActivate(Landroid/view/View;)Z
    .locals 0

    .line 1
    invoke-super {p0, p1}, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$NativeViewGestureHandlerHook;->canActivate(Landroid/view/View;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public bridge canBegin(Landroid/view/MotionEvent;)Z
    .locals 0

    .line 1
    invoke-super {p0, p1}, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$NativeViewGestureHandlerHook;->canBegin(Landroid/view/MotionEvent;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public handleEventBeforeActivation(Landroid/view/MotionEvent;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$EditTextHook;->handler:Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler;

    .line 5
    .line 6
    invoke-virtual {v0}, Lcom/swmansion/gesturehandler/core/GestureHandler;->activate()V

    .line 7
    .line 8
    .line 9
    iget-object v0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$EditTextHook;->editText:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 10
    .line 11
    invoke-virtual {v0, p1}, Lcom/facebook/react/views/textinput/ReactEditText;->onTouchEvent(Landroid/view/MotionEvent;)Z

    .line 12
    .line 13
    .line 14
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getX()F

    .line 15
    .line 16
    .line 17
    move-result v0

    .line 18
    iput v0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$EditTextHook;->startX:F

    .line 19
    .line 20
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getY()F

    .line 21
    .line 22
    .line 23
    move-result p1

    .line 24
    iput p1, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$EditTextHook;->startY:F

    .line 25
    .line 26
    return-void
.end method

.method public bridge onHandlerStateChange(Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler;II)V
    .locals 0

    .line 1
    invoke-super {p0, p1, p2, p3}, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$NativeViewGestureHandlerHook;->onHandlerStateChange(Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler;II)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public bridge onHandlerUpdate(Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler;)V
    .locals 0

    .line 1
    invoke-super {p0, p1}, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$NativeViewGestureHandlerHook;->onHandlerUpdate(Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public bridge sendTouchEvent(Landroid/view/View;Landroid/view/MotionEvent;)Ljava/lang/Boolean;
    .locals 0

    .line 1
    invoke-super {p0, p1, p2}, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$NativeViewGestureHandlerHook;->sendTouchEvent(Landroid/view/View;Landroid/view/MotionEvent;)Ljava/lang/Boolean;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public bridge shouldBeginWithRecordedHandlers(Ljava/util/List;Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler;)Z
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "+",
            "Lcom/swmansion/gesturehandler/core/GestureHandler;",
            ">;",
            "Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler;",
            ")Z"
        }
    .end annotation

    .line 1
    invoke-super {p0, p1, p2}, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$NativeViewGestureHandlerHook;->shouldBeginWithRecordedHandlers(Ljava/util/List;Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public bridge shouldCancelOnNativeTouchGrab(Z)Z
    .locals 0

    .line 1
    invoke-super {p0, p1}, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$NativeViewGestureHandlerHook;->shouldCancelOnNativeTouchGrab(Z)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public shouldCancelRootViewGestureHandlerIfNecessary()Z
    .locals 0

    .line 1
    const/4 p0, 0x1

    .line 2
    return p0
.end method

.method public bridge shouldClearChildTouchTargets()Z
    .locals 0

    .line 1
    invoke-super {p0}, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$NativeViewGestureHandlerHook;->shouldClearChildTouchTargets()Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public shouldRecognizeSimultaneously(Lcom/swmansion/gesturehandler/core/GestureHandler;)Ljava/lang/Boolean;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    instance-of p0, p1, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler;

    .line 5
    .line 6
    if-eqz p0, :cond_0

    .line 7
    .line 8
    const/4 p0, 0x0

    .line 9
    return-object p0

    .line 10
    :cond_0
    instance-of p0, p1, Lcom/swmansion/gesturehandler/react/RNGestureHandlerRootHelper$RootViewGestureHandler;

    .line 11
    .line 12
    xor-int/lit8 p0, p0, 0x1

    .line 13
    .line 14
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    return-object p0
.end method

.method public bridge shouldStopNestedScroll()Z
    .locals 0

    .line 1
    invoke-super {p0}, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$NativeViewGestureHandlerHook;->shouldStopNestedScroll()Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public wantsToHandleEventBeforeActivation()Z
    .locals 0

    .line 1
    const/4 p0, 0x1

    .line 2
    return p0
.end method
