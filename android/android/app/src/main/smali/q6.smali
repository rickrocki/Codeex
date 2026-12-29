.class public final Lq6;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/view/Choreographer$FrameCallback;


# instance fields
.field public final synthetic a:Lag3;


# direct methods
.method public constructor <init>(Lag3;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lq6;->a:Lag3;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final doFrame(J)V
    .locals 28

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-object v0, v0, Lq6;->a:Lag3;

    .line 4
    .line 5
    iget-object v0, v0, Lag3;->X:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v0, Leo2;

    .line 8
    .line 9
    iget-object v0, v0, Leo2;->X:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast v0, Lr6;

    .line 12
    .line 13
    invoke-static {}, Landroid/os/SystemClock;->uptimeMillis()J

    .line 14
    .line 15
    .line 16
    move-result-wide v1

    .line 17
    iget-object v3, v0, Lr6;->b:Ljava/util/ArrayList;

    .line 18
    .line 19
    invoke-static {}, Landroid/os/SystemClock;->uptimeMillis()J

    .line 20
    .line 21
    .line 22
    move-result-wide v4

    .line 23
    const/4 v6, 0x0

    .line 24
    move v7, v6

    .line 25
    :goto_0
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 26
    .line 27
    .line 28
    move-result v8

    .line 29
    if-ge v7, v8, :cond_e

    .line 30
    .line 31
    invoke-virtual {v3, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object v8

    .line 35
    check-cast v8, Lao2;

    .line 36
    .line 37
    if-eqz v8, :cond_c

    .line 38
    .line 39
    iget-object v10, v0, Lr6;->a:Lsm2;

    .line 40
    .line 41
    invoke-virtual {v10, v8}, Lsm2;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 42
    .line 43
    .line 44
    move-result-object v11

    .line 45
    check-cast v11, Ljava/lang/Long;

    .line 46
    .line 47
    if-eqz v11, :cond_0

    .line 48
    .line 49
    invoke-virtual {v11}, Ljava/lang/Long;->longValue()J

    .line 50
    .line 51
    .line 52
    move-result-wide v11

    .line 53
    cmp-long v11, v11, v4

    .line 54
    .line 55
    if-gez v11, :cond_c

    .line 56
    .line 57
    invoke-virtual {v10, v8}, Lsm2;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 58
    .line 59
    .line 60
    :cond_0
    iget-wide v10, v8, Lao2;->h:J

    .line 61
    .line 62
    const-wide/16 v12, 0x0

    .line 63
    .line 64
    cmp-long v14, v10, v12

    .line 65
    .line 66
    if-nez v14, :cond_1

    .line 67
    .line 68
    iput-wide v1, v8, Lao2;->h:J

    .line 69
    .line 70
    iget v9, v8, Lao2;->b:F

    .line 71
    .line 72
    invoke-virtual {v8, v9}, Lao2;->b(F)V

    .line 73
    .line 74
    .line 75
    goto/16 :goto_6

    .line 76
    .line 77
    :cond_1
    sub-long v19, v1, v10

    .line 78
    .line 79
    iput-wide v1, v8, Lao2;->h:J

    .line 80
    .line 81
    iget v10, v8, Lao2;->m:F

    .line 82
    .line 83
    const v11, 0x7f7fffff    # Float.MAX_VALUE

    .line 84
    .line 85
    .line 86
    cmpl-float v10, v10, v11

    .line 87
    .line 88
    iget-object v14, v8, Lao2;->l:Lbo2;

    .line 89
    .line 90
    if-eqz v10, :cond_2

    .line 91
    .line 92
    iget-wide v12, v14, Lbo2;->i:D

    .line 93
    .line 94
    iget v10, v8, Lao2;->b:F

    .line 95
    .line 96
    float-to-double v12, v10

    .line 97
    iget v10, v8, Lao2;->a:F

    .line 98
    .line 99
    float-to-double v9, v10

    .line 100
    const-wide/16 v15, 0x2

    .line 101
    .line 102
    div-long v26, v19, v15

    .line 103
    .line 104
    move-wide/from16 v24, v9

    .line 105
    .line 106
    move-wide/from16 v22, v12

    .line 107
    .line 108
    move-object/from16 v21, v14

    .line 109
    .line 110
    invoke-virtual/range {v21 .. v27}, Lbo2;->a(DDJ)Lxi0;

    .line 111
    .line 112
    .line 113
    move-result-object v9

    .line 114
    iget-object v10, v8, Lao2;->l:Lbo2;

    .line 115
    .line 116
    iget v12, v8, Lao2;->m:F

    .line 117
    .line 118
    float-to-double v12, v12

    .line 119
    iput-wide v12, v10, Lbo2;->i:D

    .line 120
    .line 121
    iput v11, v8, Lao2;->m:F

    .line 122
    .line 123
    iget v11, v9, Lxi0;->a:F

    .line 124
    .line 125
    float-to-double v11, v11

    .line 126
    iget v9, v9, Lxi0;->b:F

    .line 127
    .line 128
    float-to-double v13, v9

    .line 129
    move-object/from16 v21, v10

    .line 130
    .line 131
    move-wide/from16 v22, v11

    .line 132
    .line 133
    move-wide/from16 v24, v13

    .line 134
    .line 135
    invoke-virtual/range {v21 .. v27}, Lbo2;->a(DDJ)Lxi0;

    .line 136
    .line 137
    .line 138
    move-result-object v9

    .line 139
    iget v10, v9, Lxi0;->a:F

    .line 140
    .line 141
    iput v10, v8, Lao2;->b:F

    .line 142
    .line 143
    iget v9, v9, Lxi0;->b:F

    .line 144
    .line 145
    iput v9, v8, Lao2;->a:F

    .line 146
    .line 147
    goto :goto_1

    .line 148
    :cond_2
    iget v9, v8, Lao2;->b:F

    .line 149
    .line 150
    float-to-double v9, v9

    .line 151
    iget v11, v8, Lao2;->a:F

    .line 152
    .line 153
    float-to-double v11, v11

    .line 154
    move-wide v15, v9

    .line 155
    move-wide/from16 v17, v11

    .line 156
    .line 157
    invoke-virtual/range {v14 .. v20}, Lbo2;->a(DDJ)Lxi0;

    .line 158
    .line 159
    .line 160
    move-result-object v9

    .line 161
    iget v10, v9, Lxi0;->a:F

    .line 162
    .line 163
    iput v10, v8, Lao2;->b:F

    .line 164
    .line 165
    iget v9, v9, Lxi0;->b:F

    .line 166
    .line 167
    iput v9, v8, Lao2;->a:F

    .line 168
    .line 169
    :goto_1
    iget v9, v8, Lao2;->g:F

    .line 170
    .line 171
    invoke-static {v10, v9}, Ljava/lang/Math;->max(FF)F

    .line 172
    .line 173
    .line 174
    move-result v9

    .line 175
    iput v9, v8, Lao2;->b:F

    .line 176
    .line 177
    iget v10, v8, Lao2;->f:F

    .line 178
    .line 179
    invoke-static {v9, v10}, Ljava/lang/Math;->min(FF)F

    .line 180
    .line 181
    .line 182
    move-result v9

    .line 183
    iput v9, v8, Lao2;->b:F

    .line 184
    .line 185
    iget v10, v8, Lao2;->a:F

    .line 186
    .line 187
    iget-object v11, v8, Lao2;->l:Lbo2;

    .line 188
    .line 189
    invoke-static {v10}, Ljava/lang/Math;->abs(F)F

    .line 190
    .line 191
    .line 192
    move-result v10

    .line 193
    float-to-double v12, v10

    .line 194
    iget-wide v14, v11, Lbo2;->e:D

    .line 195
    .line 196
    cmpg-double v10, v12, v14

    .line 197
    .line 198
    if-gez v10, :cond_3

    .line 199
    .line 200
    iget-wide v12, v11, Lbo2;->i:D

    .line 201
    .line 202
    double-to-float v10, v12

    .line 203
    sub-float/2addr v9, v10

    .line 204
    invoke-static {v9}, Ljava/lang/Math;->abs(F)F

    .line 205
    .line 206
    .line 207
    move-result v9

    .line 208
    float-to-double v9, v9

    .line 209
    iget-wide v11, v11, Lbo2;->d:D

    .line 210
    .line 211
    cmpg-double v9, v9, v11

    .line 212
    .line 213
    if-gez v9, :cond_3

    .line 214
    .line 215
    iget-object v9, v8, Lao2;->l:Lbo2;

    .line 216
    .line 217
    iget-wide v9, v9, Lbo2;->i:D

    .line 218
    .line 219
    double-to-float v9, v9

    .line 220
    iput v9, v8, Lao2;->b:F

    .line 221
    .line 222
    const/4 v9, 0x0

    .line 223
    iput v9, v8, Lao2;->a:F

    .line 224
    .line 225
    const/4 v9, 0x1

    .line 226
    goto :goto_2

    .line 227
    :cond_3
    move v9, v6

    .line 228
    :goto_2
    iget v10, v8, Lao2;->b:F

    .line 229
    .line 230
    iget v11, v8, Lao2;->f:F

    .line 231
    .line 232
    invoke-static {v10, v11}, Ljava/lang/Math;->min(FF)F

    .line 233
    .line 234
    .line 235
    move-result v10

    .line 236
    iput v10, v8, Lao2;->b:F

    .line 237
    .line 238
    iget v11, v8, Lao2;->g:F

    .line 239
    .line 240
    invoke-static {v10, v11}, Ljava/lang/Math;->max(FF)F

    .line 241
    .line 242
    .line 243
    move-result v10

    .line 244
    iput v10, v8, Lao2;->b:F

    .line 245
    .line 246
    invoke-virtual {v8, v10}, Lao2;->b(F)V

    .line 247
    .line 248
    .line 249
    if-eqz v9, :cond_c

    .line 250
    .line 251
    iget-object v9, v8, Lao2;->j:Ljava/util/ArrayList;

    .line 252
    .line 253
    iput-boolean v6, v8, Lao2;->e:Z

    .line 254
    .line 255
    sget-object v10, Lr6;->f:Ljava/lang/ThreadLocal;

    .line 256
    .line 257
    invoke-virtual {v10}, Ljava/lang/ThreadLocal;->get()Ljava/lang/Object;

    .line 258
    .line 259
    .line 260
    move-result-object v11

    .line 261
    if-nez v11, :cond_4

    .line 262
    .line 263
    new-instance v11, Lr6;

    .line 264
    .line 265
    invoke-direct {v11}, Lr6;-><init>()V

    .line 266
    .line 267
    .line 268
    invoke-virtual {v10, v11}, Ljava/lang/ThreadLocal;->set(Ljava/lang/Object;)V

    .line 269
    .line 270
    .line 271
    :cond_4
    invoke-virtual {v10}, Ljava/lang/ThreadLocal;->get()Ljava/lang/Object;

    .line 272
    .line 273
    .line 274
    move-result-object v10

    .line 275
    check-cast v10, Lr6;

    .line 276
    .line 277
    iget-object v11, v10, Lr6;->a:Lsm2;

    .line 278
    .line 279
    invoke-virtual {v11, v8}, Lsm2;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 280
    .line 281
    .line 282
    iget-object v11, v10, Lr6;->b:Ljava/util/ArrayList;

    .line 283
    .line 284
    invoke-virtual {v11, v8}, Ljava/util/ArrayList;->indexOf(Ljava/lang/Object;)I

    .line 285
    .line 286
    .line 287
    move-result v12

    .line 288
    const/4 v13, 0x0

    .line 289
    if-ltz v12, :cond_5

    .line 290
    .line 291
    invoke-virtual {v11, v12, v13}, Ljava/util/ArrayList;->set(ILjava/lang/Object;)Ljava/lang/Object;

    .line 292
    .line 293
    .line 294
    const/4 v11, 0x1

    .line 295
    iput-boolean v11, v10, Lr6;->e:Z

    .line 296
    .line 297
    :cond_5
    const-wide/16 v10, 0x0

    .line 298
    .line 299
    iput-wide v10, v8, Lao2;->h:J

    .line 300
    .line 301
    iput-boolean v6, v8, Lao2;->c:Z

    .line 302
    .line 303
    move v10, v6

    .line 304
    :goto_3
    invoke-virtual {v9}, Ljava/util/ArrayList;->size()I

    .line 305
    .line 306
    .line 307
    move-result v11

    .line 308
    if-ge v10, v11, :cond_a

    .line 309
    .line 310
    invoke-virtual {v9, v10}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 311
    .line 312
    .line 313
    move-result-object v11

    .line 314
    if-eqz v11, :cond_8

    .line 315
    .line 316
    invoke-virtual {v9, v10}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 317
    .line 318
    .line 319
    move-result-object v11

    .line 320
    check-cast v11, Lbz2;

    .line 321
    .line 322
    iget v12, v8, Lao2;->b:F

    .line 323
    .line 324
    iget-object v11, v11, Lbz2;->a:Lcz2;

    .line 325
    .line 326
    iget-object v14, v11, Lcz2;->h:Lkz2;

    .line 327
    .line 328
    const/high16 v15, 0x3f800000    # 1.0f

    .line 329
    .line 330
    cmpg-float v12, v12, v15

    .line 331
    .line 332
    sget-object v15, Lyt2;->c:Lyt2;

    .line 333
    .line 334
    move-wide/from16 p0, v1

    .line 335
    .line 336
    if-gez v12, :cond_7

    .line 337
    .line 338
    iget-wide v1, v14, Lez2;->r0:J

    .line 339
    .line 340
    invoke-virtual {v14, v6}, Lkz2;->N(I)Lez2;

    .line 341
    .line 342
    .line 343
    move-result-object v12

    .line 344
    iget-object v6, v12, Lez2;->m0:Lez2;

    .line 345
    .line 346
    iput-object v13, v12, Lez2;->m0:Lez2;

    .line 347
    .line 348
    move-wide/from16 v17, v4

    .line 349
    .line 350
    iget-wide v4, v11, Lcz2;->a:J

    .line 351
    .line 352
    move v12, v7

    .line 353
    move-object/from16 v19, v8

    .line 354
    .line 355
    const-wide/16 v7, -0x1

    .line 356
    .line 357
    invoke-virtual {v14, v7, v8, v4, v5}, Lkz2;->E(JJ)V

    .line 358
    .line 359
    .line 360
    invoke-virtual {v14, v1, v2, v7, v8}, Lkz2;->E(JJ)V

    .line 361
    .line 362
    .line 363
    iput-wide v1, v11, Lcz2;->a:J

    .line 364
    .line 365
    iget-object v1, v11, Lcz2;->g:Lv5;

    .line 366
    .line 367
    if-eqz v1, :cond_6

    .line 368
    .line 369
    invoke-virtual {v1}, Lv5;->run()V

    .line 370
    .line 371
    .line 372
    :cond_6
    iget-object v1, v14, Lez2;->o0:Ljava/util/ArrayList;

    .line 373
    .line 374
    invoke-virtual {v1}, Ljava/util/ArrayList;->clear()V

    .line 375
    .line 376
    .line 377
    if-eqz v6, :cond_9

    .line 378
    .line 379
    const/4 v11, 0x1

    .line 380
    invoke-virtual {v6, v6, v15, v11}, Lez2;->x(Lez2;Lyt2;Z)V

    .line 381
    .line 382
    .line 383
    goto :goto_4

    .line 384
    :cond_7
    move-wide/from16 v17, v4

    .line 385
    .line 386
    move v1, v6

    .line 387
    move v12, v7

    .line 388
    move-object/from16 v19, v8

    .line 389
    .line 390
    invoke-virtual {v14, v14, v15, v1}, Lez2;->x(Lez2;Lyt2;Z)V

    .line 391
    .line 392
    .line 393
    goto :goto_4

    .line 394
    :cond_8
    move-wide/from16 p0, v1

    .line 395
    .line 396
    move-wide/from16 v17, v4

    .line 397
    .line 398
    move v12, v7

    .line 399
    move-object/from16 v19, v8

    .line 400
    .line 401
    :cond_9
    :goto_4
    add-int/lit8 v10, v10, 0x1

    .line 402
    .line 403
    move-wide/from16 v1, p0

    .line 404
    .line 405
    move v7, v12

    .line 406
    move-wide/from16 v4, v17

    .line 407
    .line 408
    move-object/from16 v8, v19

    .line 409
    .line 410
    const/4 v6, 0x0

    .line 411
    goto :goto_3

    .line 412
    :cond_a
    move-wide/from16 p0, v1

    .line 413
    .line 414
    move-wide/from16 v17, v4

    .line 415
    .line 416
    move v12, v7

    .line 417
    const/4 v11, 0x1

    .line 418
    invoke-virtual {v9}, Ljava/util/ArrayList;->size()I

    .line 419
    .line 420
    .line 421
    move-result v1

    .line 422
    sub-int/2addr v1, v11

    .line 423
    :goto_5
    if-ltz v1, :cond_d

    .line 424
    .line 425
    invoke-virtual {v9, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 426
    .line 427
    .line 428
    move-result-object v2

    .line 429
    if-nez v2, :cond_b

    .line 430
    .line 431
    invoke-virtual {v9, v1}, Ljava/util/ArrayList;->remove(I)Ljava/lang/Object;

    .line 432
    .line 433
    .line 434
    :cond_b
    add-int/lit8 v1, v1, -0x1

    .line 435
    .line 436
    goto :goto_5

    .line 437
    :cond_c
    :goto_6
    move-wide/from16 p0, v1

    .line 438
    .line 439
    move-wide/from16 v17, v4

    .line 440
    .line 441
    move v12, v7

    .line 442
    :cond_d
    add-int/lit8 v7, v12, 0x1

    .line 443
    .line 444
    move-wide/from16 v1, p0

    .line 445
    .line 446
    move-wide/from16 v4, v17

    .line 447
    .line 448
    const/4 v6, 0x0

    .line 449
    goto/16 :goto_0

    .line 450
    .line 451
    :cond_e
    iget-boolean v1, v0, Lr6;->e:Z

    .line 452
    .line 453
    if-eqz v1, :cond_11

    .line 454
    .line 455
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 456
    .line 457
    .line 458
    move-result v1

    .line 459
    const/4 v11, 0x1

    .line 460
    sub-int/2addr v1, v11

    .line 461
    :goto_7
    if-ltz v1, :cond_10

    .line 462
    .line 463
    invoke-virtual {v3, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 464
    .line 465
    .line 466
    move-result-object v2

    .line 467
    if-nez v2, :cond_f

    .line 468
    .line 469
    invoke-virtual {v3, v1}, Ljava/util/ArrayList;->remove(I)Ljava/lang/Object;

    .line 470
    .line 471
    .line 472
    :cond_f
    add-int/lit8 v1, v1, -0x1

    .line 473
    .line 474
    goto :goto_7

    .line 475
    :cond_10
    const/4 v1, 0x0

    .line 476
    iput-boolean v1, v0, Lr6;->e:Z

    .line 477
    .line 478
    :cond_11
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 479
    .line 480
    .line 481
    move-result v1

    .line 482
    if-lez v1, :cond_13

    .line 483
    .line 484
    iget-object v1, v0, Lr6;->d:Lag3;

    .line 485
    .line 486
    if-nez v1, :cond_12

    .line 487
    .line 488
    new-instance v1, Lag3;

    .line 489
    .line 490
    iget-object v2, v0, Lr6;->c:Leo2;

    .line 491
    .line 492
    invoke-direct {v1, v2}, Lag3;-><init>(Leo2;)V

    .line 493
    .line 494
    .line 495
    iput-object v1, v0, Lr6;->d:Lag3;

    .line 496
    .line 497
    :cond_12
    iget-object v0, v1, Lag3;->Y:Ljava/lang/Object;

    .line 498
    .line 499
    check-cast v0, Landroid/view/Choreographer;

    .line 500
    .line 501
    iget-object v1, v1, Lag3;->Z:Ljava/lang/Object;

    .line 502
    .line 503
    check-cast v1, Lq6;

    .line 504
    .line 505
    invoke-virtual {v0, v1}, Landroid/view/Choreographer;->postFrameCallback(Landroid/view/Choreographer$FrameCallback;)V

    .line 506
    .line 507
    .line 508
    :cond_13
    return-void
.end method
