.class public abstract Loj3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static volatile a:Lqk3;


# direct methods
.method public static final a(C)B
    .locals 1

    .line 1
    const/16 v0, 0x7e

    .line 2
    .line 3
    if-ge p0, v0, :cond_0

    .line 4
    .line 5
    sget-object v0, Lo00;->b:[B

    .line 6
    .line 7
    aget-byte p0, v0, p0

    .line 8
    .line 9
    return p0

    .line 10
    :cond_0
    const/4 p0, 0x0

    .line 11
    return p0
.end method

.method public static b(Landroid/media/MediaFormat;)Lfv0;
    .locals 16

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    new-instance v1, Lev0;

    .line 4
    .line 5
    invoke-direct {v1}, Lev0;-><init>()V

    .line 6
    .line 7
    .line 8
    const-string v2, "mime"

    .line 9
    .line 10
    invoke-virtual {v0, v2}, Landroid/media/MediaFormat;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 11
    .line 12
    .line 13
    move-result-object v3

    .line 14
    sget-object v4, Lvs1;->a:Ljava/util/ArrayList;

    .line 15
    .line 16
    const/4 v5, 0x4

    .line 17
    const/4 v6, 0x2

    .line 18
    const/4 v7, 0x6

    .line 19
    const/4 v8, 0x3

    .line 20
    const/4 v9, 0x0

    .line 21
    const/4 v10, 0x1

    .line 22
    const/4 v11, 0x0

    .line 23
    const/4 v12, -0x1

    .line 24
    if-nez v3, :cond_0

    .line 25
    .line 26
    move-object v3, v9

    .line 27
    goto/16 :goto_2

    .line 28
    .line 29
    :cond_0
    invoke-static {v3}, Lcv3;->c(Ljava/lang/String;)Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object v3

    .line 33
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 34
    .line 35
    .line 36
    invoke-virtual {v3}, Ljava/lang/String;->hashCode()I

    .line 37
    .line 38
    .line 39
    move-result v13

    .line 40
    sparse-switch v13, :sswitch_data_0

    .line 41
    .line 42
    .line 43
    goto :goto_0

    .line 44
    :sswitch_0
    const-string v13, "audio/mp3"

    .line 45
    .line 46
    invoke-virtual {v3, v13}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 47
    .line 48
    .line 49
    move-result v13

    .line 50
    if-eqz v13, :cond_1

    .line 51
    .line 52
    move v13, v7

    .line 53
    goto :goto_1

    .line 54
    :sswitch_1
    const-string v13, "audio/mpeg-l2"

    .line 55
    .line 56
    invoke-virtual {v3, v13}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 57
    .line 58
    .line 59
    move-result v13

    .line 60
    if-eqz v13, :cond_1

    .line 61
    .line 62
    const/4 v13, 0x5

    .line 63
    goto :goto_1

    .line 64
    :sswitch_2
    const-string v13, "audio/mpeg-l1"

    .line 65
    .line 66
    invoke-virtual {v3, v13}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 67
    .line 68
    .line 69
    move-result v13

    .line 70
    if-eqz v13, :cond_1

    .line 71
    .line 72
    move v13, v5

    .line 73
    goto :goto_1

    .line 74
    :sswitch_3
    const-string v13, "audio/x-wav"

    .line 75
    .line 76
    invoke-virtual {v3, v13}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 77
    .line 78
    .line 79
    move-result v13

    .line 80
    if-eqz v13, :cond_1

    .line 81
    .line 82
    move v13, v8

    .line 83
    goto :goto_1

    .line 84
    :sswitch_4
    const-string v13, "application/x-mpegurl"

    .line 85
    .line 86
    invoke-virtual {v3, v13}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 87
    .line 88
    .line 89
    move-result v13

    .line 90
    if-eqz v13, :cond_1

    .line 91
    .line 92
    move v13, v6

    .line 93
    goto :goto_1

    .line 94
    :sswitch_5
    const-string v13, "audio/x-flac"

    .line 95
    .line 96
    invoke-virtual {v3, v13}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 97
    .line 98
    .line 99
    move-result v13

    .line 100
    if-eqz v13, :cond_1

    .line 101
    .line 102
    move v13, v10

    .line 103
    goto :goto_1

    .line 104
    :sswitch_6
    const-string v13, "video/x-mvhevc"

    .line 105
    .line 106
    invoke-virtual {v3, v13}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 107
    .line 108
    .line 109
    move-result v13

    .line 110
    if-nez v13, :cond_2

    .line 111
    .line 112
    :cond_1
    :goto_0
    move v13, v12

    .line 113
    goto :goto_1

    .line 114
    :cond_2
    move v13, v11

    .line 115
    :goto_1
    packed-switch v13, :pswitch_data_0

    .line 116
    .line 117
    .line 118
    goto :goto_2

    .line 119
    :pswitch_0
    const-string v3, "audio/mpeg"

    .line 120
    .line 121
    goto :goto_2

    .line 122
    :pswitch_1
    const-string v3, "audio/mpeg-L2"

    .line 123
    .line 124
    goto :goto_2

    .line 125
    :pswitch_2
    const-string v3, "audio/mpeg-L1"

    .line 126
    .line 127
    goto :goto_2

    .line 128
    :pswitch_3
    const-string v3, "audio/wav"

    .line 129
    .line 130
    goto :goto_2

    .line 131
    :pswitch_4
    const-string v3, "application/x-mpegURL"

    .line 132
    .line 133
    goto :goto_2

    .line 134
    :pswitch_5
    const-string v3, "audio/flac"

    .line 135
    .line 136
    goto :goto_2

    .line 137
    :pswitch_6
    const-string v3, "video/mv-hevc"

    .line 138
    .line 139
    :goto_2
    iput-object v3, v1, Lev0;->g:Ljava/lang/String;

    .line 140
    .line 141
    const-string v3, "language"

    .line 142
    .line 143
    invoke-virtual {v0, v3}, Landroid/media/MediaFormat;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 144
    .line 145
    .line 146
    move-result-object v3

    .line 147
    iput-object v3, v1, Lev0;->c:Ljava/lang/String;

    .line 148
    .line 149
    const-string v3, "max-bitrate"

    .line 150
    .line 151
    invoke-virtual {v0, v3}, Landroid/media/MediaFormat;->containsKey(Ljava/lang/String;)Z

    .line 152
    .line 153
    .line 154
    move-result v13

    .line 155
    if-eqz v13, :cond_3

    .line 156
    .line 157
    invoke-virtual {v0, v3}, Landroid/media/MediaFormat;->getInteger(Ljava/lang/String;)I

    .line 158
    .line 159
    .line 160
    move-result v3

    .line 161
    goto :goto_3

    .line 162
    :cond_3
    move v3, v12

    .line 163
    :goto_3
    iput v3, v1, Lev0;->e:I

    .line 164
    .line 165
    const-string v3, "bitrate"

    .line 166
    .line 167
    invoke-virtual {v0, v3}, Landroid/media/MediaFormat;->containsKey(Ljava/lang/String;)Z

    .line 168
    .line 169
    .line 170
    move-result v13

    .line 171
    if-eqz v13, :cond_4

    .line 172
    .line 173
    invoke-virtual {v0, v3}, Landroid/media/MediaFormat;->getInteger(Ljava/lang/String;)I

    .line 174
    .line 175
    .line 176
    move-result v3

    .line 177
    goto :goto_4

    .line 178
    :cond_4
    move v3, v12

    .line 179
    :goto_4
    iput v3, v1, Lev0;->d:I

    .line 180
    .line 181
    invoke-virtual {v0, v2}, Landroid/media/MediaFormat;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 182
    .line 183
    .line 184
    move-result-object v3

    .line 185
    const-string v13, "video/3gpp"

    .line 186
    .line 187
    invoke-static {v3, v13}, Ljava/util/Objects;->equals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 188
    .line 189
    .line 190
    move-result v3

    .line 191
    const/4 v13, 0x7

    .line 192
    const-string v14, "level"

    .line 193
    .line 194
    const-string v15, "profile"

    .line 195
    .line 196
    if-eqz v3, :cond_5

    .line 197
    .line 198
    invoke-virtual {v0, v15}, Landroid/media/MediaFormat;->containsKey(Ljava/lang/String;)Z

    .line 199
    .line 200
    .line 201
    move-result v3

    .line 202
    if-eqz v3, :cond_5

    .line 203
    .line 204
    invoke-virtual {v0, v14}, Landroid/media/MediaFormat;->containsKey(Ljava/lang/String;)Z

    .line 205
    .line 206
    .line 207
    move-result v3

    .line 208
    if-eqz v3, :cond_5

    .line 209
    .line 210
    invoke-virtual {v0, v15}, Landroid/media/MediaFormat;->getInteger(Ljava/lang/String;)I

    .line 211
    .line 212
    .line 213
    move-result v2

    .line 214
    invoke-virtual {v0, v14}, Landroid/media/MediaFormat;->getInteger(Ljava/lang/String;)I

    .line 215
    .line 216
    .line 217
    move-result v3

    .line 218
    sget-object v4, Lg20;->a:Ljava/util/regex/Pattern;

    .line 219
    .line 220
    sget-object v4, Li43;->a:Ljava/util/HashMap;

    .line 221
    .line 222
    sget-object v4, Ljava/util/Locale;->US:Ljava/util/Locale;

    .line 223
    .line 224
    const-string v4, "s263."

    .line 225
    .line 226
    const-string v14, "."

    .line 227
    .line 228
    invoke-static {v2, v3, v4, v14}, Lc70;->g(IILjava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 229
    .line 230
    .line 231
    move-result-object v2

    .line 232
    goto/16 :goto_7

    .line 233
    .line 234
    :cond_5
    invoke-virtual {v0, v2}, Landroid/media/MediaFormat;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 235
    .line 236
    .line 237
    move-result-object v2

    .line 238
    const-string v3, "video/dolby-vision"

    .line 239
    .line 240
    invoke-static {v2, v3}, Ljava/util/Objects;->equals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 241
    .line 242
    .line 243
    move-result v2

    .line 244
    if-eqz v2, :cond_15

    .line 245
    .line 246
    invoke-virtual {v0, v15}, Landroid/media/MediaFormat;->containsKey(Ljava/lang/String;)Z

    .line 247
    .line 248
    .line 249
    move-result v2

    .line 250
    if-eqz v2, :cond_15

    .line 251
    .line 252
    invoke-virtual {v0, v14}, Landroid/media/MediaFormat;->containsKey(Ljava/lang/String;)Z

    .line 253
    .line 254
    .line 255
    move-result v2

    .line 256
    if-eqz v2, :cond_15

    .line 257
    .line 258
    invoke-virtual {v0, v15}, Landroid/media/MediaFormat;->getInteger(Ljava/lang/String;)I

    .line 259
    .line 260
    .line 261
    move-result v2

    .line 262
    sget-object v3, Lg20;->a:Ljava/util/regex/Pattern;

    .line 263
    .line 264
    const/16 v15, 0x9

    .line 265
    .line 266
    const/16 v3, 0x8

    .line 267
    .line 268
    if-eq v2, v10, :cond_10

    .line 269
    .line 270
    if-eq v2, v6, :cond_f

    .line 271
    .line 272
    if-eq v2, v5, :cond_e

    .line 273
    .line 274
    if-eq v2, v3, :cond_d

    .line 275
    .line 276
    const/16 v4, 0x10

    .line 277
    .line 278
    if-eq v2, v4, :cond_c

    .line 279
    .line 280
    const/16 v4, 0x20

    .line 281
    .line 282
    if-eq v2, v4, :cond_b

    .line 283
    .line 284
    const/16 v4, 0x40

    .line 285
    .line 286
    if-eq v2, v4, :cond_a

    .line 287
    .line 288
    const/16 v4, 0x80

    .line 289
    .line 290
    if-eq v2, v4, :cond_9

    .line 291
    .line 292
    const/16 v4, 0x100

    .line 293
    .line 294
    if-eq v2, v4, :cond_8

    .line 295
    .line 296
    const/16 v4, 0x200

    .line 297
    .line 298
    if-eq v2, v4, :cond_7

    .line 299
    .line 300
    const/16 v4, 0x400

    .line 301
    .line 302
    if-ne v2, v4, :cond_6

    .line 303
    .line 304
    const/16 v2, 0xa

    .line 305
    .line 306
    goto :goto_5

    .line 307
    :cond_6
    const-string v0, "Unknown Dolby Vision profile: "

    .line 308
    .line 309
    invoke-static {v2, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 310
    .line 311
    .line 312
    move-result-object v0

    .line 313
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 314
    .line 315
    .line 316
    return-object v9

    .line 317
    :cond_7
    move v2, v15

    .line 318
    goto :goto_5

    .line 319
    :cond_8
    move v2, v3

    .line 320
    goto :goto_5

    .line 321
    :cond_9
    move v2, v13

    .line 322
    goto :goto_5

    .line 323
    :cond_a
    move v2, v7

    .line 324
    goto :goto_5

    .line 325
    :cond_b
    const/4 v2, 0x5

    .line 326
    goto :goto_5

    .line 327
    :cond_c
    move v2, v5

    .line 328
    goto :goto_5

    .line 329
    :cond_d
    move v2, v8

    .line 330
    goto :goto_5

    .line 331
    :cond_e
    move v2, v6

    .line 332
    goto :goto_5

    .line 333
    :cond_f
    move v2, v10

    .line 334
    goto :goto_5

    .line 335
    :cond_10
    move v2, v11

    .line 336
    :goto_5
    invoke-virtual {v0, v14}, Landroid/media/MediaFormat;->getInteger(Ljava/lang/String;)I

    .line 337
    .line 338
    .line 339
    move-result v4

    .line 340
    if-eq v4, v10, :cond_12

    .line 341
    .line 342
    if-eq v4, v6, :cond_11

    .line 343
    .line 344
    sparse-switch v4, :sswitch_data_1

    .line 345
    .line 346
    .line 347
    const-string v0, "Unknown Dolby Vision level: "

    .line 348
    .line 349
    invoke-static {v4, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 350
    .line 351
    .line 352
    move-result-object v0

    .line 353
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 354
    .line 355
    .line 356
    return-object v9

    .line 357
    :sswitch_7
    const/16 v4, 0xd

    .line 358
    .line 359
    goto :goto_6

    .line 360
    :sswitch_8
    const/16 v4, 0xc

    .line 361
    .line 362
    goto :goto_6

    .line 363
    :sswitch_9
    const/16 v4, 0xb

    .line 364
    .line 365
    goto :goto_6

    .line 366
    :sswitch_a
    const/16 v4, 0xa

    .line 367
    .line 368
    goto :goto_6

    .line 369
    :sswitch_b
    move v4, v15

    .line 370
    goto :goto_6

    .line 371
    :sswitch_c
    move v4, v3

    .line 372
    goto :goto_6

    .line 373
    :sswitch_d
    move v4, v13

    .line 374
    goto :goto_6

    .line 375
    :sswitch_e
    move v4, v7

    .line 376
    goto :goto_6

    .line 377
    :sswitch_f
    const/4 v4, 0x5

    .line 378
    goto :goto_6

    .line 379
    :sswitch_10
    move v4, v5

    .line 380
    goto :goto_6

    .line 381
    :sswitch_11
    move v4, v8

    .line 382
    goto :goto_6

    .line 383
    :cond_11
    move v4, v6

    .line 384
    goto :goto_6

    .line 385
    :cond_12
    move v4, v10

    .line 386
    :goto_6
    if-le v2, v15, :cond_13

    .line 387
    .line 388
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 389
    .line 390
    .line 391
    move-result-object v2

    .line 392
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 393
    .line 394
    .line 395
    move-result-object v3

    .line 396
    filled-new-array {v2, v3}, [Ljava/lang/Object;

    .line 397
    .line 398
    .line 399
    move-result-object v2

    .line 400
    sget-object v3, Li43;->a:Ljava/util/HashMap;

    .line 401
    .line 402
    sget-object v3, Ljava/util/Locale;->US:Ljava/util/Locale;

    .line 403
    .line 404
    const-string v4, "dvh1.%02d.%02d"

    .line 405
    .line 406
    invoke-static {v3, v4, v2}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 407
    .line 408
    .line 409
    move-result-object v2

    .line 410
    goto :goto_7

    .line 411
    :cond_13
    if-le v2, v3, :cond_14

    .line 412
    .line 413
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 414
    .line 415
    .line 416
    move-result-object v2

    .line 417
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 418
    .line 419
    .line 420
    move-result-object v3

    .line 421
    filled-new-array {v2, v3}, [Ljava/lang/Object;

    .line 422
    .line 423
    .line 424
    move-result-object v2

    .line 425
    sget-object v3, Li43;->a:Ljava/util/HashMap;

    .line 426
    .line 427
    sget-object v3, Ljava/util/Locale;->US:Ljava/util/Locale;

    .line 428
    .line 429
    const-string v4, "dvav.%02d.%02d"

    .line 430
    .line 431
    invoke-static {v3, v4, v2}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 432
    .line 433
    .line 434
    move-result-object v2

    .line 435
    goto :goto_7

    .line 436
    :cond_14
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 437
    .line 438
    .line 439
    move-result-object v2

    .line 440
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 441
    .line 442
    .line 443
    move-result-object v3

    .line 444
    filled-new-array {v2, v3}, [Ljava/lang/Object;

    .line 445
    .line 446
    .line 447
    move-result-object v2

    .line 448
    sget-object v3, Li43;->a:Ljava/util/HashMap;

    .line 449
    .line 450
    sget-object v3, Ljava/util/Locale;->US:Ljava/util/Locale;

    .line 451
    .line 452
    const-string v4, "dvhe.%02d.%02d"

    .line 453
    .line 454
    invoke-static {v3, v4, v2}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 455
    .line 456
    .line 457
    move-result-object v2

    .line 458
    goto :goto_7

    .line 459
    :cond_15
    const-string v2, "codecs-string"

    .line 460
    .line 461
    invoke-virtual {v0, v2}, Landroid/media/MediaFormat;->containsKey(Ljava/lang/String;)Z

    .line 462
    .line 463
    .line 464
    move-result v3

    .line 465
    if-eqz v3, :cond_16

    .line 466
    .line 467
    invoke-virtual {v0, v2}, Landroid/media/MediaFormat;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 468
    .line 469
    .line 470
    move-result-object v2

    .line 471
    goto :goto_7

    .line 472
    :cond_16
    move-object v2, v9

    .line 473
    :goto_7
    iput-object v2, v1, Lev0;->f:Ljava/lang/String;

    .line 474
    .line 475
    const-string v2, "frame-rate"

    .line 476
    .line 477
    const/high16 v3, -0x40800000    # -1.0f

    .line 478
    .line 479
    invoke-static {v0, v2, v3}, Loj3;->c(Landroid/media/MediaFormat;Ljava/lang/String;F)F

    .line 480
    .line 481
    .line 482
    move-result v2

    .line 483
    iput v2, v1, Lev0;->p:F

    .line 484
    .line 485
    const-string v2, "width"

    .line 486
    .line 487
    invoke-virtual {v0, v2}, Landroid/media/MediaFormat;->containsKey(Ljava/lang/String;)Z

    .line 488
    .line 489
    .line 490
    move-result v3

    .line 491
    if-eqz v3, :cond_17

    .line 492
    .line 493
    invoke-virtual {v0, v2}, Landroid/media/MediaFormat;->getInteger(Ljava/lang/String;)I

    .line 494
    .line 495
    .line 496
    move-result v2

    .line 497
    goto :goto_8

    .line 498
    :cond_17
    move v2, v12

    .line 499
    :goto_8
    iput v2, v1, Lev0;->l:I

    .line 500
    .line 501
    const-string v2, "height"

    .line 502
    .line 503
    invoke-virtual {v0, v2}, Landroid/media/MediaFormat;->containsKey(Ljava/lang/String;)Z

    .line 504
    .line 505
    .line 506
    move-result v3

    .line 507
    if-eqz v3, :cond_18

    .line 508
    .line 509
    invoke-virtual {v0, v2}, Landroid/media/MediaFormat;->getInteger(Ljava/lang/String;)I

    .line 510
    .line 511
    .line 512
    move-result v2

    .line 513
    goto :goto_9

    .line 514
    :cond_18
    move v2, v12

    .line 515
    :goto_9
    iput v2, v1, Lev0;->m:I

    .line 516
    .line 517
    const-string v2, "sar-width"

    .line 518
    .line 519
    invoke-virtual {v0, v2}, Landroid/media/MediaFormat;->containsKey(Ljava/lang/String;)Z

    .line 520
    .line 521
    .line 522
    move-result v3

    .line 523
    if-eqz v3, :cond_19

    .line 524
    .line 525
    const-string v3, "sar-height"

    .line 526
    .line 527
    invoke-virtual {v0, v3}, Landroid/media/MediaFormat;->containsKey(Ljava/lang/String;)Z

    .line 528
    .line 529
    .line 530
    move-result v4

    .line 531
    if-eqz v4, :cond_19

    .line 532
    .line 533
    invoke-virtual {v0, v2}, Landroid/media/MediaFormat;->getInteger(Ljava/lang/String;)I

    .line 534
    .line 535
    .line 536
    move-result v2

    .line 537
    int-to-float v2, v2

    .line 538
    invoke-virtual {v0, v3}, Landroid/media/MediaFormat;->getInteger(Ljava/lang/String;)I

    .line 539
    .line 540
    .line 541
    move-result v3

    .line 542
    int-to-float v3, v3

    .line 543
    div-float/2addr v2, v3

    .line 544
    goto :goto_a

    .line 545
    :cond_19
    const/high16 v2, 0x3f800000    # 1.0f

    .line 546
    .line 547
    :goto_a
    iput v2, v1, Lev0;->r:F

    .line 548
    .line 549
    const-string v2, "max-input-size"

    .line 550
    .line 551
    invoke-virtual {v0, v2}, Landroid/media/MediaFormat;->containsKey(Ljava/lang/String;)Z

    .line 552
    .line 553
    .line 554
    move-result v3

    .line 555
    if-eqz v3, :cond_1a

    .line 556
    .line 557
    invoke-virtual {v0, v2}, Landroid/media/MediaFormat;->getInteger(Ljava/lang/String;)I

    .line 558
    .line 559
    .line 560
    move-result v2

    .line 561
    goto :goto_b

    .line 562
    :cond_1a
    move v2, v12

    .line 563
    :goto_b
    iput v2, v1, Lev0;->h:I

    .line 564
    .line 565
    const-string v2, "rotation-degrees"

    .line 566
    .line 567
    invoke-virtual {v0, v2}, Landroid/media/MediaFormat;->containsKey(Ljava/lang/String;)Z

    .line 568
    .line 569
    .line 570
    move-result v3

    .line 571
    if-eqz v3, :cond_1b

    .line 572
    .line 573
    invoke-virtual {v0, v2}, Landroid/media/MediaFormat;->getInteger(Ljava/lang/String;)I

    .line 574
    .line 575
    .line 576
    move-result v2

    .line 577
    goto :goto_c

    .line 578
    :cond_1b
    move v2, v11

    .line 579
    :goto_c
    iput v2, v1, Lev0;->q:I

    .line 580
    .line 581
    const-string v2, "color-standard"

    .line 582
    .line 583
    invoke-virtual {v0, v2}, Landroid/media/MediaFormat;->containsKey(Ljava/lang/String;)Z

    .line 584
    .line 585
    .line 586
    move-result v3

    .line 587
    if-eqz v3, :cond_1c

    .line 588
    .line 589
    invoke-virtual {v0, v2}, Landroid/media/MediaFormat;->getInteger(Ljava/lang/String;)I

    .line 590
    .line 591
    .line 592
    move-result v2

    .line 593
    goto :goto_d

    .line 594
    :cond_1c
    move v2, v12

    .line 595
    :goto_d
    const-string v3, "color-range"

    .line 596
    .line 597
    invoke-virtual {v0, v3}, Landroid/media/MediaFormat;->containsKey(Ljava/lang/String;)Z

    .line 598
    .line 599
    .line 600
    move-result v4

    .line 601
    if-eqz v4, :cond_1d

    .line 602
    .line 603
    invoke-virtual {v0, v3}, Landroid/media/MediaFormat;->getInteger(Ljava/lang/String;)I

    .line 604
    .line 605
    .line 606
    move-result v3

    .line 607
    goto :goto_e

    .line 608
    :cond_1d
    move v3, v12

    .line 609
    :goto_e
    const-string v4, "color-transfer"

    .line 610
    .line 611
    invoke-virtual {v0, v4}, Landroid/media/MediaFormat;->containsKey(Ljava/lang/String;)Z

    .line 612
    .line 613
    .line 614
    move-result v14

    .line 615
    if-eqz v14, :cond_1e

    .line 616
    .line 617
    invoke-virtual {v0, v4}, Landroid/media/MediaFormat;->getInteger(Ljava/lang/String;)I

    .line 618
    .line 619
    .line 620
    move-result v4

    .line 621
    goto :goto_f

    .line 622
    :cond_1e
    move v4, v12

    .line 623
    :goto_f
    const-string v14, "hdr-static-info"

    .line 624
    .line 625
    invoke-virtual {v0, v14}, Landroid/media/MediaFormat;->getByteBuffer(Ljava/lang/String;)Ljava/nio/ByteBuffer;

    .line 626
    .line 627
    .line 628
    move-result-object v14

    .line 629
    if-eqz v14, :cond_1f

    .line 630
    .line 631
    invoke-virtual {v14}, Ljava/nio/Buffer;->remaining()I

    .line 632
    .line 633
    .line 634
    move-result v15

    .line 635
    new-array v15, v15, [B

    .line 636
    .line 637
    invoke-virtual {v14, v15}, Ljava/nio/ByteBuffer;->get([B)Ljava/nio/ByteBuffer;

    .line 638
    .line 639
    .line 640
    goto :goto_10

    .line 641
    :cond_1f
    move-object v15, v9

    .line 642
    :goto_10
    if-eq v2, v6, :cond_20

    .line 643
    .line 644
    if-eq v2, v10, :cond_20

    .line 645
    .line 646
    if-eq v2, v7, :cond_20

    .line 647
    .line 648
    if-eq v2, v12, :cond_20

    .line 649
    .line 650
    move v2, v12

    .line 651
    :cond_20
    if-eq v3, v6, :cond_21

    .line 652
    .line 653
    if-eq v3, v10, :cond_21

    .line 654
    .line 655
    if-eq v3, v12, :cond_21

    .line 656
    .line 657
    move v3, v12

    .line 658
    :cond_21
    if-eq v4, v10, :cond_22

    .line 659
    .line 660
    if-eq v4, v8, :cond_22

    .line 661
    .line 662
    if-eq v4, v6, :cond_22

    .line 663
    .line 664
    if-eq v4, v7, :cond_22

    .line 665
    .line 666
    if-eq v4, v13, :cond_22

    .line 667
    .line 668
    if-eq v4, v12, :cond_22

    .line 669
    .line 670
    move v4, v12

    .line 671
    :cond_22
    if-ne v2, v12, :cond_23

    .line 672
    .line 673
    if-ne v3, v12, :cond_23

    .line 674
    .line 675
    if-ne v4, v12, :cond_23

    .line 676
    .line 677
    if-nez v15, :cond_23

    .line 678
    .line 679
    move-object v6, v9

    .line 680
    goto :goto_11

    .line 681
    :cond_23
    new-instance v6, Ly20;

    .line 682
    .line 683
    invoke-direct {v6, v2, v15, v3, v4}, Ly20;-><init>(I[BII)V

    .line 684
    .line 685
    .line 686
    :goto_11
    iput-object v6, v1, Lev0;->t:Ly20;

    .line 687
    .line 688
    const-string v2, "sample-rate"

    .line 689
    .line 690
    invoke-virtual {v0, v2}, Landroid/media/MediaFormat;->containsKey(Ljava/lang/String;)Z

    .line 691
    .line 692
    .line 693
    move-result v3

    .line 694
    if-eqz v3, :cond_24

    .line 695
    .line 696
    invoke-virtual {v0, v2}, Landroid/media/MediaFormat;->getInteger(Ljava/lang/String;)I

    .line 697
    .line 698
    .line 699
    move-result v2

    .line 700
    goto :goto_12

    .line 701
    :cond_24
    move v2, v12

    .line 702
    :goto_12
    iput v2, v1, Lev0;->w:I

    .line 703
    .line 704
    const-string v2, "channel-count"

    .line 705
    .line 706
    invoke-virtual {v0, v2}, Landroid/media/MediaFormat;->containsKey(Ljava/lang/String;)Z

    .line 707
    .line 708
    .line 709
    move-result v3

    .line 710
    if-eqz v3, :cond_25

    .line 711
    .line 712
    invoke-virtual {v0, v2}, Landroid/media/MediaFormat;->getInteger(Ljava/lang/String;)I

    .line 713
    .line 714
    .line 715
    move-result v2

    .line 716
    goto :goto_13

    .line 717
    :cond_25
    move v2, v12

    .line 718
    :goto_13
    iput v2, v1, Lev0;->v:I

    .line 719
    .line 720
    const-string v2, "pcm-encoding"

    .line 721
    .line 722
    invoke-virtual {v0, v2}, Landroid/media/MediaFormat;->containsKey(Ljava/lang/String;)Z

    .line 723
    .line 724
    .line 725
    move-result v3

    .line 726
    if-eqz v3, :cond_26

    .line 727
    .line 728
    invoke-virtual {v0, v2}, Landroid/media/MediaFormat;->getInteger(Ljava/lang/String;)I

    .line 729
    .line 730
    .line 731
    move-result v12

    .line 732
    :cond_26
    iput v12, v1, Lev0;->x:I

    .line 733
    .line 734
    new-array v2, v5, [Ljava/lang/Object;

    .line 735
    .line 736
    move v3, v11

    .line 737
    :goto_14
    new-instance v4, Ljava/lang/StringBuilder;

    .line 738
    .line 739
    const-string v5, "csd-"

    .line 740
    .line 741
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 742
    .line 743
    .line 744
    invoke-virtual {v4, v11}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 745
    .line 746
    .line 747
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 748
    .line 749
    .line 750
    move-result-object v4

    .line 751
    invoke-virtual {v0, v4}, Landroid/media/MediaFormat;->getByteBuffer(Ljava/lang/String;)Ljava/nio/ByteBuffer;

    .line 752
    .line 753
    .line 754
    move-result-object v4

    .line 755
    if-nez v4, :cond_28

    .line 756
    .line 757
    invoke-static {v3, v2}, Lzd1;->i(I[Ljava/lang/Object;)Lvc2;

    .line 758
    .line 759
    .line 760
    move-result-object v2

    .line 761
    iput-object v2, v1, Lev0;->j:Ljava/util/List;

    .line 762
    .line 763
    const-string v2, "track-id"

    .line 764
    .line 765
    invoke-virtual {v0, v2}, Landroid/media/MediaFormat;->containsKey(Ljava/lang/String;)Z

    .line 766
    .line 767
    .line 768
    move-result v3

    .line 769
    if-eqz v3, :cond_27

    .line 770
    .line 771
    invoke-virtual {v0, v2}, Landroid/media/MediaFormat;->getInteger(Ljava/lang/String;)I

    .line 772
    .line 773
    .line 774
    move-result v0

    .line 775
    invoke-static {v0}, Ljava/lang/Integer;->toString(I)Ljava/lang/String;

    .line 776
    .line 777
    .line 778
    move-result-object v0

    .line 779
    iput-object v0, v1, Lev0;->a:Ljava/lang/String;

    .line 780
    .line 781
    :cond_27
    new-instance v0, Lfv0;

    .line 782
    .line 783
    invoke-direct {v0, v1}, Lfv0;-><init>(Lev0;)V

    .line 784
    .line 785
    .line 786
    return-object v0

    .line 787
    :cond_28
    invoke-virtual {v4}, Ljava/nio/Buffer;->remaining()I

    .line 788
    .line 789
    .line 790
    move-result v5

    .line 791
    new-array v5, v5, [B

    .line 792
    .line 793
    invoke-virtual {v4, v5}, Ljava/nio/ByteBuffer;->get([B)Ljava/nio/ByteBuffer;

    .line 794
    .line 795
    .line 796
    invoke-virtual {v4}, Ljava/nio/ByteBuffer;->rewind()Ljava/nio/Buffer;

    .line 797
    .line 798
    .line 799
    array-length v4, v2

    .line 800
    add-int/lit8 v6, v3, 0x1

    .line 801
    .line 802
    if-ltz v6, :cond_2c

    .line 803
    .line 804
    if-le v6, v4, :cond_2a

    .line 805
    .line 806
    shr-int/lit8 v7, v4, 0x1

    .line 807
    .line 808
    add-int/2addr v4, v7

    .line 809
    add-int/2addr v4, v10

    .line 810
    if-ge v4, v6, :cond_29

    .line 811
    .line 812
    invoke-static {v3}, Ljava/lang/Integer;->highestOneBit(I)I

    .line 813
    .line 814
    .line 815
    move-result v4

    .line 816
    shl-int/2addr v4, v10

    .line 817
    :cond_29
    if-gez v4, :cond_2a

    .line 818
    .line 819
    const v4, 0x7fffffff

    .line 820
    .line 821
    .line 822
    :cond_2a
    array-length v7, v2

    .line 823
    if-le v4, v7, :cond_2b

    .line 824
    .line 825
    invoke-static {v2, v4}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 826
    .line 827
    .line 828
    move-result-object v2

    .line 829
    :cond_2b
    aput-object v5, v2, v3

    .line 830
    .line 831
    add-int/lit8 v11, v11, 0x1

    .line 832
    .line 833
    move v3, v6

    .line 834
    goto :goto_14

    .line 835
    :cond_2c
    const-string v0, "cannot store more than MAX_VALUE elements"

    .line 836
    .line 837
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 838
    .line 839
    .line 840
    return-object v9

    .line 841
    :sswitch_data_0
    .sparse-switch
        -0x6d4a8464 -> :sswitch_6
        -0x3c11ec0a -> :sswitch_5
        -0x3a5bd08a -> :sswitch_4
        -0x22f81362 -> :sswitch_3
        -0x19cc8eac -> :sswitch_2
        -0x19cc8eab -> :sswitch_1
        0xb26c537 -> :sswitch_0
    .end sparse-switch

    .line 842
    .line 843
    .line 844
    .line 845
    .line 846
    .line 847
    .line 848
    .line 849
    .line 850
    .line 851
    .line 852
    .line 853
    .line 854
    .line 855
    .line 856
    .line 857
    .line 858
    .line 859
    .line 860
    .line 861
    .line 862
    .line 863
    .line 864
    .line 865
    .line 866
    .line 867
    .line 868
    .line 869
    .line 870
    .line 871
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch

    .line 872
    .line 873
    .line 874
    .line 875
    .line 876
    .line 877
    .line 878
    .line 879
    .line 880
    .line 881
    .line 882
    .line 883
    .line 884
    .line 885
    .line 886
    .line 887
    .line 888
    .line 889
    :sswitch_data_1
    .sparse-switch
        0x4 -> :sswitch_11
        0x8 -> :sswitch_10
        0x10 -> :sswitch_f
        0x20 -> :sswitch_e
        0x40 -> :sswitch_d
        0x80 -> :sswitch_c
        0x100 -> :sswitch_b
        0x200 -> :sswitch_a
        0x400 -> :sswitch_9
        0x800 -> :sswitch_8
        0x1000 -> :sswitch_7
    .end sparse-switch
.end method

.method public static c(Landroid/media/MediaFormat;Ljava/lang/String;F)F
    .locals 1

    .line 1
    invoke-virtual {p0, p1}, Landroid/media/MediaFormat;->containsKey(Ljava/lang/String;)Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    return p2

    .line 8
    :cond_0
    sget p2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 9
    .line 10
    const/16 v0, 0x1d

    .line 11
    .line 12
    if-lt p2, v0, :cond_2

    .line 13
    .line 14
    invoke-static {p0, p1}, Lmj;->b(Landroid/media/MediaFormat;Ljava/lang/String;)I

    .line 15
    .line 16
    .line 17
    move-result p2

    .line 18
    const/4 v0, 0x3

    .line 19
    if-ne p2, v0, :cond_1

    .line 20
    .line 21
    invoke-virtual {p0, p1}, Landroid/media/MediaFormat;->getFloat(Ljava/lang/String;)F

    .line 22
    .line 23
    .line 24
    move-result p0

    .line 25
    return p0

    .line 26
    :cond_1
    invoke-virtual {p0, p1}, Landroid/media/MediaFormat;->getInteger(Ljava/lang/String;)I

    .line 27
    .line 28
    .line 29
    move-result p0

    .line 30
    :goto_0
    int-to-float p0, p0

    .line 31
    return p0

    .line 32
    :cond_2
    :try_start_0
    invoke-virtual {p0, p1}, Landroid/media/MediaFormat;->getFloat(Ljava/lang/String;)F

    .line 33
    .line 34
    .line 35
    move-result p0
    :try_end_0
    .catch Ljava/lang/ClassCastException; {:try_start_0 .. :try_end_0} :catch_0

    .line 36
    return p0

    .line 37
    :catch_0
    invoke-virtual {p0, p1}, Landroid/media/MediaFormat;->getInteger(Ljava/lang/String;)I

    .line 38
    .line 39
    .line 40
    move-result p0

    .line 41
    goto :goto_0
.end method

.method public static final d(B)Ljava/lang/String;
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, v0, :cond_0

    .line 3
    .line 4
    const-string p0, "quotation mark \'\"\'"

    .line 5
    .line 6
    return-object p0

    .line 7
    :cond_0
    const/4 v0, 0x2

    .line 8
    if-ne p0, v0, :cond_1

    .line 9
    .line 10
    const-string p0, "string escape sequence \'\\\'"

    .line 11
    .line 12
    return-object p0

    .line 13
    :cond_1
    const/4 v0, 0x4

    .line 14
    if-ne p0, v0, :cond_2

    .line 15
    .line 16
    const-string p0, "comma \',\'"

    .line 17
    .line 18
    return-object p0

    .line 19
    :cond_2
    const/4 v0, 0x5

    .line 20
    if-ne p0, v0, :cond_3

    .line 21
    .line 22
    const-string p0, "colon \':\'"

    .line 23
    .line 24
    return-object p0

    .line 25
    :cond_3
    const/4 v0, 0x6

    .line 26
    if-ne p0, v0, :cond_4

    .line 27
    .line 28
    const-string p0, "start of the object \'{\'"

    .line 29
    .line 30
    return-object p0

    .line 31
    :cond_4
    const/4 v0, 0x7

    .line 32
    if-ne p0, v0, :cond_5

    .line 33
    .line 34
    const-string p0, "end of the object \'}\'"

    .line 35
    .line 36
    return-object p0

    .line 37
    :cond_5
    const/16 v0, 0x8

    .line 38
    .line 39
    if-ne p0, v0, :cond_6

    .line 40
    .line 41
    const-string p0, "start of the array \'[\'"

    .line 42
    .line 43
    return-object p0

    .line 44
    :cond_6
    const/16 v0, 0x9

    .line 45
    .line 46
    if-ne p0, v0, :cond_7

    .line 47
    .line 48
    const-string p0, "end of the array \']\'"

    .line 49
    .line 50
    return-object p0

    .line 51
    :cond_7
    const/16 v0, 0xa

    .line 52
    .line 53
    if-ne p0, v0, :cond_8

    .line 54
    .line 55
    const-string p0, "end of the input"

    .line 56
    .line 57
    return-object p0

    .line 58
    :cond_8
    const/16 v0, 0x7f

    .line 59
    .line 60
    if-ne p0, v0, :cond_9

    .line 61
    .line 62
    const-string p0, "invalid token"

    .line 63
    .line 64
    return-object p0

    .line 65
    :cond_9
    const-string p0, "valid token"

    .line 66
    .line 67
    return-object p0
.end method
