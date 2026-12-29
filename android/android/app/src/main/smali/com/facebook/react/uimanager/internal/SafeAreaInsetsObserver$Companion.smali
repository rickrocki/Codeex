.class public final Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;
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
    invoke-direct {p0}, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$computeSafeAreaInsets(Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Companion;Landroid/view/View;Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;[F)Z
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Companion;->computeSafeAreaInsets(Landroid/view/View;Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;[F)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private final computeSafeAreaInsets(Landroid/view/View;Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;[F)Z
    .locals 11

    .line 1
    invoke-virtual {p1}, Landroid/view/View;->getWidth()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    const/4 v0, 0x0

    .line 6
    if-lez p0, :cond_6

    .line 7
    .line 8
    invoke-virtual {p1}, Landroid/view/View;->getHeight()I

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    if-lez p0, :cond_6

    .line 13
    .line 14
    invoke-virtual {p1}, Landroid/view/View;->getRootView()Landroid/view/View;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 19
    .line 20
    .line 21
    move-result v1

    .line 22
    if-lez v1, :cond_6

    .line 23
    .line 24
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 25
    .line 26
    .line 27
    move-result v1

    .line 28
    if-lez v1, :cond_6

    .line 29
    .line 30
    sget-object v1, Lu63;->a:Ljava/util/WeakHashMap;

    .line 31
    .line 32
    invoke-static {p0}, Lo63;->a(Landroid/view/View;)Lhb3;

    .line 33
    .line 34
    .line 35
    move-result-object v1

    .line 36
    if-eqz v1, :cond_6

    .line 37
    .line 38
    const/16 v2, 0x287

    .line 39
    .line 40
    iget-object v1, v1, Lhb3;->a:Ldb3;

    .line 41
    .line 42
    invoke-virtual {v1, v2}, Ldb3;->h(I)Lhf1;

    .line 43
    .line 44
    .line 45
    move-result-object v1

    .line 46
    if-eqz v1, :cond_6

    .line 47
    .line 48
    invoke-virtual {p2}, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;->getVisibleRect()Landroid/graphics/Rect;

    .line 49
    .line 50
    .line 51
    move-result-object v2

    .line 52
    invoke-virtual {p1, v2}, Landroid/view/View;->getGlobalVisibleRect(Landroid/graphics/Rect;)Z

    .line 53
    .line 54
    .line 55
    move-result v2

    .line 56
    if-nez v2, :cond_0

    .line 57
    .line 58
    return v0

    .line 59
    :cond_0
    invoke-virtual {p2}, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;->getToRoot()Landroid/graphics/Matrix;

    .line 60
    .line 61
    .line 62
    move-result-object v2

    .line 63
    invoke-virtual {v2}, Landroid/graphics/Matrix;->reset()V

    .line 64
    .line 65
    .line 66
    move-object v3, p1

    .line 67
    :goto_0
    if-eq v3, p0, :cond_3

    .line 68
    .line 69
    invoke-virtual {v3}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 70
    .line 71
    .line 72
    move-result-object v4

    .line 73
    instance-of v5, v4, Landroid/view/View;

    .line 74
    .line 75
    if-eqz v5, :cond_1

    .line 76
    .line 77
    check-cast v4, Landroid/view/View;

    .line 78
    .line 79
    goto :goto_1

    .line 80
    :cond_1
    const/4 v4, 0x0

    .line 81
    :goto_1
    if-nez v4, :cond_2

    .line 82
    .line 83
    return v0

    .line 84
    :cond_2
    invoke-virtual {v3}, Landroid/view/View;->getMatrix()Landroid/graphics/Matrix;

    .line 85
    .line 86
    .line 87
    move-result-object v5

    .line 88
    invoke-virtual {v2, v5}, Landroid/graphics/Matrix;->postConcat(Landroid/graphics/Matrix;)Z

    .line 89
    .line 90
    .line 91
    invoke-virtual {v3}, Landroid/view/View;->getLeft()I

    .line 92
    .line 93
    .line 94
    move-result v5

    .line 95
    invoke-virtual {v4}, Landroid/view/View;->getScrollX()I

    .line 96
    .line 97
    .line 98
    move-result v6

    .line 99
    sub-int/2addr v5, v6

    .line 100
    int-to-float v5, v5

    .line 101
    invoke-virtual {v3}, Landroid/view/View;->getTop()I

    .line 102
    .line 103
    .line 104
    move-result v3

    .line 105
    invoke-virtual {v4}, Landroid/view/View;->getScrollY()I

    .line 106
    .line 107
    .line 108
    move-result v6

    .line 109
    sub-int/2addr v3, v6

    .line 110
    int-to-float v3, v3

    .line 111
    invoke-virtual {v2, v5, v3}, Landroid/graphics/Matrix;->postTranslate(FF)Z

    .line 112
    .line 113
    .line 114
    move-object v3, v4

    .line 115
    goto :goto_0

    .line 116
    :cond_3
    invoke-virtual {p2}, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;->getMatrixValues()[F

    .line 117
    .line 118
    .line 119
    move-result-object v3

    .line 120
    invoke-virtual {v2, v3}, Landroid/graphics/Matrix;->getValues([F)V

    .line 121
    .line 122
    .line 123
    invoke-virtual {p2}, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;->getMatrixValues()[F

    .line 124
    .line 125
    .line 126
    move-result-object v3

    .line 127
    array-length v4, v3

    .line 128
    move v5, v0

    .line 129
    :goto_2
    const/4 v6, 0x1

    .line 130
    const v7, 0x7f7fffff    # Float.MAX_VALUE

    .line 131
    .line 132
    .line 133
    if-ge v5, v4, :cond_5

    .line 134
    .line 135
    aget v8, v3, v5

    .line 136
    .line 137
    invoke-static {v8}, Ljava/lang/Math;->abs(F)F

    .line 138
    .line 139
    .line 140
    move-result v8

    .line 141
    cmpg-float v7, v8, v7

    .line 142
    .line 143
    if-lez v7, :cond_4

    .line 144
    .line 145
    move v6, v0

    .line 146
    :cond_4
    if-eqz v6, :cond_6

    .line 147
    .line 148
    add-int/lit8 v5, v5, 0x1

    .line 149
    .line 150
    goto :goto_2

    .line 151
    :cond_5
    invoke-virtual {p2}, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;->getMatrixValues()[F

    .line 152
    .line 153
    .line 154
    move-result-object v3

    .line 155
    aget v3, v3, v6

    .line 156
    .line 157
    invoke-static {v3}, Ljava/lang/Math;->abs(F)F

    .line 158
    .line 159
    .line 160
    move-result v3

    .line 161
    invoke-virtual {p1}, Landroid/view/View;->getHeight()I

    .line 162
    .line 163
    .line 164
    move-result v4

    .line 165
    int-to-float v4, v4

    .line 166
    mul-float/2addr v3, v4

    .line 167
    const v4, 0x3a83126f    # 0.001f

    .line 168
    .line 169
    .line 170
    cmpl-float v3, v3, v4

    .line 171
    .line 172
    if-gtz v3, :cond_6

    .line 173
    .line 174
    invoke-virtual {p2}, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;->getMatrixValues()[F

    .line 175
    .line 176
    .line 177
    move-result-object v3

    .line 178
    const/4 v5, 0x3

    .line 179
    aget v3, v3, v5

    .line 180
    .line 181
    invoke-static {v3}, Ljava/lang/Math;->abs(F)F

    .line 182
    .line 183
    .line 184
    move-result v3

    .line 185
    invoke-virtual {p1}, Landroid/view/View;->getWidth()I

    .line 186
    .line 187
    .line 188
    move-result v8

    .line 189
    int-to-float v8, v8

    .line 190
    mul-float/2addr v3, v8

    .line 191
    cmpl-float v3, v3, v4

    .line 192
    .line 193
    if-gtz v3, :cond_6

    .line 194
    .line 195
    invoke-virtual {p2}, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;->getMatrixValues()[F

    .line 196
    .line 197
    .line 198
    move-result-object v3

    .line 199
    const/4 v4, 0x6

    .line 200
    aget v3, v3, v4

    .line 201
    .line 202
    const/4 v4, 0x0

    .line 203
    cmpg-float v3, v3, v4

    .line 204
    .line 205
    if-nez v3, :cond_6

    .line 206
    .line 207
    invoke-virtual {p2}, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;->getMatrixValues()[F

    .line 208
    .line 209
    .line 210
    move-result-object v3

    .line 211
    const/4 v8, 0x7

    .line 212
    aget v3, v3, v8

    .line 213
    .line 214
    cmpg-float v3, v3, v4

    .line 215
    .line 216
    if-nez v3, :cond_6

    .line 217
    .line 218
    invoke-virtual {p2}, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;->getMatrixValues()[F

    .line 219
    .line 220
    .line 221
    move-result-object v3

    .line 222
    const/16 v8, 0x8

    .line 223
    .line 224
    aget v3, v3, v8

    .line 225
    .line 226
    const/high16 v8, 0x3f800000    # 1.0f

    .line 227
    .line 228
    cmpg-float v3, v3, v8

    .line 229
    .line 230
    if-nez v3, :cond_6

    .line 231
    .line 232
    invoke-virtual {p2}, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;->getMatrixValues()[F

    .line 233
    .line 234
    .line 235
    move-result-object v3

    .line 236
    aget v3, v3, v0

    .line 237
    .line 238
    cmpg-float v3, v3, v4

    .line 239
    .line 240
    if-eqz v3, :cond_6

    .line 241
    .line 242
    invoke-virtual {p2}, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;->getMatrixValues()[F

    .line 243
    .line 244
    .line 245
    move-result-object v3

    .line 246
    const/4 v8, 0x4

    .line 247
    aget v3, v3, v8

    .line 248
    .line 249
    cmpg-float v3, v3, v4

    .line 250
    .line 251
    if-eqz v3, :cond_6

    .line 252
    .line 253
    iget v3, v1, Lhf1;->a:I

    .line 254
    .line 255
    int-to-float v3, v3

    .line 256
    iget v8, v1, Lhf1;->b:I

    .line 257
    .line 258
    int-to-float v8, v8

    .line 259
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 260
    .line 261
    .line 262
    move-result v9

    .line 263
    iget v10, v1, Lhf1;->c:I

    .line 264
    .line 265
    sub-int/2addr v9, v10

    .line 266
    int-to-float v9, v9

    .line 267
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 268
    .line 269
    .line 270
    move-result p0

    .line 271
    iget v1, v1, Lhf1;->d:I

    .line 272
    .line 273
    sub-int/2addr p0, v1

    .line 274
    int-to-float p0, p0

    .line 275
    cmpg-float v1, v9, v3

    .line 276
    .line 277
    if-lez v1, :cond_6

    .line 278
    .line 279
    cmpg-float v1, p0, v8

    .line 280
    .line 281
    if-lez v1, :cond_6

    .line 282
    .line 283
    invoke-virtual {p2}, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;->getBoundsRect()Landroid/graphics/RectF;

    .line 284
    .line 285
    .line 286
    move-result-object p2

    .line 287
    invoke-virtual {p1}, Landroid/view/View;->getWidth()I

    .line 288
    .line 289
    .line 290
    move-result v1

    .line 291
    int-to-float v1, v1

    .line 292
    invoke-virtual {p1}, Landroid/view/View;->getHeight()I

    .line 293
    .line 294
    .line 295
    move-result p1

    .line 296
    int-to-float p1, p1

    .line 297
    invoke-virtual {p2, v4, v4, v1, p1}, Landroid/graphics/RectF;->set(FFFF)V

    .line 298
    .line 299
    .line 300
    invoke-virtual {v2, p2}, Landroid/graphics/Matrix;->mapRect(Landroid/graphics/RectF;)Z

    .line 301
    .line 302
    .line 303
    invoke-virtual {p2}, Landroid/graphics/RectF;->width()F

    .line 304
    .line 305
    .line 306
    move-result p1

    .line 307
    invoke-virtual {p2}, Landroid/graphics/RectF;->height()F

    .line 308
    .line 309
    .line 310
    move-result v1

    .line 311
    iget v2, p2, Landroid/graphics/RectF;->left:F

    .line 312
    .line 313
    invoke-static {v2}, Ljava/lang/Math;->abs(F)F

    .line 314
    .line 315
    .line 316
    move-result v2

    .line 317
    cmpg-float v2, v2, v7

    .line 318
    .line 319
    if-gtz v2, :cond_6

    .line 320
    .line 321
    iget v2, p2, Landroid/graphics/RectF;->top:F

    .line 322
    .line 323
    invoke-static {v2}, Ljava/lang/Math;->abs(F)F

    .line 324
    .line 325
    .line 326
    move-result v2

    .line 327
    cmpg-float v2, v2, v7

    .line 328
    .line 329
    if-gtz v2, :cond_6

    .line 330
    .line 331
    iget v2, p2, Landroid/graphics/RectF;->right:F

    .line 332
    .line 333
    invoke-static {v2}, Ljava/lang/Math;->abs(F)F

    .line 334
    .line 335
    .line 336
    move-result v2

    .line 337
    cmpg-float v2, v2, v7

    .line 338
    .line 339
    if-gtz v2, :cond_6

    .line 340
    .line 341
    iget v2, p2, Landroid/graphics/RectF;->bottom:F

    .line 342
    .line 343
    invoke-static {v2}, Ljava/lang/Math;->abs(F)F

    .line 344
    .line 345
    .line 346
    move-result v2

    .line 347
    cmpg-float v2, v2, v7

    .line 348
    .line 349
    if-gtz v2, :cond_6

    .line 350
    .line 351
    invoke-static {p1}, Ljava/lang/Math;->abs(F)F

    .line 352
    .line 353
    .line 354
    move-result v2

    .line 355
    cmpg-float v2, v2, v7

    .line 356
    .line 357
    if-gtz v2, :cond_6

    .line 358
    .line 359
    invoke-static {v1}, Ljava/lang/Math;->abs(F)F

    .line 360
    .line 361
    .line 362
    move-result v2

    .line 363
    cmpg-float v2, v2, v7

    .line 364
    .line 365
    if-gtz v2, :cond_6

    .line 366
    .line 367
    cmpg-float v2, p1, v4

    .line 368
    .line 369
    if-lez v2, :cond_6

    .line 370
    .line 371
    cmpg-float v2, v1, v4

    .line 372
    .line 373
    if-lez v2, :cond_6

    .line 374
    .line 375
    iget v2, p2, Landroid/graphics/RectF;->top:F

    .line 376
    .line 377
    sub-float/2addr v8, v2

    .line 378
    invoke-static {v8, v4, v1}, Lhw3;->b(FFF)F

    .line 379
    .line 380
    .line 381
    move-result v2

    .line 382
    aput v2, p3, v0

    .line 383
    .line 384
    iget v0, p2, Landroid/graphics/RectF;->right:F

    .line 385
    .line 386
    sub-float/2addr v0, v9

    .line 387
    invoke-static {v0, v4, p1}, Lhw3;->b(FFF)F

    .line 388
    .line 389
    .line 390
    move-result v0

    .line 391
    aput v0, p3, v6

    .line 392
    .line 393
    iget v0, p2, Landroid/graphics/RectF;->bottom:F

    .line 394
    .line 395
    sub-float/2addr v0, p0

    .line 396
    invoke-static {v0, v4, v1}, Lhw3;->b(FFF)F

    .line 397
    .line 398
    .line 399
    move-result p0

    .line 400
    const/4 v0, 0x2

    .line 401
    aput p0, p3, v0

    .line 402
    .line 403
    iget p0, p2, Landroid/graphics/RectF;->left:F

    .line 404
    .line 405
    sub-float/2addr v3, p0

    .line 406
    invoke-static {v3, v4, p1}, Lhw3;->b(FFF)F

    .line 407
    .line 408
    .line 409
    move-result p0

    .line 410
    aput p0, p3, v5

    .line 411
    .line 412
    return v6

    .line 413
    :cond_6
    return v0
.end method


# virtual methods
.method public final getSafeAreaInsets(Landroid/view/View;)Lhf1;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x4

    .line 5
    new-array v0, v0, [F

    .line 6
    .line 7
    new-instance v1, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;

    .line 8
    .line 9
    invoke-direct {v1}, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;-><init>()V

    .line 10
    .line 11
    .line 12
    invoke-direct {p0, p1, v1, v0}, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Companion;->computeSafeAreaInsets(Landroid/view/View;Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;[F)Z

    .line 13
    .line 14
    .line 15
    move-result p0

    .line 16
    if-nez p0, :cond_0

    .line 17
    .line 18
    const/4 p0, 0x0

    .line 19
    return-object p0

    .line 20
    :cond_0
    const/4 p0, 0x3

    .line 21
    aget p0, v0, p0

    .line 22
    .line 23
    invoke-static {p0}, Lhj3;->b(F)I

    .line 24
    .line 25
    .line 26
    move-result p0

    .line 27
    const/4 p1, 0x0

    .line 28
    aget p1, v0, p1

    .line 29
    .line 30
    invoke-static {p1}, Lhj3;->b(F)I

    .line 31
    .line 32
    .line 33
    move-result p1

    .line 34
    const/4 v1, 0x1

    .line 35
    aget v1, v0, v1

    .line 36
    .line 37
    invoke-static {v1}, Lhj3;->b(F)I

    .line 38
    .line 39
    .line 40
    move-result v1

    .line 41
    const/4 v2, 0x2

    .line 42
    aget v0, v0, v2

    .line 43
    .line 44
    invoke-static {v0}, Lhj3;->b(F)I

    .line 45
    .line 46
    .line 47
    move-result v0

    .line 48
    invoke-static {p0, p1, v1, v0}, Lhf1;->b(IIII)Lhf1;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    return-object p0
.end method

.method public final setEnabled(Landroid/view/View;Z)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget p0, Lcom/facebook/react/R$id;->safe_area_insets_observer:I

    .line 5
    .line 6
    invoke-virtual {p1, p0}, Landroid/view/View;->getTag(I)Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    instance-of v0, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;

    .line 11
    .line 12
    const/4 v1, 0x0

    .line 13
    if-eqz v0, :cond_0

    .line 14
    .line 15
    check-cast p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;

    .line 16
    .line 17
    goto :goto_0

    .line 18
    :cond_0
    move-object p0, v1

    .line 19
    :goto_0
    if-eqz p0, :cond_1

    .line 20
    .line 21
    const/4 v0, 0x1

    .line 22
    goto :goto_1

    .line 23
    :cond_1
    const/4 v0, 0x0

    .line 24
    :goto_1
    if-eq p2, v0, :cond_3

    .line 25
    .line 26
    if-eqz p2, :cond_2

    .line 27
    .line 28
    new-instance p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;

    .line 29
    .line 30
    invoke-direct {p0, p1, v1}, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;-><init>(Landroid/view/View;Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 31
    .line 32
    .line 33
    sget p2, Lcom/facebook/react/R$id;->safe_area_insets_observer:I

    .line 34
    .line 35
    invoke-virtual {p1, p2, p0}, Landroid/view/View;->setTag(ILjava/lang/Object;)V

    .line 36
    .line 37
    .line 38
    invoke-static {p0}, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->access$start(Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;)V

    .line 39
    .line 40
    .line 41
    return-void

    .line 42
    :cond_2
    sget p2, Lcom/facebook/react/R$id;->safe_area_insets_observer:I

    .line 43
    .line 44
    invoke-virtual {p1, p2, v1}, Landroid/view/View;->setTag(ILjava/lang/Object;)V

    .line 45
    .line 46
    .line 47
    if-eqz p0, :cond_3

    .line 48
    .line 49
    invoke-static {p0}, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->access$stop(Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;)V

    .line 50
    .line 51
    .line 52
    :cond_3
    return-void
.end method
