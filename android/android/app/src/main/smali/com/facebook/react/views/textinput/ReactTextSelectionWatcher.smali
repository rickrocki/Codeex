.class public final Lcom/facebook/react/views/textinput/ReactTextSelectionWatcher;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/views/textinput/SelectionWatcher;


# instance fields
.field private final editText:Lcom/facebook/react/views/textinput/ReactEditText;

.field private final eventDispatcher:Lcom/facebook/react/uimanager/events/EventDispatcher;

.field private previousSelectionEnd:I

.field private previousSelectionStart:I

.field private final surfaceId:I


# direct methods
.method public constructor <init>(Lcom/facebook/react/views/textinput/ReactEditText;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/facebook/react/views/textinput/ReactTextSelectionWatcher;->editText:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 8
    .line 9
    invoke-static {p1}, Lcom/facebook/react/uimanager/UIManagerHelper;->getReactContext(Landroid/view/View;)Lcom/facebook/react/bridge/ReactContext;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    invoke-static {p1}, Lcom/facebook/react/uimanager/UIManagerHelper;->getEventDispatcher(Lcom/facebook/react/bridge/ReactContext;)Lcom/facebook/react/uimanager/events/EventDispatcher;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    iput-object v0, p0, Lcom/facebook/react/views/textinput/ReactTextSelectionWatcher;->eventDispatcher:Lcom/facebook/react/uimanager/events/EventDispatcher;

    .line 18
    .line 19
    invoke-static {p1}, Lcom/facebook/react/uimanager/UIManagerHelper;->getSurfaceId(Landroid/content/Context;)I

    .line 20
    .line 21
    .line 22
    move-result p1

    .line 23
    iput p1, p0, Lcom/facebook/react/views/textinput/ReactTextSelectionWatcher;->surfaceId:I

    .line 24
    .line 25
    return-void
.end method


# virtual methods
.method public onSelectionChanged(II)V
    .locals 4

    .line 1
    int-to-double v0, p1

    .line 2
    int-to-double p1, p2

    .line 3
    invoke-static {v0, v1, p1, p2}, Ljava/lang/Math;->min(DD)D

    .line 4
    .line 5
    .line 6
    move-result-wide v2

    .line 7
    double-to-int v2, v2

    .line 8
    invoke-static {v0, v1, p1, p2}, Ljava/lang/Math;->max(DD)D

    .line 9
    .line 10
    .line 11
    move-result-wide p1

    .line 12
    double-to-int p1, p1

    .line 13
    iget p2, p0, Lcom/facebook/react/views/textinput/ReactTextSelectionWatcher;->previousSelectionStart:I

    .line 14
    .line 15
    if-ne p2, v2, :cond_0

    .line 16
    .line 17
    iget p2, p0, Lcom/facebook/react/views/textinput/ReactTextSelectionWatcher;->previousSelectionEnd:I

    .line 18
    .line 19
    if-ne p2, p1, :cond_0

    .line 20
    .line 21
    return-void

    .line 22
    :cond_0
    iget-object p2, p0, Lcom/facebook/react/views/textinput/ReactTextSelectionWatcher;->eventDispatcher:Lcom/facebook/react/uimanager/events/EventDispatcher;

    .line 23
    .line 24
    if-eqz p2, :cond_1

    .line 25
    .line 26
    new-instance v0, Lcom/facebook/react/views/textinput/ReactTextInputSelectionEvent;

    .line 27
    .line 28
    iget v1, p0, Lcom/facebook/react/views/textinput/ReactTextSelectionWatcher;->surfaceId:I

    .line 29
    .line 30
    iget-object v3, p0, Lcom/facebook/react/views/textinput/ReactTextSelectionWatcher;->editText:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 31
    .line 32
    invoke-virtual {v3}, Landroid/view/View;->getId()I

    .line 33
    .line 34
    .line 35
    move-result v3

    .line 36
    invoke-direct {v0, v1, v3, v2, p1}, Lcom/facebook/react/views/textinput/ReactTextInputSelectionEvent;-><init>(IIII)V

    .line 37
    .line 38
    .line 39
    invoke-interface {p2, v0}, Lcom/facebook/react/uimanager/events/EventDispatcher;->dispatchEvent(Lcom/facebook/react/uimanager/events/Event;)V

    .line 40
    .line 41
    .line 42
    :cond_1
    iput v2, p0, Lcom/facebook/react/views/textinput/ReactTextSelectionWatcher;->previousSelectionStart:I

    .line 43
    .line 44
    iput p1, p0, Lcom/facebook/react/views/textinput/ReactTextSelectionWatcher;->previousSelectionEnd:I

    .line 45
    .line 46
    return-void
.end method
