.class public final Lcom/facebook/react/views/text/internal/span/ReactClickableSpan;
.super Landroid/text/style/ClickableSpan;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/views/text/internal/span/ReactSpan;


# instance fields
.field private focusBgColor:I

.field private isKeyboardFocused:Z

.field private final reactTag:I


# direct methods
.method public constructor <init>(I)V
    .locals 0

    .line 1
    invoke-direct {p0}, Landroid/text/style/ClickableSpan;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lcom/facebook/react/views/text/internal/span/ReactClickableSpan;->reactTag:I

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final getFocusBgColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/internal/span/ReactClickableSpan;->focusBgColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final getReactTag()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/internal/span/ReactClickableSpan;->reactTag:I

    .line 2
    .line 3
    return p0
.end method

.method public final isKeyboardFocused()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/views/text/internal/span/ReactClickableSpan;->isKeyboardFocused:Z

    .line 2
    .line 3
    return p0
.end method

.method public onClick(Landroid/view/View;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    check-cast p1, Lcom/facebook/react/bridge/ReactContext;

    .line 12
    .line 13
    invoke-static {p1}, Lcom/facebook/react/uimanager/UIManagerHelper;->getEventDispatcher(Lcom/facebook/react/bridge/ReactContext;)Lcom/facebook/react/uimanager/events/EventDispatcher;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    if-eqz v0, :cond_0

    .line 18
    .line 19
    new-instance v1, Lcom/facebook/react/views/view/ViewGroupClickEvent;

    .line 20
    .line 21
    invoke-static {p1}, Lcom/facebook/react/uimanager/UIManagerHelper;->getSurfaceId(Landroid/content/Context;)I

    .line 22
    .line 23
    .line 24
    move-result p1

    .line 25
    iget p0, p0, Lcom/facebook/react/views/text/internal/span/ReactClickableSpan;->reactTag:I

    .line 26
    .line 27
    invoke-direct {v1, p1, p0}, Lcom/facebook/react/views/view/ViewGroupClickEvent;-><init>(II)V

    .line 28
    .line 29
    .line 30
    invoke-interface {v0, v1}, Lcom/facebook/react/uimanager/events/EventDispatcher;->dispatchEvent(Lcom/facebook/react/uimanager/events/Event;)V

    .line 31
    .line 32
    .line 33
    :cond_0
    return-void
.end method

.method public final setFocusBgColor(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/facebook/react/views/text/internal/span/ReactClickableSpan;->focusBgColor:I

    .line 2
    .line 3
    return-void
.end method

.method public final setKeyboardFocused(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/facebook/react/views/text/internal/span/ReactClickableSpan;->isKeyboardFocused:Z

    .line 2
    .line 3
    return-void
.end method

.method public updateDrawState(Landroid/text/TextPaint;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-boolean v0, p0, Lcom/facebook/react/views/text/internal/span/ReactClickableSpan;->isKeyboardFocused:Z

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    iget p0, p0, Lcom/facebook/react/views/text/internal/span/ReactClickableSpan;->focusBgColor:I

    .line 9
    .line 10
    iput p0, p1, Landroid/text/TextPaint;->bgColor:I

    .line 11
    .line 12
    :cond_0
    return-void
.end method
