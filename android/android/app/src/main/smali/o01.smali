.class public abstract Lo01;
.super Lwh0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# virtual methods
.method public inflateHierarchy(Landroid/content/Context;Landroid/util/AttributeSet;)V
    .locals 29

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    move-object/from16 v2, p2

    .line 6
    .line 7
    invoke-static {}, Lqy0;->c()V

    .line 8
    .line 9
    .line 10
    invoke-static {}, Lqy0;->c()V

    .line 11
    .line 12
    .line 13
    invoke-virtual {v1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 14
    .line 15
    .line 16
    move-result-object v3

    .line 17
    new-instance v4, Ln01;

    .line 18
    .line 19
    invoke-direct {v4, v3}, Ln01;-><init>(Landroid/content/res/Resources;)V

    .line 20
    .line 21
    .line 22
    const/4 v5, 0x4

    .line 23
    const/4 v6, 0x3

    .line 24
    const/4 v7, 0x7

    .line 25
    const/4 v8, 0x2

    .line 26
    const/16 v9, 0x8

    .line 27
    .line 28
    const/4 v10, 0x6

    .line 29
    const/4 v11, 0x0

    .line 30
    const/4 v12, 0x0

    .line 31
    if-eqz v2, :cond_2a

    .line 32
    .line 33
    sget-object v14, Lk82;->a:[I

    .line 34
    .line 35
    invoke-virtual {v1, v2, v14}, Landroid/content/Context;->obtainStyledAttributes(Landroid/util/AttributeSet;[I)Landroid/content/res/TypedArray;

    .line 36
    .line 37
    .line 38
    move-result-object v2

    .line 39
    :try_start_0
    invoke-virtual {v2}, Landroid/content/res/TypedArray;->getIndexCount()I

    .line 40
    .line 41
    .line 42
    move-result v14

    .line 43
    move v3, v12

    .line 44
    move v15, v3

    .line 45
    move/from16 v25, v15

    .line 46
    .line 47
    const/16 v16, 0x1

    .line 48
    .line 49
    const/16 v17, 0x1

    .line 50
    .line 51
    const/16 v18, 0x1

    .line 52
    .line 53
    const/16 v19, 0x1

    .line 54
    .line 55
    const/16 v20, 0x1

    .line 56
    .line 57
    const/16 v21, 0x1

    .line 58
    .line 59
    const/16 v22, 0x1

    .line 60
    .line 61
    const/16 v23, 0x1

    .line 62
    .line 63
    :goto_0
    if-ge v15, v14, :cond_21

    .line 64
    .line 65
    invoke-virtual {v2, v15}, Landroid/content/res/TypedArray;->getIndex(I)I

    .line 66
    .line 67
    .line 68
    move-result v13

    .line 69
    if-nez v13, :cond_0

    .line 70
    .line 71
    invoke-static {v2, v13}, Lj14;->c(Landroid/content/res/TypedArray;I)Lai2;

    .line 72
    .line 73
    .line 74
    move-result-object v13

    .line 75
    iput-object v13, v4, Ln01;->l:Lai2;

    .line 76
    .line 77
    goto :goto_1

    .line 78
    :cond_0
    if-ne v13, v10, :cond_1

    .line 79
    .line 80
    invoke-static {v1, v2, v13}, Lj14;->a(Landroid/content/Context;Landroid/content/res/TypedArray;I)Landroid/graphics/drawable/Drawable;

    .line 81
    .line 82
    .line 83
    move-result-object v13

    .line 84
    iput-object v13, v4, Ln01;->d:Landroid/graphics/drawable/Drawable;

    .line 85
    .line 86
    :goto_1
    move/from16 v27, v10

    .line 87
    .line 88
    :goto_2
    move/from16 v10, v16

    .line 89
    .line 90
    move/from16 v12, v22

    .line 91
    .line 92
    move/from16 v9, v25

    .line 93
    .line 94
    move/from16 v22, v3

    .line 95
    .line 96
    move/from16 v16, v5

    .line 97
    .line 98
    move/from16 v25, v19

    .line 99
    .line 100
    move/from16 v19, v6

    .line 101
    .line 102
    move/from16 v6, v23

    .line 103
    .line 104
    move/from16 v23, v7

    .line 105
    .line 106
    move/from16 v7, v20

    .line 107
    .line 108
    move/from16 v20, v8

    .line 109
    .line 110
    move/from16 v8, v17

    .line 111
    .line 112
    move/from16 v17, v11

    .line 113
    .line 114
    move/from16 v11, v18

    .line 115
    .line 116
    goto/16 :goto_d

    .line 117
    .line 118
    :cond_1
    move/from16 v27, v10

    .line 119
    .line 120
    const/4 v10, 0x0

    .line 121
    if-ne v13, v9, :cond_3

    .line 122
    .line 123
    invoke-static {v1, v2, v13}, Lj14;->a(Landroid/content/Context;Landroid/content/res/TypedArray;I)Landroid/graphics/drawable/Drawable;

    .line 124
    .line 125
    .line 126
    move-result-object v13

    .line 127
    if-nez v13, :cond_2

    .line 128
    .line 129
    iput-object v10, v4, Ln01;->o:Landroid/graphics/drawable/StateListDrawable;

    .line 130
    .line 131
    goto :goto_2

    .line 132
    :cond_2
    new-instance v10, Landroid/graphics/drawable/StateListDrawable;

    .line 133
    .line 134
    invoke-direct {v10}, Landroid/graphics/drawable/StateListDrawable;-><init>()V

    .line 135
    .line 136
    .line 137
    const v28, 0x10100a7

    .line 138
    .line 139
    .line 140
    filled-new-array/range {v28 .. v28}, [I

    .line 141
    .line 142
    .line 143
    move-result-object v9

    .line 144
    invoke-virtual {v10, v9, v13}, Landroid/graphics/drawable/StateListDrawable;->addState([ILandroid/graphics/drawable/Drawable;)V

    .line 145
    .line 146
    .line 147
    iput-object v10, v4, Ln01;->o:Landroid/graphics/drawable/StateListDrawable;

    .line 148
    .line 149
    goto :goto_2

    .line 150
    :cond_3
    const/16 v9, 0xa

    .line 151
    .line 152
    if-ne v13, v9, :cond_4

    .line 153
    .line 154
    invoke-static {v1, v2, v13}, Lj14;->a(Landroid/content/Context;Landroid/content/res/TypedArray;I)Landroid/graphics/drawable/Drawable;

    .line 155
    .line 156
    .line 157
    move-result-object v9

    .line 158
    iput-object v9, v4, Ln01;->j:Landroid/graphics/drawable/Drawable;

    .line 159
    .line 160
    goto :goto_2

    .line 161
    :cond_4
    if-ne v13, v8, :cond_5

    .line 162
    .line 163
    invoke-virtual {v2, v13, v12}, Landroid/content/res/TypedArray;->getInt(II)I

    .line 164
    .line 165
    .line 166
    move-result v9

    .line 167
    iput v9, v4, Ln01;->b:I

    .line 168
    .line 169
    goto :goto_2

    .line 170
    :cond_5
    const/16 v9, 0x1c

    .line 171
    .line 172
    if-ne v13, v9, :cond_6

    .line 173
    .line 174
    invoke-virtual {v2, v13, v11}, Landroid/content/res/TypedArray;->getFloat(IF)F

    .line 175
    .line 176
    .line 177
    move-result v9

    .line 178
    iput v9, v4, Ln01;->c:F

    .line 179
    .line 180
    goto :goto_2

    .line 181
    :cond_6
    if-ne v13, v7, :cond_7

    .line 182
    .line 183
    invoke-static {v2, v13}, Lj14;->c(Landroid/content/res/TypedArray;I)Lai2;

    .line 184
    .line 185
    .line 186
    move-result-object v9

    .line 187
    iput-object v9, v4, Ln01;->e:Lai2;

    .line 188
    .line 189
    goto :goto_2

    .line 190
    :cond_7
    const/16 v9, 0xc

    .line 191
    .line 192
    if-ne v13, v9, :cond_8

    .line 193
    .line 194
    invoke-static {v1, v2, v13}, Lj14;->a(Landroid/content/Context;Landroid/content/res/TypedArray;I)Landroid/graphics/drawable/Drawable;

    .line 195
    .line 196
    .line 197
    move-result-object v9

    .line 198
    iput-object v9, v4, Ln01;->f:Landroid/graphics/drawable/Drawable;

    .line 199
    .line 200
    goto :goto_2

    .line 201
    :cond_8
    const/16 v9, 0xd

    .line 202
    .line 203
    if-ne v13, v9, :cond_9

    .line 204
    .line 205
    invoke-static {v2, v13}, Lj14;->c(Landroid/content/res/TypedArray;I)Lai2;

    .line 206
    .line 207
    .line 208
    move-result-object v9

    .line 209
    iput-object v9, v4, Ln01;->g:Lai2;

    .line 210
    .line 211
    goto :goto_2

    .line 212
    :cond_9
    if-ne v13, v6, :cond_a

    .line 213
    .line 214
    invoke-static {v1, v2, v13}, Lj14;->a(Landroid/content/Context;Landroid/content/res/TypedArray;I)Landroid/graphics/drawable/Drawable;

    .line 215
    .line 216
    .line 217
    move-result-object v9

    .line 218
    iput-object v9, v4, Ln01;->h:Landroid/graphics/drawable/Drawable;

    .line 219
    .line 220
    goto/16 :goto_2

    .line 221
    .line 222
    :cond_a
    if-ne v13, v5, :cond_b

    .line 223
    .line 224
    invoke-static {v2, v13}, Lj14;->c(Landroid/content/res/TypedArray;I)Lai2;

    .line 225
    .line 226
    .line 227
    move-result-object v9

    .line 228
    iput-object v9, v4, Ln01;->i:Lai2;

    .line 229
    .line 230
    goto/16 :goto_2

    .line 231
    .line 232
    :cond_b
    const/16 v9, 0xb

    .line 233
    .line 234
    if-ne v13, v9, :cond_c

    .line 235
    .line 236
    invoke-static {v2, v13}, Lj14;->c(Landroid/content/res/TypedArray;I)Lai2;

    .line 237
    .line 238
    .line 239
    move-result-object v9

    .line 240
    iput-object v9, v4, Ln01;->k:Lai2;

    .line 241
    .line 242
    goto/16 :goto_2

    .line 243
    .line 244
    :cond_c
    const/16 v9, 0x9

    .line 245
    .line 246
    if-ne v13, v9, :cond_d

    .line 247
    .line 248
    invoke-virtual {v2, v13, v3}, Landroid/content/res/TypedArray;->getInteger(II)I

    .line 249
    .line 250
    .line 251
    move-result v3

    .line 252
    goto :goto_3

    .line 253
    :cond_d
    const/4 v9, 0x1

    .line 254
    if-ne v13, v9, :cond_e

    .line 255
    .line 256
    invoke-static {v1, v2, v13}, Lj14;->a(Landroid/content/Context;Landroid/content/res/TypedArray;I)Landroid/graphics/drawable/Drawable;

    .line 257
    .line 258
    .line 259
    move-result-object v9

    .line 260
    iput-object v9, v4, Ln01;->m:Landroid/graphics/drawable/Drawable;

    .line 261
    .line 262
    goto/16 :goto_2

    .line 263
    .line 264
    :cond_e
    const/4 v9, 0x5

    .line 265
    if-ne v13, v9, :cond_10

    .line 266
    .line 267
    invoke-static {v1, v2, v13}, Lj14;->a(Landroid/content/Context;Landroid/content/res/TypedArray;I)Landroid/graphics/drawable/Drawable;

    .line 268
    .line 269
    .line 270
    move-result-object v9

    .line 271
    if-nez v9, :cond_f

    .line 272
    .line 273
    iput-object v10, v4, Ln01;->n:Ljava/util/List;

    .line 274
    .line 275
    goto/16 :goto_2

    .line 276
    .line 277
    :cond_f
    filled-new-array {v9}, [Landroid/graphics/drawable/Drawable;

    .line 278
    .line 279
    .line 280
    move-result-object v9

    .line 281
    invoke-static {v9}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    .line 282
    .line 283
    .line 284
    move-result-object v9

    .line 285
    iput-object v9, v4, Ln01;->n:Ljava/util/List;

    .line 286
    .line 287
    goto/16 :goto_2

    .line 288
    .line 289
    :cond_10
    const/16 v9, 0xe

    .line 290
    .line 291
    if-ne v13, v9, :cond_11

    .line 292
    .line 293
    invoke-static {v4}, Lj14;->b(Ln01;)Lrg2;

    .line 294
    .line 295
    .line 296
    move-result-object v9

    .line 297
    invoke-virtual {v2, v13, v12}, Landroid/content/res/TypedArray;->getBoolean(IZ)Z

    .line 298
    .line 299
    .line 300
    move-result v10

    .line 301
    iput-boolean v10, v9, Lrg2;->b:Z

    .line 302
    .line 303
    goto/16 :goto_2

    .line 304
    .line 305
    :cond_11
    const/16 v9, 0x18

    .line 306
    .line 307
    if-ne v13, v9, :cond_12

    .line 308
    .line 309
    move/from16 v9, v25

    .line 310
    .line 311
    invoke-virtual {v2, v13, v9}, Landroid/content/res/TypedArray;->getDimensionPixelSize(II)I

    .line 312
    .line 313
    .line 314
    move-result v25

    .line 315
    :goto_3
    move/from16 v10, v16

    .line 316
    .line 317
    move/from16 v16, v5

    .line 318
    .line 319
    :goto_4
    move/from16 v5, v19

    .line 320
    .line 321
    move/from16 v19, v6

    .line 322
    .line 323
    :goto_5
    move/from16 v6, v23

    .line 324
    .line 325
    move/from16 v23, v7

    .line 326
    .line 327
    :goto_6
    move/from16 v7, v20

    .line 328
    .line 329
    move/from16 v20, v8

    .line 330
    .line 331
    :goto_7
    move/from16 v8, v17

    .line 332
    .line 333
    move/from16 v17, v11

    .line 334
    .line 335
    :goto_8
    move/from16 v11, v18

    .line 336
    .line 337
    goto/16 :goto_e

    .line 338
    .line 339
    :cond_12
    move/from16 v9, v25

    .line 340
    .line 341
    const/16 v10, 0x14

    .line 342
    .line 343
    if-ne v13, v10, :cond_13

    .line 344
    .line 345
    move/from16 v10, v16

    .line 346
    .line 347
    invoke-virtual {v2, v13, v10}, Landroid/content/res/TypedArray;->getBoolean(IZ)Z

    .line 348
    .line 349
    .line 350
    move-result v16

    .line 351
    move/from16 v25, v9

    .line 352
    .line 353
    goto :goto_3

    .line 354
    :cond_13
    move/from16 v10, v16

    .line 355
    .line 356
    move/from16 v16, v5

    .line 357
    .line 358
    const/16 v5, 0x15

    .line 359
    .line 360
    if-ne v13, v5, :cond_14

    .line 361
    .line 362
    move/from16 v5, v19

    .line 363
    .line 364
    invoke-virtual {v2, v13, v5}, Landroid/content/res/TypedArray;->getBoolean(IZ)Z

    .line 365
    .line 366
    .line 367
    move-result v19

    .line 368
    move/from16 v25, v9

    .line 369
    .line 370
    goto :goto_4

    .line 371
    :cond_14
    move/from16 v5, v19

    .line 372
    .line 373
    move/from16 v19, v6

    .line 374
    .line 375
    const/16 v6, 0x10

    .line 376
    .line 377
    if-ne v13, v6, :cond_15

    .line 378
    .line 379
    move/from16 v6, v23

    .line 380
    .line 381
    invoke-virtual {v2, v13, v6}, Landroid/content/res/TypedArray;->getBoolean(IZ)Z

    .line 382
    .line 383
    .line 384
    move-result v23

    .line 385
    move/from16 v25, v9

    .line 386
    .line 387
    goto :goto_5

    .line 388
    :cond_15
    move/from16 v6, v23

    .line 389
    .line 390
    move/from16 v23, v7

    .line 391
    .line 392
    const/16 v7, 0x11

    .line 393
    .line 394
    if-ne v13, v7, :cond_16

    .line 395
    .line 396
    move/from16 v7, v20

    .line 397
    .line 398
    invoke-virtual {v2, v13, v7}, Landroid/content/res/TypedArray;->getBoolean(IZ)Z

    .line 399
    .line 400
    .line 401
    move-result v20

    .line 402
    move/from16 v25, v9

    .line 403
    .line 404
    goto :goto_6

    .line 405
    :cond_16
    move/from16 v7, v20

    .line 406
    .line 407
    move/from16 v20, v8

    .line 408
    .line 409
    const/16 v8, 0x16

    .line 410
    .line 411
    if-ne v13, v8, :cond_17

    .line 412
    .line 413
    move/from16 v8, v17

    .line 414
    .line 415
    invoke-virtual {v2, v13, v8}, Landroid/content/res/TypedArray;->getBoolean(IZ)Z

    .line 416
    .line 417
    .line 418
    move-result v17

    .line 419
    move/from16 v25, v9

    .line 420
    .line 421
    goto :goto_7

    .line 422
    :cond_17
    move/from16 v8, v17

    .line 423
    .line 424
    move/from16 v17, v11

    .line 425
    .line 426
    const/16 v11, 0x13

    .line 427
    .line 428
    if-ne v13, v11, :cond_18

    .line 429
    .line 430
    move/from16 v11, v18

    .line 431
    .line 432
    invoke-virtual {v2, v13, v11}, Landroid/content/res/TypedArray;->getBoolean(IZ)Z

    .line 433
    .line 434
    .line 435
    move-result v18

    .line 436
    move/from16 v25, v9

    .line 437
    .line 438
    goto :goto_8

    .line 439
    :cond_18
    move/from16 v11, v18

    .line 440
    .line 441
    const/16 v12, 0x12

    .line 442
    .line 443
    if-ne v13, v12, :cond_19

    .line 444
    .line 445
    move/from16 v12, v22

    .line 446
    .line 447
    invoke-virtual {v2, v13, v12}, Landroid/content/res/TypedArray;->getBoolean(IZ)Z

    .line 448
    .line 449
    .line 450
    move-result v22

    .line 451
    move/from16 v25, v9

    .line 452
    .line 453
    goto/16 :goto_e

    .line 454
    .line 455
    :cond_19
    move/from16 v12, v22

    .line 456
    .line 457
    const/16 v1, 0xf

    .line 458
    .line 459
    if-ne v13, v1, :cond_1a

    .line 460
    .line 461
    move/from16 v1, v21

    .line 462
    .line 463
    invoke-virtual {v2, v13, v1}, Landroid/content/res/TypedArray;->getBoolean(IZ)Z

    .line 464
    .line 465
    .line 466
    move-result v21

    .line 467
    :goto_9
    move/from16 v25, v9

    .line 468
    .line 469
    move/from16 v22, v12

    .line 470
    .line 471
    goto/16 :goto_e

    .line 472
    .line 473
    :cond_1a
    const/16 v1, 0x17

    .line 474
    .line 475
    if-ne v13, v1, :cond_1b

    .line 476
    .line 477
    invoke-static {v4}, Lj14;->b(Ln01;)Lrg2;

    .line 478
    .line 479
    .line 480
    move-result-object v1

    .line 481
    move/from16 v22, v3

    .line 482
    .line 483
    const/4 v3, 0x0

    .line 484
    invoke-virtual {v2, v13, v3}, Landroid/content/res/TypedArray;->getColor(II)I

    .line 485
    .line 486
    .line 487
    move-result v13

    .line 488
    iput v13, v1, Lrg2;->d:I

    .line 489
    .line 490
    const/4 v3, 0x1

    .line 491
    iput v3, v1, Lrg2;->a:I

    .line 492
    .line 493
    move/from16 v25, v5

    .line 494
    .line 495
    goto :goto_d

    .line 496
    :cond_1b
    move/from16 v22, v3

    .line 497
    .line 498
    const/16 v1, 0x1b

    .line 499
    .line 500
    if-ne v13, v1, :cond_1d

    .line 501
    .line 502
    invoke-static {v4}, Lj14;->b(Ln01;)Lrg2;

    .line 503
    .line 504
    .line 505
    move-result-object v1

    .line 506
    const/4 v3, 0x0

    .line 507
    invoke-virtual {v2, v13, v3}, Landroid/content/res/TypedArray;->getDimensionPixelSize(II)I

    .line 508
    .line 509
    .line 510
    move-result v13

    .line 511
    int-to-float v3, v13

    .line 512
    cmpl-float v13, v3, v17

    .line 513
    .line 514
    if-ltz v13, :cond_1c

    .line 515
    .line 516
    const/4 v13, 0x1

    .line 517
    :goto_a
    move/from16 v25, v5

    .line 518
    .line 519
    goto :goto_b

    .line 520
    :cond_1c
    const/4 v13, 0x0

    .line 521
    goto :goto_a

    .line 522
    :goto_b
    const-string v5, "the border width cannot be < 0"

    .line 523
    .line 524
    invoke-static {v5, v13}, Llv3;->c(Ljava/lang/String;Z)V

    .line 525
    .line 526
    .line 527
    iput v3, v1, Lrg2;->e:F

    .line 528
    .line 529
    goto :goto_d

    .line 530
    :cond_1d
    move/from16 v25, v5

    .line 531
    .line 532
    const/16 v1, 0x19

    .line 533
    .line 534
    if-ne v13, v1, :cond_1e

    .line 535
    .line 536
    invoke-static {v4}, Lj14;->b(Ln01;)Lrg2;

    .line 537
    .line 538
    .line 539
    move-result-object v1

    .line 540
    const/4 v3, 0x0

    .line 541
    invoke-virtual {v2, v13, v3}, Landroid/content/res/TypedArray;->getColor(II)I

    .line 542
    .line 543
    .line 544
    move-result v5

    .line 545
    iput v5, v1, Lrg2;->f:I

    .line 546
    .line 547
    goto :goto_d

    .line 548
    :cond_1e
    const/16 v1, 0x1a

    .line 549
    .line 550
    if-ne v13, v1, :cond_20

    .line 551
    .line 552
    invoke-static {v4}, Lj14;->b(Ln01;)Lrg2;

    .line 553
    .line 554
    .line 555
    move-result-object v1

    .line 556
    const/4 v3, 0x0

    .line 557
    invoke-virtual {v2, v13, v3}, Landroid/content/res/TypedArray;->getDimensionPixelSize(II)I

    .line 558
    .line 559
    .line 560
    move-result v5

    .line 561
    int-to-float v3, v5

    .line 562
    cmpl-float v5, v3, v17

    .line 563
    .line 564
    if-ltz v5, :cond_1f

    .line 565
    .line 566
    const/4 v5, 0x1

    .line 567
    goto :goto_c

    .line 568
    :cond_1f
    const/4 v5, 0x0

    .line 569
    :goto_c
    const-string v13, "the padding cannot be < 0"

    .line 570
    .line 571
    invoke-static {v13, v5}, Llv3;->c(Ljava/lang/String;Z)V

    .line 572
    .line 573
    .line 574
    iput v3, v1, Lrg2;->g:F
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 575
    .line 576
    :cond_20
    :goto_d
    move/from16 v3, v22

    .line 577
    .line 578
    move/from16 v5, v25

    .line 579
    .line 580
    goto :goto_9

    .line 581
    :goto_e
    add-int/lit8 v15, v15, 0x1

    .line 582
    .line 583
    move-object/from16 v1, p1

    .line 584
    .line 585
    move/from16 v18, v11

    .line 586
    .line 587
    move/from16 v11, v17

    .line 588
    .line 589
    const/16 v9, 0x8

    .line 590
    .line 591
    const/4 v12, 0x0

    .line 592
    move/from16 v17, v8

    .line 593
    .line 594
    move/from16 v8, v20

    .line 595
    .line 596
    move/from16 v20, v7

    .line 597
    .line 598
    move/from16 v7, v23

    .line 599
    .line 600
    move/from16 v23, v6

    .line 601
    .line 602
    move/from16 v6, v19

    .line 603
    .line 604
    move/from16 v19, v5

    .line 605
    .line 606
    move/from16 v5, v16

    .line 607
    .line 608
    move/from16 v16, v10

    .line 609
    .line 610
    move/from16 v10, v27

    .line 611
    .line 612
    goto/16 :goto_0

    .line 613
    .line 614
    :cond_21
    move/from16 v27, v10

    .line 615
    .line 616
    move/from16 v10, v16

    .line 617
    .line 618
    move/from16 v12, v22

    .line 619
    .line 620
    move/from16 v9, v25

    .line 621
    .line 622
    move/from16 v22, v3

    .line 623
    .line 624
    move/from16 v16, v5

    .line 625
    .line 626
    move/from16 v25, v19

    .line 627
    .line 628
    move/from16 v19, v6

    .line 629
    .line 630
    move/from16 v6, v23

    .line 631
    .line 632
    move/from16 v23, v7

    .line 633
    .line 634
    move/from16 v7, v20

    .line 635
    .line 636
    move/from16 v20, v8

    .line 637
    .line 638
    move/from16 v8, v17

    .line 639
    .line 640
    move/from16 v17, v11

    .line 641
    .line 642
    move/from16 v11, v18

    .line 643
    .line 644
    invoke-virtual {v2}, Landroid/content/res/TypedArray;->recycle()V

    .line 645
    .line 646
    .line 647
    invoke-virtual/range {p1 .. p1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 648
    .line 649
    .line 650
    move-result-object v1

    .line 651
    invoke-virtual {v1}, Landroid/content/res/Resources;->getConfiguration()Landroid/content/res/Configuration;

    .line 652
    .line 653
    .line 654
    move-result-object v1

    .line 655
    invoke-virtual {v1}, Landroid/content/res/Configuration;->getLayoutDirection()I

    .line 656
    .line 657
    .line 658
    move-result v1

    .line 659
    const/4 v3, 0x1

    .line 660
    if-ne v1, v3, :cond_25

    .line 661
    .line 662
    if-eqz v10, :cond_22

    .line 663
    .line 664
    if-eqz v11, :cond_22

    .line 665
    .line 666
    const/4 v1, 0x1

    .line 667
    goto :goto_f

    .line 668
    :cond_22
    const/4 v1, 0x0

    .line 669
    :goto_f
    if-eqz v25, :cond_23

    .line 670
    .line 671
    if-eqz v8, :cond_23

    .line 672
    .line 673
    const/4 v2, 0x1

    .line 674
    goto :goto_10

    .line 675
    :cond_23
    const/4 v2, 0x0

    .line 676
    :goto_10
    if-eqz v7, :cond_24

    .line 677
    .line 678
    if-eqz v12, :cond_24

    .line 679
    .line 680
    const/4 v3, 0x1

    .line 681
    goto :goto_11

    .line 682
    :cond_24
    const/4 v3, 0x0

    .line 683
    :goto_11
    if-eqz v6, :cond_29

    .line 684
    .line 685
    if-eqz v21, :cond_29

    .line 686
    .line 687
    goto :goto_15

    .line 688
    :cond_25
    if-eqz v10, :cond_26

    .line 689
    .line 690
    if-eqz v8, :cond_26

    .line 691
    .line 692
    const/4 v1, 0x1

    .line 693
    goto :goto_12

    .line 694
    :cond_26
    const/4 v1, 0x0

    .line 695
    :goto_12
    if-eqz v25, :cond_27

    .line 696
    .line 697
    if-eqz v11, :cond_27

    .line 698
    .line 699
    const/4 v2, 0x1

    .line 700
    goto :goto_13

    .line 701
    :cond_27
    const/4 v2, 0x0

    .line 702
    :goto_13
    if-eqz v7, :cond_28

    .line 703
    .line 704
    if-eqz v21, :cond_28

    .line 705
    .line 706
    const/4 v3, 0x1

    .line 707
    goto :goto_14

    .line 708
    :cond_28
    const/4 v3, 0x0

    .line 709
    :goto_14
    if-eqz v6, :cond_29

    .line 710
    .line 711
    if-eqz v12, :cond_29

    .line 712
    .line 713
    :goto_15
    const/4 v5, 0x1

    .line 714
    goto :goto_16

    .line 715
    :cond_29
    const/4 v5, 0x0

    .line 716
    :goto_16
    move v6, v9

    .line 717
    move v9, v1

    .line 718
    move v1, v3

    .line 719
    move/from16 v3, v22

    .line 720
    .line 721
    goto :goto_17

    .line 722
    :catchall_0
    move-exception v0

    .line 723
    invoke-virtual {v2}, Landroid/content/res/TypedArray;->recycle()V

    .line 724
    .line 725
    .line 726
    invoke-virtual/range {p1 .. p1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 727
    .line 728
    .line 729
    move-result-object v1

    .line 730
    invoke-virtual {v1}, Landroid/content/res/Resources;->getConfiguration()Landroid/content/res/Configuration;

    .line 731
    .line 732
    .line 733
    move-result-object v1

    .line 734
    invoke-virtual {v1}, Landroid/content/res/Configuration;->getLayoutDirection()I

    .line 735
    .line 736
    .line 737
    throw v0

    .line 738
    :cond_2a
    move/from16 v16, v5

    .line 739
    .line 740
    move/from16 v19, v6

    .line 741
    .line 742
    move/from16 v23, v7

    .line 743
    .line 744
    move/from16 v20, v8

    .line 745
    .line 746
    move/from16 v27, v10

    .line 747
    .line 748
    move/from16 v17, v11

    .line 749
    .line 750
    const/4 v1, 0x1

    .line 751
    const/4 v2, 0x1

    .line 752
    const/4 v3, 0x0

    .line 753
    const/4 v5, 0x1

    .line 754
    const/4 v6, 0x0

    .line 755
    const/4 v9, 0x1

    .line 756
    :goto_17
    iget-object v7, v4, Ln01;->j:Landroid/graphics/drawable/Drawable;

    .line 757
    .line 758
    if-eqz v7, :cond_2b

    .line 759
    .line 760
    if-lez v3, :cond_2b

    .line 761
    .line 762
    new-instance v7, Lmd;

    .line 763
    .line 764
    iget-object v8, v4, Ln01;->j:Landroid/graphics/drawable/Drawable;

    .line 765
    .line 766
    invoke-direct {v7, v8, v3}, Lmd;-><init>(Landroid/graphics/drawable/Drawable;I)V

    .line 767
    .line 768
    .line 769
    iput-object v7, v4, Ln01;->j:Landroid/graphics/drawable/Drawable;

    .line 770
    .line 771
    :cond_2b
    if-lez v6, :cond_31

    .line 772
    .line 773
    invoke-static {v4}, Lj14;->b(Ln01;)Lrg2;

    .line 774
    .line 775
    .line 776
    move-result-object v3

    .line 777
    if-eqz v9, :cond_2c

    .line 778
    .line 779
    int-to-float v7, v6

    .line 780
    goto :goto_18

    .line 781
    :cond_2c
    move/from16 v7, v17

    .line 782
    .line 783
    :goto_18
    if-eqz v2, :cond_2d

    .line 784
    .line 785
    int-to-float v2, v6

    .line 786
    goto :goto_19

    .line 787
    :cond_2d
    move/from16 v2, v17

    .line 788
    .line 789
    :goto_19
    if-eqz v1, :cond_2e

    .line 790
    .line 791
    int-to-float v1, v6

    .line 792
    goto :goto_1a

    .line 793
    :cond_2e
    move/from16 v1, v17

    .line 794
    .line 795
    :goto_1a
    if-eqz v5, :cond_2f

    .line 796
    .line 797
    int-to-float v11, v6

    .line 798
    goto :goto_1b

    .line 799
    :cond_2f
    move/from16 v11, v17

    .line 800
    .line 801
    :goto_1b
    iget-object v5, v3, Lrg2;->c:[F

    .line 802
    .line 803
    if-nez v5, :cond_30

    .line 804
    .line 805
    const/16 v6, 0x8

    .line 806
    .line 807
    new-array v5, v6, [F

    .line 808
    .line 809
    iput-object v5, v3, Lrg2;->c:[F

    .line 810
    .line 811
    :cond_30
    const/16 v26, 0x1

    .line 812
    .line 813
    aput v7, v5, v26

    .line 814
    .line 815
    const/16 v18, 0x0

    .line 816
    .line 817
    aput v7, v5, v18

    .line 818
    .line 819
    aput v2, v5, v19

    .line 820
    .line 821
    aput v2, v5, v20

    .line 822
    .line 823
    const/16 v24, 0x5

    .line 824
    .line 825
    aput v1, v5, v24

    .line 826
    .line 827
    aput v1, v5, v16

    .line 828
    .line 829
    aput v11, v5, v23

    .line 830
    .line 831
    aput v11, v5, v27

    .line 832
    .line 833
    :cond_31
    invoke-static {}, Lqy0;->c()V

    .line 834
    .line 835
    .line 836
    iget v1, v4, Ln01;->c:F

    .line 837
    .line 838
    invoke-virtual {v0, v1}, Lwh0;->setAspectRatio(F)V

    .line 839
    .line 840
    .line 841
    invoke-virtual {v4}, Ln01;->a()Lm01;

    .line 842
    .line 843
    .line 844
    move-result-object v1

    .line 845
    invoke-virtual {v0, v1}, Lwh0;->setHierarchy(Luh0;)V

    .line 846
    .line 847
    .line 848
    invoke-static {}, Lqy0;->c()V

    .line 849
    .line 850
    .line 851
    return-void
.end method
