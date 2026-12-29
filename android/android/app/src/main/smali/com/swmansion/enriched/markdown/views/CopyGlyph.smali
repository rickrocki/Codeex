.class public final Lcom/swmansion/enriched/markdown/views/CopyGlyph;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final back:Landroid/graphics/Path;

.field private final backFold:Landroid/graphics/Path;

.field private final clearPaint:Landroid/graphics/Paint;

.field private final front:Landroid/graphics/Path;

.field private final frontFold:Landroid/graphics/Path;


# direct methods
.method public constructor <init>()V
    .locals 3

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Landroid/graphics/Path;

    .line 5
    .line 6
    invoke-direct {v0}, Landroid/graphics/Path;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/views/CopyGlyph;->back:Landroid/graphics/Path;

    .line 10
    .line 11
    new-instance v0, Landroid/graphics/Path;

    .line 12
    .line 13
    invoke-direct {v0}, Landroid/graphics/Path;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/views/CopyGlyph;->front:Landroid/graphics/Path;

    .line 17
    .line 18
    new-instance v0, Landroid/graphics/Path;

    .line 19
    .line 20
    invoke-direct {v0}, Landroid/graphics/Path;-><init>()V

    .line 21
    .line 22
    .line 23
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/views/CopyGlyph;->backFold:Landroid/graphics/Path;

    .line 24
    .line 25
    new-instance v0, Landroid/graphics/Path;

    .line 26
    .line 27
    invoke-direct {v0}, Landroid/graphics/Path;-><init>()V

    .line 28
    .line 29
    .line 30
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/views/CopyGlyph;->frontFold:Landroid/graphics/Path;

    .line 31
    .line 32
    new-instance v0, Landroid/graphics/Paint;

    .line 33
    .line 34
    const/4 v1, 0x1

    .line 35
    invoke-direct {v0, v1}, Landroid/graphics/Paint;-><init>(I)V

    .line 36
    .line 37
    .line 38
    sget-object v1, Landroid/graphics/Paint$Style;->FILL_AND_STROKE:Landroid/graphics/Paint$Style;

    .line 39
    .line 40
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 41
    .line 42
    .line 43
    sget-object v1, Landroid/graphics/Paint$Join;->ROUND:Landroid/graphics/Paint$Join;

    .line 44
    .line 45
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setStrokeJoin(Landroid/graphics/Paint$Join;)V

    .line 46
    .line 47
    .line 48
    sget-object v1, Landroid/graphics/Paint$Cap;->ROUND:Landroid/graphics/Paint$Cap;

    .line 49
    .line 50
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setStrokeCap(Landroid/graphics/Paint$Cap;)V

    .line 51
    .line 52
    .line 53
    new-instance v1, Landroid/graphics/PorterDuffXfermode;

    .line 54
    .line 55
    sget-object v2, Landroid/graphics/PorterDuff$Mode;->CLEAR:Landroid/graphics/PorterDuff$Mode;

    .line 56
    .line 57
    invoke-direct {v1, v2}, Landroid/graphics/PorterDuffXfermode;-><init>(Landroid/graphics/PorterDuff$Mode;)V

    .line 58
    .line 59
    .line 60
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setXfermode(Landroid/graphics/Xfermode;)Landroid/graphics/Xfermode;

    .line 61
    .line 62
    .line 63
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/views/CopyGlyph;->clearPaint:Landroid/graphics/Paint;

    .line 64
    .line 65
    return-void
.end method

.method private final buildFold(Landroid/graphics/Path;FFF)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Landroid/graphics/Path;->rewind()V

    .line 2
    .line 3
    .line 4
    sub-float p0, p2, p4

    .line 5
    .line 6
    invoke-virtual {p1, p0, p3}, Landroid/graphics/Path;->moveTo(FF)V

    .line 7
    .line 8
    .line 9
    add-float/2addr p3, p4

    .line 10
    invoke-virtual {p1, p0, p3}, Landroid/graphics/Path;->lineTo(FF)V

    .line 11
    .line 12
    .line 13
    invoke-virtual {p1, p2, p3}, Landroid/graphics/Path;->lineTo(FF)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method private final buildPage(Landroid/graphics/Path;FFFFFF)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Landroid/graphics/Path;->rewind()V

    .line 2
    .line 3
    .line 4
    add-float p0, p3, p7

    .line 5
    .line 6
    invoke-virtual {p1, p2, p0}, Landroid/graphics/Path;->moveTo(FF)V

    .line 7
    .line 8
    .line 9
    add-float p0, p2, p7

    .line 10
    .line 11
    invoke-virtual {p1, p2, p3, p0, p3}, Landroid/graphics/Path;->quadTo(FFFF)V

    .line 12
    .line 13
    .line 14
    sub-float v0, p4, p6

    .line 15
    .line 16
    invoke-virtual {p1, v0, p3}, Landroid/graphics/Path;->lineTo(FF)V

    .line 17
    .line 18
    .line 19
    add-float/2addr p3, p6

    .line 20
    invoke-virtual {p1, p4, p3}, Landroid/graphics/Path;->lineTo(FF)V

    .line 21
    .line 22
    .line 23
    sub-float p3, p5, p7

    .line 24
    .line 25
    invoke-virtual {p1, p4, p3}, Landroid/graphics/Path;->lineTo(FF)V

    .line 26
    .line 27
    .line 28
    sub-float p6, p4, p7

    .line 29
    .line 30
    invoke-virtual {p1, p4, p5, p6, p5}, Landroid/graphics/Path;->quadTo(FFFF)V

    .line 31
    .line 32
    .line 33
    invoke-virtual {p1, p0, p5}, Landroid/graphics/Path;->lineTo(FF)V

    .line 34
    .line 35
    .line 36
    invoke-virtual {p1, p2, p5, p2, p3}, Landroid/graphics/Path;->quadTo(FFFF)V

    .line 37
    .line 38
    .line 39
    invoke-virtual {p1}, Landroid/graphics/Path;->close()V

    .line 40
    .line 41
    .line 42
    return-void
.end method


# virtual methods
.method public final draw(Landroid/graphics/Canvas;FLandroid/graphics/Paint;)V
    .locals 11

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    const/high16 v0, 0x41c00000    # 24.0f

    .line 8
    .line 9
    div-float v0, p2, v0

    .line 10
    .line 11
    const/high16 v1, 0x40800000    # 4.0f

    .line 12
    .line 13
    mul-float v8, v0, v1

    .line 14
    .line 15
    const/high16 v1, 0x40000000    # 2.0f

    .line 16
    .line 17
    mul-float v9, v0, v1

    .line 18
    .line 19
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/views/CopyGlyph;->back:Landroid/graphics/Path;

    .line 20
    .line 21
    const/high16 v1, 0x41100000    # 9.0f

    .line 22
    .line 23
    mul-float v4, v1, v0

    .line 24
    .line 25
    const/high16 v1, 0x3f800000    # 1.0f

    .line 26
    .line 27
    mul-float v5, v1, v0

    .line 28
    .line 29
    const/high16 v1, 0x41a00000    # 20.0f

    .line 30
    .line 31
    mul-float v6, v1, v0

    .line 32
    .line 33
    const/high16 v1, 0x41880000    # 17.0f

    .line 34
    .line 35
    mul-float v7, v1, v0

    .line 36
    .line 37
    move-object v2, p0

    .line 38
    invoke-direct/range {v2 .. v9}, Lcom/swmansion/enriched/markdown/views/CopyGlyph;->buildPage(Landroid/graphics/Path;FFFFFF)V

    .line 39
    .line 40
    .line 41
    move v1, v5

    .line 42
    move p0, v6

    .line 43
    iget-object v3, v2, Lcom/swmansion/enriched/markdown/views/CopyGlyph;->front:Landroid/graphics/Path;

    .line 44
    .line 45
    const/high16 v10, 0x40400000    # 3.0f

    .line 46
    .line 47
    mul-float v4, v10, v0

    .line 48
    .line 49
    const/high16 v5, 0x40e00000    # 7.0f

    .line 50
    .line 51
    mul-float/2addr v5, v0

    .line 52
    const/high16 v6, 0x41600000    # 14.0f

    .line 53
    .line 54
    mul-float/2addr v6, v0

    .line 55
    const/high16 v7, 0x41b80000    # 23.0f

    .line 56
    .line 57
    mul-float/2addr v7, v0

    .line 58
    invoke-direct/range {v2 .. v9}, Lcom/swmansion/enriched/markdown/views/CopyGlyph;->buildPage(Landroid/graphics/Path;FFFFFF)V

    .line 59
    .line 60
    .line 61
    iget-object v0, v2, Lcom/swmansion/enriched/markdown/views/CopyGlyph;->backFold:Landroid/graphics/Path;

    .line 62
    .line 63
    invoke-direct {v2, v0, p0, v1, v8}, Lcom/swmansion/enriched/markdown/views/CopyGlyph;->buildFold(Landroid/graphics/Path;FFF)V

    .line 64
    .line 65
    .line 66
    iget-object p0, v2, Lcom/swmansion/enriched/markdown/views/CopyGlyph;->frontFold:Landroid/graphics/Path;

    .line 67
    .line 68
    invoke-direct {v2, p0, v6, v5, v8}, Lcom/swmansion/enriched/markdown/views/CopyGlyph;->buildFold(Landroid/graphics/Path;FFF)V

    .line 69
    .line 70
    .line 71
    iget-object p0, v2, Lcom/swmansion/enriched/markdown/views/CopyGlyph;->clearPaint:Landroid/graphics/Paint;

    .line 72
    .line 73
    invoke-virtual {p3}, Landroid/graphics/Paint;->getStrokeWidth()F

    .line 74
    .line 75
    .line 76
    move-result v0

    .line 77
    mul-float/2addr v0, v10

    .line 78
    invoke-virtual {p0, v0}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 79
    .line 80
    .line 81
    const/4 v5, 0x0

    .line 82
    const/4 v8, 0x0

    .line 83
    const/4 v4, 0x0

    .line 84
    move v7, p2

    .line 85
    move-object v3, p1

    .line 86
    move v6, p2

    .line 87
    invoke-virtual/range {v3 .. v8}, Landroid/graphics/Canvas;->saveLayer(FFFFLandroid/graphics/Paint;)I

    .line 88
    .line 89
    .line 90
    move-result p0

    .line 91
    iget-object p1, v2, Lcom/swmansion/enriched/markdown/views/CopyGlyph;->back:Landroid/graphics/Path;

    .line 92
    .line 93
    invoke-virtual {v3, p1, p3}, Landroid/graphics/Canvas;->drawPath(Landroid/graphics/Path;Landroid/graphics/Paint;)V

    .line 94
    .line 95
    .line 96
    iget-object p1, v2, Lcom/swmansion/enriched/markdown/views/CopyGlyph;->backFold:Landroid/graphics/Path;

    .line 97
    .line 98
    invoke-virtual {v3, p1, p3}, Landroid/graphics/Canvas;->drawPath(Landroid/graphics/Path;Landroid/graphics/Paint;)V

    .line 99
    .line 100
    .line 101
    iget-object p1, v2, Lcom/swmansion/enriched/markdown/views/CopyGlyph;->front:Landroid/graphics/Path;

    .line 102
    .line 103
    iget-object p2, v2, Lcom/swmansion/enriched/markdown/views/CopyGlyph;->clearPaint:Landroid/graphics/Paint;

    .line 104
    .line 105
    invoke-virtual {v3, p1, p2}, Landroid/graphics/Canvas;->drawPath(Landroid/graphics/Path;Landroid/graphics/Paint;)V

    .line 106
    .line 107
    .line 108
    iget-object p1, v2, Lcom/swmansion/enriched/markdown/views/CopyGlyph;->front:Landroid/graphics/Path;

    .line 109
    .line 110
    invoke-virtual {v3, p1, p3}, Landroid/graphics/Canvas;->drawPath(Landroid/graphics/Path;Landroid/graphics/Paint;)V

    .line 111
    .line 112
    .line 113
    iget-object p1, v2, Lcom/swmansion/enriched/markdown/views/CopyGlyph;->frontFold:Landroid/graphics/Path;

    .line 114
    .line 115
    invoke-virtual {v3, p1, p3}, Landroid/graphics/Canvas;->drawPath(Landroid/graphics/Path;Landroid/graphics/Paint;)V

    .line 116
    .line 117
    .line 118
    invoke-virtual {v3, p0}, Landroid/graphics/Canvas;->restoreToCount(I)V

    .line 119
    .line 120
    .line 121
    return-void
.end method
