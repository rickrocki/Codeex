.class public final Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;
.super Landroid/text/style/MetricAffectingSpan;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/text/style/LineBackgroundSpan;
.implements Landroid/text/style/LeadingMarginSpan;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan$Companion;

.field private static final sharedBackgroundPaint:Landroid/graphics/Paint;

.field private static final sharedBorderPaint:Landroid/graphics/Paint;


# instance fields
.field private final arcRect:Landroid/graphics/RectF;

.field private final code:Ljava/lang/String;

.field private final codeBlockStyle:Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

.field private final context:Landroid/content/Context;

.field private final language:Ljava/lang/String;

.field private final leadingIndent:I

.field private final path:Landroid/graphics/Path;

.field private final radiiArray:[F

.field private final rect:Landroid/graphics/RectF;

.field private final styleCache:Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;


# direct methods
.method static constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->Companion:Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan$Companion;

    .line 8
    .line 9
    new-instance v0, Landroid/graphics/Paint;

    .line 10
    .line 11
    const/4 v1, 0x1

    .line 12
    invoke-direct {v0, v1}, Landroid/graphics/Paint;-><init>(I)V

    .line 13
    .line 14
    .line 15
    sget-object v2, Landroid/graphics/Paint$Style;->FILL:Landroid/graphics/Paint$Style;

    .line 16
    .line 17
    invoke-virtual {v0, v2}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 18
    .line 19
    .line 20
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->sharedBackgroundPaint:Landroid/graphics/Paint;

    .line 21
    .line 22
    new-instance v0, Landroid/graphics/Paint;

    .line 23
    .line 24
    invoke-direct {v0, v1}, Landroid/graphics/Paint;-><init>(I)V

    .line 25
    .line 26
    .line 27
    sget-object v1, Landroid/graphics/Paint$Style;->STROKE:Landroid/graphics/Paint$Style;

    .line 28
    .line 29
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 30
    .line 31
    .line 32
    sget-object v1, Landroid/graphics/Paint$Cap;->BUTT:Landroid/graphics/Paint$Cap;

    .line 33
    .line 34
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setStrokeCap(Landroid/graphics/Paint$Cap;)V

    .line 35
    .line 36
    .line 37
    sget-object v1, Landroid/graphics/Paint$Join;->ROUND:Landroid/graphics/Paint$Join;

    .line 38
    .line 39
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setStrokeJoin(Landroid/graphics/Paint$Join;)V

    .line 40
    .line 41
    .line 42
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->sharedBorderPaint:Landroid/graphics/Paint;

    .line 43
    .line 44
    return-void
.end method

.method public constructor <init>(Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;Landroid/content/Context;Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;ILjava/lang/String;Ljava/lang/String;)V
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
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-direct {p0}, Landroid/text/style/MetricAffectingSpan;-><init>()V

    .line 17
    .line 18
    .line 19
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->codeBlockStyle:Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 20
    .line 21
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->context:Landroid/content/Context;

    .line 22
    .line 23
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->styleCache:Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 24
    .line 25
    iput p4, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->leadingIndent:I

    .line 26
    .line 27
    iput-object p5, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->code:Ljava/lang/String;

    .line 28
    .line 29
    iput-object p6, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->language:Ljava/lang/String;

    .line 30
    .line 31
    new-instance p1, Landroid/graphics/Path;

    .line 32
    .line 33
    invoke-direct {p1}, Landroid/graphics/Path;-><init>()V

    .line 34
    .line 35
    .line 36
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->path:Landroid/graphics/Path;

    .line 37
    .line 38
    new-instance p1, Landroid/graphics/RectF;

    .line 39
    .line 40
    invoke-direct {p1}, Landroid/graphics/RectF;-><init>()V

    .line 41
    .line 42
    .line 43
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->rect:Landroid/graphics/RectF;

    .line 44
    .line 45
    new-instance p1, Landroid/graphics/RectF;

    .line 46
    .line 47
    invoke-direct {p1}, Landroid/graphics/RectF;-><init>()V

    .line 48
    .line 49
    .line 50
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->arcRect:Landroid/graphics/RectF;

    .line 51
    .line 52
    const/16 p1, 0x8

    .line 53
    .line 54
    new-array p1, p1, [F

    .line 55
    .line 56
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->radiiArray:[F

    .line 57
    .line 58
    return-void
.end method

.method public synthetic constructor <init>(Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;Landroid/content/Context;Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;ILjava/lang/String;Ljava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 7

    and-int/lit8 p8, p7, 0x8

    if-eqz p8, :cond_0

    const/4 p4, 0x0

    :cond_0
    move v4, p4

    and-int/lit8 p4, p7, 0x10

    .line 59
    const-string p8, ""

    if-eqz p4, :cond_1

    move-object v5, p8

    goto :goto_0

    :cond_1
    move-object v5, p5

    :goto_0
    and-int/lit8 p7, p7, 0x20

    if-eqz p7, :cond_2

    move-object v6, p8

    :goto_1
    move-object v0, p0

    move-object v1, p1

    move-object v2, p2

    move-object v3, p3

    goto :goto_2

    :cond_2
    move-object v6, p6

    goto :goto_1

    :goto_2
    invoke-direct/range {v0 .. v6}, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;-><init>(Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;Landroid/content/Context;Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;ILjava/lang/String;Ljava/lang/String;)V

    return-void
.end method

.method private final applyTextStyle(Landroid/text/TextPaint;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->codeBlockStyle:Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->context:Landroid/content/Context;

    .line 4
    .line 5
    invoke-static {p1, v0, v1}, Lcom/swmansion/enriched/markdown/utils/text/extensions/TextPaintExtensionsKt;->applyCodeBlockTextStyle(Landroid/text/TextPaint;Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;Landroid/content/Context;)V

    .line 6
    .line 7
    .line 8
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->codeBlockStyle:Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 9
    .line 10
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getColor()I

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->styleCache:Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 15
    .line 16
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->getColorsToPreserve()[I

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    array-length v1, p0

    .line 21
    invoke-static {p0, v1}, Ljava/util/Arrays;->copyOf([II)[I

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    invoke-static {p1, v0, p0}, Lcom/swmansion/enriched/markdown/utils/text/extensions/TextPaintExtensionsKt;->applyColorPreserving(Landroid/text/TextPaint;I[I)V

    .line 26
    .line 27
    .line 28
    return-void
.end method

.method private final configureBackgroundPaint()Landroid/graphics/Paint;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->sharedBackgroundPaint:Landroid/graphics/Paint;

    .line 2
    .line 3
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->codeBlockStyle:Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 4
    .line 5
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getBackgroundColor()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    invoke-virtual {v0, p0}, Landroid/graphics/Paint;->setColor(I)V

    .line 10
    .line 11
    .line 12
    return-object v0
.end method

.method private final configureBorderPaint()Landroid/graphics/Paint;
    .locals 2

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->sharedBorderPaint:Landroid/graphics/Paint;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->codeBlockStyle:Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 4
    .line 5
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getBorderWidth()F

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 10
    .line 11
    .line 12
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->codeBlockStyle:Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 13
    .line 14
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getBorderColor()I

    .line 15
    .line 16
    .line 17
    move-result p0

    .line 18
    invoke-virtual {v0, p0}, Landroid/graphics/Paint;->setColor(I)V

    .line 19
    .line 20
    .line 21
    return-object v0
.end method


# virtual methods
.method public drawBackground(Landroid/graphics/Canvas;Landroid/graphics/Paint;IIIIILjava/lang/CharSequence;III)V
    .locals 14

    .line 1
    move-object/from16 v0, p8

    .line 2
    .line 3
    move/from16 v2, p10

    .line 4
    .line 5
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual/range {p2 .. p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    instance-of v3, v0, Landroid/text/Spanned;

    .line 15
    .line 16
    if-eqz v3, :cond_c

    .line 17
    .line 18
    move-object v3, v0

    .line 19
    check-cast v3, Landroid/text/Spanned;

    .line 20
    .line 21
    invoke-interface {v3, p0}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 22
    .line 23
    .line 24
    move-result v4

    .line 25
    invoke-interface {v3, p0}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 26
    .line 27
    .line 28
    move-result v3

    .line 29
    if-ltz v4, :cond_c

    .line 30
    .line 31
    if-ge v4, v3, :cond_c

    .line 32
    .line 33
    const/4 v5, 0x0

    .line 34
    const/4 v6, 0x1

    .line 35
    move/from16 v7, p9

    .line 36
    .line 37
    if-ne v7, v4, :cond_0

    .line 38
    .line 39
    move v4, v6

    .line 40
    goto :goto_0

    .line 41
    :cond_0
    move v4, v5

    .line 42
    :goto_0
    if-eq v2, v3, :cond_2

    .line 43
    .line 44
    if-gt v3, v2, :cond_1

    .line 45
    .line 46
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 47
    .line 48
    .line 49
    move-result v2

    .line 50
    if-eq v3, v2, :cond_2

    .line 51
    .line 52
    sub-int/2addr v3, v6

    .line 53
    invoke-interface {v0, v3}, Ljava/lang/CharSequence;->charAt(I)C

    .line 54
    .line 55
    .line 56
    move-result v0

    .line 57
    const/16 v2, 0xa

    .line 58
    .line 59
    if-eq v0, v2, :cond_2

    .line 60
    .line 61
    :cond_1
    move v0, v5

    .line 62
    goto :goto_1

    .line 63
    :cond_2
    move v0, v6

    .line 64
    :goto_1
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->codeBlockStyle:Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 65
    .line 66
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getBorderWidth()F

    .line 67
    .line 68
    .line 69
    move-result v2

    .line 70
    const/high16 v3, 0x40000000    # 2.0f

    .line 71
    .line 72
    div-float/2addr v2, v3

    .line 73
    iget-object v7, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->rect:Landroid/graphics/RectF;

    .line 74
    .line 75
    move/from16 v8, p3

    .line 76
    .line 77
    int-to-float v8, v8

    .line 78
    iget v9, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->leadingIndent:I

    .line 79
    .line 80
    int-to-float v9, v9

    .line 81
    add-float/2addr v8, v9

    .line 82
    add-float/2addr v8, v2

    .line 83
    move/from16 v9, p5

    .line 84
    .line 85
    int-to-float v9, v9

    .line 86
    const/4 v10, 0x0

    .line 87
    if-eqz v4, :cond_3

    .line 88
    .line 89
    move v11, v2

    .line 90
    goto :goto_2

    .line 91
    :cond_3
    move v11, v10

    .line 92
    :goto_2
    add-float/2addr v9, v11

    .line 93
    move/from16 v11, p4

    .line 94
    .line 95
    int-to-float v11, v11

    .line 96
    sub-float/2addr v11, v2

    .line 97
    move/from16 v12, p7

    .line 98
    .line 99
    int-to-float v12, v12

    .line 100
    if-eqz v0, :cond_4

    .line 101
    .line 102
    move v13, v2

    .line 103
    goto :goto_3

    .line 104
    :cond_4
    move v13, v10

    .line 105
    :goto_3
    sub-float/2addr v12, v13

    .line 106
    invoke-virtual {v7, v8, v9, v11, v12}, Landroid/graphics/RectF;->set(FFFF)V

    .line 107
    .line 108
    .line 109
    iget-object v7, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->rect:Landroid/graphics/RectF;

    .line 110
    .line 111
    iget v8, v7, Landroid/graphics/RectF;->left:F

    .line 112
    .line 113
    iget v7, v7, Landroid/graphics/RectF;->right:F

    .line 114
    .line 115
    cmpl-float v7, v8, v7

    .line 116
    .line 117
    if-gez v7, :cond_c

    .line 118
    .line 119
    iget-object v7, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->codeBlockStyle:Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 120
    .line 121
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getBorderRadius()F

    .line 122
    .line 123
    .line 124
    move-result v7

    .line 125
    cmpl-float v8, v7, v2

    .line 126
    .line 127
    if-lez v8, :cond_5

    .line 128
    .line 129
    sub-float/2addr v7, v2

    .line 130
    :cond_5
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->radiiArray:[F

    .line 131
    .line 132
    invoke-static {v10, v2}, Lbb;->q(F[F)V

    .line 133
    .line 134
    .line 135
    if-eqz v4, :cond_6

    .line 136
    .line 137
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->radiiArray:[F

    .line 138
    .line 139
    aput v7, v2, v5

    .line 140
    .line 141
    aput v7, v2, v6

    .line 142
    .line 143
    const/4 v5, 0x2

    .line 144
    aput v7, v2, v5

    .line 145
    .line 146
    const/4 v5, 0x3

    .line 147
    aput v7, v2, v5

    .line 148
    .line 149
    :cond_6
    if-eqz v0, :cond_7

    .line 150
    .line 151
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->radiiArray:[F

    .line 152
    .line 153
    const/4 v5, 0x4

    .line 154
    aput v7, v2, v5

    .line 155
    .line 156
    const/4 v5, 0x5

    .line 157
    aput v7, v2, v5

    .line 158
    .line 159
    const/4 v5, 0x6

    .line 160
    aput v7, v2, v5

    .line 161
    .line 162
    const/4 v5, 0x7

    .line 163
    aput v7, v2, v5

    .line 164
    .line 165
    :cond_7
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->path:Landroid/graphics/Path;

    .line 166
    .line 167
    invoke-virtual {v2}, Landroid/graphics/Path;->reset()V

    .line 168
    .line 169
    .line 170
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->path:Landroid/graphics/Path;

    .line 171
    .line 172
    iget-object v5, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->rect:Landroid/graphics/RectF;

    .line 173
    .line 174
    iget-object v6, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->radiiArray:[F

    .line 175
    .line 176
    sget-object v8, Landroid/graphics/Path$Direction;->CW:Landroid/graphics/Path$Direction;

    .line 177
    .line 178
    invoke-virtual {v2, v5, v6, v8}, Landroid/graphics/Path;->addRoundRect(Landroid/graphics/RectF;[FLandroid/graphics/Path$Direction;)V

    .line 179
    .line 180
    .line 181
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->configureBackgroundPaint()Landroid/graphics/Paint;

    .line 182
    .line 183
    .line 184
    move-result-object v2

    .line 185
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->configureBorderPaint()Landroid/graphics/Paint;

    .line 186
    .line 187
    .line 188
    move-result-object v5

    .line 189
    invoke-virtual {p1}, Landroid/graphics/Canvas;->save()I

    .line 190
    .line 191
    .line 192
    move-result v6

    .line 193
    :try_start_0
    iget-object v8, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->path:Landroid/graphics/Path;

    .line 194
    .line 195
    invoke-virtual {p1, v8, v2}, Landroid/graphics/Canvas;->drawPath(Landroid/graphics/Path;Landroid/graphics/Paint;)V

    .line 196
    .line 197
    .line 198
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->codeBlockStyle:Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 199
    .line 200
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getBorderWidth()F

    .line 201
    .line 202
    .line 203
    move-result v2

    .line 204
    cmpl-float v2, v2, v10

    .line 205
    .line 206
    if-lez v2, :cond_b

    .line 207
    .line 208
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->rect:Landroid/graphics/RectF;

    .line 209
    .line 210
    iget v8, v2, Landroid/graphics/RectF;->left:F

    .line 211
    .line 212
    iget v9, v2, Landroid/graphics/RectF;->right:F

    .line 213
    .line 214
    iget v10, v2, Landroid/graphics/RectF;->top:F

    .line 215
    .line 216
    iget v2, v2, Landroid/graphics/RectF;->bottom:F

    .line 217
    .line 218
    if-eqz v4, :cond_9

    .line 219
    .line 220
    if-eqz v0, :cond_8

    .line 221
    .line 222
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->path:Landroid/graphics/Path;

    .line 223
    .line 224
    invoke-virtual {p1, p0, v5}, Landroid/graphics/Canvas;->drawPath(Landroid/graphics/Path;Landroid/graphics/Paint;)V

    .line 225
    .line 226
    .line 227
    goto/16 :goto_4

    .line 228
    .line 229
    :cond_8
    add-float v0, v8, v7

    .line 230
    .line 231
    sub-float v4, v9, v7

    .line 232
    .line 233
    move v11, v10

    .line 234
    move-object/from16 p2, p1

    .line 235
    .line 236
    move/from16 p3, v0

    .line 237
    .line 238
    move/from16 p5, v4

    .line 239
    .line 240
    move-object/from16 p7, v5

    .line 241
    .line 242
    move/from16 p4, v10

    .line 243
    .line 244
    move/from16 p6, v11

    .line 245
    .line 246
    invoke-virtual/range {p2 .. p7}, Landroid/graphics/Canvas;->drawLine(FFFFLandroid/graphics/Paint;)V

    .line 247
    .line 248
    .line 249
    move/from16 v1, p4

    .line 250
    .line 251
    move-object/from16 v0, p7

    .line 252
    .line 253
    add-float v10, v1, v7

    .line 254
    .line 255
    move v4, v8

    .line 256
    move-object/from16 p2, p1

    .line 257
    .line 258
    move-object/from16 p7, v0

    .line 259
    .line 260
    move/from16 p6, v2

    .line 261
    .line 262
    move/from16 p5, v4

    .line 263
    .line 264
    move/from16 p3, v8

    .line 265
    .line 266
    move/from16 p4, v10

    .line 267
    .line 268
    invoke-virtual/range {p2 .. p7}, Landroid/graphics/Canvas;->drawLine(FFFFLandroid/graphics/Paint;)V

    .line 269
    .line 270
    .line 271
    move/from16 v2, p3

    .line 272
    .line 273
    move/from16 v4, p6

    .line 274
    .line 275
    move v5, v9

    .line 276
    move-object/from16 p2, p1

    .line 277
    .line 278
    move-object/from16 p7, v0

    .line 279
    .line 280
    move/from16 p6, v4

    .line 281
    .line 282
    move/from16 p5, v5

    .line 283
    .line 284
    move/from16 p3, v9

    .line 285
    .line 286
    move/from16 p4, v10

    .line 287
    .line 288
    invoke-virtual/range {p2 .. p7}, Landroid/graphics/Canvas;->drawLine(FFFFLandroid/graphics/Paint;)V

    .line 289
    .line 290
    .line 291
    move/from16 v4, p3

    .line 292
    .line 293
    iget-object v5, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->arcRect:Landroid/graphics/RectF;

    .line 294
    .line 295
    mul-float/2addr v3, v7

    .line 296
    add-float v8, v2, v3

    .line 297
    .line 298
    add-float v10, v1, v3

    .line 299
    .line 300
    invoke-virtual {v5, v2, v1, v8, v10}, Landroid/graphics/RectF;->set(FFFF)V

    .line 301
    .line 302
    .line 303
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->arcRect:Landroid/graphics/RectF;

    .line 304
    .line 305
    const/high16 v5, 0x42b40000    # 90.0f

    .line 306
    .line 307
    const/4 v7, 0x0

    .line 308
    const/high16 v8, 0x43340000    # 180.0f

    .line 309
    .line 310
    move-object/from16 p2, p1

    .line 311
    .line 312
    move-object/from16 p7, v0

    .line 313
    .line 314
    move-object/from16 p3, v2

    .line 315
    .line 316
    move/from16 p5, v5

    .line 317
    .line 318
    move/from16 p6, v7

    .line 319
    .line 320
    move/from16 p4, v8

    .line 321
    .line 322
    invoke-virtual/range {p2 .. p7}, Landroid/graphics/Canvas;->drawArc(Landroid/graphics/RectF;FFZLandroid/graphics/Paint;)V

    .line 323
    .line 324
    .line 325
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->arcRect:Landroid/graphics/RectF;

    .line 326
    .line 327
    sub-float v9, v4, v3

    .line 328
    .line 329
    invoke-virtual {v2, v9, v1, v4, v10}, Landroid/graphics/RectF;->set(FFFF)V

    .line 330
    .line 331
    .line 332
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->arcRect:Landroid/graphics/RectF;

    .line 333
    .line 334
    const/high16 v1, 0x42b40000    # 90.0f

    .line 335
    .line 336
    const/4 v2, 0x0

    .line 337
    const/high16 v3, 0x43870000    # 270.0f

    .line 338
    .line 339
    move-object/from16 p3, p0

    .line 340
    .line 341
    move-object/from16 p2, p1

    .line 342
    .line 343
    move-object/from16 p7, v0

    .line 344
    .line 345
    move/from16 p5, v1

    .line 346
    .line 347
    move/from16 p6, v2

    .line 348
    .line 349
    move/from16 p4, v3

    .line 350
    .line 351
    invoke-virtual/range {p2 .. p7}, Landroid/graphics/Canvas;->drawArc(Landroid/graphics/RectF;FFZLandroid/graphics/Paint;)V

    .line 352
    .line 353
    .line 354
    goto/16 :goto_4

    .line 355
    .line 356
    :cond_9
    move v1, v8

    .line 357
    move v8, v2

    .line 358
    move v2, v1

    .line 359
    move v4, v9

    .line 360
    move v1, v10

    .line 361
    if-eqz v0, :cond_a

    .line 362
    .line 363
    add-float v0, v2, v7

    .line 364
    .line 365
    sub-float v9, v4, v7

    .line 366
    .line 367
    move v10, v8

    .line 368
    move-object/from16 p2, p1

    .line 369
    .line 370
    move/from16 p3, v0

    .line 371
    .line 372
    move-object/from16 p7, v5

    .line 373
    .line 374
    move/from16 p4, v8

    .line 375
    .line 376
    move/from16 p5, v9

    .line 377
    .line 378
    move/from16 p6, v10

    .line 379
    .line 380
    invoke-virtual/range {p2 .. p7}, Landroid/graphics/Canvas;->drawLine(FFFFLandroid/graphics/Paint;)V

    .line 381
    .line 382
    .line 383
    move-object/from16 v0, p7

    .line 384
    .line 385
    sub-float v5, v8, v7

    .line 386
    .line 387
    move v9, v2

    .line 388
    move-object/from16 p2, p1

    .line 389
    .line 390
    move-object/from16 p7, v0

    .line 391
    .line 392
    move/from16 p4, v1

    .line 393
    .line 394
    move/from16 p3, v2

    .line 395
    .line 396
    move/from16 p6, v5

    .line 397
    .line 398
    move/from16 p5, v9

    .line 399
    .line 400
    invoke-virtual/range {p2 .. p7}, Landroid/graphics/Canvas;->drawLine(FFFFLandroid/graphics/Paint;)V

    .line 401
    .line 402
    .line 403
    move v9, v4

    .line 404
    move-object/from16 p2, p1

    .line 405
    .line 406
    move-object/from16 p7, v0

    .line 407
    .line 408
    move/from16 p4, v1

    .line 409
    .line 410
    move/from16 p3, v4

    .line 411
    .line 412
    move/from16 p6, v5

    .line 413
    .line 414
    move/from16 p5, v9

    .line 415
    .line 416
    invoke-virtual/range {p2 .. p7}, Landroid/graphics/Canvas;->drawLine(FFFFLandroid/graphics/Paint;)V

    .line 417
    .line 418
    .line 419
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->arcRect:Landroid/graphics/RectF;

    .line 420
    .line 421
    mul-float/2addr v3, v7

    .line 422
    sub-float v5, v8, v3

    .line 423
    .line 424
    add-float v7, v2, v3

    .line 425
    .line 426
    invoke-virtual {v1, v2, v5, v7, v8}, Landroid/graphics/RectF;->set(FFFF)V

    .line 427
    .line 428
    .line 429
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->arcRect:Landroid/graphics/RectF;

    .line 430
    .line 431
    const/high16 v2, 0x42b40000    # 90.0f

    .line 432
    .line 433
    const/4 v7, 0x0

    .line 434
    const/high16 v9, 0x42b40000    # 90.0f

    .line 435
    .line 436
    move-object/from16 p2, p1

    .line 437
    .line 438
    move-object/from16 p7, v0

    .line 439
    .line 440
    move-object/from16 p3, v1

    .line 441
    .line 442
    move/from16 p5, v2

    .line 443
    .line 444
    move/from16 p6, v7

    .line 445
    .line 446
    move/from16 p4, v9

    .line 447
    .line 448
    invoke-virtual/range {p2 .. p7}, Landroid/graphics/Canvas;->drawArc(Landroid/graphics/RectF;FFZLandroid/graphics/Paint;)V

    .line 449
    .line 450
    .line 451
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->arcRect:Landroid/graphics/RectF;

    .line 452
    .line 453
    sub-float v9, v4, v3

    .line 454
    .line 455
    invoke-virtual {v1, v9, v5, v4, v8}, Landroid/graphics/RectF;->set(FFFF)V

    .line 456
    .line 457
    .line 458
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->arcRect:Landroid/graphics/RectF;

    .line 459
    .line 460
    const/high16 v1, 0x42b40000    # 90.0f

    .line 461
    .line 462
    const/4 v2, 0x0

    .line 463
    const/4 v3, 0x0

    .line 464
    move-object/from16 p3, p0

    .line 465
    .line 466
    move-object/from16 p2, p1

    .line 467
    .line 468
    move-object/from16 p7, v0

    .line 469
    .line 470
    move/from16 p5, v1

    .line 471
    .line 472
    move/from16 p6, v2

    .line 473
    .line 474
    move/from16 p4, v3

    .line 475
    .line 476
    invoke-virtual/range {p2 .. p7}, Landroid/graphics/Canvas;->drawArc(Landroid/graphics/RectF;FFZLandroid/graphics/Paint;)V

    .line 477
    .line 478
    .line 479
    goto :goto_4

    .line 480
    :cond_a
    move-object v0, v5

    .line 481
    move p0, v2

    .line 482
    move/from16 p5, p0

    .line 483
    .line 484
    move-object/from16 p2, p1

    .line 485
    .line 486
    move-object/from16 p7, v0

    .line 487
    .line 488
    move/from16 p4, v1

    .line 489
    .line 490
    move/from16 p3, v2

    .line 491
    .line 492
    move/from16 p6, v8

    .line 493
    .line 494
    invoke-virtual/range {p2 .. p7}, Landroid/graphics/Canvas;->drawLine(FFFFLandroid/graphics/Paint;)V

    .line 495
    .line 496
    .line 497
    move p0, v4

    .line 498
    move/from16 p5, p0

    .line 499
    .line 500
    move-object/from16 p2, p1

    .line 501
    .line 502
    move-object/from16 p7, v0

    .line 503
    .line 504
    move/from16 p4, v1

    .line 505
    .line 506
    move/from16 p3, v4

    .line 507
    .line 508
    move/from16 p6, v8

    .line 509
    .line 510
    invoke-virtual/range {p2 .. p7}, Landroid/graphics/Canvas;->drawLine(FFFFLandroid/graphics/Paint;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 511
    .line 512
    .line 513
    :cond_b
    :goto_4
    invoke-virtual {p1, v6}, Landroid/graphics/Canvas;->restoreToCount(I)V

    .line 514
    .line 515
    .line 516
    return-void

    .line 517
    :catchall_0
    move-exception v0

    .line 518
    move-object p0, v0

    .line 519
    invoke-virtual {p1, v6}, Landroid/graphics/Canvas;->restoreToCount(I)V

    .line 520
    .line 521
    .line 522
    throw p0

    .line 523
    :cond_c
    return-void
.end method

.method public drawLeadingMargin(Landroid/graphics/Canvas;Landroid/graphics/Paint;IIIIILjava/lang/CharSequence;IIZLandroid/text/Layout;)V
    .locals 0

    .line 1
    return-void
.end method

.method public final getCode()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->code:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLanguage()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->language:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public getLeadingMargin(Z)I
    .locals 0

    .line 1
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->codeBlockStyle:Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 2
    .line 3
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getPadding()F

    .line 4
    .line 5
    .line 6
    move-result p1

    .line 7
    float-to-int p1, p1

    .line 8
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->leadingIndent:I

    .line 9
    .line 10
    add-int/2addr p1, p0

    .line 11
    return p1
.end method

.method public updateDrawState(Landroid/text/TextPaint;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->applyTextStyle(Landroid/text/TextPaint;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public updateMeasureState(Landroid/text/TextPaint;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->applyTextStyle(Landroid/text/TextPaint;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method
