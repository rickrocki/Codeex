.class public final Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentRenderer;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final INSTANCE:Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentRenderer;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentRenderer;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentRenderer;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentRenderer;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentRenderer;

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

.method private final countTaskItems(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)I
    .locals 3

    .line 1
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getType()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    sget-object v0, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->ListItem:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 6
    .line 7
    const/4 v1, 0x0

    .line 8
    if-ne p0, v0, :cond_0

    .line 9
    .line 10
    const-string p0, "isTask"

    .line 11
    .line 12
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getAttribute(Ljava/lang/String;)Ljava/lang/String;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    const-string v0, "true"

    .line 17
    .line 18
    invoke-static {p0, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 19
    .line 20
    .line 21
    move-result p0

    .line 22
    if-eqz p0, :cond_0

    .line 23
    .line 24
    const/4 p0, 0x1

    .line 25
    goto :goto_0

    .line 26
    :cond_0
    move p0, v1

    .line 27
    :goto_0
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getChildren()Ljava/util/List;

    .line 28
    .line 29
    .line 30
    move-result-object p1

    .line 31
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 32
    .line 33
    .line 34
    move-result-object p1

    .line 35
    :goto_1
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 36
    .line 37
    .line 38
    move-result v0

    .line 39
    if-eqz v0, :cond_1

    .line 40
    .line 41
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 42
    .line 43
    .line 44
    move-result-object v0

    .line 45
    check-cast v0, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 46
    .line 47
    sget-object v2, Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentRenderer;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentRenderer;

    .line 48
    .line 49
    invoke-direct {v2, v0}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentRenderer;->countTaskItems(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)I

    .line 50
    .line 51
    .line 52
    move-result v0

    .line 53
    add-int/2addr v1, v0

    .line 54
    goto :goto_1

    .line 55
    :cond_1
    add-int/2addr p0, v1

    .line 56
    return p0
.end method

.method public static synthetic render$default(Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentRenderer;Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;IILjava/lang/Object;)Ljava/util/List;
    .locals 1

    .line 1
    and-int/lit8 p10, p9, 0x20

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    if-eqz p10, :cond_0

    .line 5
    .line 6
    move-object p6, v0

    .line 7
    :cond_0
    and-int/lit8 p10, p9, 0x40

    .line 8
    .line 9
    if-eqz p10, :cond_1

    .line 10
    .line 11
    move-object p7, v0

    .line 12
    :cond_1
    and-int/lit16 p9, p9, 0x80

    .line 13
    .line 14
    if-eqz p9, :cond_2

    .line 15
    .line 16
    const/4 p8, 0x0

    .line 17
    :cond_2
    invoke-virtual/range {p0 .. p8}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentRenderer;->render(Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;I)Ljava/util/List;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    return-object p0
.end method

.method private final renderTextSegment(Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;I)Li12;
    .locals 8
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;",
            ">;",
            "Lcom/swmansion/enriched/markdown/styles/StyleConfig;",
            "Landroid/content/Context;",
            "Lkotlin/jvm/functions/Function1;",
            "Lkotlin/jvm/functions/Function1;",
            "Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;",
            "Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;",
            "I)",
            "Li12;"
        }
    .end annotation

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/renderer/Renderer;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/renderer/Renderer;-><init>()V

    .line 4
    .line 5
    .line 6
    invoke-virtual {v0, p2, p3, p7}, Lcom/swmansion/enriched/markdown/renderer/Renderer;->configure(Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;)V

    .line 7
    .line 8
    .line 9
    if-eqz p6, :cond_0

    .line 10
    .line 11
    move-object v1, v0

    .line 12
    new-instance v0, Lcom/swmansion/enriched/markdown/renderer/BlockquoteTextRenderer;

    .line 13
    .line 14
    invoke-direct {v0, p6}, Lcom/swmansion/enriched/markdown/renderer/BlockquoteTextRenderer;-><init>(Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;)V

    .line 15
    .line 16
    .line 17
    move-object v2, p1

    .line 18
    move-object v3, p4

    .line 19
    move-object v4, p5

    .line 20
    move/from16 v5, p8

    .line 21
    .line 22
    invoke-virtual/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/renderer/BlockquoteTextRenderer;->render(Lcom/swmansion/enriched/markdown/renderer/Renderer;Ljava/util/List;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;I)Landroid/text/SpannableStringBuilder;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    move-object v0, v1

    .line 27
    goto :goto_0

    .line 28
    :cond_0
    const/16 v6, 0x8

    .line 29
    .line 30
    const/4 v7, 0x0

    .line 31
    const/4 v4, 0x0

    .line 32
    move-object v2, p4

    .line 33
    move-object v3, p5

    .line 34
    move/from16 v5, p8

    .line 35
    .line 36
    move-object v1, p1

    .line 37
    invoke-static/range {v0 .. v7}, Lcom/swmansion/enriched/markdown/renderer/Renderer;->renderContent$default(Lcom/swmansion/enriched/markdown/renderer/Renderer;Ljava/util/List;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/renderer/BlockquoteTextRenderer;IILjava/lang/Object;)Landroid/text/SpannableStringBuilder;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    :goto_0
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/Renderer;->getTaskItemCount()I

    .line 42
    .line 43
    .line 44
    move-result v2

    .line 45
    sget-object p3, Lcom/swmansion/enriched/markdown/segments/SegmentSignature;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentSignature;

    .line 46
    .line 47
    invoke-virtual {p3, p1}, Lcom/swmansion/enriched/markdown/segments/SegmentSignature;->signatureForNodes(Ljava/util/List;)J

    .line 48
    .line 49
    .line 50
    move-result-wide p4

    .line 51
    const-wide v3, 0x7465787400000000L    # 4.919137279352389E252

    .line 52
    .line 53
    .line 54
    .line 55
    .line 56
    xor-long/2addr p4, v3

    .line 57
    if-le v2, v5, :cond_1

    .line 58
    .line 59
    const/4 p1, 0x1

    .line 60
    goto :goto_1

    .line 61
    :cond_1
    const/4 p1, 0x0

    .line 62
    :goto_1
    invoke-virtual {p3, p4, p5, v5, p1}, Lcom/swmansion/enriched/markdown/segments/SegmentSignature;->withTaskIndexOffset(JIZ)J

    .line 63
    .line 64
    .line 65
    move-result-wide p3

    .line 66
    new-instance p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Text;

    .line 67
    .line 68
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/Renderer;->getCollectedImageSpans()Ljava/util/List;

    .line 69
    .line 70
    .line 71
    move-result-object p5

    .line 72
    invoke-static {p5}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 73
    .line 74
    .line 75
    move-result-object p5

    .line 76
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getNeedsJustify()Z

    .line 77
    .line 78
    .line 79
    move-result p2

    .line 80
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/Renderer;->getLastElementMarginBottom()F

    .line 81
    .line 82
    .line 83
    move-result v0

    .line 84
    move-wide p6, p3

    .line 85
    move-object p3, p5

    .line 86
    move p5, v0

    .line 87
    move p4, p2

    .line 88
    move-object p2, p0

    .line 89
    invoke-direct/range {p1 .. p7}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Text;-><init>(Landroid/text/Spannable;Ljava/util/List;ZFJ)V

    .line 90
    .line 91
    .line 92
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 93
    .line 94
    .line 95
    move-result-object p0

    .line 96
    new-instance p2, Li12;

    .line 97
    .line 98
    invoke-direct {p2, p1, p0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 99
    .line 100
    .line 101
    return-object p2
.end method


# virtual methods
.method public final render(Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;I)Ljava/util/List;
    .locals 9
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "+",
            "Lcom/swmansion/enriched/markdown/segments/MarkdownSegment;",
            ">;",
            "Lcom/swmansion/enriched/markdown/styles/StyleConfig;",
            "Landroid/content/Context;",
            "Lkotlin/jvm/functions/Function1;",
            "Lkotlin/jvm/functions/Function1;",
            "Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;",
            "Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;",
            "I)",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/segments/RenderedSegment;",
            ">;"
        }
    .end annotation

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
    new-instance p0, Ljava/util/ArrayList;

    .line 11
    .line 12
    const/16 v0, 0xa

    .line 13
    .line 14
    invoke-static {p1, v0}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 15
    .line 16
    .line 17
    move-result v0

    .line 18
    invoke-direct {p0, v0}, Ljava/util/ArrayList;-><init>(I)V

    .line 19
    .line 20
    .line 21
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    move/from16 v8, p8

    .line 26
    .line 27
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 28
    .line 29
    .line 30
    move-result v0

    .line 31
    if-eqz v0, :cond_8

    .line 32
    .line 33
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object v0

    .line 37
    check-cast v0, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment;

    .line 38
    .line 39
    instance-of v1, v0, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Text;

    .line 40
    .line 41
    if-eqz v1, :cond_0

    .line 42
    .line 43
    move-object v1, v0

    .line 44
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentRenderer;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentRenderer;

    .line 45
    .line 46
    check-cast v1, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Text;

    .line 47
    .line 48
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Text;->getNodes()Ljava/util/List;

    .line 49
    .line 50
    .line 51
    move-result-object v1

    .line 52
    move-object v2, p2

    .line 53
    move-object v3, p3

    .line 54
    move-object v4, p4

    .line 55
    move-object v5, p5

    .line 56
    move-object v6, p6

    .line 57
    move-object/from16 v7, p7

    .line 58
    .line 59
    invoke-direct/range {v0 .. v8}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentRenderer;->renderTextSegment(Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;I)Li12;

    .line 60
    .line 61
    .line 62
    move-result-object v0

    .line 63
    iget-object v1, v0, Li12;->W:Ljava/lang/Object;

    .line 64
    .line 65
    check-cast v1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Text;

    .line 66
    .line 67
    iget-object v0, v0, Li12;->X:Ljava/lang/Object;

    .line 68
    .line 69
    check-cast v0, Ljava/lang/Number;

    .line 70
    .line 71
    invoke-virtual {v0}, Ljava/lang/Number;->intValue()I

    .line 72
    .line 73
    .line 74
    move-result v0

    .line 75
    move v8, v0

    .line 76
    goto/16 :goto_3

    .line 77
    .line 78
    :cond_0
    move-object v1, v0

    .line 79
    nop

    .line 80
    instance-of v0, v1, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Table;

    .line 81
    .line 82
    if-eqz v0, :cond_1

    .line 83
    .line 84
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/SegmentSignature;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentSignature;

    .line 85
    .line 86
    check-cast v1, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Table;

    .line 87
    .line 88
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Table;->getNode()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 89
    .line 90
    .line 91
    move-result-object v2

    .line 92
    invoke-virtual {v0, v2}, Lcom/swmansion/enriched/markdown/segments/SegmentSignature;->signatureForNode(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)J

    .line 93
    .line 94
    .line 95
    move-result-wide v2

    .line 96
    const-wide v4, 0x7461626c00000000L    # 3.982975139837631E252

    .line 97
    .line 98
    .line 99
    .line 100
    .line 101
    xor-long/2addr v2, v4

    .line 102
    new-instance v0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Table;

    .line 103
    .line 104
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Table;->getNode()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 105
    .line 106
    .line 107
    move-result-object v1

    .line 108
    invoke-direct {v0, v1, v2, v3}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Table;-><init>(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;J)V

    .line 109
    .line 110
    .line 111
    :goto_1
    move-object v1, v0

    .line 112
    goto/16 :goto_3

    .line 113
    .line 114
    :cond_1
    instance-of v0, v1, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Math;

    .line 115
    .line 116
    const/4 v2, 0x0

    .line 117
    if-eqz v0, :cond_2

    .line 118
    .line 119
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/SegmentSignature;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentSignature;

    .line 120
    .line 121
    invoke-virtual {v0, v2}, Lcom/swmansion/enriched/markdown/segments/SegmentSignature;->signatureForNode(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)J

    .line 122
    .line 123
    .line 124
    move-result-wide v2

    .line 125
    const-wide v4, 0x6d61746800000000L    # 7.701929701647364E218

    .line 126
    .line 127
    .line 128
    .line 129
    .line 130
    xor-long/2addr v2, v4

    .line 131
    check-cast v1, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Math;

    .line 132
    .line 133
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Math;->getLatex()Ljava/lang/String;

    .line 134
    .line 135
    .line 136
    move-result-object v4

    .line 137
    invoke-virtual {v0, v2, v3, v4}, Lcom/swmansion/enriched/markdown/segments/SegmentSignature;->fnvMixString$com_dsh_mobile_react_native_enriched_markdown_release(JLjava/lang/String;)J

    .line 138
    .line 139
    .line 140
    move-result-wide v2

    .line 141
    new-instance v0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Math;

    .line 142
    .line 143
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Math;->getLatex()Ljava/lang/String;

    .line 144
    .line 145
    .line 146
    move-result-object v1

    .line 147
    invoke-direct {v0, v1, v2, v3}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Math;-><init>(Ljava/lang/String;J)V

    .line 148
    .line 149
    .line 150
    goto :goto_1

    .line 151
    :cond_2
    instance-of v0, v1, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$CodeBlock;

    .line 152
    .line 153
    if-eqz v0, :cond_3

    .line 154
    .line 155
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/SegmentSignature;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentSignature;

    .line 156
    .line 157
    check-cast v1, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$CodeBlock;

    .line 158
    .line 159
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$CodeBlock;->getNode()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 160
    .line 161
    .line 162
    move-result-object v2

    .line 163
    invoke-virtual {v0, v2}, Lcom/swmansion/enriched/markdown/segments/SegmentSignature;->signatureForNode(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)J

    .line 164
    .line 165
    .line 166
    move-result-wide v2

    .line 167
    const-wide v4, 0x63626c6b00000000L    # 5.562370060567387E170

    .line 168
    .line 169
    .line 170
    .line 171
    .line 172
    xor-long/2addr v2, v4

    .line 173
    new-instance v0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;

    .line 174
    .line 175
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$CodeBlock;->getNode()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 176
    .line 177
    .line 178
    move-result-object v1

    .line 179
    invoke-direct {v0, v1, v2, v3}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;-><init>(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;J)V

    .line 180
    .line 181
    .line 182
    goto :goto_1

    .line 183
    :cond_3
    instance-of v0, v1, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Blockquote;

    .line 184
    .line 185
    if-eqz v0, :cond_5

    .line 186
    .line 187
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentRenderer;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentRenderer;

    .line 188
    .line 189
    check-cast v1, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Blockquote;

    .line 190
    .line 191
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Blockquote;->getNode()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 192
    .line 193
    .line 194
    move-result-object v2

    .line 195
    invoke-direct {v0, v2}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentRenderer;->countTaskItems(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)I

    .line 196
    .line 197
    .line 198
    move-result v0

    .line 199
    sget-object v2, Lcom/swmansion/enriched/markdown/segments/SegmentSignature;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentSignature;

    .line 200
    .line 201
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Blockquote;->getNode()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 202
    .line 203
    .line 204
    move-result-object v3

    .line 205
    invoke-virtual {v2, v3}, Lcom/swmansion/enriched/markdown/segments/SegmentSignature;->signatureForNode(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)J

    .line 206
    .line 207
    .line 208
    move-result-wide v3

    .line 209
    const-wide v5, 0x6271746500000000L    # 1.6082337436881604E166

    .line 210
    .line 211
    .line 212
    .line 213
    .line 214
    xor-long/2addr v3, v5

    .line 215
    if-lez v0, :cond_4

    .line 216
    .line 217
    const/4 v5, 0x1

    .line 218
    goto :goto_2

    .line 219
    :cond_4
    const/4 v5, 0x0

    .line 220
    :goto_2
    invoke-virtual {v2, v3, v4, v8, v5}, Lcom/swmansion/enriched/markdown/segments/SegmentSignature;->withTaskIndexOffset(JIZ)J

    .line 221
    .line 222
    .line 223
    move-result-wide v2

    .line 224
    new-instance v4, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;

    .line 225
    .line 226
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Blockquote;->getNode()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 227
    .line 228
    .line 229
    move-result-object v1

    .line 230
    invoke-direct {v4, v1, v2, v3, v8}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;-><init>(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;JI)V

    .line 231
    .line 232
    .line 233
    add-int/2addr v8, v0

    .line 234
    move-object v1, v4

    .line 235
    goto :goto_3

    .line 236
    :cond_5
    instance-of v0, v1, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Video;

    .line 237
    .line 238
    if-eqz v0, :cond_6

    .line 239
    .line 240
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/SegmentSignature;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentSignature;

    .line 241
    .line 242
    check-cast v1, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Video;

    .line 243
    .line 244
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Video;->getNode()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 245
    .line 246
    .line 247
    move-result-object v2

    .line 248
    invoke-virtual {v0, v2}, Lcom/swmansion/enriched/markdown/segments/SegmentSignature;->signatureForNode(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)J

    .line 249
    .line 250
    .line 251
    move-result-wide v2

    .line 252
    const-wide v4, 0x7669646f00000000L    # 2.4986682674998037E262

    .line 253
    .line 254
    .line 255
    .line 256
    .line 257
    xor-long/2addr v2, v4

    .line 258
    new-instance v0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Video;

    .line 259
    .line 260
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Video;->getNode()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 261
    .line 262
    .line 263
    move-result-object v1

    .line 264
    invoke-direct {v0, v1, v2, v3}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Video;-><init>(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;J)V

    .line 265
    .line 266
    .line 267
    goto/16 :goto_1

    .line 268
    .line 269
    :cond_6
    instance-of v0, v1, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$BlockSlot;

    .line 270
    .line 271
    if-eqz v0, :cond_7

    .line 272
    .line 273
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/SegmentSignature;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentSignature;

    .line 274
    .line 275
    invoke-virtual {v0, v2}, Lcom/swmansion/enriched/markdown/segments/SegmentSignature;->signatureForNode(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)J

    .line 276
    .line 277
    .line 278
    move-result-wide v2

    .line 279
    check-cast v1, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$BlockSlot;

    .line 280
    .line 281
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$BlockSlot;->getSlotId()Ljava/lang/String;

    .line 282
    .line 283
    .line 284
    move-result-object v4

    .line 285
    invoke-virtual {v0, v2, v3, v4}, Lcom/swmansion/enriched/markdown/segments/SegmentSignature;->fnvMixString$com_dsh_mobile_react_native_enriched_markdown_release(JLjava/lang/String;)J

    .line 286
    .line 287
    .line 288
    move-result-wide v2

    .line 289
    const-wide v4, 0x626c736c00000000L    # 1.3106994857966069E166

    .line 290
    .line 291
    .line 292
    .line 293
    .line 294
    xor-long/2addr v2, v4

    .line 295
    new-instance v0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;

    .line 296
    .line 297
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$BlockSlot;->getSlotId()Ljava/lang/String;

    .line 298
    .line 299
    .line 300
    move-result-object v4

    .line 301
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$BlockSlot;->getKind()Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 302
    .line 303
    .line 304
    move-result-object v1

    .line 305
    invoke-direct {v0, v4, v1, v2, v3}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;-><init>(Ljava/lang/String;Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;J)V

    .line 306
    .line 307
    .line 308
    goto/16 :goto_1

    .line 309
    .line 310
    :goto_3
    invoke-virtual {p0, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 311
    .line 312
    .line 313
    goto/16 :goto_0

    .line 314
    .line 315
    :cond_7
    invoke-static {v1}, Loy3;->c(Ljava/lang/Object;)V

    .line 316
    .line 317
    .line 318
    throw v2

    .line 319
    :cond_8
    return-object p0
.end method
