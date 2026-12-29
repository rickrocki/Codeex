.class public Lmk2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Ljava/util/List;

.field public final b:Landroid/util/Range;

.field public final c:Ljava/util/Set;

.field public final d:Ljava/util/List;

.field public final e:Z

.field public final f:Z

.field public final g:I

.field public final h:Lis;

.field public final i:Lb50;

.field public final j:Ljava/util/List;

.field public final k:Lse0;

.field public final l:Ljava/util/concurrent/ScheduledExecutorService;


# direct methods
.method public constructor <init>(Ljava/util/ArrayList;Ljava/util/List;Landroid/util/Range;Ljava/util/Set;Ljava/util/List;IZLi02;I)V
    .locals 5

    .line 1
    and-int/lit8 v0, p9, 0x8

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    sget-object p3, Lqf;->h:Landroid/util/Range;

    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    :cond_0
    and-int/lit8 v0, p9, 0x10

    .line 11
    .line 12
    if-eqz v0, :cond_1

    .line 13
    .line 14
    sget-object p4, Lyk0;->W:Lyk0;

    .line 15
    .line 16
    :cond_1
    and-int/lit8 v0, p9, 0x20

    .line 17
    .line 18
    if-eqz v0, :cond_2

    .line 19
    .line 20
    sget-object p5, Lvk0;->W:Lvk0;

    .line 21
    .line 22
    :cond_2
    and-int/lit16 v0, p9, 0x80

    .line 23
    .line 24
    const/4 v1, 0x1

    .line 25
    const/4 v2, 0x0

    .line 26
    if-eqz v0, :cond_3

    .line 27
    .line 28
    move v0, v2

    .line 29
    goto :goto_0

    .line 30
    :cond_3
    move v0, v1

    .line 31
    :goto_0
    and-int/lit16 v3, p9, 0x100

    .line 32
    .line 33
    if-eqz v3, :cond_4

    .line 34
    .line 35
    move p6, v2

    .line 36
    :cond_4
    and-int/lit16 p9, p9, 0x800

    .line 37
    .line 38
    if-eqz p9, :cond_5

    .line 39
    .line 40
    sget-object p8, Li02;->Y:Li02;

    .line 41
    .line 42
    invoke-virtual {p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 43
    .line 44
    .line 45
    :cond_5
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 46
    .line 47
    .line 48
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 49
    .line 50
    .line 51
    iput-object p2, p0, Lmk2;->a:Ljava/util/List;

    .line 52
    .line 53
    iput-object p3, p0, Lmk2;->b:Landroid/util/Range;

    .line 54
    .line 55
    iput-object p4, p0, Lmk2;->c:Ljava/util/Set;

    .line 56
    .line 57
    iput-object p5, p0, Lmk2;->d:Ljava/util/List;

    .line 58
    .line 59
    iput-boolean v2, p0, Lmk2;->e:Z

    .line 60
    .line 61
    iput-boolean v0, p0, Lmk2;->f:Z

    .line 62
    .line 63
    iput p6, p0, Lmk2;->g:I

    .line 64
    .line 65
    const/4 p2, 0x0

    .line 66
    iput-object p2, p0, Lmk2;->h:Lis;

    .line 67
    .line 68
    iput-object p8, p0, Lmk2;->i:Lb50;

    .line 69
    .line 70
    invoke-static {p1}, Lp20;->Z(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 71
    .line 72
    .line 73
    move-result-object p4

    .line 74
    invoke-static {p4}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 75
    .line 76
    .line 77
    move-result-object p4

    .line 78
    iput-object p4, p0, Lmk2;->j:Ljava/util/List;

    .line 79
    .line 80
    new-instance p5, Lse0;

    .line 81
    .line 82
    const/4 p6, 0x6

    .line 83
    invoke-direct {p5, p6}, Lse0;-><init>(B)V

    .line 84
    .line 85
    .line 86
    iput-object p5, p0, Lmk2;->k:Lse0;

    .line 87
    .line 88
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 89
    .line 90
    .line 91
    move-result-object p5

    .line 92
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 93
    .line 94
    .line 95
    iput-object p5, p0, Lmk2;->l:Ljava/util/concurrent/ScheduledExecutorService;

    .line 96
    .line 97
    if-eqz p7, :cond_6

    .line 98
    .line 99
    invoke-virtual {p1}, Ljava/util/ArrayList;->isEmpty()Z

    .line 100
    .line 101
    .line 102
    move-result p1

    .line 103
    if-eqz p1, :cond_6

    .line 104
    .line 105
    const-string p0, "SessionConfig must contain at least one UseCase."

    .line 106
    .line 107
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 108
    .line 109
    .line 110
    throw p2

    .line 111
    :cond_6
    sget-object p1, Lqf;->h:Landroid/util/Range;

    .line 112
    .line 113
    invoke-virtual {p3, p1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 114
    .line 115
    .line 116
    move-result p1

    .line 117
    if-nez p1, :cond_8

    .line 118
    .line 119
    invoke-interface {p4}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 120
    .line 121
    .line 122
    move-result-object p1

    .line 123
    :cond_7
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 124
    .line 125
    .line 126
    move-result p3

    .line 127
    if-eqz p3, :cond_8

    .line 128
    .line 129
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 130
    .line 131
    .line 132
    move-result-object p3

    .line 133
    check-cast p3, Lk23;

    .line 134
    .line 135
    iget-object p3, p3, Lk23;->g:Lm33;

    .line 136
    .line 137
    sget-object p4, Lm33;->K:Lce;

    .line 138
    .line 139
    invoke-interface {p3, p4}, Lab2;->h(Lce;)Z

    .line 140
    .line 141
    .line 142
    move-result p3

    .line 143
    if-eqz p3, :cond_7

    .line 144
    .line 145
    const-string p0, "Can\'t set target frame rate on a UseCase (by Preview.Builder.setTargetFrameRate() or VideoCapture.Builder.setTargetFrameRate()) if the frame rate range has already been set in the SessionConfig."

    .line 146
    .line 147
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 148
    .line 149
    .line 150
    throw p2

    .line 151
    :cond_8
    iget-object p1, p0, Lmk2;->d:Ljava/util/List;

    .line 152
    .line 153
    iget-object p3, p0, Lmk2;->c:Ljava/util/Set;

    .line 154
    .line 155
    invoke-interface {p3}, Ljava/util/Set;->isEmpty()Z

    .line 156
    .line 157
    .line 158
    move-result p4

    .line 159
    if-eqz p4, :cond_9

    .line 160
    .line 161
    invoke-interface {p1}, Ljava/util/List;->isEmpty()Z

    .line 162
    .line 163
    .line 164
    move-result p4

    .line 165
    if-nez p4, :cond_2d

    .line 166
    .line 167
    :cond_9
    new-instance p4, Ljava/util/ArrayList;

    .line 168
    .line 169
    const/16 p5, 0xa

    .line 170
    .line 171
    invoke-static {p3, p5}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 172
    .line 173
    .line 174
    move-result p5

    .line 175
    invoke-direct {p4, p5}, Ljava/util/ArrayList;-><init>(I)V

    .line 176
    .line 177
    .line 178
    invoke-interface {p3}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 179
    .line 180
    .line 181
    move-result-object p5

    .line 182
    :goto_1
    invoke-interface {p5}, Ljava/util/Iterator;->hasNext()Z

    .line 183
    .line 184
    .line 185
    move-result p6

    .line 186
    if-eqz p6, :cond_a

    .line 187
    .line 188
    invoke-interface {p5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 189
    .line 190
    .line 191
    move-result-object p6

    .line 192
    check-cast p6, Lq21;

    .line 193
    .line 194
    invoke-virtual {p6}, Lq21;->a()Lar0;

    .line 195
    .line 196
    .line 197
    move-result-object p6

    .line 198
    invoke-virtual {p4, p6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 199
    .line 200
    .line 201
    goto :goto_1

    .line 202
    :cond_a
    invoke-static {p4}, Lp20;->Z(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 203
    .line 204
    .line 205
    move-result-object p4

    .line 206
    invoke-static {p4}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 207
    .line 208
    .line 209
    move-result-object p4

    .line 210
    invoke-interface {p4}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 211
    .line 212
    .line 213
    move-result-object p4

    .line 214
    :cond_b
    invoke-interface {p4}, Ljava/util/Iterator;->hasNext()Z

    .line 215
    .line 216
    .line 217
    move-result p5

    .line 218
    if-eqz p5, :cond_e

    .line 219
    .line 220
    invoke-interface {p4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 221
    .line 222
    .line 223
    move-result-object p5

    .line 224
    check-cast p5, Lar0;

    .line 225
    .line 226
    new-instance p6, Ljava/util/ArrayList;

    .line 227
    .line 228
    invoke-direct {p6}, Ljava/util/ArrayList;-><init>()V

    .line 229
    .line 230
    .line 231
    invoke-interface {p3}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 232
    .line 233
    .line 234
    move-result-object p7

    .line 235
    :cond_c
    :goto_2
    invoke-interface {p7}, Ljava/util/Iterator;->hasNext()Z

    .line 236
    .line 237
    .line 238
    move-result p8

    .line 239
    if-eqz p8, :cond_d

    .line 240
    .line 241
    invoke-interface {p7}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 242
    .line 243
    .line 244
    move-result-object p8

    .line 245
    move-object p9, p8

    .line 246
    check-cast p9, Lq21;

    .line 247
    .line 248
    invoke-virtual {p9}, Lq21;->a()Lar0;

    .line 249
    .line 250
    .line 251
    move-result-object p9

    .line 252
    if-ne p9, p5, :cond_c

    .line 253
    .line 254
    invoke-virtual {p6, p8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 255
    .line 256
    .line 257
    goto :goto_2

    .line 258
    :cond_d
    invoke-virtual {p6}, Ljava/util/ArrayList;->size()I

    .line 259
    .line 260
    .line 261
    move-result p5

    .line 262
    if-le p5, v1, :cond_b

    .line 263
    .line 264
    const-string p0, "requiredFeatures has conflicting feature values: "

    .line 265
    .line 266
    invoke-static {p6, p0}, Lw41;->k(Ljava/lang/Object;Ljava/lang/String;)V

    .line 267
    .line 268
    .line 269
    throw p2

    .line 270
    :cond_e
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 271
    .line 272
    .line 273
    invoke-static {p1}, Lp20;->Z(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 274
    .line 275
    .line 276
    move-result-object p4

    .line 277
    invoke-static {p4}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 278
    .line 279
    .line 280
    move-result-object p4

    .line 281
    invoke-interface {p4}, Ljava/util/List;->size()I

    .line 282
    .line 283
    .line 284
    move-result p4

    .line 285
    invoke-interface {p1}, Ljava/util/List;->size()I

    .line 286
    .line 287
    .line 288
    move-result p5

    .line 289
    if-ne p4, p5, :cond_2f

    .line 290
    .line 291
    invoke-static {p3, p1}, Lp20;->C(Ljava/lang/Iterable;Ljava/lang/Iterable;)Ljava/util/LinkedHashSet;

    .line 292
    .line 293
    .line 294
    move-result-object p1

    .line 295
    invoke-interface {p1}, Ljava/util/Set;->isEmpty()Z

    .line 296
    .line 297
    .line 298
    move-result p3

    .line 299
    if-eqz p3, :cond_2e

    .line 300
    .line 301
    iget-object p0, p0, Lmk2;->j:Ljava/util/List;

    .line 302
    .line 303
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 304
    .line 305
    .line 306
    move-result-object p0

    .line 307
    :cond_f
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 308
    .line 309
    .line 310
    move-result p1

    .line 311
    if-eqz p1, :cond_2d

    .line 312
    .line 313
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 314
    .line 315
    .line 316
    move-result-object p1

    .line 317
    check-cast p1, Lk23;

    .line 318
    .line 319
    sget-object p3, Lz33;->X:Ljb0;

    .line 320
    .line 321
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 322
    .line 323
    .line 324
    invoke-static {p1}, Ljb0;->l(Lk23;)Lz33;

    .line 325
    .line 326
    .line 327
    move-result-object p4

    .line 328
    sget-object p5, Lz33;->d0:Lz33;

    .line 329
    .line 330
    if-eq p4, p5, :cond_2c

    .line 331
    .line 332
    instance-of p4, p1, Ls42;

    .line 333
    .line 334
    if-eqz p4, :cond_10

    .line 335
    .line 336
    const-string p4, "Preview"

    .line 337
    .line 338
    goto :goto_3

    .line 339
    :cond_10
    instance-of p4, p1, Lac1;

    .line 340
    .line 341
    if-eqz p4, :cond_11

    .line 342
    .line 343
    const-string p4, "ImageCapture"

    .line 344
    .line 345
    goto :goto_3

    .line 346
    :cond_11
    instance-of p4, p1, Ljb1;

    .line 347
    .line 348
    if-eqz p4, :cond_12

    .line 349
    .line 350
    const-string p4, "ImageAnalysis"

    .line 351
    .line 352
    goto :goto_3

    .line 353
    :cond_12
    invoke-static {p1}, Lgz3;->d(Lk23;)Z

    .line 354
    .line 355
    .line 356
    move-result p4

    .line 357
    if-eqz p4, :cond_13

    .line 358
    .line 359
    const-string p4, "VideoCapture"

    .line 360
    .line 361
    goto :goto_3

    .line 362
    :cond_13
    const-string p4, "UseCase"

    .line 363
    .line 364
    :goto_3
    sget-object p5, Lar0;->b0:Ljn0;

    .line 365
    .line 366
    invoke-virtual {p5}, La0;->iterator()Ljava/util/Iterator;

    .line 367
    .line 368
    .line 369
    move-result-object p5

    .line 370
    :cond_14
    invoke-interface {p5}, Ljava/util/Iterator;->hasNext()Z

    .line 371
    .line 372
    .line 373
    move-result p6

    .line 374
    const/4 p7, 0x4

    .line 375
    const/4 p8, 0x2

    .line 376
    const/4 p9, 0x3

    .line 377
    if-eqz p6, :cond_1b

    .line 378
    .line 379
    invoke-interface {p5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 380
    .line 381
    .line 382
    move-result-object p6

    .line 383
    move-object v0, p6

    .line 384
    check-cast v0, Lar0;

    .line 385
    .line 386
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 387
    .line 388
    .line 389
    invoke-virtual {v0}, Ljava/lang/Enum;->ordinal()I

    .line 390
    .line 391
    .line 392
    move-result v0

    .line 393
    if-eqz v0, :cond_1a

    .line 394
    .line 395
    if-eq v0, v1, :cond_19

    .line 396
    .line 397
    if-eq v0, p8, :cond_17

    .line 398
    .line 399
    if-eq v0, p9, :cond_16

    .line 400
    .line 401
    if-ne v0, p7, :cond_15

    .line 402
    .line 403
    iget-object v0, p1, Lk23;->g:Lm33;

    .line 404
    .line 405
    sget-object v3, Lm33;->S:Lce;

    .line 406
    .line 407
    sget-object v4, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 408
    .line 409
    invoke-interface {v0, v3, v4}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 410
    .line 411
    .line 412
    move-result-object v0

    .line 413
    sget-object v3, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 414
    .line 415
    invoke-static {v0, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 416
    .line 417
    .line 418
    move-result v0

    .line 419
    goto :goto_4

    .line 420
    :cond_15
    invoke-static {}, Lw41;->a()V

    .line 421
    .line 422
    .line 423
    throw p2

    .line 424
    :cond_16
    iget-object v0, p1, Lk23;->g:Lm33;

    .line 425
    .line 426
    sget-object v3, Lbc1;->b0:Lce;

    .line 427
    .line 428
    invoke-interface {v0, v3}, Lab2;->h(Lce;)Z

    .line 429
    .line 430
    .line 431
    move-result v0

    .line 432
    goto :goto_4

    .line 433
    :cond_17
    iget-object v0, p1, Lk23;->g:Lm33;

    .line 434
    .line 435
    sget-object v3, Lm33;->Q:Lce;

    .line 436
    .line 437
    invoke-interface {v0, v3}, Lab2;->h(Lce;)Z

    .line 438
    .line 439
    .line 440
    move-result v0

    .line 441
    if-nez v0, :cond_18

    .line 442
    .line 443
    iget-object v0, p1, Lk23;->g:Lm33;

    .line 444
    .line 445
    sget-object v3, Lm33;->R:Lce;

    .line 446
    .line 447
    invoke-interface {v0, v3}, Lab2;->h(Lce;)Z

    .line 448
    .line 449
    .line 450
    move-result v0

    .line 451
    if-nez v0, :cond_18

    .line 452
    .line 453
    move v0, v2

    .line 454
    goto :goto_4

    .line 455
    :cond_18
    move v0, v1

    .line 456
    goto :goto_4

    .line 457
    :cond_19
    iget-object v0, p1, Lk23;->g:Lm33;

    .line 458
    .line 459
    sget-object v3, Lm33;->K:Lce;

    .line 460
    .line 461
    invoke-interface {v0, v3}, Lab2;->h(Lce;)Z

    .line 462
    .line 463
    .line 464
    move-result v0

    .line 465
    goto :goto_4

    .line 466
    :cond_1a
    iget-object v0, p1, Lk23;->g:Lm33;

    .line 467
    .line 468
    sget-object v3, Lpc1;->p:Lce;

    .line 469
    .line 470
    invoke-interface {v0, v3}, Lab2;->h(Lce;)Z

    .line 471
    .line 472
    .line 473
    move-result v0

    .line 474
    :goto_4
    if-eqz v0, :cond_14

    .line 475
    .line 476
    goto :goto_5

    .line 477
    :cond_1b
    move-object p6, p2

    .line 478
    :goto_5
    check-cast p6, Lar0;

    .line 479
    .line 480
    if-eqz p6, :cond_f

    .line 481
    .line 482
    invoke-virtual {p6}, Ljava/lang/Enum;->name()Ljava/lang/String;

    .line 483
    .line 484
    .line 485
    move-result-object p0

    .line 486
    invoke-virtual {p6}, Ljava/lang/Enum;->ordinal()I

    .line 487
    .line 488
    .line 489
    move-result p3

    .line 490
    if-eqz p3, :cond_21

    .line 491
    .line 492
    if-eq p3, v1, :cond_20

    .line 493
    .line 494
    if-eq p3, p8, :cond_1e

    .line 495
    .line 496
    if-eq p3, p9, :cond_1d

    .line 497
    .line 498
    if-ne p3, p7, :cond_1c

    .line 499
    .line 500
    const-string p1, "Recorder.Builder.setQualitySelector"

    .line 501
    .line 502
    goto :goto_6

    .line 503
    :cond_1c
    invoke-static {}, Lw41;->a()V

    .line 504
    .line 505
    .line 506
    throw p2

    .line 507
    :cond_1d
    const-string p1, ".Builder.setOutputFormat"

    .line 508
    .line 509
    invoke-virtual {p4, p1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 510
    .line 511
    .line 512
    move-result-object p1

    .line 513
    goto :goto_6

    .line 514
    :cond_1e
    invoke-static {p1}, Lgz3;->d(Lk23;)Z

    .line 515
    .line 516
    .line 517
    move-result p1

    .line 518
    if-eqz p1, :cond_1f

    .line 519
    .line 520
    const-string p1, ".Builder.setVideoStabilizationEnabled"

    .line 521
    .line 522
    invoke-virtual {p4, p1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 523
    .line 524
    .line 525
    move-result-object p1

    .line 526
    goto :goto_6

    .line 527
    :cond_1f
    const-string p1, ".Builder.setPreviewStabilizationEnabled"

    .line 528
    .line 529
    invoke-virtual {p4, p1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 530
    .line 531
    .line 532
    move-result-object p1

    .line 533
    goto :goto_6

    .line 534
    :cond_20
    const-string p1, ".Builder.setTargetFrameRateRange"

    .line 535
    .line 536
    invoke-virtual {p4, p1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 537
    .line 538
    .line 539
    move-result-object p1

    .line 540
    goto :goto_6

    .line 541
    :cond_21
    const-string p1, ".Builder.setDynamicRange"

    .line 542
    .line 543
    invoke-virtual {p4, p1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 544
    .line 545
    .line 546
    move-result-object p1

    .line 547
    :goto_6
    invoke-virtual {p6}, Ljava/lang/Enum;->ordinal()I

    .line 548
    .line 549
    .line 550
    move-result p3

    .line 551
    if-eqz p3, :cond_26

    .line 552
    .line 553
    if-eq p3, v1, :cond_25

    .line 554
    .line 555
    if-eq p3, p8, :cond_24

    .line 556
    .line 557
    if-eq p3, p9, :cond_23

    .line 558
    .line 559
    if-ne p3, p7, :cond_22

    .line 560
    .line 561
    const-string p3, "UHD recording quality"

    .line 562
    .line 563
    goto :goto_7

    .line 564
    :cond_22
    invoke-static {}, Lw41;->a()V

    .line 565
    .line 566
    .line 567
    throw p2

    .line 568
    :cond_23
    const-string p3, "JPEG_R output format"

    .line 569
    .line 570
    goto :goto_7

    .line 571
    :cond_24
    const-string p3, "stabilization"

    .line 572
    .line 573
    goto :goto_7

    .line 574
    :cond_25
    const-string p3, "60 FPS"

    .line 575
    .line 576
    goto :goto_7

    .line 577
    :cond_26
    const-string p3, "HDR"

    .line 578
    .line 579
    :goto_7
    invoke-virtual {p6}, Ljava/lang/Enum;->ordinal()I

    .line 580
    .line 581
    .line 582
    move-result p5

    .line 583
    if-eqz p5, :cond_2b

    .line 584
    .line 585
    if-eq p5, v1, :cond_2a

    .line 586
    .line 587
    if-eq p5, p8, :cond_29

    .line 588
    .line 589
    if-eq p5, p9, :cond_28

    .line 590
    .line 591
    if-eq p5, p7, :cond_27

    .line 592
    .line 593
    invoke-static {}, Lw41;->a()V

    .line 594
    .line 595
    .line 596
    throw p2

    .line 597
    :cond_27
    const-string p5, "GroupableFeatures.UHD_RECORDING"

    .line 598
    .line 599
    goto :goto_8

    .line 600
    :cond_28
    const-string p5, "GroupableFeature.IMAGE_ULTRA_HDR"

    .line 601
    .line 602
    goto :goto_8

    .line 603
    :cond_29
    const-string p5, "GroupableFeature.PREVIEW_STABILIZATION"

    .line 604
    .line 605
    goto :goto_8

    .line 606
    :cond_2a
    const-string p5, "GroupableFeature.FPS_60"

    .line 607
    .line 608
    goto :goto_8

    .line 609
    :cond_2b
    const-string p5, "GroupableFeature.HDR_HLG10"

    .line 610
    .line 611
    :goto_8
    const-string p6, " value is set to "

    .line 612
    .line 613
    const-string p7, " despite using feature groups. Do not use APIs like "

    .line 614
    .line 615
    const-string p8, "A "

    .line 616
    .line 617
    invoke-static {p8, p0, p6, p4, p7}, Lo50;->s(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 618
    .line 619
    .line 620
    move-result-object p0

    .line 621
    const-string p4, " while using feature groups. If, for example, "

    .line 622
    .line 623
    const-string p6, " is required, instead set "

    .line 624
    .line 625
    invoke-static {p0, p1, p4, p3, p6}, Lo50;->w(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 626
    .line 627
    .line 628
    const-string p1, " as either a required or preferred feature."

    .line 629
    .line 630
    invoke-static {p0, p5, p1}, Lc70;->n(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 631
    .line 632
    .line 633
    move-result-object p0

    .line 634
    invoke-static {p0}, Lkk;->e(Ljava/lang/Object;)V

    .line 635
    .line 636
    .line 637
    throw p2

    .line 638
    :cond_2c
    new-instance p0, Ljava/lang/StringBuilder;

    .line 639
    .line 640
    invoke-direct {p0}, Ljava/lang/StringBuilder;-><init>()V

    .line 641
    .line 642
    .line 643
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 644
    .line 645
    .line 646
    const-string p1, " is not supported with feature group"

    .line 647
    .line 648
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 649
    .line 650
    .line 651
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 652
    .line 653
    .line 654
    move-result-object p0

    .line 655
    new-instance p1, Ljava/lang/IllegalArgumentException;

    .line 656
    .line 657
    invoke-virtual {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 658
    .line 659
    .line 660
    move-result-object p0

    .line 661
    invoke-direct {p1, p0}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 662
    .line 663
    .line 664
    throw p1

    .line 665
    :cond_2d
    return-void

    .line 666
    :cond_2e
    const-string p0, "requiredFeatures and preferredFeatures have duplicate values: "

    .line 667
    .line 668
    invoke-static {p1, p0}, Lw41;->k(Ljava/lang/Object;Ljava/lang/String;)V

    .line 669
    .line 670
    .line 671
    throw p2

    .line 672
    :cond_2f
    const-string p0, "Duplicate values in preferredFeatures("

    .line 673
    .line 674
    const-string p3, ")"

    .line 675
    .line 676
    invoke-static {p1, p3, p0}, Lp42;->p(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 677
    .line 678
    .line 679
    throw p2
.end method


# virtual methods
.method public final toString()Ljava/lang/String;
    .locals 3

    .line 1
    invoke-static {p0}, Ljava/lang/System;->identityHashCode(Ljava/lang/Object;)I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    invoke-static {v0}, Ljava/lang/Integer;->toHexString(I)Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    new-instance v1, Ljava/lang/StringBuilder;

    .line 10
    .line 11
    const-string v2, "SessionConfig@"

    .line 12
    .line 13
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 17
    .line 18
    .line 19
    const-string v0, " {useCases="

    .line 20
    .line 21
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    iget-object v0, p0, Lmk2;->j:Ljava/util/List;

    .line 25
    .line 26
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    const-string v0, ", frameRateRange="

    .line 30
    .line 31
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    iget-object v0, p0, Lmk2;->b:Landroid/util/Range;

    .line 35
    .line 36
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    const-string v0, ", requiredFeatureGroup="

    .line 40
    .line 41
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 42
    .line 43
    .line 44
    iget-object v0, p0, Lmk2;->c:Ljava/util/Set;

    .line 45
    .line 46
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 47
    .line 48
    .line 49
    const-string v0, ", preferredFeatureGroup="

    .line 50
    .line 51
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 52
    .line 53
    .line 54
    iget-object v0, p0, Lmk2;->d:Ljava/util/List;

    .line 55
    .line 56
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 57
    .line 58
    .line 59
    const-string v0, ", effects="

    .line 60
    .line 61
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 62
    .line 63
    .line 64
    iget-object p0, p0, Lmk2;->a:Ljava/util/List;

    .line 65
    .line 66
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 67
    .line 68
    .line 69
    const-string p0, ", viewPort=null}"

    .line 70
    .line 71
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 72
    .line 73
    .line 74
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 75
    .line 76
    .line 77
    move-result-object p0

    .line 78
    return-object p0
.end method
