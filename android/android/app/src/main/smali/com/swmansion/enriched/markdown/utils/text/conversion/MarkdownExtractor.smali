.class public final Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;,
        Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$HeadingAccumulator;
    }
.end annotation


# static fields
.field public static final INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor;

    .line 7
    .line 8
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$ensureBlankLine(Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor;Ljava/lang/StringBuilder;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor;->ensureBlankLine(Ljava/lang/StringBuilder;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final appendCodeBlock(Ljava/lang/String;Ljava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;)V
    .locals 2

    .line 1
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;->getNeedsBlankLine()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x0

    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    invoke-direct {p0, p2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor;->ensureBlankLine(Ljava/lang/StringBuilder;)V

    .line 9
    .line 10
    .line 11
    invoke-virtual {p3, v1}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;->setNeedsBlankLine(Z)V

    .line 12
    .line 13
    .line 14
    :cond_0
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->length()I

    .line 15
    .line 16
    .line 17
    move-result p0

    .line 18
    const-string v0, "```\n"

    .line 19
    .line 20
    if-eqz p0, :cond_1

    .line 21
    .line 22
    const-string p0, "\n\n"

    .line 23
    .line 24
    invoke-static {p2, p0}, Lrq2;->s(Ljava/lang/CharSequence;Ljava/lang/String;)Z

    .line 25
    .line 26
    .line 27
    move-result p0

    .line 28
    if-eqz p0, :cond_2

    .line 29
    .line 30
    :cond_1
    invoke-virtual {p2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    :cond_2
    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 34
    .line 35
    .line 36
    const-string p0, "\n"

    .line 37
    .line 38
    invoke-static {p1, p0, v1}, Lzq2;->i(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 39
    .line 40
    .line 41
    move-result p0

    .line 42
    if-eqz p0, :cond_3

    .line 43
    .line 44
    invoke-virtual {p2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 45
    .line 46
    .line 47
    const/4 p0, 0x1

    .line 48
    invoke-virtual {p3, p0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;->setNeedsBlankLine(Z)V

    .line 49
    .line 50
    .line 51
    :cond_3
    return-void
.end method

.method private final appendFormattedSegment(Landroid/text/Spannable;Ljava/lang/String;IILjava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;)V
    .locals 2

    .line 1
    invoke-direct {p0, p1, p3, p4, p6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor;->detectBlockquote(Landroid/text/Spannable;IILcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-direct {p0, p1, p3, p4, p6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor;->detectList(Landroid/text/Spannable;IILcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;)Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor;->applyInlineFormatting(Landroid/text/Spannable;Ljava/lang/String;II)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    invoke-direct {p0, p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor;->isAtLineStart(Ljava/lang/StringBuilder;)Z

    .line 14
    .line 15
    .line 16
    move-result p3

    .line 17
    const/4 p4, 0x0

    .line 18
    if-eqz p3, :cond_0

    .line 19
    .line 20
    const-string p3, "\n"

    .line 21
    .line 22
    invoke-static {p2, p3, p4}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 23
    .line 24
    .line 25
    move-result p2

    .line 26
    if-nez p2, :cond_0

    .line 27
    .line 28
    invoke-direct {p0, v0, v1}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor;->buildBlockPrefix(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object p2

    .line 32
    invoke-static {p2, p1}, Lo50;->x(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object p1

    .line 36
    :cond_0
    invoke-virtual {p6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;->getNeedsBlankLine()Z

    .line 37
    .line 38
    .line 39
    move-result p2

    .line 40
    if-eqz p2, :cond_1

    .line 41
    .line 42
    invoke-virtual {p5}, Ljava/lang/StringBuilder;->length()I

    .line 43
    .line 44
    .line 45
    move-result p2

    .line 46
    if-lez p2, :cond_1

    .line 47
    .line 48
    invoke-direct {p0, p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor;->ensureBlankLine(Ljava/lang/StringBuilder;)V

    .line 49
    .line 50
    .line 51
    invoke-virtual {p6, p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;->setNeedsBlankLine(Z)V

    .line 52
    .line 53
    .line 54
    :cond_1
    invoke-virtual {p5, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 55
    .line 56
    .line 57
    return-void
.end method

.method private final appendImage(Lcom/swmansion/enriched/markdown/spans/ImageSpan;Ljava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->isInline()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const-string v1, "![image]("

    .line 6
    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->getImageUrl()Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    new-instance p1, Ljava/lang/StringBuilder;

    .line 14
    .line 15
    invoke-direct {p1, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    const-string p0, ")"

    .line 22
    .line 23
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    invoke-virtual {p2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    return-void

    .line 34
    :cond_0
    invoke-direct {p0, p2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor;->ensureBlankLine(Ljava/lang/StringBuilder;)V

    .line 35
    .line 36
    .line 37
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->getImageUrl()Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    new-instance p1, Ljava/lang/StringBuilder;

    .line 42
    .line 43
    invoke-direct {p1, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 44
    .line 45
    .line 46
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 47
    .line 48
    .line 49
    const-string p0, ")\n"

    .line 50
    .line 51
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 52
    .line 53
    .line 54
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 55
    .line 56
    .line 57
    move-result-object p0

    .line 58
    invoke-virtual {p2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 59
    .line 60
    .line 61
    const/4 p0, 0x1

    .line 62
    invoke-virtual {p3, p0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;->setNeedsBlankLine(Z)V

    .line 63
    .line 64
    .line 65
    const/4 p0, -0x1

    .line 66
    invoke-virtual {p3, p0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;->setBlockquoteDepth(I)V

    .line 67
    .line 68
    .line 69
    invoke-virtual {p3, p0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;->setListDepth(I)V

    .line 70
    .line 71
    .line 72
    return-void
.end method

.method private final appendThematicBreak(Ljava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor;->ensureBlankLine(Ljava/lang/StringBuilder;)V

    .line 2
    .line 3
    .line 4
    const-string p0, "---\n"

    .line 5
    .line 6
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 7
    .line 8
    .line 9
    const/4 p0, 0x1

    .line 10
    invoke-virtual {p2, p0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;->setNeedsBlankLine(Z)V

    .line 11
    .line 12
    .line 13
    const/4 p0, -0x1

    .line 14
    invoke-virtual {p2, p0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;->setBlockquoteDepth(I)V

    .line 15
    .line 16
    .line 17
    invoke-virtual {p2, p0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;->setListDepth(I)V

    .line 18
    .line 19
    .line 20
    return-void
.end method

.method private final applyInlineFormatting(Landroid/text/Spannable;Ljava/lang/String;II)Ljava/lang/String;
    .locals 17

    .line 1
    move-object/from16 v0, p1

    .line 2
    .line 3
    move/from16 v1, p3

    .line 4
    .line 5
    move/from16 v2, p4

    .line 6
    .line 7
    const-class v3, Lcom/swmansion/enriched/markdown/spans/StrongSpan;

    .line 8
    .line 9
    invoke-interface {v0, v1, v2, v3}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object v3

    .line 13
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    array-length v3, v3

    .line 17
    const/4 v5, 0x0

    .line 18
    if-eqz v3, :cond_0

    .line 19
    .line 20
    const/4 v3, 0x1

    .line 21
    goto :goto_0

    .line 22
    :cond_0
    move v3, v5

    .line 23
    :goto_0
    const-class v6, Lcom/swmansion/enriched/markdown/spans/EmphasisSpan;

    .line 24
    .line 25
    invoke-interface {v0, v1, v2, v6}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object v6

    .line 29
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 30
    .line 31
    .line 32
    array-length v6, v6

    .line 33
    if-eqz v6, :cond_1

    .line 34
    .line 35
    const/4 v6, 0x1

    .line 36
    goto :goto_1

    .line 37
    :cond_1
    move v6, v5

    .line 38
    :goto_1
    const-class v7, Lcom/swmansion/enriched/markdown/spans/CodeSpan;

    .line 39
    .line 40
    invoke-interface {v0, v1, v2, v7}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    move-result-object v7

    .line 44
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 45
    .line 46
    .line 47
    array-length v7, v7

    .line 48
    if-eqz v7, :cond_2

    .line 49
    .line 50
    const/4 v7, 0x1

    .line 51
    goto :goto_2

    .line 52
    :cond_2
    move v7, v5

    .line 53
    :goto_2
    const-class v8, Lcom/swmansion/enriched/markdown/spans/StrikethroughSpan;

    .line 54
    .line 55
    invoke-interface {v0, v1, v2, v8}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 56
    .line 57
    .line 58
    move-result-object v8

    .line 59
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 60
    .line 61
    .line 62
    array-length v8, v8

    .line 63
    if-eqz v8, :cond_3

    .line 64
    .line 65
    const/4 v8, 0x1

    .line 66
    goto :goto_3

    .line 67
    :cond_3
    move v8, v5

    .line 68
    :goto_3
    const-class v9, Landroid/text/style/UnderlineSpan;

    .line 69
    .line 70
    invoke-interface {v0, v1, v2, v9}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 71
    .line 72
    .line 73
    move-result-object v9

    .line 74
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 75
    .line 76
    .line 77
    array-length v9, v9

    .line 78
    if-eqz v9, :cond_4

    .line 79
    .line 80
    const/4 v9, 0x1

    .line 81
    goto :goto_4

    .line 82
    :cond_4
    move v9, v5

    .line 83
    :goto_4
    const-class v10, Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan;

    .line 84
    .line 85
    invoke-interface {v0, v1, v2, v10}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 86
    .line 87
    .line 88
    move-result-object v10

    .line 89
    check-cast v10, [Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan;

    .line 90
    .line 91
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 92
    .line 93
    .line 94
    array-length v11, v10

    .line 95
    move v12, v5

    .line 96
    :goto_5
    if-ge v12, v11, :cond_6

    .line 97
    .line 98
    aget-object v13, v10, v12

    .line 99
    .line 100
    invoke-virtual {v13}, Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan;->getSpanType()Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;

    .line 101
    .line 102
    .line 103
    move-result-object v13

    .line 104
    sget-object v14, Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;->SUPERSCRIPT:Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;

    .line 105
    .line 106
    if-ne v13, v14, :cond_5

    .line 107
    .line 108
    const/4 v11, 0x1

    .line 109
    goto :goto_6

    .line 110
    :cond_5
    add-int/lit8 v12, v12, 0x1

    .line 111
    .line 112
    goto :goto_5

    .line 113
    :cond_6
    move v11, v5

    .line 114
    :goto_6
    array-length v12, v10

    .line 115
    move v13, v5

    .line 116
    :goto_7
    if-ge v13, v12, :cond_8

    .line 117
    .line 118
    aget-object v14, v10, v13

    .line 119
    .line 120
    invoke-virtual {v14}, Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan;->getSpanType()Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;

    .line 121
    .line 122
    .line 123
    move-result-object v14

    .line 124
    sget-object v15, Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;->SUBSCRIPT:Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;

    .line 125
    .line 126
    if-ne v14, v15, :cond_7

    .line 127
    .line 128
    const/4 v10, 0x1

    .line 129
    goto :goto_8

    .line 130
    :cond_7
    add-int/lit8 v13, v13, 0x1

    .line 131
    .line 132
    goto :goto_7

    .line 133
    :cond_8
    move v10, v5

    .line 134
    :goto_8
    const-class v12, Lcom/swmansion/enriched/markdown/spans/LinkSpan;

    .line 135
    .line 136
    invoke-interface {v0, v1, v2, v12}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 137
    .line 138
    .line 139
    move-result-object v12

    .line 140
    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 141
    .line 142
    .line 143
    new-instance v13, Ljava/util/ArrayList;

    .line 144
    .line 145
    invoke-direct {v13}, Ljava/util/ArrayList;-><init>()V

    .line 146
    .line 147
    .line 148
    array-length v14, v12

    .line 149
    move v15, v5

    .line 150
    :goto_9
    if-ge v15, v14, :cond_a

    .line 151
    .line 152
    aget-object v4, v12, v15

    .line 153
    .line 154
    move-object/from16 v16, v4

    .line 155
    .line 156
    check-cast v16, Lcom/swmansion/enriched/markdown/spans/LinkSpan;

    .line 157
    .line 158
    invoke-virtual/range {v16 .. v16}, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->getRecognizedLink()Z

    .line 159
    .line 160
    .line 161
    move-result v16

    .line 162
    if-nez v16, :cond_9

    .line 163
    .line 164
    invoke-interface {v13, v4}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 165
    .line 166
    .line 167
    :cond_9
    add-int/lit8 v15, v15, 0x1

    .line 168
    .line 169
    goto :goto_9

    .line 170
    :cond_a
    const-class v4, Lcom/swmansion/enriched/markdown/spans/HighlightSpan;

    .line 171
    .line 172
    invoke-interface {v0, v1, v2, v4}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 173
    .line 174
    .line 175
    move-result-object v0

    .line 176
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 177
    .line 178
    .line 179
    array-length v0, v0

    .line 180
    if-eqz v0, :cond_b

    .line 181
    .line 182
    const/4 v4, 0x1

    .line 183
    goto :goto_a

    .line 184
    :cond_b
    move v4, v5

    .line 185
    :goto_a
    if-eqz v7, :cond_c

    .line 186
    .line 187
    invoke-interface {v13}, Ljava/util/List;->isEmpty()Z

    .line 188
    .line 189
    .line 190
    move-result v0

    .line 191
    if-eqz v0, :cond_c

    .line 192
    .line 193
    const-string v0, "`"

    .line 194
    .line 195
    move-object/from16 v1, p2

    .line 196
    .line 197
    invoke-static {v0, v1, v0}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 198
    .line 199
    .line 200
    move-result-object v0

    .line 201
    goto :goto_b

    .line 202
    :cond_c
    move-object/from16 v1, p2

    .line 203
    .line 204
    move-object v0, v1

    .line 205
    :goto_b
    if-eqz v8, :cond_d

    .line 206
    .line 207
    const-string v1, "~~"

    .line 208
    .line 209
    invoke-static {v1, v0, v1}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 210
    .line 211
    .line 212
    move-result-object v0

    .line 213
    :cond_d
    if-eqz v10, :cond_e

    .line 214
    .line 215
    const-string v1, "~"

    .line 216
    .line 217
    invoke-static {v1, v0, v1}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 218
    .line 219
    .line 220
    move-result-object v0

    .line 221
    :cond_e
    if-eqz v11, :cond_f

    .line 222
    .line 223
    const-string v1, "^"

    .line 224
    .line 225
    invoke-static {v1, v0, v1}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 226
    .line 227
    .line 228
    move-result-object v0

    .line 229
    :cond_f
    if-eqz v9, :cond_10

    .line 230
    .line 231
    invoke-interface {v13}, Ljava/util/List;->isEmpty()Z

    .line 232
    .line 233
    .line 234
    move-result v1

    .line 235
    if-eqz v1, :cond_10

    .line 236
    .line 237
    const-string v1, "<u>"

    .line 238
    .line 239
    const-string v2, "</u>"

    .line 240
    .line 241
    invoke-static {v1, v0, v2}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 242
    .line 243
    .line 244
    move-result-object v0

    .line 245
    :cond_10
    if-eqz v6, :cond_11

    .line 246
    .line 247
    const-string v1, "*"

    .line 248
    .line 249
    invoke-static {v1, v0, v1}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 250
    .line 251
    .line 252
    move-result-object v0

    .line 253
    :cond_11
    if-eqz v3, :cond_12

    .line 254
    .line 255
    const-string v1, "**"

    .line 256
    .line 257
    invoke-static {v1, v0, v1}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 258
    .line 259
    .line 260
    move-result-object v0

    .line 261
    :cond_12
    invoke-interface {v13}, Ljava/util/Collection;->isEmpty()Z

    .line 262
    .line 263
    .line 264
    move-result v1

    .line 265
    if-nez v1, :cond_13

    .line 266
    .line 267
    invoke-interface {v13, v5}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 268
    .line 269
    .line 270
    move-result-object v1

    .line 271
    check-cast v1, Lcom/swmansion/enriched/markdown/spans/LinkSpan;

    .line 272
    .line 273
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->getUrl()Ljava/lang/String;

    .line 274
    .line 275
    .line 276
    move-result-object v1

    .line 277
    const-string v2, "]("

    .line 278
    .line 279
    const-string v3, ")"

    .line 280
    .line 281
    const-string v5, "["

    .line 282
    .line 283
    invoke-static {v5, v0, v2, v1, v3}, Les2;->k(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 284
    .line 285
    .line 286
    move-result-object v0

    .line 287
    :cond_13
    if-eqz v4, :cond_14

    .line 288
    .line 289
    const-string v1, "=="

    .line 290
    .line 291
    invoke-static {v1, v0, v1}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 292
    .line 293
    .line 294
    move-result-object v0

    .line 295
    :cond_14
    return-object v0
.end method

.method private final buildBlockPrefix(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    .locals 0

    .line 1
    new-instance p0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/StringBuilder;-><init>()V

    .line 4
    .line 5
    .line 6
    if-eqz p1, :cond_0

    .line 7
    .line 8
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 9
    .line 10
    .line 11
    :cond_0
    if-eqz p2, :cond_1

    .line 12
    .line 13
    invoke-virtual {p0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 14
    .line 15
    .line 16
    :cond_1
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0
.end method

.method private final detectBlockquote(Landroid/text/Spannable;IILcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;)Ljava/lang/String;
    .locals 4

    .line 1
    const-class p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;

    .line 2
    .line 3
    invoke-interface {p1, p2, p3, p0}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, [Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;

    .line 8
    .line 9
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    array-length p1, p0

    .line 13
    const/4 p2, 0x0

    .line 14
    const/4 p3, 0x1

    .line 15
    if-nez p1, :cond_0

    .line 16
    .line 17
    move-object p1, p2

    .line 18
    goto :goto_1

    .line 19
    :cond_0
    const/4 p1, 0x0

    .line 20
    aget-object p1, p0, p1

    .line 21
    .line 22
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->getDepth()I

    .line 23
    .line 24
    .line 25
    move-result p1

    .line 26
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 27
    .line 28
    .line 29
    move-result-object p1

    .line 30
    array-length v0, p0

    .line 31
    sub-int/2addr v0, p3

    .line 32
    if-gt p3, v0, :cond_2

    .line 33
    .line 34
    move v1, p3

    .line 35
    :goto_0
    aget-object v2, p0, v1

    .line 36
    .line 37
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->getDepth()I

    .line 38
    .line 39
    .line 40
    move-result v2

    .line 41
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 42
    .line 43
    .line 44
    move-result-object v2

    .line 45
    invoke-virtual {p1, v2}, Ljava/lang/Integer;->compareTo(Ljava/lang/Object;)I

    .line 46
    .line 47
    .line 48
    move-result v3

    .line 49
    if-gez v3, :cond_1

    .line 50
    .line 51
    move-object p1, v2

    .line 52
    :cond_1
    if-eq v1, v0, :cond_2

    .line 53
    .line 54
    add-int/lit8 v1, v1, 0x1

    .line 55
    .line 56
    goto :goto_0

    .line 57
    :cond_2
    :goto_1
    const/4 p0, -0x1

    .line 58
    if-eqz p1, :cond_3

    .line 59
    .line 60
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 61
    .line 62
    .line 63
    move-result p1

    .line 64
    goto :goto_2

    .line 65
    :cond_3
    move p1, p0

    .line 66
    :goto_2
    if-ltz p1, :cond_4

    .line 67
    .line 68
    invoke-virtual {p4, p1}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;->setBlockquoteDepth(I)V

    .line 69
    .line 70
    .line 71
    const-string p0, "> "

    .line 72
    .line 73
    add-int/2addr p1, p3

    .line 74
    invoke-static {p1, p0}, Lzq2;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 75
    .line 76
    .line 77
    move-result-object p0

    .line 78
    return-object p0

    .line 79
    :cond_4
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;->getBlockquoteDepth()I

    .line 80
    .line 81
    .line 82
    move-result p1

    .line 83
    if-ltz p1, :cond_5

    .line 84
    .line 85
    invoke-virtual {p4, p0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;->setBlockquoteDepth(I)V

    .line 86
    .line 87
    .line 88
    :cond_5
    return-object p2
.end method

.method private final detectList(Landroid/text/Spannable;IILcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;)Ljava/lang/String;
    .locals 4

    .line 1
    const-class p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 2
    .line 3
    invoke-interface {p1, p2, p3, p0}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    array-length p1, p0

    .line 11
    const/4 p2, 0x0

    .line 12
    if-nez p1, :cond_0

    .line 13
    .line 14
    move-object p1, p2

    .line 15
    goto :goto_1

    .line 16
    :cond_0
    const/4 p1, 0x0

    .line 17
    aget-object p1, p0, p1

    .line 18
    .line 19
    array-length p3, p0

    .line 20
    const/4 v0, 0x1

    .line 21
    sub-int/2addr p3, v0

    .line 22
    if-eqz p3, :cond_2

    .line 23
    .line 24
    move-object v1, p1

    .line 25
    check-cast v1, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 26
    .line 27
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getDepth()I

    .line 28
    .line 29
    .line 30
    move-result v1

    .line 31
    if-gt v0, p3, :cond_2

    .line 32
    .line 33
    :goto_0
    aget-object v2, p0, v0

    .line 34
    .line 35
    move-object v3, v2

    .line 36
    check-cast v3, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 37
    .line 38
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getDepth()I

    .line 39
    .line 40
    .line 41
    move-result v3

    .line 42
    if-ge v1, v3, :cond_1

    .line 43
    .line 44
    move-object p1, v2

    .line 45
    move v1, v3

    .line 46
    :cond_1
    if-eq v0, p3, :cond_2

    .line 47
    .line 48
    add-int/lit8 v0, v0, 0x1

    .line 49
    .line 50
    goto :goto_0

    .line 51
    :cond_2
    :goto_1
    check-cast p1, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 52
    .line 53
    if-nez p1, :cond_4

    .line 54
    .line 55
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;->getListDepth()I

    .line 56
    .line 57
    .line 58
    move-result p0

    .line 59
    if-ltz p0, :cond_3

    .line 60
    .line 61
    const/4 p0, -0x1

    .line 62
    invoke-virtual {p4, p0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;->setListDepth(I)V

    .line 63
    .line 64
    .line 65
    :cond_3
    return-object p2

    .line 66
    :cond_4
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getDepth()I

    .line 67
    .line 68
    .line 69
    move-result p0

    .line 70
    invoke-virtual {p4, p0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;->setListDepth(I)V

    .line 71
    .line 72
    .line 73
    const-string p0, "  "

    .line 74
    .line 75
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getDepth()I

    .line 76
    .line 77
    .line 78
    move-result p2

    .line 79
    invoke-static {p2, p0}, Lzq2;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 80
    .line 81
    .line 82
    move-result-object p0

    .line 83
    instance-of p2, p1, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;

    .line 84
    .line 85
    const-string p3, "- "

    .line 86
    .line 87
    if-eqz p2, :cond_6

    .line 88
    .line 89
    check-cast p1, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;

    .line 90
    .line 91
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->isChecked()Z

    .line 92
    .line 93
    .line 94
    move-result p1

    .line 95
    if-eqz p1, :cond_5

    .line 96
    .line 97
    const-string p1, "[x]"

    .line 98
    .line 99
    goto :goto_2

    .line 100
    :cond_5
    const-string p1, "[ ]"

    .line 101
    .line 102
    :goto_2
    new-instance p2, Ljava/lang/StringBuilder;

    .line 103
    .line 104
    invoke-direct {p2}, Ljava/lang/StringBuilder;-><init>()V

    .line 105
    .line 106
    .line 107
    invoke-virtual {p2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 108
    .line 109
    .line 110
    invoke-virtual {p2, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 111
    .line 112
    .line 113
    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 114
    .line 115
    .line 116
    const-string p0, " "

    .line 117
    .line 118
    invoke-virtual {p2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 119
    .line 120
    .line 121
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 122
    .line 123
    .line 124
    move-result-object p0

    .line 125
    return-object p0

    .line 126
    :cond_6
    instance-of p2, p1, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;

    .line 127
    .line 128
    if-eqz p2, :cond_7

    .line 129
    .line 130
    check-cast p1, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;

    .line 131
    .line 132
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;->getItemNumber()I

    .line 133
    .line 134
    .line 135
    move-result p1

    .line 136
    new-instance p2, Ljava/lang/StringBuilder;

    .line 137
    .line 138
    invoke-direct {p2}, Ljava/lang/StringBuilder;-><init>()V

    .line 139
    .line 140
    .line 141
    invoke-virtual {p2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 142
    .line 143
    .line 144
    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 145
    .line 146
    .line 147
    const-string p0, ". "

    .line 148
    .line 149
    invoke-virtual {p2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 150
    .line 151
    .line 152
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 153
    .line 154
    .line 155
    move-result-object p0

    .line 156
    return-object p0

    .line 157
    :cond_7
    invoke-static {p0, p3}, Lo50;->x(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 158
    .line 159
    .line 160
    move-result-object p0

    .line 161
    return-object p0
.end method

.method private final ensureBlankLine(Ljava/lang/StringBuilder;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->length()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    const-string p0, "\n\n"

    .line 8
    .line 9
    invoke-static {p1, p0}, Lrq2;->s(Ljava/lang/CharSequence;Ljava/lang/String;)Z

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    if-eqz v0, :cond_1

    .line 14
    .line 15
    :cond_0
    return-void

    .line 16
    :cond_1
    const-string v0, "\n"

    .line 17
    .line 18
    invoke-static {p1, v0}, Lrq2;->s(Ljava/lang/CharSequence;Ljava/lang/String;)Z

    .line 19
    .line 20
    .line 21
    move-result v1

    .line 22
    if-eqz v1, :cond_2

    .line 23
    .line 24
    move-object p0, v0

    .line 25
    :cond_2
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 26
    .line 27
    .line 28
    return-void
.end method

.method private final extractMathLatex(Landroid/text/Spannable;II)Ljava/lang/String;
    .locals 2

    .line 1
    const/4 p0, 0x0

    .line 2
    :try_start_0
    const-class v0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;

    .line 3
    .line 4
    sget v1, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->W:I

    .line 5
    .line 6
    invoke-interface {p1, p2, p3, v0}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    array-length p2, p1

    .line 14
    if-nez p2, :cond_0

    .line 15
    .line 16
    return-object p0

    .line 17
    :cond_0
    const-string p2, "latex"

    .line 18
    .line 19
    invoke-virtual {v0, p2}, Ljava/lang/Class;->getDeclaredField(Ljava/lang/String;)Ljava/lang/reflect/Field;

    .line 20
    .line 21
    .line 22
    move-result-object p2

    .line 23
    const/4 p3, 0x1

    .line 24
    invoke-virtual {p2, p3}, Ljava/lang/reflect/AccessibleObject;->setAccessible(Z)V

    .line 25
    .line 26
    .line 27
    const/4 p3, 0x0

    .line 28
    aget-object p1, p1, p3

    .line 29
    .line 30
    invoke-virtual {p2, p1}, Ljava/lang/reflect/Field;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object p1

    .line 34
    instance-of p2, p1, Ljava/lang/String;

    .line 35
    .line 36
    if-eqz p2, :cond_1

    .line 37
    .line 38
    check-cast p1, Ljava/lang/String;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 39
    .line 40
    return-object p1

    .line 41
    :catch_0
    :cond_1
    return-object p0
.end method

.method private final handleNewline(Landroid/text/Spannable;IILjava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;)V
    .locals 4

    .line 1
    const-class v0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;

    .line 2
    .line 3
    invoke-interface {p1, p2, p3, v0}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    array-length v0, v0

    .line 11
    const/4 v1, 0x1

    .line 12
    const/4 v2, 0x0

    .line 13
    if-eqz v0, :cond_0

    .line 14
    .line 15
    move v0, v1

    .line 16
    goto :goto_0

    .line 17
    :cond_0
    move v0, v2

    .line 18
    :goto_0
    const-class v3, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;

    .line 19
    .line 20
    invoke-interface {p1, p2, p3, v3}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object v3

    .line 24
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    .line 26
    .line 27
    array-length v3, v3

    .line 28
    if-nez v3, :cond_1

    .line 29
    .line 30
    const-class v3, Lcom/swmansion/enriched/markdown/spans/UnorderedListSpan;

    .line 31
    .line 32
    invoke-interface {p1, p2, p3, v3}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    move-result-object v3

    .line 36
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 37
    .line 38
    .line 39
    array-length v3, v3

    .line 40
    if-nez v3, :cond_1

    .line 41
    .line 42
    const-class v3, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;

    .line 43
    .line 44
    invoke-interface {p1, p2, p3, v3}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    move-result-object p1

    .line 48
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 49
    .line 50
    .line 51
    array-length p1, p1

    .line 52
    if-nez p1, :cond_1

    .line 53
    .line 54
    move v1, v2

    .line 55
    :cond_1
    const/4 p1, -0x1

    .line 56
    if-nez v0, :cond_2

    .line 57
    .line 58
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;->getBlockquoteDepth()I

    .line 59
    .line 60
    .line 61
    move-result p2

    .line 62
    if-ltz p2, :cond_2

    .line 63
    .line 64
    invoke-direct {p0, p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor;->ensureBlankLine(Ljava/lang/StringBuilder;)V

    .line 65
    .line 66
    .line 67
    invoke-virtual {p5, p1}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;->setBlockquoteDepth(I)V

    .line 68
    .line 69
    .line 70
    return-void

    .line 71
    :cond_2
    if-nez v1, :cond_3

    .line 72
    .line 73
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;->getListDepth()I

    .line 74
    .line 75
    .line 76
    move-result p2

    .line 77
    if-ltz p2, :cond_3

    .line 78
    .line 79
    invoke-direct {p0, p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor;->ensureBlankLine(Ljava/lang/StringBuilder;)V

    .line 80
    .line 81
    .line 82
    invoke-virtual {p5, p1}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;->setListDepth(I)V

    .line 83
    .line 84
    .line 85
    return-void

    .line 86
    :cond_3
    if-nez v0, :cond_4

    .line 87
    .line 88
    if-nez v1, :cond_4

    .line 89
    .line 90
    invoke-direct {p0, p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor;->ensureBlankLine(Ljava/lang/StringBuilder;)V

    .line 91
    .line 92
    .line 93
    return-void

    .line 94
    :cond_4
    const-string p0, "\n"

    .line 95
    .line 96
    invoke-static {p4, p0}, Lrq2;->s(Ljava/lang/CharSequence;Ljava/lang/String;)Z

    .line 97
    .line 98
    .line 99
    move-result p1

    .line 100
    if-nez p1, :cond_5

    .line 101
    .line 102
    invoke-virtual {p4, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 103
    .line 104
    .line 105
    :cond_5
    return-void
.end method

.method private final isAtLineStart(Ljava/lang/StringBuilder;)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->length()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    const-string p0, "\n"

    .line 8
    .line 9
    invoke-static {p1, p0}, Lrq2;->s(Ljava/lang/CharSequence;Ljava/lang/String;)Z

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    if-eqz p0, :cond_1

    .line 14
    .line 15
    :cond_0
    const/4 p0, 0x1

    .line 16
    return p0

    .line 17
    :cond_1
    const/4 p0, 0x0

    .line 18
    return p0
.end method

.method private final processSegment(Landroid/text/Spannable;Ljava/lang/String;IILjava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$HeadingAccumulator;)Z
    .locals 4

    .line 1
    const-class v0, Lcom/swmansion/enriched/markdown/spans/ThematicBreakSpan;

    .line 2
    .line 3
    invoke-interface {p1, p3, p4, v0}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, [Lcom/swmansion/enriched/markdown/spans/ThematicBreakSpan;

    .line 8
    .line 9
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    array-length v0, v0

    .line 13
    const/4 v1, 0x1

    .line 14
    if-nez v0, :cond_7

    .line 15
    .line 16
    const-string v0, "\ufffc"

    .line 17
    .line 18
    invoke-static {p2, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    const/4 v2, 0x0

    .line 23
    if-nez v0, :cond_0

    .line 24
    .line 25
    const-string v0, "\u200b"

    .line 26
    .line 27
    invoke-static {p2, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 28
    .line 29
    .line 30
    move-result v0

    .line 31
    if-eqz v0, :cond_1

    .line 32
    .line 33
    :cond_0
    const-class v0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 34
    .line 35
    invoke-interface {p1, p3, p4, v0}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-result-object v0

    .line 39
    check-cast v0, [Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 40
    .line 41
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 42
    .line 43
    .line 44
    array-length v3, v0

    .line 45
    if-nez v3, :cond_6

    .line 46
    .line 47
    invoke-direct {p0, p1, p3, p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor;->extractMathLatex(Landroid/text/Spannable;II)Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object v0

    .line 51
    if-eqz v0, :cond_1

    .line 52
    .line 53
    new-instance p0, Ljava/lang/StringBuilder;

    .line 54
    .line 55
    const-string p1, "$"

    .line 56
    .line 57
    invoke-direct {p0, p1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 58
    .line 59
    .line 60
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 61
    .line 62
    .line 63
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 64
    .line 65
    .line 66
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 67
    .line 68
    .line 69
    move-result-object p0

    .line 70
    invoke-virtual {p5, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 71
    .line 72
    .line 73
    return v1

    .line 74
    :cond_1
    invoke-interface {p2}, Ljava/lang/CharSequence;->length()I

    .line 75
    .line 76
    .line 77
    move-result v0

    .line 78
    if-nez v0, :cond_2

    .line 79
    .line 80
    return v1

    .line 81
    :cond_2
    const-string v0, "\n"

    .line 82
    .line 83
    invoke-static {p2, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 84
    .line 85
    .line 86
    move-result v0

    .line 87
    if-nez v0, :cond_5

    .line 88
    .line 89
    const-string v0, "\n\n"

    .line 90
    .line 91
    invoke-static {p2, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 92
    .line 93
    .line 94
    move-result v0

    .line 95
    if-nez v0, :cond_5

    .line 96
    .line 97
    const-class v0, Lcom/swmansion/enriched/markdown/spans/HeadingSpan;

    .line 98
    .line 99
    invoke-interface {p1, p3, p4, v0}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 100
    .line 101
    .line 102
    move-result-object v0

    .line 103
    check-cast v0, [Lcom/swmansion/enriched/markdown/spans/HeadingSpan;

    .line 104
    .line 105
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 106
    .line 107
    .line 108
    array-length v3, v0

    .line 109
    if-nez v3, :cond_4

    .line 110
    .line 111
    invoke-virtual {p7, p5, p6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$HeadingAccumulator;->flush(Ljava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;)V

    .line 112
    .line 113
    .line 114
    const-class p7, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;

    .line 115
    .line 116
    invoke-interface {p1, p3, p4, p7}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 117
    .line 118
    .line 119
    move-result-object p1

    .line 120
    check-cast p1, [Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;

    .line 121
    .line 122
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 123
    .line 124
    .line 125
    array-length p1, p1

    .line 126
    if-nez p1, :cond_3

    .line 127
    .line 128
    return v2

    .line 129
    :cond_3
    invoke-direct {p0, p2, p5, p6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor;->appendCodeBlock(Ljava/lang/String;Ljava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;)V

    .line 130
    .line 131
    .line 132
    return v1

    .line 133
    :cond_4
    aget-object p0, v0, v2

    .line 134
    .line 135
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spans/HeadingSpan;->getLevel()I

    .line 136
    .line 137
    .line 138
    move-result p0

    .line 139
    invoke-virtual {p7, p0, p2, p5, p6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$HeadingAccumulator;->accumulate(ILjava/lang/String;Ljava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;)V

    .line 140
    .line 141
    .line 142
    return v1

    .line 143
    :cond_5
    move-object p2, p1

    .line 144
    move-object p1, p0

    .line 145
    invoke-direct/range {p1 .. p6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor;->handleNewline(Landroid/text/Spannable;IILjava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;)V

    .line 146
    .line 147
    .line 148
    return v1

    .line 149
    :cond_6
    move-object p1, p0

    .line 150
    aget-object p0, v0, v2

    .line 151
    .line 152
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 153
    .line 154
    .line 155
    invoke-direct {p1, p0, p5, p6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor;->appendImage(Lcom/swmansion/enriched/markdown/spans/ImageSpan;Ljava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;)V

    .line 156
    .line 157
    .line 158
    return v1

    .line 159
    :cond_7
    move-object p1, p0

    .line 160
    invoke-direct {p1, p5, p6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor;->appendThematicBreak(Ljava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;)V

    .line 161
    .line 162
    .line 163
    return v1
.end method


# virtual methods
.method public final extractFromSpannable(Landroid/text/Spannable;II)Ljava/lang/String;
    .locals 12

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v5, Ljava/lang/StringBuilder;

    .line 5
    .line 6
    invoke-direct {v5}, Ljava/lang/StringBuilder;-><init>()V

    .line 7
    .line 8
    .line 9
    new-instance v6, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;

    .line 10
    .line 11
    const/4 v10, 0x7

    .line 12
    const/4 v11, 0x0

    .line 13
    const/4 v7, 0x0

    .line 14
    const/4 v8, 0x0

    .line 15
    const/4 v9, 0x0

    .line 16
    invoke-direct/range {v6 .. v11}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;-><init>(IIZILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 17
    .line 18
    .line 19
    new-instance v7, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$HeadingAccumulator;

    .line 20
    .line 21
    invoke-direct {v7}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$HeadingAccumulator;-><init>()V

    .line 22
    .line 23
    .line 24
    move v3, p2

    .line 25
    :goto_0
    if-ge v3, p3, :cond_1

    .line 26
    .line 27
    const-class p2, Ljava/lang/Object;

    .line 28
    .line 29
    invoke-interface {p1, v3, p3, p2}, Landroid/text/Spanned;->nextSpanTransition(IILjava/lang/Class;)I

    .line 30
    .line 31
    .line 32
    move-result v4

    .line 33
    invoke-interface {p1, v3, v4}, Ljava/lang/CharSequence;->subSequence(II)Ljava/lang/CharSequence;

    .line 34
    .line 35
    .line 36
    move-result-object p2

    .line 37
    invoke-virtual {p2}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object v2

    .line 41
    move-object v0, p0

    .line 42
    move-object v1, p1

    .line 43
    invoke-direct/range {v0 .. v7}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor;->processSegment(Landroid/text/Spannable;Ljava/lang/String;IILjava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$HeadingAccumulator;)Z

    .line 44
    .line 45
    .line 46
    move-result p0

    .line 47
    if-nez p0, :cond_0

    .line 48
    .line 49
    invoke-direct/range {v0 .. v6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor;->appendFormattedSegment(Landroid/text/Spannable;Ljava/lang/String;IILjava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;)V

    .line 50
    .line 51
    .line 52
    :cond_0
    move-object p0, v0

    .line 53
    move-object p1, v1

    .line 54
    move v3, v4

    .line 55
    goto :goto_0

    .line 56
    :cond_1
    invoke-virtual {v7, v5, v6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$HeadingAccumulator;->flush(Ljava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor$ExtractionState;)V

    .line 57
    .line 58
    .line 59
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 60
    .line 61
    .line 62
    move-result-object p0

    .line 63
    return-object p0
.end method

.method public final getMarkdownForSelection(Landroid/widget/TextView;)Ljava/lang/String;
    .locals 5

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Landroid/widget/TextView;->getSelectionStart()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    invoke-virtual {p1}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    const/4 v2, 0x0

    .line 13
    if-ltz v0, :cond_3

    .line 14
    .line 15
    if-ltz v1, :cond_3

    .line 16
    .line 17
    if-ge v0, v1, :cond_3

    .line 18
    .line 19
    invoke-virtual {p1}, Landroid/widget/TextView;->getText()Ljava/lang/CharSequence;

    .line 20
    .line 21
    .line 22
    move-result-object v3

    .line 23
    instance-of v4, v3, Landroid/text/Spannable;

    .line 24
    .line 25
    if-eqz v4, :cond_0

    .line 26
    .line 27
    check-cast v3, Landroid/text/Spannable;

    .line 28
    .line 29
    goto :goto_0

    .line 30
    :cond_0
    move-object v3, v2

    .line 31
    :goto_0
    if-nez v3, :cond_1

    .line 32
    .line 33
    return-object v2

    .line 34
    :cond_1
    if-nez v0, :cond_2

    .line 35
    .line 36
    invoke-virtual {p1}, Landroid/widget/TextView;->getText()Ljava/lang/CharSequence;

    .line 37
    .line 38
    .line 39
    move-result-object v2

    .line 40
    invoke-interface {v2}, Ljava/lang/CharSequence;->length()I

    .line 41
    .line 42
    .line 43
    move-result v2

    .line 44
    add-int/lit8 v2, v2, -0x1

    .line 45
    .line 46
    if-lt v1, v2, :cond_2

    .line 47
    .line 48
    instance-of v2, p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 49
    .line 50
    if-eqz v2, :cond_2

    .line 51
    .line 52
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 53
    .line 54
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->getCurrentMarkdown()Ljava/lang/String;

    .line 55
    .line 56
    .line 57
    move-result-object p1

    .line 58
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 59
    .line 60
    .line 61
    move-result v2

    .line 62
    if-lez v2, :cond_2

    .line 63
    .line 64
    return-object p1

    .line 65
    :cond_2
    invoke-virtual {p0, v3, v0, v1}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor;->extractFromSpannable(Landroid/text/Spannable;II)Ljava/lang/String;

    .line 66
    .line 67
    .line 68
    move-result-object p0

    .line 69
    return-object p0

    .line 70
    :cond_3
    return-object v2
.end method
