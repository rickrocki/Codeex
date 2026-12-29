.class public final Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

.field private final detectorPipeline:Lcom/swmansion/enriched/markdown/input/detection/DetectorPipeline;

.field private final eventEmitter:Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

.field private final formatter:Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

.field private final formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

.field private final host:Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;Lcom/swmansion/enriched/markdown/input/detection/DetectorPipeline;Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;)V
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
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 20
    .line 21
    .line 22
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 23
    .line 24
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 25
    .line 26
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->formatter:Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 27
    .line 28
    iput-object p4, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->detectorPipeline:Lcom/swmansion/enriched/markdown/input/detection/DetectorPipeline;

    .line 29
    .line 30
    iput-object p5, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->eventEmitter:Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

    .line 31
    .line 32
    iput-object p6, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->host:Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;

    .line 33
    .line 34
    return-void
.end method

.method public static synthetic a(Landroid/text/Editable;Lnc2;I)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->convertMarkdownShortcut$lambda$2(Landroid/text/Editable;Lnc2;I)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final adjustStores(Lcom/swmansion/enriched/markdown/input/editing/EditContext;)V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 2
    .line 3
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getEditStart()I

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getDeletedLength()I

    .line 8
    .line 9
    .line 10
    move-result v2

    .line 11
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getInsertedLength()I

    .line 12
    .line 13
    .line 14
    move-result v3

    .line 15
    invoke-virtual {v0, v1, v2, v3}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->adjustForEdit(III)V

    .line 16
    .line 17
    .line 18
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 19
    .line 20
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getEditStart()I

    .line 21
    .line 22
    .line 23
    move-result v0

    .line 24
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getDeletedLength()I

    .line 25
    .line 26
    .line 27
    move-result v1

    .line 28
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getInsertedLength()I

    .line 29
    .line 30
    .line 31
    move-result p1

    .line 32
    invoke-virtual {p0, v0, v1, p1}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->adjustForEdit(III)V

    .line 33
    .line 34
    .line 35
    return-void
.end method

.method private final applyBlockFormatting(ZII)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->host:Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;

    .line 2
    .line 3
    invoke-interface {v0}, Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;->getEditable()Landroid/text/Editable;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    if-eqz p1, :cond_1

    .line 11
    .line 12
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->formatter:Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 13
    .line 14
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 15
    .line 16
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->getAllRanges()Ljava/util/List;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    invoke-virtual {p1, v0, p0}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->applyBlockFormatting(Landroid/text/Spannable;Ljava/util/List;)V

    .line 21
    .line 22
    .line 23
    return-void

    .line 24
    :cond_1
    invoke-direct {p0, v0, p2, p3}, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->applyBlockFormattingScopedToEdit(Landroid/text/Editable;II)V

    .line 25
    .line 26
    .line 27
    return-void
.end method

.method private final applyBlockFormattingScopedToEdit(Landroid/text/Editable;II)V
    .locals 3

    .line 1
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x0

    .line 6
    invoke-static {p2, v1, v0}, Lhw3;->c(III)I

    .line 7
    .line 8
    .line 9
    move-result v1

    .line 10
    add-int/2addr p2, p3

    .line 11
    invoke-static {p2, v1, v0}, Lhw3;->c(III)I

    .line 12
    .line 13
    .line 14
    move-result p2

    .line 15
    :goto_0
    const/16 p3, 0xa

    .line 16
    .line 17
    if-lez v1, :cond_0

    .line 18
    .line 19
    add-int/lit8 v2, v1, -0x1

    .line 20
    .line 21
    invoke-interface {p1, v2}, Ljava/lang/CharSequence;->charAt(I)C

    .line 22
    .line 23
    .line 24
    move-result v2

    .line 25
    if-eq v2, p3, :cond_0

    .line 26
    .line 27
    add-int/lit8 v1, v1, -0x1

    .line 28
    .line 29
    goto :goto_0

    .line 30
    :cond_0
    :goto_1
    if-ge p2, v0, :cond_1

    .line 31
    .line 32
    invoke-interface {p1, p2}, Ljava/lang/CharSequence;->charAt(I)C

    .line 33
    .line 34
    .line 35
    move-result v2

    .line 36
    if-eq v2, p3, :cond_1

    .line 37
    .line 38
    add-int/lit8 p2, p2, 0x1

    .line 39
    .line 40
    goto :goto_1

    .line 41
    :cond_1
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->formatter:Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 42
    .line 43
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 44
    .line 45
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->getAllRanges()Ljava/util/List;

    .line 46
    .line 47
    .line 48
    move-result-object p0

    .line 49
    invoke-virtual {p3, p1, p0, v1, p2}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->applyBlockFormatting(Landroid/text/Spannable;Ljava/util/List;II)V

    .line 50
    .line 51
    .line 52
    return-void
.end method

.method private final applyInlineFormatting()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->host:Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;

    .line 2
    .line 3
    invoke-interface {v0}, Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;->getEditable()Landroid/text/Editable;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->formatter:Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 11
    .line 12
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 13
    .line 14
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->getAllRanges()Ljava/util/List;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    invoke-virtual {v1, v0, p0}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->applyFormatting(Landroid/text/Spannable;Ljava/util/List;)V

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method private final applyPendingStyles(Lcom/swmansion/enriched/markdown/input/editing/EditContext;)V
    .locals 9

    .line 1
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getInsertedLength()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_5

    .line 6
    .line 7
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getPendingStyles()Ljava/util/Set;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    invoke-interface {v0}, Ljava/util/Set;->isEmpty()Z

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    if-eqz v0, :cond_0

    .line 16
    .line 17
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getPendingStyleRemovals()Ljava/util/Set;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    invoke-interface {v0}, Ljava/util/Set;->isEmpty()Z

    .line 22
    .line 23
    .line 24
    move-result v0

    .line 25
    if-nez v0, :cond_5

    .line 26
    .line 27
    :cond_0
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getPreEditSelectionStart()I

    .line 28
    .line 29
    .line 30
    move-result v0

    .line 31
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getPreEditSelectionEnd()I

    .line 32
    .line 33
    .line 34
    move-result v1

    .line 35
    if-eq v0, v1, :cond_1

    .line 36
    .line 37
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getPreEditSelectionStart()I

    .line 38
    .line 39
    .line 40
    move-result v0

    .line 41
    :goto_0
    move v3, v0

    .line 42
    goto :goto_1

    .line 43
    :cond_1
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getEditStart()I

    .line 44
    .line 45
    .line 46
    move-result v0

    .line 47
    goto :goto_0

    .line 48
    :goto_1
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getInsertedLength()I

    .line 49
    .line 50
    .line 51
    move-result v0

    .line 52
    add-int v4, v0, v3

    .line 53
    .line 54
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->host:Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;

    .line 55
    .line 56
    invoke-interface {v0}, Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;->getEditable()Landroid/text/Editable;

    .line 57
    .line 58
    .line 59
    move-result-object v0

    .line 60
    if-eqz v0, :cond_4

    .line 61
    .line 62
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 63
    .line 64
    .line 65
    move-result v1

    .line 66
    if-gt v4, v1, :cond_4

    .line 67
    .line 68
    invoke-static {v3, v4}, Lhw3;->i(II)Lof1;

    .line 69
    .line 70
    .line 71
    move-result-object v1

    .line 72
    instance-of v2, v1, Ljava/util/Collection;

    .line 73
    .line 74
    if-eqz v2, :cond_2

    .line 75
    .line 76
    move-object v2, v1

    .line 77
    check-cast v2, Ljava/util/Collection;

    .line 78
    .line 79
    invoke-interface {v2}, Ljava/util/Collection;->isEmpty()Z

    .line 80
    .line 81
    .line 82
    move-result v2

    .line 83
    if-nez v2, :cond_4

    .line 84
    .line 85
    :cond_2
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 86
    .line 87
    .line 88
    move-result-object v1

    .line 89
    :cond_3
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 90
    .line 91
    .line 92
    move-result v2

    .line 93
    if-eqz v2, :cond_4

    .line 94
    .line 95
    move-object v2, v1

    .line 96
    check-cast v2, Lnf1;

    .line 97
    .line 98
    invoke-virtual {v2}, Lnf1;->nextInt()I

    .line 99
    .line 100
    .line 101
    move-result v2

    .line 102
    invoke-interface {v0, v2}, Ljava/lang/CharSequence;->charAt(I)C

    .line 103
    .line 104
    .line 105
    move-result v2

    .line 106
    invoke-static {v2}, Lcom/swmansion/enriched/markdown/input/editing/EditPipelineKt;->isLineBreak(C)Z

    .line 107
    .line 108
    .line 109
    move-result v2

    .line 110
    if-nez v2, :cond_3

    .line 111
    .line 112
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getPendingStyles()Ljava/util/Set;

    .line 113
    .line 114
    .line 115
    move-result-object v0

    .line 116
    invoke-interface {v0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 117
    .line 118
    .line 119
    move-result-object v0

    .line 120
    :goto_2
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 121
    .line 122
    .line 123
    move-result v1

    .line 124
    if-eqz v1, :cond_4

    .line 125
    .line 126
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 127
    .line 128
    .line 129
    move-result-object v1

    .line 130
    move-object v2, v1

    .line 131
    check-cast v2, Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 132
    .line 133
    iget-object v8, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 134
    .line 135
    new-instance v1, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 136
    .line 137
    const/16 v6, 0x8

    .line 138
    .line 139
    const/4 v7, 0x0

    .line 140
    const/4 v5, 0x0

    .line 141
    invoke-direct/range {v1 .. v7}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;-><init>(Lcom/swmansion/enriched/markdown/input/model/StyleType;IILjava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 142
    .line 143
    .line 144
    invoke-virtual {v8, v1}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->addRange(Lcom/swmansion/enriched/markdown/input/model/FormattingRange;)V

    .line 145
    .line 146
    .line 147
    goto :goto_2

    .line 148
    :cond_4
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getPendingStyleRemovals()Ljava/util/Set;

    .line 149
    .line 150
    .line 151
    move-result-object p1

    .line 152
    invoke-interface {p1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 153
    .line 154
    .line 155
    move-result-object p1

    .line 156
    :goto_3
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 157
    .line 158
    .line 159
    move-result v0

    .line 160
    if-eqz v0, :cond_5

    .line 161
    .line 162
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 163
    .line 164
    .line 165
    move-result-object v0

    .line 166
    check-cast v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 167
    .line 168
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 169
    .line 170
    invoke-virtual {v1, v0, v3, v4}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->removeType(Lcom/swmansion/enriched/markdown/input/model/StyleType;II)V

    .line 171
    .line 172
    .line 173
    goto :goto_3

    .line 174
    :cond_5
    return-void
.end method

.method public static synthetic b(Landroid/text/Editable;I)Z
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->convertMarkdownShortcut$lambda$0(Landroid/text/Editable;I)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static synthetic c(Landroid/text/Editable;Lcom/swmansion/enriched/markdown/input/editing/EditContext;I)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->continueBlocks$lambda$3(Landroid/text/Editable;Lcom/swmansion/enriched/markdown/input/editing/EditContext;I)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final continueBlocks(Lcom/swmansion/enriched/markdown/input/editing/EditContext;)Ljava/lang/Integer;
    .locals 13

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->host:Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;

    .line 2
    .line 3
    invoke-interface {v0}, Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;->getEditable()Landroid/text/Editable;

    .line 4
    .line 5
    .line 6
    move-result-object v6

    .line 7
    const/4 v0, 0x0

    .line 8
    if-eqz v6, :cond_e

    .line 9
    .line 10
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getDeletedLength()I

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    if-nez v1, :cond_e

    .line 15
    .line 16
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getInsertedLength()I

    .line 17
    .line 18
    .line 19
    move-result v1

    .line 20
    if-lez v1, :cond_e

    .line 21
    .line 22
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getEditStart()I

    .line 23
    .line 24
    .line 25
    move-result v1

    .line 26
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getInsertedLength()I

    .line 27
    .line 28
    .line 29
    move-result v2

    .line 30
    add-int/2addr v2, v1

    .line 31
    invoke-interface {v6}, Ljava/lang/CharSequence;->length()I

    .line 32
    .line 33
    .line 34
    move-result v1

    .line 35
    if-le v2, v1, :cond_0

    .line 36
    .line 37
    move v2, v1

    .line 38
    :cond_0
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getEditStart()I

    .line 39
    .line 40
    .line 41
    move-result v1

    .line 42
    invoke-static {v1, v2}, Lhw3;->i(II)Lof1;

    .line 43
    .line 44
    .line 45
    move-result-object v1

    .line 46
    instance-of v2, v1, Ljava/util/Collection;

    .line 47
    .line 48
    if-eqz v2, :cond_1

    .line 49
    .line 50
    move-object v2, v1

    .line 51
    check-cast v2, Ljava/util/Collection;

    .line 52
    .line 53
    invoke-interface {v2}, Ljava/util/Collection;->isEmpty()Z

    .line 54
    .line 55
    .line 56
    move-result v2

    .line 57
    if-nez v2, :cond_e

    .line 58
    .line 59
    :cond_1
    invoke-virtual {v1}, Lmf1;->iterator()Ljava/util/Iterator;

    .line 60
    .line 61
    .line 62
    move-result-object v1

    .line 63
    :cond_2
    move-object v2, v1

    .line 64
    check-cast v2, Lnf1;

    .line 65
    .line 66
    iget-boolean v3, v2, Lnf1;->Y:Z

    .line 67
    .line 68
    if-eqz v3, :cond_e

    .line 69
    .line 70
    invoke-virtual {v2}, Lnf1;->nextInt()I

    .line 71
    .line 72
    .line 73
    move-result v2

    .line 74
    invoke-interface {v6, v2}, Ljava/lang/CharSequence;->charAt(I)C

    .line 75
    .line 76
    .line 77
    move-result v2

    .line 78
    const/16 v3, 0xa

    .line 79
    .line 80
    if-ne v2, v3, :cond_2

    .line 81
    .line 82
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getEditStart()I

    .line 83
    .line 84
    .line 85
    move-result v1

    .line 86
    move v7, v1

    .line 87
    :goto_0
    if-lez v7, :cond_3

    .line 88
    .line 89
    add-int/lit8 v2, v7, -0x1

    .line 90
    .line 91
    invoke-interface {v6, v2}, Ljava/lang/CharSequence;->charAt(I)C

    .line 92
    .line 93
    .line 94
    move-result v2

    .line 95
    if-eq v2, v3, :cond_3

    .line 96
    .line 97
    add-int/lit8 v7, v7, -0x1

    .line 98
    .line 99
    goto :goto_0

    .line 100
    :cond_3
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 101
    .line 102
    invoke-virtual {v2, v7}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->blockStartingAt(I)Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 103
    .line 104
    .line 105
    move-result-object v2

    .line 106
    if-eqz v2, :cond_e

    .line 107
    .line 108
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->formatter:Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 109
    .line 110
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getType()Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 111
    .line 112
    .line 113
    move-result-object v5

    .line 114
    invoke-virtual {v4, v5}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->handlerForBlock(Lcom/swmansion/enriched/markdown/input/model/BlockType;)Lcom/swmansion/enriched/markdown/input/styles/BlockHandler;

    .line 115
    .line 116
    .line 117
    move-result-object v4

    .line 118
    if-eqz v4, :cond_e

    .line 119
    .line 120
    invoke-interface {v4}, Lcom/swmansion/enriched/markdown/input/styles/BlockHandler;->getContinuesOnNewline()Z

    .line 121
    .line 122
    .line 123
    move-result v4

    .line 124
    if-eqz v4, :cond_e

    .line 125
    .line 126
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 127
    .line 128
    invoke-virtual {v4, v7, v6}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->clipToLine(ILjava/lang/CharSequence;)V

    .line 129
    .line 130
    .line 131
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getEditStart()I

    .line 132
    .line 133
    .line 134
    move-result v4

    .line 135
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getInsertedLength()I

    .line 136
    .line 137
    .line 138
    move-result v5

    .line 139
    add-int/2addr v5, v4

    .line 140
    invoke-interface {v6}, Ljava/lang/CharSequence;->length()I

    .line 141
    .line 142
    .line 143
    move-result v4

    .line 144
    if-gt v5, v4, :cond_4

    .line 145
    .line 146
    move v4, v5

    .line 147
    :cond_4
    move v5, v4

    .line 148
    :goto_1
    invoke-interface {v6}, Ljava/lang/CharSequence;->length()I

    .line 149
    .line 150
    .line 151
    move-result v8

    .line 152
    if-ge v5, v8, :cond_5

    .line 153
    .line 154
    invoke-interface {v6, v5}, Ljava/lang/CharSequence;->charAt(I)C

    .line 155
    .line 156
    .line 157
    move-result v8

    .line 158
    if-eq v8, v3, :cond_5

    .line 159
    .line 160
    add-int/lit8 v5, v5, 0x1

    .line 161
    .line 162
    goto :goto_1

    .line 163
    :cond_5
    invoke-static {v7, v1}, Lhw3;->i(II)Lof1;

    .line 164
    .line 165
    .line 166
    move-result-object v3

    .line 167
    instance-of v8, v3, Ljava/util/Collection;

    .line 168
    .line 169
    const/16 v9, 0x200b

    .line 170
    .line 171
    const/4 v10, 0x0

    .line 172
    if-eqz v8, :cond_6

    .line 173
    .line 174
    move-object v8, v3

    .line 175
    check-cast v8, Ljava/util/Collection;

    .line 176
    .line 177
    invoke-interface {v8}, Ljava/util/Collection;->isEmpty()Z

    .line 178
    .line 179
    .line 180
    move-result v8

    .line 181
    if-eqz v8, :cond_6

    .line 182
    .line 183
    move v8, v10

    .line 184
    goto :goto_2

    .line 185
    :cond_6
    invoke-virtual {v3}, Lmf1;->iterator()Ljava/util/Iterator;

    .line 186
    .line 187
    .line 188
    move-result-object v3

    .line 189
    move v8, v10

    .line 190
    :cond_7
    move-object v11, v3

    .line 191
    check-cast v11, Lnf1;

    .line 192
    .line 193
    iget-boolean v12, v11, Lnf1;->Y:Z

    .line 194
    .line 195
    if-eqz v12, :cond_8

    .line 196
    .line 197
    invoke-virtual {v11}, Lnf1;->nextInt()I

    .line 198
    .line 199
    .line 200
    move-result v11

    .line 201
    invoke-interface {v6, v11}, Ljava/lang/CharSequence;->charAt(I)C

    .line 202
    .line 203
    .line 204
    move-result v11

    .line 205
    if-eq v11, v9, :cond_7

    .line 206
    .line 207
    add-int/lit8 v8, v8, 0x1

    .line 208
    .line 209
    if-gez v8, :cond_7

    .line 210
    .line 211
    invoke-static {}, Lq20;->k()V

    .line 212
    .line 213
    .line 214
    throw v0

    .line 215
    :cond_8
    :goto_2
    invoke-static {v4, v5}, Lhw3;->i(II)Lof1;

    .line 216
    .line 217
    .line 218
    move-result-object v3

    .line 219
    instance-of v5, v3, Ljava/util/Collection;

    .line 220
    .line 221
    if-eqz v5, :cond_9

    .line 222
    .line 223
    move-object v5, v3

    .line 224
    check-cast v5, Ljava/util/Collection;

    .line 225
    .line 226
    invoke-interface {v5}, Ljava/util/Collection;->isEmpty()Z

    .line 227
    .line 228
    .line 229
    move-result v5

    .line 230
    if-eqz v5, :cond_9

    .line 231
    .line 232
    move v5, v10

    .line 233
    goto :goto_3

    .line 234
    :cond_9
    invoke-virtual {v3}, Lmf1;->iterator()Ljava/util/Iterator;

    .line 235
    .line 236
    .line 237
    move-result-object v3

    .line 238
    move v5, v10

    .line 239
    :cond_a
    move-object v11, v3

    .line 240
    check-cast v11, Lnf1;

    .line 241
    .line 242
    iget-boolean v12, v11, Lnf1;->Y:Z

    .line 243
    .line 244
    if-eqz v12, :cond_b

    .line 245
    .line 246
    invoke-virtual {v11}, Lnf1;->nextInt()I

    .line 247
    .line 248
    .line 249
    move-result v11

    .line 250
    invoke-interface {v6, v11}, Ljava/lang/CharSequence;->charAt(I)C

    .line 251
    .line 252
    .line 253
    move-result v11

    .line 254
    if-eq v11, v9, :cond_a

    .line 255
    .line 256
    add-int/lit8 v5, v5, 0x1

    .line 257
    .line 258
    if-gez v5, :cond_a

    .line 259
    .line 260
    invoke-static {}, Lq20;->k()V

    .line 261
    .line 262
    .line 263
    throw v0

    .line 264
    :cond_b
    :goto_3
    if-nez v8, :cond_d

    .line 265
    .line 266
    if-nez v5, :cond_d

    .line 267
    .line 268
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 269
    .line 270
    invoke-virtual {v2, v7, v1, v6}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->removeBlock(IILjava/lang/CharSequence;)V

    .line 271
    .line 272
    .line 273
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->host:Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;

    .line 274
    .line 275
    new-instance v2, Lrj0;

    .line 276
    .line 277
    invoke-direct {v2, v6, p1, v4, v10}, Lrj0;-><init>(Landroid/text/Editable;Ljava/lang/Object;IB)V

    .line 278
    .line 279
    .line 280
    invoke-interface {v1, v2}, Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;->runAsATransaction(Lsy0;)V

    .line 281
    .line 282
    .line 283
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 284
    .line 285
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getEditStart()I

    .line 286
    .line 287
    .line 288
    move-result v2

    .line 289
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getInsertedLength()I

    .line 290
    .line 291
    .line 292
    move-result p1

    .line 293
    invoke-virtual {v1, v2, p1, v10}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->adjustForEdit(III)V

    .line 294
    .line 295
    .line 296
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->host:Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;

    .line 297
    .line 298
    invoke-interface {v6}, Ljava/lang/CharSequence;->length()I

    .line 299
    .line 300
    .line 301
    move-result p1

    .line 302
    if-le v7, p1, :cond_c

    .line 303
    .line 304
    move v7, p1

    .line 305
    :cond_c
    invoke-interface {p0, v7}, Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;->setViewSelection(I)V

    .line 306
    .line 307
    .line 308
    return-object v0

    .line 309
    :cond_d
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 310
    .line 311
    move-object p0, v2

    .line 312
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getType()Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 313
    .line 314
    .line 315
    move-result-object v2

    .line 316
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getLevel()I

    .line 317
    .line 318
    .line 319
    move-result v3

    .line 320
    move v5, v4

    .line 321
    invoke-virtual/range {v1 .. v6}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->setBlock(Lcom/swmansion/enriched/markdown/input/model/BlockType;IIILjava/lang/CharSequence;)V

    .line 322
    .line 323
    .line 324
    if-nez v8, :cond_e

    .line 325
    .line 326
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 327
    .line 328
    .line 329
    move-result-object p0

    .line 330
    return-object p0

    .line 331
    :cond_e
    return-object v0
.end method

.method private static final continueBlocks$lambda$3(Landroid/text/Editable;Lcom/swmansion/enriched/markdown/input/editing/EditContext;I)Ln13;
    .locals 0

    .line 1
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getEditStart()I

    .line 2
    .line 3
    .line 4
    move-result p1

    .line 5
    invoke-interface {p0, p1, p2}, Landroid/text/Editable;->delete(II)Landroid/text/Editable;

    .line 6
    .line 7
    .line 8
    sget-object p0, Ln13;->a:Ln13;

    .line 9
    .line 10
    return-object p0
.end method

.method private final convertMarkdownShortcut(Lcom/swmansion/enriched/markdown/input/editing/EditContext;)V
    .locals 10

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->host:Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;

    .line 2
    .line 3
    invoke-interface {v0}, Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;->getMarkdownShortcuts()Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;->isEnabled()Z

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    if-eqz v1, :cond_4

    .line 12
    .line 13
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->host:Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;

    .line 14
    .line 15
    invoke-interface {v1}, Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;->getEditable()Landroid/text/Editable;

    .line 16
    .line 17
    .line 18
    move-result-object v7

    .line 19
    if-eqz v7, :cond_4

    .line 20
    .line 21
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getDeletedLength()I

    .line 22
    .line 23
    .line 24
    move-result v1

    .line 25
    if-nez v1, :cond_4

    .line 26
    .line 27
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getInsertedLength()I

    .line 28
    .line 29
    .line 30
    move-result v1

    .line 31
    if-lez v1, :cond_4

    .line 32
    .line 33
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getEditStart()I

    .line 34
    .line 35
    .line 36
    move-result v1

    .line 37
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getInsertedLength()I

    .line 38
    .line 39
    .line 40
    move-result v2

    .line 41
    add-int/2addr v2, v1

    .line 42
    invoke-interface {v7}, Ljava/lang/CharSequence;->length()I

    .line 43
    .line 44
    .line 45
    move-result v1

    .line 46
    if-le v2, v1, :cond_0

    .line 47
    .line 48
    move v2, v1

    .line 49
    :cond_0
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getEditStart()I

    .line 50
    .line 51
    .line 52
    move-result v1

    .line 53
    invoke-static {v1, v2}, Lhw3;->i(II)Lof1;

    .line 54
    .line 55
    .line 56
    move-result-object v1

    .line 57
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 58
    .line 59
    .line 60
    new-instance v2, Lx20;

    .line 61
    .line 62
    const/4 v8, 0x0

    .line 63
    invoke-direct {v2, v1, v8}, Lx20;-><init>(Ljava/lang/Object;B)V

    .line 64
    .line 65
    .line 66
    new-instance v1, Lj;

    .line 67
    .line 68
    const/16 v3, 0xd

    .line 69
    .line 70
    invoke-direct {v1, v7, v3}, Lj;-><init>(Ljava/lang/Object;B)V

    .line 71
    .line 72
    .line 73
    new-instance v3, Lzr0;

    .line 74
    .line 75
    const/4 v4, 0x2

    .line 76
    invoke-direct {v3, v2, v1, v4}, Lzr0;-><init>(Ljava/lang/Object;Lkotlin/jvm/functions/Function1;B)V

    .line 77
    .line 78
    .line 79
    new-instance v1, Lhs0;

    .line 80
    .line 81
    invoke-direct {v1, v3}, Lhs0;-><init>(Lzr0;)V

    .line 82
    .line 83
    .line 84
    :cond_1
    invoke-virtual {v1}, Lhs0;->hasNext()Z

    .line 85
    .line 86
    .line 87
    move-result v2

    .line 88
    if-eqz v2, :cond_2

    .line 89
    .line 90
    invoke-virtual {v1}, Lhs0;->next()Ljava/lang/Object;

    .line 91
    .line 92
    .line 93
    move-result-object v2

    .line 94
    move-object v3, v2

    .line 95
    check-cast v3, Ljava/lang/Number;

    .line 96
    .line 97
    invoke-virtual {v3}, Ljava/lang/Number;->intValue()I

    .line 98
    .line 99
    .line 100
    move-result v3

    .line 101
    invoke-interface {v7, v3}, Ljava/lang/CharSequence;->charAt(I)C

    .line 102
    .line 103
    .line 104
    move-result v3

    .line 105
    const/16 v4, 0x20

    .line 106
    .line 107
    if-ne v3, v4, :cond_1

    .line 108
    .line 109
    goto :goto_0

    .line 110
    :cond_2
    const/4 v2, 0x0

    .line 111
    :goto_0
    check-cast v2, Ljava/lang/Integer;

    .line 112
    .line 113
    if-eqz v2, :cond_4

    .line 114
    .line 115
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 116
    .line 117
    .line 118
    move-result v1

    .line 119
    new-instance v2, Lnc2;

    .line 120
    .line 121
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 122
    .line 123
    .line 124
    iput v1, v2, Lnc2;->W:I

    .line 125
    .line 126
    :goto_1
    iget v3, v2, Lnc2;->W:I

    .line 127
    .line 128
    if-lez v3, :cond_3

    .line 129
    .line 130
    add-int/lit8 v3, v3, -0x1

    .line 131
    .line 132
    invoke-interface {v7, v3}, Ljava/lang/CharSequence;->charAt(I)C

    .line 133
    .line 134
    .line 135
    move-result v3

    .line 136
    const/16 v4, 0xa

    .line 137
    .line 138
    if-eq v3, v4, :cond_3

    .line 139
    .line 140
    iget v3, v2, Lnc2;->W:I

    .line 141
    .line 142
    add-int/lit8 v3, v3, -0x1

    .line 143
    .line 144
    iput v3, v2, Lnc2;->W:I

    .line 145
    .line 146
    goto :goto_1

    .line 147
    :cond_3
    iget v3, v2, Lnc2;->W:I

    .line 148
    .line 149
    if-eq v1, v3, :cond_4

    .line 150
    .line 151
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 152
    .line 153
    invoke-virtual {v4, v3}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->blockStartingAt(I)Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 154
    .line 155
    .line 156
    move-result-object v3

    .line 157
    if-nez v3, :cond_4

    .line 158
    .line 159
    sget-object v3, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutMatcher;->INSTANCE:Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutMatcher;

    .line 160
    .line 161
    iget v4, v2, Lnc2;->W:I

    .line 162
    .line 163
    invoke-interface {v7, v4, v1}, Ljava/lang/CharSequence;->subSequence(II)Ljava/lang/CharSequence;

    .line 164
    .line 165
    .line 166
    move-result-object v4

    .line 167
    invoke-virtual {v3, v4, v0}, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutMatcher;->match(Ljava/lang/CharSequence;Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;)Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutMatcher$Match;

    .line 168
    .line 169
    .line 170
    move-result-object v0

    .line 171
    if-eqz v0, :cond_4

    .line 172
    .line 173
    const/4 v3, 0x1

    .line 174
    add-int/2addr v1, v3

    .line 175
    iget v4, v2, Lnc2;->W:I

    .line 176
    .line 177
    sub-int v9, v1, v4

    .line 178
    .line 179
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->host:Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;

    .line 180
    .line 181
    new-instance v5, Lrj0;

    .line 182
    .line 183
    invoke-direct {v5, v7, v2, v1, v3}, Lrj0;-><init>(Landroid/text/Editable;Ljava/lang/Object;IB)V

    .line 184
    .line 185
    .line 186
    invoke-interface {v4, v5}, Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;->runAsATransaction(Lsy0;)V

    .line 187
    .line 188
    .line 189
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 190
    .line 191
    iget v3, v2, Lnc2;->W:I

    .line 192
    .line 193
    invoke-virtual {v1, v3, v9, v8}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->adjustForEdit(III)V

    .line 194
    .line 195
    .line 196
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 197
    .line 198
    iget v3, v2, Lnc2;->W:I

    .line 199
    .line 200
    invoke-virtual {v1, v3, v9, v8}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->adjustForEdit(III)V

    .line 201
    .line 202
    .line 203
    move-object v1, v2

    .line 204
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 205
    .line 206
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutMatcher$Match;->getType()Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 207
    .line 208
    .line 209
    move-result-object v3

    .line 210
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutMatcher$Match;->getLevel()I

    .line 211
    .line 212
    .line 213
    move-result v4

    .line 214
    iget v5, v1, Lnc2;->W:I

    .line 215
    .line 216
    move v6, v5

    .line 217
    invoke-virtual/range {v2 .. v7}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->setBlock(Lcom/swmansion/enriched/markdown/input/model/BlockType;IIILjava/lang/CharSequence;)V

    .line 218
    .line 219
    .line 220
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getEditStart()I

    .line 221
    .line 222
    .line 223
    move-result v0

    .line 224
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getInsertedLength()I

    .line 225
    .line 226
    .line 227
    move-result p1

    .line 228
    add-int/2addr p1, v0

    .line 229
    sub-int/2addr p1, v9

    .line 230
    invoke-interface {v7}, Ljava/lang/CharSequence;->length()I

    .line 231
    .line 232
    .line 233
    move-result v0

    .line 234
    invoke-static {p1, v8, v0}, Lhw3;->c(III)I

    .line 235
    .line 236
    .line 237
    move-result p1

    .line 238
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->host:Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;

    .line 239
    .line 240
    invoke-interface {p0, p1}, Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;->setViewSelection(I)V

    .line 241
    .line 242
    .line 243
    :cond_4
    return-void
.end method

.method private static final convertMarkdownShortcut$lambda$0(Landroid/text/Editable;I)Z
    .locals 0

    .line 1
    invoke-interface {p0, p1}, Ljava/lang/CharSequence;->charAt(I)C

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/input/editing/EditPipelineKt;->isLineBreak(C)Z

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    xor-int/lit8 p0, p0, 0x1

    .line 10
    .line 11
    return p0
.end method

.method private static final convertMarkdownShortcut$lambda$2(Landroid/text/Editable;Lnc2;I)Ln13;
    .locals 0

    .line 1
    iget p1, p1, Lnc2;->W:I

    .line 2
    .line 3
    invoke-interface {p0, p1, p2}, Landroid/text/Editable;->delete(II)Landroid/text/Editable;

    .line 4
    .line 5
    .line 6
    sget-object p0, Ln13;->a:Ln13;

    .line 7
    .line 8
    return-object p0
.end method

.method private final detectLinks(Lcom/swmansion/enriched/markdown/input/editing/EditContext;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->host:Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;

    .line 2
    .line 3
    invoke-interface {v0}, Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;->getEditable()Landroid/text/Editable;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->detectorPipeline:Lcom/swmansion/enriched/markdown/input/detection/DetectorPipeline;

    .line 15
    .line 16
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getEditStart()I

    .line 17
    .line 18
    .line 19
    move-result v2

    .line 20
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getInsertedLength()I

    .line 21
    .line 22
    .line 23
    move-result p1

    .line 24
    invoke-virtual {p0, v0, v1, v2, p1}, Lcom/swmansion/enriched/markdown/input/detection/DetectorPipeline;->processTextChange(Landroid/text/Spannable;Ljava/lang/String;II)V

    .line 25
    .line 26
    .line 27
    return-void
.end method

.method private final editTouchedNewline(Lcom/swmansion/enriched/markdown/input/editing/EditContext;)Z
    .locals 3

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->host:Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;

    .line 2
    .line 3
    invoke-interface {p0}, Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;->getEditable()Landroid/text/Editable;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    const/4 v0, 0x1

    .line 8
    if-eqz p0, :cond_3

    .line 9
    .line 10
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getInsertedLength()I

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    if-lez v1, :cond_3

    .line 15
    .line 16
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getEditStart()I

    .line 17
    .line 18
    .line 19
    move-result v1

    .line 20
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getInsertedLength()I

    .line 21
    .line 22
    .line 23
    move-result v2

    .line 24
    add-int/2addr v2, v1

    .line 25
    invoke-interface {p0}, Ljava/lang/CharSequence;->length()I

    .line 26
    .line 27
    .line 28
    move-result v1

    .line 29
    if-le v2, v1, :cond_0

    .line 30
    .line 31
    move v2, v1

    .line 32
    :cond_0
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getEditStart()I

    .line 33
    .line 34
    .line 35
    move-result v1

    .line 36
    invoke-static {v1, v2}, Lhw3;->i(II)Lof1;

    .line 37
    .line 38
    .line 39
    move-result-object v1

    .line 40
    instance-of v2, v1, Ljava/util/Collection;

    .line 41
    .line 42
    if-eqz v2, :cond_1

    .line 43
    .line 44
    move-object v2, v1

    .line 45
    check-cast v2, Ljava/util/Collection;

    .line 46
    .line 47
    invoke-interface {v2}, Ljava/util/Collection;->isEmpty()Z

    .line 48
    .line 49
    .line 50
    move-result v2

    .line 51
    if-nez v2, :cond_3

    .line 52
    .line 53
    :cond_1
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 54
    .line 55
    .line 56
    move-result-object v1

    .line 57
    :cond_2
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 58
    .line 59
    .line 60
    move-result v2

    .line 61
    if-eqz v2, :cond_3

    .line 62
    .line 63
    move-object v2, v1

    .line 64
    check-cast v2, Lnf1;

    .line 65
    .line 66
    invoke-virtual {v2}, Lnf1;->nextInt()I

    .line 67
    .line 68
    .line 69
    move-result v2

    .line 70
    invoke-interface {p0, v2}, Ljava/lang/CharSequence;->charAt(I)C

    .line 71
    .line 72
    .line 73
    move-result v2

    .line 74
    invoke-static {v2}, Lcom/swmansion/enriched/markdown/input/editing/EditPipelineKt;->isLineBreak(C)Z

    .line 75
    .line 76
    .line 77
    move-result v2

    .line 78
    if-eqz v2, :cond_2

    .line 79
    .line 80
    return v0

    .line 81
    :cond_3
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getDeletedLength()I

    .line 82
    .line 83
    .line 84
    move-result p0

    .line 85
    if-lez p0, :cond_7

    .line 86
    .line 87
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getEditStart()I

    .line 88
    .line 89
    .line 90
    move-result p0

    .line 91
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getDeletedLength()I

    .line 92
    .line 93
    .line 94
    move-result v1

    .line 95
    add-int/2addr v1, p0

    .line 96
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getPreEditText()Ljava/lang/String;

    .line 97
    .line 98
    .line 99
    move-result-object p0

    .line 100
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    .line 101
    .line 102
    .line 103
    move-result p0

    .line 104
    if-le v1, p0, :cond_4

    .line 105
    .line 106
    move v1, p0

    .line 107
    :cond_4
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getEditStart()I

    .line 108
    .line 109
    .line 110
    move-result p0

    .line 111
    invoke-static {p0, v1}, Lhw3;->i(II)Lof1;

    .line 112
    .line 113
    .line 114
    move-result-object p0

    .line 115
    instance-of v1, p0, Ljava/util/Collection;

    .line 116
    .line 117
    if-eqz v1, :cond_5

    .line 118
    .line 119
    move-object v1, p0

    .line 120
    check-cast v1, Ljava/util/Collection;

    .line 121
    .line 122
    invoke-interface {v1}, Ljava/util/Collection;->isEmpty()Z

    .line 123
    .line 124
    .line 125
    move-result v1

    .line 126
    if-nez v1, :cond_7

    .line 127
    .line 128
    :cond_5
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 129
    .line 130
    .line 131
    move-result-object p0

    .line 132
    :cond_6
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 133
    .line 134
    .line 135
    move-result v1

    .line 136
    if-eqz v1, :cond_7

    .line 137
    .line 138
    move-object v1, p0

    .line 139
    check-cast v1, Lnf1;

    .line 140
    .line 141
    invoke-virtual {v1}, Lnf1;->nextInt()I

    .line 142
    .line 143
    .line 144
    move-result v1

    .line 145
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getPreEditText()Ljava/lang/String;

    .line 146
    .line 147
    .line 148
    move-result-object v2

    .line 149
    invoke-virtual {v2, v1}, Ljava/lang/String;->charAt(I)C

    .line 150
    .line 151
    .line 152
    move-result v1

    .line 153
    invoke-static {v1}, Lcom/swmansion/enriched/markdown/input/editing/EditPipelineKt;->isLineBreak(C)Z

    .line 154
    .line 155
    .line 156
    move-result v1

    .line 157
    if-eqz v1, :cond_6

    .line 158
    .line 159
    return v0

    .line 160
    :cond_7
    const/4 p0, 0x0

    .line 161
    return p0
.end method

.method private final isAtLineStart(Ljava/lang/CharSequence;I)Z
    .locals 1

    .line 1
    const/4 p0, 0x0

    .line 2
    if-ltz p2, :cond_1

    .line 3
    .line 4
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    if-gt p2, v0, :cond_1

    .line 9
    .line 10
    const/4 v0, 0x1

    .line 11
    if-eqz p2, :cond_0

    .line 12
    .line 13
    sub-int/2addr p2, v0

    .line 14
    invoke-interface {p1, p2}, Ljava/lang/CharSequence;->charAt(I)C

    .line 15
    .line 16
    .line 17
    move-result p1

    .line 18
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditPipelineKt;->isLineBreak(C)Z

    .line 19
    .line 20
    .line 21
    move-result p1

    .line 22
    if-nez p1, :cond_0

    .line 23
    .line 24
    return p0

    .line 25
    :cond_0
    return v0

    .line 26
    :cond_1
    return p0
.end method


# virtual methods
.method public final processTextChange(Lcom/swmansion/enriched/markdown/input/editing/EditContext;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->adjustStores(Lcom/swmansion/enriched/markdown/input/editing/EditContext;)V

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->pruneOrphanedAnchors$com_dsh_mobile_react_native_enriched_markdown_release()V

    .line 8
    .line 9
    .line 10
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->continueBlocks(Lcom/swmansion/enriched/markdown/input/editing/EditContext;)Ljava/lang/Integer;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->convertMarkdownShortcut(Lcom/swmansion/enriched/markdown/input/editing/EditContext;)V

    .line 15
    .line 16
    .line 17
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->host:Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;

    .line 18
    .line 19
    invoke-interface {v1}, Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;->getEditable()Landroid/text/Editable;

    .line 20
    .line 21
    .line 22
    move-result-object v1

    .line 23
    if-eqz v1, :cond_0

    .line 24
    .line 25
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 26
    .line 27
    invoke-virtual {v2, v1}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->normalizeToLineBounds(Ljava/lang/CharSequence;)V

    .line 28
    .line 29
    .line 30
    :cond_0
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->applyPendingStyles(Lcom/swmansion/enriched/markdown/input/editing/EditContext;)V

    .line 31
    .line 32
    .line 33
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->host:Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;

    .line 34
    .line 35
    const/4 v2, 0x0

    .line 36
    invoke-interface {v1, v2, v0}, Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;->syncEmptyListAnchor(ZLjava/lang/Integer;)Z

    .line 37
    .line 38
    .line 39
    move-result v0

    .line 40
    if-nez v0, :cond_1

    .line 41
    .line 42
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->editTouchedNewline(Lcom/swmansion/enriched/markdown/input/editing/EditContext;)Z

    .line 43
    .line 44
    .line 45
    move-result v0

    .line 46
    if-eqz v0, :cond_2

    .line 47
    .line 48
    :cond_1
    const/4 v2, 0x1

    .line 49
    :cond_2
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->applyInlineFormatting()V

    .line 50
    .line 51
    .line 52
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getEditStart()I

    .line 53
    .line 54
    .line 55
    move-result v0

    .line 56
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->getInsertedLength()I

    .line 57
    .line 58
    .line 59
    move-result v1

    .line 60
    invoke-direct {p0, v2, v0, v1}, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->applyBlockFormatting(ZII)V

    .line 61
    .line 62
    .line 63
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->host:Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;

    .line 64
    .line 65
    invoke-interface {v0}, Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;->getEditable()Landroid/text/Editable;

    .line 66
    .line 67
    .line 68
    move-result-object v0

    .line 69
    if-eqz v0, :cond_3

    .line 70
    .line 71
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->formatter:Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 72
    .line 73
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->getBodyTextAttributes()Lcom/facebook/react/views/text/TextAttributes;

    .line 74
    .line 75
    .line 76
    move-result-object v1

    .line 77
    invoke-static {v0, v1}, Lcom/swmansion/enriched/markdown/input/spans/InputLineHeightSpanKt;->ensureBodyLineHeightSpan(Landroid/text/Spannable;Lcom/facebook/react/views/text/TextAttributes;)V

    .line 78
    .line 79
    .line 80
    :cond_3
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->detectLinks(Lcom/swmansion/enriched/markdown/input/editing/EditContext;)V

    .line 81
    .line 82
    .line 83
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->host:Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;

    .line 84
    .line 85
    invoke-interface {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;->forceScrollToSelection()V

    .line 86
    .line 87
    .line 88
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->host:Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;

    .line 89
    .line 90
    invoke-interface {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;->syncCursorSizeWithBlock()V

    .line 91
    .line 92
    .line 93
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->eventEmitter:Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

    .line 94
    .line 95
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->emitChangeText()V

    .line 96
    .line 97
    .line 98
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->host:Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;

    .line 99
    .line 100
    invoke-interface {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;->getEmitMarkdown()Z

    .line 101
    .line 102
    .line 103
    move-result p1

    .line 104
    if-eqz p1, :cond_4

    .line 105
    .line 106
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->eventEmitter:Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

    .line 107
    .line 108
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->emitChangeMarkdown()V

    .line 109
    .line 110
    .line 111
    :cond_4
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->host:Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;

    .line 112
    .line 113
    invoke-interface {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;->updateActiveMention()V

    .line 114
    .line 115
    .line 116
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->eventEmitter:Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

    .line 117
    .line 118
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->emitCaretRectChangeIfNeeded()V

    .line 119
    .line 120
    .line 121
    return-void
.end method

.method public final pruneOrphanedAnchors$com_dsh_mobile_react_native_enriched_markdown_release()V
    .locals 7

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->host:Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;

    .line 2
    .line 3
    invoke-interface {v0}, Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;->getEditable()Landroid/text/Editable;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    if-eqz v0, :cond_2

    .line 8
    .line 9
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 10
    .line 11
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->getAllRanges()Ljava/util/List;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    new-instance v2, Ljava/util/ArrayList;

    .line 16
    .line 17
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 18
    .line 19
    .line 20
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 21
    .line 22
    .line 23
    move-result-object v1

    .line 24
    :cond_0
    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 25
    .line 26
    .line 27
    move-result v3

    .line 28
    if-eqz v3, :cond_1

    .line 29
    .line 30
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object v3

    .line 34
    move-object v4, v3

    .line 35
    check-cast v4, Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 36
    .line 37
    sget-object v5, Lcom/swmansion/enriched/markdown/input/model/BlockType;->Companion:Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;

    .line 38
    .line 39
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;->getANCHORED()Ljava/util/Set;

    .line 40
    .line 41
    .line 42
    move-result-object v5

    .line 43
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getType()Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 44
    .line 45
    .line 46
    move-result-object v6

    .line 47
    invoke-interface {v5, v6}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 48
    .line 49
    .line 50
    move-result v5

    .line 51
    if-eqz v5, :cond_0

    .line 52
    .line 53
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 54
    .line 55
    .line 56
    move-result v4

    .line 57
    invoke-direct {p0, v0, v4}, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->isAtLineStart(Ljava/lang/CharSequence;I)Z

    .line 58
    .line 59
    .line 60
    move-result v4

    .line 61
    if-nez v4, :cond_0

    .line 62
    .line 63
    invoke-interface {v2, v3}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 64
    .line 65
    .line 66
    goto :goto_0

    .line 67
    :cond_1
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    .line 68
    .line 69
    .line 70
    move-result v1

    .line 71
    const/4 v3, 0x0

    .line 72
    :goto_1
    if-ge v3, v1, :cond_2

    .line 73
    .line 74
    invoke-virtual {v2, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 75
    .line 76
    .line 77
    move-result-object v4

    .line 78
    add-int/lit8 v3, v3, 0x1

    .line 79
    .line 80
    check-cast v4, Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 81
    .line 82
    iget-object v5, p0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 83
    .line 84
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 85
    .line 86
    .line 87
    move-result v6

    .line 88
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 89
    .line 90
    .line 91
    move-result v4

    .line 92
    invoke-virtual {v5, v6, v4, v0}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->removeBlock(IILjava/lang/CharSequence;)V

    .line 93
    .line 94
    .line 95
    goto :goto_1

    .line 96
    :cond_2
    return-void
.end method
