.class public final synthetic Lnk2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lok2;


# direct methods
.method public synthetic constructor <init>(Lok2;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lnk2;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lnk2;->X:Lok2;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-byte v1, v0, Lnk2;->W:B

    .line 4
    .line 5
    const-string v2, "Check failed."

    .line 6
    .line 7
    const/4 v3, 0x0

    .line 8
    iget-object v0, v0, Lnk2;->X:Lok2;

    .line 9
    .line 10
    packed-switch v1, :pswitch_data_0

    .line 11
    .line 12
    .line 13
    iget-object v1, v0, Lok2;->d:Lxt2;

    .line 14
    .line 15
    invoke-virtual {v1}, Lxt2;->getValue()Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    check-cast v1, Lkk2;

    .line 20
    .line 21
    invoke-virtual {v1}, Lkk2;->c()Z

    .line 22
    .line 23
    .line 24
    move-result v1

    .line 25
    if-eqz v1, :cond_1

    .line 26
    .line 27
    invoke-virtual {v0}, Lok2;->a()Llk2;

    .line 28
    .line 29
    .line 30
    move-result-object v1

    .line 31
    iget-object v1, v1, Llk2;->b:Lnf;

    .line 32
    .line 33
    if-eqz v1, :cond_0

    .line 34
    .line 35
    new-instance v2, Ljava/util/ArrayList;

    .line 36
    .line 37
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 38
    .line 39
    .line 40
    invoke-virtual {v0}, Lok2;->a()Llk2;

    .line 41
    .line 42
    .line 43
    move-result-object v3

    .line 44
    invoke-virtual {v3}, Llk2;->b()Ljava/util/List;

    .line 45
    .line 46
    .line 47
    move-result-object v3

    .line 48
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 49
    .line 50
    .line 51
    invoke-virtual {v2, v3}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 52
    .line 53
    .line 54
    iget-object v1, v1, Lnf;->a:Lzc0;

    .line 55
    .line 56
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 57
    .line 58
    .line 59
    invoke-virtual {v2, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 60
    .line 61
    .line 62
    invoke-static {v2}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    .line 63
    .line 64
    .line 65
    move-result-object v3

    .line 66
    if-nez v3, :cond_2

    .line 67
    .line 68
    :cond_0
    invoke-virtual {v0}, Lok2;->a()Llk2;

    .line 69
    .line 70
    .line 71
    move-result-object v0

    .line 72
    invoke-virtual {v0}, Llk2;->b()Ljava/util/List;

    .line 73
    .line 74
    .line 75
    move-result-object v3

    .line 76
    goto :goto_0

    .line 77
    :cond_1
    invoke-static {v2}, Lyt2;->d(Ljava/lang/String;)V

    .line 78
    .line 79
    .line 80
    :cond_2
    :goto_0
    return-object v3

    .line 81
    :pswitch_0
    iget-object v0, v0, Lok2;->d:Lxt2;

    .line 82
    .line 83
    invoke-virtual {v0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 84
    .line 85
    .line 86
    move-result-object v1

    .line 87
    check-cast v1, Lkk2;

    .line 88
    .line 89
    invoke-virtual {v1}, Lkk2;->c()Z

    .line 90
    .line 91
    .line 92
    move-result v1

    .line 93
    if-eqz v1, :cond_3

    .line 94
    .line 95
    invoke-virtual {v0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 96
    .line 97
    .line 98
    move-result-object v0

    .line 99
    check-cast v0, Lkk2;

    .line 100
    .line 101
    invoke-virtual {v0}, Lkk2;->b()Llk2;

    .line 102
    .line 103
    .line 104
    move-result-object v3

    .line 105
    goto :goto_1

    .line 106
    :cond_3
    invoke-static {v2}, Lyt2;->d(Ljava/lang/String;)V

    .line 107
    .line 108
    .line 109
    :goto_1
    return-object v3

    .line 110
    :pswitch_1
    new-instance v1, Lkk2;

    .line 111
    .line 112
    invoke-direct {v1}, Lkk2;-><init>()V

    .line 113
    .line 114
    .line 115
    iget-object v2, v0, Lok2;->a:Ljava/util/Collection;

    .line 116
    .line 117
    invoke-interface {v2}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 118
    .line 119
    .line 120
    move-result-object v2

    .line 121
    :goto_2
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 122
    .line 123
    .line 124
    move-result v3

    .line 125
    if-eqz v3, :cond_5

    .line 126
    .line 127
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 128
    .line 129
    .line 130
    move-result-object v3

    .line 131
    check-cast v3, Lk23;

    .line 132
    .line 133
    iget-boolean v4, v0, Lok2;->b:Z

    .line 134
    .line 135
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 136
    .line 137
    .line 138
    if-eqz v4, :cond_4

    .line 139
    .line 140
    iget-object v3, v3, Lk23;->t:Llk2;

    .line 141
    .line 142
    :goto_3
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 143
    .line 144
    .line 145
    goto :goto_4

    .line 146
    :cond_4
    iget-object v3, v3, Lk23;->u:Llk2;

    .line 147
    .line 148
    goto :goto_3

    .line 149
    :goto_4
    invoke-virtual {v1, v3}, Lkk2;->a(Llk2;)V

    .line 150
    .line 151
    .line 152
    goto :goto_2

    .line 153
    :cond_5
    return-object v1

    .line 154
    :pswitch_2
    new-instance v1, Ljava/util/ArrayList;

    .line 155
    .line 156
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 157
    .line 158
    .line 159
    new-instance v2, Ljava/util/ArrayList;

    .line 160
    .line 161
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 162
    .line 163
    .line 164
    iget-object v4, v0, Lok2;->a:Ljava/util/Collection;

    .line 165
    .line 166
    iget-boolean v0, v0, Lok2;->b:Z

    .line 167
    .line 168
    invoke-interface {v4}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 169
    .line 170
    .line 171
    move-result-object v5

    .line 172
    :goto_5
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 173
    .line 174
    .line 175
    move-result v6

    .line 176
    if-eqz v6, :cond_7

    .line 177
    .line 178
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 179
    .line 180
    .line 181
    move-result-object v6

    .line 182
    check-cast v6, Lk23;

    .line 183
    .line 184
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 185
    .line 186
    .line 187
    if-eqz v0, :cond_6

    .line 188
    .line 189
    iget-object v7, v6, Lk23;->t:Llk2;

    .line 190
    .line 191
    :goto_6
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 192
    .line 193
    .line 194
    goto :goto_7

    .line 195
    :cond_6
    iget-object v7, v6, Lk23;->u:Llk2;

    .line 196
    .line 197
    goto :goto_6

    .line 198
    :goto_7
    invoke-virtual {v1, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 199
    .line 200
    .line 201
    iget-object v6, v6, Lk23;->i:Lm33;

    .line 202
    .line 203
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 204
    .line 205
    .line 206
    invoke-virtual {v2, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 207
    .line 208
    .line 209
    goto :goto_5

    .line 210
    :cond_7
    invoke-virtual {v1}, Ljava/util/ArrayList;->isEmpty()Z

    .line 211
    .line 212
    .line 213
    move-result v5

    .line 214
    const/4 v8, 0x0

    .line 215
    const-string v9, "CXCP"

    .line 216
    .line 217
    if-nez v5, :cond_a

    .line 218
    .line 219
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 220
    .line 221
    .line 222
    move-result v5

    .line 223
    move v10, v8

    .line 224
    :cond_8
    if-ge v10, v5, :cond_a

    .line 225
    .line 226
    invoke-virtual {v1, v10}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 227
    .line 228
    .line 229
    move-result-object v11

    .line 230
    add-int/lit8 v10, v10, 0x1

    .line 231
    .line 232
    check-cast v11, Llk2;

    .line 233
    .line 234
    iget-object v11, v11, Llk2;->g:Lix;

    .line 235
    .line 236
    iget v11, v11, Lix;->c:I

    .line 237
    .line 238
    const/4 v12, 0x5

    .line 239
    if-ne v11, v12, :cond_8

    .line 240
    .line 241
    invoke-static {}, Lzi3;->g()Z

    .line 242
    .line 243
    .line 244
    move-result v2

    .line 245
    if-eqz v2, :cond_9

    .line 246
    .line 247
    const-string v2, "ZSL in populateSurfaceToStreamUseCaseMapping()"

    .line 248
    .line 249
    invoke-static {v9, v2}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 250
    .line 251
    .line 252
    :cond_9
    sget-object v2, Lwk0;->W:Lwk0;

    .line 253
    .line 254
    :goto_8
    const-wide/16 v17, 0x1

    .line 255
    .line 256
    goto/16 :goto_c

    .line 257
    .line 258
    :cond_a
    new-instance v5, Ljava/util/LinkedHashMap;

    .line 259
    .line 260
    invoke-direct {v5}, Ljava/util/LinkedHashMap;-><init>()V

    .line 261
    .line 262
    .line 263
    sget-object v10, Lkq2;->a:Lce;

    .line 264
    .line 265
    new-instance v11, Ljava/util/ArrayList;

    .line 266
    .line 267
    invoke-direct {v11, v2}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 268
    .line 269
    .line 270
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 271
    .line 272
    .line 273
    move-result v2

    .line 274
    move v12, v8

    .line 275
    :cond_b
    if-ge v12, v2, :cond_10

    .line 276
    .line 277
    invoke-virtual {v1, v12}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 278
    .line 279
    .line 280
    move-result-object v13

    .line 281
    add-int/lit8 v12, v12, 0x1

    .line 282
    .line 283
    check-cast v13, Llk2;

    .line 284
    .line 285
    iget-object v14, v13, Llk2;->g:Lix;

    .line 286
    .line 287
    iget-object v14, v14, Lix;->b:Li02;

    .line 288
    .line 289
    iget-object v14, v14, Li02;->W:Ljava/util/TreeMap;

    .line 290
    .line 291
    invoke-virtual {v14, v10}, Ljava/util/TreeMap;->containsKey(Ljava/lang/Object;)Z

    .line 292
    .line 293
    .line 294
    move-result v14

    .line 295
    const/4 v15, 0x1

    .line 296
    if-eqz v14, :cond_d

    .line 297
    .line 298
    invoke-virtual {v13}, Llk2;->b()Ljava/util/List;

    .line 299
    .line 300
    .line 301
    move-result-object v14

    .line 302
    invoke-interface {v14}, Ljava/util/List;->size()I

    .line 303
    .line 304
    .line 305
    move-result v14

    .line 306
    if-eq v14, v15, :cond_d

    .line 307
    .line 308
    invoke-static {}, Lzi3;->g()Z

    .line 309
    .line 310
    .line 311
    move-result v2

    .line 312
    if-eqz v2, :cond_c

    .line 313
    .line 314
    invoke-virtual {v13}, Llk2;->b()Ljava/util/List;

    .line 315
    .line 316
    .line 317
    move-result-object v2

    .line 318
    invoke-interface {v2}, Ljava/util/List;->size()I

    .line 319
    .line 320
    .line 321
    move-result v2

    .line 322
    new-instance v10, Ljava/lang/StringBuilder;

    .line 323
    .line 324
    const-string v11, "StreamUseCaseUtil: SessionConfig has stream use case but also contains "

    .line 325
    .line 326
    invoke-direct {v10, v11}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 327
    .line 328
    .line 329
    invoke-virtual {v10, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 330
    .line 331
    .line 332
    const-string v2, " surfaces, abort populateSurfaceToStreamUseCaseMapping()."

    .line 333
    .line 334
    invoke-virtual {v10, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 335
    .line 336
    .line 337
    invoke-virtual {v10}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 338
    .line 339
    .line 340
    move-result-object v2

    .line 341
    invoke-static {v9, v2}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 342
    .line 343
    .line 344
    move-object v2, v5

    .line 345
    goto :goto_8

    .line 346
    :cond_c
    const-wide/16 v17, 0x1

    .line 347
    .line 348
    goto/16 :goto_b

    .line 349
    .line 350
    :cond_d
    iget-object v13, v13, Llk2;->g:Lix;

    .line 351
    .line 352
    iget-object v13, v13, Lix;->b:Li02;

    .line 353
    .line 354
    iget-object v13, v13, Li02;->W:Ljava/util/TreeMap;

    .line 355
    .line 356
    invoke-virtual {v13, v10}, Ljava/util/TreeMap;->containsKey(Ljava/lang/Object;)Z

    .line 357
    .line 358
    .line 359
    move-result v13

    .line 360
    if-eqz v13, :cond_b

    .line 361
    .line 362
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 363
    .line 364
    .line 365
    move-result v2

    .line 366
    move v12, v8

    .line 367
    move v13, v12

    .line 368
    :goto_9
    if-ge v13, v2, :cond_10

    .line 369
    .line 370
    invoke-virtual {v1, v13}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 371
    .line 372
    .line 373
    move-result-object v14

    .line 374
    add-int/lit8 v13, v13, 0x1

    .line 375
    .line 376
    check-cast v14, Llk2;

    .line 377
    .line 378
    invoke-virtual {v11, v12}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 379
    .line 380
    .line 381
    move-result-object v16

    .line 382
    check-cast v16, Lm33;

    .line 383
    .line 384
    const-wide/16 v17, 0x1

    .line 385
    .line 386
    invoke-interface/range {v16 .. v16}, Lm33;->w()Lo33;

    .line 387
    .line 388
    .line 389
    move-result-object v6

    .line 390
    sget-object v7, Lo33;->b0:Lo33;

    .line 391
    .line 392
    if-ne v6, v7, :cond_e

    .line 393
    .line 394
    invoke-virtual {v14}, Llk2;->b()Ljava/util/List;

    .line 395
    .line 396
    .line 397
    move-result-object v6

    .line 398
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 399
    .line 400
    .line 401
    invoke-interface {v6}, Ljava/util/Collection;->isEmpty()Z

    .line 402
    .line 403
    .line 404
    move-result v6

    .line 405
    xor-int/2addr v6, v15

    .line 406
    const-string v7, "MeteringRepeating should contain a surface"

    .line 407
    .line 408
    invoke-static {v7, v6}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 409
    .line 410
    .line 411
    invoke-virtual {v14}, Llk2;->b()Ljava/util/List;

    .line 412
    .line 413
    .line 414
    move-result-object v6

    .line 415
    invoke-interface {v6, v8}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 416
    .line 417
    .line 418
    move-result-object v6

    .line 419
    invoke-static/range {v17 .. v18}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 420
    .line 421
    .line 422
    move-result-object v7

    .line 423
    invoke-interface {v5, v6, v7}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 424
    .line 425
    .line 426
    goto :goto_a

    .line 427
    :cond_e
    iget-object v6, v14, Llk2;->g:Lix;

    .line 428
    .line 429
    iget-object v6, v6, Lix;->b:Li02;

    .line 430
    .line 431
    iget-object v6, v6, Li02;->W:Ljava/util/TreeMap;

    .line 432
    .line 433
    invoke-virtual {v6, v10}, Ljava/util/TreeMap;->containsKey(Ljava/lang/Object;)Z

    .line 434
    .line 435
    .line 436
    move-result v6

    .line 437
    if-eqz v6, :cond_f

    .line 438
    .line 439
    invoke-virtual {v14}, Llk2;->b()Ljava/util/List;

    .line 440
    .line 441
    .line 442
    move-result-object v6

    .line 443
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 444
    .line 445
    .line 446
    invoke-interface {v6}, Ljava/util/Collection;->isEmpty()Z

    .line 447
    .line 448
    .line 449
    move-result v6

    .line 450
    if-nez v6, :cond_f

    .line 451
    .line 452
    invoke-virtual {v14}, Llk2;->b()Ljava/util/List;

    .line 453
    .line 454
    .line 455
    move-result-object v6

    .line 456
    invoke-interface {v6, v8}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 457
    .line 458
    .line 459
    move-result-object v6

    .line 460
    iget-object v7, v14, Llk2;->g:Lix;

    .line 461
    .line 462
    iget-object v7, v7, Lix;->b:Li02;

    .line 463
    .line 464
    invoke-virtual {v7, v10}, Li02;->e(Lce;)Ljava/lang/Object;

    .line 465
    .line 466
    .line 467
    move-result-object v7

    .line 468
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 469
    .line 470
    .line 471
    invoke-interface {v5, v6, v7}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 472
    .line 473
    .line 474
    :cond_f
    :goto_a
    add-int/lit8 v12, v12, 0x1

    .line 475
    .line 476
    goto :goto_9

    .line 477
    :cond_10
    const-wide/16 v17, 0x1

    .line 478
    .line 479
    invoke-static {v9}, Lzi3;->f(Ljava/lang/String;)Z

    .line 480
    .line 481
    .line 482
    move-result v2

    .line 483
    if-eqz v2, :cond_11

    .line 484
    .line 485
    new-instance v2, Ljava/lang/StringBuilder;

    .line 486
    .line 487
    const-string v6, "populateSurfaceToStreamUseCaseMapping() - streamUseCaseMap = "

    .line 488
    .line 489
    invoke-direct {v2, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 490
    .line 491
    .line 492
    invoke-virtual {v2, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 493
    .line 494
    .line 495
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 496
    .line 497
    .line 498
    move-result-object v2

    .line 499
    invoke-static {v9, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 500
    .line 501
    .line 502
    :cond_11
    :goto_b
    move-object v2, v5

    .line 503
    :goto_c
    new-instance v5, Ljava/util/LinkedHashMap;

    .line 504
    .line 505
    invoke-direct {v5}, Ljava/util/LinkedHashMap;-><init>()V

    .line 506
    .line 507
    .line 508
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 509
    .line 510
    .line 511
    move-result v6

    .line 512
    :cond_12
    if-ge v8, v6, :cond_15

    .line 513
    .line 514
    invoke-virtual {v1, v8}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 515
    .line 516
    .line 517
    move-result-object v7

    .line 518
    add-int/lit8 v8, v8, 0x1

    .line 519
    .line 520
    check-cast v7, Llk2;

    .line 521
    .line 522
    invoke-virtual {v7}, Llk2;->b()Ljava/util/List;

    .line 523
    .line 524
    .line 525
    move-result-object v9

    .line 526
    iget-object v7, v7, Llk2;->g:Lix;

    .line 527
    .line 528
    invoke-interface {v9}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 529
    .line 530
    .line 531
    move-result-object v9

    .line 532
    :goto_d
    invoke-interface {v9}, Ljava/util/Iterator;->hasNext()Z

    .line 533
    .line 534
    .line 535
    move-result v10

    .line 536
    if-eqz v10, :cond_12

    .line 537
    .line 538
    invoke-interface {v9}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 539
    .line 540
    .line 541
    move-result-object v10

    .line 542
    check-cast v10, Lzc0;

    .line 543
    .line 544
    iget-object v11, v7, Lix;->b:Li02;

    .line 545
    .line 546
    sget-object v12, Lyp;->l0:Lce;

    .line 547
    .line 548
    iget-object v13, v11, Li02;->W:Ljava/util/TreeMap;

    .line 549
    .line 550
    invoke-virtual {v13, v12}, Ljava/util/TreeMap;->containsKey(Ljava/lang/Object;)Z

    .line 551
    .line 552
    .line 553
    move-result v13

    .line 554
    if-eqz v13, :cond_13

    .line 555
    .line 556
    invoke-virtual {v11, v12}, Li02;->e(Lce;)Ljava/lang/Object;

    .line 557
    .line 558
    .line 559
    move-result-object v13

    .line 560
    if-eqz v13, :cond_13

    .line 561
    .line 562
    invoke-virtual {v11, v12}, Li02;->e(Lce;)Ljava/lang/Object;

    .line 563
    .line 564
    .line 565
    move-result-object v11

    .line 566
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 567
    .line 568
    .line 569
    invoke-interface {v5, v10, v11}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 570
    .line 571
    .line 572
    goto :goto_d

    .line 573
    :cond_13
    iget-object v11, v10, Lzc0;->j:Ljava/lang/Class;

    .line 574
    .line 575
    const-class v12, Landroid/media/MediaCodec;

    .line 576
    .line 577
    invoke-static {v11, v12}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 578
    .line 579
    .line 580
    move-result v11

    .line 581
    if-eqz v11, :cond_14

    .line 582
    .line 583
    move-wide/from16 v11, v17

    .line 584
    .line 585
    goto :goto_e

    .line 586
    :cond_14
    const-wide/16 v11, 0x0

    .line 587
    .line 588
    :goto_e
    invoke-static {v11, v12}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 589
    .line 590
    .line 591
    move-result-object v11

    .line 592
    invoke-interface {v5, v10, v11}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 593
    .line 594
    .line 595
    goto :goto_d

    .line 596
    :cond_15
    new-instance v1, Ljava/util/LinkedHashMap;

    .line 597
    .line 598
    invoke-direct {v1}, Ljava/util/LinkedHashMap;-><init>()V

    .line 599
    .line 600
    .line 601
    invoke-interface {v4}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 602
    .line 603
    .line 604
    move-result-object v4

    .line 605
    :cond_16
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 606
    .line 607
    .line 608
    move-result v6

    .line 609
    if-eqz v6, :cond_1c

    .line 610
    .line 611
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 612
    .line 613
    .line 614
    move-result-object v6

    .line 615
    check-cast v6, Lk23;

    .line 616
    .line 617
    new-instance v7, Lyp;

    .line 618
    .line 619
    iget-object v7, v6, Lk23;->i:Lm33;

    .line 620
    .line 621
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 622
    .line 623
    .line 624
    sget-object v8, Lyp;->p0:Lce;

    .line 625
    .line 626
    const/4 v9, -0x1

    .line 627
    invoke-static {v9}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 628
    .line 629
    .line 630
    move-result-object v10

    .line 631
    invoke-interface {v7, v8, v10}, Lb50;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 632
    .line 633
    .line 634
    move-result-object v8

    .line 635
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 636
    .line 637
    .line 638
    check-cast v8, Ljava/lang/Number;

    .line 639
    .line 640
    invoke-virtual {v8}, Ljava/lang/Number;->intValue()I

    .line 641
    .line 642
    .line 643
    move-result v8

    .line 644
    invoke-static {v8}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 645
    .line 646
    .line 647
    move-result-object v10

    .line 648
    if-eq v8, v9, :cond_17

    .line 649
    .line 650
    move-object v14, v10

    .line 651
    goto :goto_f

    .line 652
    :cond_17
    move-object v14, v3

    .line 653
    :goto_f
    sget-object v8, Lyp;->n0:Lce;

    .line 654
    .line 655
    invoke-interface {v7, v8, v3}, Lb50;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 656
    .line 657
    .line 658
    move-result-object v8

    .line 659
    move-object v15, v8

    .line 660
    check-cast v15, Ljava/lang/Integer;

    .line 661
    .line 662
    sget-object v8, Lyp;->o0:Lce;

    .line 663
    .line 664
    invoke-interface {v7, v8, v3}, Lb50;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 665
    .line 666
    .line 667
    move-result-object v8

    .line 668
    move-object/from16 v16, v8

    .line 669
    .line 670
    check-cast v16, Ljava/lang/Long;

    .line 671
    .line 672
    sget-object v8, Lyp;->s0:Lce;

    .line 673
    .line 674
    invoke-interface {v7, v8, v3}, Lb50;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 675
    .line 676
    .line 677
    move-result-object v8

    .line 678
    move-object/from16 v17, v8

    .line 679
    .line 680
    check-cast v17, Ljava/lang/Integer;

    .line 681
    .line 682
    sget v8, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 683
    .line 684
    const/16 v9, 0x1f

    .line 685
    .line 686
    if-lt v8, v9, :cond_18

    .line 687
    .line 688
    sget-object v8, Lyp;->u0:Lce;

    .line 689
    .line 690
    invoke-interface {v7, v8, v3}, Lb50;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 691
    .line 692
    .line 693
    move-result-object v7

    .line 694
    check-cast v7, Ljava/util/Set;

    .line 695
    .line 696
    move-object/from16 v18, v7

    .line 697
    .line 698
    goto :goto_10

    .line 699
    :cond_18
    move-object/from16 v18, v3

    .line 700
    .line 701
    :goto_10
    if-eqz v0, :cond_19

    .line 702
    .line 703
    iget-object v6, v6, Lk23;->t:Llk2;

    .line 704
    .line 705
    :goto_11
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 706
    .line 707
    .line 708
    goto :goto_12

    .line 709
    :cond_19
    iget-object v6, v6, Lk23;->u:Llk2;

    .line 710
    .line 711
    goto :goto_11

    .line 712
    :goto_12
    invoke-virtual {v6}, Llk2;->b()Ljava/util/List;

    .line 713
    .line 714
    .line 715
    move-result-object v6

    .line 716
    invoke-interface {v6}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 717
    .line 718
    .line 719
    move-result-object v6

    .line 720
    :cond_1a
    :goto_13
    invoke-interface {v6}, Ljava/util/Iterator;->hasNext()Z

    .line 721
    .line 722
    .line 723
    move-result v7

    .line 724
    if-eqz v7, :cond_16

    .line 725
    .line 726
    invoke-interface {v6}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 727
    .line 728
    .line 729
    move-result-object v7

    .line 730
    check-cast v7, Lzc0;

    .line 731
    .line 732
    invoke-interface {v2, v7}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 733
    .line 734
    .line 735
    move-result-object v8

    .line 736
    move-object v12, v8

    .line 737
    check-cast v12, Ljava/lang/Long;

    .line 738
    .line 739
    invoke-virtual {v5, v7}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 740
    .line 741
    .line 742
    move-result-object v8

    .line 743
    move-object v13, v8

    .line 744
    check-cast v13, Ljava/lang/Long;

    .line 745
    .line 746
    if-nez v12, :cond_1b

    .line 747
    .line 748
    if-nez v13, :cond_1b

    .line 749
    .line 750
    if-nez v14, :cond_1b

    .line 751
    .line 752
    if-nez v15, :cond_1b

    .line 753
    .line 754
    if-nez v16, :cond_1b

    .line 755
    .line 756
    if-nez v17, :cond_1b

    .line 757
    .line 758
    if-eqz v18, :cond_1a

    .line 759
    .line 760
    :cond_1b
    new-instance v11, Los2;

    .line 761
    .line 762
    invoke-direct/range {v11 .. v18}, Los2;-><init>(Ljava/lang/Long;Ljava/lang/Long;Ljava/lang/Integer;Ljava/lang/Integer;Ljava/lang/Long;Ljava/lang/Integer;Ljava/util/Set;)V

    .line 763
    .line 764
    .line 765
    invoke-interface {v1, v7, v11}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 766
    .line 767
    .line 768
    goto :goto_13

    .line 769
    :cond_1c
    return-object v1

    .line 770
    nop

    .line 771
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
