.class public final Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Companion"
.end annotation


# direct methods
.method private constructor <init>()V
    .locals 0

    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic a(Lcom/swmansion/enriched/markdown/styles/StyleConfig;I)F
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$Companion;->measureBlockquoteNodeHeight$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;I)F

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private final estimateMathHeight(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)F
    .locals 1

    .line 1
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getMathStyle()Lcom/swmansion/enriched/markdown/styles/MathStyle;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/MathStyle;->getFontSize()F

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    const v0, 0x3fb33333    # 1.4f

    .line 10
    .line 11
    .line 12
    mul-float/2addr p0, v0

    .line 13
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getMathStyle()Lcom/swmansion/enriched/markdown/styles/MathStyle;

    .line 14
    .line 15
    .line 16
    move-result-object p1

    .line 17
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/MathStyle;->getPadding()F

    .line 18
    .line 19
    .line 20
    move-result p1

    .line 21
    const/high16 v0, 0x40000000    # 2.0f

    .line 22
    .line 23
    mul-float/2addr p1, v0

    .line 24
    add-float/2addr p1, p0

    .line 25
    return p1
.end method

.method public static synthetic measureBlockquoteNodeHeight$default(Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$Companion;Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;FLcom/swmansion/enriched/markdown/CodeBlockWrapCursor;Lcom/swmansion/enriched/markdown/segments/BlockSlotMeasurer;FFILjava/lang/Object;)F
    .locals 1

    .line 1
    and-int/lit8 p10, p9, 0x10

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    if-eqz p10, :cond_0

    .line 5
    .line 6
    move-object p5, v0

    .line 7
    :cond_0
    and-int/lit8 p10, p9, 0x20

    .line 8
    .line 9
    if-eqz p10, :cond_1

    .line 10
    .line 11
    move-object p6, v0

    .line 12
    :cond_1
    and-int/lit8 p10, p9, 0x40

    .line 13
    .line 14
    const/4 v0, 0x0

    .line 15
    if-eqz p10, :cond_2

    .line 16
    .line 17
    move p7, v0

    .line 18
    :cond_2
    and-int/lit16 p9, p9, 0x80

    .line 19
    .line 20
    if-eqz p9, :cond_3

    .line 21
    .line 22
    move p8, v0

    .line 23
    :cond_3
    invoke-virtual/range {p0 .. p8}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$Companion;->measureBlockquoteNodeHeight(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;FLcom/swmansion/enriched/markdown/CodeBlockWrapCursor;Lcom/swmansion/enriched/markdown/segments/BlockSlotMeasurer;FF)F

    .line 24
    .line 25
    .line 26
    move-result p0

    .line 27
    return p0
.end method

.method private static final measureBlockquoteNodeHeight$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;I)F
    .locals 0

    .line 1
    sget-object p1, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->Companion:Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$Companion;

    .line 2
    .line 3
    invoke-direct {p1, p0}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$Companion;->estimateMathHeight(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)F

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method


# virtual methods
.method public final admonitionHeaderContentHeight(Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;)F
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getFontSize()F

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    float-to-double v0, p0

    .line 9
    invoke-static {v0, v1}, Ljava/lang/Math;->ceil(D)D

    .line 10
    .line 11
    .line 12
    move-result-wide v0

    .line 13
    double-to-float p0, v0

    .line 14
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getFontSize()F

    .line 15
    .line 16
    .line 17
    move-result p1

    .line 18
    const v0, 0x3faccccd    # 1.35f

    .line 19
    .line 20
    .line 21
    mul-float/2addr p1, v0

    .line 22
    invoke-static {p0, p1}, Ljava/lang/Math;->max(FF)F

    .line 23
    .line 24
    .line 25
    move-result p0

    .line 26
    float-to-double p0, p0

    .line 27
    invoke-static {p0, p1}, Ljava/lang/Math;->ceil(D)D

    .line 28
    .line 29
    .line 30
    move-result-wide p0

    .line 31
    double-to-float p0, p0

    .line 32
    return p0
.end method

.method public final admonitionHeaderReservedHeight(Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;)F
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$Companion;->admonitionHeaderContentHeight(Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;)F

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getFontSize()F

    .line 9
    .line 10
    .line 11
    move-result p1

    .line 12
    const v0, 0x3ecccccd    # 0.4f

    .line 13
    .line 14
    .line 15
    mul-float/2addr p1, v0

    .line 16
    invoke-static {p1}, Lhj3;->b(F)I

    .line 17
    .line 18
    .line 19
    move-result p1

    .line 20
    int-to-float p1, p1

    .line 21
    add-float/2addr p0, p1

    .line 22
    return p0
.end method

.method public final measureBlockquoteNodeHeight(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;FLcom/swmansion/enriched/markdown/CodeBlockWrapCursor;Lcom/swmansion/enriched/markdown/segments/BlockSlotMeasurer;FF)F
    .locals 27

    .line 1
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual/range {p2 .. p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual/range {p3 .. p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual/range {p2 .. p2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getBlockquoteStyle()Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 11
    .line 12
    .line 13
    move-result-object v6

    .line 14
    invoke-virtual/range {p3 .. p3}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    invoke-virtual {v0}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    iget v0, v0, Landroid/util/DisplayMetrics;->density:F

    .line 23
    .line 24
    const/high16 v1, 0x41200000    # 10.0f

    .line 25
    .line 26
    mul-float/2addr v0, v1

    .line 27
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getBorderWidth()F

    .line 28
    .line 29
    .line 30
    move-result v1

    .line 31
    add-float/2addr v1, v0

    .line 32
    float-to-double v0, v1

    .line 33
    invoke-static {v0, v1}, Ljava/lang/Math;->ceil(D)D

    .line 34
    .line 35
    .line 36
    move-result-wide v0

    .line 37
    double-to-float v0, v0

    .line 38
    float-to-int v0, v0

    .line 39
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getPadding()F

    .line 40
    .line 41
    .line 42
    move-result v1

    .line 43
    float-to-double v1, v1

    .line 44
    invoke-static {v1, v2}, Ljava/lang/Math;->ceil(D)D

    .line 45
    .line 46
    .line 47
    move-result-wide v1

    .line 48
    double-to-float v1, v1

    .line 49
    float-to-int v1, v1

    .line 50
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getPadding()F

    .line 51
    .line 52
    .line 53
    move-result v2

    .line 54
    float-to-double v2, v2

    .line 55
    invoke-static {v2, v3}, Ljava/lang/Math;->ceil(D)D

    .line 56
    .line 57
    .line 58
    move-result-wide v2

    .line 59
    double-to-float v2, v2

    .line 60
    float-to-int v11, v2

    .line 61
    invoke-virtual/range {p1 .. p1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getType()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 62
    .line 63
    .line 64
    move-result-object v2

    .line 65
    sget-object v3, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->Admonition:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 66
    .line 67
    if-ne v2, v3, :cond_0

    .line 68
    .line 69
    move-object/from16 v2, p0

    .line 70
    .line 71
    invoke-virtual {v2, v6}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$Companion;->admonitionHeaderReservedHeight(Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;)F

    .line 72
    .line 73
    .line 74
    move-result v2

    .line 75
    float-to-double v2, v2

    .line 76
    invoke-static {v2, v3}, Ljava/lang/Math;->ceil(D)D

    .line 77
    .line 78
    .line 79
    move-result-wide v2

    .line 80
    double-to-float v2, v2

    .line 81
    :goto_0
    move v12, v2

    .line 82
    move/from16 v2, p4

    .line 83
    .line 84
    goto :goto_1

    .line 85
    :cond_0
    const/4 v2, 0x0

    .line 86
    goto :goto_0

    .line 87
    :goto_1
    float-to-double v2, v2

    .line 88
    invoke-static {v2, v3}, Ljava/lang/Math;->ceil(D)D

    .line 89
    .line 90
    .line 91
    move-result-wide v2

    .line 92
    double-to-float v2, v2

    .line 93
    int-to-float v13, v0

    .line 94
    sub-float/2addr v2, v13

    .line 95
    int-to-float v0, v1

    .line 96
    sub-float/2addr v2, v0

    .line 97
    const/high16 v0, 0x3f800000    # 1.0f

    .line 98
    .line 99
    cmpg-float v1, v2, v0

    .line 100
    .line 101
    if-gez v1, :cond_1

    .line 102
    .line 103
    move/from16 v18, v0

    .line 104
    .line 105
    goto :goto_2

    .line 106
    :cond_1
    move/from16 v18, v2

    .line 107
    .line 108
    :goto_2
    invoke-static/range {p1 .. p1}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentKt;->splitASTIntoSegments(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Ljava/util/List;

    .line 109
    .line 110
    .line 111
    move-result-object v1

    .line 112
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentRenderer;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentRenderer;

    .line 113
    .line 114
    const/16 v9, 0xc0

    .line 115
    .line 116
    const/4 v10, 0x0

    .line 117
    const/4 v4, 0x0

    .line 118
    const/4 v5, 0x0

    .line 119
    const/4 v7, 0x0

    .line 120
    const/4 v8, 0x0

    .line 121
    move-object/from16 v2, p2

    .line 122
    .line 123
    move-object/from16 v3, p3

    .line 124
    .line 125
    invoke-static/range {v0 .. v10}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentRenderer;->render$default(Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentRenderer;Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;IILjava/lang/Object;)Ljava/util/List;

    .line 126
    .line 127
    .line 128
    move-result-object v15

    .line 129
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getFontSize()F

    .line 130
    .line 131
    .line 132
    move-result v19

    .line 133
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/common/BreakStrategyUtils;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/common/BreakStrategyUtils;

    .line 134
    .line 135
    const/4 v1, 0x0

    .line 136
    invoke-virtual {v0, v1}, Lcom/swmansion/enriched/markdown/utils/common/BreakStrategyUtils;->resolveBreakStrategy(Ljava/lang/String;)I

    .line 137
    .line 138
    .line 139
    move-result v20

    .line 140
    sget-object v14, Lcom/swmansion/enriched/markdown/segments/SegmentHeightMeasurer;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentHeightMeasurer;

    .line 141
    .line 142
    new-instance v0, Lj;

    .line 143
    .line 144
    const/4 v1, 0x1

    .line 145
    invoke-direct {v0, v2, v1}, Lj;-><init>(Ljava/lang/Object;B)V

    .line 146
    .line 147
    .line 148
    add-float v25, p7, v13

    .line 149
    .line 150
    int-to-float v1, v11

    .line 151
    add-float v3, p8, v1

    .line 152
    .line 153
    add-float v26, v3, v12

    .line 154
    .line 155
    const/16 v21, 0x0

    .line 156
    .line 157
    move-object/from16 v17, p3

    .line 158
    .line 159
    move-object/from16 v23, p5

    .line 160
    .line 161
    move-object/from16 v24, p6

    .line 162
    .line 163
    move-object/from16 v22, v0

    .line 164
    .line 165
    move-object/from16 v16, v2

    .line 166
    .line 167
    invoke-virtual/range {v14 .. v26}, Lcom/swmansion/enriched/markdown/segments/SegmentHeightMeasurer;->measureSegmentsHeight(Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;FFIZLkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/CodeBlockWrapCursor;Lcom/swmansion/enriched/markdown/segments/BlockSlotMeasurer;FF)F

    .line 168
    .line 169
    .line 170
    move-result v0

    .line 171
    const/high16 v2, 0x40000000    # 2.0f

    .line 172
    .line 173
    mul-float/2addr v1, v2

    .line 174
    add-float/2addr v1, v0

    .line 175
    add-float/2addr v1, v12

    .line 176
    return v1
.end method
