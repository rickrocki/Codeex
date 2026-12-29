.class final Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->insertMention(Ljava/lang/String;Ljava/lang/String;)V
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

.field final synthetic $linkEnd$inlined:I

.field final synthetic $newText:Ljava/lang/String;

.field final synthetic $replacement$inlined:Ljava/lang/String;

.field final synthetic $start:I

.field final synthetic $start$inlined:I

.field final synthetic $url$inlined:Ljava/lang/String;

.field final synthetic this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

.field final synthetic this$0$inline_fun:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;


# direct methods
.method public constructor <init>(Landroid/text/Editable;IILjava/lang/String;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;IILjava/lang/String;Ljava/lang/String;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->$editable:Landroid/text/Editable;

    .line 2
    .line 3
    iput p2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->$start:I

    .line 4
    .line 5
    iput p3, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->$end:I

    .line 6
    .line 7
    iput-object p4, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->$newText:Ljava/lang/String;

    .line 8
    .line 9
    iput-object p5, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->this$0$inline_fun:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 10
    .line 11
    iput-object p6, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 12
    .line 13
    iput-object p7, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->$url$inlined:Ljava/lang/String;

    .line 14
    .line 15
    iput p8, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->$start$inlined:I

    .line 16
    .line 17
    iput p9, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->$linkEnd$inlined:I

    .line 18
    .line 19
    iput-object p10, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->$indicator$inlined:Ljava/lang/String;

    .line 20
    .line 21
    iput-object p11, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->$replacement$inlined:Ljava/lang/String;

    .line 22
    .line 23
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 24
    .line 25
    .line 26
    return-void
.end method


# virtual methods
.method public bridge synthetic invoke()Ljava/lang/Object;
    .locals 0

    .line 103
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->invoke()V

    sget-object p0, Ln13;->a:Ln13;

    return-object p0
.end method

.method public final invoke()V
    .locals 6

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->$editable:Landroid/text/Editable;

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->$start:I

    .line 4
    .line 5
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->$end:I

    .line 6
    .line 7
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->$newText:Ljava/lang/String;

    .line 8
    .line 9
    invoke-interface {v0, v1, v2, v3}, Landroid/text/Editable;->replace(IILjava/lang/CharSequence;)Landroid/text/Editable;

    .line 10
    .line 11
    .line 12
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->this$0$inline_fun:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 13
    .line 14
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->$start:I

    .line 15
    .line 16
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->$end:I

    .line 17
    .line 18
    sub-int/2addr v2, v1

    .line 19
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->$newText:Ljava/lang/String;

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
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->$editable:Landroid/text/Editable;

    .line 29
    .line 30
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 31
    .line 32
    invoke-static {v1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$getLinkCoordinator$p(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)Lcom/swmansion/enriched/markdown/input/editing/LinkCoordinator;

    .line 33
    .line 34
    .line 35
    move-result-object v1

    .line 36
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->$url$inlined:Ljava/lang/String;

    .line 37
    .line 38
    iget v3, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->$start$inlined:I

    .line 39
    .line 40
    iget v4, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->$linkEnd$inlined:I

    .line 41
    .line 42
    invoke-virtual {v1, v2, v3, v4, v0}, Lcom/swmansion/enriched/markdown/input/editing/LinkCoordinator;->addLink(Ljava/lang/String;IILandroid/text/Spannable;)V

    .line 43
    .line 44
    .line 45
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 46
    .line 47
    invoke-static {v0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$getMentionCoordinator$p(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;

    .line 48
    .line 49
    .line 50
    move-result-object v1

    .line 51
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->$indicator$inlined:Ljava/lang/String;

    .line 52
    .line 53
    const/4 v3, 0x1

    .line 54
    const/4 v4, 0x0

    .line 55
    const/4 v5, 0x0

    .line 56
    invoke-static {v1, v5, v2, v3, v4}, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->clear$default(Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;ZLjava/lang/String;ILjava/lang/Object;)Ljava/util/List;

    .line 57
    .line 58
    .line 59
    move-result-object v1

    .line 60
    invoke-static {v0, v1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$dispatchMentionEvents(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/util/List;)V

    .line 61
    .line 62
    .line 63
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 64
    .line 65
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->$start$inlined:I

    .line 66
    .line 67
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->$replacement$inlined:Ljava/lang/String;

    .line 68
    .line 69
    invoke-virtual {v2}, Ljava/lang/String;->length()I

    .line 70
    .line 71
    .line 72
    move-result v2

    .line 73
    add-int/2addr v2, v1

    .line 74
    invoke-virtual {v0, v2}, Landroid/widget/EditText;->setSelection(I)V

    .line 75
    .line 76
    .line 77
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->this$0$inline_fun:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 78
    .line 79
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->$editable:Landroid/text/Editable;

    .line 80
    .line 81
    invoke-virtual {v1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 82
    .line 83
    .line 84
    move-result-object v1

    .line 85
    invoke-static {v0, v1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$setLastProcessedText$p(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;)V

    .line 86
    .line 87
    .line 88
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->this$0$inline_fun:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 89
    .line 90
    invoke-static {v0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$applyFormattingAndEmit(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 91
    .line 92
    .line 93
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;->this$0$inline_fun:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 94
    .line 95
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getEventEmitter()Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

    .line 96
    .line 97
    .line 98
    move-result-object p0

    .line 99
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->emitChangeText()V

    .line 100
    .line 101
    .line 102
    return-void
.end method
