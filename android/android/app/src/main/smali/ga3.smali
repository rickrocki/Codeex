.class public final Lga3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/view/View$OnApplyWindowInsetsListener;


# instance fields
.field public final a:Lea3;

.field public b:Lhb3;


# direct methods
.method public constructor <init>(Landroid/view/View;Lea3;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p2, p0, Lga3;->a:Lea3;

    .line 5
    .line 6
    sget-object p2, Lu63;->a:Ljava/util/WeakHashMap;

    .line 7
    .line 8
    invoke-static {p1}, Lo63;->a(Landroid/view/View;)Lhb3;

    .line 9
    .line 10
    .line 11
    move-result-object p1

    .line 12
    if-eqz p1, :cond_6

    .line 13
    .line 14
    sget p2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 15
    .line 16
    const/16 v0, 0x24

    .line 17
    .line 18
    if-lt p2, v0, :cond_0

    .line 19
    .line 20
    new-instance p2, Lta3;

    .line 21
    .line 22
    invoke-direct {p2, p1}, Lta3;-><init>(Lhb3;)V

    .line 23
    .line 24
    .line 25
    goto :goto_0

    .line 26
    :cond_0
    const/16 v0, 0x23

    .line 27
    .line 28
    if-lt p2, v0, :cond_1

    .line 29
    .line 30
    new-instance p2, Lsa3;

    .line 31
    .line 32
    invoke-direct {p2, p1}, Lsa3;-><init>(Lhb3;)V

    .line 33
    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_1
    const/16 v0, 0x22

    .line 37
    .line 38
    if-lt p2, v0, :cond_2

    .line 39
    .line 40
    new-instance p2, Lra3;

    .line 41
    .line 42
    invoke-direct {p2, p1}, Lra3;-><init>(Lhb3;)V

    .line 43
    .line 44
    .line 45
    goto :goto_0

    .line 46
    :cond_2
    const/16 v0, 0x1f

    .line 47
    .line 48
    if-lt p2, v0, :cond_3

    .line 49
    .line 50
    new-instance p2, Lqa3;

    .line 51
    .line 52
    invoke-direct {p2, p1}, Lqa3;-><init>(Lhb3;)V

    .line 53
    .line 54
    .line 55
    goto :goto_0

    .line 56
    :cond_3
    const/16 v0, 0x1e

    .line 57
    .line 58
    if-lt p2, v0, :cond_4

    .line 59
    .line 60
    new-instance p2, Lpa3;

    .line 61
    .line 62
    invoke-direct {p2, p1}, Lpa3;-><init>(Lhb3;)V

    .line 63
    .line 64
    .line 65
    goto :goto_0

    .line 66
    :cond_4
    const/16 v0, 0x1d

    .line 67
    .line 68
    if-lt p2, v0, :cond_5

    .line 69
    .line 70
    new-instance p2, Loa3;

    .line 71
    .line 72
    invoke-direct {p2, p1}, Loa3;-><init>(Lhb3;)V

    .line 73
    .line 74
    .line 75
    goto :goto_0

    .line 76
    :cond_5
    new-instance p2, Lma3;

    .line 77
    .line 78
    invoke-direct {p2, p1}, Lma3;-><init>(Lhb3;)V

    .line 79
    .line 80
    .line 81
    :goto_0
    invoke-virtual {p2}, Lua3;->b()Lhb3;

    .line 82
    .line 83
    .line 84
    move-result-object p1

    .line 85
    goto :goto_1

    .line 86
    :cond_6
    const/4 p1, 0x0

    .line 87
    :goto_1
    iput-object p1, p0, Lga3;->b:Lhb3;

    .line 88
    .line 89
    return-void
.end method


# virtual methods
.method public final onApplyWindowInsets(Landroid/view/View;Landroid/view/WindowInsets;)Landroid/view/WindowInsets;
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v2, p1

    .line 4
    .line 5
    invoke-virtual {v2}, Landroid/view/View;->isLaidOut()Z

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    const v7, 0x7f0900fd

    .line 10
    .line 11
    .line 12
    if-nez v1, :cond_1

    .line 13
    .line 14
    invoke-static/range {p1 .. p2}, Lhb3;->c(Landroid/view/View;Landroid/view/WindowInsets;)Lhb3;

    .line 15
    .line 16
    .line 17
    move-result-object v1

    .line 18
    iput-object v1, v0, Lga3;->b:Lhb3;

    .line 19
    .line 20
    invoke-virtual {v2, v7}, Landroid/view/View;->getTag(I)Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    if-eqz v0, :cond_0

    .line 25
    .line 26
    return-object p2

    .line 27
    :cond_0
    invoke-virtual/range {p1 .. p2}, Landroid/view/View;->onApplyWindowInsets(Landroid/view/WindowInsets;)Landroid/view/WindowInsets;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    return-object v0

    .line 32
    :cond_1
    invoke-static/range {p1 .. p2}, Lhb3;->c(Landroid/view/View;Landroid/view/WindowInsets;)Lhb3;

    .line 33
    .line 34
    .line 35
    move-result-object v3

    .line 36
    iget-object v1, v3, Lhb3;->a:Ldb3;

    .line 37
    .line 38
    iget-object v4, v0, Lga3;->b:Lhb3;

    .line 39
    .line 40
    if-nez v4, :cond_2

    .line 41
    .line 42
    sget-object v4, Lu63;->a:Ljava/util/WeakHashMap;

    .line 43
    .line 44
    invoke-static {v2}, Lo63;->a(Landroid/view/View;)Lhb3;

    .line 45
    .line 46
    .line 47
    move-result-object v4

    .line 48
    iput-object v4, v0, Lga3;->b:Lhb3;

    .line 49
    .line 50
    :cond_2
    if-nez v4, :cond_3

    .line 51
    .line 52
    iput-object v3, v0, Lga3;->b:Lhb3;

    .line 53
    .line 54
    invoke-virtual {v2, v7}, Landroid/view/View;->getTag(I)Ljava/lang/Object;

    .line 55
    .line 56
    .line 57
    move-result-object v0

    .line 58
    if-nez v0, :cond_10

    .line 59
    .line 60
    invoke-virtual/range {p1 .. p2}, Landroid/view/View;->onApplyWindowInsets(Landroid/view/WindowInsets;)Landroid/view/WindowInsets;

    .line 61
    .line 62
    .line 63
    move-result-object v0

    .line 64
    return-object v0

    .line 65
    :cond_3
    invoke-static {v2}, Lha3;->i(Landroid/view/View;)Lea3;

    .line 66
    .line 67
    .line 68
    move-result-object v4

    .line 69
    if-eqz v4, :cond_4

    .line 70
    .line 71
    iget-object v4, v4, Lea3;->mDispachedInsets:Lhb3;

    .line 72
    .line 73
    invoke-static {v4, v3}, Ljava/util/Objects;->equals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 74
    .line 75
    .line 76
    move-result v4

    .line 77
    if-eqz v4, :cond_4

    .line 78
    .line 79
    invoke-virtual {v2, v7}, Landroid/view/View;->getTag(I)Ljava/lang/Object;

    .line 80
    .line 81
    .line 82
    move-result-object v0

    .line 83
    if-nez v0, :cond_10

    .line 84
    .line 85
    invoke-virtual/range {p1 .. p2}, Landroid/view/View;->onApplyWindowInsets(Landroid/view/WindowInsets;)Landroid/view/WindowInsets;

    .line 86
    .line 87
    .line 88
    move-result-object v0

    .line 89
    return-object v0

    .line 90
    :cond_4
    const/4 v4, 0x1

    .line 91
    new-array v5, v4, [I

    .line 92
    .line 93
    new-array v6, v4, [I

    .line 94
    .line 95
    iget-object v8, v0, Lga3;->b:Lhb3;

    .line 96
    .line 97
    move v9, v4

    .line 98
    :goto_0
    const/16 v10, 0x200

    .line 99
    .line 100
    if-gt v9, v10, :cond_9

    .line 101
    .line 102
    invoke-virtual {v1, v9}, Ldb3;->h(I)Lhf1;

    .line 103
    .line 104
    .line 105
    move-result-object v10

    .line 106
    iget-object v12, v8, Lhb3;->a:Ldb3;

    .line 107
    .line 108
    invoke-virtual {v12, v9}, Ldb3;->h(I)Lhf1;

    .line 109
    .line 110
    .line 111
    move-result-object v12

    .line 112
    iget v13, v10, Lhf1;->a:I

    .line 113
    .line 114
    iget v14, v10, Lhf1;->d:I

    .line 115
    .line 116
    iget v15, v10, Lhf1;->c:I

    .line 117
    .line 118
    iget v10, v10, Lhf1;->b:I

    .line 119
    .line 120
    iget v4, v12, Lhf1;->a:I

    .line 121
    .line 122
    const/16 v16, 0x0

    .line 123
    .line 124
    iget v11, v12, Lhf1;->d:I

    .line 125
    .line 126
    iget v7, v12, Lhf1;->c:I

    .line 127
    .line 128
    iget v12, v12, Lhf1;->b:I

    .line 129
    .line 130
    if-gt v13, v4, :cond_5

    .line 131
    .line 132
    if-gt v10, v12, :cond_5

    .line 133
    .line 134
    if-gt v15, v7, :cond_5

    .line 135
    .line 136
    if-gt v14, v11, :cond_5

    .line 137
    .line 138
    move-object/from16 v17, v5

    .line 139
    .line 140
    move/from16 v5, v16

    .line 141
    .line 142
    goto :goto_1

    .line 143
    :cond_5
    move-object/from16 v17, v5

    .line 144
    .line 145
    const/4 v5, 0x1

    .line 146
    :goto_1
    if-lt v13, v4, :cond_6

    .line 147
    .line 148
    if-lt v10, v12, :cond_6

    .line 149
    .line 150
    if-lt v15, v7, :cond_6

    .line 151
    .line 152
    if-lt v14, v11, :cond_6

    .line 153
    .line 154
    move/from16 v4, v16

    .line 155
    .line 156
    goto :goto_2

    .line 157
    :cond_6
    const/4 v4, 0x1

    .line 158
    :goto_2
    if-eq v5, v4, :cond_8

    .line 159
    .line 160
    if-eqz v5, :cond_7

    .line 161
    .line 162
    aget v4, v17, v16

    .line 163
    .line 164
    or-int/2addr v4, v9

    .line 165
    aput v4, v17, v16

    .line 166
    .line 167
    goto :goto_3

    .line 168
    :cond_7
    aget v4, v6, v16

    .line 169
    .line 170
    or-int/2addr v4, v9

    .line 171
    aput v4, v6, v16

    .line 172
    .line 173
    :cond_8
    :goto_3
    shl-int/lit8 v9, v9, 0x1

    .line 174
    .line 175
    move-object/from16 v5, v17

    .line 176
    .line 177
    goto :goto_0

    .line 178
    :cond_9
    move-object/from16 v17, v5

    .line 179
    .line 180
    const/16 v16, 0x0

    .line 181
    .line 182
    aget v4, v17, v16

    .line 183
    .line 184
    aget v5, v6, v16

    .line 185
    .line 186
    or-int v6, v4, v5

    .line 187
    .line 188
    if-nez v6, :cond_a

    .line 189
    .line 190
    iput-object v3, v0, Lga3;->b:Lhb3;

    .line 191
    .line 192
    const v0, 0x7f0900fd

    .line 193
    .line 194
    .line 195
    invoke-virtual {v2, v0}, Landroid/view/View;->getTag(I)Ljava/lang/Object;

    .line 196
    .line 197
    .line 198
    move-result-object v0

    .line 199
    if-nez v0, :cond_10

    .line 200
    .line 201
    invoke-virtual/range {p1 .. p2}, Landroid/view/View;->onApplyWindowInsets(Landroid/view/WindowInsets;)Landroid/view/WindowInsets;

    .line 202
    .line 203
    .line 204
    move-result-object v0

    .line 205
    return-object v0

    .line 206
    :cond_a
    iget-object v7, v0, Lga3;->b:Lhb3;

    .line 207
    .line 208
    and-int/lit8 v8, v4, 0x8

    .line 209
    .line 210
    if-eqz v8, :cond_b

    .line 211
    .line 212
    sget-object v4, Lha3;->e:Landroid/view/animation/PathInterpolator;

    .line 213
    .line 214
    goto :goto_4

    .line 215
    :cond_b
    and-int/lit8 v8, v5, 0x8

    .line 216
    .line 217
    if-eqz v8, :cond_c

    .line 218
    .line 219
    sget-object v4, Lha3;->f:Loq0;

    .line 220
    .line 221
    goto :goto_4

    .line 222
    :cond_c
    and-int/lit16 v4, v4, 0x207

    .line 223
    .line 224
    if-eqz v4, :cond_d

    .line 225
    .line 226
    sget-object v4, Lha3;->g:Landroid/view/animation/DecelerateInterpolator;

    .line 227
    .line 228
    goto :goto_4

    .line 229
    :cond_d
    and-int/lit16 v5, v5, 0x207

    .line 230
    .line 231
    if-eqz v5, :cond_e

    .line 232
    .line 233
    sget-object v4, Lha3;->h:Landroid/view/animation/AccelerateInterpolator;

    .line 234
    .line 235
    goto :goto_4

    .line 236
    :cond_e
    const/4 v4, 0x0

    .line 237
    :goto_4
    new-instance v5, Lla3;

    .line 238
    .line 239
    and-int/lit8 v8, v6, 0x8

    .line 240
    .line 241
    if-eqz v8, :cond_f

    .line 242
    .line 243
    const-wide/16 v8, 0xa0

    .line 244
    .line 245
    goto :goto_5

    .line 246
    :cond_f
    const-wide/16 v8, 0xfa

    .line 247
    .line 248
    :goto_5
    invoke-direct {v5, v6, v4, v8, v9}, Lla3;-><init>(ILandroid/view/animation/Interpolator;J)V

    .line 249
    .line 250
    .line 251
    iget-object v4, v5, Lla3;->a:Lka3;

    .line 252
    .line 253
    const/4 v8, 0x0

    .line 254
    invoke-virtual {v4, v8}, Lka3;->d(F)V

    .line 255
    .line 256
    .line 257
    const/4 v8, 0x2

    .line 258
    new-array v4, v8, [F

    .line 259
    .line 260
    fill-array-data v4, :array_0

    .line 261
    .line 262
    .line 263
    invoke-static {v4}, Landroid/animation/ValueAnimator;->ofFloat([F)Landroid/animation/ValueAnimator;

    .line 264
    .line 265
    .line 266
    move-result-object v4

    .line 267
    iget-object v9, v5, Lla3;->a:Lka3;

    .line 268
    .line 269
    invoke-virtual {v9}, Lka3;->a()J

    .line 270
    .line 271
    .line 272
    move-result-wide v9

    .line 273
    invoke-virtual {v4, v9, v10}, Landroid/animation/ValueAnimator;->setDuration(J)Landroid/animation/ValueAnimator;

    .line 274
    .line 275
    .line 276
    move-result-object v9

    .line 277
    invoke-virtual {v1, v6}, Ldb3;->h(I)Lhf1;

    .line 278
    .line 279
    .line 280
    move-result-object v1

    .line 281
    iget-object v4, v7, Lhb3;->a:Ldb3;

    .line 282
    .line 283
    invoke-virtual {v4, v6}, Ldb3;->h(I)Lhf1;

    .line 284
    .line 285
    .line 286
    move-result-object v4

    .line 287
    iget v10, v1, Lhf1;->a:I

    .line 288
    .line 289
    iget v11, v4, Lhf1;->a:I

    .line 290
    .line 291
    invoke-static {v10, v11}, Ljava/lang/Math;->min(II)I

    .line 292
    .line 293
    .line 294
    move-result v10

    .line 295
    iget v11, v1, Lhf1;->b:I

    .line 296
    .line 297
    iget v12, v4, Lhf1;->b:I

    .line 298
    .line 299
    invoke-static {v11, v12}, Ljava/lang/Math;->min(II)I

    .line 300
    .line 301
    .line 302
    move-result v13

    .line 303
    iget v14, v1, Lhf1;->c:I

    .line 304
    .line 305
    iget v15, v4, Lhf1;->c:I

    .line 306
    .line 307
    invoke-static {v14, v15}, Ljava/lang/Math;->min(II)I

    .line 308
    .line 309
    .line 310
    move-result v8

    .line 311
    move/from16 v17, v6

    .line 312
    .line 313
    iget v6, v1, Lhf1;->d:I

    .line 314
    .line 315
    move-object/from16 v18, v7

    .line 316
    .line 317
    iget v7, v4, Lhf1;->d:I

    .line 318
    .line 319
    invoke-static {v6, v7}, Ljava/lang/Math;->min(II)I

    .line 320
    .line 321
    .line 322
    move-result v0

    .line 323
    invoke-static {v10, v13, v8, v0}, Lhf1;->b(IIII)Lhf1;

    .line 324
    .line 325
    .line 326
    move-result-object v0

    .line 327
    iget v1, v1, Lhf1;->a:I

    .line 328
    .line 329
    iget v4, v4, Lhf1;->a:I

    .line 330
    .line 331
    invoke-static {v1, v4}, Ljava/lang/Math;->max(II)I

    .line 332
    .line 333
    .line 334
    move-result v1

    .line 335
    invoke-static {v11, v12}, Ljava/lang/Math;->max(II)I

    .line 336
    .line 337
    .line 338
    move-result v4

    .line 339
    invoke-static {v14, v15}, Ljava/lang/Math;->max(II)I

    .line 340
    .line 341
    .line 342
    move-result v8

    .line 343
    invoke-static {v6, v7}, Ljava/lang/Math;->max(II)I

    .line 344
    .line 345
    .line 346
    move-result v6

    .line 347
    invoke-static {v1, v4, v8, v6}, Lhf1;->b(IIII)Lhf1;

    .line 348
    .line 349
    .line 350
    move-result-object v1

    .line 351
    new-instance v7, Lda3;

    .line 352
    .line 353
    invoke-direct {v7, v0, v1}, Lda3;-><init>(Lhf1;Lhf1;)V

    .line 354
    .line 355
    .line 356
    move/from16 v0, v16

    .line 357
    .line 358
    invoke-static {v2, v5, v3, v0}, Lha3;->f(Landroid/view/View;Lla3;Lhb3;Z)V

    .line 359
    .line 360
    .line 361
    new-instance v1, Lfa3;

    .line 362
    .line 363
    move-object v6, v2

    .line 364
    move-object v2, v5

    .line 365
    move/from16 v5, v17

    .line 366
    .line 367
    move-object/from16 v4, v18

    .line 368
    .line 369
    invoke-direct/range {v1 .. v6}, Lfa3;-><init>(Lla3;Lhb3;Lhb3;ILandroid/view/View;)V

    .line 370
    .line 371
    .line 372
    move-object v0, v3

    .line 373
    move-object v3, v2

    .line 374
    move-object v2, v6

    .line 375
    invoke-virtual {v9, v1}, Landroid/animation/ValueAnimator;->addUpdateListener(Landroid/animation/ValueAnimator$AnimatorUpdateListener;)V

    .line 376
    .line 377
    .line 378
    new-instance v1, Lzy2;

    .line 379
    .line 380
    const/4 v4, 0x2

    .line 381
    invoke-direct {v1, v3, v2, v4}, Lzy2;-><init>(Ljava/lang/Object;Landroid/view/View;B)V

    .line 382
    .line 383
    .line 384
    invoke-virtual {v9, v1}, Landroid/animation/Animator;->addListener(Landroid/animation/Animator$AnimatorListener;)V

    .line 385
    .line 386
    .line 387
    new-instance v1, Llz;

    .line 388
    .line 389
    const/4 v6, 0x1

    .line 390
    move-object v4, v7

    .line 391
    move-object v5, v9

    .line 392
    invoke-direct/range {v1 .. v6}, Llz;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 393
    .line 394
    .line 395
    invoke-static {v2, v1}, Loz1;->a(Landroid/view/View;Ljava/lang/Runnable;)V

    .line 396
    .line 397
    .line 398
    move-object/from16 v1, p0

    .line 399
    .line 400
    iput-object v0, v1, Lga3;->b:Lhb3;

    .line 401
    .line 402
    const v0, 0x7f0900fd

    .line 403
    .line 404
    .line 405
    invoke-virtual {v2, v0}, Landroid/view/View;->getTag(I)Ljava/lang/Object;

    .line 406
    .line 407
    .line 408
    move-result-object v0

    .line 409
    if-eqz v0, :cond_11

    .line 410
    .line 411
    :cond_10
    return-object p2

    .line 412
    :cond_11
    invoke-virtual/range {p1 .. p2}, Landroid/view/View;->onApplyWindowInsets(Landroid/view/WindowInsets;)Landroid/view/WindowInsets;

    .line 413
    .line 414
    .line 415
    move-result-object v0

    .line 416
    return-object v0

    .line 417
    :array_0
    .array-data 4
        0x0
        0x3f800000    # 1.0f
    .end array-data
.end method
