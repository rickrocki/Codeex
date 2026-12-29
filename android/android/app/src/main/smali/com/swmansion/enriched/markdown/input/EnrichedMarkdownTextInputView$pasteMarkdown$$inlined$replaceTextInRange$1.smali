.class final Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->pasteMarkdown(Ljava/lang/String;)V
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
.field final synthetic $contentStart$inlined:I

.field final synthetic $editable:Landroid/text/Editable;

.field final synthetic $end:I

.field final synthetic $newText:Ljava/lang/String;

.field final synthetic $parsed$inlined:Lcom/swmansion/enriched/markdown/input/formatting/ParseResult;

.field final synthetic $plainText$inlined:Ljava/lang/String;

.field final synthetic $selStart$inlined:I

.field final synthetic $start:I

.field final synthetic this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

.field final synthetic this$0$inline_fun:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;


# direct methods
.method public constructor <init>(Landroid/text/Editable;IILjava/lang/String;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/swmansion/enriched/markdown/input/formatting/ParseResult;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;IILjava/lang/String;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->$editable:Landroid/text/Editable;

    .line 2
    .line 3
    iput p2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->$start:I

    .line 4
    .line 5
    iput p3, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->$end:I

    .line 6
    .line 7
    iput-object p4, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->$newText:Ljava/lang/String;

    .line 8
    .line 9
    iput-object p5, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->this$0$inline_fun:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 10
    .line 11
    iput-object p6, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->$parsed$inlined:Lcom/swmansion/enriched/markdown/input/formatting/ParseResult;

    .line 12
    .line 13
    iput-object p7, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 14
    .line 15
    iput p8, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->$contentStart$inlined:I

    .line 16
    .line 17
    iput p9, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->$selStart$inlined:I

    .line 18
    .line 19
    iput-object p10, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->$plainText$inlined:Ljava/lang/String;

    .line 20
    .line 21
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 22
    .line 23
    .line 24
    return-void
.end method


# virtual methods
.method public bridge synthetic invoke()Ljava/lang/Object;
    .locals 0

    .line 206
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->invoke()V

    sget-object p0, Ln13;->a:Ln13;

    return-object p0
.end method

.method public final invoke()V
    .locals 10

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->$editable:Landroid/text/Editable;

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->$start:I

    .line 4
    .line 5
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->$end:I

    .line 6
    .line 7
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->$newText:Ljava/lang/String;

    .line 8
    .line 9
    invoke-interface {v0, v1, v2, v3}, Landroid/text/Editable;->replace(IILjava/lang/CharSequence;)Landroid/text/Editable;

    .line 10
    .line 11
    .line 12
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->this$0$inline_fun:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 13
    .line 14
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->$start:I

    .line 15
    .line 16
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->$end:I

    .line 17
    .line 18
    sub-int/2addr v2, v1

    .line 19
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->$newText:Ljava/lang/String;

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
    iget-object v9, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->$editable:Landroid/text/Editable;

    .line 29
    .line 30
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->$parsed$inlined:Lcom/swmansion/enriched/markdown/input/formatting/ParseResult;

    .line 31
    .line 32
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/formatting/ParseResult;->getFormattingRanges()Ljava/util/List;

    .line 33
    .line 34
    .line 35
    move-result-object v0

    .line 36
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 37
    .line 38
    .line 39
    move-result-object v0

    .line 40
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 41
    .line 42
    .line 43
    move-result v1

    .line 44
    if-eqz v1, :cond_0

    .line 45
    .line 46
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object v1

    .line 50
    check-cast v1, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 51
    .line 52
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 53
    .line 54
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getFormattingStore()Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 55
    .line 56
    .line 57
    move-result-object v2

    .line 58
    new-instance v3, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 59
    .line 60
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getType()Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 61
    .line 62
    .line 63
    move-result-object v4

    .line 64
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getStart()I

    .line 65
    .line 66
    .line 67
    move-result v5

    .line 68
    iget v6, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->$contentStart$inlined:I

    .line 69
    .line 70
    add-int/2addr v5, v6

    .line 71
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getEnd()I

    .line 72
    .line 73
    .line 74
    move-result v6

    .line 75
    iget v7, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->$contentStart$inlined:I

    .line 76
    .line 77
    add-int/2addr v6, v7

    .line 78
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getUrl()Ljava/lang/String;

    .line 79
    .line 80
    .line 81
    move-result-object v1

    .line 82
    invoke-direct {v3, v4, v5, v6, v1}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;-><init>(Lcom/swmansion/enriched/markdown/input/model/StyleType;IILjava/lang/String;)V

    .line 83
    .line 84
    .line 85
    invoke-virtual {v2, v3}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->addRange(Lcom/swmansion/enriched/markdown/input/model/FormattingRange;)V

    .line 86
    .line 87
    .line 88
    goto :goto_0

    .line 89
    :cond_0
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->$parsed$inlined:Lcom/swmansion/enriched/markdown/input/formatting/ParseResult;

    .line 90
    .line 91
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/formatting/ParseResult;->getBlockRanges()Ljava/util/List;

    .line 92
    .line 93
    .line 94
    move-result-object v0

    .line 95
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 96
    .line 97
    .line 98
    move-result-object v0

    .line 99
    :goto_1
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 100
    .line 101
    .line 102
    move-result v1

    .line 103
    if-eqz v1, :cond_1

    .line 104
    .line 105
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 106
    .line 107
    .line 108
    move-result-object v1

    .line 109
    check-cast v1, Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 110
    .line 111
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 112
    .line 113
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getBlockStore()Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 114
    .line 115
    .line 116
    move-result-object v4

    .line 117
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getType()Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 118
    .line 119
    .line 120
    move-result-object v5

    .line 121
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getLevel()I

    .line 122
    .line 123
    .line 124
    move-result v6

    .line 125
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 126
    .line 127
    .line 128
    move-result v2

    .line 129
    iget v3, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->$contentStart$inlined:I

    .line 130
    .line 131
    add-int v7, v2, v3

    .line 132
    .line 133
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getEnd()I

    .line 134
    .line 135
    .line 136
    move-result v1

    .line 137
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->$contentStart$inlined:I

    .line 138
    .line 139
    add-int v8, v1, v2

    .line 140
    .line 141
    invoke-virtual/range {v4 .. v9}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->setBlock(Lcom/swmansion/enriched/markdown/input/model/BlockType;IIILjava/lang/CharSequence;)V

    .line 142
    .line 143
    .line 144
    goto :goto_1

    .line 145
    :cond_1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 146
    .line 147
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->$selStart$inlined:I

    .line 148
    .line 149
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->$plainText$inlined:Ljava/lang/String;

    .line 150
    .line 151
    invoke-virtual {v2}, Ljava/lang/String;->length()I

    .line 152
    .line 153
    .line 154
    move-result v2

    .line 155
    add-int/2addr v2, v1

    .line 156
    invoke-virtual {v0, v2}, Landroid/widget/EditText;->setSelection(I)V

    .line 157
    .line 158
    .line 159
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 160
    .line 161
    invoke-static {v0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$getDetectorPipeline$p(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)Lcom/swmansion/enriched/markdown/input/detection/DetectorPipeline;

    .line 162
    .line 163
    .line 164
    move-result-object v0

    .line 165
    invoke-virtual {v9}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 166
    .line 167
    .line 168
    move-result-object v1

    .line 169
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->$selStart$inlined:I

    .line 170
    .line 171
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->$plainText$inlined:Ljava/lang/String;

    .line 172
    .line 173
    invoke-virtual {v3}, Ljava/lang/String;->length()I

    .line 174
    .line 175
    .line 176
    move-result v3

    .line 177
    invoke-virtual {v0, v9, v1, v2, v3}, Lcom/swmansion/enriched/markdown/input/detection/DetectorPipeline;->processTextChange(Landroid/text/Spannable;Ljava/lang/String;II)V

    .line 178
    .line 179
    .line 180
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->this$0$inline_fun:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 181
    .line 182
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->$editable:Landroid/text/Editable;

    .line 183
    .line 184
    invoke-virtual {v1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 185
    .line 186
    .line 187
    move-result-object v1

    .line 188
    invoke-static {v0, v1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$setLastProcessedText$p(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;)V

    .line 189
    .line 190
    .line 191
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->this$0$inline_fun:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 192
    .line 193
    invoke-static {v0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$applyFormattingAndEmit(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 194
    .line 195
    .line 196
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;->this$0$inline_fun:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 197
    .line 198
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getEventEmitter()Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

    .line 199
    .line 200
    .line 201
    move-result-object p0

    .line 202
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->emitChangeText()V

    .line 203
    .line 204
    .line 205
    return-void
.end method
