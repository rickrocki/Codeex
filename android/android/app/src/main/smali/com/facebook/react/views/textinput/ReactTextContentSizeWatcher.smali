.class public final Lcom/facebook/react/views/textinput/ReactTextContentSizeWatcher;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/views/textinput/ContentSizeWatcher;


# instance fields
.field private final editText:Lcom/facebook/react/views/textinput/ReactEditText;

.field private final eventDispatcher:Lcom/facebook/react/uimanager/events/EventDispatcher;

.field private previousContentHeight:I

.field private previousContentWidth:I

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
    iput-object p1, p0, Lcom/facebook/react/views/textinput/ReactTextContentSizeWatcher;->editText:Lcom/facebook/react/views/textinput/ReactEditText;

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
    iput-object v0, p0, Lcom/facebook/react/views/textinput/ReactTextContentSizeWatcher;->eventDispatcher:Lcom/facebook/react/uimanager/events/EventDispatcher;

    .line 18
    .line 19
    invoke-static {p1}, Lcom/facebook/react/uimanager/UIManagerHelper;->getSurfaceId(Landroid/content/Context;)I

    .line 20
    .line 21
    .line 22
    move-result p1

    .line 23
    iput p1, p0, Lcom/facebook/react/views/textinput/ReactTextContentSizeWatcher;->surfaceId:I

    .line 24
    .line 25
    return-void
.end method


# virtual methods
.method public onLayout()V
    .locals 5

    .line 1
    iget-object v0, p0, Lcom/facebook/react/views/textinput/ReactTextContentSizeWatcher;->editText:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 2
    .line 3
    invoke-virtual {v0}, Landroid/view/View;->getWidth()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    iget-object v1, p0, Lcom/facebook/react/views/textinput/ReactTextContentSizeWatcher;->editText:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 8
    .line 9
    invoke-virtual {v1}, Landroid/view/View;->getHeight()I

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    iget-object v2, p0, Lcom/facebook/react/views/textinput/ReactTextContentSizeWatcher;->editText:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 14
    .line 15
    invoke-virtual {v2}, Landroid/widget/TextView;->getLayout()Landroid/text/Layout;

    .line 16
    .line 17
    .line 18
    move-result-object v2

    .line 19
    if-eqz v2, :cond_0

    .line 20
    .line 21
    iget-object v0, p0, Lcom/facebook/react/views/textinput/ReactTextContentSizeWatcher;->editText:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 22
    .line 23
    invoke-virtual {v0}, Landroid/widget/TextView;->getCompoundPaddingLeft()I

    .line 24
    .line 25
    .line 26
    move-result v0

    .line 27
    iget-object v1, p0, Lcom/facebook/react/views/textinput/ReactTextContentSizeWatcher;->editText:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 28
    .line 29
    invoke-virtual {v1}, Landroid/widget/TextView;->getLayout()Landroid/text/Layout;

    .line 30
    .line 31
    .line 32
    move-result-object v1

    .line 33
    invoke-virtual {v1}, Landroid/text/Layout;->getWidth()I

    .line 34
    .line 35
    .line 36
    move-result v1

    .line 37
    add-int/2addr v1, v0

    .line 38
    iget-object v0, p0, Lcom/facebook/react/views/textinput/ReactTextContentSizeWatcher;->editText:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 39
    .line 40
    invoke-virtual {v0}, Landroid/widget/TextView;->getCompoundPaddingRight()I

    .line 41
    .line 42
    .line 43
    move-result v0

    .line 44
    add-int/2addr v0, v1

    .line 45
    iget-object v1, p0, Lcom/facebook/react/views/textinput/ReactTextContentSizeWatcher;->editText:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 46
    .line 47
    invoke-virtual {v1}, Landroid/widget/TextView;->getCompoundPaddingTop()I

    .line 48
    .line 49
    .line 50
    move-result v1

    .line 51
    iget-object v2, p0, Lcom/facebook/react/views/textinput/ReactTextContentSizeWatcher;->editText:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 52
    .line 53
    invoke-virtual {v2}, Landroid/widget/TextView;->getLayout()Landroid/text/Layout;

    .line 54
    .line 55
    .line 56
    move-result-object v2

    .line 57
    invoke-virtual {v2}, Landroid/text/Layout;->getHeight()I

    .line 58
    .line 59
    .line 60
    move-result v2

    .line 61
    add-int/2addr v2, v1

    .line 62
    iget-object v1, p0, Lcom/facebook/react/views/textinput/ReactTextContentSizeWatcher;->editText:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 63
    .line 64
    invoke-virtual {v1}, Landroid/widget/TextView;->getCompoundPaddingBottom()I

    .line 65
    .line 66
    .line 67
    move-result v1

    .line 68
    add-int/2addr v1, v2

    .line 69
    :cond_0
    iget v2, p0, Lcom/facebook/react/views/textinput/ReactTextContentSizeWatcher;->previousContentWidth:I

    .line 70
    .line 71
    if-ne v0, v2, :cond_1

    .line 72
    .line 73
    iget v2, p0, Lcom/facebook/react/views/textinput/ReactTextContentSizeWatcher;->previousContentHeight:I

    .line 74
    .line 75
    if-eq v1, v2, :cond_2

    .line 76
    .line 77
    :cond_1
    iput v1, p0, Lcom/facebook/react/views/textinput/ReactTextContentSizeWatcher;->previousContentHeight:I

    .line 78
    .line 79
    iput v0, p0, Lcom/facebook/react/views/textinput/ReactTextContentSizeWatcher;->previousContentWidth:I

    .line 80
    .line 81
    iget-object v2, p0, Lcom/facebook/react/views/textinput/ReactTextContentSizeWatcher;->eventDispatcher:Lcom/facebook/react/uimanager/events/EventDispatcher;

    .line 82
    .line 83
    if-eqz v2, :cond_2

    .line 84
    .line 85
    new-instance v3, Lcom/facebook/react/views/textinput/ReactContentSizeChangedEvent;

    .line 86
    .line 87
    iget v4, p0, Lcom/facebook/react/views/textinput/ReactTextContentSizeWatcher;->surfaceId:I

    .line 88
    .line 89
    iget-object p0, p0, Lcom/facebook/react/views/textinput/ReactTextContentSizeWatcher;->editText:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 90
    .line 91
    invoke-virtual {p0}, Landroid/view/View;->getId()I

    .line 92
    .line 93
    .line 94
    move-result p0

    .line 95
    int-to-float v0, v0

    .line 96
    invoke-static {v0}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 97
    .line 98
    .line 99
    move-result v0

    .line 100
    int-to-float v1, v1

    .line 101
    invoke-static {v1}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 102
    .line 103
    .line 104
    move-result v1

    .line 105
    invoke-direct {v3, v4, p0, v0, v1}, Lcom/facebook/react/views/textinput/ReactContentSizeChangedEvent;-><init>(IIFF)V

    .line 106
    .line 107
    .line 108
    invoke-interface {v2, v3}, Lcom/facebook/react/uimanager/events/EventDispatcher;->dispatchEvent(Lcom/facebook/react/uimanager/events/Event;)V

    .line 109
    .line 110
    .line 111
    :cond_2
    return-void
.end method
