.class public final Lcom/facebook/react/views/textinput/ReactTextScrollWatcher;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/views/textinput/ScrollWatcher;


# instance fields
.field private final editText:Lcom/facebook/react/views/textinput/ReactEditText;

.field private final eventDispatcher:Lcom/facebook/react/uimanager/events/EventDispatcher;

.field private previousHorizontal:I

.field private previousVert:I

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
    iput-object p1, p0, Lcom/facebook/react/views/textinput/ReactTextScrollWatcher;->editText:Lcom/facebook/react/views/textinput/ReactEditText;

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
    iput-object v0, p0, Lcom/facebook/react/views/textinput/ReactTextScrollWatcher;->eventDispatcher:Lcom/facebook/react/uimanager/events/EventDispatcher;

    .line 18
    .line 19
    invoke-static {p1}, Lcom/facebook/react/uimanager/UIManagerHelper;->getSurfaceId(Landroid/content/Context;)I

    .line 20
    .line 21
    .line 22
    move-result p1

    .line 23
    iput p1, p0, Lcom/facebook/react/views/textinput/ReactTextScrollWatcher;->surfaceId:I

    .line 24
    .line 25
    return-void
.end method


# virtual methods
.method public onScrollChanged(IIII)V
    .locals 16

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move/from16 v1, p1

    .line 4
    .line 5
    move/from16 v2, p2

    .line 6
    .line 7
    iget v3, v0, Lcom/facebook/react/views/textinput/ReactTextScrollWatcher;->previousHorizontal:I

    .line 8
    .line 9
    if-ne v3, v1, :cond_0

    .line 10
    .line 11
    iget v3, v0, Lcom/facebook/react/views/textinput/ReactTextScrollWatcher;->previousVert:I

    .line 12
    .line 13
    if-ne v3, v2, :cond_0

    .line 14
    .line 15
    return-void

    .line 16
    :cond_0
    sget-object v4, Lcom/facebook/react/views/scroll/ScrollEvent;->Companion:Lcom/facebook/react/views/scroll/ScrollEvent$Companion;

    .line 17
    .line 18
    iget v5, v0, Lcom/facebook/react/views/textinput/ReactTextScrollWatcher;->surfaceId:I

    .line 19
    .line 20
    iget-object v3, v0, Lcom/facebook/react/views/textinput/ReactTextScrollWatcher;->editText:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 21
    .line 22
    invoke-virtual {v3}, Landroid/view/View;->getId()I

    .line 23
    .line 24
    .line 25
    move-result v6

    .line 26
    sget-object v7, Lcom/facebook/react/views/scroll/ScrollEventType;->SCROLL:Lcom/facebook/react/views/scroll/ScrollEventType;

    .line 27
    .line 28
    int-to-float v8, v1

    .line 29
    int-to-float v9, v2

    .line 30
    iget-object v3, v0, Lcom/facebook/react/views/textinput/ReactTextScrollWatcher;->editText:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 31
    .line 32
    invoke-virtual {v3}, Landroid/view/View;->getWidth()I

    .line 33
    .line 34
    .line 35
    move-result v14

    .line 36
    iget-object v3, v0, Lcom/facebook/react/views/textinput/ReactTextScrollWatcher;->editText:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 37
    .line 38
    invoke-virtual {v3}, Landroid/view/View;->getHeight()I

    .line 39
    .line 40
    .line 41
    move-result v15

    .line 42
    const/4 v10, 0x0

    .line 43
    const/4 v11, 0x0

    .line 44
    const/4 v12, 0x0

    .line 45
    const/4 v13, 0x0

    .line 46
    invoke-virtual/range {v4 .. v15}, Lcom/facebook/react/views/scroll/ScrollEvent$Companion;->obtain(IILcom/facebook/react/views/scroll/ScrollEventType;FFFFIIII)Lcom/facebook/react/views/scroll/ScrollEvent;

    .line 47
    .line 48
    .line 49
    move-result-object v3

    .line 50
    iget-object v4, v0, Lcom/facebook/react/views/textinput/ReactTextScrollWatcher;->eventDispatcher:Lcom/facebook/react/uimanager/events/EventDispatcher;

    .line 51
    .line 52
    if-eqz v4, :cond_1

    .line 53
    .line 54
    invoke-interface {v4, v3}, Lcom/facebook/react/uimanager/events/EventDispatcher;->dispatchEvent(Lcom/facebook/react/uimanager/events/Event;)V

    .line 55
    .line 56
    .line 57
    :cond_1
    iput v1, v0, Lcom/facebook/react/views/textinput/ReactTextScrollWatcher;->previousHorizontal:I

    .line 58
    .line 59
    iput v2, v0, Lcom/facebook/react/views/textinput/ReactTextScrollWatcher;->previousVert:I

    .line 60
    .line 61
    return-void
.end method
