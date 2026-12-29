.class public abstract Lbv3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static final a(II)V
    .locals 3

    .line 1
    if-gt p0, p1, :cond_0

    .line 2
    .line 3
    return-void

    .line 4
    :cond_0
    const-string v0, ") is greater than size ("

    .line 5
    .line 6
    const-string v1, ")."

    .line 7
    .line 8
    const-string v2, "toIndex ("

    .line 9
    .line 10
    invoke-static {v2, v0, p0, p1, v1}, Lc70;->k(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/String;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    invoke-static {p0}, Lyt2;->f(Ljava/lang/String;)V

    .line 15
    .line 16
    .line 17
    return-void
.end method

.method public static b([Lt12;Landroid/graphics/Path;)V
    .locals 33

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    const/4 v11, 0x6

    .line 6
    new-array v12, v11, [F

    .line 7
    .line 8
    array-length v13, v0

    .line 9
    const/4 v15, 0x0

    .line 10
    move v8, v15

    .line 11
    const/16 v2, 0x6d

    .line 12
    .line 13
    :goto_0
    if-ge v8, v13, :cond_1e

    .line 14
    .line 15
    aget-object v9, v0, v8

    .line 16
    .line 17
    iget-char v10, v9, Lt12;->a:C

    .line 18
    .line 19
    iget-object v3, v9, Lt12;->b:[F

    .line 20
    .line 21
    aget v4, v12, v15

    .line 22
    .line 23
    const/16 v16, 0x1

    .line 24
    .line 25
    aget v5, v12, v16

    .line 26
    .line 27
    const/16 v17, 0x2

    .line 28
    .line 29
    aget v6, v12, v17

    .line 30
    .line 31
    const/16 v18, 0x3

    .line 32
    .line 33
    aget v7, v12, v18

    .line 34
    .line 35
    const/16 v19, 0x4

    .line 36
    .line 37
    aget v11, v12, v19

    .line 38
    .line 39
    const/16 v20, 0x5

    .line 40
    .line 41
    move/from16 v21, v15

    .line 42
    .line 43
    aget v15, v12, v20

    .line 44
    .line 45
    sparse-switch v10, :sswitch_data_0

    .line 46
    .line 47
    .line 48
    :goto_1
    move/from16 v22, v17

    .line 49
    .line 50
    goto :goto_2

    .line 51
    :sswitch_0
    invoke-virtual {v1}, Landroid/graphics/Path;->close()V

    .line 52
    .line 53
    .line 54
    invoke-virtual {v1, v11, v15}, Landroid/graphics/Path;->moveTo(FF)V

    .line 55
    .line 56
    .line 57
    move v4, v11

    .line 58
    move v6, v4

    .line 59
    move v5, v15

    .line 60
    move v7, v5

    .line 61
    goto :goto_1

    .line 62
    :sswitch_1
    move/from16 v22, v19

    .line 63
    .line 64
    goto :goto_2

    .line 65
    :sswitch_2
    move/from16 v22, v16

    .line 66
    .line 67
    goto :goto_2

    .line 68
    :sswitch_3
    const/16 v22, 0x6

    .line 69
    .line 70
    goto :goto_2

    .line 71
    :sswitch_4
    const/16 v22, 0x7

    .line 72
    .line 73
    :goto_2
    move/from16 v23, v11

    .line 74
    .line 75
    move/from16 v24, v15

    .line 76
    .line 77
    move v11, v4

    .line 78
    move v15, v5

    .line 79
    move/from16 v4, v21

    .line 80
    .line 81
    :goto_3
    array-length v5, v3

    .line 82
    if-ge v4, v5, :cond_1d

    .line 83
    .line 84
    const/16 v5, 0x41

    .line 85
    .line 86
    if-eq v10, v5, :cond_1a

    .line 87
    .line 88
    const/16 v5, 0x43

    .line 89
    .line 90
    if-eq v10, v5, :cond_19

    .line 91
    .line 92
    const/16 v14, 0x48

    .line 93
    .line 94
    if-eq v10, v14, :cond_18

    .line 95
    .line 96
    const/16 v14, 0x51

    .line 97
    .line 98
    if-eq v10, v14, :cond_17

    .line 99
    .line 100
    const/16 v5, 0x56

    .line 101
    .line 102
    if-eq v10, v5, :cond_16

    .line 103
    .line 104
    const/16 v5, 0x61

    .line 105
    .line 106
    if-eq v10, v5, :cond_13

    .line 107
    .line 108
    const/16 v5, 0x63

    .line 109
    .line 110
    if-eq v10, v5, :cond_12

    .line 111
    .line 112
    const/16 v5, 0x68

    .line 113
    .line 114
    if-eq v10, v5, :cond_11

    .line 115
    .line 116
    const/16 v5, 0x71

    .line 117
    .line 118
    if-eq v10, v5, :cond_10

    .line 119
    .line 120
    const/16 v14, 0x76

    .line 121
    .line 122
    if-eq v10, v14, :cond_f

    .line 123
    .line 124
    const/16 v14, 0x4c

    .line 125
    .line 126
    if-eq v10, v14, :cond_e

    .line 127
    .line 128
    const/16 v14, 0x4d

    .line 129
    .line 130
    if-eq v10, v14, :cond_c

    .line 131
    .line 132
    const/16 v14, 0x73

    .line 133
    .line 134
    const/16 v5, 0x53

    .line 135
    .line 136
    const/high16 v31, 0x40000000    # 2.0f

    .line 137
    .line 138
    if-eq v10, v5, :cond_a

    .line 139
    .line 140
    const/16 v5, 0x54

    .line 141
    .line 142
    if-eq v10, v5, :cond_7

    .line 143
    .line 144
    const/16 v5, 0x6c

    .line 145
    .line 146
    if-eq v10, v5, :cond_6

    .line 147
    .line 148
    const/16 v5, 0x6d

    .line 149
    .line 150
    if-eq v10, v5, :cond_4

    .line 151
    .line 152
    if-eq v10, v14, :cond_2

    .line 153
    .line 154
    const/16 v5, 0x74

    .line 155
    .line 156
    if-eq v10, v5, :cond_0

    .line 157
    .line 158
    move-object/from16 v25, v3

    .line 159
    .line 160
    move/from16 v30, v4

    .line 161
    .line 162
    :goto_4
    move-object v0, v9

    .line 163
    move v2, v11

    .line 164
    :goto_5
    move v3, v15

    .line 165
    :goto_6
    move v15, v8

    .line 166
    :goto_7
    move v11, v10

    .line 167
    goto/16 :goto_16

    .line 168
    .line 169
    :cond_0
    const/16 v14, 0x71

    .line 170
    .line 171
    if-eq v2, v14, :cond_1

    .line 172
    .line 173
    if-eq v2, v5, :cond_1

    .line 174
    .line 175
    const/16 v5, 0x51

    .line 176
    .line 177
    if-eq v2, v5, :cond_1

    .line 178
    .line 179
    const/16 v5, 0x54

    .line 180
    .line 181
    if-eq v2, v5, :cond_1

    .line 182
    .line 183
    const/4 v2, 0x0

    .line 184
    const/4 v14, 0x0

    .line 185
    goto :goto_8

    .line 186
    :cond_1
    sub-float v14, v11, v6

    .line 187
    .line 188
    sub-float v2, v15, v7

    .line 189
    .line 190
    :goto_8
    aget v5, v3, v4

    .line 191
    .line 192
    add-int/lit8 v6, v4, 0x1

    .line 193
    .line 194
    aget v7, v3, v6

    .line 195
    .line 196
    invoke-virtual {v1, v14, v2, v5, v7}, Landroid/graphics/Path;->rQuadTo(FFFF)V

    .line 197
    .line 198
    .line 199
    add-float/2addr v14, v11

    .line 200
    add-float/2addr v2, v15

    .line 201
    aget v5, v3, v4

    .line 202
    .line 203
    add-float/2addr v11, v5

    .line 204
    aget v5, v3, v6

    .line 205
    .line 206
    add-float/2addr v15, v5

    .line 207
    move v7, v2

    .line 208
    move-object/from16 v25, v3

    .line 209
    .line 210
    move/from16 v30, v4

    .line 211
    .line 212
    move-object v0, v9

    .line 213
    move v2, v11

    .line 214
    move v6, v14

    .line 215
    goto :goto_5

    .line 216
    :cond_2
    const/16 v5, 0x63

    .line 217
    .line 218
    if-eq v2, v5, :cond_3

    .line 219
    .line 220
    if-eq v2, v14, :cond_3

    .line 221
    .line 222
    const/16 v5, 0x43

    .line 223
    .line 224
    if-eq v2, v5, :cond_3

    .line 225
    .line 226
    const/16 v5, 0x53

    .line 227
    .line 228
    if-eq v2, v5, :cond_3

    .line 229
    .line 230
    const/4 v2, 0x0

    .line 231
    const/4 v14, 0x0

    .line 232
    :goto_9
    move v5, v4

    .line 233
    goto :goto_a

    .line 234
    :cond_3
    sub-float v14, v11, v6

    .line 235
    .line 236
    sub-float v2, v15, v7

    .line 237
    .line 238
    move v5, v14

    .line 239
    move v14, v2

    .line 240
    move v2, v5

    .line 241
    goto :goto_9

    .line 242
    :goto_a
    aget v4, v3, v5

    .line 243
    .line 244
    add-int/lit8 v26, v5, 0x1

    .line 245
    .line 246
    move v6, v5

    .line 247
    aget v5, v3, v26

    .line 248
    .line 249
    add-int/lit8 v27, v6, 0x2

    .line 250
    .line 251
    move v7, v6

    .line 252
    aget v6, v3, v27

    .line 253
    .line 254
    add-int/lit8 v28, v7, 0x3

    .line 255
    .line 256
    move/from16 v29, v7

    .line 257
    .line 258
    aget v7, v3, v28

    .line 259
    .line 260
    move-object/from16 v25, v3

    .line 261
    .line 262
    move v3, v14

    .line 263
    move/from16 v30, v29

    .line 264
    .line 265
    invoke-virtual/range {v1 .. v7}, Landroid/graphics/Path;->rCubicTo(FFFFFF)V

    .line 266
    .line 267
    .line 268
    aget v2, v25, v30

    .line 269
    .line 270
    add-float/2addr v2, v11

    .line 271
    aget v3, v25, v26

    .line 272
    .line 273
    add-float/2addr v3, v15

    .line 274
    aget v4, v25, v27

    .line 275
    .line 276
    add-float/2addr v11, v4

    .line 277
    aget v4, v25, v28

    .line 278
    .line 279
    :goto_b
    add-float/2addr v15, v4

    .line 280
    move v6, v2

    .line 281
    move v7, v3

    .line 282
    goto :goto_4

    .line 283
    :cond_4
    move-object/from16 v25, v3

    .line 284
    .line 285
    move/from16 v30, v4

    .line 286
    .line 287
    aget v2, v25, v30

    .line 288
    .line 289
    add-float/2addr v11, v2

    .line 290
    add-int/lit8 v4, v30, 0x1

    .line 291
    .line 292
    aget v3, v25, v4

    .line 293
    .line 294
    add-float/2addr v15, v3

    .line 295
    if-lez v30, :cond_5

    .line 296
    .line 297
    invoke-virtual {v1, v2, v3}, Landroid/graphics/Path;->rLineTo(FF)V

    .line 298
    .line 299
    .line 300
    goto/16 :goto_4

    .line 301
    .line 302
    :cond_5
    invoke-virtual {v1, v2, v3}, Landroid/graphics/Path;->rMoveTo(FF)V

    .line 303
    .line 304
    .line 305
    move-object v0, v9

    .line 306
    move v2, v11

    .line 307
    move/from16 v23, v2

    .line 308
    .line 309
    move v3, v15

    .line 310
    move/from16 v24, v3

    .line 311
    .line 312
    goto/16 :goto_6

    .line 313
    .line 314
    :cond_6
    move-object/from16 v25, v3

    .line 315
    .line 316
    move/from16 v30, v4

    .line 317
    .line 318
    aget v2, v25, v30

    .line 319
    .line 320
    add-int/lit8 v4, v30, 0x1

    .line 321
    .line 322
    aget v3, v25, v4

    .line 323
    .line 324
    invoke-virtual {v1, v2, v3}, Landroid/graphics/Path;->rLineTo(FF)V

    .line 325
    .line 326
    .line 327
    aget v2, v25, v30

    .line 328
    .line 329
    add-float/2addr v11, v2

    .line 330
    aget v2, v25, v4

    .line 331
    .line 332
    :goto_c
    add-float/2addr v15, v2

    .line 333
    goto/16 :goto_4

    .line 334
    .line 335
    :cond_7
    move-object/from16 v25, v3

    .line 336
    .line 337
    move/from16 v30, v4

    .line 338
    .line 339
    const/16 v14, 0x71

    .line 340
    .line 341
    if-eq v2, v14, :cond_8

    .line 342
    .line 343
    const/16 v5, 0x74

    .line 344
    .line 345
    if-eq v2, v5, :cond_8

    .line 346
    .line 347
    const/16 v5, 0x51

    .line 348
    .line 349
    if-eq v2, v5, :cond_8

    .line 350
    .line 351
    const/16 v5, 0x54

    .line 352
    .line 353
    if-ne v2, v5, :cond_9

    .line 354
    .line 355
    :cond_8
    mul-float v11, v11, v31

    .line 356
    .line 357
    sub-float/2addr v11, v6

    .line 358
    mul-float v15, v15, v31

    .line 359
    .line 360
    sub-float/2addr v15, v7

    .line 361
    :cond_9
    aget v2, v25, v30

    .line 362
    .line 363
    add-int/lit8 v4, v30, 0x1

    .line 364
    .line 365
    aget v3, v25, v4

    .line 366
    .line 367
    invoke-virtual {v1, v11, v15, v2, v3}, Landroid/graphics/Path;->quadTo(FFFF)V

    .line 368
    .line 369
    .line 370
    aget v2, v25, v30

    .line 371
    .line 372
    aget v3, v25, v4

    .line 373
    .line 374
    move-object v0, v9

    .line 375
    move v6, v11

    .line 376
    move v7, v15

    .line 377
    goto/16 :goto_6

    .line 378
    .line 379
    :cond_a
    move-object/from16 v25, v3

    .line 380
    .line 381
    move/from16 v30, v4

    .line 382
    .line 383
    const/16 v5, 0x63

    .line 384
    .line 385
    if-eq v2, v5, :cond_b

    .line 386
    .line 387
    if-eq v2, v14, :cond_b

    .line 388
    .line 389
    const/16 v5, 0x43

    .line 390
    .line 391
    if-eq v2, v5, :cond_b

    .line 392
    .line 393
    const/16 v5, 0x53

    .line 394
    .line 395
    if-eq v2, v5, :cond_b

    .line 396
    .line 397
    :goto_d
    move v2, v11

    .line 398
    move v3, v15

    .line 399
    goto :goto_e

    .line 400
    :cond_b
    mul-float v11, v11, v31

    .line 401
    .line 402
    sub-float/2addr v11, v6

    .line 403
    mul-float v15, v15, v31

    .line 404
    .line 405
    sub-float/2addr v15, v7

    .line 406
    goto :goto_d

    .line 407
    :goto_e
    aget v4, v25, v30

    .line 408
    .line 409
    add-int/lit8 v11, v30, 0x1

    .line 410
    .line 411
    aget v5, v25, v11

    .line 412
    .line 413
    add-int/lit8 v14, v30, 0x2

    .line 414
    .line 415
    aget v6, v25, v14

    .line 416
    .line 417
    add-int/lit8 v15, v30, 0x3

    .line 418
    .line 419
    aget v7, v25, v15

    .line 420
    .line 421
    invoke-virtual/range {v1 .. v7}, Landroid/graphics/Path;->cubicTo(FFFFFF)V

    .line 422
    .line 423
    .line 424
    aget v2, v25, v30

    .line 425
    .line 426
    aget v3, v25, v11

    .line 427
    .line 428
    aget v4, v25, v14

    .line 429
    .line 430
    aget v5, v25, v15

    .line 431
    .line 432
    move v6, v2

    .line 433
    move v7, v3

    .line 434
    move v2, v4

    .line 435
    move v3, v5

    .line 436
    :goto_f
    move v15, v8

    .line 437
    move-object v0, v9

    .line 438
    goto/16 :goto_7

    .line 439
    .line 440
    :cond_c
    move-object/from16 v25, v3

    .line 441
    .line 442
    move/from16 v30, v4

    .line 443
    .line 444
    aget v2, v25, v30

    .line 445
    .line 446
    add-int/lit8 v4, v30, 0x1

    .line 447
    .line 448
    aget v3, v25, v4

    .line 449
    .line 450
    if-lez v30, :cond_d

    .line 451
    .line 452
    invoke-virtual {v1, v2, v3}, Landroid/graphics/Path;->lineTo(FF)V

    .line 453
    .line 454
    .line 455
    goto :goto_f

    .line 456
    :cond_d
    invoke-virtual {v1, v2, v3}, Landroid/graphics/Path;->moveTo(FF)V

    .line 457
    .line 458
    .line 459
    move/from16 v23, v2

    .line 460
    .line 461
    move/from16 v24, v3

    .line 462
    .line 463
    goto :goto_f

    .line 464
    :cond_e
    move-object/from16 v25, v3

    .line 465
    .line 466
    move/from16 v30, v4

    .line 467
    .line 468
    aget v2, v25, v30

    .line 469
    .line 470
    add-int/lit8 v4, v30, 0x1

    .line 471
    .line 472
    aget v3, v25, v4

    .line 473
    .line 474
    invoke-virtual {v1, v2, v3}, Landroid/graphics/Path;->lineTo(FF)V

    .line 475
    .line 476
    .line 477
    aget v2, v25, v30

    .line 478
    .line 479
    aget v3, v25, v4

    .line 480
    .line 481
    goto :goto_f

    .line 482
    :cond_f
    move-object/from16 v25, v3

    .line 483
    .line 484
    move/from16 v30, v4

    .line 485
    .line 486
    aget v2, v25, v30

    .line 487
    .line 488
    const/4 v3, 0x0

    .line 489
    invoke-virtual {v1, v3, v2}, Landroid/graphics/Path;->rLineTo(FF)V

    .line 490
    .line 491
    .line 492
    aget v2, v25, v30

    .line 493
    .line 494
    goto/16 :goto_c

    .line 495
    .line 496
    :cond_10
    move-object/from16 v25, v3

    .line 497
    .line 498
    move/from16 v30, v4

    .line 499
    .line 500
    aget v2, v25, v30

    .line 501
    .line 502
    add-int/lit8 v4, v30, 0x1

    .line 503
    .line 504
    aget v3, v25, v4

    .line 505
    .line 506
    add-int/lit8 v5, v30, 0x2

    .line 507
    .line 508
    aget v6, v25, v5

    .line 509
    .line 510
    add-int/lit8 v7, v30, 0x3

    .line 511
    .line 512
    aget v14, v25, v7

    .line 513
    .line 514
    invoke-virtual {v1, v2, v3, v6, v14}, Landroid/graphics/Path;->rQuadTo(FFFF)V

    .line 515
    .line 516
    .line 517
    aget v2, v25, v30

    .line 518
    .line 519
    add-float/2addr v2, v11

    .line 520
    aget v3, v25, v4

    .line 521
    .line 522
    add-float/2addr v3, v15

    .line 523
    aget v4, v25, v5

    .line 524
    .line 525
    add-float/2addr v11, v4

    .line 526
    aget v4, v25, v7

    .line 527
    .line 528
    goto/16 :goto_b

    .line 529
    .line 530
    :cond_11
    move-object/from16 v25, v3

    .line 531
    .line 532
    move/from16 v30, v4

    .line 533
    .line 534
    aget v2, v25, v30

    .line 535
    .line 536
    const/4 v3, 0x0

    .line 537
    invoke-virtual {v1, v2, v3}, Landroid/graphics/Path;->rLineTo(FF)V

    .line 538
    .line 539
    .line 540
    aget v2, v25, v30

    .line 541
    .line 542
    add-float/2addr v11, v2

    .line 543
    goto/16 :goto_4

    .line 544
    .line 545
    :cond_12
    move-object/from16 v25, v3

    .line 546
    .line 547
    move/from16 v30, v4

    .line 548
    .line 549
    aget v2, v25, v30

    .line 550
    .line 551
    add-int/lit8 v4, v30, 0x1

    .line 552
    .line 553
    aget v3, v25, v4

    .line 554
    .line 555
    add-int/lit8 v14, v30, 0x2

    .line 556
    .line 557
    aget v4, v25, v14

    .line 558
    .line 559
    add-int/lit8 v26, v30, 0x3

    .line 560
    .line 561
    aget v5, v25, v26

    .line 562
    .line 563
    add-int/lit8 v27, v30, 0x4

    .line 564
    .line 565
    aget v6, v25, v27

    .line 566
    .line 567
    add-int/lit8 v28, v30, 0x5

    .line 568
    .line 569
    aget v7, v25, v28

    .line 570
    .line 571
    invoke-virtual/range {v1 .. v7}, Landroid/graphics/Path;->rCubicTo(FFFFFF)V

    .line 572
    .line 573
    .line 574
    aget v1, v25, v14

    .line 575
    .line 576
    add-float/2addr v1, v11

    .line 577
    aget v2, v25, v26

    .line 578
    .line 579
    add-float/2addr v2, v15

    .line 580
    aget v3, v25, v27

    .line 581
    .line 582
    add-float/2addr v11, v3

    .line 583
    aget v3, v25, v28

    .line 584
    .line 585
    add-float/2addr v15, v3

    .line 586
    move v6, v1

    .line 587
    move v7, v2

    .line 588
    goto/16 :goto_4

    .line 589
    .line 590
    :cond_13
    move-object/from16 v25, v3

    .line 591
    .line 592
    move/from16 v30, v4

    .line 593
    .line 594
    add-int/lit8 v14, v30, 0x5

    .line 595
    .line 596
    aget v1, v25, v14

    .line 597
    .line 598
    add-float v4, v1, v11

    .line 599
    .line 600
    add-int/lit8 v27, v30, 0x6

    .line 601
    .line 602
    aget v1, v25, v27

    .line 603
    .line 604
    add-float v5, v1, v15

    .line 605
    .line 606
    aget v6, v25, v30

    .line 607
    .line 608
    add-int/lit8 v1, v30, 0x1

    .line 609
    .line 610
    aget v7, v25, v1

    .line 611
    .line 612
    add-int/lit8 v1, v30, 0x2

    .line 613
    .line 614
    aget v1, v25, v1

    .line 615
    .line 616
    add-int/lit8 v2, v30, 0x3

    .line 617
    .line 618
    aget v2, v25, v2

    .line 619
    .line 620
    const/16 v26, 0x0

    .line 621
    .line 622
    cmpl-float v2, v2, v26

    .line 623
    .line 624
    if-eqz v2, :cond_14

    .line 625
    .line 626
    move-object v2, v9

    .line 627
    move/from16 v9, v16

    .line 628
    .line 629
    goto :goto_10

    .line 630
    :cond_14
    move-object v2, v9

    .line 631
    move/from16 v9, v21

    .line 632
    .line 633
    :goto_10
    add-int/lit8 v3, v30, 0x4

    .line 634
    .line 635
    aget v3, v25, v3

    .line 636
    .line 637
    cmpl-float v3, v3, v26

    .line 638
    .line 639
    move-object v0, v2

    .line 640
    move v2, v11

    .line 641
    move v11, v10

    .line 642
    if-eqz v3, :cond_15

    .line 643
    .line 644
    move/from16 v10, v16

    .line 645
    .line 646
    :goto_11
    move v3, v15

    .line 647
    move v15, v8

    .line 648
    move v8, v1

    .line 649
    move-object/from16 v1, p1

    .line 650
    .line 651
    goto :goto_12

    .line 652
    :cond_15
    move/from16 v10, v21

    .line 653
    .line 654
    goto :goto_11

    .line 655
    :goto_12
    invoke-static/range {v1 .. v10}, Lt12;->a(Landroid/graphics/Path;FFFFFFFZZ)V

    .line 656
    .line 657
    .line 658
    aget v4, v25, v14

    .line 659
    .line 660
    add-float/2addr v2, v4

    .line 661
    aget v4, v25, v27

    .line 662
    .line 663
    add-float/2addr v3, v4

    .line 664
    move v6, v2

    .line 665
    move v7, v3

    .line 666
    goto/16 :goto_16

    .line 667
    .line 668
    :cond_16
    move-object/from16 v25, v3

    .line 669
    .line 670
    move/from16 v30, v4

    .line 671
    .line 672
    move v15, v8

    .line 673
    move-object v0, v9

    .line 674
    move v2, v11

    .line 675
    move v11, v10

    .line 676
    aget v3, v25, v30

    .line 677
    .line 678
    invoke-virtual {v1, v2, v3}, Landroid/graphics/Path;->lineTo(FF)V

    .line 679
    .line 680
    .line 681
    aget v3, v25, v30

    .line 682
    .line 683
    goto/16 :goto_16

    .line 684
    .line 685
    :cond_17
    move-object/from16 v25, v3

    .line 686
    .line 687
    move/from16 v30, v4

    .line 688
    .line 689
    move v15, v8

    .line 690
    move-object v0, v9

    .line 691
    move v11, v10

    .line 692
    aget v2, v25, v30

    .line 693
    .line 694
    add-int/lit8 v4, v30, 0x1

    .line 695
    .line 696
    aget v3, v25, v4

    .line 697
    .line 698
    add-int/lit8 v5, v30, 0x2

    .line 699
    .line 700
    aget v6, v25, v5

    .line 701
    .line 702
    add-int/lit8 v7, v30, 0x3

    .line 703
    .line 704
    aget v8, v25, v7

    .line 705
    .line 706
    invoke-virtual {v1, v2, v3, v6, v8}, Landroid/graphics/Path;->quadTo(FFFF)V

    .line 707
    .line 708
    .line 709
    aget v2, v25, v30

    .line 710
    .line 711
    aget v3, v25, v4

    .line 712
    .line 713
    aget v4, v25, v5

    .line 714
    .line 715
    aget v5, v25, v7

    .line 716
    .line 717
    move v6, v2

    .line 718
    move v7, v3

    .line 719
    move v2, v4

    .line 720
    move v3, v5

    .line 721
    goto/16 :goto_16

    .line 722
    .line 723
    :cond_18
    move-object/from16 v25, v3

    .line 724
    .line 725
    move/from16 v30, v4

    .line 726
    .line 727
    move-object v0, v9

    .line 728
    move v11, v10

    .line 729
    move v3, v15

    .line 730
    move v15, v8

    .line 731
    aget v2, v25, v30

    .line 732
    .line 733
    invoke-virtual {v1, v2, v3}, Landroid/graphics/Path;->lineTo(FF)V

    .line 734
    .line 735
    .line 736
    aget v2, v25, v30

    .line 737
    .line 738
    goto/16 :goto_16

    .line 739
    .line 740
    :cond_19
    move-object/from16 v25, v3

    .line 741
    .line 742
    move/from16 v30, v4

    .line 743
    .line 744
    move v15, v8

    .line 745
    move-object v0, v9

    .line 746
    move v11, v10

    .line 747
    aget v2, v25, v30

    .line 748
    .line 749
    add-int/lit8 v4, v30, 0x1

    .line 750
    .line 751
    aget v3, v25, v4

    .line 752
    .line 753
    add-int/lit8 v8, v30, 0x2

    .line 754
    .line 755
    aget v4, v25, v8

    .line 756
    .line 757
    add-int/lit8 v9, v30, 0x3

    .line 758
    .line 759
    aget v5, v25, v9

    .line 760
    .line 761
    add-int/lit8 v10, v30, 0x4

    .line 762
    .line 763
    aget v6, v25, v10

    .line 764
    .line 765
    add-int/lit8 v14, v30, 0x5

    .line 766
    .line 767
    aget v7, v25, v14

    .line 768
    .line 769
    invoke-virtual/range {v1 .. v7}, Landroid/graphics/Path;->cubicTo(FFFFFF)V

    .line 770
    .line 771
    .line 772
    aget v1, v25, v10

    .line 773
    .line 774
    aget v2, v25, v14

    .line 775
    .line 776
    aget v3, v25, v8

    .line 777
    .line 778
    aget v4, v25, v9

    .line 779
    .line 780
    move v6, v3

    .line 781
    move v7, v4

    .line 782
    move v3, v2

    .line 783
    move v2, v1

    .line 784
    goto :goto_16

    .line 785
    :cond_1a
    move-object/from16 v25, v3

    .line 786
    .line 787
    move/from16 v30, v4

    .line 788
    .line 789
    move-object v0, v9

    .line 790
    move v2, v11

    .line 791
    move v3, v15

    .line 792
    move v15, v8

    .line 793
    move v11, v10

    .line 794
    add-int/lit8 v14, v30, 0x5

    .line 795
    .line 796
    aget v4, v25, v14

    .line 797
    .line 798
    add-int/lit8 v27, v30, 0x6

    .line 799
    .line 800
    aget v5, v25, v27

    .line 801
    .line 802
    aget v6, v25, v30

    .line 803
    .line 804
    add-int/lit8 v1, v30, 0x1

    .line 805
    .line 806
    aget v7, v25, v1

    .line 807
    .line 808
    add-int/lit8 v1, v30, 0x2

    .line 809
    .line 810
    aget v8, v25, v1

    .line 811
    .line 812
    add-int/lit8 v1, v30, 0x3

    .line 813
    .line 814
    aget v1, v25, v1

    .line 815
    .line 816
    const/16 v26, 0x0

    .line 817
    .line 818
    cmpl-float v1, v1, v26

    .line 819
    .line 820
    if-eqz v1, :cond_1b

    .line 821
    .line 822
    move/from16 v9, v16

    .line 823
    .line 824
    goto :goto_13

    .line 825
    :cond_1b
    move/from16 v9, v21

    .line 826
    .line 827
    :goto_13
    add-int/lit8 v1, v30, 0x4

    .line 828
    .line 829
    aget v1, v25, v1

    .line 830
    .line 831
    cmpl-float v1, v1, v26

    .line 832
    .line 833
    if-eqz v1, :cond_1c

    .line 834
    .line 835
    move/from16 v10, v16

    .line 836
    .line 837
    :goto_14
    move-object/from16 v1, p1

    .line 838
    .line 839
    goto :goto_15

    .line 840
    :cond_1c
    move/from16 v10, v21

    .line 841
    .line 842
    goto :goto_14

    .line 843
    :goto_15
    invoke-static/range {v1 .. v10}, Lt12;->a(Landroid/graphics/Path;FFFFFFFZZ)V

    .line 844
    .line 845
    .line 846
    aget v1, v25, v14

    .line 847
    .line 848
    aget v2, v25, v27

    .line 849
    .line 850
    move v6, v1

    .line 851
    move v3, v2

    .line 852
    move v7, v3

    .line 853
    move v2, v6

    .line 854
    :goto_16
    add-int v4, v30, v22

    .line 855
    .line 856
    move-object/from16 v1, p1

    .line 857
    .line 858
    move-object v9, v0

    .line 859
    move v10, v11

    .line 860
    move v8, v15

    .line 861
    move v11, v2

    .line 862
    move v15, v3

    .line 863
    move v2, v10

    .line 864
    move-object/from16 v3, v25

    .line 865
    .line 866
    goto/16 :goto_3

    .line 867
    .line 868
    :cond_1d
    move-object v0, v9

    .line 869
    move v2, v11

    .line 870
    move v3, v15

    .line 871
    move v15, v8

    .line 872
    aput v2, v12, v21

    .line 873
    .line 874
    aput v3, v12, v16

    .line 875
    .line 876
    aput v6, v12, v17

    .line 877
    .line 878
    aput v7, v12, v18

    .line 879
    .line 880
    aput v23, v12, v19

    .line 881
    .line 882
    aput v24, v12, v20

    .line 883
    .line 884
    iget-char v2, v0, Lt12;->a:C

    .line 885
    .line 886
    add-int/lit8 v8, v15, 0x1

    .line 887
    .line 888
    move-object/from16 v0, p0

    .line 889
    .line 890
    move-object/from16 v1, p1

    .line 891
    .line 892
    move/from16 v15, v21

    .line 893
    .line 894
    goto/16 :goto_0

    .line 895
    .line 896
    :cond_1e
    return-void

    .line 897
    :sswitch_data_0
    .sparse-switch
        0x41 -> :sswitch_4
        0x43 -> :sswitch_3
        0x48 -> :sswitch_2
        0x51 -> :sswitch_1
        0x53 -> :sswitch_1
        0x56 -> :sswitch_2
        0x5a -> :sswitch_0
        0x61 -> :sswitch_4
        0x63 -> :sswitch_3
        0x68 -> :sswitch_2
        0x71 -> :sswitch_1
        0x73 -> :sswitch_1
        0x76 -> :sswitch_2
        0x7a -> :sswitch_0
    .end sparse-switch
.end method
