.class public final Lta0;
.super Landroid/graphics/drawable/Drawable;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public a:Ljava/lang/String;

.field public b:I

.field public c:I

.field public d:I

.field public e:Lbi2;

.field public f:Ljava/util/HashMap;

.field public g:I

.field public h:I

.field public final i:B

.field public final j:Landroid/graphics/Paint;

.field public final k:Landroid/graphics/Matrix;

.field public final l:Landroid/graphics/Rect;

.field public final m:Landroid/graphics/RectF;

.field public n:I

.field public o:I

.field public p:I

.field public q:I

.field public r:I

.field public s:J


# direct methods
.method public constructor <init>()V
    .locals 2

    .line 1
    invoke-direct {p0}, Landroid/graphics/drawable/Drawable;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Ljava/util/HashMap;

    .line 5
    .line 6
    invoke-direct {v0}, Ljava/util/HashMap;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lta0;->f:Ljava/util/HashMap;

    .line 10
    .line 11
    const/16 v0, 0x50

    .line 12
    .line 13
    iput-byte v0, p0, Lta0;->i:B

    .line 14
    .line 15
    new-instance v0, Landroid/graphics/Paint;

    .line 16
    .line 17
    const/4 v1, 0x1

    .line 18
    invoke-direct {v0, v1}, Landroid/graphics/Paint;-><init>(I)V

    .line 19
    .line 20
    .line 21
    iput-object v0, p0, Lta0;->j:Landroid/graphics/Paint;

    .line 22
    .line 23
    new-instance v0, Landroid/graphics/Matrix;

    .line 24
    .line 25
    invoke-direct {v0}, Landroid/graphics/Matrix;-><init>()V

    .line 26
    .line 27
    .line 28
    iput-object v0, p0, Lta0;->k:Landroid/graphics/Matrix;

    .line 29
    .line 30
    new-instance v0, Landroid/graphics/Rect;

    .line 31
    .line 32
    invoke-direct {v0}, Landroid/graphics/Rect;-><init>()V

    .line 33
    .line 34
    .line 35
    iput-object v0, p0, Lta0;->l:Landroid/graphics/Rect;

    .line 36
    .line 37
    new-instance v0, Landroid/graphics/RectF;

    .line 38
    .line 39
    invoke-direct {v0}, Landroid/graphics/RectF;-><init>()V

    .line 40
    .line 41
    .line 42
    iput-object v0, p0, Lta0;->m:Landroid/graphics/RectF;

    .line 43
    .line 44
    invoke-virtual {p0}, Lta0;->b()V

    .line 45
    .line 46
    .line 47
    return-void
.end method


# virtual methods
.method public final a(Landroid/graphics/Canvas;Ljava/lang/String;Ljava/lang/String;I)V
    .locals 7

    .line 1
    const-string v0, ": "

    .line 2
    .line 3
    invoke-static {p2, v0}, Lo50;->x(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p2

    .line 7
    iget-object v5, p0, Lta0;->j:Landroid/graphics/Paint;

    .line 8
    .line 9
    invoke-virtual {v5, p2}, Landroid/graphics/Paint;->measureText(Ljava/lang/String;)F

    .line 10
    .line 11
    .line 12
    move-result v6

    .line 13
    invoke-virtual {v5, p3}, Landroid/graphics/Paint;->measureText(Ljava/lang/String;)F

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    const/high16 v1, 0x66000000

    .line 18
    .line 19
    invoke-virtual {v5, v1}, Landroid/graphics/Paint;->setColor(I)V

    .line 20
    .line 21
    .line 22
    iget v1, p0, Lta0;->q:I

    .line 23
    .line 24
    add-int/lit8 v2, v1, -0x4

    .line 25
    .line 26
    int-to-float v2, v2

    .line 27
    iget v3, p0, Lta0;->r:I

    .line 28
    .line 29
    add-int/lit8 v4, v3, 0x8

    .line 30
    .line 31
    int-to-float v4, v4

    .line 32
    int-to-float v1, v1

    .line 33
    add-float/2addr v1, v6

    .line 34
    add-float/2addr v1, v0

    .line 35
    const/high16 v0, 0x40800000    # 4.0f

    .line 36
    .line 37
    add-float/2addr v1, v0

    .line 38
    iget v0, p0, Lta0;->p:I

    .line 39
    .line 40
    add-int/2addr v3, v0

    .line 41
    add-int/lit8 v3, v3, 0x8

    .line 42
    .line 43
    int-to-float v0, v3

    .line 44
    move v3, v1

    .line 45
    move v1, v2

    .line 46
    move v2, v4

    .line 47
    move v4, v0

    .line 48
    move-object v0, p1

    .line 49
    invoke-virtual/range {v0 .. v5}, Landroid/graphics/Canvas;->drawRect(FFFFLandroid/graphics/Paint;)V

    .line 50
    .line 51
    .line 52
    const/4 p1, -0x1

    .line 53
    invoke-virtual {v5, p1}, Landroid/graphics/Paint;->setColor(I)V

    .line 54
    .line 55
    .line 56
    iget p1, p0, Lta0;->q:I

    .line 57
    .line 58
    int-to-float p1, p1

    .line 59
    iget v1, p0, Lta0;->r:I

    .line 60
    .line 61
    int-to-float v1, v1

    .line 62
    invoke-virtual {v0, p2, p1, v1, v5}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    .line 63
    .line 64
    .line 65
    invoke-virtual {v5, p4}, Landroid/graphics/Paint;->setColor(I)V

    .line 66
    .line 67
    .line 68
    iget p1, p0, Lta0;->q:I

    .line 69
    .line 70
    int-to-float p1, p1

    .line 71
    add-float/2addr p1, v6

    .line 72
    iget p2, p0, Lta0;->r:I

    .line 73
    .line 74
    int-to-float p2, p2

    .line 75
    invoke-virtual {v0, p3, p1, p2, v5}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    .line 76
    .line 77
    .line 78
    iget p1, p0, Lta0;->r:I

    .line 79
    .line 80
    iget p2, p0, Lta0;->p:I

    .line 81
    .line 82
    add-int/2addr p1, p2

    .line 83
    iput p1, p0, Lta0;->r:I

    .line 84
    .line 85
    return-void
.end method

.method public final b()V
    .locals 2

    .line 1
    const/4 v0, -0x1

    .line 2
    iput v0, p0, Lta0;->b:I

    .line 3
    .line 4
    iput v0, p0, Lta0;->c:I

    .line 5
    .line 6
    iput v0, p0, Lta0;->d:I

    .line 7
    .line 8
    new-instance v1, Ljava/util/HashMap;

    .line 9
    .line 10
    invoke-direct {v1}, Ljava/util/HashMap;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object v1, p0, Lta0;->f:Ljava/util/HashMap;

    .line 14
    .line 15
    iput v0, p0, Lta0;->g:I

    .line 16
    .line 17
    iput v0, p0, Lta0;->h:I

    .line 18
    .line 19
    const-string v0, "none"

    .line 20
    .line 21
    iput-object v0, p0, Lta0;->a:Ljava/lang/String;

    .line 22
    .line 23
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->invalidateSelf()V

    .line 24
    .line 25
    .line 26
    const-wide/16 v0, -0x1

    .line 27
    .line 28
    iput-wide v0, p0, Lta0;->s:J

    .line 29
    .line 30
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->invalidateSelf()V

    .line 31
    .line 32
    .line 33
    return-void
.end method

.method public final draw(Landroid/graphics/Canvas;)V
    .locals 14

    .line 1
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    sget-object v1, Landroid/graphics/Paint$Style;->STROKE:Landroid/graphics/Paint$Style;

    .line 6
    .line 7
    iget-object v7, p0, Lta0;->j:Landroid/graphics/Paint;

    .line 8
    .line 9
    invoke-virtual {v7, v1}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 10
    .line 11
    .line 12
    const/high16 v1, 0x40000000    # 2.0f

    .line 13
    .line 14
    invoke-virtual {v7, v1}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 15
    .line 16
    .line 17
    const/16 v1, -0x6800

    .line 18
    .line 19
    invoke-virtual {v7, v1}, Landroid/graphics/Paint;->setColor(I)V

    .line 20
    .line 21
    .line 22
    iget v1, v0, Landroid/graphics/Rect;->left:I

    .line 23
    .line 24
    int-to-float v3, v1

    .line 25
    iget v1, v0, Landroid/graphics/Rect;->top:I

    .line 26
    .line 27
    int-to-float v4, v1

    .line 28
    iget v1, v0, Landroid/graphics/Rect;->right:I

    .line 29
    .line 30
    int-to-float v5, v1

    .line 31
    iget v1, v0, Landroid/graphics/Rect;->bottom:I

    .line 32
    .line 33
    int-to-float v6, v1

    .line 34
    move-object v2, p1

    .line 35
    invoke-virtual/range {v2 .. v7}, Landroid/graphics/Canvas;->drawRect(FFFFLandroid/graphics/Paint;)V

    .line 36
    .line 37
    .line 38
    sget-object p1, Landroid/graphics/Paint$Style;->FILL:Landroid/graphics/Paint$Style;

    .line 39
    .line 40
    invoke-virtual {v7, p1}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 41
    .line 42
    .line 43
    const/4 v1, 0x0

    .line 44
    invoke-virtual {v7, v1}, Landroid/graphics/Paint;->setColor(I)V

    .line 45
    .line 46
    .line 47
    iget v3, v0, Landroid/graphics/Rect;->left:I

    .line 48
    .line 49
    int-to-float v3, v3

    .line 50
    iget v4, v0, Landroid/graphics/Rect;->top:I

    .line 51
    .line 52
    int-to-float v4, v4

    .line 53
    iget v5, v0, Landroid/graphics/Rect;->right:I

    .line 54
    .line 55
    int-to-float v5, v5

    .line 56
    iget v6, v0, Landroid/graphics/Rect;->bottom:I

    .line 57
    .line 58
    int-to-float v6, v6

    .line 59
    invoke-virtual/range {v2 .. v7}, Landroid/graphics/Canvas;->drawRect(FFFFLandroid/graphics/Paint;)V

    .line 60
    .line 61
    .line 62
    invoke-virtual {v7, p1}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 63
    .line 64
    .line 65
    const/4 p1, 0x0

    .line 66
    invoke-virtual {v7, p1}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 67
    .line 68
    .line 69
    const/4 v3, -0x1

    .line 70
    invoke-virtual {v7, v3}, Landroid/graphics/Paint;->setColor(I)V

    .line 71
    .line 72
    .line 73
    iget v4, p0, Lta0;->n:I

    .line 74
    .line 75
    iput v4, p0, Lta0;->q:I

    .line 76
    .line 77
    iget v4, p0, Lta0;->o:I

    .line 78
    .line 79
    iput v4, p0, Lta0;->r:I

    .line 80
    .line 81
    const-string v4, "ID"

    .line 82
    .line 83
    iget-object v5, p0, Lta0;->a:Ljava/lang/String;

    .line 84
    .line 85
    invoke-virtual {p0, v2, v4, v5, v3}, Lta0;->a(Landroid/graphics/Canvas;Ljava/lang/String;Ljava/lang/String;I)V

    .line 86
    .line 87
    .line 88
    invoke-virtual {v0}, Landroid/graphics/Rect;->width()I

    .line 89
    .line 90
    .line 91
    move-result v4

    .line 92
    invoke-virtual {v0}, Landroid/graphics/Rect;->height()I

    .line 93
    .line 94
    .line 95
    move-result v5

    .line 96
    sget-object v6, Ljava/util/Locale;->US:Ljava/util/Locale;

    .line 97
    .line 98
    new-instance v6, Ljava/lang/StringBuilder;

    .line 99
    .line 100
    invoke-direct {v6}, Ljava/lang/StringBuilder;-><init>()V

    .line 101
    .line 102
    .line 103
    invoke-virtual {v6, v4}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 104
    .line 105
    .line 106
    const-string v4, "x"

    .line 107
    .line 108
    invoke-virtual {v6, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 109
    .line 110
    .line 111
    invoke-virtual {v6, v5}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 112
    .line 113
    .line 114
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 115
    .line 116
    .line 117
    move-result-object v5

    .line 118
    const-string v6, "D"

    .line 119
    .line 120
    invoke-virtual {p0, v2, v6, v5, v3}, Lta0;->a(Landroid/graphics/Canvas;Ljava/lang/String;Ljava/lang/String;I)V

    .line 121
    .line 122
    .line 123
    invoke-virtual {v0}, Landroid/graphics/Rect;->height()I

    .line 124
    .line 125
    .line 126
    move-result v5

    .line 127
    if-lez v5, :cond_0

    .line 128
    .line 129
    invoke-virtual {v0}, Landroid/graphics/Rect;->width()I

    .line 130
    .line 131
    .line 132
    move-result v5

    .line 133
    int-to-float v5, v5

    .line 134
    invoke-virtual {v0}, Landroid/graphics/Rect;->height()I

    .line 135
    .line 136
    .line 137
    move-result v0

    .line 138
    int-to-float v0, v0

    .line 139
    div-float/2addr v5, v0

    .line 140
    invoke-static {v5}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 141
    .line 142
    .line 143
    move-result-object v0

    .line 144
    invoke-static {v0}, Ljava/lang/String;->valueOf(Ljava/lang/Object;)Ljava/lang/String;

    .line 145
    .line 146
    .line 147
    move-result-object v0

    .line 148
    const-string v5, "DAR"

    .line 149
    .line 150
    invoke-virtual {p0, v2, v5, v0, v3}, Lta0;->a(Landroid/graphics/Canvas;Ljava/lang/String;Ljava/lang/String;I)V

    .line 151
    .line 152
    .line 153
    :cond_0
    iget v9, p0, Lta0;->b:I

    .line 154
    .line 155
    iget v10, p0, Lta0;->c:I

    .line 156
    .line 157
    iget-object v6, p0, Lta0;->e:Lbi2;

    .line 158
    .line 159
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 160
    .line 161
    .line 162
    move-result-object v0

    .line 163
    invoke-virtual {v0}, Landroid/graphics/Rect;->width()I

    .line 164
    .line 165
    .line 166
    move-result v0

    .line 167
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 168
    .line 169
    .line 170
    move-result-object v5

    .line 171
    invoke-virtual {v5}, Landroid/graphics/Rect;->height()I

    .line 172
    .line 173
    .line 174
    move-result v5

    .line 175
    const/high16 v13, -0x10000

    .line 176
    .line 177
    if-lez v0, :cond_3

    .line 178
    .line 179
    if-lez v5, :cond_3

    .line 180
    .line 181
    if-lez v9, :cond_3

    .line 182
    .line 183
    if-lez v10, :cond_3

    .line 184
    .line 185
    if-eqz v6, :cond_1

    .line 186
    .line 187
    iget-object v7, p0, Lta0;->l:Landroid/graphics/Rect;

    .line 188
    .line 189
    iput v1, v7, Landroid/graphics/Rect;->top:I

    .line 190
    .line 191
    iput v1, v7, Landroid/graphics/Rect;->left:I

    .line 192
    .line 193
    iput v0, v7, Landroid/graphics/Rect;->right:I

    .line 194
    .line 195
    iput v5, v7, Landroid/graphics/Rect;->bottom:I

    .line 196
    .line 197
    iget-object v7, p0, Lta0;->k:Landroid/graphics/Matrix;

    .line 198
    .line 199
    invoke-virtual {v7}, Landroid/graphics/Matrix;->reset()V

    .line 200
    .line 201
    .line 202
    const/4 v11, 0x0

    .line 203
    const/4 v12, 0x0

    .line 204
    iget-object v8, p0, Lta0;->l:Landroid/graphics/Rect;

    .line 205
    .line 206
    invoke-interface/range {v6 .. v12}, Lbi2;->getTransform(Landroid/graphics/Matrix;Landroid/graphics/Rect;IIFF)Landroid/graphics/Matrix;

    .line 207
    .line 208
    .line 209
    iget-object v1, p0, Lta0;->m:Landroid/graphics/RectF;

    .line 210
    .line 211
    iput p1, v1, Landroid/graphics/RectF;->top:F

    .line 212
    .line 213
    iput p1, v1, Landroid/graphics/RectF;->left:F

    .line 214
    .line 215
    int-to-float p1, v9

    .line 216
    iput p1, v1, Landroid/graphics/RectF;->right:F

    .line 217
    .line 218
    int-to-float p1, v10

    .line 219
    iput p1, v1, Landroid/graphics/RectF;->bottom:F

    .line 220
    .line 221
    invoke-virtual {v7, v1}, Landroid/graphics/Matrix;->mapRect(Landroid/graphics/RectF;)Z

    .line 222
    .line 223
    .line 224
    invoke-virtual {v1}, Landroid/graphics/RectF;->width()F

    .line 225
    .line 226
    .line 227
    move-result p1

    .line 228
    float-to-int p1, p1

    .line 229
    invoke-virtual {v1}, Landroid/graphics/RectF;->height()F

    .line 230
    .line 231
    .line 232
    move-result v1

    .line 233
    float-to-int v1, v1

    .line 234
    invoke-static {v0, p1}, Ljava/lang/Math;->min(II)I

    .line 235
    .line 236
    .line 237
    move-result v0

    .line 238
    invoke-static {v5, v1}, Ljava/lang/Math;->min(II)I

    .line 239
    .line 240
    .line 241
    move-result v5

    .line 242
    :cond_1
    int-to-float p1, v0

    .line 243
    const v1, 0x3dcccccd    # 0.1f

    .line 244
    .line 245
    .line 246
    mul-float v6, p1, v1

    .line 247
    .line 248
    const/high16 v7, 0x3f000000    # 0.5f

    .line 249
    .line 250
    mul-float/2addr p1, v7

    .line 251
    int-to-float v8, v5

    .line 252
    mul-float/2addr v1, v8

    .line 253
    mul-float/2addr v8, v7

    .line 254
    sub-int/2addr v9, v0

    .line 255
    invoke-static {v9}, Ljava/lang/Math;->abs(I)I

    .line 256
    .line 257
    .line 258
    move-result v0

    .line 259
    sub-int/2addr v10, v5

    .line 260
    invoke-static {v10}, Ljava/lang/Math;->abs(I)I

    .line 261
    .line 262
    .line 263
    move-result v5

    .line 264
    int-to-float v0, v0

    .line 265
    cmpg-float v6, v0, v6

    .line 266
    .line 267
    if-gez v6, :cond_2

    .line 268
    .line 269
    int-to-float v6, v5

    .line 270
    cmpg-float v1, v6, v1

    .line 271
    .line 272
    if-gez v1, :cond_2

    .line 273
    .line 274
    const v13, -0xff0100

    .line 275
    .line 276
    .line 277
    goto :goto_0

    .line 278
    :cond_2
    cmpg-float p1, v0, p1

    .line 279
    .line 280
    if-gez p1, :cond_3

    .line 281
    .line 282
    int-to-float p1, v5

    .line 283
    cmpg-float p1, p1, v8

    .line 284
    .line 285
    if-gez p1, :cond_3

    .line 286
    .line 287
    const/16 v13, -0x100

    .line 288
    .line 289
    :cond_3
    :goto_0
    iget p1, p0, Lta0;->b:I

    .line 290
    .line 291
    iget v0, p0, Lta0;->c:I

    .line 292
    .line 293
    new-instance v1, Ljava/lang/StringBuilder;

    .line 294
    .line 295
    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    .line 296
    .line 297
    .line 298
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 299
    .line 300
    .line 301
    invoke-virtual {v1, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 302
    .line 303
    .line 304
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 305
    .line 306
    .line 307
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 308
    .line 309
    .line 310
    move-result-object p1

    .line 311
    const-string v0, "I"

    .line 312
    .line 313
    invoke-virtual {p0, v2, v0, p1, v13}, Lta0;->a(Landroid/graphics/Canvas;Ljava/lang/String;Ljava/lang/String;I)V

    .line 314
    .line 315
    .line 316
    iget p1, p0, Lta0;->c:I

    .line 317
    .line 318
    if-lez p1, :cond_4

    .line 319
    .line 320
    iget v1, p0, Lta0;->b:I

    .line 321
    .line 322
    int-to-float v1, v1

    .line 323
    int-to-float p1, p1

    .line 324
    div-float/2addr v1, p1

    .line 325
    invoke-static {v1}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 326
    .line 327
    .line 328
    move-result-object p1

    .line 329
    invoke-static {p1}, Ljava/lang/String;->valueOf(Ljava/lang/Object;)Ljava/lang/String;

    .line 330
    .line 331
    .line 332
    move-result-object p1

    .line 333
    const-string v1, "IAR"

    .line 334
    .line 335
    invoke-virtual {p0, v2, v1, p1, v3}, Lta0;->a(Landroid/graphics/Canvas;Ljava/lang/String;Ljava/lang/String;I)V

    .line 336
    .line 337
    .line 338
    :cond_4
    iget p1, p0, Lta0;->d:I

    .line 339
    .line 340
    div-int/lit16 p1, p1, 0x400

    .line 341
    .line 342
    new-instance v1, Ljava/lang/StringBuilder;

    .line 343
    .line 344
    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    .line 345
    .line 346
    .line 347
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 348
    .line 349
    .line 350
    const-string p1, " KiB"

    .line 351
    .line 352
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 353
    .line 354
    .line 355
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 356
    .line 357
    .line 358
    move-result-object p1

    .line 359
    invoke-virtual {p0, v2, v0, p1, v3}, Lta0;->a(Landroid/graphics/Canvas;Ljava/lang/String;Ljava/lang/String;I)V

    .line 360
    .line 361
    .line 362
    iget p1, p0, Lta0;->g:I

    .line 363
    .line 364
    if-lez p1, :cond_5

    .line 365
    .line 366
    iget v0, p0, Lta0;->h:I

    .line 367
    .line 368
    const-string v1, "f "

    .line 369
    .line 370
    const-string v4, ", l "

    .line 371
    .line 372
    invoke-static {p1, v0, v1, v4}, Lc70;->g(IILjava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 373
    .line 374
    .line 375
    move-result-object p1

    .line 376
    const-string v0, "anim"

    .line 377
    .line 378
    invoke-virtual {p0, v2, v0, p1, v3}, Lta0;->a(Landroid/graphics/Canvas;Ljava/lang/String;Ljava/lang/String;I)V

    .line 379
    .line 380
    .line 381
    :cond_5
    iget-object p1, p0, Lta0;->e:Lbi2;

    .line 382
    .line 383
    if-eqz p1, :cond_6

    .line 384
    .line 385
    const-string v0, "scale"

    .line 386
    .line 387
    invoke-static {p1}, Ljava/lang/String;->valueOf(Ljava/lang/Object;)Ljava/lang/String;

    .line 388
    .line 389
    .line 390
    move-result-object p1

    .line 391
    invoke-virtual {p0, v2, v0, p1, v3}, Lta0;->a(Landroid/graphics/Canvas;Ljava/lang/String;Ljava/lang/String;I)V

    .line 392
    .line 393
    .line 394
    :cond_6
    iget-wide v0, p0, Lta0;->s:J

    .line 395
    .line 396
    const-wide/16 v4, 0x0

    .line 397
    .line 398
    cmp-long p1, v0, v4

    .line 399
    .line 400
    if-ltz p1, :cond_7

    .line 401
    .line 402
    new-instance p1, Ljava/lang/StringBuilder;

    .line 403
    .line 404
    invoke-direct {p1}, Ljava/lang/StringBuilder;-><init>()V

    .line 405
    .line 406
    .line 407
    invoke-virtual {p1, v0, v1}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 408
    .line 409
    .line 410
    const-string v0, " ms"

    .line 411
    .line 412
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 413
    .line 414
    .line 415
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 416
    .line 417
    .line 418
    move-result-object p1

    .line 419
    const-string v0, "t"

    .line 420
    .line 421
    invoke-virtual {p0, v2, v0, p1, v3}, Lta0;->a(Landroid/graphics/Canvas;Ljava/lang/String;Ljava/lang/String;I)V

    .line 422
    .line 423
    .line 424
    :cond_7
    iget-object p1, p0, Lta0;->f:Ljava/util/HashMap;

    .line 425
    .line 426
    invoke-virtual {p1}, Ljava/util/HashMap;->entrySet()Ljava/util/Set;

    .line 427
    .line 428
    .line 429
    move-result-object p1

    .line 430
    invoke-interface {p1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 431
    .line 432
    .line 433
    move-result-object p1

    .line 434
    :goto_1
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 435
    .line 436
    .line 437
    move-result v0

    .line 438
    if-eqz v0, :cond_8

    .line 439
    .line 440
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 441
    .line 442
    .line 443
    move-result-object v0

    .line 444
    check-cast v0, Ljava/util/Map$Entry;

    .line 445
    .line 446
    invoke-interface {v0}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 447
    .line 448
    .line 449
    move-result-object v1

    .line 450
    check-cast v1, Ljava/lang/String;

    .line 451
    .line 452
    invoke-interface {v0}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 453
    .line 454
    .line 455
    move-result-object v0

    .line 456
    check-cast v0, Ljava/lang/String;

    .line 457
    .line 458
    invoke-virtual {p0, v2, v1, v0, v3}, Lta0;->a(Landroid/graphics/Canvas;Ljava/lang/String;Ljava/lang/String;I)V

    .line 459
    .line 460
    .line 461
    goto :goto_1

    .line 462
    :cond_8
    return-void
.end method

.method public final getOpacity()I
    .locals 0

    .line 1
    const/4 p0, -0x3

    .line 2
    return p0
.end method

.method public final onBoundsChange(Landroid/graphics/Rect;)V
    .locals 4

    .line 1
    invoke-super {p0, p1}, Landroid/graphics/drawable/Drawable;->onBoundsChange(Landroid/graphics/Rect;)V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Landroid/graphics/Rect;->width()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    div-int/lit8 v0, v0, 0x8

    .line 9
    .line 10
    invoke-virtual {p1}, Landroid/graphics/Rect;->height()I

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    div-int/lit8 v1, v1, 0x9

    .line 15
    .line 16
    invoke-static {v0, v1}, Ljava/lang/Math;->min(II)I

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    const/16 v1, 0xa

    .line 21
    .line 22
    invoke-static {v1, v0}, Ljava/lang/Math;->max(II)I

    .line 23
    .line 24
    .line 25
    move-result v0

    .line 26
    const/16 v2, 0x28

    .line 27
    .line 28
    invoke-static {v2, v0}, Ljava/lang/Math;->min(II)I

    .line 29
    .line 30
    .line 31
    move-result v0

    .line 32
    iget-object v2, p0, Lta0;->j:Landroid/graphics/Paint;

    .line 33
    .line 34
    int-to-float v3, v0

    .line 35
    invoke-virtual {v2, v3}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 36
    .line 37
    .line 38
    add-int/lit8 v0, v0, 0x8

    .line 39
    .line 40
    iput v0, p0, Lta0;->p:I

    .line 41
    .line 42
    iget-byte v2, p0, Lta0;->i:B

    .line 43
    .line 44
    const/16 v3, 0x50

    .line 45
    .line 46
    if-ne v2, v3, :cond_0

    .line 47
    .line 48
    mul-int/lit8 v0, v0, -0x1

    .line 49
    .line 50
    iput v0, p0, Lta0;->p:I

    .line 51
    .line 52
    :cond_0
    iget v0, p1, Landroid/graphics/Rect;->left:I

    .line 53
    .line 54
    add-int/2addr v0, v1

    .line 55
    iput v0, p0, Lta0;->n:I

    .line 56
    .line 57
    if-ne v2, v3, :cond_1

    .line 58
    .line 59
    iget p1, p1, Landroid/graphics/Rect;->bottom:I

    .line 60
    .line 61
    sub-int/2addr p1, v1

    .line 62
    goto :goto_0

    .line 63
    :cond_1
    iget p1, p1, Landroid/graphics/Rect;->top:I

    .line 64
    .line 65
    add-int/lit8 p1, p1, 0x14

    .line 66
    .line 67
    :goto_0
    iput p1, p0, Lta0;->o:I

    .line 68
    .line 69
    return-void
.end method

.method public final setAlpha(I)V
    .locals 0

    .line 1
    return-void
.end method

.method public final setColorFilter(Landroid/graphics/ColorFilter;)V
    .locals 0

    .line 1
    return-void
.end method
