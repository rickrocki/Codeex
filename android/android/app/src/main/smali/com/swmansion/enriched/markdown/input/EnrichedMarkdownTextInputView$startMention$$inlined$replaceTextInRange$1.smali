.class final Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$startMention$$inlined$replaceTextInRange$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->startMention(Ljava/lang/String;)V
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

.field final synthetic $indicator$inlined:Ljava/lang/String;

.field final synthetic $newText:Ljava/lang/String;

.field final synthetic $selStart$inlined:I

.field final synthetic $start:I

.field final synthetic this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

.field final synthetic this$0$inline_fun:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;


# direct methods
.method public constructor <init>(Landroid/text/Editable;IILjava/lang/String;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;ILjava/lang/String;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$startMention$$inlined$replaceTextInRange$1;->$editable:Landroid/text/Editable;

    .line 2
    .line 3
    iput p2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$startMention$$inlined$replaceTextInRange$1;->$start:I

    .line 4
    .line 5
    iput p3, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$startMention$$inlined$replaceTextInRange$1;->$end:I

    .line 6
    .line 7
    iput-object p4, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$startMention$$inlined$replaceTextInRange$1;->$newText:Ljava/lang/String;

    .line 8
    .line 9
    iput-object p5, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$startMention$$inlined$replaceTextInRange$1;->this$0$inline_fun:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 10
    .line 11
    iput-object p6, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$startMention$$inlined$replaceTextInRange$1;->this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 12
    .line 13
    iput p7, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$startMention$$inlined$replaceTextInRange$1;->$selStart$inlined:I

    .line 14
    .line 15
    iput-object p8, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$startMention$$inlined$replaceTextInRange$1;->$indicator$inlined:Ljava/lang/String;

    .line 16
    .line 17
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 18
    .line 19
    .line 20
    return-void
.end method


# virtual methods
.method public bridge synthetic invoke()Ljava/lang/Object;
    .locals 0

    .line 68
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$startMention$$inlined$replaceTextInRange$1;->invoke()V

    sget-object p0, Ln13;->a:Ln13;

    return-object p0
.end method

.method public final invoke()V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$startMention$$inlined$replaceTextInRange$1;->$editable:Landroid/text/Editable;

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$startMention$$inlined$replaceTextInRange$1;->$start:I

    .line 4
    .line 5
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$startMention$$inlined$replaceTextInRange$1;->$end:I

    .line 6
    .line 7
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$startMention$$inlined$replaceTextInRange$1;->$newText:Ljava/lang/String;

    .line 8
    .line 9
    invoke-interface {v0, v1, v2, v3}, Landroid/text/Editable;->replace(IILjava/lang/CharSequence;)Landroid/text/Editable;

    .line 10
    .line 11
    .line 12
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$startMention$$inlined$replaceTextInRange$1;->this$0$inline_fun:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 13
    .line 14
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$startMention$$inlined$replaceTextInRange$1;->$start:I

    .line 15
    .line 16
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$startMention$$inlined$replaceTextInRange$1;->$end:I

    .line 17
    .line 18
    sub-int/2addr v2, v1

    .line 19
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$startMention$$inlined$replaceTextInRange$1;->$newText:Ljava/lang/String;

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
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$startMention$$inlined$replaceTextInRange$1;->this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 29
    .line 30
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$startMention$$inlined$replaceTextInRange$1;->$selStart$inlined:I

    .line 31
    .line 32
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$startMention$$inlined$replaceTextInRange$1;->$indicator$inlined:Ljava/lang/String;

    .line 33
    .line 34
    invoke-virtual {v2}, Ljava/lang/String;->length()I

    .line 35
    .line 36
    .line 37
    move-result v2

    .line 38
    add-int/2addr v2, v1

    .line 39
    invoke-virtual {v0, v2}, Landroid/widget/EditText;->setSelection(I)V

    .line 40
    .line 41
    .line 42
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$startMention$$inlined$replaceTextInRange$1;->this$0$inline_fun:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 43
    .line 44
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$startMention$$inlined$replaceTextInRange$1;->$editable:Landroid/text/Editable;

    .line 45
    .line 46
    invoke-virtual {v1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object v1

    .line 50
    invoke-static {v0, v1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$setLastProcessedText$p(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;)V

    .line 51
    .line 52
    .line 53
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$startMention$$inlined$replaceTextInRange$1;->this$0$inline_fun:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 54
    .line 55
    invoke-static {v0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$applyFormattingAndEmit(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 56
    .line 57
    .line 58
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$startMention$$inlined$replaceTextInRange$1;->this$0$inline_fun:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 59
    .line 60
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getEventEmitter()Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

    .line 61
    .line 62
    .line 63
    move-result-object p0

    .line 64
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->emitChangeText()V

    .line 65
    .line 66
    .line 67
    return-void
.end method
