.class public abstract Lb30;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:Ljava/lang/ThreadLocal;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Ljava/lang/ThreadLocal;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/ThreadLocal;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lb30;->a:Ljava/lang/ThreadLocal;

    .line 7
    .line 8
    return-void
.end method

.method public static a(Landroid/content/res/Resources;Landroid/content/res/XmlResourceParser;Landroid/content/res/Resources$Theme;)Landroid/content/res/ColorStateList;
    .locals 36

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p2

    .line 4
    .line 5
    invoke-static/range {p1 .. p1}, Landroid/util/Xml;->asAttributeSet(Lorg/xmlpull/v1/XmlPullParser;)Landroid/util/AttributeSet;

    .line 6
    .line 7
    .line 8
    move-result-object v2

    .line 9
    :cond_0
    invoke-interface/range {p1 .. p1}, Lorg/xmlpull/v1/XmlPullParser;->next()I

    .line 10
    .line 11
    .line 12
    move-result v3

    .line 13
    const/4 v4, 0x1

    .line 14
    const/4 v5, 0x2

    .line 15
    if-eq v3, v5, :cond_1

    .line 16
    .line 17
    if-ne v3, v4, :cond_0

    .line 18
    .line 19
    new-instance v0, Lorg/xmlpull/v1/XmlPullParserException;

    .line 20
    .line 21
    const-string v1, "No start tag found"

    .line 22
    .line 23
    invoke-direct {v0, v1}, Lorg/xmlpull/v1/XmlPullParserException;-><init>(Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    throw v0

    .line 27
    :cond_1
    invoke-interface/range {p1 .. p1}, Lorg/xmlpull/v1/XmlPullParser;->getName()Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object v3

    .line 31
    const-string v6, "selector"

    .line 32
    .line 33
    invoke-virtual {v3, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 34
    .line 35
    .line 36
    move-result v6

    .line 37
    if-eqz v6, :cond_25

    .line 38
    .line 39
    invoke-interface/range {p1 .. p1}, Lorg/xmlpull/v1/XmlPullParser;->getDepth()I

    .line 40
    .line 41
    .line 42
    move-result v3

    .line 43
    add-int/2addr v3, v4

    .line 44
    const/16 v6, 0x14

    .line 45
    .line 46
    new-array v7, v6, [[I

    .line 47
    .line 48
    new-array v6, v6, [I

    .line 49
    .line 50
    const/4 v8, 0x0

    .line 51
    move v9, v8

    .line 52
    :goto_0
    invoke-interface/range {p1 .. p1}, Lorg/xmlpull/v1/XmlPullParser;->next()I

    .line 53
    .line 54
    .line 55
    move-result v10

    .line 56
    if-eq v10, v4, :cond_24

    .line 57
    .line 58
    invoke-interface/range {p1 .. p1}, Lorg/xmlpull/v1/XmlPullParser;->getDepth()I

    .line 59
    .line 60
    .line 61
    move-result v11

    .line 62
    const/4 v12, 0x3

    .line 63
    if-ge v11, v3, :cond_2

    .line 64
    .line 65
    if-eq v10, v12, :cond_24

    .line 66
    .line 67
    :cond_2
    if-ne v10, v5, :cond_23

    .line 68
    .line 69
    if-gt v11, v3, :cond_23

    .line 70
    .line 71
    invoke-interface/range {p1 .. p1}, Lorg/xmlpull/v1/XmlPullParser;->getName()Ljava/lang/String;

    .line 72
    .line 73
    .line 74
    move-result-object v10

    .line 75
    const-string v11, "item"

    .line 76
    .line 77
    invoke-virtual {v10, v11}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 78
    .line 79
    .line 80
    move-result v10

    .line 81
    if-eqz v10, :cond_23

    .line 82
    .line 83
    sget-object v10, Lh82;->a:[I

    .line 84
    .line 85
    if-nez v1, :cond_3

    .line 86
    .line 87
    invoke-virtual {v0, v2, v10}, Landroid/content/res/Resources;->obtainAttributes(Landroid/util/AttributeSet;[I)Landroid/content/res/TypedArray;

    .line 88
    .line 89
    .line 90
    move-result-object v10

    .line 91
    goto :goto_1

    .line 92
    :cond_3
    invoke-virtual {v1, v2, v10, v8, v8}, Landroid/content/res/Resources$Theme;->obtainStyledAttributes(Landroid/util/AttributeSet;[III)Landroid/content/res/TypedArray;

    .line 93
    .line 94
    .line 95
    move-result-object v10

    .line 96
    :goto_1
    const/4 v11, -0x1

    .line 97
    invoke-virtual {v10, v8, v11}, Landroid/content/res/TypedArray;->getResourceId(II)I

    .line 98
    .line 99
    .line 100
    move-result v13

    .line 101
    const v14, -0xff01

    .line 102
    .line 103
    .line 104
    const/16 v15, 0x1f

    .line 105
    .line 106
    if-eq v13, v11, :cond_6

    .line 107
    .line 108
    sget-object v11, Lb30;->a:Ljava/lang/ThreadLocal;

    .line 109
    .line 110
    invoke-virtual {v11}, Ljava/lang/ThreadLocal;->get()Ljava/lang/Object;

    .line 111
    .line 112
    .line 113
    move-result-object v16

    .line 114
    check-cast v16, Landroid/util/TypedValue;

    .line 115
    .line 116
    if-nez v16, :cond_4

    .line 117
    .line 118
    new-instance v5, Landroid/util/TypedValue;

    .line 119
    .line 120
    invoke-direct {v5}, Landroid/util/TypedValue;-><init>()V

    .line 121
    .line 122
    .line 123
    invoke-virtual {v11, v5}, Ljava/lang/ThreadLocal;->set(Ljava/lang/Object;)V

    .line 124
    .line 125
    .line 126
    goto :goto_2

    .line 127
    :cond_4
    move-object/from16 v5, v16

    .line 128
    .line 129
    :goto_2
    invoke-virtual {v0, v13, v5, v4}, Landroid/content/res/Resources;->getValue(ILandroid/util/TypedValue;Z)V

    .line 130
    .line 131
    .line 132
    iget v5, v5, Landroid/util/TypedValue;->type:I

    .line 133
    .line 134
    const/16 v11, 0x1c

    .line 135
    .line 136
    if-lt v5, v11, :cond_5

    .line 137
    .line 138
    if-le v5, v15, :cond_6

    .line 139
    .line 140
    :cond_5
    :try_start_0
    invoke-virtual {v0, v13}, Landroid/content/res/Resources;->getXml(I)Landroid/content/res/XmlResourceParser;

    .line 141
    .line 142
    .line 143
    move-result-object v5

    .line 144
    invoke-static {v0, v5, v1}, Lb30;->a(Landroid/content/res/Resources;Landroid/content/res/XmlResourceParser;Landroid/content/res/Resources$Theme;)Landroid/content/res/ColorStateList;

    .line 145
    .line 146
    .line 147
    move-result-object v5

    .line 148
    invoke-virtual {v5}, Landroid/content/res/ColorStateList;->getDefaultColor()I

    .line 149
    .line 150
    .line 151
    move-result v5
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 152
    goto :goto_3

    .line 153
    :catch_0
    invoke-virtual {v10, v8, v14}, Landroid/content/res/TypedArray;->getColor(II)I

    .line 154
    .line 155
    .line 156
    move-result v5

    .line 157
    goto :goto_3

    .line 158
    :cond_6
    invoke-virtual {v10, v8, v14}, Landroid/content/res/TypedArray;->getColor(II)I

    .line 159
    .line 160
    .line 161
    move-result v5

    .line 162
    :goto_3
    invoke-virtual {v10, v4}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 163
    .line 164
    .line 165
    move-result v11

    .line 166
    const/high16 v13, 0x3f800000    # 1.0f

    .line 167
    .line 168
    if-eqz v11, :cond_7

    .line 169
    .line 170
    invoke-virtual {v10, v4, v13}, Landroid/content/res/TypedArray;->getFloat(IF)F

    .line 171
    .line 172
    .line 173
    move-result v11

    .line 174
    goto :goto_4

    .line 175
    :cond_7
    invoke-virtual {v10, v12}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 176
    .line 177
    .line 178
    move-result v11

    .line 179
    if-eqz v11, :cond_8

    .line 180
    .line 181
    invoke-virtual {v10, v12, v13}, Landroid/content/res/TypedArray;->getFloat(IF)F

    .line 182
    .line 183
    .line 184
    move-result v11

    .line 185
    goto :goto_4

    .line 186
    :cond_8
    move v11, v13

    .line 187
    :goto_4
    sget v12, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 188
    .line 189
    const/4 v14, 0x4

    .line 190
    move/from16 v16, v4

    .line 191
    .line 192
    const/high16 v4, -0x40800000    # -1.0f

    .line 193
    .line 194
    if-lt v12, v15, :cond_9

    .line 195
    .line 196
    const/4 v12, 0x2

    .line 197
    invoke-virtual {v10, v12}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 198
    .line 199
    .line 200
    move-result v15

    .line 201
    if-eqz v15, :cond_9

    .line 202
    .line 203
    invoke-virtual {v10, v12, v4}, Landroid/content/res/TypedArray;->getFloat(IF)F

    .line 204
    .line 205
    .line 206
    move-result v4

    .line 207
    goto :goto_5

    .line 208
    :cond_9
    invoke-virtual {v10, v14, v4}, Landroid/content/res/TypedArray;->getFloat(IF)F

    .line 209
    .line 210
    .line 211
    move-result v4

    .line 212
    :goto_5
    invoke-virtual {v10}, Landroid/content/res/TypedArray;->recycle()V

    .line 213
    .line 214
    .line 215
    invoke-interface {v2}, Landroid/util/AttributeSet;->getAttributeCount()I

    .line 216
    .line 217
    .line 218
    move-result v10

    .line 219
    new-array v12, v10, [I

    .line 220
    .line 221
    move v15, v8

    .line 222
    move/from16 v18, v13

    .line 223
    .line 224
    move v13, v15

    .line 225
    :goto_6
    if-ge v15, v10, :cond_c

    .line 226
    .line 227
    invoke-interface {v2, v15}, Landroid/util/AttributeSet;->getAttributeNameResource(I)I

    .line 228
    .line 229
    .line 230
    move-result v14

    .line 231
    const v8, 0x10101a5

    .line 232
    .line 233
    .line 234
    if-eq v14, v8, :cond_b

    .line 235
    .line 236
    const v8, 0x101031f

    .line 237
    .line 238
    .line 239
    if-eq v14, v8, :cond_b

    .line 240
    .line 241
    const v8, 0x7f04002e

    .line 242
    .line 243
    .line 244
    if-eq v14, v8, :cond_b

    .line 245
    .line 246
    const v8, 0x7f0400c0

    .line 247
    .line 248
    .line 249
    if-eq v14, v8, :cond_b

    .line 250
    .line 251
    add-int/lit8 v8, v13, 0x1

    .line 252
    .line 253
    const/4 v0, 0x0

    .line 254
    invoke-interface {v2, v15, v0}, Landroid/util/AttributeSet;->getAttributeBooleanValue(IZ)Z

    .line 255
    .line 256
    .line 257
    move-result v20

    .line 258
    if-nez v20, :cond_a

    .line 259
    .line 260
    neg-int v14, v14

    .line 261
    :cond_a
    aput v14, v12, v13

    .line 262
    .line 263
    move v13, v8

    .line 264
    :cond_b
    add-int/lit8 v15, v15, 0x1

    .line 265
    .line 266
    goto :goto_6

    .line 267
    :cond_c
    invoke-static {v12, v13}, Landroid/util/StateSet;->trimStateSet([II)[I

    .line 268
    .line 269
    .line 270
    move-result-object v0

    .line 271
    const/4 v8, 0x0

    .line 272
    cmpl-float v10, v4, v8

    .line 273
    .line 274
    const/high16 v12, 0x42c80000    # 100.0f

    .line 275
    .line 276
    if-ltz v10, :cond_d

    .line 277
    .line 278
    cmpg-float v10, v4, v12

    .line 279
    .line 280
    if-gtz v10, :cond_d

    .line 281
    .line 282
    move/from16 v10, v16

    .line 283
    .line 284
    goto :goto_7

    .line 285
    :cond_d
    const/4 v10, 0x0

    .line 286
    :goto_7
    cmpl-float v13, v11, v18

    .line 287
    .line 288
    if-nez v13, :cond_e

    .line 289
    .line 290
    if-nez v10, :cond_e

    .line 291
    .line 292
    move-object/from16 v31, v0

    .line 293
    .line 294
    move-object/from16 v33, v2

    .line 295
    .line 296
    move/from16 v35, v3

    .line 297
    .line 298
    const/16 v17, 0x2

    .line 299
    .line 300
    goto/16 :goto_14

    .line 301
    .line 302
    :cond_e
    invoke-static {v5}, Landroid/graphics/Color;->alpha(I)I

    .line 303
    .line 304
    .line 305
    move-result v13

    .line 306
    int-to-float v13, v13

    .line 307
    mul-float/2addr v13, v11

    .line 308
    const/high16 v11, 0x3f000000    # 0.5f

    .line 309
    .line 310
    add-float/2addr v13, v11

    .line 311
    float-to-int v11, v13

    .line 312
    if-gez v11, :cond_f

    .line 313
    .line 314
    const/4 v13, 0x0

    .line 315
    goto :goto_8

    .line 316
    :cond_f
    const/16 v13, 0xff

    .line 317
    .line 318
    if-gt v11, v13, :cond_10

    .line 319
    .line 320
    move v13, v11

    .line 321
    :cond_10
    :goto_8
    if-eqz v10, :cond_1e

    .line 322
    .line 323
    invoke-static {v5}, Lhn;->a(I)Lhn;

    .line 324
    .line 325
    .line 326
    move-result-object v5

    .line 327
    iget v10, v5, Lhn;->a:F

    .line 328
    .line 329
    iget v5, v5, Lhn;->b:F

    .line 330
    .line 331
    sget-object v11, Lb83;->k:Lb83;

    .line 332
    .line 333
    float-to-double v14, v5

    .line 334
    const-wide/high16 v20, 0x3ff0000000000000L    # 1.0

    .line 335
    .line 336
    cmpg-double v14, v14, v20

    .line 337
    .line 338
    if-ltz v14, :cond_1d

    .line 339
    .line 340
    invoke-static {v4}, Ljava/lang/Math;->round(F)I

    .line 341
    .line 342
    .line 343
    move-result v14

    .line 344
    int-to-double v14, v14

    .line 345
    const-wide/16 v20, 0x0

    .line 346
    .line 347
    cmpg-double v14, v14, v20

    .line 348
    .line 349
    if-lez v14, :cond_1d

    .line 350
    .line 351
    invoke-static {v4}, Ljava/lang/Math;->round(F)I

    .line 352
    .line 353
    .line 354
    move-result v14

    .line 355
    int-to-double v14, v14

    .line 356
    const-wide/high16 v20, 0x4059000000000000L    # 100.0

    .line 357
    .line 358
    cmpl-double v14, v14, v20

    .line 359
    .line 360
    if-gez v14, :cond_1d

    .line 361
    .line 362
    cmpg-float v14, v10, v8

    .line 363
    .line 364
    if-gez v14, :cond_11

    .line 365
    .line 366
    move v10, v8

    .line 367
    goto :goto_9

    .line 368
    :cond_11
    const/high16 v14, 0x43b40000    # 360.0f

    .line 369
    .line 370
    invoke-static {v14, v10}, Ljava/lang/Math;->min(FF)F

    .line 371
    .line 372
    .line 373
    move-result v10

    .line 374
    :goto_9
    move v15, v5

    .line 375
    move/from16 v21, v8

    .line 376
    .line 377
    move/from16 v22, v21

    .line 378
    .line 379
    move/from16 v20, v16

    .line 380
    .line 381
    const/4 v8, 0x0

    .line 382
    :goto_a
    sub-float v23, v21, v5

    .line 383
    .line 384
    invoke-static/range {v23 .. v23}, Ljava/lang/Math;->abs(F)F

    .line 385
    .line 386
    .line 387
    move-result v23

    .line 388
    const v24, 0x3ecccccd    # 0.4f

    .line 389
    .line 390
    .line 391
    cmpl-float v23, v23, v24

    .line 392
    .line 393
    if-ltz v23, :cond_1b

    .line 394
    .line 395
    const/high16 v23, 0x447a0000    # 1000.0f

    .line 396
    .line 397
    move/from16 v26, v12

    .line 398
    .line 399
    move/from16 v25, v22

    .line 400
    .line 401
    move/from16 v24, v23

    .line 402
    .line 403
    const/16 v27, 0x0

    .line 404
    .line 405
    :goto_b
    sub-float v28, v25, v26

    .line 406
    .line 407
    invoke-static/range {v28 .. v28}, Ljava/lang/Math;->abs(F)F

    .line 408
    .line 409
    .line 410
    move-result v28

    .line 411
    const v29, 0x3c23d70a    # 0.01f

    .line 412
    .line 413
    .line 414
    cmpl-float v28, v28, v29

    .line 415
    .line 416
    const/high16 v29, 0x40000000    # 2.0f

    .line 417
    .line 418
    if-lez v28, :cond_17

    .line 419
    .line 420
    sub-float v28, v26, v25

    .line 421
    .line 422
    div-float v28, v28, v29

    .line 423
    .line 424
    move/from16 v30, v12

    .line 425
    .line 426
    add-float v12, v28, v25

    .line 427
    .line 428
    invoke-static {v12, v15, v10}, Lhn;->b(FFF)Lhn;

    .line 429
    .line 430
    .line 431
    move-result-object v14

    .line 432
    move-object/from16 v31, v0

    .line 433
    .line 434
    sget-object v0, Lb83;->k:Lb83;

    .line 435
    .line 436
    invoke-virtual {v14, v0}, Lhn;->c(Lb83;)I

    .line 437
    .line 438
    .line 439
    move-result v0

    .line 440
    invoke-static {v0}, Landroid/graphics/Color;->red(I)I

    .line 441
    .line 442
    .line 443
    move-result v14

    .line 444
    invoke-static {v14}, Ldy;->b(I)F

    .line 445
    .line 446
    .line 447
    move-result v14

    .line 448
    invoke-static {v0}, Landroid/graphics/Color;->green(I)I

    .line 449
    .line 450
    .line 451
    move-result v32

    .line 452
    invoke-static/range {v32 .. v32}, Ldy;->b(I)F

    .line 453
    .line 454
    .line 455
    move-result v32

    .line 456
    invoke-static {v0}, Landroid/graphics/Color;->blue(I)I

    .line 457
    .line 458
    .line 459
    move-result v33

    .line 460
    invoke-static/range {v33 .. v33}, Ldy;->b(I)F

    .line 461
    .line 462
    .line 463
    move-result v33

    .line 464
    sget-object v34, Ldy;->Z:[[F

    .line 465
    .line 466
    aget-object v34, v34, v16

    .line 467
    .line 468
    const/16 v19, 0x0

    .line 469
    .line 470
    aget v35, v34, v19

    .line 471
    .line 472
    mul-float v14, v14, v35

    .line 473
    .line 474
    aget v35, v34, v16

    .line 475
    .line 476
    mul-float v32, v32, v35

    .line 477
    .line 478
    add-float v32, v32, v14

    .line 479
    .line 480
    const/16 v17, 0x2

    .line 481
    .line 482
    aget v14, v34, v17

    .line 483
    .line 484
    mul-float v33, v33, v14

    .line 485
    .line 486
    add-float v33, v33, v32

    .line 487
    .line 488
    div-float v14, v33, v30

    .line 489
    .line 490
    const v32, 0x3c111aa7

    .line 491
    .line 492
    .line 493
    cmpg-float v32, v14, v32

    .line 494
    .line 495
    if-gtz v32, :cond_12

    .line 496
    .line 497
    const v32, 0x4461d2f7

    .line 498
    .line 499
    .line 500
    mul-float v14, v14, v32

    .line 501
    .line 502
    move/from16 v32, v0

    .line 503
    .line 504
    goto :goto_c

    .line 505
    :cond_12
    move/from16 v32, v0

    .line 506
    .line 507
    float-to-double v0, v14

    .line 508
    invoke-static {v0, v1}, Ljava/lang/Math;->cbrt(D)D

    .line 509
    .line 510
    .line 511
    move-result-wide v0

    .line 512
    double-to-float v0, v0

    .line 513
    const/high16 v1, 0x42e80000    # 116.0f

    .line 514
    .line 515
    mul-float/2addr v0, v1

    .line 516
    const/high16 v1, 0x41800000    # 16.0f

    .line 517
    .line 518
    sub-float v14, v0, v1

    .line 519
    .line 520
    :goto_c
    sub-float v0, v4, v14

    .line 521
    .line 522
    invoke-static {v0}, Ljava/lang/Math;->abs(F)F

    .line 523
    .line 524
    .line 525
    move-result v0

    .line 526
    const v1, 0x3e4ccccd    # 0.2f

    .line 527
    .line 528
    .line 529
    cmpg-float v1, v0, v1

    .line 530
    .line 531
    if-gez v1, :cond_13

    .line 532
    .line 533
    invoke-static/range {v32 .. v32}, Lhn;->a(I)Lhn;

    .line 534
    .line 535
    .line 536
    move-result-object v1

    .line 537
    move/from16 v32, v0

    .line 538
    .line 539
    iget v0, v1, Lhn;->c:F

    .line 540
    .line 541
    move-object/from16 v33, v2

    .line 542
    .line 543
    iget v2, v1, Lhn;->b:F

    .line 544
    .line 545
    invoke-static {v0, v2, v10}, Lhn;->b(FFF)Lhn;

    .line 546
    .line 547
    .line 548
    move-result-object v0

    .line 549
    iget v2, v1, Lhn;->d:F

    .line 550
    .line 551
    move/from16 v34, v2

    .line 552
    .line 553
    iget v2, v0, Lhn;->d:F

    .line 554
    .line 555
    sub-float v2, v34, v2

    .line 556
    .line 557
    move/from16 v34, v2

    .line 558
    .line 559
    iget v2, v1, Lhn;->e:F

    .line 560
    .line 561
    move/from16 v35, v2

    .line 562
    .line 563
    iget v2, v0, Lhn;->e:F

    .line 564
    .line 565
    sub-float v2, v35, v2

    .line 566
    .line 567
    move/from16 v35, v2

    .line 568
    .line 569
    iget v2, v1, Lhn;->f:F

    .line 570
    .line 571
    iget v0, v0, Lhn;->f:F

    .line 572
    .line 573
    sub-float/2addr v2, v0

    .line 574
    mul-float v0, v34, v34

    .line 575
    .line 576
    mul-float v34, v35, v35

    .line 577
    .line 578
    add-float v34, v34, v0

    .line 579
    .line 580
    mul-float/2addr v2, v2

    .line 581
    add-float v2, v2, v34

    .line 582
    .line 583
    move-object/from16 v34, v1

    .line 584
    .line 585
    float-to-double v0, v2

    .line 586
    invoke-static {v0, v1}, Ljava/lang/Math;->sqrt(D)D

    .line 587
    .line 588
    .line 589
    move-result-wide v0

    .line 590
    move/from16 v35, v3

    .line 591
    .line 592
    const-wide v2, 0x3fe428f5c28f5c29L    # 0.63

    .line 593
    .line 594
    .line 595
    .line 596
    .line 597
    invoke-static {v0, v1, v2, v3}, Ljava/lang/Math;->pow(DD)D

    .line 598
    .line 599
    .line 600
    move-result-wide v0

    .line 601
    const-wide v2, 0x3ff68f5c28f5c28fL    # 1.41

    .line 602
    .line 603
    .line 604
    .line 605
    .line 606
    mul-double/2addr v0, v2

    .line 607
    double-to-float v0, v0

    .line 608
    cmpg-float v1, v0, v18

    .line 609
    .line 610
    if-gtz v1, :cond_14

    .line 611
    .line 612
    move/from16 v24, v0

    .line 613
    .line 614
    move/from16 v23, v32

    .line 615
    .line 616
    move-object/from16 v27, v34

    .line 617
    .line 618
    goto :goto_d

    .line 619
    :cond_13
    move-object/from16 v33, v2

    .line 620
    .line 621
    move/from16 v35, v3

    .line 622
    .line 623
    :cond_14
    :goto_d
    cmpl-float v0, v23, v22

    .line 624
    .line 625
    if-nez v0, :cond_15

    .line 626
    .line 627
    cmpl-float v0, v24, v22

    .line 628
    .line 629
    if-nez v0, :cond_15

    .line 630
    .line 631
    :goto_e
    move-object/from16 v0, v27

    .line 632
    .line 633
    goto :goto_10

    .line 634
    :cond_15
    cmpg-float v0, v14, v4

    .line 635
    .line 636
    if-gez v0, :cond_16

    .line 637
    .line 638
    move/from16 v25, v12

    .line 639
    .line 640
    goto :goto_f

    .line 641
    :cond_16
    move/from16 v26, v12

    .line 642
    .line 643
    :goto_f
    move/from16 v12, v30

    .line 644
    .line 645
    move-object/from16 v0, v31

    .line 646
    .line 647
    move-object/from16 v2, v33

    .line 648
    .line 649
    move/from16 v3, v35

    .line 650
    .line 651
    goto/16 :goto_b

    .line 652
    .line 653
    :cond_17
    move-object/from16 v31, v0

    .line 654
    .line 655
    move-object/from16 v33, v2

    .line 656
    .line 657
    move/from16 v35, v3

    .line 658
    .line 659
    move/from16 v30, v12

    .line 660
    .line 661
    const/16 v17, 0x2

    .line 662
    .line 663
    goto :goto_e

    .line 664
    :goto_10
    if-eqz v20, :cond_19

    .line 665
    .line 666
    if-eqz v0, :cond_18

    .line 667
    .line 668
    invoke-virtual {v0, v11}, Lhn;->c(Lb83;)I

    .line 669
    .line 670
    .line 671
    move-result v0

    .line 672
    :goto_11
    move v5, v0

    .line 673
    goto :goto_13

    .line 674
    :cond_18
    sub-float v0, v5, v21

    .line 675
    .line 676
    div-float v0, v0, v29

    .line 677
    .line 678
    add-float v15, v0, v21

    .line 679
    .line 680
    move/from16 v12, v30

    .line 681
    .line 682
    move-object/from16 v0, v31

    .line 683
    .line 684
    move-object/from16 v2, v33

    .line 685
    .line 686
    move/from16 v3, v35

    .line 687
    .line 688
    const/16 v20, 0x0

    .line 689
    .line 690
    goto/16 :goto_a

    .line 691
    .line 692
    :cond_19
    if-nez v0, :cond_1a

    .line 693
    .line 694
    move v5, v15

    .line 695
    goto :goto_12

    .line 696
    :cond_1a
    move-object v8, v0

    .line 697
    move/from16 v21, v15

    .line 698
    .line 699
    :goto_12
    sub-float v0, v5, v21

    .line 700
    .line 701
    div-float v0, v0, v29

    .line 702
    .line 703
    add-float v15, v0, v21

    .line 704
    .line 705
    move/from16 v12, v30

    .line 706
    .line 707
    move-object/from16 v0, v31

    .line 708
    .line 709
    move-object/from16 v2, v33

    .line 710
    .line 711
    move/from16 v3, v35

    .line 712
    .line 713
    goto/16 :goto_a

    .line 714
    .line 715
    :cond_1b
    move-object/from16 v31, v0

    .line 716
    .line 717
    move-object/from16 v33, v2

    .line 718
    .line 719
    move/from16 v35, v3

    .line 720
    .line 721
    const/16 v17, 0x2

    .line 722
    .line 723
    if-nez v8, :cond_1c

    .line 724
    .line 725
    invoke-static {v4}, Ldy;->a(F)I

    .line 726
    .line 727
    .line 728
    move-result v0

    .line 729
    goto :goto_11

    .line 730
    :cond_1c
    invoke-virtual {v8, v11}, Lhn;->c(Lb83;)I

    .line 731
    .line 732
    .line 733
    move-result v0

    .line 734
    goto :goto_11

    .line 735
    :cond_1d
    move-object/from16 v31, v0

    .line 736
    .line 737
    move-object/from16 v33, v2

    .line 738
    .line 739
    move/from16 v35, v3

    .line 740
    .line 741
    const/16 v17, 0x2

    .line 742
    .line 743
    invoke-static {v4}, Ldy;->a(F)I

    .line 744
    .line 745
    .line 746
    move-result v0

    .line 747
    goto :goto_11

    .line 748
    :cond_1e
    move-object/from16 v31, v0

    .line 749
    .line 750
    move-object/from16 v33, v2

    .line 751
    .line 752
    move/from16 v35, v3

    .line 753
    .line 754
    const/16 v17, 0x2

    .line 755
    .line 756
    :goto_13
    const v0, 0xffffff

    .line 757
    .line 758
    .line 759
    and-int/2addr v5, v0

    .line 760
    shl-int/lit8 v13, v13, 0x18

    .line 761
    .line 762
    or-int/2addr v5, v13

    .line 763
    :goto_14
    add-int/lit8 v0, v9, 0x1

    .line 764
    .line 765
    array-length v1, v6

    .line 766
    const/16 v2, 0x8

    .line 767
    .line 768
    if-le v0, v1, :cond_20

    .line 769
    .line 770
    const/4 v1, 0x4

    .line 771
    if-gt v9, v1, :cond_1f

    .line 772
    .line 773
    move v1, v2

    .line 774
    goto :goto_15

    .line 775
    :cond_1f
    shl-int/lit8 v1, v9, 0x1

    .line 776
    .line 777
    :goto_15
    new-array v1, v1, [I

    .line 778
    .line 779
    const/4 v3, 0x0

    .line 780
    invoke-static {v6, v3, v1, v3, v9}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 781
    .line 782
    .line 783
    move-object v6, v1

    .line 784
    :cond_20
    aput v5, v6, v9

    .line 785
    .line 786
    array-length v1, v7

    .line 787
    if-le v0, v1, :cond_22

    .line 788
    .line 789
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 790
    .line 791
    .line 792
    move-result-object v1

    .line 793
    invoke-virtual {v1}, Ljava/lang/Class;->getComponentType()Ljava/lang/Class;

    .line 794
    .line 795
    .line 796
    move-result-object v1

    .line 797
    const/4 v3, 0x4

    .line 798
    if-le v9, v3, :cond_21

    .line 799
    .line 800
    shl-int/lit8 v2, v9, 0x1

    .line 801
    .line 802
    :cond_21
    invoke-static {v1, v2}, Ljava/lang/reflect/Array;->newInstance(Ljava/lang/Class;I)Ljava/lang/Object;

    .line 803
    .line 804
    .line 805
    move-result-object v1

    .line 806
    check-cast v1, [Ljava/lang/Object;

    .line 807
    .line 808
    const/4 v3, 0x0

    .line 809
    invoke-static {v7, v3, v1, v3, v9}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 810
    .line 811
    .line 812
    move-object v7, v1

    .line 813
    :cond_22
    aput-object v31, v7, v9

    .line 814
    .line 815
    check-cast v7, [[I

    .line 816
    .line 817
    move-object/from16 v1, p2

    .line 818
    .line 819
    move v9, v0

    .line 820
    move/from16 v4, v16

    .line 821
    .line 822
    move/from16 v5, v17

    .line 823
    .line 824
    move-object/from16 v2, v33

    .line 825
    .line 826
    move/from16 v3, v35

    .line 827
    .line 828
    const/4 v8, 0x0

    .line 829
    move-object/from16 v0, p0

    .line 830
    .line 831
    goto/16 :goto_0

    .line 832
    .line 833
    :cond_23
    move-object/from16 v33, v2

    .line 834
    .line 835
    move/from16 v35, v3

    .line 836
    .line 837
    move/from16 v16, v4

    .line 838
    .line 839
    move/from16 v17, v5

    .line 840
    .line 841
    move-object/from16 v0, p0

    .line 842
    .line 843
    move-object/from16 v1, p2

    .line 844
    .line 845
    move/from16 v4, v16

    .line 846
    .line 847
    move/from16 v5, v17

    .line 848
    .line 849
    move-object/from16 v2, v33

    .line 850
    .line 851
    move/from16 v3, v35

    .line 852
    .line 853
    const/4 v8, 0x0

    .line 854
    goto/16 :goto_0

    .line 855
    .line 856
    :cond_24
    new-array v0, v9, [I

    .line 857
    .line 858
    new-array v1, v9, [[I

    .line 859
    .line 860
    const/4 v3, 0x0

    .line 861
    invoke-static {v6, v3, v0, v3, v9}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 862
    .line 863
    .line 864
    invoke-static {v7, v3, v1, v3, v9}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 865
    .line 866
    .line 867
    new-instance v2, Landroid/content/res/ColorStateList;

    .line 868
    .line 869
    invoke-direct {v2, v1, v0}, Landroid/content/res/ColorStateList;-><init>([[I[I)V

    .line 870
    .line 871
    .line 872
    return-object v2

    .line 873
    :cond_25
    new-instance v0, Lorg/xmlpull/v1/XmlPullParserException;

    .line 874
    .line 875
    invoke-interface/range {p1 .. p1}, Lorg/xmlpull/v1/XmlPullParser;->getPositionDescription()Ljava/lang/String;

    .line 876
    .line 877
    .line 878
    move-result-object v1

    .line 879
    new-instance v2, Ljava/lang/StringBuilder;

    .line 880
    .line 881
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 882
    .line 883
    .line 884
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 885
    .line 886
    .line 887
    const-string v1, ": invalid color state list tag "

    .line 888
    .line 889
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 890
    .line 891
    .line 892
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 893
    .line 894
    .line 895
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 896
    .line 897
    .line 898
    move-result-object v1

    .line 899
    invoke-direct {v0, v1}, Lorg/xmlpull/v1/XmlPullParserException;-><init>(Ljava/lang/String;)V

    .line 900
    .line 901
    .line 902
    throw v0
.end method
