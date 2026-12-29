.class public final synthetic Lrp;
.super Lrz0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:B


# direct methods
.method public synthetic constructor <init>(ILjava/lang/Object;Ljava/lang/Class;Ljava/lang/String;Ljava/lang/String;IB)V
    .locals 0

    .line 1
    iput-byte p7, p0, Lrp;->W:B

    .line 2
    .line 3
    invoke-direct/range {p0 .. p6}, Lqz0;-><init>(ILjava/lang/Object;Ljava/lang/Class;Ljava/lang/String;Ljava/lang/String;I)V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 17

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-byte v1, v0, Lrp;->W:B

    .line 4
    .line 5
    const/4 v2, 0x1

    .line 6
    const/4 v3, -0x1

    .line 7
    const/4 v4, 0x0

    .line 8
    const/4 v5, 0x0

    .line 9
    packed-switch v1, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    move-object/from16 v1, p1

    .line 13
    .line 14
    check-cast v1, Lkotlin/jvm/functions/Function1;

    .line 15
    .line 16
    move-object/from16 v2, p2

    .line 17
    .line 18
    check-cast v2, Lq60;

    .line 19
    .line 20
    iget-object v0, v0, Lym;->receiver:Ljava/lang/Object;

    .line 21
    .line 22
    check-cast v0, Lwf2;

    .line 23
    .line 24
    invoke-static {v2, v0, v1}, Lxf2;->b(Lq60;Lwf2;Lkotlin/jvm/functions/Function1;)Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    return-object v0

    .line 29
    :pswitch_0
    move-object/from16 v1, p1

    .line 30
    .line 31
    check-cast v1, Lkotlin/jvm/functions/Function1;

    .line 32
    .line 33
    move-object/from16 v2, p2

    .line 34
    .line 35
    check-cast v2, Lq60;

    .line 36
    .line 37
    iget-object v0, v0, Lym;->receiver:Ljava/lang/Object;

    .line 38
    .line 39
    check-cast v0, Lwf2;

    .line 40
    .line 41
    invoke-static {v2, v0, v1}, Lxf2;->b(Lq60;Lwf2;Lkotlin/jvm/functions/Function1;)Ljava/lang/Object;

    .line 42
    .line 43
    .line 44
    move-result-object v0

    .line 45
    return-object v0

    .line 46
    :pswitch_1
    move-object/from16 v1, p1

    .line 47
    .line 48
    check-cast v1, Lak2;

    .line 49
    .line 50
    move-object/from16 v2, p2

    .line 51
    .line 52
    check-cast v2, Ljava/lang/Number;

    .line 53
    .line 54
    invoke-virtual {v2}, Ljava/lang/Number;->intValue()I

    .line 55
    .line 56
    .line 57
    move-result v2

    .line 58
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 59
    .line 60
    .line 61
    iget-object v0, v0, Lym;->receiver:Ljava/lang/Object;

    .line 62
    .line 63
    check-cast v0, Lii1;

    .line 64
    .line 65
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 66
    .line 67
    .line 68
    invoke-interface {v1, v2}, Lak2;->j(I)Z

    .line 69
    .line 70
    .line 71
    move-result v3

    .line 72
    if-nez v3, :cond_0

    .line 73
    .line 74
    invoke-interface {v1, v2}, Lak2;->i(I)Lak2;

    .line 75
    .line 76
    .line 77
    move-result-object v1

    .line 78
    invoke-interface {v1}, Lak2;->c()V

    .line 79
    .line 80
    .line 81
    :cond_0
    iput-boolean v5, v0, Lii1;->b:Z

    .line 82
    .line 83
    invoke-static {v5}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 84
    .line 85
    .line 86
    move-result-object v0

    .line 87
    return-object v0

    .line 88
    :pswitch_2
    move-object/from16 v1, p1

    .line 89
    .line 90
    check-cast v1, Ljava/util/List;

    .line 91
    .line 92
    move-object/from16 v6, p2

    .line 93
    .line 94
    check-cast v6, Lq60;

    .line 95
    .line 96
    iget-object v0, v0, Lym;->receiver:Ljava/lang/Object;

    .line 97
    .line 98
    check-cast v0, Ld21;

    .line 99
    .line 100
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 101
    .line 102
    .line 103
    sget-object v7, Lp11;->c:Lp11;

    .line 104
    .line 105
    sget-object v8, Lp11;->b:Lp11;

    .line 106
    .line 107
    sget-object v9, Lp11;->a:Lp11;

    .line 108
    .line 109
    sget-object v10, Lp11;->d:Lp11;

    .line 110
    .line 111
    invoke-interface {v1}, Ljava/util/List;->size()I

    .line 112
    .line 113
    .line 114
    move-result v11

    .line 115
    if-eq v11, v2, :cond_b

    .line 116
    .line 117
    invoke-interface {v1}, Ljava/util/Collection;->size()I

    .line 118
    .line 119
    .line 120
    move-result v11

    .line 121
    add-int/2addr v11, v3

    .line 122
    if-ltz v11, :cond_3

    .line 123
    .line 124
    move v12, v3

    .line 125
    :goto_0
    add-int/lit8 v13, v11, -0x1

    .line 126
    .line 127
    invoke-interface {v1, v11}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 128
    .line 129
    .line 130
    move-result-object v14

    .line 131
    check-cast v14, Lw11;

    .line 132
    .line 133
    invoke-static {v14, v9}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 134
    .line 135
    .line 136
    move-result v15

    .line 137
    if-nez v15, :cond_c

    .line 138
    .line 139
    invoke-static {v14, v8}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 140
    .line 141
    .line 142
    move-result v15

    .line 143
    if-nez v15, :cond_c

    .line 144
    .line 145
    invoke-static {v14, v10}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 146
    .line 147
    .line 148
    move-result v15

    .line 149
    if-nez v15, :cond_c

    .line 150
    .line 151
    invoke-static {v14, v7}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 152
    .line 153
    .line 154
    move-result v15

    .line 155
    if-nez v15, :cond_c

    .line 156
    .line 157
    instance-of v14, v14, Lu11;

    .line 158
    .line 159
    if-eqz v14, :cond_1

    .line 160
    .line 161
    if-gez v12, :cond_1

    .line 162
    .line 163
    move v12, v11

    .line 164
    :cond_1
    if-gez v13, :cond_2

    .line 165
    .line 166
    move v11, v12

    .line 167
    goto :goto_1

    .line 168
    :cond_2
    move v11, v13

    .line 169
    goto :goto_0

    .line 170
    :cond_3
    move v11, v3

    .line 171
    :goto_1
    if-gez v11, :cond_c

    .line 172
    .line 173
    invoke-interface {v1}, Ljava/util/Collection;->size()I

    .line 174
    .line 175
    .line 176
    move-result v11

    .line 177
    move v12, v3

    .line 178
    move v13, v12

    .line 179
    move v14, v5

    .line 180
    :goto_2
    if-ge v14, v11, :cond_6

    .line 181
    .line 182
    invoke-interface {v1, v14}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 183
    .line 184
    .line 185
    move-result-object v15

    .line 186
    check-cast v15, Lw11;

    .line 187
    .line 188
    instance-of v3, v15, Ls11;

    .line 189
    .line 190
    if-eqz v3, :cond_4

    .line 191
    .line 192
    move v12, v14

    .line 193
    goto :goto_3

    .line 194
    :cond_4
    instance-of v3, v15, Lr11;

    .line 195
    .line 196
    if-eqz v3, :cond_5

    .line 197
    .line 198
    move v13, v14

    .line 199
    goto :goto_3

    .line 200
    :cond_5
    instance-of v3, v15, Lt11;

    .line 201
    .line 202
    if-eqz v3, :cond_6

    .line 203
    .line 204
    :goto_3
    add-int/lit8 v14, v14, 0x1

    .line 205
    .line 206
    goto :goto_2

    .line 207
    :cond_6
    if-ltz v12, :cond_7

    .line 208
    .line 209
    move v11, v12

    .line 210
    goto :goto_6

    .line 211
    :cond_7
    if-ltz v13, :cond_8

    .line 212
    .line 213
    move v11, v13

    .line 214
    goto :goto_6

    .line 215
    :cond_8
    iget-object v3, v0, Ld21;->l0:Lhd2;

    .line 216
    .line 217
    if-eqz v3, :cond_9

    .line 218
    .line 219
    iget-object v3, v0, Ld21;->k0:Lvb;

    .line 220
    .line 221
    invoke-virtual {v3}, Lvb;->b()Z

    .line 222
    .line 223
    .line 224
    move-result v3

    .line 225
    if-eqz v3, :cond_9

    .line 226
    .line 227
    invoke-interface {v1}, Ljava/util/Collection;->size()I

    .line 228
    .line 229
    .line 230
    move-result v3

    .line 231
    move v11, v5

    .line 232
    :goto_4
    if-ge v11, v3, :cond_9

    .line 233
    .line 234
    invoke-interface {v1, v11}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 235
    .line 236
    .line 237
    move-result-object v12

    .line 238
    check-cast v12, Lw11;

    .line 239
    .line 240
    instance-of v13, v12, Lq11;

    .line 241
    .line 242
    if-nez v13, :cond_c

    .line 243
    .line 244
    instance-of v12, v12, Lv11;

    .line 245
    .line 246
    if-nez v12, :cond_c

    .line 247
    .line 248
    add-int/lit8 v11, v11, 0x1

    .line 249
    .line 250
    goto :goto_4

    .line 251
    :cond_9
    invoke-interface {v1}, Ljava/util/Collection;->size()I

    .line 252
    .line 253
    .line 254
    move-result v3

    .line 255
    move v11, v5

    .line 256
    const/16 v16, -0x1

    .line 257
    .line 258
    :goto_5
    if-ge v11, v3, :cond_a

    .line 259
    .line 260
    invoke-interface {v1, v11}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 261
    .line 262
    .line 263
    move-result-object v12

    .line 264
    check-cast v12, Lw11;

    .line 265
    .line 266
    instance-of v12, v12, Lt11;

    .line 267
    .line 268
    if-eqz v12, :cond_a

    .line 269
    .line 270
    add-int/lit8 v12, v11, 0x1

    .line 271
    .line 272
    move/from16 v16, v11

    .line 273
    .line 274
    move v11, v12

    .line 275
    goto :goto_5

    .line 276
    :cond_a
    if-ltz v16, :cond_b

    .line 277
    .line 278
    move/from16 v11, v16

    .line 279
    .line 280
    goto :goto_6

    .line 281
    :cond_b
    move v11, v5

    .line 282
    :cond_c
    :goto_6
    invoke-interface {v1, v11}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 283
    .line 284
    .line 285
    move-result-object v3

    .line 286
    check-cast v3, Lw11;

    .line 287
    .line 288
    invoke-static {v3, v8}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 289
    .line 290
    .line 291
    move-result v8

    .line 292
    sget-object v12, Lq70;->W:Lq70;

    .line 293
    .line 294
    sget-object v13, Ln13;->a:Ln13;

    .line 295
    .line 296
    if-eqz v8, :cond_d

    .line 297
    .line 298
    invoke-interface {v1, v11}, Ljava/util/List;->remove(I)Ljava/lang/Object;

    .line 299
    .line 300
    .line 301
    goto/16 :goto_d

    .line 302
    .line 303
    :cond_d
    invoke-static {v3, v7}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 304
    .line 305
    .line 306
    move-result v7

    .line 307
    if-eqz v7, :cond_e

    .line 308
    .line 309
    invoke-virtual {v0, v1, v6}, Ld21;->s(Ljava/util/List;Lq60;)Ljava/lang/Object;

    .line 310
    .line 311
    .line 312
    move-result-object v0

    .line 313
    if-ne v0, v12, :cond_20

    .line 314
    .line 315
    goto/16 :goto_a

    .line 316
    .line 317
    :cond_e
    invoke-static {v3, v9}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 318
    .line 319
    .line 320
    move-result v7

    .line 321
    if-eqz v7, :cond_12

    .line 322
    .line 323
    iget-object v2, v0, Ld21;->q0:Lhx;

    .line 324
    .line 325
    if-eqz v2, :cond_f

    .line 326
    .line 327
    invoke-virtual {v2}, Lhx;->a()V

    .line 328
    .line 329
    .line 330
    :cond_f
    iput-object v4, v0, Ld21;->l0:Lhd2;

    .line 331
    .line 332
    invoke-interface {v1, v11}, Ljava/util/List;->remove(I)Ljava/lang/Object;

    .line 333
    .line 334
    .line 335
    :goto_7
    if-ge v5, v11, :cond_20

    .line 336
    .line 337
    invoke-interface {v1, v5}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 338
    .line 339
    .line 340
    move-result-object v2

    .line 341
    check-cast v2, Lw11;

    .line 342
    .line 343
    invoke-static {v2, v10}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 344
    .line 345
    .line 346
    move-result v3

    .line 347
    if-nez v3, :cond_11

    .line 348
    .line 349
    invoke-static {v2, v9}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 350
    .line 351
    .line 352
    move-result v3

    .line 353
    if-nez v3, :cond_11

    .line 354
    .line 355
    instance-of v3, v2, Lt11;

    .line 356
    .line 357
    if-nez v3, :cond_11

    .line 358
    .line 359
    instance-of v3, v2, Lv11;

    .line 360
    .line 361
    if-nez v3, :cond_11

    .line 362
    .line 363
    instance-of v3, v2, Lq11;

    .line 364
    .line 365
    if-eqz v3, :cond_10

    .line 366
    .line 367
    check-cast v2, Lq11;

    .line 368
    .line 369
    iget-object v2, v2, Lq11;->a:Ljava/util/ArrayList;

    .line 370
    .line 371
    invoke-virtual {v0, v2}, Ld21;->d(Ljava/util/ArrayList;)V

    .line 372
    .line 373
    .line 374
    goto :goto_8

    .line 375
    :cond_10
    add-int/lit8 v5, v5, 0x1

    .line 376
    .line 377
    goto :goto_7

    .line 378
    :cond_11
    :goto_8
    invoke-interface {v1, v5}, Ljava/util/List;->remove(I)Ljava/lang/Object;

    .line 379
    .line 380
    .line 381
    add-int/lit8 v11, v11, -0x1

    .line 382
    .line 383
    goto :goto_7

    .line 384
    :cond_12
    invoke-static {v3, v10}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 385
    .line 386
    .line 387
    move-result v7

    .line 388
    if-eqz v7, :cond_15

    .line 389
    .line 390
    iget-object v2, v0, Ld21;->q0:Lhx;

    .line 391
    .line 392
    if-eqz v2, :cond_13

    .line 393
    .line 394
    invoke-virtual {v2}, Lhx;->A()V

    .line 395
    .line 396
    .line 397
    :cond_13
    iput-object v4, v0, Ld21;->l0:Lhd2;

    .line 398
    .line 399
    invoke-interface {v1, v11}, Ljava/util/List;->remove(I)Ljava/lang/Object;

    .line 400
    .line 401
    .line 402
    :goto_9
    if-ge v5, v11, :cond_20

    .line 403
    .line 404
    invoke-interface {v1, v5}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 405
    .line 406
    .line 407
    move-result-object v0

    .line 408
    check-cast v0, Lw11;

    .line 409
    .line 410
    invoke-static {v0, v10}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 411
    .line 412
    .line 413
    move-result v2

    .line 414
    if-nez v2, :cond_14

    .line 415
    .line 416
    instance-of v0, v0, Lt11;

    .line 417
    .line 418
    if-nez v0, :cond_14

    .line 419
    .line 420
    add-int/lit8 v5, v5, 0x1

    .line 421
    .line 422
    goto :goto_9

    .line 423
    :cond_14
    invoke-interface {v1, v5}, Ljava/util/List;->remove(I)Ljava/lang/Object;

    .line 424
    .line 425
    .line 426
    add-int/lit8 v11, v11, -0x1

    .line 427
    .line 428
    goto :goto_9

    .line 429
    :cond_15
    instance-of v7, v3, Lu11;

    .line 430
    .line 431
    if-eqz v7, :cond_16

    .line 432
    .line 433
    check-cast v3, Lu11;

    .line 434
    .line 435
    invoke-virtual {v0, v1, v11, v3, v6}, Ld21;->p(Ljava/util/List;ILu11;Lq60;)Ljava/lang/Object;

    .line 436
    .line 437
    .line 438
    move-result-object v0

    .line 439
    if-ne v0, v12, :cond_20

    .line 440
    .line 441
    :goto_a
    move-object v4, v0

    .line 442
    goto/16 :goto_e

    .line 443
    .line 444
    :cond_16
    instance-of v6, v3, Lq11;

    .line 445
    .line 446
    if-eqz v6, :cond_17

    .line 447
    .line 448
    check-cast v3, Lq11;

    .line 449
    .line 450
    invoke-virtual {v0, v1, v11, v3, v2}, Ld21;->j(Ljava/util/List;ILq11;Z)V

    .line 451
    .line 452
    .line 453
    goto/16 :goto_d

    .line 454
    .line 455
    :cond_17
    instance-of v6, v3, Lv11;

    .line 456
    .line 457
    if-eqz v6, :cond_18

    .line 458
    .line 459
    check-cast v3, Lv11;

    .line 460
    .line 461
    invoke-virtual {v0, v1, v11, v3}, Ld21;->v(Ljava/util/List;ILv11;)V

    .line 462
    .line 463
    .line 464
    goto/16 :goto_d

    .line 465
    .line 466
    :cond_18
    instance-of v6, v3, Ls11;

    .line 467
    .line 468
    if-eqz v6, :cond_1c

    .line 469
    .line 470
    check-cast v3, Ls11;

    .line 471
    .line 472
    iget-object v2, v0, Ld21;->Y:Ljava/util/Map;

    .line 473
    .line 474
    iget-object v4, v3, Ls11;->a:Le21;

    .line 475
    .line 476
    iput-object v4, v0, Ld21;->m0:Le21;

    .line 477
    .line 478
    iget-object v3, v3, Ls11;->b:Ljava/util/Map;

    .line 479
    .line 480
    iput-object v3, v0, Ld21;->n0:Ljava/util/Map;

    .line 481
    .line 482
    invoke-interface {v3}, Ljava/util/Map;->isEmpty()Z

    .line 483
    .line 484
    .line 485
    move-result v4

    .line 486
    if-nez v4, :cond_19

    .line 487
    .line 488
    new-instance v4, Lxo1;

    .line 489
    .line 490
    invoke-direct {v4}, Lxo1;-><init>()V

    .line 491
    .line 492
    .line 493
    invoke-virtual {v4, v3}, Lxo1;->putAll(Ljava/util/Map;)V

    .line 494
    .line 495
    .line 496
    invoke-virtual {v4, v2}, Lxo1;->putAll(Ljava/util/Map;)V

    .line 497
    .line 498
    .line 499
    invoke-virtual {v4}, Lxo1;->c()Lxo1;

    .line 500
    .line 501
    .line 502
    move-result-object v2

    .line 503
    :cond_19
    iput-object v2, v0, Ld21;->o0:Ljava/util/Map;

    .line 504
    .line 505
    invoke-interface {v1, v11}, Ljava/util/List;->remove(I)Ljava/lang/Object;

    .line 506
    .line 507
    .line 508
    :goto_b
    if-ge v5, v11, :cond_1b

    .line 509
    .line 510
    invoke-interface {v1, v5}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 511
    .line 512
    .line 513
    move-result-object v2

    .line 514
    check-cast v2, Lw11;

    .line 515
    .line 516
    instance-of v2, v2, Ls11;

    .line 517
    .line 518
    if-eqz v2, :cond_1a

    .line 519
    .line 520
    invoke-interface {v1, v5}, Ljava/util/List;->remove(I)Ljava/lang/Object;

    .line 521
    .line 522
    .line 523
    add-int/lit8 v11, v11, -0x1

    .line 524
    .line 525
    goto :goto_b

    .line 526
    :cond_1a
    add-int/lit8 v5, v5, 0x1

    .line 527
    .line 528
    goto :goto_b

    .line 529
    :cond_1b
    invoke-virtual {v0}, Ld21;->w()Z

    .line 530
    .line 531
    .line 532
    goto :goto_d

    .line 533
    :cond_1c
    instance-of v6, v3, Lr11;

    .line 534
    .line 535
    if-eqz v6, :cond_1f

    .line 536
    .line 537
    iget-object v2, v0, Ld21;->Z:Ljava/util/ArrayList;

    .line 538
    .line 539
    invoke-static {v4, v2}, Lp20;->K(Ljava/util/Collection;Ljava/lang/Iterable;)Ljava/util/ArrayList;

    .line 540
    .line 541
    .line 542
    move-result-object v2

    .line 543
    invoke-static {v2}, Lp20;->Z(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 544
    .line 545
    .line 546
    move-result-object v2

    .line 547
    invoke-static {v2}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 548
    .line 549
    .line 550
    move-result-object v2

    .line 551
    iput-object v2, v0, Ld21;->p0:Ljava/util/List;

    .line 552
    .line 553
    invoke-interface {v1, v11}, Ljava/util/List;->remove(I)Ljava/lang/Object;

    .line 554
    .line 555
    .line 556
    :goto_c
    if-ge v5, v11, :cond_1e

    .line 557
    .line 558
    invoke-interface {v1, v5}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 559
    .line 560
    .line 561
    move-result-object v2

    .line 562
    check-cast v2, Lw11;

    .line 563
    .line 564
    instance-of v2, v2, Lr11;

    .line 565
    .line 566
    if-eqz v2, :cond_1d

    .line 567
    .line 568
    invoke-interface {v1, v5}, Ljava/util/List;->remove(I)Ljava/lang/Object;

    .line 569
    .line 570
    .line 571
    add-int/lit8 v11, v11, -0x1

    .line 572
    .line 573
    goto :goto_c

    .line 574
    :cond_1d
    add-int/lit8 v5, v5, 0x1

    .line 575
    .line 576
    goto :goto_c

    .line 577
    :cond_1e
    invoke-virtual {v0}, Ld21;->w()Z

    .line 578
    .line 579
    .line 580
    goto :goto_d

    .line 581
    :cond_1f
    instance-of v3, v3, Lt11;

    .line 582
    .line 583
    if-eqz v3, :cond_21

    .line 584
    .line 585
    invoke-virtual {v0, v11, v1, v2}, Ld21;->o(ILjava/util/List;Z)V

    .line 586
    .line 587
    .line 588
    :cond_20
    :goto_d
    move-object v4, v13

    .line 589
    :goto_e
    if-eq v4, v12, :cond_22

    .line 590
    .line 591
    move-object v4, v13

    .line 592
    goto :goto_f

    .line 593
    :cond_21
    invoke-static {}, Lw41;->a()V

    .line 594
    .line 595
    .line 596
    :cond_22
    :goto_f
    return-object v4

    .line 597
    :pswitch_3
    move-object/from16 v1, p1

    .line 598
    .line 599
    check-cast v1, Ljava/util/List;

    .line 600
    .line 601
    move-object/from16 v3, p2

    .line 602
    .line 603
    check-cast v3, Lxu;

    .line 604
    .line 605
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 606
    .line 607
    .line 608
    iget-object v0, v0, Lym;->receiver:Ljava/lang/Object;

    .line 609
    .line 610
    check-cast v0, Ltp;

    .line 611
    .line 612
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 613
    .line 614
    .line 615
    new-instance v0, Ljava/util/ArrayList;

    .line 616
    .line 617
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 618
    .line 619
    .line 620
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 621
    .line 622
    .line 623
    move-result-object v6

    .line 624
    :cond_23
    :goto_10
    invoke-interface {v6}, Ljava/util/Iterator;->hasNext()Z

    .line 625
    .line 626
    .line 627
    move-result v7

    .line 628
    if-eqz v7, :cond_24

    .line 629
    .line 630
    invoke-interface {v6}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 631
    .line 632
    .line 633
    move-result-object v7

    .line 634
    move-object v8, v7

    .line 635
    check-cast v8, Lxu;

    .line 636
    .line 637
    instance-of v8, v8, Lmd2;

    .line 638
    .line 639
    if-eqz v8, :cond_23

    .line 640
    .line 641
    invoke-virtual {v0, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 642
    .line 643
    .line 644
    goto :goto_10

    .line 645
    :cond_24
    invoke-interface {v1, v0}, Ljava/util/List;->removeAll(Ljava/util/Collection;)Z

    .line 646
    .line 647
    .line 648
    invoke-static {v0}, Lp20;->N(Ljava/lang/Iterable;)Ljava/util/List;

    .line 649
    .line 650
    .line 651
    move-result-object v0

    .line 652
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 653
    .line 654
    .line 655
    move-result-object v0

    .line 656
    :goto_11
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 657
    .line 658
    .line 659
    move-result v6

    .line 660
    if-eqz v6, :cond_25

    .line 661
    .line 662
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 663
    .line 664
    .line 665
    move-result-object v6

    .line 666
    check-cast v6, Lxu;

    .line 667
    .line 668
    invoke-interface {v1, v5, v6}, Ljava/util/List;->add(ILjava/lang/Object;)V

    .line 669
    .line 670
    .line 671
    goto :goto_11

    .line 672
    :cond_25
    invoke-interface {v1}, Ljava/util/List;->size()I

    .line 673
    .line 674
    .line 675
    move-result v0

    .line 676
    invoke-interface {v1, v0}, Ljava/util/List;->listIterator(I)Ljava/util/ListIterator;

    .line 677
    .line 678
    .line 679
    move-result-object v0

    .line 680
    :cond_26
    invoke-interface {v0}, Ljava/util/ListIterator;->hasPrevious()Z

    .line 681
    .line 682
    .line 683
    move-result v6

    .line 684
    if-eqz v6, :cond_27

    .line 685
    .line 686
    invoke-interface {v0}, Ljava/util/ListIterator;->previous()Ljava/lang/Object;

    .line 687
    .line 688
    .line 689
    move-result-object v6

    .line 690
    check-cast v6, Lxu;

    .line 691
    .line 692
    instance-of v6, v6, Lnd2;

    .line 693
    .line 694
    if-eqz v6, :cond_26

    .line 695
    .line 696
    invoke-interface {v0}, Ljava/util/ListIterator;->nextIndex()I

    .line 697
    .line 698
    .line 699
    move-result v0

    .line 700
    goto :goto_12

    .line 701
    :cond_27
    const/4 v0, -0x1

    .line 702
    :goto_12
    if-lez v0, :cond_2c

    .line 703
    .line 704
    invoke-interface {v1, v0}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 705
    .line 706
    .line 707
    move-result-object v6

    .line 708
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 709
    .line 710
    .line 711
    check-cast v6, Lnd2;

    .line 712
    .line 713
    move v7, v5

    .line 714
    :goto_13
    if-ge v7, v0, :cond_2c

    .line 715
    .line 716
    invoke-interface {v1, v5}, Ljava/util/List;->remove(I)Ljava/lang/Object;

    .line 717
    .line 718
    .line 719
    move-result-object v8

    .line 720
    check-cast v8, Lxu;

    .line 721
    .line 722
    instance-of v9, v8, Lod2;

    .line 723
    .line 724
    if-eqz v9, :cond_28

    .line 725
    .line 726
    move-object v9, v8

    .line 727
    check-cast v9, Lod2;

    .line 728
    .line 729
    iget-object v9, v9, Lod2;->b:Lp30;

    .line 730
    .line 731
    goto :goto_14

    .line 732
    :cond_28
    instance-of v9, v8, Lnd2;

    .line 733
    .line 734
    if-eqz v9, :cond_29

    .line 735
    .line 736
    move-object v9, v8

    .line 737
    check-cast v9, Lnd2;

    .line 738
    .line 739
    iget-object v9, v9, Lnd2;->a:Lp30;

    .line 740
    .line 741
    goto :goto_14

    .line 742
    :cond_29
    move-object v9, v4

    .line 743
    :goto_14
    if-eqz v9, :cond_2a

    .line 744
    .line 745
    iget-object v10, v6, Lnd2;->a:Lp30;

    .line 746
    .line 747
    new-instance v11, Ldp;

    .line 748
    .line 749
    invoke-direct {v11, v9, v5}, Ldp;-><init>(Lp30;B)V

    .line 750
    .line 751
    .line 752
    invoke-virtual {v10, v11}, Loh1;->D(Lkotlin/jvm/functions/Function1;)Lpg0;

    .line 753
    .line 754
    .line 755
    :cond_2a
    instance-of v9, v8, Lvd2;

    .line 756
    .line 757
    if-eqz v9, :cond_2b

    .line 758
    .line 759
    check-cast v8, Lvd2;

    .line 760
    .line 761
    iget-object v8, v8, Lvd2;->a:Lj83;

    .line 762
    .line 763
    invoke-virtual {v8, v4}, Lj83;->a(Lbs;)V

    .line 764
    .line 765
    .line 766
    :cond_2b
    add-int/lit8 v7, v7, 0x1

    .line 767
    .line 768
    goto :goto_13

    .line 769
    :cond_2c
    new-instance v0, Ljava/util/LinkedHashSet;

    .line 770
    .line 771
    invoke-direct {v0}, Ljava/util/LinkedHashSet;-><init>()V

    .line 772
    .line 773
    .line 774
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 775
    .line 776
    .line 777
    move-result-object v6

    .line 778
    move v7, v5

    .line 779
    :goto_15
    invoke-interface {v6}, Ljava/util/Iterator;->hasNext()Z

    .line 780
    .line 781
    .line 782
    move-result v8

    .line 783
    if-eqz v8, :cond_35

    .line 784
    .line 785
    add-int/lit8 v8, v7, 0x1

    .line 786
    .line 787
    invoke-interface {v6}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 788
    .line 789
    .line 790
    move-result-object v9

    .line 791
    check-cast v9, Lxu;

    .line 792
    .line 793
    instance-of v10, v9, Lvd2;

    .line 794
    .line 795
    if-eqz v10, :cond_31

    .line 796
    .line 797
    move-object v10, v9

    .line 798
    check-cast v10, Lvd2;

    .line 799
    .line 800
    iget-object v11, v10, Lvd2;->a:Lj83;

    .line 801
    .line 802
    iget-object v11, v11, Lj83;->a:Ljava/lang/String;

    .line 803
    .line 804
    iget-object v10, v10, Lvd2;->b:Ljava/util/List;

    .line 805
    .line 806
    new-instance v12, Lws;

    .line 807
    .line 808
    invoke-direct {v12, v11}, Lws;-><init>(Ljava/lang/String;)V

    .line 809
    .line 810
    .line 811
    invoke-static {v12, v10}, Lp20;->J(Ljava/lang/Object;Ljava/util/Collection;)Ljava/util/ArrayList;

    .line 812
    .line 813
    .line 814
    move-result-object v10

    .line 815
    invoke-static {v10}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 816
    .line 817
    .line 818
    move-result-object v10

    .line 819
    invoke-interface {v1}, Ljava/util/List;->size()I

    .line 820
    .line 821
    .line 822
    move-result v12

    .line 823
    move v13, v8

    .line 824
    :goto_16
    if-ge v13, v12, :cond_33

    .line 825
    .line 826
    invoke-interface {v1, v13}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 827
    .line 828
    .line 829
    move-result-object v14

    .line 830
    check-cast v14, Lxu;

    .line 831
    .line 832
    instance-of v15, v14, Lod2;

    .line 833
    .line 834
    if-eqz v15, :cond_2d

    .line 835
    .line 836
    check-cast v14, Lod2;

    .line 837
    .line 838
    iget-object v14, v14, Lod2;->a:Ljava/lang/String;

    .line 839
    .line 840
    new-instance v15, Lws;

    .line 841
    .line 842
    invoke-direct {v15, v14}, Lws;-><init>(Ljava/lang/String;)V

    .line 843
    .line 844
    .line 845
    invoke-interface {v10, v15}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 846
    .line 847
    .line 848
    move-result v14

    .line 849
    goto :goto_17

    .line 850
    :cond_2d
    instance-of v15, v14, Lvd2;

    .line 851
    .line 852
    if-eqz v15, :cond_2f

    .line 853
    .line 854
    check-cast v14, Lvd2;

    .line 855
    .line 856
    iget-object v15, v14, Lvd2;->a:Lj83;

    .line 857
    .line 858
    iget-object v15, v15, Lj83;->a:Ljava/lang/String;

    .line 859
    .line 860
    iget-object v14, v14, Lvd2;->b:Ljava/util/List;

    .line 861
    .line 862
    new-instance v2, Lws;

    .line 863
    .line 864
    invoke-direct {v2, v15}, Lws;-><init>(Ljava/lang/String;)V

    .line 865
    .line 866
    .line 867
    invoke-static {v2, v14}, Lp20;->J(Ljava/lang/Object;Ljava/util/Collection;)Ljava/util/ArrayList;

    .line 868
    .line 869
    .line 870
    move-result-object v2

    .line 871
    invoke-static {v2}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 872
    .line 873
    .line 874
    move-result-object v2

    .line 875
    invoke-static {v11, v15}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 876
    .line 877
    .line 878
    move-result v14

    .line 879
    if-nez v14, :cond_2e

    .line 880
    .line 881
    invoke-virtual {v10, v2}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 882
    .line 883
    .line 884
    move-result v2

    .line 885
    if-nez v2, :cond_2f

    .line 886
    .line 887
    :cond_2e
    const/4 v14, 0x1

    .line 888
    goto :goto_17

    .line 889
    :cond_2f
    move v14, v5

    .line 890
    :goto_17
    if-eqz v14, :cond_30

    .line 891
    .line 892
    invoke-static {v13}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 893
    .line 894
    .line 895
    move-result-object v2

    .line 896
    goto :goto_19

    .line 897
    :cond_30
    add-int/lit8 v13, v13, 0x1

    .line 898
    .line 899
    goto :goto_16

    .line 900
    :cond_31
    instance-of v2, v9, Lod2;

    .line 901
    .line 902
    if-eqz v2, :cond_33

    .line 903
    .line 904
    invoke-interface {v1}, Ljava/util/List;->size()I

    .line 905
    .line 906
    .line 907
    move-result v2

    .line 908
    move v10, v8

    .line 909
    :goto_18
    if-ge v10, v2, :cond_33

    .line 910
    .line 911
    invoke-interface {v1, v10}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 912
    .line 913
    .line 914
    move-result-object v11

    .line 915
    check-cast v11, Lxu;

    .line 916
    .line 917
    instance-of v12, v11, Lod2;

    .line 918
    .line 919
    if-eqz v12, :cond_32

    .line 920
    .line 921
    check-cast v11, Lod2;

    .line 922
    .line 923
    iget-object v11, v11, Lod2;->a:Ljava/lang/String;

    .line 924
    .line 925
    move-object v12, v9

    .line 926
    check-cast v12, Lod2;

    .line 927
    .line 928
    iget-object v12, v12, Lod2;->a:Ljava/lang/String;

    .line 929
    .line 930
    invoke-static {v11, v12}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 931
    .line 932
    .line 933
    move-result v11

    .line 934
    if-eqz v11, :cond_32

    .line 935
    .line 936
    invoke-static {v10}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 937
    .line 938
    .line 939
    move-result-object v2

    .line 940
    goto :goto_19

    .line 941
    :cond_32
    add-int/lit8 v10, v10, 0x1

    .line 942
    .line 943
    goto :goto_18

    .line 944
    :cond_33
    move-object v2, v4

    .line 945
    :goto_19
    if-eqz v2, :cond_34

    .line 946
    .line 947
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 948
    .line 949
    .line 950
    move-result v2

    .line 951
    invoke-interface {v1, v2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 952
    .line 953
    .line 954
    move-result-object v2

    .line 955
    check-cast v2, Lxu;

    .line 956
    .line 957
    new-instance v10, Ljava/lang/StringBuilder;

    .line 958
    .line 959
    invoke-direct {v10}, Ljava/lang/StringBuilder;-><init>()V

    .line 960
    .line 961
    .line 962
    invoke-virtual {v10, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 963
    .line 964
    .line 965
    const-string v11, " is pruned by "

    .line 966
    .line 967
    invoke-virtual {v10, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 968
    .line 969
    .line 970
    invoke-virtual {v10, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 971
    .line 972
    .line 973
    invoke-virtual {v10}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 974
    .line 975
    .line 976
    move-result-object v10

    .line 977
    const-string v11, "CXCP"

    .line 978
    .line 979
    invoke-static {v11, v10}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 980
    .line 981
    .line 982
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 983
    .line 984
    .line 985
    move-result-object v7

    .line 986
    invoke-interface {v0, v7}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 987
    .line 988
    .line 989
    instance-of v7, v9, Lod2;

    .line 990
    .line 991
    if-eqz v7, :cond_34

    .line 992
    .line 993
    instance-of v7, v2, Lod2;

    .line 994
    .line 995
    if-eqz v7, :cond_34

    .line 996
    .line 997
    check-cast v2, Lod2;

    .line 998
    .line 999
    iget-object v2, v2, Lod2;->b:Lp30;

    .line 1000
    .line 1001
    new-instance v7, Lj;

    .line 1002
    .line 1003
    check-cast v9, Lod2;

    .line 1004
    .line 1005
    const/4 v10, 0x2

    .line 1006
    invoke-direct {v7, v9, v10}, Lj;-><init>(Ljava/lang/Object;B)V

    .line 1007
    .line 1008
    .line 1009
    invoke-virtual {v2, v7}, Loh1;->D(Lkotlin/jvm/functions/Function1;)Lpg0;

    .line 1010
    .line 1011
    .line 1012
    :cond_34
    move v7, v8

    .line 1013
    goto/16 :goto_15

    .line 1014
    .line 1015
    :cond_35
    new-instance v2, Ljava/util/ArrayList;

    .line 1016
    .line 1017
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 1018
    .line 1019
    .line 1020
    invoke-static {v0}, Lp20;->P(Ljava/lang/Iterable;)Ljava/util/List;

    .line 1021
    .line 1022
    .line 1023
    move-result-object v0

    .line 1024
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 1025
    .line 1026
    .line 1027
    move-result-object v0

    .line 1028
    :goto_1a
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 1029
    .line 1030
    .line 1031
    move-result v6

    .line 1032
    if-eqz v6, :cond_36

    .line 1033
    .line 1034
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 1035
    .line 1036
    .line 1037
    move-result-object v6

    .line 1038
    check-cast v6, Ljava/lang/Number;

    .line 1039
    .line 1040
    invoke-virtual {v6}, Ljava/lang/Number;->intValue()I

    .line 1041
    .line 1042
    .line 1043
    move-result v6

    .line 1044
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    .line 1045
    .line 1046
    .line 1047
    move-result v7

    .line 1048
    sub-int/2addr v6, v7

    .line 1049
    invoke-interface {v1, v6}, Ljava/util/List;->remove(I)Ljava/lang/Object;

    .line 1050
    .line 1051
    .line 1052
    move-result-object v6

    .line 1053
    invoke-virtual {v2, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1054
    .line 1055
    .line 1056
    goto :goto_1a

    .line 1057
    :cond_36
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    .line 1058
    .line 1059
    .line 1060
    move-result v0

    .line 1061
    move v6, v5

    .line 1062
    :cond_37
    :goto_1b
    if-ge v6, v0, :cond_38

    .line 1063
    .line 1064
    invoke-virtual {v2, v6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 1065
    .line 1066
    .line 1067
    move-result-object v7

    .line 1068
    add-int/lit8 v6, v6, 0x1

    .line 1069
    .line 1070
    check-cast v7, Lxu;

    .line 1071
    .line 1072
    instance-of v8, v7, Lvd2;

    .line 1073
    .line 1074
    if-eqz v8, :cond_37

    .line 1075
    .line 1076
    check-cast v7, Lvd2;

    .line 1077
    .line 1078
    iget-object v7, v7, Lvd2;->a:Lj83;

    .line 1079
    .line 1080
    invoke-virtual {v7, v4}, Lj83;->a(Lbs;)V

    .line 1081
    .line 1082
    .line 1083
    goto :goto_1b

    .line 1084
    :cond_38
    if-eqz v3, :cond_3e

    .line 1085
    .line 1086
    instance-of v0, v3, Lvd2;

    .line 1087
    .line 1088
    if-eqz v0, :cond_3e

    .line 1089
    .line 1090
    check-cast v3, Lvd2;

    .line 1091
    .line 1092
    iget-object v0, v3, Lvd2;->a:Lj83;

    .line 1093
    .line 1094
    iget-object v0, v0, Lj83;->a:Ljava/lang/String;

    .line 1095
    .line 1096
    iget-object v2, v3, Lvd2;->b:Ljava/util/List;

    .line 1097
    .line 1098
    new-instance v3, Lws;

    .line 1099
    .line 1100
    invoke-direct {v3, v0}, Lws;-><init>(Ljava/lang/String;)V

    .line 1101
    .line 1102
    .line 1103
    invoke-static {v3, v2}, Lp20;->J(Ljava/lang/Object;Ljava/util/Collection;)Ljava/util/ArrayList;

    .line 1104
    .line 1105
    .line 1106
    move-result-object v2

    .line 1107
    invoke-static {v2}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 1108
    .line 1109
    .line 1110
    move-result-object v2

    .line 1111
    invoke-interface {v1}, Ljava/util/Collection;->isEmpty()Z

    .line 1112
    .line 1113
    .line 1114
    move-result v3

    .line 1115
    if-nez v3, :cond_3e

    .line 1116
    .line 1117
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 1118
    .line 1119
    .line 1120
    move-result-object v1

    .line 1121
    :cond_39
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 1122
    .line 1123
    .line 1124
    move-result v3

    .line 1125
    if-eqz v3, :cond_3e

    .line 1126
    .line 1127
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 1128
    .line 1129
    .line 1130
    move-result-object v3

    .line 1131
    check-cast v3, Lxu;

    .line 1132
    .line 1133
    instance-of v4, v3, Lnd2;

    .line 1134
    .line 1135
    if-nez v4, :cond_3c

    .line 1136
    .line 1137
    instance-of v4, v3, Lod2;

    .line 1138
    .line 1139
    if-eqz v4, :cond_3a

    .line 1140
    .line 1141
    check-cast v3, Lod2;

    .line 1142
    .line 1143
    iget-object v3, v3, Lod2;->a:Ljava/lang/String;

    .line 1144
    .line 1145
    new-instance v4, Lws;

    .line 1146
    .line 1147
    invoke-direct {v4, v3}, Lws;-><init>(Ljava/lang/String;)V

    .line 1148
    .line 1149
    .line 1150
    invoke-interface {v2, v4}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 1151
    .line 1152
    .line 1153
    move-result v3

    .line 1154
    goto :goto_1d

    .line 1155
    :cond_3a
    instance-of v4, v3, Lvd2;

    .line 1156
    .line 1157
    if-eqz v4, :cond_3d

    .line 1158
    .line 1159
    check-cast v3, Lvd2;

    .line 1160
    .line 1161
    iget-object v4, v3, Lvd2;->a:Lj83;

    .line 1162
    .line 1163
    iget-object v3, v3, Lvd2;->b:Ljava/util/List;

    .line 1164
    .line 1165
    invoke-interface {v3}, Ljava/util/List;->isEmpty()Z

    .line 1166
    .line 1167
    .line 1168
    move-result v6

    .line 1169
    iget-object v4, v4, Lj83;->a:Ljava/lang/String;

    .line 1170
    .line 1171
    if-eqz v6, :cond_3b

    .line 1172
    .line 1173
    invoke-static {v0, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 1174
    .line 1175
    .line 1176
    move-result v3

    .line 1177
    if-nez v3, :cond_3d

    .line 1178
    .line 1179
    goto :goto_1c

    .line 1180
    :cond_3b
    new-instance v6, Lws;

    .line 1181
    .line 1182
    invoke-direct {v6, v4}, Lws;-><init>(Ljava/lang/String;)V

    .line 1183
    .line 1184
    .line 1185
    invoke-static {v6, v3}, Lp20;->J(Ljava/lang/Object;Ljava/util/Collection;)Ljava/util/ArrayList;

    .line 1186
    .line 1187
    .line 1188
    move-result-object v3

    .line 1189
    invoke-static {v3}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 1190
    .line 1191
    .line 1192
    move-result-object v3

    .line 1193
    invoke-virtual {v2, v3}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 1194
    .line 1195
    .line 1196
    move-result v3

    .line 1197
    if-nez v3, :cond_3d

    .line 1198
    .line 1199
    :cond_3c
    :goto_1c
    const/4 v3, 0x1

    .line 1200
    goto :goto_1d

    .line 1201
    :cond_3d
    move v3, v5

    .line 1202
    :goto_1d
    if-eqz v3, :cond_39

    .line 1203
    .line 1204
    const/4 v2, 0x1

    .line 1205
    goto :goto_1e

    .line 1206
    :cond_3e
    move v2, v5

    .line 1207
    :goto_1e
    invoke-static {v2}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 1208
    .line 1209
    .line 1210
    move-result-object v0

    .line 1211
    return-object v0

    .line 1212
    nop

    .line 1213
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
