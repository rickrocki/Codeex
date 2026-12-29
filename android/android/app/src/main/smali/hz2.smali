.class public final Lhz2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/view/ViewTreeObserver$OnPreDrawListener;
.implements Landroid/view/View$OnAttachStateChangeListener;


# instance fields
.field public W:Lez2;

.field public X:Landroid/view/ViewGroup;


# virtual methods
.method public final onPreDraw()Z
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-object v1, v0, Lhz2;->W:Lez2;

    .line 4
    .line 5
    iget-object v2, v0, Lhz2;->X:Landroid/view/ViewGroup;

    .line 6
    .line 7
    invoke-virtual {v2}, Landroid/view/View;->getViewTreeObserver()Landroid/view/ViewTreeObserver;

    .line 8
    .line 9
    .line 10
    move-result-object v3

    .line 11
    invoke-virtual {v3, v0}, Landroid/view/ViewTreeObserver;->removeOnPreDrawListener(Landroid/view/ViewTreeObserver$OnPreDrawListener;)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {v2, v0}, Landroid/view/View;->removeOnAttachStateChangeListener(Landroid/view/View$OnAttachStateChangeListener;)V

    .line 15
    .line 16
    .line 17
    sget-object v3, Liz2;->c:Ljava/util/ArrayList;

    .line 18
    .line 19
    invoke-virtual {v3, v2}, Ljava/util/ArrayList;->remove(Ljava/lang/Object;)Z

    .line 20
    .line 21
    .line 22
    move-result v3

    .line 23
    const/4 v6, 0x1

    .line 24
    if-nez v3, :cond_0

    .line 25
    .line 26
    move v10, v6

    .line 27
    goto/16 :goto_e

    .line 28
    .line 29
    :cond_0
    invoke-static {}, Liz2;->a()Lya;

    .line 30
    .line 31
    .line 32
    move-result-object v3

    .line 33
    invoke-virtual {v3, v2}, Lsm2;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object v4

    .line 37
    check-cast v4, Ljava/util/ArrayList;

    .line 38
    .line 39
    if-nez v4, :cond_2

    .line 40
    .line 41
    new-instance v4, Ljava/util/ArrayList;

    .line 42
    .line 43
    invoke-direct {v4}, Ljava/util/ArrayList;-><init>()V

    .line 44
    .line 45
    .line 46
    invoke-virtual {v3, v2, v4}, Lsm2;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    :cond_1
    const/4 v7, 0x0

    .line 50
    goto :goto_0

    .line 51
    :cond_2
    invoke-virtual {v4}, Ljava/util/ArrayList;->size()I

    .line 52
    .line 53
    .line 54
    move-result v7

    .line 55
    if-lez v7, :cond_1

    .line 56
    .line 57
    new-instance v7, Ljava/util/ArrayList;

    .line 58
    .line 59
    invoke-direct {v7, v4}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 60
    .line 61
    .line 62
    :goto_0
    invoke-virtual {v4, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 63
    .line 64
    .line 65
    new-instance v4, Lgz2;

    .line 66
    .line 67
    invoke-direct {v4, v0, v3}, Lgz2;-><init>(Lhz2;Lya;)V

    .line 68
    .line 69
    .line 70
    invoke-virtual {v1, v4}, Lez2;->a(Ldz2;)V

    .line 71
    .line 72
    .line 73
    const/4 v8, 0x0

    .line 74
    invoke-virtual {v1, v2, v8}, Lez2;->i(Landroid/view/ViewGroup;Z)V

    .line 75
    .line 76
    .line 77
    if-eqz v7, :cond_3

    .line 78
    .line 79
    invoke-virtual {v7}, Ljava/util/ArrayList;->size()I

    .line 80
    .line 81
    .line 82
    move-result v0

    .line 83
    move v3, v8

    .line 84
    :goto_1
    if-ge v3, v0, :cond_3

    .line 85
    .line 86
    invoke-virtual {v7, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 87
    .line 88
    .line 89
    move-result-object v4

    .line 90
    add-int/lit8 v3, v3, 0x1

    .line 91
    .line 92
    check-cast v4, Lez2;

    .line 93
    .line 94
    invoke-virtual {v4, v2}, Lez2;->C(Landroid/view/View;)V

    .line 95
    .line 96
    .line 97
    goto :goto_1

    .line 98
    :cond_3
    new-instance v0, Ljava/util/ArrayList;

    .line 99
    .line 100
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 101
    .line 102
    .line 103
    iput-object v0, v1, Lez2;->e0:Ljava/util/ArrayList;

    .line 104
    .line 105
    new-instance v0, Ljava/util/ArrayList;

    .line 106
    .line 107
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 108
    .line 109
    .line 110
    iput-object v0, v1, Lez2;->f0:Ljava/util/ArrayList;

    .line 111
    .line 112
    iget-object v0, v1, Lez2;->a0:Lpe;

    .line 113
    .line 114
    iget-object v3, v1, Lez2;->b0:Lpe;

    .line 115
    .line 116
    new-instance v4, Lya;

    .line 117
    .line 118
    iget-object v7, v0, Lpe;->W:Ljava/lang/Object;

    .line 119
    .line 120
    check-cast v7, Lya;

    .line 121
    .line 122
    invoke-direct {v4, v7}, Lsm2;-><init>(Lsm2;)V

    .line 123
    .line 124
    .line 125
    new-instance v7, Lya;

    .line 126
    .line 127
    iget-object v9, v3, Lpe;->W:Ljava/lang/Object;

    .line 128
    .line 129
    check-cast v9, Lya;

    .line 130
    .line 131
    invoke-direct {v7, v9}, Lsm2;-><init>(Lsm2;)V

    .line 132
    .line 133
    .line 134
    move v9, v8

    .line 135
    :goto_2
    iget-object v10, v1, Lez2;->d0:[I

    .line 136
    .line 137
    array-length v11, v10

    .line 138
    const/4 v12, 0x2

    .line 139
    if-ge v9, v11, :cond_f

    .line 140
    .line 141
    aget v10, v10, v9

    .line 142
    .line 143
    if-eq v10, v6, :cond_c

    .line 144
    .line 145
    if-eq v10, v12, :cond_a

    .line 146
    .line 147
    const/4 v11, 0x3

    .line 148
    if-eq v10, v11, :cond_8

    .line 149
    .line 150
    const/4 v11, 0x4

    .line 151
    if-ne v10, v11, :cond_7

    .line 152
    .line 153
    iget-object v10, v0, Lpe;->Y:Ljava/lang/Object;

    .line 154
    .line 155
    check-cast v10, Lio1;

    .line 156
    .line 157
    iget-object v11, v3, Lpe;->Y:Ljava/lang/Object;

    .line 158
    .line 159
    check-cast v11, Lio1;

    .line 160
    .line 161
    invoke-virtual {v10}, Lio1;->e()I

    .line 162
    .line 163
    .line 164
    move-result v12

    .line 165
    move v13, v8

    .line 166
    :goto_3
    if-ge v13, v12, :cond_7

    .line 167
    .line 168
    invoke-virtual {v10, v13}, Lio1;->f(I)Ljava/lang/Object;

    .line 169
    .line 170
    .line 171
    move-result-object v14

    .line 172
    check-cast v14, Landroid/view/View;

    .line 173
    .line 174
    if-eqz v14, :cond_5

    .line 175
    .line 176
    invoke-virtual {v1, v14}, Lez2;->w(Landroid/view/View;)Z

    .line 177
    .line 178
    .line 179
    move-result v15

    .line 180
    if-eqz v15, :cond_5

    .line 181
    .line 182
    move v15, v9

    .line 183
    invoke-virtual {v10, v13}, Lio1;->c(I)J

    .line 184
    .line 185
    .line 186
    move-result-wide v8

    .line 187
    invoke-virtual {v11, v8, v9}, Lio1;->b(J)Ljava/lang/Object;

    .line 188
    .line 189
    .line 190
    move-result-object v8

    .line 191
    check-cast v8, Landroid/view/View;

    .line 192
    .line 193
    if-eqz v8, :cond_4

    .line 194
    .line 195
    invoke-virtual {v1, v8}, Lez2;->w(Landroid/view/View;)Z

    .line 196
    .line 197
    .line 198
    move-result v9

    .line 199
    if-eqz v9, :cond_4

    .line 200
    .line 201
    invoke-virtual {v4, v14}, Lsm2;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 202
    .line 203
    .line 204
    move-result-object v9

    .line 205
    check-cast v9, Lmz2;

    .line 206
    .line 207
    invoke-virtual {v7, v8}, Lsm2;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 208
    .line 209
    .line 210
    move-result-object v16

    .line 211
    move/from16 v17, v6

    .line 212
    .line 213
    move-object/from16 v6, v16

    .line 214
    .line 215
    check-cast v6, Lmz2;

    .line 216
    .line 217
    if-eqz v9, :cond_6

    .line 218
    .line 219
    if-eqz v6, :cond_6

    .line 220
    .line 221
    iget-object v5, v1, Lez2;->e0:Ljava/util/ArrayList;

    .line 222
    .line 223
    invoke-virtual {v5, v9}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 224
    .line 225
    .line 226
    iget-object v5, v1, Lez2;->f0:Ljava/util/ArrayList;

    .line 227
    .line 228
    invoke-virtual {v5, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 229
    .line 230
    .line 231
    invoke-virtual {v4, v14}, Lsm2;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 232
    .line 233
    .line 234
    invoke-virtual {v7, v8}, Lsm2;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 235
    .line 236
    .line 237
    goto :goto_4

    .line 238
    :cond_4
    move/from16 v17, v6

    .line 239
    .line 240
    goto :goto_4

    .line 241
    :cond_5
    move/from16 v17, v6

    .line 242
    .line 243
    move v15, v9

    .line 244
    :cond_6
    :goto_4
    add-int/lit8 v13, v13, 0x1

    .line 245
    .line 246
    move v9, v15

    .line 247
    move/from16 v6, v17

    .line 248
    .line 249
    goto :goto_3

    .line 250
    :cond_7
    move/from16 v17, v6

    .line 251
    .line 252
    move v15, v9

    .line 253
    goto/16 :goto_8

    .line 254
    .line 255
    :cond_8
    move/from16 v17, v6

    .line 256
    .line 257
    move v15, v9

    .line 258
    iget-object v5, v0, Lpe;->X:Ljava/lang/Object;

    .line 259
    .line 260
    check-cast v5, Landroid/util/SparseArray;

    .line 261
    .line 262
    iget-object v6, v3, Lpe;->X:Ljava/lang/Object;

    .line 263
    .line 264
    check-cast v6, Landroid/util/SparseArray;

    .line 265
    .line 266
    invoke-virtual {v5}, Landroid/util/SparseArray;->size()I

    .line 267
    .line 268
    .line 269
    move-result v8

    .line 270
    const/4 v9, 0x0

    .line 271
    :goto_5
    if-ge v9, v8, :cond_e

    .line 272
    .line 273
    invoke-virtual {v5, v9}, Landroid/util/SparseArray;->valueAt(I)Ljava/lang/Object;

    .line 274
    .line 275
    .line 276
    move-result-object v10

    .line 277
    check-cast v10, Landroid/view/View;

    .line 278
    .line 279
    if-eqz v10, :cond_9

    .line 280
    .line 281
    invoke-virtual {v1, v10}, Lez2;->w(Landroid/view/View;)Z

    .line 282
    .line 283
    .line 284
    move-result v11

    .line 285
    if-eqz v11, :cond_9

    .line 286
    .line 287
    invoke-virtual {v5, v9}, Landroid/util/SparseArray;->keyAt(I)I

    .line 288
    .line 289
    .line 290
    move-result v11

    .line 291
    invoke-virtual {v6, v11}, Landroid/util/SparseArray;->get(I)Ljava/lang/Object;

    .line 292
    .line 293
    .line 294
    move-result-object v11

    .line 295
    check-cast v11, Landroid/view/View;

    .line 296
    .line 297
    if-eqz v11, :cond_9

    .line 298
    .line 299
    invoke-virtual {v1, v11}, Lez2;->w(Landroid/view/View;)Z

    .line 300
    .line 301
    .line 302
    move-result v12

    .line 303
    if-eqz v12, :cond_9

    .line 304
    .line 305
    invoke-virtual {v4, v10}, Lsm2;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 306
    .line 307
    .line 308
    move-result-object v12

    .line 309
    check-cast v12, Lmz2;

    .line 310
    .line 311
    invoke-virtual {v7, v11}, Lsm2;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 312
    .line 313
    .line 314
    move-result-object v13

    .line 315
    check-cast v13, Lmz2;

    .line 316
    .line 317
    if-eqz v12, :cond_9

    .line 318
    .line 319
    if-eqz v13, :cond_9

    .line 320
    .line 321
    iget-object v14, v1, Lez2;->e0:Ljava/util/ArrayList;

    .line 322
    .line 323
    invoke-virtual {v14, v12}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 324
    .line 325
    .line 326
    iget-object v12, v1, Lez2;->f0:Ljava/util/ArrayList;

    .line 327
    .line 328
    invoke-virtual {v12, v13}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 329
    .line 330
    .line 331
    invoke-virtual {v4, v10}, Lsm2;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 332
    .line 333
    .line 334
    invoke-virtual {v7, v11}, Lsm2;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 335
    .line 336
    .line 337
    :cond_9
    add-int/lit8 v9, v9, 0x1

    .line 338
    .line 339
    goto :goto_5

    .line 340
    :cond_a
    move/from16 v17, v6

    .line 341
    .line 342
    move v15, v9

    .line 343
    iget-object v5, v0, Lpe;->Z:Ljava/lang/Object;

    .line 344
    .line 345
    check-cast v5, Lya;

    .line 346
    .line 347
    iget-object v6, v3, Lpe;->Z:Ljava/lang/Object;

    .line 348
    .line 349
    check-cast v6, Lya;

    .line 350
    .line 351
    iget v8, v5, Lsm2;->Y:I

    .line 352
    .line 353
    const/4 v9, 0x0

    .line 354
    :goto_6
    if-ge v9, v8, :cond_e

    .line 355
    .line 356
    invoke-virtual {v5, v9}, Lsm2;->j(I)Ljava/lang/Object;

    .line 357
    .line 358
    .line 359
    move-result-object v10

    .line 360
    check-cast v10, Landroid/view/View;

    .line 361
    .line 362
    if-eqz v10, :cond_b

    .line 363
    .line 364
    invoke-virtual {v1, v10}, Lez2;->w(Landroid/view/View;)Z

    .line 365
    .line 366
    .line 367
    move-result v11

    .line 368
    if-eqz v11, :cond_b

    .line 369
    .line 370
    invoke-virtual {v5, v9}, Lsm2;->g(I)Ljava/lang/Object;

    .line 371
    .line 372
    .line 373
    move-result-object v11

    .line 374
    check-cast v11, Ljava/lang/String;

    .line 375
    .line 376
    invoke-virtual {v6, v11}, Lsm2;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 377
    .line 378
    .line 379
    move-result-object v11

    .line 380
    check-cast v11, Landroid/view/View;

    .line 381
    .line 382
    if-eqz v11, :cond_b

    .line 383
    .line 384
    invoke-virtual {v1, v11}, Lez2;->w(Landroid/view/View;)Z

    .line 385
    .line 386
    .line 387
    move-result v12

    .line 388
    if-eqz v12, :cond_b

    .line 389
    .line 390
    invoke-virtual {v4, v10}, Lsm2;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 391
    .line 392
    .line 393
    move-result-object v12

    .line 394
    check-cast v12, Lmz2;

    .line 395
    .line 396
    invoke-virtual {v7, v11}, Lsm2;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 397
    .line 398
    .line 399
    move-result-object v13

    .line 400
    check-cast v13, Lmz2;

    .line 401
    .line 402
    if-eqz v12, :cond_b

    .line 403
    .line 404
    if-eqz v13, :cond_b

    .line 405
    .line 406
    iget-object v14, v1, Lez2;->e0:Ljava/util/ArrayList;

    .line 407
    .line 408
    invoke-virtual {v14, v12}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 409
    .line 410
    .line 411
    iget-object v12, v1, Lez2;->f0:Ljava/util/ArrayList;

    .line 412
    .line 413
    invoke-virtual {v12, v13}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 414
    .line 415
    .line 416
    invoke-virtual {v4, v10}, Lsm2;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 417
    .line 418
    .line 419
    invoke-virtual {v7, v11}, Lsm2;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 420
    .line 421
    .line 422
    :cond_b
    add-int/lit8 v9, v9, 0x1

    .line 423
    .line 424
    goto :goto_6

    .line 425
    :cond_c
    move/from16 v17, v6

    .line 426
    .line 427
    move v15, v9

    .line 428
    iget v5, v4, Lsm2;->Y:I

    .line 429
    .line 430
    add-int/lit8 v5, v5, -0x1

    .line 431
    .line 432
    :goto_7
    if-ltz v5, :cond_e

    .line 433
    .line 434
    invoke-virtual {v4, v5}, Lsm2;->g(I)Ljava/lang/Object;

    .line 435
    .line 436
    .line 437
    move-result-object v6

    .line 438
    check-cast v6, Landroid/view/View;

    .line 439
    .line 440
    if-eqz v6, :cond_d

    .line 441
    .line 442
    invoke-virtual {v1, v6}, Lez2;->w(Landroid/view/View;)Z

    .line 443
    .line 444
    .line 445
    move-result v8

    .line 446
    if-eqz v8, :cond_d

    .line 447
    .line 448
    invoke-virtual {v7, v6}, Lsm2;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 449
    .line 450
    .line 451
    move-result-object v6

    .line 452
    check-cast v6, Lmz2;

    .line 453
    .line 454
    if-eqz v6, :cond_d

    .line 455
    .line 456
    iget-object v8, v6, Lmz2;->b:Landroid/view/View;

    .line 457
    .line 458
    invoke-virtual {v1, v8}, Lez2;->w(Landroid/view/View;)Z

    .line 459
    .line 460
    .line 461
    move-result v8

    .line 462
    if-eqz v8, :cond_d

    .line 463
    .line 464
    invoke-virtual {v4, v5}, Lsm2;->h(I)Ljava/lang/Object;

    .line 465
    .line 466
    .line 467
    move-result-object v8

    .line 468
    check-cast v8, Lmz2;

    .line 469
    .line 470
    iget-object v9, v1, Lez2;->e0:Ljava/util/ArrayList;

    .line 471
    .line 472
    invoke-virtual {v9, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 473
    .line 474
    .line 475
    iget-object v8, v1, Lez2;->f0:Ljava/util/ArrayList;

    .line 476
    .line 477
    invoke-virtual {v8, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 478
    .line 479
    .line 480
    :cond_d
    add-int/lit8 v5, v5, -0x1

    .line 481
    .line 482
    goto :goto_7

    .line 483
    :cond_e
    :goto_8
    add-int/lit8 v9, v15, 0x1

    .line 484
    .line 485
    move/from16 v6, v17

    .line 486
    .line 487
    const/4 v8, 0x0

    .line 488
    goto/16 :goto_2

    .line 489
    .line 490
    :cond_f
    move/from16 v17, v6

    .line 491
    .line 492
    const/4 v0, 0x0

    .line 493
    :goto_9
    iget v3, v4, Lsm2;->Y:I

    .line 494
    .line 495
    if-ge v0, v3, :cond_11

    .line 496
    .line 497
    invoke-virtual {v4, v0}, Lsm2;->j(I)Ljava/lang/Object;

    .line 498
    .line 499
    .line 500
    move-result-object v3

    .line 501
    check-cast v3, Lmz2;

    .line 502
    .line 503
    iget-object v5, v3, Lmz2;->b:Landroid/view/View;

    .line 504
    .line 505
    invoke-virtual {v1, v5}, Lez2;->w(Landroid/view/View;)Z

    .line 506
    .line 507
    .line 508
    move-result v5

    .line 509
    if-eqz v5, :cond_10

    .line 510
    .line 511
    iget-object v5, v1, Lez2;->e0:Ljava/util/ArrayList;

    .line 512
    .line 513
    invoke-virtual {v5, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 514
    .line 515
    .line 516
    iget-object v3, v1, Lez2;->f0:Ljava/util/ArrayList;

    .line 517
    .line 518
    const/4 v5, 0x0

    .line 519
    invoke-virtual {v3, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 520
    .line 521
    .line 522
    :cond_10
    add-int/lit8 v0, v0, 0x1

    .line 523
    .line 524
    goto :goto_9

    .line 525
    :cond_11
    const/4 v0, 0x0

    .line 526
    :goto_a
    iget v3, v7, Lsm2;->Y:I

    .line 527
    .line 528
    if-ge v0, v3, :cond_13

    .line 529
    .line 530
    invoke-virtual {v7, v0}, Lsm2;->j(I)Ljava/lang/Object;

    .line 531
    .line 532
    .line 533
    move-result-object v3

    .line 534
    check-cast v3, Lmz2;

    .line 535
    .line 536
    iget-object v4, v3, Lmz2;->b:Landroid/view/View;

    .line 537
    .line 538
    invoke-virtual {v1, v4}, Lez2;->w(Landroid/view/View;)Z

    .line 539
    .line 540
    .line 541
    move-result v4

    .line 542
    if-eqz v4, :cond_12

    .line 543
    .line 544
    iget-object v4, v1, Lez2;->f0:Ljava/util/ArrayList;

    .line 545
    .line 546
    invoke-virtual {v4, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 547
    .line 548
    .line 549
    iget-object v3, v1, Lez2;->e0:Ljava/util/ArrayList;

    .line 550
    .line 551
    const/4 v5, 0x0

    .line 552
    invoke-virtual {v3, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 553
    .line 554
    .line 555
    :cond_12
    add-int/lit8 v0, v0, 0x1

    .line 556
    .line 557
    goto :goto_a

    .line 558
    :cond_13
    invoke-static {}, Lez2;->q()Lya;

    .line 559
    .line 560
    .line 561
    move-result-object v0

    .line 562
    iget v3, v0, Lsm2;->Y:I

    .line 563
    .line 564
    invoke-virtual {v2}, Landroid/view/View;->getWindowId()Landroid/view/WindowId;

    .line 565
    .line 566
    .line 567
    move-result-object v4

    .line 568
    new-instance v5, Ljava/util/ArrayList;

    .line 569
    .line 570
    invoke-direct {v5}, Ljava/util/ArrayList;-><init>()V

    .line 571
    .line 572
    .line 573
    add-int/lit8 v3, v3, -0x1

    .line 574
    .line 575
    :goto_b
    if-ltz v3, :cond_19

    .line 576
    .line 577
    invoke-virtual {v0, v3}, Lsm2;->g(I)Ljava/lang/Object;

    .line 578
    .line 579
    .line 580
    move-result-object v6

    .line 581
    check-cast v6, Landroid/animation/Animator;

    .line 582
    .line 583
    if-eqz v6, :cond_18

    .line 584
    .line 585
    invoke-virtual {v0, v6}, Lsm2;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 586
    .line 587
    .line 588
    move-result-object v7

    .line 589
    check-cast v7, Laz2;

    .line 590
    .line 591
    if-eqz v7, :cond_18

    .line 592
    .line 593
    iget-object v8, v7, Laz2;->e:Lez2;

    .line 594
    .line 595
    iget-object v9, v7, Laz2;->a:Landroid/view/View;

    .line 596
    .line 597
    if-eqz v9, :cond_18

    .line 598
    .line 599
    iget-object v10, v7, Laz2;->d:Landroid/view/WindowId;

    .line 600
    .line 601
    invoke-virtual {v4, v10}, Landroid/view/WindowId;->equals(Ljava/lang/Object;)Z

    .line 602
    .line 603
    .line 604
    move-result v10

    .line 605
    if-eqz v10, :cond_18

    .line 606
    .line 607
    iget-object v7, v7, Laz2;->c:Lmz2;

    .line 608
    .line 609
    move/from16 v10, v17

    .line 610
    .line 611
    invoke-virtual {v1, v9, v10}, Lez2;->s(Landroid/view/View;Z)Lmz2;

    .line 612
    .line 613
    .line 614
    move-result-object v11

    .line 615
    invoke-virtual {v1, v9, v10}, Lez2;->o(Landroid/view/View;Z)Lmz2;

    .line 616
    .line 617
    .line 618
    move-result-object v13

    .line 619
    if-nez v11, :cond_14

    .line 620
    .line 621
    if-nez v13, :cond_14

    .line 622
    .line 623
    iget-object v10, v1, Lez2;->b0:Lpe;

    .line 624
    .line 625
    iget-object v10, v10, Lpe;->W:Ljava/lang/Object;

    .line 626
    .line 627
    check-cast v10, Lya;

    .line 628
    .line 629
    invoke-virtual {v10, v9}, Lsm2;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 630
    .line 631
    .line 632
    move-result-object v9

    .line 633
    move-object v13, v9

    .line 634
    check-cast v13, Lmz2;

    .line 635
    .line 636
    :cond_14
    if-nez v11, :cond_15

    .line 637
    .line 638
    if-eqz v13, :cond_18

    .line 639
    .line 640
    :cond_15
    invoke-virtual {v8, v7, v13}, Lez2;->v(Lmz2;Lmz2;)Z

    .line 641
    .line 642
    .line 643
    move-result v7

    .line 644
    if-eqz v7, :cond_18

    .line 645
    .line 646
    invoke-virtual {v8}, Lez2;->p()Lez2;

    .line 647
    .line 648
    .line 649
    move-result-object v7

    .line 650
    iget-object v9, v8, Lez2;->h0:Ljava/util/ArrayList;

    .line 651
    .line 652
    iget-object v7, v7, Lez2;->s0:Lcz2;

    .line 653
    .line 654
    if-eqz v7, :cond_16

    .line 655
    .line 656
    invoke-virtual {v6}, Landroid/animation/Animator;->cancel()V

    .line 657
    .line 658
    .line 659
    invoke-virtual {v9, v6}, Ljava/util/ArrayList;->remove(Ljava/lang/Object;)Z

    .line 660
    .line 661
    .line 662
    invoke-virtual {v0, v3}, Lsm2;->h(I)Ljava/lang/Object;

    .line 663
    .line 664
    .line 665
    invoke-virtual {v9}, Ljava/util/ArrayList;->size()I

    .line 666
    .line 667
    .line 668
    move-result v6

    .line 669
    if-nez v6, :cond_18

    .line 670
    .line 671
    invoke-virtual {v5, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 672
    .line 673
    .line 674
    goto :goto_c

    .line 675
    :cond_16
    invoke-virtual {v6}, Landroid/animation/Animator;->isRunning()Z

    .line 676
    .line 677
    .line 678
    move-result v7

    .line 679
    if-nez v7, :cond_17

    .line 680
    .line 681
    invoke-virtual {v6}, Landroid/animation/Animator;->isStarted()Z

    .line 682
    .line 683
    .line 684
    move-result v7

    .line 685
    if-nez v7, :cond_17

    .line 686
    .line 687
    invoke-virtual {v0, v3}, Lsm2;->h(I)Ljava/lang/Object;

    .line 688
    .line 689
    .line 690
    goto :goto_c

    .line 691
    :cond_17
    invoke-virtual {v6}, Landroid/animation/Animator;->cancel()V

    .line 692
    .line 693
    .line 694
    :cond_18
    :goto_c
    add-int/lit8 v3, v3, -0x1

    .line 695
    .line 696
    const/16 v17, 0x1

    .line 697
    .line 698
    goto :goto_b

    .line 699
    :cond_19
    const/4 v0, 0x0

    .line 700
    :goto_d
    invoke-virtual {v5}, Ljava/util/ArrayList;->size()I

    .line 701
    .line 702
    .line 703
    move-result v3

    .line 704
    if-ge v0, v3, :cond_1b

    .line 705
    .line 706
    invoke-virtual {v5, v0}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 707
    .line 708
    .line 709
    move-result-object v3

    .line 710
    check-cast v3, Lez2;

    .line 711
    .line 712
    sget-object v4, Lyt2;->d:Lyt2;

    .line 713
    .line 714
    const/4 v6, 0x0

    .line 715
    invoke-virtual {v3, v3, v4, v6}, Lez2;->x(Lez2;Lyt2;Z)V

    .line 716
    .line 717
    .line 718
    iget-boolean v4, v3, Lez2;->l0:Z

    .line 719
    .line 720
    if-nez v4, :cond_1a

    .line 721
    .line 722
    const/4 v10, 0x1

    .line 723
    iput-boolean v10, v3, Lez2;->l0:Z

    .line 724
    .line 725
    sget-object v4, Lyt2;->c:Lyt2;

    .line 726
    .line 727
    invoke-virtual {v3, v3, v4, v6}, Lez2;->x(Lez2;Lyt2;Z)V

    .line 728
    .line 729
    .line 730
    :cond_1a
    add-int/lit8 v0, v0, 0x1

    .line 731
    .line 732
    goto :goto_d

    .line 733
    :cond_1b
    iget-object v0, v1, Lez2;->a0:Lpe;

    .line 734
    .line 735
    iget-object v3, v1, Lez2;->b0:Lpe;

    .line 736
    .line 737
    iget-object v4, v1, Lez2;->e0:Ljava/util/ArrayList;

    .line 738
    .line 739
    iget-object v5, v1, Lez2;->f0:Ljava/util/ArrayList;

    .line 740
    .line 741
    move-object/from16 v18, v2

    .line 742
    .line 743
    move-object v2, v0

    .line 744
    move-object v0, v1

    .line 745
    move-object/from16 v1, v18

    .line 746
    .line 747
    invoke-virtual/range {v0 .. v5}, Lez2;->m(Landroid/view/ViewGroup;Lpe;Lpe;Ljava/util/ArrayList;Ljava/util/ArrayList;)V

    .line 748
    .line 749
    .line 750
    iget-object v1, v0, Lez2;->s0:Lcz2;

    .line 751
    .line 752
    if-nez v1, :cond_1c

    .line 753
    .line 754
    invoke-virtual {v0}, Lez2;->D()V

    .line 755
    .line 756
    .line 757
    const/16 v17, 0x1

    .line 758
    .line 759
    return v17

    .line 760
    :cond_1c
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 761
    .line 762
    const/16 v2, 0x22

    .line 763
    .line 764
    if-lt v1, v2, :cond_1f

    .line 765
    .line 766
    invoke-virtual {v0}, Lez2;->z()V

    .line 767
    .line 768
    .line 769
    iget-object v1, v0, Lez2;->s0:Lcz2;

    .line 770
    .line 771
    iget-object v2, v1, Lcz2;->h:Lkz2;

    .line 772
    .line 773
    iget-wide v3, v2, Lez2;->r0:J

    .line 774
    .line 775
    const-wide/16 v5, 0x0

    .line 776
    .line 777
    cmp-long v3, v3, v5

    .line 778
    .line 779
    if-nez v3, :cond_1d

    .line 780
    .line 781
    const-wide/16 v5, 0x1

    .line 782
    .line 783
    :cond_1d
    iget-wide v3, v1, Lcz2;->a:J

    .line 784
    .line 785
    invoke-virtual {v2, v5, v6, v3, v4}, Lkz2;->E(JJ)V

    .line 786
    .line 787
    .line 788
    iput-wide v5, v1, Lcz2;->a:J

    .line 789
    .line 790
    iget-object v0, v0, Lez2;->s0:Lcz2;

    .line 791
    .line 792
    const/4 v10, 0x1

    .line 793
    iput-boolean v10, v0, Lcz2;->b:Z

    .line 794
    .line 795
    iget-byte v1, v0, Lcz2;->d:B

    .line 796
    .line 797
    const/4 v6, 0x0

    .line 798
    if-ne v1, v10, :cond_1e

    .line 799
    .line 800
    iput-byte v6, v0, Lcz2;->d:B

    .line 801
    .line 802
    invoke-virtual {v0}, Lcz2;->g()V

    .line 803
    .line 804
    .line 805
    return v10

    .line 806
    :cond_1e
    if-ne v1, v12, :cond_20

    .line 807
    .line 808
    iput-byte v6, v0, Lcz2;->d:B

    .line 809
    .line 810
    iget-object v1, v0, Lcz2;->g:Lv5;

    .line 811
    .line 812
    iput-object v1, v0, Lcz2;->g:Lv5;

    .line 813
    .line 814
    invoke-virtual {v0}, Lcz2;->h()V

    .line 815
    .line 816
    .line 817
    iget-object v0, v0, Lcz2;->e:Lao2;

    .line 818
    .line 819
    const/4 v1, 0x0

    .line 820
    invoke-virtual {v0, v1}, Lao2;->a(F)V

    .line 821
    .line 822
    .line 823
    return v10

    .line 824
    :cond_1f
    const/4 v10, 0x1

    .line 825
    :cond_20
    :goto_e
    return v10
.end method

.method public final onViewAttachedToWindow(Landroid/view/View;)V
    .locals 0

    .line 1
    return-void
.end method

.method public final onViewDetachedFromWindow(Landroid/view/View;)V
    .locals 4

    .line 1
    iget-object p1, p0, Lhz2;->X:Landroid/view/ViewGroup;

    .line 2
    .line 3
    invoke-virtual {p1}, Landroid/view/View;->getViewTreeObserver()Landroid/view/ViewTreeObserver;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0, p0}, Landroid/view/ViewTreeObserver;->removeOnPreDrawListener(Landroid/view/ViewTreeObserver$OnPreDrawListener;)V

    .line 8
    .line 9
    .line 10
    invoke-virtual {p1, p0}, Landroid/view/View;->removeOnAttachStateChangeListener(Landroid/view/View$OnAttachStateChangeListener;)V

    .line 11
    .line 12
    .line 13
    sget-object v0, Liz2;->c:Ljava/util/ArrayList;

    .line 14
    .line 15
    invoke-virtual {v0, p1}, Ljava/util/ArrayList;->remove(Ljava/lang/Object;)Z

    .line 16
    .line 17
    .line 18
    invoke-static {}, Liz2;->a()Lya;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    invoke-virtual {v0, p1}, Lsm2;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    check-cast v0, Ljava/util/ArrayList;

    .line 27
    .line 28
    if-eqz v0, :cond_0

    .line 29
    .line 30
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 31
    .line 32
    .line 33
    move-result v1

    .line 34
    if-lez v1, :cond_0

    .line 35
    .line 36
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 37
    .line 38
    .line 39
    move-result v1

    .line 40
    const/4 v2, 0x0

    .line 41
    :goto_0
    if-ge v2, v1, :cond_0

    .line 42
    .line 43
    invoke-virtual {v0, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 44
    .line 45
    .line 46
    move-result-object v3

    .line 47
    add-int/lit8 v2, v2, 0x1

    .line 48
    .line 49
    check-cast v3, Lez2;

    .line 50
    .line 51
    invoke-virtual {v3, p1}, Lez2;->C(Landroid/view/View;)V

    .line 52
    .line 53
    .line 54
    goto :goto_0

    .line 55
    :cond_0
    iget-object p0, p0, Lhz2;->W:Lez2;

    .line 56
    .line 57
    const/4 p1, 0x1

    .line 58
    invoke-virtual {p0, p1}, Lez2;->j(Z)V

    .line 59
    .line 60
    .line 61
    return-void
.end method
