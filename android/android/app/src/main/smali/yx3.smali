.class public abstract Lyx3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static final a(ILjava/lang/StringBuilder;)V
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    :goto_0
    if-ge v0, p0, :cond_1

    .line 3
    .line 4
    const-string v1, "?"

    .line 5
    .line 6
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 7
    .line 8
    .line 9
    add-int/lit8 v1, p0, -0x1

    .line 10
    .line 11
    if-ge v0, v1, :cond_0

    .line 12
    .line 13
    const-string v1, ","

    .line 14
    .line 15
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    :cond_0
    add-int/lit8 v0, v0, 0x1

    .line 19
    .line 20
    goto :goto_0

    .line 21
    :cond_1
    return-void
.end method

.method public static final b(Ljs;Laq2;Ljava/util/Map;)Ll02;
    .locals 36

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-object/from16 v2, p1

    .line 4
    .line 5
    move-object/from16 v3, p2

    .line 6
    .line 7
    iget-object v4, v1, Ljs;->a:Ljava/lang/String;

    .line 8
    .line 9
    iget-object v0, v2, Laq2;->a0:Ljava/util/LinkedHashMap;

    .line 10
    .line 11
    new-instance v5, Ljava/util/ArrayList;

    .line 12
    .line 13
    invoke-direct {v5}, Ljava/util/ArrayList;-><init>()V

    .line 14
    .line 15
    .line 16
    new-instance v6, Ljava/util/LinkedHashMap;

    .line 17
    .line 18
    invoke-direct {v6}, Ljava/util/LinkedHashMap;-><init>()V

    .line 19
    .line 20
    .line 21
    new-instance v7, Ljava/util/LinkedHashMap;

    .line 22
    .line 23
    invoke-direct {v7}, Ljava/util/LinkedHashMap;-><init>()V

    .line 24
    .line 25
    .line 26
    new-instance v8, Ljava/util/LinkedHashMap;

    .line 27
    .line 28
    invoke-direct {v8}, Ljava/util/LinkedHashMap;-><init>()V

    .line 29
    .line 30
    .line 31
    iget-object v9, v2, Laq2;->b0:Lxo1;

    .line 32
    .line 33
    invoke-virtual {v9}, Lxo1;->entrySet()Ljava/util/Set;

    .line 34
    .line 35
    .line 36
    move-result-object v9

    .line 37
    check-cast v9, Lyo1;

    .line 38
    .line 39
    invoke-virtual {v9}, Lyo1;->iterator()Ljava/util/Iterator;

    .line 40
    .line 41
    .line 42
    move-result-object v9

    .line 43
    :cond_0
    invoke-interface {v9}, Ljava/util/Iterator;->hasNext()Z

    .line 44
    .line 45
    .line 46
    move-result v10

    .line 47
    const-string v11, "Required value was null."

    .line 48
    .line 49
    const/4 v12, 0x1

    .line 50
    const/4 v13, 0x0

    .line 51
    if-eqz v10, :cond_4

    .line 52
    .line 53
    invoke-interface {v9}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 54
    .line 55
    .line 56
    move-result-object v10

    .line 57
    check-cast v10, Ljava/util/Map$Entry;

    .line 58
    .line 59
    invoke-interface {v10}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 60
    .line 61
    .line 62
    move-result-object v14

    .line 63
    check-cast v14, Lbq2;

    .line 64
    .line 65
    iget v14, v14, Lbq2;->a:I

    .line 66
    .line 67
    invoke-interface {v10}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 68
    .line 69
    .line 70
    move-result-object v10

    .line 71
    check-cast v10, Lfd1;

    .line 72
    .line 73
    invoke-virtual {v2, v14}, Laq2;->d(I)Lxv;

    .line 74
    .line 75
    .line 76
    move-result-object v14

    .line 77
    if-eqz v14, :cond_3

    .line 78
    .line 79
    iget-object v14, v14, Lxv;->b:Ljava/util/ArrayList;

    .line 80
    .line 81
    invoke-virtual {v14}, Ljava/util/ArrayList;->size()I

    .line 82
    .line 83
    .line 84
    move-result v14

    .line 85
    if-eq v14, v12, :cond_0

    .line 86
    .line 87
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 88
    .line 89
    const/16 v1, 0x1f

    .line 90
    .line 91
    if-lt v0, v1, :cond_2

    .line 92
    .line 93
    const-class v0, La6;

    .line 94
    .line 95
    invoke-virtual {v10, v0}, Lfd1;->c(Ljava/lang/Class;)Ljava/lang/Object;

    .line 96
    .line 97
    .line 98
    move-result-object v0

    .line 99
    if-nez v0, :cond_1

    .line 100
    .line 101
    invoke-static {v11}, Lyt2;->d(Ljava/lang/String;)V

    .line 102
    .line 103
    .line 104
    return-object v13

    .line 105
    :cond_1
    check-cast v0, La6;

    .line 106
    .line 107
    throw v13

    .line 108
    :cond_2
    const-string v0, "Cannot configure multiple outputs pre-S!"

    .line 109
    .line 110
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 111
    .line 112
    .line 113
    return-object v13

    .line 114
    :cond_3
    invoke-static {v11}, Lyt2;->d(Ljava/lang/String;)V

    .line 115
    .line 116
    .line 117
    return-object v13

    .line 118
    :cond_4
    iget-object v9, v2, Laq2;->d0:Ljava/util/ArrayList;

    .line 119
    .line 120
    invoke-virtual {v9}, Ljava/util/ArrayList;->size()I

    .line 121
    .line 122
    .line 123
    move-result v10

    .line 124
    const/4 v15, 0x0

    .line 125
    :goto_0
    if-ge v15, v10, :cond_b

    .line 126
    .line 127
    invoke-virtual {v9, v15}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 128
    .line 129
    .line 130
    move-result-object v16

    .line 131
    add-int/lit8 v15, v15, 0x1

    .line 132
    .line 133
    move-object/from16 v17, v13

    .line 134
    .line 135
    move-object/from16 v13, v16

    .line 136
    .line 137
    check-cast v13, Lxv;

    .line 138
    .line 139
    iget-object v14, v13, Lxv;->b:Ljava/util/ArrayList;

    .line 140
    .line 141
    iget v13, v13, Lxv;->a:I

    .line 142
    .line 143
    move-object/from16 v18, v9

    .line 144
    .line 145
    invoke-virtual {v14}, Ljava/util/ArrayList;->size()I

    .line 146
    .line 147
    .line 148
    move-result v9

    .line 149
    if-ne v9, v12, :cond_6

    .line 150
    .line 151
    new-instance v9, Lbq2;

    .line 152
    .line 153
    invoke-direct {v9, v13}, Lbq2;-><init>(I)V

    .line 154
    .line 155
    .line 156
    invoke-interface {v3, v9}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 157
    .line 158
    .line 159
    move-result-object v9

    .line 160
    check-cast v9, Landroid/view/Surface;

    .line 161
    .line 162
    if-eqz v9, :cond_5

    .line 163
    .line 164
    invoke-static {v14}, Lp20;->O(Ljava/util/List;)Ljava/lang/Object;

    .line 165
    .line 166
    .line 167
    move-result-object v13

    .line 168
    check-cast v13, Lzp2;

    .line 169
    .line 170
    iget v13, v13, Lzp2;->a:I

    .line 171
    .line 172
    new-instance v14, Lp02;

    .line 173
    .line 174
    invoke-direct {v14, v13}, Lp02;-><init>(I)V

    .line 175
    .line 176
    .line 177
    invoke-interface {v7, v14, v9}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 178
    .line 179
    .line 180
    :cond_5
    move-object/from16 v13, v17

    .line 181
    .line 182
    move-object/from16 v9, v18

    .line 183
    .line 184
    goto :goto_0

    .line 185
    :cond_6
    invoke-virtual {v14}, Ljava/util/ArrayList;->size()I

    .line 186
    .line 187
    .line 188
    move-result v9

    .line 189
    const/4 v12, 0x0

    .line 190
    :goto_1
    if-ge v12, v9, :cond_a

    .line 191
    .line 192
    invoke-virtual {v14, v12}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 193
    .line 194
    .line 195
    move-result-object v19

    .line 196
    add-int/lit8 v12, v12, 0x1

    .line 197
    .line 198
    move/from16 v20, v9

    .line 199
    .line 200
    move-object/from16 v9, v19

    .line 201
    .line 202
    check-cast v9, Lzp2;

    .line 203
    .line 204
    invoke-virtual {v0, v9}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 205
    .line 206
    .line 207
    move-result-object v19

    .line 208
    if-eqz v19, :cond_9

    .line 209
    .line 210
    move-object/from16 v21, v0

    .line 211
    .line 212
    move-object/from16 v0, v19

    .line 213
    .line 214
    check-cast v0, Lyp2;

    .line 215
    .line 216
    invoke-virtual {v8, v0}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 217
    .line 218
    .line 219
    move-result-object v0

    .line 220
    check-cast v0, Landroid/hardware/camera2/params/OutputConfiguration;

    .line 221
    .line 222
    if-eqz v0, :cond_7

    .line 223
    .line 224
    invoke-virtual {v0}, Landroid/hardware/camera2/params/OutputConfiguration;->getSurface()Landroid/view/Surface;

    .line 225
    .line 226
    .line 227
    move-result-object v0

    .line 228
    goto :goto_2

    .line 229
    :cond_7
    new-instance v0, Lbq2;

    .line 230
    .line 231
    invoke-direct {v0, v13}, Lbq2;-><init>(I)V

    .line 232
    .line 233
    .line 234
    invoke-interface {v3, v0}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 235
    .line 236
    .line 237
    move-result-object v0

    .line 238
    check-cast v0, Landroid/view/Surface;

    .line 239
    .line 240
    :goto_2
    if-eqz v0, :cond_8

    .line 241
    .line 242
    iget v9, v9, Lzp2;->a:I

    .line 243
    .line 244
    move/from16 v19, v10

    .line 245
    .line 246
    new-instance v10, Lp02;

    .line 247
    .line 248
    invoke-direct {v10, v9}, Lp02;-><init>(I)V

    .line 249
    .line 250
    .line 251
    invoke-interface {v7, v10, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 252
    .line 253
    .line 254
    move/from16 v10, v19

    .line 255
    .line 256
    :cond_8
    move/from16 v9, v20

    .line 257
    .line 258
    move-object/from16 v0, v21

    .line 259
    .line 260
    goto :goto_1

    .line 261
    :cond_9
    invoke-static {v11}, Lyt2;->d(Ljava/lang/String;)V

    .line 262
    .line 263
    .line 264
    return-object v17

    .line 265
    :cond_a
    move-object/from16 v13, v17

    .line 266
    .line 267
    move-object/from16 v9, v18

    .line 268
    .line 269
    const/4 v12, 0x1

    .line 270
    goto/16 :goto_0

    .line 271
    .line 272
    :cond_b
    move-object/from16 v17, v13

    .line 273
    .line 274
    iget-object v0, v2, Laq2;->Z:Ljava/util/List;

    .line 275
    .line 276
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 277
    .line 278
    .line 279
    move-result-object v9

    .line 280
    move-object/from16 v10, v17

    .line 281
    .line 282
    :goto_3
    invoke-interface {v9}, Ljava/util/Iterator;->hasNext()Z

    .line 283
    .line 284
    .line 285
    move-result v0

    .line 286
    if-eqz v0, :cond_24

    .line 287
    .line 288
    invoke-interface {v9}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 289
    .line 290
    .line 291
    move-result-object v0

    .line 292
    check-cast v0, Lyp2;

    .line 293
    .line 294
    iget-object v11, v0, Lyp2;->m:Ljava/util/ArrayList;

    .line 295
    .line 296
    iget-object v12, v0, Lyp2;->m:Ljava/util/ArrayList;

    .line 297
    .line 298
    iget-object v13, v0, Lyp2;->l:Ljava/util/List;

    .line 299
    .line 300
    iget-object v14, v0, Lyp2;->f:Lhw1;

    .line 301
    .line 302
    iget-object v15, v0, Lyp2;->e:Ljava/lang/Integer;

    .line 303
    .line 304
    move-object/from16 v18, v9

    .line 305
    .line 306
    iget-object v9, v0, Lyp2;->d:Ljava/lang/String;

    .line 307
    .line 308
    move-object/from16 v19, v12

    .line 309
    .line 310
    new-instance v12, Ljava/util/ArrayList;

    .line 311
    .line 312
    invoke-direct {v12}, Ljava/util/ArrayList;-><init>()V

    .line 313
    .line 314
    .line 315
    move-object/from16 v26, v13

    .line 316
    .line 317
    invoke-virtual {v11}, Ljava/util/ArrayList;->size()I

    .line 318
    .line 319
    .line 320
    move-result v13

    .line 321
    move-object/from16 v21, v14

    .line 322
    .line 323
    const/4 v14, 0x0

    .line 324
    :goto_4
    if-ge v14, v13, :cond_d

    .line 325
    .line 326
    invoke-virtual {v11, v14}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 327
    .line 328
    .line 329
    move-result-object v20

    .line 330
    add-int/lit8 v14, v14, 0x1

    .line 331
    .line 332
    move/from16 v22, v13

    .line 333
    .line 334
    move-object/from16 v13, v20

    .line 335
    .line 336
    check-cast v13, Lxv;

    .line 337
    .line 338
    iget v13, v13, Lxv;->a:I

    .line 339
    .line 340
    move/from16 v20, v14

    .line 341
    .line 342
    new-instance v14, Lbq2;

    .line 343
    .line 344
    invoke-direct {v14, v13}, Lbq2;-><init>(I)V

    .line 345
    .line 346
    .line 347
    invoke-interface {v3, v14}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 348
    .line 349
    .line 350
    move-result-object v13

    .line 351
    check-cast v13, Landroid/view/Surface;

    .line 352
    .line 353
    if-eqz v13, :cond_c

    .line 354
    .line 355
    invoke-virtual {v12, v13}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 356
    .line 357
    .line 358
    :cond_c
    move/from16 v14, v20

    .line 359
    .line 360
    move/from16 v13, v22

    .line 361
    .line 362
    goto :goto_4

    .line 363
    :cond_d
    invoke-virtual {v8, v0}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 364
    .line 365
    .line 366
    move-result-object v13

    .line 367
    check-cast v13, Landroid/hardware/camera2/params/OutputConfiguration;

    .line 368
    .line 369
    const-string v14, "!"

    .line 370
    .line 371
    move-object/from16 v32, v8

    .line 372
    .line 373
    const-string v8, "! Missing surfaces for "

    .line 374
    .line 375
    move-object/from16 v33, v12

    .line 376
    .line 377
    const-string v12, "Surfaces are not yet available for "

    .line 378
    .line 379
    if-eqz v13, :cond_11

    .line 380
    .line 381
    invoke-virtual/range {v33 .. v33}, Ljava/util/ArrayList;->size()I

    .line 382
    .line 383
    .line 384
    move-result v9

    .line 385
    invoke-virtual {v11}, Ljava/util/ArrayList;->size()I

    .line 386
    .line 387
    .line 388
    move-result v15

    .line 389
    if-ne v9, v15, :cond_e

    .line 390
    .line 391
    new-instance v0, Lc6;

    .line 392
    .line 393
    invoke-direct {v0, v13}, Lc6;-><init>(Landroid/hardware/camera2/params/OutputConfiguration;)V

    .line 394
    .line 395
    .line 396
    invoke-virtual {v5, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 397
    .line 398
    .line 399
    move-object/from16 v34, v7

    .line 400
    .line 401
    move-object/from16 v35, v10

    .line 402
    .line 403
    goto/16 :goto_c

    .line 404
    .line 405
    :cond_e
    new-instance v1, Ljava/util/ArrayList;

    .line 406
    .line 407
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 408
    .line 409
    .line 410
    invoke-virtual {v11}, Ljava/util/ArrayList;->size()I

    .line 411
    .line 412
    .line 413
    move-result v2

    .line 414
    const/4 v4, 0x0

    .line 415
    :cond_f
    :goto_5
    if-ge v4, v2, :cond_10

    .line 416
    .line 417
    invoke-virtual {v11, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 418
    .line 419
    .line 420
    move-result-object v5

    .line 421
    add-int/lit8 v4, v4, 0x1

    .line 422
    .line 423
    move-object v6, v5

    .line 424
    check-cast v6, Lxv;

    .line 425
    .line 426
    iget v6, v6, Lxv;->a:I

    .line 427
    .line 428
    new-instance v7, Lbq2;

    .line 429
    .line 430
    invoke-direct {v7, v6}, Lbq2;-><init>(I)V

    .line 431
    .line 432
    .line 433
    invoke-interface {v3, v7}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 434
    .line 435
    .line 436
    move-result v6

    .line 437
    if-nez v6, :cond_f

    .line 438
    .line 439
    invoke-virtual {v1, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 440
    .line 441
    .line 442
    goto :goto_5

    .line 443
    :cond_10
    invoke-static {v12, v0, v8, v1, v14}, Lw41;->f(Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)V

    .line 444
    .line 445
    .line 446
    return-object v17

    .line 447
    :cond_11
    const-string v13, "Failed to create AndroidOutputConfiguration for "

    .line 448
    .line 449
    const/16 v20, -0x1

    .line 450
    .line 451
    move-object/from16 v22, v15

    .line 452
    .line 453
    const-string v15, "CXCP"

    .line 454
    .line 455
    move-object/from16 v34, v7

    .line 456
    .line 457
    if-eqz v21, :cond_16

    .line 458
    .line 459
    invoke-virtual/range {v33 .. v33}, Ljava/util/ArrayList;->size()I

    .line 460
    .line 461
    .line 462
    move-result v7

    .line 463
    move-object/from16 v35, v10

    .line 464
    .line 465
    invoke-virtual {v11}, Ljava/util/ArrayList;->size()I

    .line 466
    .line 467
    .line 468
    move-result v10

    .line 469
    if-eq v7, v10, :cond_17

    .line 470
    .line 471
    iget-object v7, v0, Lyp2;->b:Landroid/util/Size;

    .line 472
    .line 473
    invoke-virtual/range {v21 .. v21}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 474
    .line 475
    .line 476
    iget-object v8, v0, Lyp2;->g:Ly02;

    .line 477
    .line 478
    iget-object v10, v0, Lyp2;->h:Lc12;

    .line 479
    .line 480
    iget-object v12, v0, Lyp2;->i:Lx02;

    .line 481
    .line 482
    iget-object v14, v0, Lyp2;->j:La12;

    .line 483
    .line 484
    move-object/from16 v27, v7

    .line 485
    .line 486
    invoke-virtual/range {v19 .. v19}, Ljava/util/ArrayList;->size()I

    .line 487
    .line 488
    .line 489
    move-result v7

    .line 490
    move-object/from16 v23, v8

    .line 491
    .line 492
    const/4 v8, 0x1

    .line 493
    if-le v7, v8, :cond_12

    .line 494
    .line 495
    const/16 v28, 0x1

    .line 496
    .line 497
    goto :goto_6

    .line 498
    :cond_12
    const/16 v28, 0x0

    .line 499
    .line 500
    :goto_6
    if-eqz v22, :cond_13

    .line 501
    .line 502
    invoke-virtual/range {v22 .. v22}, Ljava/lang/Integer;->intValue()I

    .line 503
    .line 504
    .line 505
    move-result v20

    .line 506
    :cond_13
    move/from16 v29, v20

    .line 507
    .line 508
    invoke-static {v9, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 509
    .line 510
    .line 511
    move-result v7

    .line 512
    if-nez v7, :cond_14

    .line 513
    .line 514
    move-object/from16 v30, v9

    .line 515
    .line 516
    goto :goto_7

    .line 517
    :cond_14
    move-object/from16 v30, v17

    .line 518
    .line 519
    :goto_7
    const/16 v20, 0x0

    .line 520
    .line 521
    const/16 v31, 0x2

    .line 522
    .line 523
    const/16 v19, 0x0

    .line 524
    .line 525
    move-object/from16 v24, v12

    .line 526
    .line 527
    move-object/from16 v25, v14

    .line 528
    .line 529
    move-object/from16 v22, v23

    .line 530
    .line 531
    move-object/from16 v23, v10

    .line 532
    .line 533
    invoke-static/range {v19 .. v31}, La24;->h(Landroid/view/Surface;Ljava/lang/Integer;Lhw1;Ly02;Lc12;Lx02;La12;Ljava/util/List;Landroid/util/Size;ZILjava/lang/String;I)Lc6;

    .line 534
    .line 535
    .line 536
    move-result-object v7

    .line 537
    if-nez v7, :cond_15

    .line 538
    .line 539
    new-instance v7, Ljava/lang/StringBuilder;

    .line 540
    .line 541
    invoke-direct {v7, v13}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 542
    .line 543
    .line 544
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 545
    .line 546
    .line 547
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 548
    .line 549
    .line 550
    move-result-object v0

    .line 551
    invoke-static {v15, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 552
    .line 553
    .line 554
    goto/16 :goto_c

    .line 555
    .line 556
    :cond_15
    invoke-virtual {v5, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 557
    .line 558
    .line 559
    invoke-virtual {v11}, Ljava/util/ArrayList;->size()I

    .line 560
    .line 561
    .line 562
    move-result v0

    .line 563
    const/4 v8, 0x0

    .line 564
    :goto_8
    if-ge v8, v0, :cond_20

    .line 565
    .line 566
    invoke-virtual {v11, v8}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 567
    .line 568
    .line 569
    move-result-object v9

    .line 570
    add-int/lit8 v8, v8, 0x1

    .line 571
    .line 572
    check-cast v9, Lxv;

    .line 573
    .line 574
    iget v9, v9, Lxv;->a:I

    .line 575
    .line 576
    new-instance v10, Lbq2;

    .line 577
    .line 578
    invoke-direct {v10, v9}, Lbq2;-><init>(I)V

    .line 579
    .line 580
    .line 581
    invoke-interface {v6, v10, v7}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 582
    .line 583
    .line 584
    goto :goto_8

    .line 585
    :cond_16
    move-object/from16 v35, v10

    .line 586
    .line 587
    :cond_17
    invoke-virtual/range {v33 .. v33}, Ljava/util/ArrayList;->size()I

    .line 588
    .line 589
    .line 590
    move-result v7

    .line 591
    invoke-virtual {v11}, Ljava/util/ArrayList;->size()I

    .line 592
    .line 593
    .line 594
    move-result v10

    .line 595
    if-ne v7, v10, :cond_21

    .line 596
    .line 597
    invoke-static/range {v33 .. v33}, Lp20;->y(Ljava/util/List;)Ljava/lang/Object;

    .line 598
    .line 599
    .line 600
    move-result-object v7

    .line 601
    check-cast v7, Landroid/view/Surface;

    .line 602
    .line 603
    iget-object v8, v0, Lyp2;->g:Ly02;

    .line 604
    .line 605
    iget-object v10, v0, Lyp2;->h:Lc12;

    .line 606
    .line 607
    iget-object v12, v0, Lyp2;->i:Lx02;

    .line 608
    .line 609
    iget-object v14, v0, Lyp2;->j:La12;

    .line 610
    .line 611
    move-object/from16 v21, v7

    .line 612
    .line 613
    iget-object v7, v0, Lyp2;->b:Landroid/util/Size;

    .line 614
    .line 615
    move-object/from16 v27, v7

    .line 616
    .line 617
    invoke-virtual/range {v19 .. v19}, Ljava/util/ArrayList;->size()I

    .line 618
    .line 619
    .line 620
    move-result v7

    .line 621
    move-object/from16 v23, v10

    .line 622
    .line 623
    const/4 v10, 0x1

    .line 624
    if-le v7, v10, :cond_18

    .line 625
    .line 626
    move/from16 v28, v10

    .line 627
    .line 628
    goto :goto_9

    .line 629
    :cond_18
    const/16 v28, 0x0

    .line 630
    .line 631
    :goto_9
    if-eqz v22, :cond_19

    .line 632
    .line 633
    invoke-virtual/range {v22 .. v22}, Ljava/lang/Integer;->intValue()I

    .line 634
    .line 635
    .line 636
    move-result v20

    .line 637
    :cond_19
    move/from16 v29, v20

    .line 638
    .line 639
    invoke-static {v9, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 640
    .line 641
    .line 642
    move-result v7

    .line 643
    if-nez v7, :cond_1a

    .line 644
    .line 645
    move-object/from16 v30, v9

    .line 646
    .line 647
    goto :goto_a

    .line 648
    :cond_1a
    move-object/from16 v30, v17

    .line 649
    .line 650
    :goto_a
    const/16 v31, 0x6

    .line 651
    .line 652
    const/16 v20, 0x0

    .line 653
    .line 654
    move-object/from16 v19, v21

    .line 655
    .line 656
    const/16 v21, 0x0

    .line 657
    .line 658
    move-object/from16 v22, v8

    .line 659
    .line 660
    move-object/from16 v24, v12

    .line 661
    .line 662
    move-object/from16 v25, v14

    .line 663
    .line 664
    invoke-static/range {v19 .. v31}, La24;->h(Landroid/view/Surface;Ljava/lang/Integer;Lhw1;Ly02;Lc12;Lx02;La12;Ljava/util/List;Landroid/util/Size;ZILjava/lang/String;I)Lc6;

    .line 665
    .line 666
    .line 667
    move-result-object v7

    .line 668
    if-nez v7, :cond_1b

    .line 669
    .line 670
    new-instance v7, Ljava/lang/StringBuilder;

    .line 671
    .line 672
    invoke-direct {v7, v13}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 673
    .line 674
    .line 675
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 676
    .line 677
    .line 678
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 679
    .line 680
    .line 681
    move-result-object v0

    .line 682
    invoke-static {v15, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 683
    .line 684
    .line 685
    goto :goto_c

    .line 686
    :cond_1b
    :try_start_0
    invoke-static/range {v33 .. v33}, Lp20;->v(Ljava/lang/Iterable;)Ljava/util/List;

    .line 687
    .line 688
    .line 689
    move-result-object v0

    .line 690
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 691
    .line 692
    .line 693
    move-result-object v0

    .line 694
    :goto_b
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 695
    .line 696
    .line 697
    move-result v8

    .line 698
    if-eqz v8, :cond_1c

    .line 699
    .line 700
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 701
    .line 702
    .line 703
    move-result-object v8

    .line 704
    check-cast v8, Landroid/view/Surface;

    .line 705
    .line 706
    invoke-virtual {v7, v8}, Lc6;->d(Landroid/view/Surface;)V
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 707
    .line 708
    .line 709
    goto :goto_b

    .line 710
    :cond_1c
    iget-object v0, v1, Ljs;->e:Lwv;

    .line 711
    .line 712
    if-eqz v0, :cond_1f

    .line 713
    .line 714
    iget-object v8, v2, Laq2;->Y:Ljava/util/LinkedHashMap;

    .line 715
    .line 716
    invoke-virtual {v8, v0}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 717
    .line 718
    .line 719
    move-result-object v0

    .line 720
    check-cast v0, Lxv;

    .line 721
    .line 722
    if-eqz v0, :cond_1e

    .line 723
    .line 724
    if-nez v35, :cond_1d

    .line 725
    .line 726
    invoke-virtual {v11, v0}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 727
    .line 728
    .line 729
    move-result v0

    .line 730
    if-eqz v0, :cond_1d

    .line 731
    .line 732
    move-object v10, v7

    .line 733
    move-object/from16 v9, v18

    .line 734
    .line 735
    move-object/from16 v8, v32

    .line 736
    .line 737
    move-object/from16 v7, v34

    .line 738
    .line 739
    goto/16 :goto_3

    .line 740
    .line 741
    :cond_1d
    invoke-virtual {v5, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 742
    .line 743
    .line 744
    goto :goto_c

    .line 745
    :cond_1e
    const-string v0, "Postview Stream in StreamGraph cannot be null for reprocessing request"

    .line 746
    .line 747
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 748
    .line 749
    .line 750
    return-object v17

    .line 751
    :cond_1f
    invoke-virtual {v5, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 752
    .line 753
    .line 754
    goto :goto_c

    .line 755
    :catch_0
    move-exception v0

    .line 756
    new-instance v8, Ljava/lang/StringBuilder;

    .line 757
    .line 758
    const-string v9, "Failed to add Surfaces to "

    .line 759
    .line 760
    invoke-direct {v8, v9}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 761
    .line 762
    .line 763
    invoke-virtual {v8, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 764
    .line 765
    .line 766
    invoke-virtual {v8}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 767
    .line 768
    .line 769
    move-result-object v7

    .line 770
    invoke-static {v15, v7, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 771
    .line 772
    .line 773
    :cond_20
    :goto_c
    move-object/from16 v9, v18

    .line 774
    .line 775
    move-object/from16 v8, v32

    .line 776
    .line 777
    move-object/from16 v7, v34

    .line 778
    .line 779
    move-object/from16 v10, v35

    .line 780
    .line 781
    goto/16 :goto_3

    .line 782
    .line 783
    :cond_21
    new-instance v1, Ljava/util/ArrayList;

    .line 784
    .line 785
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 786
    .line 787
    .line 788
    invoke-virtual {v11}, Ljava/util/ArrayList;->size()I

    .line 789
    .line 790
    .line 791
    move-result v2

    .line 792
    const/4 v4, 0x0

    .line 793
    :cond_22
    :goto_d
    if-ge v4, v2, :cond_23

    .line 794
    .line 795
    invoke-virtual {v11, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 796
    .line 797
    .line 798
    move-result-object v5

    .line 799
    add-int/lit8 v4, v4, 0x1

    .line 800
    .line 801
    move-object v6, v5

    .line 802
    check-cast v6, Lxv;

    .line 803
    .line 804
    iget v6, v6, Lxv;->a:I

    .line 805
    .line 806
    new-instance v7, Lbq2;

    .line 807
    .line 808
    invoke-direct {v7, v6}, Lbq2;-><init>(I)V

    .line 809
    .line 810
    .line 811
    invoke-interface {v3, v7}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 812
    .line 813
    .line 814
    move-result v6

    .line 815
    if-nez v6, :cond_22

    .line 816
    .line 817
    invoke-virtual {v1, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 818
    .line 819
    .line 820
    goto :goto_d

    .line 821
    :cond_23
    invoke-static {v12, v0, v8, v1, v14}, Lw41;->f(Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)V

    .line 822
    .line 823
    .line 824
    return-object v17

    .line 825
    :cond_24
    move-object/from16 v34, v7

    .line 826
    .line 827
    move-object/from16 v35, v10

    .line 828
    .line 829
    new-instance v0, Ll02;

    .line 830
    .line 831
    move-object/from16 v1, v34

    .line 832
    .line 833
    move-object/from16 v7, v35

    .line 834
    .line 835
    invoke-direct {v0, v5, v6, v7, v1}, Ll02;-><init>(Ljava/util/ArrayList;Ljava/util/LinkedHashMap;Lc6;Ljava/util/LinkedHashMap;)V

    .line 836
    .line 837
    .line 838
    return-object v0
.end method
