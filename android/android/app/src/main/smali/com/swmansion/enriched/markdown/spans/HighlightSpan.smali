.class public final Lcom/swmansion/enriched/markdown/spans/HighlightSpan;
.super Landroid/text/style/CharacterStyle;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/text/style/LineBackgroundSpan;


# instance fields
.field private final backgroundPaint:Landroid/graphics/Paint;

.field private final blockStyle:Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

.field private final foregroundColor:I

.field private final styleCache:Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;Lcom/swmansion/enriched/markdown/renderer/BlockStyle;)V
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
    invoke-direct {p0}, Landroid/text/style/CharacterStyle;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/HighlightSpan;->styleCache:Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/spans/HighlightSpan;->blockStyle:Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

    .line 13
    .line 14
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/renderer/BlockStyle;->getColor()I

    .line 15
    .line 16
    .line 17
    move-result p2

    .line 18
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->getHighlightColorFor(I)I

    .line 19
    .line 20
    .line 21
    move-result p1

    .line 22
    iput p1, p0, Lcom/swmansion/enriched/markdown/spans/HighlightSpan;->foregroundColor:I

    .line 23
    .line 24
    new-instance p1, Landroid/graphics/Paint;

    .line 25
    .line 26
    const/4 p2, 0x1

    .line 27
    invoke-direct {p1, p2}, Landroid/graphics/Paint;-><init>(I)V

    .line 28
    .line 29
    .line 30
    sget-object p2, Landroid/graphics/Paint$Style;->FILL:Landroid/graphics/Paint$Style;

    .line 31
    .line 32
    invoke-virtual {p1, p2}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 33
    .line 34
    .line 35
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/HighlightSpan;->backgroundPaint:Landroid/graphics/Paint;

    .line 36
    .line 37
    return-void
.end method


# virtual methods
.method public drawBackground(Landroid/graphics/Canvas;Landroid/graphics/Paint;IIIIILjava/lang/CharSequence;III)V
    .locals 12

    .line 1
    move-object/from16 v2, p8

    .line 2
    .line 3
    move/from16 v3, p9

    .line 4
    .line 5
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/HighlightSpan;->styleCache:Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 15
    .line 16
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->getHighlightBackgroundColor()I

    .line 17
    .line 18
    .line 19
    move-result v8

    .line 20
    invoke-static {v8}, Landroid/graphics/Color;->alpha(I)I

    .line 21
    .line 22
    .line 23
    move-result v1

    .line 24
    if-eqz v1, :cond_4

    .line 25
    .line 26
    instance-of v1, v2, Landroid/text/Spanned;

    .line 27
    .line 28
    if-eqz v1, :cond_4

    .line 29
    .line 30
    move-object v1, v2

    .line 31
    check-cast v1, Landroid/text/Spanned;

    .line 32
    .line 33
    invoke-interface {v1, p0}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 34
    .line 35
    .line 36
    move-result v5

    .line 37
    invoke-interface {v1, p0}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 38
    .line 39
    .line 40
    move-result v9

    .line 41
    if-ltz v5, :cond_4

    .line 42
    .line 43
    if-ge v5, v9, :cond_4

    .line 44
    .line 45
    const/4 v4, 0x0

    .line 46
    const/4 v6, 0x1

    .line 47
    if-lt v5, v3, :cond_0

    .line 48
    .line 49
    move v10, v6

    .line 50
    :goto_0
    move/from16 v7, p10

    .line 51
    .line 52
    goto :goto_1

    .line 53
    :cond_0
    move v10, v4

    .line 54
    goto :goto_0

    .line 55
    :goto_1
    if-gt v9, v7, :cond_1

    .line 56
    .line 57
    move v11, v6

    .line 58
    goto :goto_2

    .line 59
    :cond_1
    move v11, v4

    .line 60
    :goto_2
    sget-object v4, Lcom/swmansion/enriched/markdown/spans/InlineBackgroundGeometry;->INSTANCE:Lcom/swmansion/enriched/markdown/spans/InlineBackgroundGeometry;

    .line 61
    .line 62
    invoke-virtual {v4, v1, v3}, Lcom/swmansion/enriched/markdown/spans/InlineBackgroundGeometry;->leadingMarginAt(Landroid/text/Spanned;I)I

    .line 63
    .line 64
    .line 65
    move-result v1

    .line 66
    if-eqz v10, :cond_2

    .line 67
    .line 68
    move v6, v7

    .line 69
    move v7, v1

    .line 70
    move-object v1, v4

    .line 71
    move v4, v6

    .line 72
    move-object v6, p2

    .line 73
    invoke-virtual/range {v1 .. v7}, Lcom/swmansion/enriched/markdown/spans/InlineBackgroundGeometry;->horizontalOffset(Ljava/lang/CharSequence;IIILandroid/graphics/Paint;I)F

    .line 74
    .line 75
    .line 76
    move-result v5

    .line 77
    int-to-float v2, p3

    .line 78
    add-float/2addr v5, v2

    .line 79
    :goto_3
    move v10, v5

    .line 80
    goto :goto_4

    .line 81
    :cond_2
    move v7, v1

    .line 82
    move-object v1, v4

    .line 83
    int-to-float v2, p3

    .line 84
    int-to-float v3, v7

    .line 85
    add-float v5, v2, v3

    .line 86
    .line 87
    goto :goto_3

    .line 88
    :goto_4
    if-eqz v11, :cond_3

    .line 89
    .line 90
    move-object v6, p2

    .line 91
    move-object/from16 v2, p8

    .line 92
    .line 93
    move/from16 v3, p9

    .line 94
    .line 95
    move/from16 v4, p10

    .line 96
    .line 97
    move v5, v9

    .line 98
    invoke-virtual/range {v1 .. v7}, Lcom/swmansion/enriched/markdown/spans/InlineBackgroundGeometry;->horizontalOffset(Ljava/lang/CharSequence;IIILandroid/graphics/Paint;I)F

    .line 99
    .line 100
    .line 101
    move-result v1

    .line 102
    int-to-float v0, p3

    .line 103
    add-float/2addr v1, v0

    .line 104
    goto :goto_5

    .line 105
    :cond_3
    move/from16 v0, p4

    .line 106
    .line 107
    int-to-float v1, v0

    .line 108
    :goto_5
    invoke-virtual {p2}, Landroid/graphics/Paint;->getFontMetricsInt()Landroid/graphics/Paint$FontMetricsInt;

    .line 109
    .line 110
    .line 111
    move-result-object p2

    .line 112
    move/from16 v0, p5

    .line 113
    .line 114
    int-to-float v0, v0

    .line 115
    iget v2, p2, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 116
    .line 117
    add-int v2, p6, v2

    .line 118
    .line 119
    int-to-float v2, v2

    .line 120
    invoke-static {v0, v2}, Ljava/lang/Math;->max(FF)F

    .line 121
    .line 122
    .line 123
    move-result v0

    .line 124
    move/from16 v2, p7

    .line 125
    .line 126
    int-to-float v2, v2

    .line 127
    iget p2, p2, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 128
    .line 129
    add-int p2, p6, p2

    .line 130
    .line 131
    int-to-float p2, p2

    .line 132
    invoke-static {v2, p2}, Ljava/lang/Math;->min(FF)F

    .line 133
    .line 134
    .line 135
    move-result p2

    .line 136
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/HighlightSpan;->backgroundPaint:Landroid/graphics/Paint;

    .line 137
    .line 138
    invoke-virtual {v2, v8}, Landroid/graphics/Paint;->setColor(I)V

    .line 139
    .line 140
    .line 141
    invoke-static {v10, v1}, Ljava/lang/Math;->min(FF)F

    .line 142
    .line 143
    .line 144
    move-result v2

    .line 145
    invoke-static {v10, v1}, Ljava/lang/Math;->max(FF)F

    .line 146
    .line 147
    .line 148
    move-result v1

    .line 149
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/HighlightSpan;->backgroundPaint:Landroid/graphics/Paint;

    .line 150
    .line 151
    move-object/from16 p8, p0

    .line 152
    .line 153
    move-object p3, p1

    .line 154
    move/from16 p7, p2

    .line 155
    .line 156
    move/from16 p5, v0

    .line 157
    .line 158
    move/from16 p6, v1

    .line 159
    .line 160
    move/from16 p4, v2

    .line 161
    .line 162
    invoke-virtual/range {p3 .. p8}, Landroid/graphics/Canvas;->drawRect(FFFFLandroid/graphics/Paint;)V

    .line 163
    .line 164
    .line 165
    :cond_4
    return-void
.end method

.method public updateDrawState(Landroid/text/TextPaint;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/HighlightSpan;->foregroundColor:I

    .line 5
    .line 6
    invoke-virtual {p1, p0}, Landroid/graphics/Paint;->setColor(I)V

    .line 7
    .line 8
    .line 9
    return-void
.end method
