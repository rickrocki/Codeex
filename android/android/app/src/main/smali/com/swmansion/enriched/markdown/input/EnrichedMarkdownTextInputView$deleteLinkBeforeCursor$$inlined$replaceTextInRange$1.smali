.class final Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$deleteLinkBeforeCursor$$inlined$replaceTextInRange$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->deleteLinkBeforeCursor()Z
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x18
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Object;",
        "Lsy0;"
    }
.end annotation


# instance fields
.field final synthetic $editable:Landroid/text/Editable;

.field final synthetic $end:I

.field final synthetic $linkRange$inlined:Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

.field final synthetic $newText:Ljava/lang/String;

.field final synthetic $start:I

.field final synthetic this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

.field final synthetic this$0$inline_fun:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;


# direct methods
.method public constructor <init>(Landroid/text/Editable;IILjava/lang/String;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/swmansion/enriched/markdown/input/model/FormattingRange;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$deleteLinkBeforeCursor$$inlined$replaceTextInRange$1;->$editable:Landroid/text/Editable;

    .line 2
    .line 3
    iput p2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$deleteLinkBeforeCursor$$inlined$replaceTextInRange$1;->$start:I

    .line 4
    .line 5
    iput p3, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$deleteLinkBeforeCursor$$inlined$replaceTextInRange$1;->$end:I

    .line 6
    .line 7
    iput-object p4, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$deleteLinkBeforeCursor$$inlined$replaceTextInRange$1;->$newText:Ljava/lang/String;

    .line 8
    .line 9
    iput-object p5, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$deleteLinkBeforeCursor$$inlined$replaceTextInRange$1;->this$0$inline_fun:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 10
    .line 11
    iput-object p6, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$deleteLinkBeforeCursor$$inlined$replaceTextInRange$1;->this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 12
    .line 13
    iput-object p7, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$deleteLinkBeforeCursor$$inlined$replaceTextInRange$1;->$linkRange$inlined:Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 14
    .line 15
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 16
    .line 17
    .line 18
    return-void
.end method


# virtual methods
.method public bridge synthetic invoke()Ljava/lang/Object;
    .locals 0

    .line 74
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$deleteLinkBeforeCursor$$inlined$replaceTextInRange$1;->invoke()V

    sget-object p0, Ln13;->a:Ln13;

    return-object p0
.end method

.method public final invoke()V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$deleteLinkBeforeCursor$$inlined$replaceTextInRange$1;->$editable:Landroid/text/Editable;

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$deleteLinkBeforeCursor$$inlined$replaceTextInRange$1;->$start:I

    .line 4
    .line 5
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$deleteLinkBeforeCursor$$inlined$replaceTextInRange$1;->$end:I

    .line 6
    .line 7
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$deleteLinkBeforeCursor$$inlined$replaceTextInRange$1;->$newText:Ljava/lang/String;

    .line 8
    .line 9
    invoke-interface {v0, v1, v2, v3}, Landroid/text/Editable;->replace(IILjava/lang/CharSequence;)Landroid/text/Editable;

    .line 10
    .line 11
    .line 12
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$deleteLinkBeforeCursor$$inlined$replaceTextInRange$1;->this$0$inline_fun:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 13
    .line 14
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$deleteLinkBeforeCursor$$inlined$replaceTextInRange$1;->$start:I

    .line 15
    .line 16
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$deleteLinkBeforeCursor$$inlined$replaceTextInRange$1;->$end:I

    .line 17
    .line 18
    sub-int/2addr v2, v1

    .line 19
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$deleteLinkBeforeCursor$$inlined$replaceTextInRange$1;->$newText:Ljava/lang/String;

    .line 20
    .line 21
    invoke-virtual {v3}, Ljava/lang/String;->length()I

    .line 22
    .line 23
    .line 24
    move-result v3

    .line 25
    invoke-static {v0, v1, v2, v3}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$adjustStoresForEdit(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;III)V

    .line 26
    .line 27
    .line 28
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$deleteLinkBeforeCursor$$inlined$replaceTextInRange$1;->$editable:Landroid/text/Editable;

    .line 29
    .line 30
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$deleteLinkBeforeCursor$$inlined$replaceTextInRange$1;->this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 31
    .line 32
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$deleteLinkBeforeCursor$$inlined$replaceTextInRange$1;->$linkRange$inlined:Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 33
    .line 34
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getStart()I

    .line 35
    .line 36
    .line 37
    move-result v2

    .line 38
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 39
    .line 40
    .line 41
    move-result v0

    .line 42
    if-le v2, v0, :cond_0

    .line 43
    .line 44
    move v2, v0

    .line 45
    :cond_0
    invoke-virtual {v1, v2}, Landroid/widget/EditText;->setSelection(I)V

    .line 46
    .line 47
    .line 48
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$deleteLinkBeforeCursor$$inlined$replaceTextInRange$1;->this$0$inline_fun:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 49
    .line 50
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$deleteLinkBeforeCursor$$inlined$replaceTextInRange$1;->$editable:Landroid/text/Editable;

    .line 51
    .line 52
    invoke-virtual {v1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object v1

    .line 56
    invoke-static {v0, v1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$setLastProcessedText$p(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;)V

    .line 57
    .line 58
    .line 59
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$deleteLinkBeforeCursor$$inlined$replaceTextInRange$1;->this$0$inline_fun:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 60
    .line 61
    invoke-static {v0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$applyFormattingAndEmit(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 62
    .line 63
    .line 64
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$deleteLinkBeforeCursor$$inlined$replaceTextInRange$1;->this$0$inline_fun:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 65
    .line 66
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getEventEmitter()Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

    .line 67
    .line 68
    .line 69
    move-result-object p0

    .line 70
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->emitChangeText()V

    .line 71
    .line 72
    .line 73
    return-void
.end method
