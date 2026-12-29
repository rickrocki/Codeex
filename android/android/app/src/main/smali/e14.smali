.class public abstract Le14;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static a(Ljava/util/List;ILandroid/graphics/Rect;Landroid/util/Rational;ILps1;)Ljava/util/List;
    .locals 19

    .line 1
    move/from16 v0, p1

    .line 2
    .line 3
    move-object/from16 v1, p2

    .line 4
    .line 5
    move/from16 v2, p4

    .line 6
    .line 7
    invoke-virtual/range {p0 .. p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual/range {p5 .. p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-interface/range {p0 .. p0}, Ljava/util/List;->isEmpty()Z

    .line 17
    .line 18
    .line 19
    move-result v3

    .line 20
    if-nez v3, :cond_6

    .line 21
    .line 22
    if-eqz v0, :cond_6

    .line 23
    .line 24
    new-instance v3, Ljava/util/ArrayList;

    .line 25
    .line 26
    invoke-direct {v3}, Ljava/util/ArrayList;-><init>()V

    .line 27
    .line 28
    .line 29
    new-instance v4, Landroid/util/Rational;

    .line 30
    .line 31
    invoke-virtual {v1}, Landroid/graphics/Rect;->width()I

    .line 32
    .line 33
    .line 34
    move-result v5

    .line 35
    invoke-virtual {v1}, Landroid/graphics/Rect;->height()I

    .line 36
    .line 37
    .line 38
    move-result v6

    .line 39
    invoke-direct {v4, v5, v6}, Landroid/util/Rational;-><init>(II)V

    .line 40
    .line 41
    .line 42
    invoke-interface/range {p0 .. p0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 43
    .line 44
    .line 45
    move-result-object v5

    .line 46
    :cond_0
    :goto_0
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 47
    .line 48
    .line 49
    move-result v6

    .line 50
    if-eqz v6, :cond_5

    .line 51
    .line 52
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 53
    .line 54
    .line 55
    move-result-object v6

    .line 56
    check-cast v6, Lns1;

    .line 57
    .line 58
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 59
    .line 60
    .line 61
    move-result v7

    .line 62
    if-lt v7, v0, :cond_1

    .line 63
    .line 64
    const-string v1, "CXCP"

    .line 65
    .line 66
    invoke-static {v1}, Lzi3;->f(Ljava/lang/String;)Z

    .line 67
    .line 68
    .line 69
    move-result v4

    .line 70
    if-eqz v4, :cond_5

    .line 71
    .line 72
    invoke-interface/range {p0 .. p0}, Ljava/util/List;->size()I

    .line 73
    .line 74
    .line 75
    move-result v4

    .line 76
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 77
    .line 78
    .line 79
    move-result v5

    .line 80
    sub-int/2addr v4, v5

    .line 81
    const-string v5, ") reached for meteringMode("

    .line 82
    .line 83
    const-string v6, "), dropping remaining "

    .line 84
    .line 85
    const-string v7, "meteringRegionsFromMeteringPoints: maxRegionCount("

    .line 86
    .line 87
    invoke-static {v7, v5, v0, v2, v6}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 88
    .line 89
    .line 90
    move-result-object v0

    .line 91
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 92
    .line 93
    .line 94
    const-string v2, " metering points."

    .line 95
    .line 96
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 97
    .line 98
    .line 99
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 100
    .line 101
    .line 102
    move-result-object v0

    .line 103
    invoke-static {v1, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 104
    .line 105
    .line 106
    return-object v3

    .line 107
    :cond_1
    iget v7, v6, Lns1;->a:F

    .line 108
    .line 109
    const/4 v8, 0x0

    .line 110
    cmpl-float v9, v7, v8

    .line 111
    .line 112
    if-ltz v9, :cond_0

    .line 113
    .line 114
    const/high16 v9, 0x3f800000    # 1.0f

    .line 115
    .line 116
    cmpg-float v7, v7, v9

    .line 117
    .line 118
    if-gtz v7, :cond_0

    .line 119
    .line 120
    iget v7, v6, Lns1;->b:F

    .line 121
    .line 122
    cmpl-float v8, v7, v8

    .line 123
    .line 124
    if-ltz v8, :cond_0

    .line 125
    .line 126
    cmpg-float v7, v7, v9

    .line 127
    .line 128
    if-gtz v7, :cond_0

    .line 129
    .line 130
    iget-object v7, v6, Lns1;->d:Landroid/util/Rational;

    .line 131
    .line 132
    if-nez v7, :cond_2

    .line 133
    .line 134
    move-object/from16 v7, p3

    .line 135
    .line 136
    :cond_2
    move-object/from16 v8, p5

    .line 137
    .line 138
    invoke-interface {v8, v6, v2}, Lps1;->d(Lns1;I)Landroid/graphics/PointF;

    .line 139
    .line 140
    .line 141
    move-result-object v10

    .line 142
    invoke-virtual {v7, v4}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 143
    .line 144
    .line 145
    move-result v11

    .line 146
    if-nez v11, :cond_4

    .line 147
    .line 148
    invoke-virtual {v7, v4}, Landroid/util/Rational;->compareTo(Landroid/util/Rational;)I

    .line 149
    .line 150
    .line 151
    move-result v11

    .line 152
    const-wide/high16 v12, 0x4000000000000000L    # 2.0

    .line 153
    .line 154
    const-wide/high16 v14, 0x3ff0000000000000L    # 1.0

    .line 155
    .line 156
    if-lez v11, :cond_3

    .line 157
    .line 158
    new-instance v11, Landroid/graphics/PointF;

    .line 159
    .line 160
    move/from16 v16, v9

    .line 161
    .line 162
    iget v9, v10, Landroid/graphics/PointF;->x:F

    .line 163
    .line 164
    iget v10, v10, Landroid/graphics/PointF;->y:F

    .line 165
    .line 166
    invoke-direct {v11, v9, v10}, Landroid/graphics/PointF;-><init>(FF)V

    .line 167
    .line 168
    .line 169
    invoke-virtual {v7}, Landroid/util/Rational;->doubleValue()D

    .line 170
    .line 171
    .line 172
    move-result-wide v9

    .line 173
    invoke-virtual {v4}, Landroid/util/Rational;->doubleValue()D

    .line 174
    .line 175
    .line 176
    move-result-wide v17

    .line 177
    div-double v9, v9, v17

    .line 178
    .line 179
    double-to-float v7, v9

    .line 180
    float-to-double v9, v7

    .line 181
    sub-double/2addr v9, v14

    .line 182
    div-double/2addr v9, v12

    .line 183
    double-to-float v9, v9

    .line 184
    iget v10, v11, Landroid/graphics/PointF;->y:F

    .line 185
    .line 186
    add-float/2addr v9, v10

    .line 187
    div-float v7, v16, v7

    .line 188
    .line 189
    mul-float/2addr v7, v9

    .line 190
    iput v7, v11, Landroid/graphics/PointF;->y:F

    .line 191
    .line 192
    goto :goto_1

    .line 193
    :cond_3
    move/from16 v16, v9

    .line 194
    .line 195
    new-instance v11, Landroid/graphics/PointF;

    .line 196
    .line 197
    iget v9, v10, Landroid/graphics/PointF;->x:F

    .line 198
    .line 199
    iget v10, v10, Landroid/graphics/PointF;->y:F

    .line 200
    .line 201
    invoke-direct {v11, v9, v10}, Landroid/graphics/PointF;-><init>(FF)V

    .line 202
    .line 203
    .line 204
    invoke-virtual {v4}, Landroid/util/Rational;->doubleValue()D

    .line 205
    .line 206
    .line 207
    move-result-wide v9

    .line 208
    invoke-virtual {v7}, Landroid/util/Rational;->doubleValue()D

    .line 209
    .line 210
    .line 211
    move-result-wide v17

    .line 212
    div-double v9, v9, v17

    .line 213
    .line 214
    double-to-float v7, v9

    .line 215
    float-to-double v9, v7

    .line 216
    sub-double/2addr v9, v14

    .line 217
    div-double/2addr v9, v12

    .line 218
    double-to-float v9, v9

    .line 219
    iget v10, v11, Landroid/graphics/PointF;->x:F

    .line 220
    .line 221
    add-float/2addr v9, v10

    .line 222
    div-float v7, v16, v7

    .line 223
    .line 224
    mul-float/2addr v7, v9

    .line 225
    iput v7, v11, Landroid/graphics/PointF;->x:F

    .line 226
    .line 227
    goto :goto_1

    .line 228
    :cond_4
    new-instance v11, Landroid/graphics/PointF;

    .line 229
    .line 230
    iget v7, v10, Landroid/graphics/PointF;->x:F

    .line 231
    .line 232
    iget v9, v10, Landroid/graphics/PointF;->y:F

    .line 233
    .line 234
    invoke-direct {v11, v7, v9}, Landroid/graphics/PointF;-><init>(FF)V

    .line 235
    .line 236
    .line 237
    :goto_1
    iget v6, v6, Lns1;->c:F

    .line 238
    .line 239
    iget v7, v1, Landroid/graphics/Rect;->left:I

    .line 240
    .line 241
    int-to-float v7, v7

    .line 242
    iget v9, v11, Landroid/graphics/PointF;->x:F

    .line 243
    .line 244
    invoke-virtual {v1}, Landroid/graphics/Rect;->width()I

    .line 245
    .line 246
    .line 247
    move-result v10

    .line 248
    int-to-float v10, v10

    .line 249
    mul-float/2addr v9, v10

    .line 250
    add-float/2addr v9, v7

    .line 251
    float-to-int v7, v9

    .line 252
    iget v9, v1, Landroid/graphics/Rect;->top:I

    .line 253
    .line 254
    int-to-float v9, v9

    .line 255
    iget v10, v11, Landroid/graphics/PointF;->y:F

    .line 256
    .line 257
    invoke-virtual {v1}, Landroid/graphics/Rect;->height()I

    .line 258
    .line 259
    .line 260
    move-result v11

    .line 261
    int-to-float v11, v11

    .line 262
    mul-float/2addr v10, v11

    .line 263
    add-float/2addr v10, v9

    .line 264
    float-to-int v9, v10

    .line 265
    invoke-virtual {v1}, Landroid/graphics/Rect;->width()I

    .line 266
    .line 267
    .line 268
    move-result v10

    .line 269
    int-to-float v10, v10

    .line 270
    mul-float/2addr v10, v6

    .line 271
    float-to-int v10, v10

    .line 272
    invoke-virtual {v1}, Landroid/graphics/Rect;->height()I

    .line 273
    .line 274
    .line 275
    move-result v11

    .line 276
    int-to-float v11, v11

    .line 277
    mul-float/2addr v6, v11

    .line 278
    float-to-int v6, v6

    .line 279
    new-instance v11, Landroid/graphics/Rect;

    .line 280
    .line 281
    div-int/lit8 v10, v10, 0x2

    .line 282
    .line 283
    sub-int v12, v7, v10

    .line 284
    .line 285
    div-int/lit8 v6, v6, 0x2

    .line 286
    .line 287
    sub-int v13, v9, v6

    .line 288
    .line 289
    add-int/2addr v7, v10

    .line 290
    add-int/2addr v9, v6

    .line 291
    invoke-direct {v11, v12, v13, v7, v9}, Landroid/graphics/Rect;-><init>(IIII)V

    .line 292
    .line 293
    .line 294
    iget v6, v11, Landroid/graphics/Rect;->left:I

    .line 295
    .line 296
    iget v7, v1, Landroid/graphics/Rect;->left:I

    .line 297
    .line 298
    iget v9, v1, Landroid/graphics/Rect;->right:I

    .line 299
    .line 300
    invoke-static {v6, v7, v9}, Lhw3;->c(III)I

    .line 301
    .line 302
    .line 303
    move-result v6

    .line 304
    iput v6, v11, Landroid/graphics/Rect;->left:I

    .line 305
    .line 306
    iget v6, v11, Landroid/graphics/Rect;->right:I

    .line 307
    .line 308
    iget v7, v1, Landroid/graphics/Rect;->left:I

    .line 309
    .line 310
    iget v9, v1, Landroid/graphics/Rect;->right:I

    .line 311
    .line 312
    invoke-static {v6, v7, v9}, Lhw3;->c(III)I

    .line 313
    .line 314
    .line 315
    move-result v6

    .line 316
    iput v6, v11, Landroid/graphics/Rect;->right:I

    .line 317
    .line 318
    iget v6, v11, Landroid/graphics/Rect;->top:I

    .line 319
    .line 320
    iget v7, v1, Landroid/graphics/Rect;->top:I

    .line 321
    .line 322
    iget v9, v1, Landroid/graphics/Rect;->bottom:I

    .line 323
    .line 324
    invoke-static {v6, v7, v9}, Lhw3;->c(III)I

    .line 325
    .line 326
    .line 327
    move-result v6

    .line 328
    iput v6, v11, Landroid/graphics/Rect;->top:I

    .line 329
    .line 330
    iget v6, v11, Landroid/graphics/Rect;->bottom:I

    .line 331
    .line 332
    iget v7, v1, Landroid/graphics/Rect;->top:I

    .line 333
    .line 334
    iget v9, v1, Landroid/graphics/Rect;->bottom:I

    .line 335
    .line 336
    invoke-static {v6, v7, v9}, Lhw3;->c(III)I

    .line 337
    .line 338
    .line 339
    move-result v6

    .line 340
    iput v6, v11, Landroid/graphics/Rect;->bottom:I

    .line 341
    .line 342
    new-instance v6, Landroid/hardware/camera2/params/MeteringRectangle;

    .line 343
    .line 344
    const/16 v7, 0x3e8

    .line 345
    .line 346
    invoke-direct {v6, v11, v7}, Landroid/hardware/camera2/params/MeteringRectangle;-><init>(Landroid/graphics/Rect;I)V

    .line 347
    .line 348
    .line 349
    invoke-virtual {v3, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 350
    .line 351
    .line 352
    goto/16 :goto_0

    .line 353
    .line 354
    :cond_5
    return-object v3

    .line 355
    :cond_6
    sget-object v0, Lvk0;->W:Lvk0;

    .line 356
    .line 357
    return-object v0
.end method
