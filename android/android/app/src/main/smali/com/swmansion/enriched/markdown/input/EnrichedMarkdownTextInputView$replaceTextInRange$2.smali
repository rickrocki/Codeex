.class final Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$replaceTextInRange$2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->replaceTextInRange(IILjava/lang/String;Lkotlin/jvm/functions/Function1;)V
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

.field final synthetic $newText:Ljava/lang/String;

.field final synthetic $postAdjust:Lkotlin/jvm/functions/Function1;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/jvm/functions/Function1;"
        }
    .end annotation
.end field

.field final synthetic $start:I

.field final synthetic this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;


# direct methods
.method public constructor <init>(Landroid/text/Editable;IILjava/lang/String;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lkotlin/jvm/functions/Function1;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/text/Editable;",
            "II",
            "Ljava/lang/String;",
            "Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$replaceTextInRange$2;->$editable:Landroid/text/Editable;

    .line 2
    .line 3
    iput p2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$replaceTextInRange$2;->$start:I

    .line 4
    .line 5
    iput p3, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$replaceTextInRange$2;->$end:I

    .line 6
    .line 7
    iput-object p4, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$replaceTextInRange$2;->$newText:Ljava/lang/String;

    .line 8
    .line 9
    iput-object p5, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$replaceTextInRange$2;->this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 10
    .line 11
    iput-object p6, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$replaceTextInRange$2;->$postAdjust:Lkotlin/jvm/functions/Function1;

    .line 12
    .line 13
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    return-void
.end method


# virtual methods
.method public bridge synthetic invoke()Ljava/lang/Object;
    .locals 0

    .line 61
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$replaceTextInRange$2;->invoke()V

    sget-object p0, Ln13;->a:Ln13;

    return-object p0
.end method

.method public final invoke()V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$replaceTextInRange$2;->$editable:Landroid/text/Editable;

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$replaceTextInRange$2;->$start:I

    .line 4
    .line 5
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$replaceTextInRange$2;->$end:I

    .line 6
    .line 7
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$replaceTextInRange$2;->$newText:Ljava/lang/String;

    .line 8
    .line 9
    invoke-interface {v0, v1, v2, v3}, Landroid/text/Editable;->replace(IILjava/lang/CharSequence;)Landroid/text/Editable;

    .line 10
    .line 11
    .line 12
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$replaceTextInRange$2;->this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 13
    .line 14
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$replaceTextInRange$2;->$start:I

    .line 15
    .line 16
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$replaceTextInRange$2;->$end:I

    .line 17
    .line 18
    sub-int/2addr v2, v1

    .line 19
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$replaceTextInRange$2;->$newText:Ljava/lang/String;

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
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$replaceTextInRange$2;->$postAdjust:Lkotlin/jvm/functions/Function1;

    .line 29
    .line 30
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$replaceTextInRange$2;->$editable:Landroid/text/Editable;

    .line 31
    .line 32
    invoke-interface {v0, v1}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$replaceTextInRange$2;->this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 36
    .line 37
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$replaceTextInRange$2;->$editable:Landroid/text/Editable;

    .line 38
    .line 39
    invoke-virtual {v1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object v1

    .line 43
    invoke-static {v0, v1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$setLastProcessedText$p(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;)V

    .line 44
    .line 45
    .line 46
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$replaceTextInRange$2;->this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 47
    .line 48
    invoke-static {v0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$applyFormattingAndEmit(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 49
    .line 50
    .line 51
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$replaceTextInRange$2;->this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 52
    .line 53
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getEventEmitter()Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

    .line 54
    .line 55
    .line 56
    move-result-object p0

    .line 57
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->emitChangeText()V

    .line 58
    .line 59
    .line 60
    return-void
.end method
