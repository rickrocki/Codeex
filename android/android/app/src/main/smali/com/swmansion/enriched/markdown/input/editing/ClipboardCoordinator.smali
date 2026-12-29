.class public final Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

.field private final detectorPipeline:Lcom/swmansion/enriched/markdown/input/detection/DetectorPipeline;

.field private final formatter:Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

.field private final formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;Lcom/swmansion/enriched/markdown/input/detection/DetectorPipeline;Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;)V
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
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 17
    .line 18
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 19
    .line 20
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;->detectorPipeline:Lcom/swmansion/enriched/markdown/input/detection/DetectorPipeline;

    .line 21
    .line 22
    iput-object p4, p0, Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;->formatter:Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 23
    .line 24
    return-void
.end method

.method public static synthetic a(Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;Lcom/swmansion/enriched/markdown/input/model/BlockRange;)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;->serializeSelectedRange$lambda$0(Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;Lcom/swmansion/enriched/markdown/input/model/BlockRange;)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic b(Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;Lcom/swmansion/enriched/markdown/input/model/BlockRange;)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;->serializeFullDocument$lambda$0(Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;Lcom/swmansion/enriched/markdown/input/model/BlockRange;)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final serializeFullDocument$lambda$0(Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;Lcom/swmansion/enriched/markdown/input/model/BlockRange;)Ljava/lang/String;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;->formatter:Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 5
    .line 6
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getType()Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    invoke-virtual {p0, v0}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->handlerForBlock(Lcom/swmansion/enriched/markdown/input/model/BlockType;)Lcom/swmansion/enriched/markdown/input/styles/BlockHandler;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    if-eqz p0, :cond_0

    .line 15
    .line 16
    invoke-interface {p0, p1}, Lcom/swmansion/enriched/markdown/input/styles/BlockHandler;->markdownLinePrefix(Lcom/swmansion/enriched/markdown/input/model/BlockRange;)Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    if-eqz p0, :cond_0

    .line 21
    .line 22
    return-object p0

    .line 23
    :cond_0
    const-string p0, ""

    .line 24
    .line 25
    return-object p0
.end method

.method private static final serializeSelectedRange$lambda$0(Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;Lcom/swmansion/enriched/markdown/input/model/BlockRange;)Ljava/lang/String;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;->formatter:Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 5
    .line 6
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getType()Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    invoke-virtual {p0, v0}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->handlerForBlock(Lcom/swmansion/enriched/markdown/input/model/BlockType;)Lcom/swmansion/enriched/markdown/input/styles/BlockHandler;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    if-eqz p0, :cond_0

    .line 15
    .line 16
    invoke-interface {p0, p1}, Lcom/swmansion/enriched/markdown/input/styles/BlockHandler;->markdownLinePrefix(Lcom/swmansion/enriched/markdown/input/model/BlockRange;)Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    if-eqz p0, :cond_0

    .line 21
    .line 22
    return-object p0

    .line 23
    :cond_0
    const-string p0, ""

    .line 24
    .line 25
    return-object p0
.end method


# virtual methods
.method public final allRangesForSerialization(Landroid/text/Editable;)Ljava/util/List;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/text/Editable;",
            ")",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/FormattingRange;",
            ">;"
        }
    .end annotation

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 4
    .line 5
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->getAllRanges()Ljava/util/List;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0

    .line 10
    :cond_0
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;->detectorPipeline:Lcom/swmansion/enriched/markdown/input/detection/DetectorPipeline;

    .line 11
    .line 12
    invoke-virtual {v0, p1}, Lcom/swmansion/enriched/markdown/input/detection/DetectorPipeline;->allTransientFormattingRanges(Landroid/text/Spannable;)Ljava/util/List;

    .line 13
    .line 14
    .line 15
    move-result-object p1

    .line 16
    invoke-interface {p1}, Ljava/util/List;->isEmpty()Z

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 21
    .line 22
    if-eqz v0, :cond_1

    .line 23
    .line 24
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->getAllRanges()Ljava/util/List;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    return-object p0

    .line 29
    :cond_1
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->getAllRanges()Ljava/util/List;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    invoke-static {p0, p1}, Lp20;->K(Ljava/util/Collection;Ljava/lang/Iterable;)Ljava/util/ArrayList;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    return-object p0
.end method

.method public final serializeFullDocument(Ljava/lang/String;Landroid/text/Editable;)Ljava/lang/String;
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;->INSTANCE:Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;

    .line 5
    .line 6
    invoke-virtual {p0, p2}, Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;->allRangesForSerialization(Landroid/text/Editable;)Ljava/util/List;

    .line 7
    .line 8
    .line 9
    move-result-object p2

    .line 10
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 11
    .line 12
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->getAllRanges()Ljava/util/List;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    new-instance v2, Lo10;

    .line 17
    .line 18
    const/4 v3, 0x1

    .line 19
    invoke-direct {v2, p0, v3}, Lo10;-><init>(Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;B)V

    .line 20
    .line 21
    .line 22
    invoke-virtual {v0, p1, p2, v1, v2}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;->serialize(Ljava/lang/String;Ljava/util/List;Ljava/util/List;Lkotlin/jvm/functions/Function1;)Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    return-object p0
.end method

.method public final serializeSelectedRange(Ljava/lang/String;IILandroid/text/Editable;)Ljava/lang/String;
    .locals 18

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move/from16 v1, p2

    .line 4
    .line 5
    move/from16 v2, p3

    .line 6
    .line 7
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    if-lt v1, v2, :cond_0

    .line 11
    .line 12
    const/4 v0, 0x0

    .line 13
    return-object v0

    .line 14
    :cond_0
    invoke-virtual/range {p1 .. p3}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object v3

    .line 18
    new-instance v4, Ljava/util/ArrayList;

    .line 19
    .line 20
    invoke-direct {v4}, Ljava/util/ArrayList;-><init>()V

    .line 21
    .line 22
    .line 23
    move-object/from16 v5, p4

    .line 24
    .line 25
    invoke-virtual {v0, v5}, Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;->allRangesForSerialization(Landroid/text/Editable;)Ljava/util/List;

    .line 26
    .line 27
    .line 28
    move-result-object v5

    .line 29
    invoke-interface {v5}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 30
    .line 31
    .line 32
    move-result-object v5

    .line 33
    :cond_1
    :goto_0
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 34
    .line 35
    .line 36
    move-result v6

    .line 37
    if-eqz v6, :cond_2

    .line 38
    .line 39
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 40
    .line 41
    .line 42
    move-result-object v6

    .line 43
    check-cast v6, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 44
    .line 45
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getEnd()I

    .line 46
    .line 47
    .line 48
    move-result v7

    .line 49
    if-le v7, v1, :cond_1

    .line 50
    .line 51
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getStart()I

    .line 52
    .line 53
    .line 54
    move-result v7

    .line 55
    if-ge v7, v2, :cond_1

    .line 56
    .line 57
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getStart()I

    .line 58
    .line 59
    .line 60
    move-result v7

    .line 61
    invoke-static {v7, v1}, Ljava/lang/Math;->max(II)I

    .line 62
    .line 63
    .line 64
    move-result v7

    .line 65
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getEnd()I

    .line 66
    .line 67
    .line 68
    move-result v8

    .line 69
    invoke-static {v8, v2}, Ljava/lang/Math;->min(II)I

    .line 70
    .line 71
    .line 72
    move-result v8

    .line 73
    new-instance v9, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 74
    .line 75
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getType()Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 76
    .line 77
    .line 78
    move-result-object v10

    .line 79
    sub-int/2addr v7, v1

    .line 80
    sub-int/2addr v8, v1

    .line 81
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getUrl()Ljava/lang/String;

    .line 82
    .line 83
    .line 84
    move-result-object v6

    .line 85
    invoke-direct {v9, v10, v7, v8, v6}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;-><init>(Lcom/swmansion/enriched/markdown/input/model/StyleType;IILjava/lang/String;)V

    .line 86
    .line 87
    .line 88
    invoke-virtual {v4, v9}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 89
    .line 90
    .line 91
    goto :goto_0

    .line 92
    :cond_2
    new-instance v5, Ljava/util/ArrayList;

    .line 93
    .line 94
    invoke-direct {v5}, Ljava/util/ArrayList;-><init>()V

    .line 95
    .line 96
    .line 97
    iget-object v6, v0, Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 98
    .line 99
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->getAllRanges()Ljava/util/List;

    .line 100
    .line 101
    .line 102
    move-result-object v6

    .line 103
    invoke-interface {v6}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 104
    .line 105
    .line 106
    move-result-object v6

    .line 107
    :cond_3
    :goto_1
    invoke-interface {v6}, Ljava/util/Iterator;->hasNext()Z

    .line 108
    .line 109
    .line 110
    move-result v7

    .line 111
    if-eqz v7, :cond_4

    .line 112
    .line 113
    invoke-interface {v6}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 114
    .line 115
    .line 116
    move-result-object v7

    .line 117
    check-cast v7, Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 118
    .line 119
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getEnd()I

    .line 120
    .line 121
    .line 122
    move-result v8

    .line 123
    if-le v8, v1, :cond_3

    .line 124
    .line 125
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 126
    .line 127
    .line 128
    move-result v8

    .line 129
    if-ge v8, v2, :cond_3

    .line 130
    .line 131
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 132
    .line 133
    .line 134
    move-result v8

    .line 135
    invoke-static {v8, v1}, Ljava/lang/Math;->max(II)I

    .line 136
    .line 137
    .line 138
    move-result v8

    .line 139
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getEnd()I

    .line 140
    .line 141
    .line 142
    move-result v9

    .line 143
    invoke-static {v9, v2}, Ljava/lang/Math;->min(II)I

    .line 144
    .line 145
    .line 146
    move-result v9

    .line 147
    new-instance v10, Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 148
    .line 149
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getType()Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 150
    .line 151
    .line 152
    move-result-object v11

    .line 153
    sub-int v12, v8, v1

    .line 154
    .line 155
    sub-int v13, v9, v1

    .line 156
    .line 157
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getLevel()I

    .line 158
    .line 159
    .line 160
    move-result v14

    .line 161
    const/16 v16, 0x10

    .line 162
    .line 163
    const/16 v17, 0x0

    .line 164
    .line 165
    const/4 v15, 0x0

    .line 166
    invoke-direct/range {v10 .. v17}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;-><init>(Lcom/swmansion/enriched/markdown/input/model/BlockType;IIIIILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 167
    .line 168
    .line 169
    invoke-virtual {v5, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 170
    .line 171
    .line 172
    goto :goto_1

    .line 173
    :cond_4
    sget-object v1, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;->INSTANCE:Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;

    .line 174
    .line 175
    new-instance v2, Lo10;

    .line 176
    .line 177
    const/4 v6, 0x0

    .line 178
    invoke-direct {v2, v0, v6}, Lo10;-><init>(Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;B)V

    .line 179
    .line 180
    .line 181
    invoke-virtual {v1, v3, v4, v5, v2}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;->serialize(Ljava/lang/String;Ljava/util/List;Ljava/util/List;Lkotlin/jvm/functions/Function1;)Ljava/lang/String;

    .line 182
    .line 183
    .line 184
    move-result-object v0

    .line 185
    return-object v0
.end method
