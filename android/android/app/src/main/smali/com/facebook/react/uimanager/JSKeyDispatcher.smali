.class public final Lcom/facebook/react/uimanager/JSKeyDispatcher;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private focusedViewTag:I


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, -0x1

    .line 5
    iput v0, p0, Lcom/facebook/react/uimanager/JSKeyDispatcher;->focusedViewTag:I

    .line 6
    .line 7
    return-void
.end method


# virtual methods
.method public final clearFocus()V
    .locals 1

    .line 1
    const/4 v0, -0x1

    .line 2
    iput v0, p0, Lcom/facebook/react/uimanager/JSKeyDispatcher;->focusedViewTag:I

    .line 3
    .line 4
    return-void
.end method

.method public final handleKeyEvent(Landroid/view/KeyEvent;Lcom/facebook/react/uimanager/events/EventDispatcher;I)V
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
    iget v0, p0, Lcom/facebook/react/uimanager/JSKeyDispatcher;->focusedViewTag:I

    .line 8
    .line 9
    const/4 v1, -0x1

    .line 10
    if-eq v0, v1, :cond_0

    .line 11
    .line 12
    invoke-virtual {p1}, Landroid/view/KeyEvent;->getAction()I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    if-eqz v0, :cond_2

    .line 17
    .line 18
    const/4 v1, 0x1

    .line 19
    if-eq v0, v1, :cond_1

    .line 20
    .line 21
    :cond_0
    return-void

    .line 22
    :cond_1
    new-instance v0, Lcom/facebook/react/uimanager/events/KeyUpEvent;

    .line 23
    .line 24
    iget p0, p0, Lcom/facebook/react/uimanager/JSKeyDispatcher;->focusedViewTag:I

    .line 25
    .line 26
    invoke-direct {v0, p3, p0, p1}, Lcom/facebook/react/uimanager/events/KeyUpEvent;-><init>(IILandroid/view/KeyEvent;)V

    .line 27
    .line 28
    .line 29
    invoke-interface {p2, v0}, Lcom/facebook/react/uimanager/events/EventDispatcher;->dispatchEvent(Lcom/facebook/react/uimanager/events/Event;)V

    .line 30
    .line 31
    .line 32
    return-void

    .line 33
    :cond_2
    new-instance v0, Lcom/facebook/react/uimanager/events/KeyDownEvent;

    .line 34
    .line 35
    iget p0, p0, Lcom/facebook/react/uimanager/JSKeyDispatcher;->focusedViewTag:I

    .line 36
    .line 37
    invoke-direct {v0, p3, p0, p1}, Lcom/facebook/react/uimanager/events/KeyDownEvent;-><init>(IILandroid/view/KeyEvent;)V

    .line 38
    .line 39
    .line 40
    invoke-interface {p2, v0}, Lcom/facebook/react/uimanager/events/EventDispatcher;->dispatchEvent(Lcom/facebook/react/uimanager/events/Event;)V

    .line 41
    .line 42
    .line 43
    return-void
.end method

.method public final setFocusedView(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/facebook/react/uimanager/JSKeyDispatcher;->focusedViewTag:I

    .line 2
    .line 3
    return-void
.end method
