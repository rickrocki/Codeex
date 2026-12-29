.class public final Log2;
.super Lmv0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljg2;


# instance fields
.field public final W:I

.field public final X:Landroid/graphics/RectF;

.field public final Y:[F

.field public final Z:[F

.field public final a0:Landroid/graphics/Paint;

.field public b0:Z

.field public c0:F

.field public d0:I

.field public e0:I

.field public f0:F

.field public g0:Z

.field public final h0:Landroid/graphics/Path;

.field public final i0:Landroid/graphics/Path;

.field public final j0:Landroid/graphics/RectF;


# direct methods
.method public constructor <init>(Landroid/graphics/drawable/Drawable;)V
    .locals 2

    .line 1
    const-string v0, "Drawable cannot be null"

    .line 2
    .line 3
    invoke-static {p1, v0}, Llv3;->e(Ljava/lang/Object;Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    invoke-direct {p0, p1}, Lmv0;-><init>(Landroid/graphics/drawable/Drawable;)V

    .line 7
    .line 8
    .line 9
    const/4 p1, 0x1

    .line 10
    iput p1, p0, Log2;->W:I

    .line 11
    .line 12
    new-instance v0, Landroid/graphics/RectF;

    .line 13
    .line 14
    invoke-direct {v0}, Landroid/graphics/RectF;-><init>()V

    .line 15
    .line 16
    .line 17
    iput-object v0, p0, Log2;->X:Landroid/graphics/RectF;

    .line 18
    .line 19
    const/16 v0, 0x8

    .line 20
    .line 21
    new-array v1, v0, [F

    .line 22
    .line 23
    iput-object v1, p0, Log2;->Y:[F

    .line 24
    .line 25
    new-array v0, v0, [F

    .line 26
    .line 27
    iput-object v0, p0, Log2;->Z:[F

    .line 28
    .line 29
    new-instance v0, Landroid/graphics/Paint;

    .line 30
    .line 31
    invoke-direct {v0, p1}, Landroid/graphics/Paint;-><init>(I)V

    .line 32
    .line 33
    .line 34
    iput-object v0, p0, Log2;->a0:Landroid/graphics/Paint;

    .line 35
    .line 36
    const/4 p1, 0x0

    .line 37
    iput-boolean p1, p0, Log2;->b0:Z

    .line 38
    .line 39
    const/4 v0, 0x0

    .line 40
    iput v0, p0, Log2;->c0:F

    .line 41
    .line 42
    iput p1, p0, Log2;->d0:I

    .line 43
    .line 44
    iput p1, p0, Log2;->e0:I

    .line 45
    .line 46
    iput v0, p0, Log2;->f0:F

    .line 47
    .line 48
    iput-boolean p1, p0, Log2;->g0:Z

    .line 49
    .line 50
    new-instance p1, Landroid/graphics/Path;

    .line 51
    .line 52
    invoke-direct {p1}, Landroid/graphics/Path;-><init>()V

    .line 53
    .line 54
    .line 55
    iput-object p1, p0, Log2;->h0:Landroid/graphics/Path;

    .line 56
    .line 57
    new-instance p1, Landroid/graphics/Path;

    .line 58
    .line 59
    invoke-direct {p1}, Landroid/graphics/Path;-><init>()V

    .line 60
    .line 61
    .line 62
    iput-object p1, p0, Log2;->i0:Landroid/graphics/Path;

    .line 63
    .line 64
    new-instance p1, Landroid/graphics/RectF;

    .line 65
    .line 66
    invoke-direct {p1}, Landroid/graphics/RectF;-><init>()V

    .line 67
    .line 68
    .line 69
    iput-object p1, p0, Log2;->j0:Landroid/graphics/RectF;

    .line 70
    .line 71
    return-void
.end method


# virtual methods
.method public final a(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Log2;->b0:Z

    .line 2
    .line 3
    invoke-virtual {p0}, Log2;->h()V

    .line 4
    .line 5
    .line 6
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->invalidateSelf()V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final b()V
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    iget-object v1, p0, Log2;->Y:[F

    .line 3
    .line 4
    invoke-static {v1, v0}, Ljava/util/Arrays;->fill([FF)V

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0}, Log2;->h()V

    .line 8
    .line 9
    .line 10
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->invalidateSelf()V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public final c(Z)V
    .locals 1

    .line 1
    iget-boolean v0, p0, Log2;->g0:Z

    .line 2
    .line 3
    if-eq v0, p1, :cond_0

    .line 4
    .line 5
    iput-boolean p1, p0, Log2;->g0:Z

    .line 6
    .line 7
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->invalidateSelf()V

    .line 8
    .line 9
    .line 10
    :cond_0
    return-void
.end method

.method public final d()V
    .locals 0

    .line 1
    return-void
.end method

.method public final draw(Landroid/graphics/Canvas;)V
    .locals 11

    .line 1
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    iget-object v1, p0, Log2;->X:Landroid/graphics/RectF;

    .line 6
    .line 7
    invoke-virtual {v1, v0}, Landroid/graphics/RectF;->set(Landroid/graphics/Rect;)V

    .line 8
    .line 9
    .line 10
    iget v0, p0, Log2;->W:I

    .line 11
    .line 12
    invoke-static {v0}, Lc70;->w(I)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-object v2, p0, Log2;->h0:Landroid/graphics/Path;

    .line 17
    .line 18
    iget-object v8, p0, Log2;->a0:Landroid/graphics/Paint;

    .line 19
    .line 20
    if-eqz v0, :cond_1

    .line 21
    .line 22
    const/4 v1, 0x1

    .line 23
    if-ne v0, v1, :cond_0

    .line 24
    .line 25
    invoke-virtual {p1}, Landroid/graphics/Canvas;->save()I

    .line 26
    .line 27
    .line 28
    move-result v0

    .line 29
    invoke-virtual {p1, v2}, Landroid/graphics/Canvas;->clipPath(Landroid/graphics/Path;)Z

    .line 30
    .line 31
    .line 32
    invoke-super {p0, p1}, Lmv0;->draw(Landroid/graphics/Canvas;)V

    .line 33
    .line 34
    .line 35
    invoke-virtual {p1, v0}, Landroid/graphics/Canvas;->restoreToCount(I)V

    .line 36
    .line 37
    .line 38
    :cond_0
    move-object v3, p1

    .line 39
    goto/16 :goto_1

    .line 40
    .line 41
    :cond_1
    invoke-super {p0, p1}, Lmv0;->draw(Landroid/graphics/Canvas;)V

    .line 42
    .line 43
    .line 44
    sget-object v0, Landroid/graphics/Paint$Style;->FILL:Landroid/graphics/Paint$Style;

    .line 45
    .line 46
    invoke-virtual {v8, v0}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 47
    .line 48
    .line 49
    iget v0, p0, Log2;->e0:I

    .line 50
    .line 51
    invoke-virtual {v8, v0}, Landroid/graphics/Paint;->setColor(I)V

    .line 52
    .line 53
    .line 54
    const/4 v0, 0x0

    .line 55
    invoke-virtual {v8, v0}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 56
    .line 57
    .line 58
    iget-boolean v3, p0, Log2;->g0:Z

    .line 59
    .line 60
    invoke-virtual {v8, v3}, Landroid/graphics/Paint;->setFilterBitmap(Z)V

    .line 61
    .line 62
    .line 63
    sget-object v3, Landroid/graphics/Path$FillType;->EVEN_ODD:Landroid/graphics/Path$FillType;

    .line 64
    .line 65
    invoke-virtual {v2, v3}, Landroid/graphics/Path;->setFillType(Landroid/graphics/Path$FillType;)V

    .line 66
    .line 67
    .line 68
    invoke-virtual {p1, v2, v8}, Landroid/graphics/Canvas;->drawPath(Landroid/graphics/Path;Landroid/graphics/Paint;)V

    .line 69
    .line 70
    .line 71
    iget-boolean v3, p0, Log2;->b0:Z

    .line 72
    .line 73
    if-eqz v3, :cond_0

    .line 74
    .line 75
    invoke-virtual {v1}, Landroid/graphics/RectF;->width()F

    .line 76
    .line 77
    .line 78
    move-result v3

    .line 79
    invoke-virtual {v1}, Landroid/graphics/RectF;->height()F

    .line 80
    .line 81
    .line 82
    move-result v4

    .line 83
    sub-float/2addr v3, v4

    .line 84
    iget v4, p0, Log2;->c0:F

    .line 85
    .line 86
    add-float/2addr v3, v4

    .line 87
    const/high16 v4, 0x40000000    # 2.0f

    .line 88
    .line 89
    div-float v9, v3, v4

    .line 90
    .line 91
    invoke-virtual {v1}, Landroid/graphics/RectF;->height()F

    .line 92
    .line 93
    .line 94
    move-result v3

    .line 95
    invoke-virtual {v1}, Landroid/graphics/RectF;->width()F

    .line 96
    .line 97
    .line 98
    move-result v5

    .line 99
    sub-float/2addr v3, v5

    .line 100
    iget v5, p0, Log2;->c0:F

    .line 101
    .line 102
    add-float/2addr v3, v5

    .line 103
    div-float v10, v3, v4

    .line 104
    .line 105
    cmpl-float v3, v9, v0

    .line 106
    .line 107
    if-lez v3, :cond_2

    .line 108
    .line 109
    iget v4, v1, Landroid/graphics/RectF;->left:F

    .line 110
    .line 111
    iget v5, v1, Landroid/graphics/RectF;->top:F

    .line 112
    .line 113
    add-float v6, v4, v9

    .line 114
    .line 115
    iget v7, v1, Landroid/graphics/RectF;->bottom:F

    .line 116
    .line 117
    move-object v3, p1

    .line 118
    invoke-virtual/range {v3 .. v8}, Landroid/graphics/Canvas;->drawRect(FFFFLandroid/graphics/Paint;)V

    .line 119
    .line 120
    .line 121
    iget v6, v1, Landroid/graphics/RectF;->right:F

    .line 122
    .line 123
    sub-float v4, v6, v9

    .line 124
    .line 125
    iget v5, v1, Landroid/graphics/RectF;->top:F

    .line 126
    .line 127
    iget v7, v1, Landroid/graphics/RectF;->bottom:F

    .line 128
    .line 129
    invoke-virtual/range {v3 .. v8}, Landroid/graphics/Canvas;->drawRect(FFFFLandroid/graphics/Paint;)V

    .line 130
    .line 131
    .line 132
    goto :goto_0

    .line 133
    :cond_2
    move-object v3, p1

    .line 134
    :goto_0
    cmpl-float p1, v10, v0

    .line 135
    .line 136
    if-lez p1, :cond_3

    .line 137
    .line 138
    iget v4, v1, Landroid/graphics/RectF;->left:F

    .line 139
    .line 140
    iget v5, v1, Landroid/graphics/RectF;->top:F

    .line 141
    .line 142
    iget v6, v1, Landroid/graphics/RectF;->right:F

    .line 143
    .line 144
    add-float v7, v5, v10

    .line 145
    .line 146
    invoke-virtual/range {v3 .. v8}, Landroid/graphics/Canvas;->drawRect(FFFFLandroid/graphics/Paint;)V

    .line 147
    .line 148
    .line 149
    iget v4, v1, Landroid/graphics/RectF;->left:F

    .line 150
    .line 151
    iget v7, v1, Landroid/graphics/RectF;->bottom:F

    .line 152
    .line 153
    sub-float v5, v7, v10

    .line 154
    .line 155
    iget v6, v1, Landroid/graphics/RectF;->right:F

    .line 156
    .line 157
    invoke-virtual/range {v3 .. v8}, Landroid/graphics/Canvas;->drawRect(FFFFLandroid/graphics/Paint;)V

    .line 158
    .line 159
    .line 160
    :cond_3
    :goto_1
    iget p1, p0, Log2;->d0:I

    .line 161
    .line 162
    if-eqz p1, :cond_4

    .line 163
    .line 164
    sget-object p1, Landroid/graphics/Paint$Style;->STROKE:Landroid/graphics/Paint$Style;

    .line 165
    .line 166
    invoke-virtual {v8, p1}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 167
    .line 168
    .line 169
    iget p1, p0, Log2;->d0:I

    .line 170
    .line 171
    invoke-virtual {v8, p1}, Landroid/graphics/Paint;->setColor(I)V

    .line 172
    .line 173
    .line 174
    iget p1, p0, Log2;->c0:F

    .line 175
    .line 176
    invoke-virtual {v8, p1}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 177
    .line 178
    .line 179
    sget-object p1, Landroid/graphics/Path$FillType;->EVEN_ODD:Landroid/graphics/Path$FillType;

    .line 180
    .line 181
    invoke-virtual {v2, p1}, Landroid/graphics/Path;->setFillType(Landroid/graphics/Path$FillType;)V

    .line 182
    .line 183
    .line 184
    iget-object p0, p0, Log2;->i0:Landroid/graphics/Path;

    .line 185
    .line 186
    invoke-virtual {v3, p0, v8}, Landroid/graphics/Canvas;->drawPath(Landroid/graphics/Path;Landroid/graphics/Paint;)V

    .line 187
    .line 188
    .line 189
    :cond_4
    return-void
.end method

.method public final e(F)V
    .locals 0

    .line 1
    iput p1, p0, Log2;->f0:F

    .line 2
    .line 3
    invoke-virtual {p0}, Log2;->h()V

    .line 4
    .line 5
    .line 6
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->invalidateSelf()V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final f()V
    .locals 0

    .line 1
    invoke-virtual {p0}, Log2;->h()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->invalidateSelf()V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public final g([F)V
    .locals 5

    .line 1
    iget-object v0, p0, Log2;->Y:[F

    .line 2
    .line 3
    if-nez p1, :cond_0

    .line 4
    .line 5
    const/4 p1, 0x0

    .line 6
    invoke-static {v0, p1}, Ljava/util/Arrays;->fill([FF)V

    .line 7
    .line 8
    .line 9
    goto :goto_1

    .line 10
    :cond_0
    array-length v1, p1

    .line 11
    const/16 v2, 0x8

    .line 12
    .line 13
    const/4 v3, 0x0

    .line 14
    if-ne v1, v2, :cond_1

    .line 15
    .line 16
    const/4 v1, 0x1

    .line 17
    goto :goto_0

    .line 18
    :cond_1
    move v1, v3

    .line 19
    :goto_0
    const-string v4, "radii should have exactly 8 values"

    .line 20
    .line 21
    invoke-static {v4, v1}, Llv3;->c(Ljava/lang/String;Z)V

    .line 22
    .line 23
    .line 24
    invoke-static {p1, v3, v0, v3, v2}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 25
    .line 26
    .line 27
    :goto_1
    invoke-virtual {p0}, Log2;->h()V

    .line 28
    .line 29
    .line 30
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->invalidateSelf()V

    .line 31
    .line 32
    .line 33
    return-void
.end method

.method public final h()V
    .locals 9

    .line 1
    iget-object v0, p0, Log2;->h0:Landroid/graphics/Path;

    .line 2
    .line 3
    invoke-virtual {v0}, Landroid/graphics/Path;->reset()V

    .line 4
    .line 5
    .line 6
    iget-object v1, p0, Log2;->i0:Landroid/graphics/Path;

    .line 7
    .line 8
    invoke-virtual {v1}, Landroid/graphics/Path;->reset()V

    .line 9
    .line 10
    .line 11
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 12
    .line 13
    .line 14
    move-result-object v2

    .line 15
    iget-object v3, p0, Log2;->j0:Landroid/graphics/RectF;

    .line 16
    .line 17
    invoke-virtual {v3, v2}, Landroid/graphics/RectF;->set(Landroid/graphics/Rect;)V

    .line 18
    .line 19
    .line 20
    iget v2, p0, Log2;->f0:F

    .line 21
    .line 22
    invoke-virtual {v3, v2, v2}, Landroid/graphics/RectF;->inset(FF)V

    .line 23
    .line 24
    .line 25
    iget v2, p0, Log2;->W:I

    .line 26
    .line 27
    const/4 v4, 0x1

    .line 28
    if-ne v2, v4, :cond_0

    .line 29
    .line 30
    sget-object v2, Landroid/graphics/Path$Direction;->CW:Landroid/graphics/Path$Direction;

    .line 31
    .line 32
    invoke-virtual {v0, v3, v2}, Landroid/graphics/Path;->addRect(Landroid/graphics/RectF;Landroid/graphics/Path$Direction;)V

    .line 33
    .line 34
    .line 35
    :cond_0
    iget-boolean v2, p0, Log2;->b0:Z

    .line 36
    .line 37
    iget-object v4, p0, Log2;->Y:[F

    .line 38
    .line 39
    const/high16 v5, 0x40000000    # 2.0f

    .line 40
    .line 41
    if-eqz v2, :cond_1

    .line 42
    .line 43
    invoke-virtual {v3}, Landroid/graphics/RectF;->centerX()F

    .line 44
    .line 45
    .line 46
    move-result v2

    .line 47
    invoke-virtual {v3}, Landroid/graphics/RectF;->centerY()F

    .line 48
    .line 49
    .line 50
    move-result v6

    .line 51
    invoke-virtual {v3}, Landroid/graphics/RectF;->width()F

    .line 52
    .line 53
    .line 54
    move-result v7

    .line 55
    invoke-virtual {v3}, Landroid/graphics/RectF;->height()F

    .line 56
    .line 57
    .line 58
    move-result v8

    .line 59
    invoke-static {v7, v8}, Ljava/lang/Math;->min(FF)F

    .line 60
    .line 61
    .line 62
    move-result v7

    .line 63
    div-float/2addr v7, v5

    .line 64
    sget-object v8, Landroid/graphics/Path$Direction;->CW:Landroid/graphics/Path$Direction;

    .line 65
    .line 66
    invoke-virtual {v0, v2, v6, v7, v8}, Landroid/graphics/Path;->addCircle(FFFLandroid/graphics/Path$Direction;)V

    .line 67
    .line 68
    .line 69
    goto :goto_0

    .line 70
    :cond_1
    sget-object v8, Landroid/graphics/Path$Direction;->CW:Landroid/graphics/Path$Direction;

    .line 71
    .line 72
    invoke-virtual {v0, v3, v4, v8}, Landroid/graphics/Path;->addRoundRect(Landroid/graphics/RectF;[FLandroid/graphics/Path$Direction;)V

    .line 73
    .line 74
    .line 75
    :goto_0
    iget v0, p0, Log2;->f0:F

    .line 76
    .line 77
    neg-float v0, v0

    .line 78
    invoke-virtual {v3, v0, v0}, Landroid/graphics/RectF;->inset(FF)V

    .line 79
    .line 80
    .line 81
    iget v0, p0, Log2;->c0:F

    .line 82
    .line 83
    div-float/2addr v0, v5

    .line 84
    invoke-virtual {v3, v0, v0}, Landroid/graphics/RectF;->inset(FF)V

    .line 85
    .line 86
    .line 87
    iget-boolean v0, p0, Log2;->b0:Z

    .line 88
    .line 89
    if-eqz v0, :cond_2

    .line 90
    .line 91
    invoke-virtual {v3}, Landroid/graphics/RectF;->width()F

    .line 92
    .line 93
    .line 94
    move-result v0

    .line 95
    invoke-virtual {v3}, Landroid/graphics/RectF;->height()F

    .line 96
    .line 97
    .line 98
    move-result v2

    .line 99
    invoke-static {v0, v2}, Ljava/lang/Math;->min(FF)F

    .line 100
    .line 101
    .line 102
    move-result v0

    .line 103
    div-float/2addr v0, v5

    .line 104
    invoke-virtual {v3}, Landroid/graphics/RectF;->centerX()F

    .line 105
    .line 106
    .line 107
    move-result v2

    .line 108
    invoke-virtual {v3}, Landroid/graphics/RectF;->centerY()F

    .line 109
    .line 110
    .line 111
    move-result v4

    .line 112
    invoke-virtual {v1, v2, v4, v0, v8}, Landroid/graphics/Path;->addCircle(FFFLandroid/graphics/Path$Direction;)V

    .line 113
    .line 114
    .line 115
    goto :goto_2

    .line 116
    :cond_2
    const/4 v0, 0x0

    .line 117
    :goto_1
    iget-object v2, p0, Log2;->Z:[F

    .line 118
    .line 119
    array-length v6, v2

    .line 120
    if-ge v0, v6, :cond_3

    .line 121
    .line 122
    aget v6, v4, v0

    .line 123
    .line 124
    iget v7, p0, Log2;->f0:F

    .line 125
    .line 126
    add-float/2addr v6, v7

    .line 127
    iget v7, p0, Log2;->c0:F

    .line 128
    .line 129
    div-float/2addr v7, v5

    .line 130
    sub-float/2addr v6, v7

    .line 131
    aput v6, v2, v0

    .line 132
    .line 133
    add-int/lit8 v0, v0, 0x1

    .line 134
    .line 135
    goto :goto_1

    .line 136
    :cond_3
    sget-object v0, Landroid/graphics/Path$Direction;->CW:Landroid/graphics/Path$Direction;

    .line 137
    .line 138
    invoke-virtual {v1, v3, v2, v0}, Landroid/graphics/Path;->addRoundRect(Landroid/graphics/RectF;[FLandroid/graphics/Path$Direction;)V

    .line 139
    .line 140
    .line 141
    :goto_2
    iget p0, p0, Log2;->c0:F

    .line 142
    .line 143
    neg-float p0, p0

    .line 144
    div-float/2addr p0, v5

    .line 145
    invoke-virtual {v3, p0, p0}, Landroid/graphics/RectF;->inset(FF)V

    .line 146
    .line 147
    .line 148
    return-void
.end method

.method public final onBoundsChange(Landroid/graphics/Rect;)V
    .locals 0

    .line 1
    invoke-super {p0, p1}, Lmv0;->onBoundsChange(Landroid/graphics/Rect;)V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Log2;->h()V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public final setBorder(IF)V
    .locals 0

    .line 1
    iput p1, p0, Log2;->d0:I

    .line 2
    .line 3
    iput p2, p0, Log2;->c0:F

    .line 4
    .line 5
    invoke-virtual {p0}, Log2;->h()V

    .line 6
    .line 7
    .line 8
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->invalidateSelf()V

    .line 9
    .line 10
    .line 11
    return-void
.end method
