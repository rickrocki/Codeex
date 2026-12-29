.class public final Lcom/swmansion/enriched/markdown/views/WrapGlyph;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final arrow:Landroid/graphics/Path;

.field private final lines:Landroid/graphics/Path;

.field private final loop:Landroid/graphics/RectF;


# direct methods
.method public constructor <init>()V
    .locals 1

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
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/views/WrapGlyph;->lines:Landroid/graphics/Path;

    .line 10
    .line 11
    new-instance v0, Landroid/graphics/Path;

    .line 12
    .line 13
    invoke-direct {v0}, Landroid/graphics/Path;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/views/WrapGlyph;->arrow:Landroid/graphics/Path;

    .line 17
    .line 18
    new-instance v0, Landroid/graphics/RectF;

    .line 19
    .line 20
    invoke-direct {v0}, Landroid/graphics/RectF;-><init>()V

    .line 21
    .line 22
    .line 23
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/views/WrapGlyph;->loop:Landroid/graphics/RectF;

    .line 24
    .line 25
    return-void
.end method


# virtual methods
.method public final draw(Landroid/graphics/Canvas;FLandroid/graphics/Paint;)V
    .locals 7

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
    div-float/2addr p2, v0

    .line 10
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/views/WrapGlyph;->lines:Landroid/graphics/Path;

    .line 11
    .line 12
    invoke-virtual {v0}, Landroid/graphics/Path;->rewind()V

    .line 13
    .line 14
    .line 15
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/views/WrapGlyph;->lines:Landroid/graphics/Path;

    .line 16
    .line 17
    const/high16 v1, 0x40800000    # 4.0f

    .line 18
    .line 19
    mul-float/2addr v1, p2

    .line 20
    const/high16 v2, 0x40c00000    # 6.0f

    .line 21
    .line 22
    mul-float/2addr v2, p2

    .line 23
    invoke-virtual {v0, v1, v2}, Landroid/graphics/Path;->moveTo(FF)V

    .line 24
    .line 25
    .line 26
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/views/WrapGlyph;->lines:Landroid/graphics/Path;

    .line 27
    .line 28
    const/high16 v3, 0x41a00000    # 20.0f

    .line 29
    .line 30
    mul-float/2addr v3, p2

    .line 31
    invoke-virtual {v0, v3, v2}, Landroid/graphics/Path;->lineTo(FF)V

    .line 32
    .line 33
    .line 34
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/views/WrapGlyph;->lines:Landroid/graphics/Path;

    .line 35
    .line 36
    const/high16 v2, 0x41900000    # 18.0f

    .line 37
    .line 38
    mul-float/2addr v2, p2

    .line 39
    invoke-virtual {v0, v1, v2}, Landroid/graphics/Path;->moveTo(FF)V

    .line 40
    .line 41
    .line 42
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/views/WrapGlyph;->lines:Landroid/graphics/Path;

    .line 43
    .line 44
    const/high16 v3, 0x41200000    # 10.0f

    .line 45
    .line 46
    mul-float/2addr v3, p2

    .line 47
    invoke-virtual {v0, v3, v2}, Landroid/graphics/Path;->lineTo(FF)V

    .line 48
    .line 49
    .line 50
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/views/WrapGlyph;->lines:Landroid/graphics/Path;

    .line 51
    .line 52
    const/high16 v3, 0x41400000    # 12.0f

    .line 53
    .line 54
    mul-float/2addr v3, p2

    .line 55
    invoke-virtual {v0, v1, v3}, Landroid/graphics/Path;->moveTo(FF)V

    .line 56
    .line 57
    .line 58
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/views/WrapGlyph;->lines:Landroid/graphics/Path;

    .line 59
    .line 60
    const/high16 v1, 0x41880000    # 17.0f

    .line 61
    .line 62
    mul-float/2addr v1, p2

    .line 63
    invoke-virtual {v0, v1, v3}, Landroid/graphics/Path;->lineTo(FF)V

    .line 64
    .line 65
    .line 66
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/views/WrapGlyph;->loop:Landroid/graphics/RectF;

    .line 67
    .line 68
    const/high16 v1, 0x41700000    # 15.0f

    .line 69
    .line 70
    mul-float/2addr v1, p2

    .line 71
    const/high16 v4, 0x41980000    # 19.0f

    .line 72
    .line 73
    mul-float/2addr v4, p2

    .line 74
    const/high16 v5, 0x41800000    # 16.0f

    .line 75
    .line 76
    mul-float/2addr v5, p2

    .line 77
    invoke-virtual {v0, v1, v3, v4, v5}, Landroid/graphics/RectF;->set(FFFF)V

    .line 78
    .line 79
    .line 80
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/views/WrapGlyph;->lines:Landroid/graphics/Path;

    .line 81
    .line 82
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/views/WrapGlyph;->loop:Landroid/graphics/RectF;

    .line 83
    .line 84
    const/high16 v4, -0x3d4c0000    # -90.0f

    .line 85
    .line 86
    const/high16 v6, 0x43340000    # 180.0f

    .line 87
    .line 88
    invoke-virtual {v0, v3, v4, v6}, Landroid/graphics/Path;->arcTo(Landroid/graphics/RectF;FF)V

    .line 89
    .line 90
    .line 91
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/views/WrapGlyph;->lines:Landroid/graphics/Path;

    .line 92
    .line 93
    const/high16 v3, 0x41500000    # 13.0f

    .line 94
    .line 95
    mul-float/2addr v3, p2

    .line 96
    invoke-virtual {v0, v3, v5}, Landroid/graphics/Path;->lineTo(FF)V

    .line 97
    .line 98
    .line 99
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/views/WrapGlyph;->arrow:Landroid/graphics/Path;

    .line 100
    .line 101
    invoke-virtual {v0}, Landroid/graphics/Path;->rewind()V

    .line 102
    .line 103
    .line 104
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/views/WrapGlyph;->arrow:Landroid/graphics/Path;

    .line 105
    .line 106
    const/high16 v4, 0x41600000    # 14.0f

    .line 107
    .line 108
    mul-float/2addr v4, p2

    .line 109
    invoke-virtual {v0, v1, v4}, Landroid/graphics/Path;->moveTo(FF)V

    .line 110
    .line 111
    .line 112
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/views/WrapGlyph;->arrow:Landroid/graphics/Path;

    .line 113
    .line 114
    invoke-virtual {p2, v3, v5}, Landroid/graphics/Path;->lineTo(FF)V

    .line 115
    .line 116
    .line 117
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/views/WrapGlyph;->arrow:Landroid/graphics/Path;

    .line 118
    .line 119
    invoke-virtual {p2, v1, v2}, Landroid/graphics/Path;->lineTo(FF)V

    .line 120
    .line 121
    .line 122
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/views/WrapGlyph;->lines:Landroid/graphics/Path;

    .line 123
    .line 124
    invoke-virtual {p1, p2, p3}, Landroid/graphics/Canvas;->drawPath(Landroid/graphics/Path;Landroid/graphics/Paint;)V

    .line 125
    .line 126
    .line 127
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/views/WrapGlyph;->arrow:Landroid/graphics/Path;

    .line 128
    .line 129
    invoke-virtual {p1, p0, p3}, Landroid/graphics/Canvas;->drawPath(Landroid/graphics/Path;Landroid/graphics/Paint;)V

    .line 130
    .line 131
    .line 132
    return-void
.end method
