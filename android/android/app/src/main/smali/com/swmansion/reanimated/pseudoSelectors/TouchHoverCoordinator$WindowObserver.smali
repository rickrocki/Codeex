.class final Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/view/Window$Callback;


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x12
    name = "WindowObserver"
.end annotation


# instance fields
.field private final downPoint:[F

.field private final isExtra:Z

.field private final original:Landroid/view/Window$Callback;

.field final synthetic this$0:Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;

.field private final windowRef:Ljava/lang/ref/WeakReference;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/lang/ref/WeakReference<",
            "Landroid/view/Window;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>(Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;Landroid/view/Window;Landroid/view/Window$Callback;Z)V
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
    iput-object p1, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->this$0:Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;

    .line 8
    .line 9
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 10
    .line 11
    .line 12
    iput-object p3, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->original:Landroid/view/Window$Callback;

    .line 13
    .line 14
    iput-boolean p4, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->isExtra:Z

    .line 15
    .line 16
    new-instance p1, Ljava/lang/ref/WeakReference;

    .line 17
    .line 18
    invoke-direct {p1, p2}, Ljava/lang/ref/WeakReference;-><init>(Ljava/lang/Object;)V

    .line 19
    .line 20
    .line 21
    iput-object p1, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->windowRef:Ljava/lang/ref/WeakReference;

    .line 22
    .line 23
    const/4 p1, 0x2

    .line 24
    new-array p1, p1, [F

    .line 25
    .line 26
    iput-object p1, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->downPoint:[F

    .line 27
    .line 28
    return-void
.end method


# virtual methods
.method public dispatchGenericMotionEvent(Landroid/view/MotionEvent;)Z
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->original:Landroid/view/Window$Callback;

    .line 2
    .line 3
    invoke-interface {p0, p1}, Landroid/view/Window$Callback;->dispatchGenericMotionEvent(Landroid/view/MotionEvent;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public dispatchKeyEvent(Landroid/view/KeyEvent;)Z
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->original:Landroid/view/Window$Callback;

    .line 2
    .line 3
    invoke-interface {p0, p1}, Landroid/view/Window$Callback;->dispatchKeyEvent(Landroid/view/KeyEvent;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public dispatchKeyShortcutEvent(Landroid/view/KeyEvent;)Z
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->original:Landroid/view/Window$Callback;

    .line 2
    .line 3
    invoke-interface {p0, p1}, Landroid/view/Window$Callback;->dispatchKeyShortcutEvent(Landroid/view/KeyEvent;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public dispatchPopulateAccessibilityEvent(Landroid/view/accessibility/AccessibilityEvent;)Z
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->original:Landroid/view/Window$Callback;

    .line 2
    .line 3
    invoke-interface {p0, p1}, Landroid/view/Window$Callback;->dispatchPopulateAccessibilityEvent(Landroid/view/accessibility/AccessibilityEvent;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public dispatchTouchEvent(Landroid/view/MotionEvent;)Z
    .locals 5

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->windowRef:Ljava/lang/ref/WeakReference;

    .line 5
    .line 6
    invoke-virtual {v0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    check-cast v0, Landroid/view/Window;

    .line 11
    .line 12
    const/4 v1, 0x0

    .line 13
    if-eqz v0, :cond_0

    .line 14
    .line 15
    invoke-virtual {v0}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    goto :goto_0

    .line 20
    :cond_0
    move-object v0, v1

    .line 21
    :goto_0
    instance-of v2, v0, Landroid/view/ViewGroup;

    .line 22
    .line 23
    if-eqz v2, :cond_1

    .line 24
    .line 25
    move-object v1, v0

    .line 26
    check-cast v1, Landroid/view/ViewGroup;

    .line 27
    .line 28
    :cond_1
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getActionMasked()I

    .line 29
    .line 30
    .line 31
    move-result v0

    .line 32
    const/4 v2, 0x0

    .line 33
    const/4 v3, 0x1

    .line 34
    if-eqz v0, :cond_3

    .line 35
    .line 36
    if-eq v0, v3, :cond_2

    .line 37
    .line 38
    const/4 v2, 0x6

    .line 39
    if-ne v0, v2, :cond_4

    .line 40
    .line 41
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getActionIndex()I

    .line 42
    .line 43
    .line 44
    move-result v0

    .line 45
    invoke-virtual {p1, v0}, Landroid/view/MotionEvent;->getPointerId(I)I

    .line 46
    .line 47
    .line 48
    move-result v0

    .line 49
    if-nez v0, :cond_4

    .line 50
    .line 51
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->this$0:Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;

    .line 52
    .line 53
    iget-object v2, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->downPoint:[F

    .line 54
    .line 55
    invoke-static {v0, v1, p1, v2}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->access$settleHover(Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;Landroid/view/ViewGroup;Landroid/view/MotionEvent;[F)V

    .line 56
    .line 57
    .line 58
    goto :goto_1

    .line 59
    :cond_2
    invoke-virtual {p1, v2}, Landroid/view/MotionEvent;->findPointerIndex(I)I

    .line 60
    .line 61
    .line 62
    move-result v0

    .line 63
    if-ltz v0, :cond_4

    .line 64
    .line 65
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->this$0:Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;

    .line 66
    .line 67
    iget-object v2, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->downPoint:[F

    .line 68
    .line 69
    invoke-static {v0, v1, p1, v2}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->access$settleHover(Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;Landroid/view/ViewGroup;Landroid/view/MotionEvent;[F)V

    .line 70
    .line 71
    .line 72
    goto :goto_1

    .line 73
    :cond_3
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->downPoint:[F

    .line 74
    .line 75
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getRawX()F

    .line 76
    .line 77
    .line 78
    move-result v4

    .line 79
    aput v4, v0, v2

    .line 80
    .line 81
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->downPoint:[F

    .line 82
    .line 83
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getRawY()F

    .line 84
    .line 85
    .line 86
    move-result v2

    .line 87
    aput v2, v0, v3

    .line 88
    .line 89
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->this$0:Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;

    .line 90
    .line 91
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getRawX()F

    .line 92
    .line 93
    .line 94
    move-result v2

    .line 95
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getRawY()F

    .line 96
    .line 97
    .line 98
    move-result v3

    .line 99
    invoke-static {v0, v1, v2, v3}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->access$reconcile(Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;Landroid/view/ViewGroup;FF)V

    .line 100
    .line 101
    .line 102
    :cond_4
    :goto_1
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->this$0:Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;

    .line 103
    .line 104
    invoke-static {v0}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->access$getOnWindowTouch$p(Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;)Lkotlin/jvm/functions/Function2;

    .line 105
    .line 106
    .line 107
    move-result-object v0

    .line 108
    invoke-interface {v0, v1, p1}, Lkotlin/jvm/functions/Function2;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 109
    .line 110
    .line 111
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->original:Landroid/view/Window$Callback;

    .line 112
    .line 113
    invoke-interface {p0, p1}, Landroid/view/Window$Callback;->dispatchTouchEvent(Landroid/view/MotionEvent;)Z

    .line 114
    .line 115
    .line 116
    move-result p0

    .line 117
    return p0
.end method

.method public dispatchTrackballEvent(Landroid/view/MotionEvent;)Z
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->original:Landroid/view/Window$Callback;

    .line 2
    .line 3
    invoke-interface {p0, p1}, Landroid/view/Window$Callback;->dispatchTrackballEvent(Landroid/view/MotionEvent;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final getOriginal()Landroid/view/Window$Callback;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->original:Landroid/view/Window$Callback;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getWindowRef()Ljava/lang/ref/WeakReference;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/lang/ref/WeakReference<",
            "Landroid/view/Window;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->windowRef:Ljava/lang/ref/WeakReference;

    .line 2
    .line 3
    return-object p0
.end method

.method public final isExtra()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->isExtra:Z

    .line 2
    .line 3
    return p0
.end method

.method public onActionModeFinished(Landroid/view/ActionMode;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->original:Landroid/view/Window$Callback;

    .line 2
    .line 3
    invoke-interface {p0, p1}, Landroid/view/Window$Callback;->onActionModeFinished(Landroid/view/ActionMode;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public onActionModeStarted(Landroid/view/ActionMode;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->original:Landroid/view/Window$Callback;

    .line 2
    .line 3
    invoke-interface {p0, p1}, Landroid/view/Window$Callback;->onActionModeStarted(Landroid/view/ActionMode;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public onAttachedToWindow()V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->original:Landroid/view/Window$Callback;

    .line 2
    .line 3
    invoke-interface {p0}, Landroid/view/Window$Callback;->onAttachedToWindow()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public onContentChanged()V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->original:Landroid/view/Window$Callback;

    .line 2
    .line 3
    invoke-interface {p0}, Landroid/view/Window$Callback;->onContentChanged()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public onCreatePanelMenu(ILandroid/view/Menu;)Z
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->original:Landroid/view/Window$Callback;

    .line 5
    .line 6
    invoke-interface {p0, p1, p2}, Landroid/view/Window$Callback;->onCreatePanelMenu(ILandroid/view/Menu;)Z

    .line 7
    .line 8
    .line 9
    move-result p0

    .line 10
    return p0
.end method

.method public onCreatePanelView(I)Landroid/view/View;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->original:Landroid/view/Window$Callback;

    .line 2
    .line 3
    invoke-interface {p0, p1}, Landroid/view/Window$Callback;->onCreatePanelView(I)Landroid/view/View;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public onDetachedFromWindow()V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->original:Landroid/view/Window$Callback;

    .line 2
    .line 3
    invoke-interface {p0}, Landroid/view/Window$Callback;->onDetachedFromWindow()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public onMenuItemSelected(ILandroid/view/MenuItem;)Z
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->original:Landroid/view/Window$Callback;

    .line 5
    .line 6
    invoke-interface {p0, p1, p2}, Landroid/view/Window$Callback;->onMenuItemSelected(ILandroid/view/MenuItem;)Z

    .line 7
    .line 8
    .line 9
    move-result p0

    .line 10
    return p0
.end method

.method public onMenuOpened(ILandroid/view/Menu;)Z
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->original:Landroid/view/Window$Callback;

    .line 5
    .line 6
    invoke-interface {p0, p1, p2}, Landroid/view/Window$Callback;->onMenuOpened(ILandroid/view/Menu;)Z

    .line 7
    .line 8
    .line 9
    move-result p0

    .line 10
    return p0
.end method

.method public onPanelClosed(ILandroid/view/Menu;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->original:Landroid/view/Window$Callback;

    .line 5
    .line 6
    invoke-interface {p0, p1, p2}, Landroid/view/Window$Callback;->onPanelClosed(ILandroid/view/Menu;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public onPreparePanel(ILandroid/view/View;Landroid/view/Menu;)Z
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->original:Landroid/view/Window$Callback;

    .line 5
    .line 6
    invoke-interface {p0, p1, p2, p3}, Landroid/view/Window$Callback;->onPreparePanel(ILandroid/view/View;Landroid/view/Menu;)Z

    .line 7
    .line 8
    .line 9
    move-result p0

    .line 10
    return p0
.end method

.method public onSearchRequested()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->original:Landroid/view/Window$Callback;

    .line 2
    .line 3
    invoke-interface {p0}, Landroid/view/Window$Callback;->onSearchRequested()Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public onSearchRequested(Landroid/view/SearchEvent;)Z
    .locals 0

    .line 8
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->original:Landroid/view/Window$Callback;

    invoke-interface {p0, p1}, Landroid/view/Window$Callback;->onSearchRequested(Landroid/view/SearchEvent;)Z

    move-result p0

    return p0
.end method

.method public onWindowAttributesChanged(Landroid/view/WindowManager$LayoutParams;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->original:Landroid/view/Window$Callback;

    .line 2
    .line 3
    invoke-interface {p0, p1}, Landroid/view/Window$Callback;->onWindowAttributesChanged(Landroid/view/WindowManager$LayoutParams;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public onWindowFocusChanged(Z)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->original:Landroid/view/Window$Callback;

    .line 2
    .line 3
    invoke-interface {p0, p1}, Landroid/view/Window$Callback;->onWindowFocusChanged(Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public onWindowStartingActionMode(Landroid/view/ActionMode$Callback;)Landroid/view/ActionMode;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->original:Landroid/view/Window$Callback;

    .line 2
    .line 3
    invoke-interface {p0, p1}, Landroid/view/Window$Callback;->onWindowStartingActionMode(Landroid/view/ActionMode$Callback;)Landroid/view/ActionMode;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public onWindowStartingActionMode(Landroid/view/ActionMode$Callback;I)Landroid/view/ActionMode;
    .locals 0

    .line 8
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator$WindowObserver;->original:Landroid/view/Window$Callback;

    invoke-interface {p0, p1, p2}, Landroid/view/Window$Callback;->onWindowStartingActionMode(Landroid/view/ActionMode$Callback;I)Landroid/view/ActionMode;

    move-result-object p0

    return-object p0
.end method
