.class public final Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper;
.super Landroid/view/inputmethod/InputConnectionWrapper;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper$Companion;
    }
.end annotation


# static fields
.field private static final BACKSPACE_KEY_VALUE:Ljava/lang/String; = "Backspace"

.field public static final Companion:Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper$Companion;

.field private static final ENTER_KEY_VALUE:Ljava/lang/String; = "Enter"

.field private static final NEWLINE_RAW_VALUE:Ljava/lang/String; = "\n"

.field private static final TAB_KEY_VALUE:Ljava/lang/String; = "Tab"

.field private static final TAB_RAW_VALUE:Ljava/lang/String; = "\t"


# instance fields
.field private final editText:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

.field private isBatchEdit:Z

.field private pendingKey:Ljava/lang/String;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper;->Companion:Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Landroid/view/inputmethod/InputConnection;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    const/4 v0, 0x0

    .line 8
    invoke-direct {p0, p1, v0}, Landroid/view/inputmethod/InputConnectionWrapper;-><init>(Landroid/view/inputmethod/InputConnection;Z)V

    .line 9
    .line 10
    .line 11
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper;->editText:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 12
    .line 13
    return-void
.end method

.method private final codePointBeforeCursor(I)Ljava/lang/String;
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper;->editText:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    const-string v0, ""

    .line 8
    .line 9
    if-nez p0, :cond_0

    .line 10
    .line 11
    return-object v0

    .line 12
    :cond_0
    invoke-interface {p0}, Ljava/lang/CharSequence;->length()I

    .line 13
    .line 14
    .line 15
    move-result v1

    .line 16
    if-le p1, v1, :cond_1

    .line 17
    .line 18
    move p1, v1

    .line 19
    :cond_1
    const/4 v1, 0x1

    .line 20
    if-ge p1, v1, :cond_2

    .line 21
    .line 22
    return-object v0

    .line 23
    :cond_2
    invoke-static {p0, p1}, Ljava/lang/Character;->codePointBefore(Ljava/lang/CharSequence;I)I

    .line 24
    .line 25
    .line 26
    move-result p0

    .line 27
    invoke-static {p0}, Ljava/lang/Character;->toChars(I)[C

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 32
    .line 33
    .line 34
    new-instance p1, Ljava/lang/String;

    .line 35
    .line 36
    invoke-direct {p1, p0}, Ljava/lang/String;-><init>([C)V

    .line 37
    .line 38
    .line 39
    return-object p1
.end method

.method private final dispatchKeyPress(Ljava/lang/String;)V
    .locals 1

    .line 1
    const-string v0, "\n"

    .line 2
    .line 3
    invoke-static {p1, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    const-string p1, "Enter"

    .line 10
    .line 11
    goto :goto_0

    .line 12
    :cond_0
    const-string v0, "\t"

    .line 13
    .line 14
    invoke-static {p1, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 15
    .line 16
    .line 17
    move-result v0

    .line 18
    if-eqz v0, :cond_1

    .line 19
    .line 20
    const-string p1, "Tab"

    .line 21
    .line 22
    :cond_1
    :goto_0
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper;->editText:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 23
    .line 24
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getEventEmitter()Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->emitKeyPress(Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    return-void
.end method

.method private final dispatchKeyPressOrEnqueue(Ljava/lang/String;)V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper;->isBatchEdit:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper;->pendingKey:Ljava/lang/String;

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper;->dispatchKeyPress(Ljava/lang/String;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public beginBatchEdit()Z
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-boolean v0, p0, Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper;->isBatchEdit:Z

    .line 3
    .line 4
    invoke-super {p0}, Landroid/view/inputmethod/InputConnectionWrapper;->beginBatchEdit()Z

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    return p0
.end method

.method public commitText(Ljava/lang/CharSequence;I)Z
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    const/4 v2, 0x2

    .line 13
    if-gt v1, v2, :cond_1

    .line 14
    .line 15
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 16
    .line 17
    .line 18
    move-result v1

    .line 19
    if-nez v1, :cond_0

    .line 20
    .line 21
    const-string v0, "Backspace"

    .line 22
    .line 23
    :cond_0
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper;->dispatchKeyPressOrEnqueue(Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    :cond_1
    invoke-super {p0, p1, p2}, Landroid/view/inputmethod/InputConnectionWrapper;->commitText(Ljava/lang/CharSequence;I)Z

    .line 27
    .line 28
    .line 29
    move-result p0

    .line 30
    return p0
.end method

.method public deleteSurroundingText(II)Z
    .locals 2

    .line 1
    const-string v0, "Backspace"

    .line 2
    .line 3
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper;->dispatchKeyPress(Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    const/4 v0, 0x1

    .line 7
    if-ne p1, v0, :cond_0

    .line 8
    .line 9
    if-nez p2, :cond_0

    .line 10
    .line 11
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper;->editText:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 12
    .line 13
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->deleteLinkBeforeCursor()Z

    .line 14
    .line 15
    .line 16
    move-result v1

    .line 17
    if-eqz v1, :cond_0

    .line 18
    .line 19
    return v0

    .line 20
    :cond_0
    invoke-super {p0, p1, p2}, Landroid/view/inputmethod/InputConnectionWrapper;->deleteSurroundingText(II)Z

    .line 21
    .line 22
    .line 23
    move-result p0

    .line 24
    return p0
.end method

.method public endBatchEdit()Z
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-boolean v0, p0, Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper;->isBatchEdit:Z

    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper;->pendingKey:Ljava/lang/String;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper;->dispatchKeyPress(Ljava/lang/String;)V

    .line 9
    .line 10
    .line 11
    const/4 v0, 0x0

    .line 12
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper;->pendingKey:Ljava/lang/String;

    .line 13
    .line 14
    :cond_0
    invoke-super {p0}, Landroid/view/inputmethod/InputConnectionWrapper;->endBatchEdit()Z

    .line 15
    .line 16
    .line 17
    move-result p0

    .line 18
    return p0
.end method

.method public final isBatchEdit()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper;->isBatchEdit:Z

    .line 2
    .line 3
    return p0
.end method

.method public sendKeyEvent(Landroid/view/KeyEvent;)Z
    .locals 5

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Landroid/view/KeyEvent;->getAction()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    if-nez v0, :cond_4

    .line 9
    .line 10
    invoke-virtual {p1}, Landroid/view/KeyEvent;->getUnicodeChar()I

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    const/16 v1, 0x30

    .line 15
    .line 16
    const/4 v2, 0x0

    .line 17
    const/4 v3, 0x1

    .line 18
    if-gt v1, v0, :cond_0

    .line 19
    .line 20
    const/16 v1, 0x3a

    .line 21
    .line 22
    if-ge v0, v1, :cond_0

    .line 23
    .line 24
    move v2, v3

    .line 25
    :cond_0
    invoke-virtual {p1}, Landroid/view/KeyEvent;->getKeyCode()I

    .line 26
    .line 27
    .line 28
    move-result v0

    .line 29
    const/16 v1, 0x42

    .line 30
    .line 31
    const/16 v4, 0x43

    .line 32
    .line 33
    if-eq v0, v1, :cond_2

    .line 34
    .line 35
    if-eq v0, v4, :cond_1

    .line 36
    .line 37
    if-eqz v2, :cond_3

    .line 38
    .line 39
    invoke-virtual {p1}, Landroid/view/KeyEvent;->getNumber()C

    .line 40
    .line 41
    .line 42
    move-result v0

    .line 43
    invoke-static {v0}, Ljava/lang/String;->valueOf(C)Ljava/lang/String;

    .line 44
    .line 45
    .line 46
    move-result-object v0

    .line 47
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper;->dispatchKeyPress(Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    goto :goto_0

    .line 51
    :cond_1
    const-string v0, "Backspace"

    .line 52
    .line 53
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper;->dispatchKeyPress(Ljava/lang/String;)V

    .line 54
    .line 55
    .line 56
    goto :goto_0

    .line 57
    :cond_2
    const-string v0, "Enter"

    .line 58
    .line 59
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper;->dispatchKeyPress(Ljava/lang/String;)V

    .line 60
    .line 61
    .line 62
    :cond_3
    :goto_0
    invoke-virtual {p1}, Landroid/view/KeyEvent;->getKeyCode()I

    .line 63
    .line 64
    .line 65
    move-result v0

    .line 66
    if-ne v0, v4, :cond_4

    .line 67
    .line 68
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper;->editText:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 69
    .line 70
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->deleteLinkBeforeCursor()Z

    .line 71
    .line 72
    .line 73
    move-result v0

    .line 74
    if-eqz v0, :cond_4

    .line 75
    .line 76
    return v3

    .line 77
    :cond_4
    invoke-super {p0, p1}, Landroid/view/inputmethod/InputConnectionWrapper;->sendKeyEvent(Landroid/view/KeyEvent;)Z

    .line 78
    .line 79
    .line 80
    move-result p0

    .line 81
    return p0
.end method

.method public setComposingText(Ljava/lang/CharSequence;I)Z
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper;->editText:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 5
    .line 6
    invoke-virtual {v0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper;->editText:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 11
    .line 12
    invoke-virtual {v1}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 13
    .line 14
    .line 15
    move-result v1

    .line 16
    invoke-super {p0, p1, p2}, Landroid/view/inputmethod/InputConnectionWrapper;->setComposingText(Ljava/lang/CharSequence;I)Z

    .line 17
    .line 18
    .line 19
    move-result p1

    .line 20
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper;->editText:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 21
    .line 22
    invoke-virtual {p2}, Landroid/widget/TextView;->getSelectionStart()I

    .line 23
    .line 24
    .line 25
    move-result p2

    .line 26
    const/4 v2, 0x0

    .line 27
    const/4 v3, 0x1

    .line 28
    if-ne v0, v1, :cond_0

    .line 29
    .line 30
    move v1, v3

    .line 31
    goto :goto_0

    .line 32
    :cond_0
    move v1, v2

    .line 33
    :goto_0
    if-ne p2, v0, :cond_1

    .line 34
    .line 35
    move v2, v3

    .line 36
    :cond_1
    if-lt p2, v0, :cond_3

    .line 37
    .line 38
    if-lez p2, :cond_3

    .line 39
    .line 40
    if-nez v1, :cond_2

    .line 41
    .line 42
    if-nez v2, :cond_3

    .line 43
    .line 44
    :cond_2
    invoke-direct {p0, p2}, Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper;->codePointBeforeCursor(I)Ljava/lang/String;

    .line 45
    .line 46
    .line 47
    move-result-object p2

    .line 48
    goto :goto_1

    .line 49
    :cond_3
    const-string p2, "Backspace"

    .line 50
    .line 51
    :goto_1
    invoke-interface {p2}, Ljava/lang/CharSequence;->length()I

    .line 52
    .line 53
    .line 54
    move-result v0

    .line 55
    if-lez v0, :cond_4

    .line 56
    .line 57
    invoke-direct {p0, p2}, Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper;->dispatchKeyPressOrEnqueue(Ljava/lang/String;)V

    .line 58
    .line 59
    .line 60
    :cond_4
    return p1
.end method
