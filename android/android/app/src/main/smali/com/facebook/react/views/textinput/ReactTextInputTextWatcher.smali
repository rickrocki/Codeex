.class public final Lcom/facebook/react/views/textinput/ReactTextInputTextWatcher;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/text/TextWatcher;


# instance fields
.field private final editText:Lcom/facebook/react/views/textinput/ReactEditText;

.field private final eventDispatcher:Lcom/facebook/react/uimanager/events/EventDispatcher;

.field private previousText:Ljava/lang/String;

.field private final surfaceId:I


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/ReactContext;Lcom/facebook/react/views/textinput/ReactEditText;)V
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
    iput-object p2, p0, Lcom/facebook/react/views/textinput/ReactTextInputTextWatcher;->editText:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 11
    .line 12
    invoke-static {p1}, Lcom/facebook/react/uimanager/UIManagerHelper;->getEventDispatcher(Lcom/facebook/react/bridge/ReactContext;)Lcom/facebook/react/uimanager/events/EventDispatcher;

    .line 13
    .line 14
    .line 15
    move-result-object p2

    .line 16
    iput-object p2, p0, Lcom/facebook/react/views/textinput/ReactTextInputTextWatcher;->eventDispatcher:Lcom/facebook/react/uimanager/events/EventDispatcher;

    .line 17
    .line 18
    invoke-static {p1}, Lcom/facebook/react/uimanager/UIManagerHelper;->getSurfaceId(Landroid/content/Context;)I

    .line 19
    .line 20
    .line 21
    move-result p1

    .line 22
    iput p1, p0, Lcom/facebook/react/views/textinput/ReactTextInputTextWatcher;->surfaceId:I

    .line 23
    .line 24
    return-void
.end method


# virtual methods
.method public afterTextChanged(Landroid/text/Editable;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public beforeTextChanged(Ljava/lang/CharSequence;III)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    iput-object p1, p0, Lcom/facebook/react/views/textinput/ReactTextInputTextWatcher;->previousText:Ljava/lang/String;

    .line 9
    .line 10
    return-void
.end method

.method public onTextChanged(Ljava/lang/CharSequence;III)V
    .locals 7

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/facebook/react/views/textinput/ReactTextInputTextWatcher;->editText:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 5
    .line 6
    invoke-virtual {v0}, Lcom/facebook/react/views/textinput/ReactEditText;->getDisableTextDiffing$ReactAndroid()Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-nez v0, :cond_3

    .line 11
    .line 12
    if-nez p4, :cond_0

    .line 13
    .line 14
    if-eqz p3, :cond_3

    .line 15
    .line 16
    :cond_0
    invoke-virtual {p1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    add-int v1, p2, p4

    .line 21
    .line 22
    invoke-virtual {v0, p2, v1}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    iget-object v1, p0, Lcom/facebook/react/views/textinput/ReactTextInputTextWatcher;->previousText:Ljava/lang/String;

    .line 27
    .line 28
    if-eqz v1, :cond_4

    .line 29
    .line 30
    add-int v2, p2, p3

    .line 31
    .line 32
    invoke-virtual {v1, p2, v2}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object p2

    .line 36
    if-ne p4, p3, :cond_1

    .line 37
    .line 38
    invoke-virtual {v0, p2}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 39
    .line 40
    .line 41
    move-result p2

    .line 42
    if-nez p2, :cond_3

    .line 43
    .line 44
    :cond_1
    iget-object p2, p0, Lcom/facebook/react/views/textinput/ReactTextInputTextWatcher;->editText:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 45
    .line 46
    invoke-virtual {p2}, Lcom/facebook/react/views/textinput/ReactEditText;->getStateWrapper()Lcom/facebook/react/uimanager/StateWrapper;

    .line 47
    .line 48
    .line 49
    move-result-object p2

    .line 50
    if-eqz p2, :cond_2

    .line 51
    .line 52
    new-instance p3, Lcom/facebook/react/bridge/WritableNativeMap;

    .line 53
    .line 54
    invoke-direct {p3}, Lcom/facebook/react/bridge/WritableNativeMap;-><init>()V

    .line 55
    .line 56
    .line 57
    iget-object p4, p0, Lcom/facebook/react/views/textinput/ReactTextInputTextWatcher;->editText:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 58
    .line 59
    invoke-virtual {p4}, Lcom/facebook/react/views/textinput/ReactEditText;->incrementAndGetEventCounter()I

    .line 60
    .line 61
    .line 62
    move-result p4

    .line 63
    const-string v0, "mostRecentEventCount"

    .line 64
    .line 65
    invoke-interface {p3, v0, p4}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 66
    .line 67
    .line 68
    iget-object p4, p0, Lcom/facebook/react/views/textinput/ReactTextInputTextWatcher;->editText:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 69
    .line 70
    invoke-virtual {p4}, Landroid/view/View;->getId()I

    .line 71
    .line 72
    .line 73
    move-result p4

    .line 74
    const-string v0, "opaqueCacheId"

    .line 75
    .line 76
    invoke-interface {p3, v0, p4}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 77
    .line 78
    .line 79
    invoke-interface {p2, p3}, Lcom/facebook/react/uimanager/StateWrapper;->updateState(Lcom/facebook/react/bridge/WritableMap;)V

    .line 80
    .line 81
    .line 82
    :cond_2
    iget-object p2, p0, Lcom/facebook/react/views/textinput/ReactTextInputTextWatcher;->eventDispatcher:Lcom/facebook/react/uimanager/events/EventDispatcher;

    .line 83
    .line 84
    if-eqz p2, :cond_3

    .line 85
    .line 86
    new-instance v0, Lcom/facebook/react/views/textinput/ReactTextChangedEvent;

    .line 87
    .line 88
    iget v1, p0, Lcom/facebook/react/views/textinput/ReactTextInputTextWatcher;->surfaceId:I

    .line 89
    .line 90
    iget-object p3, p0, Lcom/facebook/react/views/textinput/ReactTextInputTextWatcher;->editText:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 91
    .line 92
    invoke-virtual {p3}, Landroid/view/View;->getId()I

    .line 93
    .line 94
    .line 95
    move-result v2

    .line 96
    invoke-virtual {p1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 97
    .line 98
    .line 99
    move-result-object v3

    .line 100
    iget-object p1, p0, Lcom/facebook/react/views/textinput/ReactTextInputTextWatcher;->editText:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 101
    .line 102
    invoke-virtual {p1}, Lcom/facebook/react/views/textinput/ReactEditText;->incrementAndGetEventCounter()I

    .line 103
    .line 104
    .line 105
    move-result v4

    .line 106
    iget-object p1, p0, Lcom/facebook/react/views/textinput/ReactTextInputTextWatcher;->editText:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 107
    .line 108
    invoke-virtual {p1}, Landroid/widget/TextView;->getSelectionStart()I

    .line 109
    .line 110
    .line 111
    move-result v5

    .line 112
    iget-object p0, p0, Lcom/facebook/react/views/textinput/ReactTextInputTextWatcher;->editText:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 113
    .line 114
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 115
    .line 116
    .line 117
    move-result v6

    .line 118
    invoke-direct/range {v0 .. v6}, Lcom/facebook/react/views/textinput/ReactTextChangedEvent;-><init>(IILjava/lang/String;III)V

    .line 119
    .line 120
    .line 121
    invoke-interface {p2, v0}, Lcom/facebook/react/uimanager/events/EventDispatcher;->dispatchEvent(Lcom/facebook/react/uimanager/events/Event;)V

    .line 122
    .line 123
    .line 124
    :cond_3
    return-void

    .line 125
    :cond_4
    const-string p0, "Required value was null."

    .line 126
    .line 127
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 128
    .line 129
    .line 130
    return-void
.end method
