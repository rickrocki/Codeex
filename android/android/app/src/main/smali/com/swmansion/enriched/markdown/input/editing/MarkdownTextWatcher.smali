.class public final Lcom/swmansion/enriched/markdown/input/editing/MarkdownTextWatcher;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/text/TextWatcher;


# instance fields
.field private deletedLength:I

.field private editStart:I

.field private insertedLength:I

.field private final view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownTextWatcher;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public afterTextChanged(Landroid/text/Editable;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownTextWatcher;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 5
    .line 6
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getEditSession()Lcom/swmansion/enriched/markdown/input/editing/EditSession;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->getShouldSuppressTextWatcher()Z

    .line 11
    .line 12
    .line 13
    move-result p1

    .line 14
    if-eqz p1, :cond_0

    .line 15
    .line 16
    return-void

    .line 17
    :cond_0
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownTextWatcher;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 18
    .line 19
    iget v0, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownTextWatcher;->editStart:I

    .line 20
    .line 21
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownTextWatcher;->deletedLength:I

    .line 22
    .line 23
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownTextWatcher;->insertedLength:I

    .line 24
    .line 25
    invoke-virtual {p1, v0, v1, p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->onAfterTextChanged(III)V

    .line 26
    .line 27
    .line 28
    return-void
.end method

.method public beforeTextChanged(Ljava/lang/CharSequence;III)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownTextWatcher;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 5
    .line 6
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getEditSession()Lcom/swmansion/enriched/markdown/input/editing/EditSession;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->getShouldSuppressTextWatcher()Z

    .line 11
    .line 12
    .line 13
    move-result p1

    .line 14
    if-eqz p1, :cond_0

    .line 15
    .line 16
    return-void

    .line 17
    :cond_0
    iput p2, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownTextWatcher;->editStart:I

    .line 18
    .line 19
    iput p3, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownTextWatcher;->deletedLength:I

    .line 20
    .line 21
    iput p4, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownTextWatcher;->insertedLength:I

    .line 22
    .line 23
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownTextWatcher;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 24
    .line 25
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->onBeforeTextChanged()V

    .line 26
    .line 27
    .line 28
    return-void
.end method

.method public onTextChanged(Ljava/lang/CharSequence;III)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method
