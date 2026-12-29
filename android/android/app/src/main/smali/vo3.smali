.class public final Lvo3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final k:Lsun/misc/Unsafe;


# instance fields
.field public final a:[I

.field public final b:[Ljava/lang/Object;

.field public final c:I

.field public final d:I

.field public final e:Lhr3;

.field public final f:[I

.field public final g:I

.field public final h:I

.field public final i:Lyn3;

.field public final j:Liq3;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    :try_start_0
    new-instance v0, La23;

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    invoke-direct {v0, v1}, La23;-><init>(B)V

    .line 5
    .line 6
    .line 7
    invoke-static {v0}, Ljava/security/AccessController;->doPrivileged(Ljava/security/PrivilegedExceptionAction;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    check-cast v0, Lsun/misc/Unsafe;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 12
    .line 13
    goto :goto_0

    .line 14
    :catchall_0
    const/4 v0, 0x0

    .line 15
    :goto_0
    sput-object v0, Lvo3;->k:Lsun/misc/Unsafe;

    .line 16
    .line 17
    return-void
.end method

.method public constructor <init>([I[Ljava/lang/Object;IILhr3;[IIILyn3;Liq3;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lvo3;->a:[I

    .line 5
    .line 6
    iput-object p2, p0, Lvo3;->b:[Ljava/lang/Object;

    .line 7
    .line 8
    iput p3, p0, Lvo3;->c:I

    .line 9
    .line 10
    iput p4, p0, Lvo3;->d:I

    .line 11
    .line 12
    iput-object p6, p0, Lvo3;->f:[I

    .line 13
    .line 14
    iput p7, p0, Lvo3;->g:I

    .line 15
    .line 16
    iput p8, p0, Lvo3;->h:I

    .line 17
    .line 18
    iput-object p9, p0, Lvo3;->i:Lyn3;

    .line 19
    .line 20
    iput-object p10, p0, Lvo3;->j:Liq3;

    .line 21
    .line 22
    iput-object p5, p0, Lvo3;->e:Lhr3;

    .line 23
    .line 24
    return-void
.end method

.method public static c(Ljava/lang/Object;)Z
    .locals 1

    .line 1
    if-nez p0, :cond_0

    .line 2
    .line 3
    const/4 p0, 0x0

    .line 4
    return p0

    .line 5
    :cond_0
    instance-of v0, p0, Lvm3;

    .line 6
    .line 7
    if-eqz v0, :cond_1

    .line 8
    .line 9
    check-cast p0, Lvm3;

    .line 10
    .line 11
    invoke-virtual {p0}, Lvm3;->g()Z

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    return p0

    .line 16
    :cond_1
    const/4 p0, 0x1

    .line 17
    return p0
.end method

.method public static l(Lhp3;Lyn3;Liq3;)Lvo3;
    .locals 31

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    instance-of v1, v0, Lhp3;

    .line 4
    .line 5
    if-eqz v1, :cond_2a

    .line 6
    .line 7
    const-string v1, "\u0001\u0001\u0000\u0000\u0001\u0001\u0001\u0000\u0001\u0000\u0001\u001a"

    .line 8
    .line 9
    const/4 v2, 0x2

    .line 10
    invoke-virtual {v1, v2}, Ljava/lang/String;->charAt(I)C

    .line 11
    .line 12
    .line 13
    move-result v2

    .line 14
    const/4 v3, 0x3

    .line 15
    const v5, 0xd800

    .line 16
    .line 17
    .line 18
    if-lt v2, v5, :cond_1

    .line 19
    .line 20
    and-int/lit16 v2, v2, 0x1fff

    .line 21
    .line 22
    move v6, v3

    .line 23
    const/16 v7, 0xd

    .line 24
    .line 25
    :goto_0
    add-int/lit8 v8, v6, 0x1

    .line 26
    .line 27
    invoke-virtual {v1, v6}, Ljava/lang/String;->charAt(I)C

    .line 28
    .line 29
    .line 30
    move-result v6

    .line 31
    if-lt v6, v5, :cond_0

    .line 32
    .line 33
    and-int/lit16 v6, v6, 0x1fff

    .line 34
    .line 35
    shl-int/2addr v6, v7

    .line 36
    or-int/2addr v2, v6

    .line 37
    add-int/lit8 v7, v7, 0xd

    .line 38
    .line 39
    move v6, v8

    .line 40
    goto :goto_0

    .line 41
    :cond_0
    shl-int/2addr v6, v7

    .line 42
    or-int/2addr v2, v6

    .line 43
    goto :goto_1

    .line 44
    :cond_1
    move v8, v3

    .line 45
    :goto_1
    add-int/lit8 v6, v8, 0x1

    .line 46
    .line 47
    invoke-virtual {v1, v8}, Ljava/lang/String;->charAt(I)C

    .line 48
    .line 49
    .line 50
    move-result v7

    .line 51
    if-lt v7, v5, :cond_3

    .line 52
    .line 53
    and-int/lit16 v7, v7, 0x1fff

    .line 54
    .line 55
    const/16 v8, 0xd

    .line 56
    .line 57
    :goto_2
    add-int/lit8 v9, v6, 0x1

    .line 58
    .line 59
    invoke-virtual {v1, v6}, Ljava/lang/String;->charAt(I)C

    .line 60
    .line 61
    .line 62
    move-result v6

    .line 63
    if-lt v6, v5, :cond_2

    .line 64
    .line 65
    and-int/lit16 v6, v6, 0x1fff

    .line 66
    .line 67
    shl-int/2addr v6, v8

    .line 68
    or-int/2addr v7, v6

    .line 69
    add-int/lit8 v8, v8, 0xd

    .line 70
    .line 71
    move v6, v9

    .line 72
    goto :goto_2

    .line 73
    :cond_2
    shl-int/2addr v6, v8

    .line 74
    or-int/2addr v7, v6

    .line 75
    move v6, v9

    .line 76
    :cond_3
    add-int/lit8 v8, v6, 0x1

    .line 77
    .line 78
    invoke-virtual {v1, v6}, Ljava/lang/String;->charAt(I)C

    .line 79
    .line 80
    .line 81
    move-result v6

    .line 82
    if-lt v6, v5, :cond_5

    .line 83
    .line 84
    and-int/lit16 v6, v6, 0x1fff

    .line 85
    .line 86
    const/16 v9, 0xd

    .line 87
    .line 88
    :goto_3
    add-int/lit8 v10, v8, 0x1

    .line 89
    .line 90
    invoke-virtual {v1, v8}, Ljava/lang/String;->charAt(I)C

    .line 91
    .line 92
    .line 93
    move-result v8

    .line 94
    if-lt v8, v5, :cond_4

    .line 95
    .line 96
    and-int/lit16 v8, v8, 0x1fff

    .line 97
    .line 98
    shl-int/2addr v8, v9

    .line 99
    or-int/2addr v6, v8

    .line 100
    add-int/lit8 v9, v9, 0xd

    .line 101
    .line 102
    move v8, v10

    .line 103
    goto :goto_3

    .line 104
    :cond_4
    shl-int/2addr v8, v9

    .line 105
    or-int/2addr v6, v8

    .line 106
    move v8, v10

    .line 107
    :cond_5
    move v14, v6

    .line 108
    add-int/lit8 v6, v8, 0x1

    .line 109
    .line 110
    invoke-virtual {v1, v8}, Ljava/lang/String;->charAt(I)C

    .line 111
    .line 112
    .line 113
    move-result v8

    .line 114
    if-lt v8, v5, :cond_7

    .line 115
    .line 116
    and-int/lit16 v8, v8, 0x1fff

    .line 117
    .line 118
    const/16 v9, 0xd

    .line 119
    .line 120
    :goto_4
    add-int/lit8 v10, v6, 0x1

    .line 121
    .line 122
    invoke-virtual {v1, v6}, Ljava/lang/String;->charAt(I)C

    .line 123
    .line 124
    .line 125
    move-result v6

    .line 126
    if-lt v6, v5, :cond_6

    .line 127
    .line 128
    and-int/lit16 v6, v6, 0x1fff

    .line 129
    .line 130
    shl-int/2addr v6, v9

    .line 131
    or-int/2addr v8, v6

    .line 132
    add-int/lit8 v9, v9, 0xd

    .line 133
    .line 134
    move v6, v10

    .line 135
    goto :goto_4

    .line 136
    :cond_6
    shl-int/2addr v6, v9

    .line 137
    or-int/2addr v8, v6

    .line 138
    move v6, v10

    .line 139
    :cond_7
    move v15, v8

    .line 140
    add-int/lit8 v8, v6, 0x1

    .line 141
    .line 142
    invoke-virtual {v1, v6}, Ljava/lang/String;->charAt(I)C

    .line 143
    .line 144
    .line 145
    move-result v6

    .line 146
    if-lt v6, v5, :cond_9

    .line 147
    .line 148
    and-int/lit16 v6, v6, 0x1fff

    .line 149
    .line 150
    const/16 v9, 0xd

    .line 151
    .line 152
    :goto_5
    add-int/lit8 v10, v8, 0x1

    .line 153
    .line 154
    invoke-virtual {v1, v8}, Ljava/lang/String;->charAt(I)C

    .line 155
    .line 156
    .line 157
    move-result v8

    .line 158
    if-lt v8, v5, :cond_8

    .line 159
    .line 160
    and-int/lit16 v8, v8, 0x1fff

    .line 161
    .line 162
    shl-int/2addr v8, v9

    .line 163
    or-int/2addr v6, v8

    .line 164
    add-int/lit8 v9, v9, 0xd

    .line 165
    .line 166
    move v8, v10

    .line 167
    goto :goto_5

    .line 168
    :cond_8
    shl-int/2addr v8, v9

    .line 169
    or-int/2addr v6, v8

    .line 170
    move v8, v10

    .line 171
    :cond_9
    add-int/lit8 v9, v8, 0x1

    .line 172
    .line 173
    invoke-virtual {v1, v8}, Ljava/lang/String;->charAt(I)C

    .line 174
    .line 175
    .line 176
    move-result v8

    .line 177
    if-lt v8, v5, :cond_b

    .line 178
    .line 179
    and-int/lit16 v8, v8, 0x1fff

    .line 180
    .line 181
    const/16 v10, 0xd

    .line 182
    .line 183
    :goto_6
    add-int/lit8 v11, v9, 0x1

    .line 184
    .line 185
    invoke-virtual {v1, v9}, Ljava/lang/String;->charAt(I)C

    .line 186
    .line 187
    .line 188
    move-result v9

    .line 189
    if-lt v9, v5, :cond_a

    .line 190
    .line 191
    and-int/lit16 v9, v9, 0x1fff

    .line 192
    .line 193
    shl-int/2addr v9, v10

    .line 194
    or-int/2addr v8, v9

    .line 195
    add-int/lit8 v10, v10, 0xd

    .line 196
    .line 197
    move v9, v11

    .line 198
    goto :goto_6

    .line 199
    :cond_a
    shl-int/2addr v9, v10

    .line 200
    or-int/2addr v8, v9

    .line 201
    move v9, v11

    .line 202
    :cond_b
    add-int/lit8 v10, v9, 0x1

    .line 203
    .line 204
    invoke-virtual {v1, v9}, Ljava/lang/String;->charAt(I)C

    .line 205
    .line 206
    .line 207
    move-result v9

    .line 208
    if-lt v9, v5, :cond_d

    .line 209
    .line 210
    and-int/lit16 v9, v9, 0x1fff

    .line 211
    .line 212
    const/16 v11, 0xd

    .line 213
    .line 214
    :goto_7
    add-int/lit8 v12, v10, 0x1

    .line 215
    .line 216
    invoke-virtual {v1, v10}, Ljava/lang/String;->charAt(I)C

    .line 217
    .line 218
    .line 219
    move-result v10

    .line 220
    if-lt v10, v5, :cond_c

    .line 221
    .line 222
    and-int/lit16 v10, v10, 0x1fff

    .line 223
    .line 224
    shl-int/2addr v10, v11

    .line 225
    or-int/2addr v9, v10

    .line 226
    add-int/lit8 v11, v11, 0xd

    .line 227
    .line 228
    move v10, v12

    .line 229
    goto :goto_7

    .line 230
    :cond_c
    shl-int/2addr v10, v11

    .line 231
    or-int/2addr v9, v10

    .line 232
    move v10, v12

    .line 233
    :cond_d
    add-int/lit8 v11, v10, 0x1

    .line 234
    .line 235
    invoke-virtual {v1, v10}, Ljava/lang/String;->charAt(I)C

    .line 236
    .line 237
    .line 238
    move-result v10

    .line 239
    if-lt v10, v5, :cond_f

    .line 240
    .line 241
    and-int/lit16 v10, v10, 0x1fff

    .line 242
    .line 243
    const/16 v12, 0xd

    .line 244
    .line 245
    :goto_8
    add-int/lit8 v13, v11, 0x1

    .line 246
    .line 247
    invoke-virtual {v1, v11}, Ljava/lang/String;->charAt(I)C

    .line 248
    .line 249
    .line 250
    move-result v11

    .line 251
    if-lt v11, v5, :cond_e

    .line 252
    .line 253
    and-int/lit16 v11, v11, 0x1fff

    .line 254
    .line 255
    shl-int/2addr v11, v12

    .line 256
    or-int/2addr v10, v11

    .line 257
    add-int/lit8 v12, v12, 0xd

    .line 258
    .line 259
    move v11, v13

    .line 260
    goto :goto_8

    .line 261
    :cond_e
    shl-int/2addr v11, v12

    .line 262
    or-int/2addr v10, v11

    .line 263
    move v11, v13

    .line 264
    :cond_f
    move/from16 v18, v10

    .line 265
    .line 266
    add-int v10, v18, v8

    .line 267
    .line 268
    add-int/2addr v10, v9

    .line 269
    shl-int/lit8 v9, v2, 0x1

    .line 270
    .line 271
    add-int/2addr v9, v7

    .line 272
    new-array v7, v10, [I

    .line 273
    .line 274
    iget-object v10, v0, Lhp3;->b:[Ljava/lang/Object;

    .line 275
    .line 276
    iget-object v12, v0, Lhp3;->a:Lhr3;

    .line 277
    .line 278
    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 279
    .line 280
    .line 281
    move-result-object v12

    .line 282
    add-int v19, v18, v8

    .line 283
    .line 284
    shl-int/lit8 v8, v6, 0x1

    .line 285
    .line 286
    mul-int/2addr v6, v3

    .line 287
    new-array v3, v6, [I

    .line 288
    .line 289
    new-array v13, v8, [Ljava/lang/Object;

    .line 290
    .line 291
    move/from16 v17, v18

    .line 292
    .line 293
    move/from16 v20, v19

    .line 294
    .line 295
    const/4 v8, 0x0

    .line 296
    const/16 v16, 0x0

    .line 297
    .line 298
    :goto_9
    const/16 v4, 0xc

    .line 299
    .line 300
    if-ge v11, v4, :cond_29

    .line 301
    .line 302
    add-int/lit8 v22, v11, 0x1

    .line 303
    .line 304
    invoke-virtual {v1, v11}, Ljava/lang/String;->charAt(I)C

    .line 305
    .line 306
    .line 307
    move-result v11

    .line 308
    if-lt v11, v5, :cond_11

    .line 309
    .line 310
    and-int/lit16 v11, v11, 0x1fff

    .line 311
    .line 312
    move/from16 v6, v22

    .line 313
    .line 314
    const/16 v22, 0xd

    .line 315
    .line 316
    :goto_a
    add-int/lit8 v23, v6, 0x1

    .line 317
    .line 318
    invoke-virtual {v1, v6}, Ljava/lang/String;->charAt(I)C

    .line 319
    .line 320
    .line 321
    move-result v6

    .line 322
    if-lt v6, v5, :cond_10

    .line 323
    .line 324
    and-int/lit16 v6, v6, 0x1fff

    .line 325
    .line 326
    shl-int v6, v6, v22

    .line 327
    .line 328
    or-int/2addr v11, v6

    .line 329
    add-int/lit8 v22, v22, 0xd

    .line 330
    .line 331
    move/from16 v6, v23

    .line 332
    .line 333
    goto :goto_a

    .line 334
    :cond_10
    shl-int v6, v6, v22

    .line 335
    .line 336
    or-int/2addr v11, v6

    .line 337
    move/from16 v6, v23

    .line 338
    .line 339
    goto :goto_b

    .line 340
    :cond_11
    move/from16 v6, v22

    .line 341
    .line 342
    :goto_b
    add-int/lit8 v22, v6, 0x1

    .line 343
    .line 344
    invoke-virtual {v1, v6}, Ljava/lang/String;->charAt(I)C

    .line 345
    .line 346
    .line 347
    move-result v6

    .line 348
    if-lt v6, v5, :cond_13

    .line 349
    .line 350
    and-int/lit16 v6, v6, 0x1fff

    .line 351
    .line 352
    move/from16 v4, v22

    .line 353
    .line 354
    const/16 v22, 0xd

    .line 355
    .line 356
    :goto_c
    add-int/lit8 v24, v4, 0x1

    .line 357
    .line 358
    invoke-virtual {v1, v4}, Ljava/lang/String;->charAt(I)C

    .line 359
    .line 360
    .line 361
    move-result v4

    .line 362
    if-lt v4, v5, :cond_12

    .line 363
    .line 364
    and-int/lit16 v4, v4, 0x1fff

    .line 365
    .line 366
    shl-int v4, v4, v22

    .line 367
    .line 368
    or-int/2addr v6, v4

    .line 369
    add-int/lit8 v22, v22, 0xd

    .line 370
    .line 371
    move/from16 v4, v24

    .line 372
    .line 373
    goto :goto_c

    .line 374
    :cond_12
    shl-int v4, v4, v22

    .line 375
    .line 376
    or-int/2addr v6, v4

    .line 377
    move/from16 v4, v24

    .line 378
    .line 379
    goto :goto_d

    .line 380
    :cond_13
    move/from16 v4, v22

    .line 381
    .line 382
    :goto_d
    and-int/lit16 v5, v6, 0x400

    .line 383
    .line 384
    if-eqz v5, :cond_14

    .line 385
    .line 386
    add-int/lit8 v5, v8, 0x1

    .line 387
    .line 388
    aput v16, v7, v8

    .line 389
    .line 390
    move v8, v5

    .line 391
    :cond_14
    and-int/lit16 v5, v6, 0xff

    .line 392
    .line 393
    move/from16 v24, v2

    .line 394
    .line 395
    sget-object v2, Lvo3;->k:Lsun/misc/Unsafe;

    .line 396
    .line 397
    move-object/from16 v28, v3

    .line 398
    .line 399
    const/16 v3, 0x33

    .line 400
    .line 401
    if-lt v5, v3, :cond_1b

    .line 402
    .line 403
    add-int/lit8 v3, v4, 0x1

    .line 404
    .line 405
    invoke-virtual {v1, v4}, Ljava/lang/String;->charAt(I)C

    .line 406
    .line 407
    .line 408
    move-result v4

    .line 409
    move/from16 v25, v3

    .line 410
    .line 411
    const v3, 0xd800

    .line 412
    .line 413
    .line 414
    if-lt v4, v3, :cond_16

    .line 415
    .line 416
    and-int/lit16 v4, v4, 0x1fff

    .line 417
    .line 418
    move/from16 v29, v25

    .line 419
    .line 420
    move/from16 v25, v4

    .line 421
    .line 422
    move/from16 v4, v29

    .line 423
    .line 424
    const/16 v29, 0xd

    .line 425
    .line 426
    :goto_e
    add-int/lit8 v30, v4, 0x1

    .line 427
    .line 428
    invoke-virtual {v1, v4}, Ljava/lang/String;->charAt(I)C

    .line 429
    .line 430
    .line 431
    move-result v4

    .line 432
    if-lt v4, v3, :cond_15

    .line 433
    .line 434
    and-int/lit16 v4, v4, 0x1fff

    .line 435
    .line 436
    shl-int v4, v4, v29

    .line 437
    .line 438
    or-int v25, v25, v4

    .line 439
    .line 440
    add-int/lit8 v29, v29, 0xd

    .line 441
    .line 442
    move/from16 v4, v30

    .line 443
    .line 444
    const v3, 0xd800

    .line 445
    .line 446
    .line 447
    goto :goto_e

    .line 448
    :cond_15
    shl-int v4, v4, v29

    .line 449
    .line 450
    or-int v4, v25, v4

    .line 451
    .line 452
    move/from16 v3, v30

    .line 453
    .line 454
    goto :goto_f

    .line 455
    :cond_16
    move/from16 v3, v25

    .line 456
    .line 457
    :goto_f
    move/from16 v25, v3

    .line 458
    .line 459
    add-int/lit8 v3, v5, -0x33

    .line 460
    .line 461
    move/from16 v29, v4

    .line 462
    .line 463
    const/16 v4, 0x9

    .line 464
    .line 465
    if-eq v3, v4, :cond_17

    .line 466
    .line 467
    const/16 v4, 0x11

    .line 468
    .line 469
    if-eq v3, v4, :cond_17

    .line 470
    .line 471
    const/16 v4, 0xc

    .line 472
    .line 473
    if-ne v3, v4, :cond_18

    .line 474
    .line 475
    div-int/lit8 v3, v16, 0x3

    .line 476
    .line 477
    shl-int/lit8 v3, v3, 0x1

    .line 478
    .line 479
    add-int/lit8 v3, v3, 0x1

    .line 480
    .line 481
    add-int/lit8 v4, v9, 0x1

    .line 482
    .line 483
    aget-object v9, v10, v9

    .line 484
    .line 485
    aput-object v9, v13, v3

    .line 486
    .line 487
    :goto_10
    move v9, v4

    .line 488
    goto :goto_11

    .line 489
    :cond_17
    div-int/lit8 v3, v16, 0x3

    .line 490
    .line 491
    shl-int/lit8 v3, v3, 0x1

    .line 492
    .line 493
    add-int/lit8 v3, v3, 0x1

    .line 494
    .line 495
    add-int/lit8 v4, v9, 0x1

    .line 496
    .line 497
    aget-object v9, v10, v9

    .line 498
    .line 499
    aput-object v9, v13, v3

    .line 500
    .line 501
    goto :goto_10

    .line 502
    :cond_18
    :goto_11
    shl-int/lit8 v4, v29, 0x1

    .line 503
    .line 504
    aget-object v3, v10, v4

    .line 505
    .line 506
    move/from16 v23, v4

    .line 507
    .line 508
    instance-of v4, v3, Ljava/lang/reflect/Field;

    .line 509
    .line 510
    if-eqz v4, :cond_19

    .line 511
    .line 512
    check-cast v3, Ljava/lang/reflect/Field;

    .line 513
    .line 514
    goto :goto_12

    .line 515
    :cond_19
    check-cast v3, Ljava/lang/String;

    .line 516
    .line 517
    invoke-static {v12, v3}, Lvo3;->u(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/reflect/Field;

    .line 518
    .line 519
    .line 520
    move-result-object v3

    .line 521
    aput-object v3, v10, v23

    .line 522
    .line 523
    :goto_12
    invoke-virtual {v2, v3}, Lsun/misc/Unsafe;->objectFieldOffset(Ljava/lang/reflect/Field;)J

    .line 524
    .line 525
    .line 526
    move-result-wide v3

    .line 527
    long-to-int v3, v3

    .line 528
    add-int/lit8 v4, v23, 0x1

    .line 529
    .line 530
    move/from16 v23, v3

    .line 531
    .line 532
    aget-object v3, v10, v4

    .line 533
    .line 534
    move/from16 v26, v4

    .line 535
    .line 536
    instance-of v4, v3, Ljava/lang/reflect/Field;

    .line 537
    .line 538
    if-eqz v4, :cond_1a

    .line 539
    .line 540
    check-cast v3, Ljava/lang/reflect/Field;

    .line 541
    .line 542
    goto :goto_13

    .line 543
    :cond_1a
    check-cast v3, Ljava/lang/String;

    .line 544
    .line 545
    invoke-static {v12, v3}, Lvo3;->u(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/reflect/Field;

    .line 546
    .line 547
    .line 548
    move-result-object v3

    .line 549
    aput-object v3, v10, v26

    .line 550
    .line 551
    :goto_13
    invoke-virtual {v2, v3}, Lsun/misc/Unsafe;->objectFieldOffset(Ljava/lang/reflect/Field;)J

    .line 552
    .line 553
    .line 554
    move-result-wide v2

    .line 555
    long-to-int v2, v2

    .line 556
    move/from16 v3, v25

    .line 557
    .line 558
    move-object/from16 v25, v7

    .line 559
    .line 560
    move v7, v3

    .line 561
    move-object/from16 v27, v1

    .line 562
    .line 563
    move/from16 v3, v23

    .line 564
    .line 565
    const/4 v4, 0x0

    .line 566
    const v22, 0xd800

    .line 567
    .line 568
    .line 569
    move/from16 v23, v8

    .line 570
    .line 571
    goto/16 :goto_19

    .line 572
    .line 573
    :cond_1b
    add-int/lit8 v3, v9, 0x1

    .line 574
    .line 575
    aget-object v25, v10, v9

    .line 576
    .line 577
    move/from16 v29, v3

    .line 578
    .line 579
    move-object/from16 v3, v25

    .line 580
    .line 581
    check-cast v3, Ljava/lang/String;

    .line 582
    .line 583
    invoke-static {v12, v3}, Lvo3;->u(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/reflect/Field;

    .line 584
    .line 585
    .line 586
    move-result-object v3

    .line 587
    move-object/from16 v25, v7

    .line 588
    .line 589
    const/16 v7, 0x9

    .line 590
    .line 591
    if-eq v5, v7, :cond_1f

    .line 592
    .line 593
    const/16 v7, 0x11

    .line 594
    .line 595
    if-eq v5, v7, :cond_1f

    .line 596
    .line 597
    const/16 v7, 0x1b

    .line 598
    .line 599
    if-eq v5, v7, :cond_1e

    .line 600
    .line 601
    const/16 v7, 0x31

    .line 602
    .line 603
    if-eq v5, v7, :cond_1e

    .line 604
    .line 605
    const/16 v7, 0xc

    .line 606
    .line 607
    if-eq v5, v7, :cond_1d

    .line 608
    .line 609
    const/16 v7, 0x1e

    .line 610
    .line 611
    if-eq v5, v7, :cond_1d

    .line 612
    .line 613
    const/16 v7, 0x2c

    .line 614
    .line 615
    if-eq v5, v7, :cond_1d

    .line 616
    .line 617
    const/16 v7, 0x32

    .line 618
    .line 619
    if-ne v5, v7, :cond_20

    .line 620
    .line 621
    add-int/lit8 v7, v17, 0x1

    .line 622
    .line 623
    aput v16, v25, v17

    .line 624
    .line 625
    div-int/lit8 v17, v16, 0x3

    .line 626
    .line 627
    add-int/lit8 v23, v9, 0x2

    .line 628
    .line 629
    aget-object v26, v10, v29

    .line 630
    .line 631
    shl-int/lit8 v17, v17, 0x1

    .line 632
    .line 633
    aput-object v26, v13, v17

    .line 634
    .line 635
    move/from16 v26, v7

    .line 636
    .line 637
    and-int/lit16 v7, v6, 0x800

    .line 638
    .line 639
    if-eqz v7, :cond_1c

    .line 640
    .line 641
    add-int/lit8 v17, v17, 0x1

    .line 642
    .line 643
    add-int/lit8 v7, v9, 0x3

    .line 644
    .line 645
    aget-object v9, v10, v23

    .line 646
    .line 647
    aput-object v9, v13, v17

    .line 648
    .line 649
    move v9, v7

    .line 650
    move/from16 v23, v8

    .line 651
    .line 652
    move/from16 v17, v26

    .line 653
    .line 654
    goto :goto_15

    .line 655
    :cond_1c
    move/from16 v9, v23

    .line 656
    .line 657
    move/from16 v17, v26

    .line 658
    .line 659
    :goto_14
    move/from16 v23, v8

    .line 660
    .line 661
    goto :goto_15

    .line 662
    :cond_1d
    div-int/lit8 v7, v16, 0x3

    .line 663
    .line 664
    shl-int/lit8 v7, v7, 0x1

    .line 665
    .line 666
    add-int/lit8 v7, v7, 0x1

    .line 667
    .line 668
    add-int/lit8 v9, v9, 0x2

    .line 669
    .line 670
    aget-object v23, v10, v29

    .line 671
    .line 672
    aput-object v23, v13, v7

    .line 673
    .line 674
    goto :goto_14

    .line 675
    :cond_1e
    div-int/lit8 v7, v16, 0x3

    .line 676
    .line 677
    shl-int/lit8 v7, v7, 0x1

    .line 678
    .line 679
    add-int/lit8 v7, v7, 0x1

    .line 680
    .line 681
    add-int/lit8 v9, v9, 0x2

    .line 682
    .line 683
    aget-object v23, v10, v29

    .line 684
    .line 685
    aput-object v23, v13, v7

    .line 686
    .line 687
    goto :goto_14

    .line 688
    :cond_1f
    div-int/lit8 v7, v16, 0x3

    .line 689
    .line 690
    shl-int/lit8 v7, v7, 0x1

    .line 691
    .line 692
    add-int/lit8 v7, v7, 0x1

    .line 693
    .line 694
    invoke-virtual {v3}, Ljava/lang/reflect/Field;->getType()Ljava/lang/Class;

    .line 695
    .line 696
    .line 697
    move-result-object v9

    .line 698
    aput-object v9, v13, v7

    .line 699
    .line 700
    :cond_20
    move/from16 v23, v8

    .line 701
    .line 702
    move/from16 v9, v29

    .line 703
    .line 704
    :goto_15
    invoke-virtual {v2, v3}, Lsun/misc/Unsafe;->objectFieldOffset(Ljava/lang/reflect/Field;)J

    .line 705
    .line 706
    .line 707
    move-result-wide v7

    .line 708
    long-to-int v3, v7

    .line 709
    and-int/lit16 v7, v6, 0x1000

    .line 710
    .line 711
    const v8, 0xfffff

    .line 712
    .line 713
    .line 714
    if-eqz v7, :cond_24

    .line 715
    .line 716
    const/16 v7, 0x11

    .line 717
    .line 718
    if-gt v5, v7, :cond_24

    .line 719
    .line 720
    add-int/lit8 v7, v4, 0x1

    .line 721
    .line 722
    invoke-virtual {v1, v4}, Ljava/lang/String;->charAt(I)C

    .line 723
    .line 724
    .line 725
    move-result v4

    .line 726
    const v8, 0xd800

    .line 727
    .line 728
    .line 729
    if-lt v4, v8, :cond_22

    .line 730
    .line 731
    and-int/lit16 v4, v4, 0x1fff

    .line 732
    .line 733
    const/16 v22, 0xd

    .line 734
    .line 735
    :goto_16
    add-int/lit8 v26, v7, 0x1

    .line 736
    .line 737
    invoke-virtual {v1, v7}, Ljava/lang/String;->charAt(I)C

    .line 738
    .line 739
    .line 740
    move-result v7

    .line 741
    if-lt v7, v8, :cond_21

    .line 742
    .line 743
    and-int/lit16 v7, v7, 0x1fff

    .line 744
    .line 745
    shl-int v7, v7, v22

    .line 746
    .line 747
    or-int/2addr v4, v7

    .line 748
    add-int/lit8 v22, v22, 0xd

    .line 749
    .line 750
    move/from16 v7, v26

    .line 751
    .line 752
    goto :goto_16

    .line 753
    :cond_21
    shl-int v7, v7, v22

    .line 754
    .line 755
    or-int/2addr v4, v7

    .line 756
    move/from16 v7, v26

    .line 757
    .line 758
    :cond_22
    shl-int/lit8 v22, v24, 0x1

    .line 759
    .line 760
    div-int/lit8 v26, v4, 0x20

    .line 761
    .line 762
    add-int v26, v26, v22

    .line 763
    .line 764
    aget-object v8, v10, v26

    .line 765
    .line 766
    move-object/from16 v27, v1

    .line 767
    .line 768
    instance-of v1, v8, Ljava/lang/reflect/Field;

    .line 769
    .line 770
    if-eqz v1, :cond_23

    .line 771
    .line 772
    check-cast v8, Ljava/lang/reflect/Field;

    .line 773
    .line 774
    goto :goto_17

    .line 775
    :cond_23
    check-cast v8, Ljava/lang/String;

    .line 776
    .line 777
    invoke-static {v12, v8}, Lvo3;->u(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/reflect/Field;

    .line 778
    .line 779
    .line 780
    move-result-object v8

    .line 781
    aput-object v8, v10, v26

    .line 782
    .line 783
    :goto_17
    invoke-virtual {v2, v8}, Lsun/misc/Unsafe;->objectFieldOffset(Ljava/lang/reflect/Field;)J

    .line 784
    .line 785
    .line 786
    move-result-wide v1

    .line 787
    long-to-int v1, v1

    .line 788
    rem-int/lit8 v4, v4, 0x20

    .line 789
    .line 790
    move v2, v1

    .line 791
    const v22, 0xd800

    .line 792
    .line 793
    .line 794
    goto :goto_18

    .line 795
    :cond_24
    move-object/from16 v27, v1

    .line 796
    .line 797
    const v22, 0xd800

    .line 798
    .line 799
    .line 800
    move v7, v4

    .line 801
    move v2, v8

    .line 802
    const/4 v4, 0x0

    .line 803
    :goto_18
    const/16 v1, 0x12

    .line 804
    .line 805
    if-lt v5, v1, :cond_25

    .line 806
    .line 807
    const/16 v1, 0x31

    .line 808
    .line 809
    if-gt v5, v1, :cond_25

    .line 810
    .line 811
    add-int/lit8 v1, v20, 0x1

    .line 812
    .line 813
    aput v3, v25, v20

    .line 814
    .line 815
    move/from16 v20, v1

    .line 816
    .line 817
    :cond_25
    :goto_19
    add-int/lit8 v1, v16, 0x1

    .line 818
    .line 819
    aput v11, v28, v16

    .line 820
    .line 821
    add-int/lit8 v8, v16, 0x2

    .line 822
    .line 823
    and-int/lit16 v11, v6, 0x200

    .line 824
    .line 825
    if-eqz v11, :cond_26

    .line 826
    .line 827
    const/high16 v11, 0x20000000

    .line 828
    .line 829
    goto :goto_1a

    .line 830
    :cond_26
    const/4 v11, 0x0

    .line 831
    :goto_1a
    move/from16 v26, v1

    .line 832
    .line 833
    and-int/lit16 v1, v6, 0x100

    .line 834
    .line 835
    if-eqz v1, :cond_27

    .line 836
    .line 837
    const/high16 v1, 0x10000000

    .line 838
    .line 839
    goto :goto_1b

    .line 840
    :cond_27
    const/4 v1, 0x0

    .line 841
    :goto_1b
    and-int/lit16 v6, v6, 0x800

    .line 842
    .line 843
    if-eqz v6, :cond_28

    .line 844
    .line 845
    const/high16 v6, -0x80000000

    .line 846
    .line 847
    goto :goto_1c

    .line 848
    :cond_28
    const/4 v6, 0x0

    .line 849
    :goto_1c
    shl-int/lit8 v5, v5, 0x14

    .line 850
    .line 851
    or-int/2addr v11, v1

    .line 852
    or-int/2addr v11, v6

    .line 853
    or-int/2addr v11, v5

    .line 854
    or-int/2addr v11, v3

    .line 855
    aput v11, v28, v26

    .line 856
    .line 857
    add-int/lit8 v16, v16, 0x3

    .line 858
    .line 859
    shl-int/lit8 v4, v4, 0x14

    .line 860
    .line 861
    or-int/2addr v4, v2

    .line 862
    aput v4, v28, v8

    .line 863
    .line 864
    move v11, v7

    .line 865
    move/from16 v5, v22

    .line 866
    .line 867
    move/from16 v8, v23

    .line 868
    .line 869
    move/from16 v2, v24

    .line 870
    .line 871
    move-object/from16 v7, v25

    .line 872
    .line 873
    move-object/from16 v1, v27

    .line 874
    .line 875
    move-object/from16 v3, v28

    .line 876
    .line 877
    goto/16 :goto_9

    .line 878
    .line 879
    :cond_29
    move-object/from16 v28, v3

    .line 880
    .line 881
    move-object/from16 v25, v7

    .line 882
    .line 883
    new-instance v11, Lvo3;

    .line 884
    .line 885
    iget-object v0, v0, Lhp3;->a:Lhr3;

    .line 886
    .line 887
    move-object/from16 v20, p1

    .line 888
    .line 889
    move-object/from16 v21, p2

    .line 890
    .line 891
    move-object/from16 v16, v0

    .line 892
    .line 893
    move-object/from16 v17, v25

    .line 894
    .line 895
    move-object/from16 v12, v28

    .line 896
    .line 897
    invoke-direct/range {v11 .. v21}, Lvo3;-><init>([I[Ljava/lang/Object;IILhr3;[IIILyn3;Liq3;)V

    .line 898
    .line 899
    .line 900
    return-object v11

    .line 901
    :cond_2a
    invoke-static {}, Lkk;->a()V

    .line 902
    .line 903
    .line 904
    const/4 v0, 0x0

    .line 905
    return-object v0
.end method

.method public static m(Lvm3;J)I
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Ljava/lang/Integer;

    .line 6
    .line 7
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    return p0
.end method

.method public static o(I)I
    .locals 0

    .line 1
    ushr-int/lit8 p0, p0, 0x14

    .line 2
    .line 3
    and-int/lit16 p0, p0, 0xff

    .line 4
    .line 5
    return p0
.end method

.method public static u(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/reflect/Field;
    .locals 5

    .line 1
    :try_start_0
    invoke-virtual {p0, p1}, Ljava/lang/Class;->getDeclaredField(Ljava/lang/String;)Ljava/lang/reflect/Field;

    .line 2
    .line 3
    .line 4
    move-result-object p0
    :try_end_0
    .catch Ljava/lang/NoSuchFieldException; {:try_start_0 .. :try_end_0} :catch_0

    .line 5
    return-object p0

    .line 6
    :catch_0
    invoke-virtual {p0}, Ljava/lang/Class;->getDeclaredFields()[Ljava/lang/reflect/Field;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    array-length v1, v0

    .line 11
    const/4 v2, 0x0

    .line 12
    :goto_0
    if-ge v2, v1, :cond_1

    .line 13
    .line 14
    aget-object v3, v0, v2

    .line 15
    .line 16
    invoke-virtual {v3}, Ljava/lang/reflect/Field;->getName()Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object v4

    .line 20
    invoke-virtual {p1, v4}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 21
    .line 22
    .line 23
    move-result v4

    .line 24
    if-eqz v4, :cond_0

    .line 25
    .line 26
    return-object v3

    .line 27
    :cond_0
    add-int/lit8 v2, v2, 0x1

    .line 28
    .line 29
    goto :goto_0

    .line 30
    :cond_1
    new-instance v1, Ljava/lang/RuntimeException;

    .line 31
    .line 32
    invoke-virtual {p0}, Ljava/lang/Class;->getName()Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    invoke-static {v0}, Ljava/util/Arrays;->toString([Ljava/lang/Object;)Ljava/lang/String;

    .line 37
    .line 38
    .line 39
    move-result-object v0

    .line 40
    const-string v2, " for "

    .line 41
    .line 42
    const-string v3, " not found. Known fields are "

    .line 43
    .line 44
    const-string v4, "Field "

    .line 45
    .line 46
    invoke-static {v4, p1, v2, p0, v3}, Lo50;->s(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 47
    .line 48
    .line 49
    move-result-object p0

    .line 50
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 54
    .line 55
    .line 56
    move-result-object p0

    .line 57
    invoke-direct {v1, p0}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;)V

    .line 58
    .line 59
    .line 60
    throw v1
.end method


# virtual methods
.method public final a(Lvm3;Lvm3;I)Z
    .locals 0

    .line 1
    invoke-virtual {p0, p3, p1}, Lvo3;->b(ILjava/lang/Object;)Z

    .line 2
    .line 3
    .line 4
    move-result p1

    .line 5
    invoke-virtual {p0, p3, p2}, Lvo3;->b(ILjava/lang/Object;)Z

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    if-ne p1, p0, :cond_0

    .line 10
    .line 11
    const/4 p0, 0x1

    .line 12
    return p0

    .line 13
    :cond_0
    const/4 p0, 0x0

    .line 14
    return p0
.end method

.method public final b(ILjava/lang/Object;)Z
    .locals 7

    .line 1
    add-int/lit8 v0, p1, 0x2

    .line 2
    .line 3
    iget-object v1, p0, Lvo3;->a:[I

    .line 4
    .line 5
    aget v0, v1, v0

    .line 6
    .line 7
    const v1, 0xfffff

    .line 8
    .line 9
    .line 10
    and-int v2, v0, v1

    .line 11
    .line 12
    int-to-long v2, v2

    .line 13
    const-wide/32 v4, 0xfffff

    .line 14
    .line 15
    .line 16
    cmp-long v4, v2, v4

    .line 17
    .line 18
    const/4 v5, 0x0

    .line 19
    const/4 v6, 0x1

    .line 20
    if-nez v4, :cond_2

    .line 21
    .line 22
    invoke-virtual {p0, p1}, Lvo3;->p(I)I

    .line 23
    .line 24
    .line 25
    move-result p0

    .line 26
    and-int/2addr v1, p0

    .line 27
    invoke-static {p0}, Lvo3;->o(I)I

    .line 28
    .line 29
    .line 30
    move-result p0

    .line 31
    int-to-long v0, v1

    .line 32
    const-wide/16 v2, 0x0

    .line 33
    .line 34
    packed-switch p0, :pswitch_data_0

    .line 35
    .line 36
    .line 37
    invoke-static {}, Lp42;->a()V

    .line 38
    .line 39
    .line 40
    return v5

    .line 41
    :pswitch_0
    invoke-static {p2, v0, v1}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 42
    .line 43
    .line 44
    move-result-object p0

    .line 45
    if-eqz p0, :cond_3

    .line 46
    .line 47
    goto/16 :goto_0

    .line 48
    .line 49
    :pswitch_1
    invoke-static {p2, v0, v1}, Lvq3;->b(Ljava/lang/Object;J)J

    .line 50
    .line 51
    .line 52
    move-result-wide p0

    .line 53
    cmp-long p0, p0, v2

    .line 54
    .line 55
    if-eqz p0, :cond_3

    .line 56
    .line 57
    goto/16 :goto_0

    .line 58
    .line 59
    :pswitch_2
    invoke-static {p2, v0, v1}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 60
    .line 61
    .line 62
    move-result p0

    .line 63
    if-eqz p0, :cond_3

    .line 64
    .line 65
    goto/16 :goto_0

    .line 66
    .line 67
    :pswitch_3
    invoke-static {p2, v0, v1}, Lvq3;->b(Ljava/lang/Object;J)J

    .line 68
    .line 69
    .line 70
    move-result-wide p0

    .line 71
    cmp-long p0, p0, v2

    .line 72
    .line 73
    if-eqz p0, :cond_3

    .line 74
    .line 75
    goto/16 :goto_0

    .line 76
    .line 77
    :pswitch_4
    invoke-static {p2, v0, v1}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 78
    .line 79
    .line 80
    move-result p0

    .line 81
    if-eqz p0, :cond_3

    .line 82
    .line 83
    goto/16 :goto_0

    .line 84
    .line 85
    :pswitch_5
    invoke-static {p2, v0, v1}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 86
    .line 87
    .line 88
    move-result p0

    .line 89
    if-eqz p0, :cond_3

    .line 90
    .line 91
    goto/16 :goto_0

    .line 92
    .line 93
    :pswitch_6
    invoke-static {p2, v0, v1}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 94
    .line 95
    .line 96
    move-result p0

    .line 97
    if-eqz p0, :cond_3

    .line 98
    .line 99
    goto/16 :goto_0

    .line 100
    .line 101
    :pswitch_7
    sget-object p0, Lyl3;->Y:Lyl3;

    .line 102
    .line 103
    invoke-static {p2, v0, v1}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 104
    .line 105
    .line 106
    move-result-object p1

    .line 107
    invoke-virtual {p0, p1}, Lyl3;->equals(Ljava/lang/Object;)Z

    .line 108
    .line 109
    .line 110
    move-result p0

    .line 111
    if-nez p0, :cond_3

    .line 112
    .line 113
    goto/16 :goto_0

    .line 114
    .line 115
    :pswitch_8
    invoke-static {p2, v0, v1}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 116
    .line 117
    .line 118
    move-result-object p0

    .line 119
    if-eqz p0, :cond_3

    .line 120
    .line 121
    goto/16 :goto_0

    .line 122
    .line 123
    :pswitch_9
    invoke-static {p2, v0, v1}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 124
    .line 125
    .line 126
    move-result-object p0

    .line 127
    instance-of p1, p0, Ljava/lang/String;

    .line 128
    .line 129
    if-eqz p1, :cond_0

    .line 130
    .line 131
    check-cast p0, Ljava/lang/String;

    .line 132
    .line 133
    invoke-virtual {p0}, Ljava/lang/String;->isEmpty()Z

    .line 134
    .line 135
    .line 136
    move-result p0

    .line 137
    if-nez p0, :cond_3

    .line 138
    .line 139
    goto/16 :goto_0

    .line 140
    .line 141
    :cond_0
    instance-of p1, p0, Lyl3;

    .line 142
    .line 143
    if-eqz p1, :cond_1

    .line 144
    .line 145
    sget-object p1, Lyl3;->Y:Lyl3;

    .line 146
    .line 147
    invoke-virtual {p1, p0}, Lyl3;->equals(Ljava/lang/Object;)Z

    .line 148
    .line 149
    .line 150
    move-result p0

    .line 151
    if-nez p0, :cond_3

    .line 152
    .line 153
    goto :goto_0

    .line 154
    :cond_1
    invoke-static {}, Lp42;->a()V

    .line 155
    .line 156
    .line 157
    return v5

    .line 158
    :pswitch_a
    sget-object p0, Lvq3;->c:Lc23;

    .line 159
    .line 160
    invoke-virtual {p0, p2, v0, v1}, Lc23;->o(Ljava/lang/Object;J)Z

    .line 161
    .line 162
    .line 163
    move-result p0

    .line 164
    return p0

    .line 165
    :pswitch_b
    invoke-static {p2, v0, v1}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 166
    .line 167
    .line 168
    move-result p0

    .line 169
    if-eqz p0, :cond_3

    .line 170
    .line 171
    goto :goto_0

    .line 172
    :pswitch_c
    invoke-static {p2, v0, v1}, Lvq3;->b(Ljava/lang/Object;J)J

    .line 173
    .line 174
    .line 175
    move-result-wide p0

    .line 176
    cmp-long p0, p0, v2

    .line 177
    .line 178
    if-eqz p0, :cond_3

    .line 179
    .line 180
    goto :goto_0

    .line 181
    :pswitch_d
    invoke-static {p2, v0, v1}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 182
    .line 183
    .line 184
    move-result p0

    .line 185
    if-eqz p0, :cond_3

    .line 186
    .line 187
    goto :goto_0

    .line 188
    :pswitch_e
    invoke-static {p2, v0, v1}, Lvq3;->b(Ljava/lang/Object;J)J

    .line 189
    .line 190
    .line 191
    move-result-wide p0

    .line 192
    cmp-long p0, p0, v2

    .line 193
    .line 194
    if-eqz p0, :cond_3

    .line 195
    .line 196
    goto :goto_0

    .line 197
    :pswitch_f
    invoke-static {p2, v0, v1}, Lvq3;->b(Ljava/lang/Object;J)J

    .line 198
    .line 199
    .line 200
    move-result-wide p0

    .line 201
    cmp-long p0, p0, v2

    .line 202
    .line 203
    if-eqz p0, :cond_3

    .line 204
    .line 205
    goto :goto_0

    .line 206
    :pswitch_10
    sget-object p0, Lvq3;->c:Lc23;

    .line 207
    .line 208
    invoke-virtual {p0, p2, v0, v1}, Lc23;->k(Ljava/lang/Object;J)F

    .line 209
    .line 210
    .line 211
    move-result p0

    .line 212
    invoke-static {p0}, Ljava/lang/Float;->floatToRawIntBits(F)I

    .line 213
    .line 214
    .line 215
    move-result p0

    .line 216
    if-eqz p0, :cond_3

    .line 217
    .line 218
    goto :goto_0

    .line 219
    :pswitch_11
    sget-object p0, Lvq3;->c:Lc23;

    .line 220
    .line 221
    invoke-virtual {p0, p2, v0, v1}, Lc23;->j(Ljava/lang/Object;J)D

    .line 222
    .line 223
    .line 224
    move-result-wide p0

    .line 225
    invoke-static {p0, p1}, Ljava/lang/Double;->doubleToRawLongBits(D)J

    .line 226
    .line 227
    .line 228
    move-result-wide p0

    .line 229
    cmp-long p0, p0, v2

    .line 230
    .line 231
    if-eqz p0, :cond_3

    .line 232
    .line 233
    goto :goto_0

    .line 234
    :cond_2
    ushr-int/lit8 v0, v0, 0x14

    .line 235
    .line 236
    shl-int p0, v6, v0

    .line 237
    .line 238
    invoke-static {p2, v2, v3}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 239
    .line 240
    .line 241
    move-result p1

    .line 242
    and-int/2addr p1, p0

    .line 243
    if-eqz p1, :cond_3

    .line 244
    .line 245
    :goto_0
    return v6

    .line 246
    :cond_3
    return v5

    .line 247
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_11
        :pswitch_10
        :pswitch_f
        :pswitch_e
        :pswitch_d
        :pswitch_c
        :pswitch_b
        :pswitch_a
        :pswitch_9
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final d(Ljava/lang/Object;II)Z
    .locals 2

    .line 1
    add-int/lit8 p3, p3, 0x2

    .line 2
    .line 3
    iget-object p0, p0, Lvo3;->a:[I

    .line 4
    .line 5
    aget p0, p0, p3

    .line 6
    .line 7
    const p3, 0xfffff

    .line 8
    .line 9
    .line 10
    and-int/2addr p0, p3

    .line 11
    int-to-long v0, p0

    .line 12
    invoke-static {p1, v0, v1}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 13
    .line 14
    .line 15
    move-result p0

    .line 16
    if-ne p0, p2, :cond_0

    .line 17
    .line 18
    const/4 p0, 0x1

    .line 19
    return p0

    .line 20
    :cond_0
    const/4 p0, 0x0

    .line 21
    return p0
.end method

.method public final e(Lvm3;)I
    .locals 12

    .line 1
    iget-object v0, p0, Lvo3;->a:[I

    .line 2
    .line 3
    array-length v1, v0

    .line 4
    const/4 v2, 0x0

    .line 5
    move v3, v2

    .line 6
    :goto_0
    if-ge v2, v1, :cond_3

    .line 7
    .line 8
    invoke-virtual {p0, v2}, Lvo3;->p(I)I

    .line 9
    .line 10
    .line 11
    move-result v4

    .line 12
    aget v5, v0, v2

    .line 13
    .line 14
    const v6, 0xfffff

    .line 15
    .line 16
    .line 17
    and-int/2addr v6, v4

    .line 18
    invoke-static {v4}, Lvo3;->o(I)I

    .line 19
    .line 20
    .line 21
    move-result v4

    .line 22
    int-to-long v6, v6

    .line 23
    const/16 v8, 0x4d5

    .line 24
    .line 25
    const/16 v9, 0x4cf

    .line 26
    .line 27
    const/16 v10, 0x25

    .line 28
    .line 29
    const/16 v11, 0x20

    .line 30
    .line 31
    packed-switch v4, :pswitch_data_0

    .line 32
    .line 33
    .line 34
    goto/16 :goto_5

    .line 35
    .line 36
    :pswitch_0
    invoke-virtual {p0, p1, v5, v2}, Lvo3;->d(Ljava/lang/Object;II)Z

    .line 37
    .line 38
    .line 39
    move-result v4

    .line 40
    if-eqz v4, :cond_2

    .line 41
    .line 42
    invoke-static {p1, v6, v7}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 43
    .line 44
    .line 45
    move-result-object v4

    .line 46
    mul-int/lit8 v3, v3, 0x35

    .line 47
    .line 48
    invoke-virtual {v4}, Ljava/lang/Object;->hashCode()I

    .line 49
    .line 50
    .line 51
    move-result v4

    .line 52
    :goto_1
    add-int/2addr v4, v3

    .line 53
    move v3, v4

    .line 54
    goto/16 :goto_5

    .line 55
    .line 56
    :pswitch_1
    invoke-virtual {p0, p1, v5, v2}, Lvo3;->d(Ljava/lang/Object;II)Z

    .line 57
    .line 58
    .line 59
    move-result v4

    .line 60
    if-eqz v4, :cond_2

    .line 61
    .line 62
    mul-int/lit8 v3, v3, 0x35

    .line 63
    .line 64
    invoke-static {p1, v6, v7}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 65
    .line 66
    .line 67
    move-result-object v4

    .line 68
    check-cast v4, Ljava/lang/Long;

    .line 69
    .line 70
    invoke-virtual {v4}, Ljava/lang/Long;->longValue()J

    .line 71
    .line 72
    .line 73
    move-result-wide v4

    .line 74
    sget-object v6, Lhn3;->a:Ljava/nio/charset/Charset;

    .line 75
    .line 76
    :goto_2
    ushr-long v6, v4, v11

    .line 77
    .line 78
    xor-long/2addr v4, v6

    .line 79
    long-to-int v4, v4

    .line 80
    add-int/2addr v3, v4

    .line 81
    goto/16 :goto_5

    .line 82
    .line 83
    :pswitch_2
    invoke-virtual {p0, p1, v5, v2}, Lvo3;->d(Ljava/lang/Object;II)Z

    .line 84
    .line 85
    .line 86
    move-result v4

    .line 87
    if-eqz v4, :cond_2

    .line 88
    .line 89
    mul-int/lit8 v3, v3, 0x35

    .line 90
    .line 91
    invoke-static {p1, v6, v7}, Lvo3;->m(Lvm3;J)I

    .line 92
    .line 93
    .line 94
    move-result v4

    .line 95
    goto :goto_1

    .line 96
    :pswitch_3
    invoke-virtual {p0, p1, v5, v2}, Lvo3;->d(Ljava/lang/Object;II)Z

    .line 97
    .line 98
    .line 99
    move-result v4

    .line 100
    if-eqz v4, :cond_2

    .line 101
    .line 102
    mul-int/lit8 v3, v3, 0x35

    .line 103
    .line 104
    invoke-static {p1, v6, v7}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 105
    .line 106
    .line 107
    move-result-object v4

    .line 108
    check-cast v4, Ljava/lang/Long;

    .line 109
    .line 110
    invoke-virtual {v4}, Ljava/lang/Long;->longValue()J

    .line 111
    .line 112
    .line 113
    move-result-wide v4

    .line 114
    sget-object v6, Lhn3;->a:Ljava/nio/charset/Charset;

    .line 115
    .line 116
    goto :goto_2

    .line 117
    :pswitch_4
    invoke-virtual {p0, p1, v5, v2}, Lvo3;->d(Ljava/lang/Object;II)Z

    .line 118
    .line 119
    .line 120
    move-result v4

    .line 121
    if-eqz v4, :cond_2

    .line 122
    .line 123
    mul-int/lit8 v3, v3, 0x35

    .line 124
    .line 125
    invoke-static {p1, v6, v7}, Lvo3;->m(Lvm3;J)I

    .line 126
    .line 127
    .line 128
    move-result v4

    .line 129
    goto :goto_1

    .line 130
    :pswitch_5
    invoke-virtual {p0, p1, v5, v2}, Lvo3;->d(Ljava/lang/Object;II)Z

    .line 131
    .line 132
    .line 133
    move-result v4

    .line 134
    if-eqz v4, :cond_2

    .line 135
    .line 136
    mul-int/lit8 v3, v3, 0x35

    .line 137
    .line 138
    invoke-static {p1, v6, v7}, Lvo3;->m(Lvm3;J)I

    .line 139
    .line 140
    .line 141
    move-result v4

    .line 142
    goto :goto_1

    .line 143
    :pswitch_6
    invoke-virtual {p0, p1, v5, v2}, Lvo3;->d(Ljava/lang/Object;II)Z

    .line 144
    .line 145
    .line 146
    move-result v4

    .line 147
    if-eqz v4, :cond_2

    .line 148
    .line 149
    mul-int/lit8 v3, v3, 0x35

    .line 150
    .line 151
    invoke-static {p1, v6, v7}, Lvo3;->m(Lvm3;J)I

    .line 152
    .line 153
    .line 154
    move-result v4

    .line 155
    goto :goto_1

    .line 156
    :pswitch_7
    invoke-virtual {p0, p1, v5, v2}, Lvo3;->d(Ljava/lang/Object;II)Z

    .line 157
    .line 158
    .line 159
    move-result v4

    .line 160
    if-eqz v4, :cond_2

    .line 161
    .line 162
    mul-int/lit8 v3, v3, 0x35

    .line 163
    .line 164
    invoke-static {p1, v6, v7}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 165
    .line 166
    .line 167
    move-result-object v4

    .line 168
    invoke-virtual {v4}, Ljava/lang/Object;->hashCode()I

    .line 169
    .line 170
    .line 171
    move-result v4

    .line 172
    goto :goto_1

    .line 173
    :pswitch_8
    invoke-virtual {p0, p1, v5, v2}, Lvo3;->d(Ljava/lang/Object;II)Z

    .line 174
    .line 175
    .line 176
    move-result v4

    .line 177
    if-eqz v4, :cond_2

    .line 178
    .line 179
    invoke-static {p1, v6, v7}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 180
    .line 181
    .line 182
    move-result-object v4

    .line 183
    mul-int/lit8 v3, v3, 0x35

    .line 184
    .line 185
    invoke-virtual {v4}, Ljava/lang/Object;->hashCode()I

    .line 186
    .line 187
    .line 188
    move-result v4

    .line 189
    goto/16 :goto_1

    .line 190
    .line 191
    :pswitch_9
    invoke-virtual {p0, p1, v5, v2}, Lvo3;->d(Ljava/lang/Object;II)Z

    .line 192
    .line 193
    .line 194
    move-result v4

    .line 195
    if-eqz v4, :cond_2

    .line 196
    .line 197
    mul-int/lit8 v3, v3, 0x35

    .line 198
    .line 199
    invoke-static {p1, v6, v7}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 200
    .line 201
    .line 202
    move-result-object v4

    .line 203
    check-cast v4, Ljava/lang/String;

    .line 204
    .line 205
    invoke-virtual {v4}, Ljava/lang/String;->hashCode()I

    .line 206
    .line 207
    .line 208
    move-result v4

    .line 209
    goto/16 :goto_1

    .line 210
    .line 211
    :pswitch_a
    invoke-virtual {p0, p1, v5, v2}, Lvo3;->d(Ljava/lang/Object;II)Z

    .line 212
    .line 213
    .line 214
    move-result v4

    .line 215
    if-eqz v4, :cond_2

    .line 216
    .line 217
    mul-int/lit8 v3, v3, 0x35

    .line 218
    .line 219
    invoke-static {p1, v6, v7}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 220
    .line 221
    .line 222
    move-result-object v4

    .line 223
    check-cast v4, Ljava/lang/Boolean;

    .line 224
    .line 225
    invoke-virtual {v4}, Ljava/lang/Boolean;->booleanValue()Z

    .line 226
    .line 227
    .line 228
    move-result v4

    .line 229
    sget-object v5, Lhn3;->a:Ljava/nio/charset/Charset;

    .line 230
    .line 231
    if-eqz v4, :cond_1

    .line 232
    .line 233
    goto/16 :goto_4

    .line 234
    .line 235
    :pswitch_b
    invoke-virtual {p0, p1, v5, v2}, Lvo3;->d(Ljava/lang/Object;II)Z

    .line 236
    .line 237
    .line 238
    move-result v4

    .line 239
    if-eqz v4, :cond_2

    .line 240
    .line 241
    mul-int/lit8 v3, v3, 0x35

    .line 242
    .line 243
    invoke-static {p1, v6, v7}, Lvo3;->m(Lvm3;J)I

    .line 244
    .line 245
    .line 246
    move-result v4

    .line 247
    goto/16 :goto_1

    .line 248
    .line 249
    :pswitch_c
    invoke-virtual {p0, p1, v5, v2}, Lvo3;->d(Ljava/lang/Object;II)Z

    .line 250
    .line 251
    .line 252
    move-result v4

    .line 253
    if-eqz v4, :cond_2

    .line 254
    .line 255
    mul-int/lit8 v3, v3, 0x35

    .line 256
    .line 257
    invoke-static {p1, v6, v7}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 258
    .line 259
    .line 260
    move-result-object v4

    .line 261
    check-cast v4, Ljava/lang/Long;

    .line 262
    .line 263
    invoke-virtual {v4}, Ljava/lang/Long;->longValue()J

    .line 264
    .line 265
    .line 266
    move-result-wide v4

    .line 267
    sget-object v6, Lhn3;->a:Ljava/nio/charset/Charset;

    .line 268
    .line 269
    goto/16 :goto_2

    .line 270
    .line 271
    :pswitch_d
    invoke-virtual {p0, p1, v5, v2}, Lvo3;->d(Ljava/lang/Object;II)Z

    .line 272
    .line 273
    .line 274
    move-result v4

    .line 275
    if-eqz v4, :cond_2

    .line 276
    .line 277
    mul-int/lit8 v3, v3, 0x35

    .line 278
    .line 279
    invoke-static {p1, v6, v7}, Lvo3;->m(Lvm3;J)I

    .line 280
    .line 281
    .line 282
    move-result v4

    .line 283
    goto/16 :goto_1

    .line 284
    .line 285
    :pswitch_e
    invoke-virtual {p0, p1, v5, v2}, Lvo3;->d(Ljava/lang/Object;II)Z

    .line 286
    .line 287
    .line 288
    move-result v4

    .line 289
    if-eqz v4, :cond_2

    .line 290
    .line 291
    mul-int/lit8 v3, v3, 0x35

    .line 292
    .line 293
    invoke-static {p1, v6, v7}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 294
    .line 295
    .line 296
    move-result-object v4

    .line 297
    check-cast v4, Ljava/lang/Long;

    .line 298
    .line 299
    invoke-virtual {v4}, Ljava/lang/Long;->longValue()J

    .line 300
    .line 301
    .line 302
    move-result-wide v4

    .line 303
    sget-object v6, Lhn3;->a:Ljava/nio/charset/Charset;

    .line 304
    .line 305
    goto/16 :goto_2

    .line 306
    .line 307
    :pswitch_f
    invoke-virtual {p0, p1, v5, v2}, Lvo3;->d(Ljava/lang/Object;II)Z

    .line 308
    .line 309
    .line 310
    move-result v4

    .line 311
    if-eqz v4, :cond_2

    .line 312
    .line 313
    mul-int/lit8 v3, v3, 0x35

    .line 314
    .line 315
    invoke-static {p1, v6, v7}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 316
    .line 317
    .line 318
    move-result-object v4

    .line 319
    check-cast v4, Ljava/lang/Long;

    .line 320
    .line 321
    invoke-virtual {v4}, Ljava/lang/Long;->longValue()J

    .line 322
    .line 323
    .line 324
    move-result-wide v4

    .line 325
    sget-object v6, Lhn3;->a:Ljava/nio/charset/Charset;

    .line 326
    .line 327
    goto/16 :goto_2

    .line 328
    .line 329
    :pswitch_10
    invoke-virtual {p0, p1, v5, v2}, Lvo3;->d(Ljava/lang/Object;II)Z

    .line 330
    .line 331
    .line 332
    move-result v4

    .line 333
    if-eqz v4, :cond_2

    .line 334
    .line 335
    mul-int/lit8 v3, v3, 0x35

    .line 336
    .line 337
    invoke-static {p1, v6, v7}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 338
    .line 339
    .line 340
    move-result-object v4

    .line 341
    check-cast v4, Ljava/lang/Float;

    .line 342
    .line 343
    invoke-virtual {v4}, Ljava/lang/Float;->floatValue()F

    .line 344
    .line 345
    .line 346
    move-result v4

    .line 347
    invoke-static {v4}, Ljava/lang/Float;->floatToIntBits(F)I

    .line 348
    .line 349
    .line 350
    move-result v4

    .line 351
    goto/16 :goto_1

    .line 352
    .line 353
    :pswitch_11
    invoke-virtual {p0, p1, v5, v2}, Lvo3;->d(Ljava/lang/Object;II)Z

    .line 354
    .line 355
    .line 356
    move-result v4

    .line 357
    if-eqz v4, :cond_2

    .line 358
    .line 359
    mul-int/lit8 v3, v3, 0x35

    .line 360
    .line 361
    invoke-static {p1, v6, v7}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 362
    .line 363
    .line 364
    move-result-object v4

    .line 365
    check-cast v4, Ljava/lang/Double;

    .line 366
    .line 367
    invoke-virtual {v4}, Ljava/lang/Double;->doubleValue()D

    .line 368
    .line 369
    .line 370
    move-result-wide v4

    .line 371
    invoke-static {v4, v5}, Ljava/lang/Double;->doubleToLongBits(D)J

    .line 372
    .line 373
    .line 374
    move-result-wide v4

    .line 375
    sget-object v6, Lhn3;->a:Ljava/nio/charset/Charset;

    .line 376
    .line 377
    goto/16 :goto_2

    .line 378
    .line 379
    :pswitch_12
    mul-int/lit8 v3, v3, 0x35

    .line 380
    .line 381
    invoke-static {p1, v6, v7}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 382
    .line 383
    .line 384
    move-result-object v4

    .line 385
    invoke-virtual {v4}, Ljava/lang/Object;->hashCode()I

    .line 386
    .line 387
    .line 388
    move-result v4

    .line 389
    goto/16 :goto_1

    .line 390
    .line 391
    :pswitch_13
    mul-int/lit8 v3, v3, 0x35

    .line 392
    .line 393
    invoke-static {p1, v6, v7}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 394
    .line 395
    .line 396
    move-result-object v4

    .line 397
    invoke-virtual {v4}, Ljava/lang/Object;->hashCode()I

    .line 398
    .line 399
    .line 400
    move-result v4

    .line 401
    goto/16 :goto_1

    .line 402
    .line 403
    :pswitch_14
    invoke-static {p1, v6, v7}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 404
    .line 405
    .line 406
    move-result-object v4

    .line 407
    if-eqz v4, :cond_0

    .line 408
    .line 409
    invoke-virtual {v4}, Ljava/lang/Object;->hashCode()I

    .line 410
    .line 411
    .line 412
    move-result v10

    .line 413
    goto :goto_3

    .line 414
    :pswitch_15
    mul-int/lit8 v3, v3, 0x35

    .line 415
    .line 416
    invoke-static {p1, v6, v7}, Lvq3;->b(Ljava/lang/Object;J)J

    .line 417
    .line 418
    .line 419
    move-result-wide v4

    .line 420
    sget-object v6, Lhn3;->a:Ljava/nio/charset/Charset;

    .line 421
    .line 422
    goto/16 :goto_2

    .line 423
    .line 424
    :pswitch_16
    mul-int/lit8 v3, v3, 0x35

    .line 425
    .line 426
    invoke-static {p1, v6, v7}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 427
    .line 428
    .line 429
    move-result v4

    .line 430
    goto/16 :goto_1

    .line 431
    .line 432
    :pswitch_17
    mul-int/lit8 v3, v3, 0x35

    .line 433
    .line 434
    invoke-static {p1, v6, v7}, Lvq3;->b(Ljava/lang/Object;J)J

    .line 435
    .line 436
    .line 437
    move-result-wide v4

    .line 438
    sget-object v6, Lhn3;->a:Ljava/nio/charset/Charset;

    .line 439
    .line 440
    goto/16 :goto_2

    .line 441
    .line 442
    :pswitch_18
    mul-int/lit8 v3, v3, 0x35

    .line 443
    .line 444
    invoke-static {p1, v6, v7}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 445
    .line 446
    .line 447
    move-result v4

    .line 448
    goto/16 :goto_1

    .line 449
    .line 450
    :pswitch_19
    mul-int/lit8 v3, v3, 0x35

    .line 451
    .line 452
    invoke-static {p1, v6, v7}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 453
    .line 454
    .line 455
    move-result v4

    .line 456
    goto/16 :goto_1

    .line 457
    .line 458
    :pswitch_1a
    mul-int/lit8 v3, v3, 0x35

    .line 459
    .line 460
    invoke-static {p1, v6, v7}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 461
    .line 462
    .line 463
    move-result v4

    .line 464
    goto/16 :goto_1

    .line 465
    .line 466
    :pswitch_1b
    mul-int/lit8 v3, v3, 0x35

    .line 467
    .line 468
    invoke-static {p1, v6, v7}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 469
    .line 470
    .line 471
    move-result-object v4

    .line 472
    invoke-virtual {v4}, Ljava/lang/Object;->hashCode()I

    .line 473
    .line 474
    .line 475
    move-result v4

    .line 476
    goto/16 :goto_1

    .line 477
    .line 478
    :pswitch_1c
    invoke-static {p1, v6, v7}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 479
    .line 480
    .line 481
    move-result-object v4

    .line 482
    if-eqz v4, :cond_0

    .line 483
    .line 484
    invoke-virtual {v4}, Ljava/lang/Object;->hashCode()I

    .line 485
    .line 486
    .line 487
    move-result v10

    .line 488
    :cond_0
    :goto_3
    mul-int/lit8 v3, v3, 0x35

    .line 489
    .line 490
    add-int/2addr v3, v10

    .line 491
    goto :goto_5

    .line 492
    :pswitch_1d
    mul-int/lit8 v3, v3, 0x35

    .line 493
    .line 494
    invoke-static {p1, v6, v7}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 495
    .line 496
    .line 497
    move-result-object v4

    .line 498
    check-cast v4, Ljava/lang/String;

    .line 499
    .line 500
    invoke-virtual {v4}, Ljava/lang/String;->hashCode()I

    .line 501
    .line 502
    .line 503
    move-result v4

    .line 504
    goto/16 :goto_1

    .line 505
    .line 506
    :pswitch_1e
    mul-int/lit8 v3, v3, 0x35

    .line 507
    .line 508
    sget-object v4, Lvq3;->c:Lc23;

    .line 509
    .line 510
    invoke-virtual {v4, p1, v6, v7}, Lc23;->o(Ljava/lang/Object;J)Z

    .line 511
    .line 512
    .line 513
    move-result v4

    .line 514
    sget-object v5, Lhn3;->a:Ljava/nio/charset/Charset;

    .line 515
    .line 516
    if-eqz v4, :cond_1

    .line 517
    .line 518
    :goto_4
    move v8, v9

    .line 519
    :cond_1
    add-int/2addr v8, v3

    .line 520
    move v3, v8

    .line 521
    goto :goto_5

    .line 522
    :pswitch_1f
    mul-int/lit8 v3, v3, 0x35

    .line 523
    .line 524
    invoke-static {p1, v6, v7}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 525
    .line 526
    .line 527
    move-result v4

    .line 528
    goto/16 :goto_1

    .line 529
    .line 530
    :pswitch_20
    mul-int/lit8 v3, v3, 0x35

    .line 531
    .line 532
    invoke-static {p1, v6, v7}, Lvq3;->b(Ljava/lang/Object;J)J

    .line 533
    .line 534
    .line 535
    move-result-wide v4

    .line 536
    sget-object v6, Lhn3;->a:Ljava/nio/charset/Charset;

    .line 537
    .line 538
    goto/16 :goto_2

    .line 539
    .line 540
    :pswitch_21
    mul-int/lit8 v3, v3, 0x35

    .line 541
    .line 542
    invoke-static {p1, v6, v7}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 543
    .line 544
    .line 545
    move-result v4

    .line 546
    goto/16 :goto_1

    .line 547
    .line 548
    :pswitch_22
    mul-int/lit8 v3, v3, 0x35

    .line 549
    .line 550
    invoke-static {p1, v6, v7}, Lvq3;->b(Ljava/lang/Object;J)J

    .line 551
    .line 552
    .line 553
    move-result-wide v4

    .line 554
    sget-object v6, Lhn3;->a:Ljava/nio/charset/Charset;

    .line 555
    .line 556
    goto/16 :goto_2

    .line 557
    .line 558
    :pswitch_23
    mul-int/lit8 v3, v3, 0x35

    .line 559
    .line 560
    invoke-static {p1, v6, v7}, Lvq3;->b(Ljava/lang/Object;J)J

    .line 561
    .line 562
    .line 563
    move-result-wide v4

    .line 564
    sget-object v6, Lhn3;->a:Ljava/nio/charset/Charset;

    .line 565
    .line 566
    goto/16 :goto_2

    .line 567
    .line 568
    :pswitch_24
    mul-int/lit8 v3, v3, 0x35

    .line 569
    .line 570
    sget-object v4, Lvq3;->c:Lc23;

    .line 571
    .line 572
    invoke-virtual {v4, p1, v6, v7}, Lc23;->k(Ljava/lang/Object;J)F

    .line 573
    .line 574
    .line 575
    move-result v4

    .line 576
    invoke-static {v4}, Ljava/lang/Float;->floatToIntBits(F)I

    .line 577
    .line 578
    .line 579
    move-result v4

    .line 580
    goto/16 :goto_1

    .line 581
    .line 582
    :pswitch_25
    mul-int/lit8 v3, v3, 0x35

    .line 583
    .line 584
    sget-object v4, Lvq3;->c:Lc23;

    .line 585
    .line 586
    invoke-virtual {v4, p1, v6, v7}, Lc23;->j(Ljava/lang/Object;J)D

    .line 587
    .line 588
    .line 589
    move-result-wide v4

    .line 590
    invoke-static {v4, v5}, Ljava/lang/Double;->doubleToLongBits(D)J

    .line 591
    .line 592
    .line 593
    move-result-wide v4

    .line 594
    sget-object v6, Lhn3;->a:Ljava/nio/charset/Charset;

    .line 595
    .line 596
    goto/16 :goto_2

    .line 597
    .line 598
    :cond_2
    :goto_5
    add-int/lit8 v2, v2, 0x3

    .line 599
    .line 600
    goto/16 :goto_0

    .line 601
    .line 602
    :cond_3
    mul-int/lit8 v3, v3, 0x35

    .line 603
    .line 604
    iget-object p0, p0, Lvo3;->j:Liq3;

    .line 605
    .line 606
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 607
    .line 608
    .line 609
    iget-object p0, p1, Lvm3;->zzc:Lgq3;

    .line 610
    .line 611
    invoke-virtual {p0}, Lgq3;->hashCode()I

    .line 612
    .line 613
    .line 614
    move-result p0

    .line 615
    add-int/2addr p0, v3

    .line 616
    return p0

    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_25
        :pswitch_24
        :pswitch_23
        :pswitch_22
        :pswitch_21
        :pswitch_20
        :pswitch_1f
        :pswitch_1e
        :pswitch_1d
        :pswitch_1c
        :pswitch_1b
        :pswitch_1a
        :pswitch_19
        :pswitch_18
        :pswitch_17
        :pswitch_16
        :pswitch_15
        :pswitch_14
        :pswitch_13
        :pswitch_13
        :pswitch_13
        :pswitch_13
        :pswitch_13
        :pswitch_13
        :pswitch_13
        :pswitch_13
        :pswitch_13
        :pswitch_13
        :pswitch_13
        :pswitch_13
        :pswitch_13
        :pswitch_13
        :pswitch_13
        :pswitch_13
        :pswitch_13
        :pswitch_13
        :pswitch_13
        :pswitch_13
        :pswitch_13
        :pswitch_13
        :pswitch_13
        :pswitch_13
        :pswitch_13
        :pswitch_13
        :pswitch_13
        :pswitch_13
        :pswitch_13
        :pswitch_13
        :pswitch_13
        :pswitch_13
        :pswitch_12
        :pswitch_11
        :pswitch_10
        :pswitch_f
        :pswitch_e
        :pswitch_d
        :pswitch_c
        :pswitch_b
        :pswitch_a
        :pswitch_9
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final f(Ljava/lang/Object;[BIIILoz;)I
    .locals 34

    move-object/from16 v0, p0

    move-object/from16 v2, p1

    move-object/from16 v3, p2

    move/from16 v5, p4

    move-object/from16 v7, p6

    .line 1
    invoke-static {v2}, Lvo3;->c(Ljava/lang/Object;)Z

    move-result v1

    if-eqz v1, :cond_65

    move/from16 v1, p3

    const/4 v4, -0x1

    const/4 v6, 0x0

    const v8, 0xfffff

    const/4 v9, 0x0

    const/4 v14, 0x0

    .line 2
    :goto_0
    iget-object v15, v0, Lvo3;->a:[I

    const v16, 0xfffff

    sget-object v12, Lvo3;->k:Lsun/misc/Unsafe;

    if-ge v1, v5, :cond_5e

    add-int/lit8 v14, v1, 0x1

    .line 3
    aget-byte v1, v3, v1

    if-gez v1, :cond_0

    .line 4
    invoke-static {v1, v3, v14, v7}, Lg04;->g(I[BILoz;)I

    move-result v14

    iget v1, v7, Loz;->a:I

    :cond_0
    move/from16 v32, v14

    move v14, v1

    move v1, v6

    move/from16 v6, v32

    ushr-int/lit8 v13, v14, 0x3

    iget v11, v0, Lvo3;->d:I

    move/from16 p3, v1

    const/16 v19, 0x3

    iget v1, v0, Lvo3;->c:I

    if-le v13, v4, :cond_2

    div-int/lit8 v4, p3, 0x3

    if-lt v13, v1, :cond_1

    if-gt v13, v11, :cond_1

    .line 5
    invoke-virtual {v0, v13, v4}, Lvo3;->n(II)I

    move-result v1

    goto :goto_1

    :cond_1
    const/4 v1, -0x1

    :goto_1
    move v11, v1

    :goto_2
    const/4 v1, -0x1

    goto :goto_3

    :cond_2
    if-lt v13, v1, :cond_3

    if-gt v13, v11, :cond_3

    const/4 v1, 0x0

    .line 6
    invoke-virtual {v0, v13, v1}, Lvo3;->n(II)I

    move-result v4

    move v11, v4

    goto :goto_2

    :cond_3
    const/4 v1, -0x1

    const/4 v11, -0x1

    :goto_3
    if-ne v11, v1, :cond_4

    move/from16 v10, p5

    move v1, v6

    move/from16 v27, v8

    move/from16 v28, v9

    move v8, v14

    move-object/from16 v20, v15

    const/4 v11, 0x0

    move-object v14, v2

    move-object v9, v7

    move-object v15, v12

    goto/16 :goto_30

    :cond_4
    and-int/lit8 v4, v14, 0x7

    add-int/lit8 v17, v11, 0x1

    .line 7
    aget v1, v15, v17

    invoke-static {v1}, Lvo3;->o(I)I

    move-result v3

    and-int v5, v1, v16

    move/from16 v17, v6

    int-to-long v5, v5

    move-wide/from16 v20, v5

    const-wide/16 v22, 0x1

    sget-object v6, Lvo3;->k:Lsun/misc/Unsafe;

    const/high16 v24, 0x20000000

    const-wide/16 v25, 0x0

    const-string v5, ""

    move-object/from16 v28, v6

    const/16 v29, 0x1

    const/16 v6, 0x11

    if-gt v3, v6, :cond_23

    add-int/lit8 v6, v11, 0x2

    .line 8
    aget v6, v15, v6

    ushr-int/lit8 v27, v6, 0x14

    shl-int v27, v29, v27

    and-int v6, v6, v16

    if-eq v6, v8, :cond_7

    move/from16 v7, v16

    if-eq v8, v7, :cond_5

    int-to-long v7, v8

    .line 9
    invoke-virtual {v12, v2, v7, v8, v9}, Lsun/misc/Unsafe;->putInt(Ljava/lang/Object;JI)V

    const v7, 0xfffff

    :cond_5
    if-ne v6, v7, :cond_6

    const/4 v9, 0x0

    goto :goto_4

    :cond_6
    int-to-long v7, v6

    .line 10
    invoke-virtual {v12, v2, v7, v8}, Lsun/misc/Unsafe;->getInt(Ljava/lang/Object;J)I

    move-result v7

    move v9, v7

    :goto_4
    move/from16 v30, v6

    :goto_5
    move/from16 v31, v9

    goto :goto_6

    :cond_7
    move/from16 v30, v8

    goto :goto_5

    :goto_6
    packed-switch v3, :pswitch_data_0

    move/from16 v3, v19

    if-ne v4, v3, :cond_8

    .line 11
    invoke-virtual {v0, v11, v2}, Lvo3;->s(ILjava/lang/Object;)Ljava/lang/Object;

    move-result-object v4

    shl-int/lit8 v1, v13, 0x3

    or-int/lit8 v8, v1, 0x4

    .line 12
    invoke-virtual {v0, v11}, Lvo3;->r(I)Lvo3;

    move-result-object v3

    move-object/from16 v5, p2

    move/from16 v7, p4

    move-object/from16 v9, p6

    move/from16 v6, v17

    move-object/from16 v12, v28

    .line 13
    invoke-virtual/range {v3 .. v9}, Lvo3;->f(Ljava/lang/Object;[BIIILoz;)I

    move-result v1

    move-object v7, v5

    iput-object v4, v9, Loz;->c:Ljava/lang/Object;

    .line 14
    invoke-virtual {v0, v11}, Lvo3;->p(I)I

    move-result v3

    const v16, 0xfffff

    and-int v3, v3, v16

    int-to-long v5, v3

    invoke-virtual {v12, v2, v5, v6, v4}, Lsun/misc/Unsafe;->putObject(Ljava/lang/Object;JLjava/lang/Object;)V

    .line 15
    invoke-virtual {v0, v11, v2}, Lvo3;->x(ILjava/lang/Object;)V

    or-int v3, v31, v27

    move-object v4, v9

    move v9, v3

    move-object v3, v7

    move-object v7, v4

    :goto_7
    move/from16 v5, p4

    :goto_8
    move v6, v11

    move v4, v13

    :goto_9
    move/from16 v8, v30

    goto/16 :goto_0

    :cond_8
    move-object/from16 v8, p2

    move-object/from16 v9, p6

    move/from16 p3, v14

    move-object/from16 v20, v15

    move-object v14, v2

    move-object v15, v12

    move/from16 v12, v17

    goto/16 :goto_16

    :pswitch_0
    move-object/from16 v7, p2

    move-object/from16 v9, p6

    move/from16 v6, v17

    if-nez v4, :cond_9

    .line 16
    invoke-static {v7, v6, v9}, Lg04;->h([BILoz;)I

    move-result v8

    iget-wide v3, v9, Loz;->b:J

    and-long v5, v3, v22

    ushr-long v3, v3, v29

    neg-long v5, v5

    xor-long/2addr v5, v3

    move-object v1, v12

    move-wide/from16 v3, v20

    .line 17
    invoke-virtual/range {v1 .. v6}, Lsun/misc/Unsafe;->putLong(Ljava/lang/Object;JJ)V

    move-object v1, v2

    or-int v2, v31, v27

    move/from16 v5, p4

    move-object v3, v7

    move-object v7, v9

    move v6, v11

    move v4, v13

    move v9, v2

    move-object v2, v1

    move v1, v8

    goto :goto_9

    :cond_9
    move-object v1, v2

    move-object v8, v7

    move/from16 p3, v14

    move-object/from16 v20, v15

    move-object v14, v1

    move-object v15, v12

    move v12, v6

    goto/16 :goto_16

    :pswitch_1
    move-object/from16 v7, p2

    move-object/from16 v9, p6

    move-object v1, v2

    move-object v2, v12

    move/from16 p3, v14

    move/from16 v6, v17

    move-wide/from16 v32, v20

    move-object/from16 v20, v15

    move-wide/from16 v14, v32

    if-nez v4, :cond_a

    .line 18
    invoke-static {v7, v6, v9}, Lg04;->f([BILoz;)I

    move-result v3

    iget v4, v9, Loz;->a:I

    and-int/lit8 v5, v4, 0x1

    ushr-int/lit8 v4, v4, 0x1

    neg-int v5, v5

    xor-int/2addr v4, v5

    .line 19
    invoke-virtual {v2, v1, v14, v15, v4}, Lsun/misc/Unsafe;->putInt(Ljava/lang/Object;JI)V

    :goto_a
    or-int v2, v31, v27

    move v4, v2

    move-object v2, v1

    move v1, v3

    move-object v3, v7

    move-object v7, v9

    move v9, v4

    move/from16 v14, p3

    goto :goto_7

    :pswitch_2
    move-object/from16 v7, p2

    move-object/from16 v9, p6

    move-object v1, v2

    move-object v2, v12

    move/from16 p3, v14

    move/from16 v6, v17

    move-wide/from16 v32, v20

    move-object/from16 v20, v15

    move-wide/from16 v14, v32

    if-nez v4, :cond_a

    .line 20
    invoke-static {v7, v6, v9}, Lg04;->f([BILoz;)I

    move-result v3

    iget v4, v9, Loz;->a:I

    .line 21
    invoke-virtual {v0, v11}, Lvo3;->q(I)V

    .line 22
    invoke-virtual {v2, v1, v14, v15, v4}, Lsun/misc/Unsafe;->putInt(Ljava/lang/Object;JI)V

    goto :goto_a

    :pswitch_3
    move-object/from16 v7, p2

    move-object/from16 v9, p6

    move-object v1, v2

    move-object v2, v12

    move/from16 p3, v14

    move/from16 v6, v17

    const/4 v3, 0x2

    move-wide/from16 v32, v20

    move-object/from16 v20, v15

    move-wide/from16 v14, v32

    if-ne v4, v3, :cond_a

    .line 23
    invoke-static {v7, v6, v9}, Lg04;->b([BILoz;)I

    move-result v3

    iget-object v4, v9, Loz;->c:Ljava/lang/Object;

    .line 24
    invoke-virtual {v2, v1, v14, v15, v4}, Lsun/misc/Unsafe;->putObject(Ljava/lang/Object;JLjava/lang/Object;)V

    goto :goto_a

    :cond_a
    move-object v14, v1

    move-object v15, v2

    move v12, v6

    move-object v8, v7

    goto/16 :goto_16

    :pswitch_4
    move-object/from16 v7, p2

    move-object/from16 v9, p6

    move-object v1, v2

    move-object v2, v12

    move/from16 p3, v14

    move-object/from16 v20, v15

    move/from16 v6, v17

    move-object/from16 v12, v28

    const/4 v3, 0x2

    if-ne v4, v3, :cond_b

    move-object v3, v1

    .line 25
    invoke-virtual {v0, v11, v3}, Lvo3;->s(ILjava/lang/Object;)Ljava/lang/Object;

    move-result-object v1

    .line 26
    invoke-virtual {v0, v11}, Lvo3;->r(I)Lvo3;

    move-result-object v2

    move-object v4, v7

    move-object v7, v3

    move-object v3, v4

    move/from16 v5, p4

    move v4, v6

    move-object v6, v9

    .line 27
    invoke-static/range {v1 .. v6}, Lg04;->i(Ljava/lang/Object;Lvo3;[BIILoz;)I

    move-result v2

    move-object v8, v3

    .line 28
    invoke-virtual {v0, v11}, Lvo3;->p(I)I

    move-result v3

    const v16, 0xfffff

    and-int v3, v3, v16

    int-to-long v3, v3

    invoke-virtual {v12, v7, v3, v4, v1}, Lsun/misc/Unsafe;->putObject(Ljava/lang/Object;JLjava/lang/Object;)V

    .line 29
    invoke-virtual {v0, v11, v7}, Lvo3;->x(ILjava/lang/Object;)V

    or-int v1, v31, v27

    move-object v3, v9

    move v9, v1

    move v1, v2

    move-object v2, v7

    move-object v7, v3

    move/from16 v14, p3

    :goto_b
    move-object v3, v8

    goto/16 :goto_8

    :cond_b
    move v12, v6

    move-object v8, v7

    move-object v14, v1

    move-object v15, v2

    goto/16 :goto_16

    :pswitch_5
    move-object/from16 v8, p2

    move-object/from16 v9, p6

    move-object v7, v2

    move-object v2, v12

    move/from16 p3, v14

    move/from16 v12, v17

    const/4 v3, 0x2

    move-wide/from16 v32, v20

    move-object/from16 v20, v15

    move-wide/from16 v14, v32

    if-ne v4, v3, :cond_20

    and-int v1, v1, v24

    if-eqz v1, :cond_1c

    .line 30
    invoke-static {v8, v12, v9}, Lg04;->f([BILoz;)I

    move-result v1

    iget v3, v9, Loz;->a:I

    if-ltz v3, :cond_1b

    if-nez v3, :cond_c

    .line 31
    iput-object v5, v9, Loz;->c:Ljava/lang/Object;

    goto/16 :goto_10

    .line 32
    :cond_c
    sget-object v4, Lar3;->a:Lgw1;

    .line 33
    array-length v4, v8

    sub-int v5, v4, v1

    or-int v6, v1, v3

    sub-int/2addr v5, v3

    or-int/2addr v6, v5

    if-ltz v6, :cond_1a

    add-int v4, v1, v3

    .line 34
    new-array v3, v3, [C

    const/4 v5, 0x0

    :goto_c
    if-ge v1, v4, :cond_d

    .line 35
    aget-byte v6, v8, v1

    if-ltz v6, :cond_d

    add-int/lit8 v1, v1, 0x1

    add-int/lit8 v12, v5, 0x1

    int-to-char v6, v6

    .line 36
    aput-char v6, v3, v5

    move v5, v12

    goto :goto_c

    :cond_d
    :goto_d
    if-ge v1, v4, :cond_19

    add-int/lit8 v6, v1, 0x1

    .line 37
    aget-byte v12, v8, v1

    if-ltz v12, :cond_e

    add-int/lit8 v1, v5, 0x1

    int-to-char v12, v12

    .line 38
    aput-char v12, v3, v5

    move v5, v1

    move v1, v6

    :goto_e
    if-ge v1, v4, :cond_d

    .line 39
    aget-byte v6, v8, v1

    if-ltz v6, :cond_d

    add-int/lit8 v1, v1, 0x1

    add-int/lit8 v12, v5, 0x1

    int-to-char v6, v6

    .line 40
    aput-char v6, v3, v5

    move v5, v12

    goto :goto_e

    :cond_e
    move/from16 v19, v1

    const/16 v1, -0x20

    if-ge v12, v1, :cond_11

    if-ge v6, v4, :cond_10

    add-int/lit8 v1, v19, 0x2

    .line 41
    aget-byte v6, v8, v6

    add-int/lit8 v19, v5, 0x1

    move/from16 v20, v1

    const/16 v1, -0x3e

    if-lt v12, v1, :cond_f

    .line 42
    invoke-static {v6}, Lk04;->j(B)Z

    move-result v1

    if-nez v1, :cond_f

    and-int/lit8 v12, v12, 0x1f

    shl-int/lit8 v12, v12, 0x6

    and-int/lit8 v6, v6, 0x3f

    or-int/2addr v12, v6

    int-to-char v1, v12

    .line 43
    aput-char v1, v3, v5

    move/from16 v5, v19

    move/from16 v1, v20

    goto :goto_d

    .line 44
    :cond_f
    invoke-static {}, Ljn3;->a()Ljn3;

    move-result-object v0

    throw v0

    .line 45
    :cond_10
    invoke-static {}, Ljn3;->a()Ljn3;

    move-result-object v0

    throw v0

    :cond_11
    const/16 v1, -0x10

    if-ge v12, v1, :cond_16

    add-int/lit8 v1, v4, -0x1

    if-ge v6, v1, :cond_15

    add-int/lit8 v1, v19, 0x2

    .line 46
    aget-byte v6, v8, v6

    add-int/lit8 v19, v19, 0x3

    aget-byte v1, v8, v1

    add-int/lit8 v21, v5, 0x1

    .line 47
    invoke-static {v6}, Lk04;->j(B)Z

    move-result v22

    if-nez v22, :cond_14

    move/from16 v22, v1

    const/16 v1, -0x60

    move/from16 v23, v4

    const/16 v4, -0x20

    if-ne v12, v4, :cond_12

    if-lt v6, v1, :cond_14

    move v12, v4

    :cond_12
    const/16 v4, -0x13

    if-ne v12, v4, :cond_13

    if-ge v6, v1, :cond_14

    move v12, v4

    :cond_13
    invoke-static/range {v22 .. v22}, Lk04;->j(B)Z

    move-result v1

    if-nez v1, :cond_14

    and-int/lit8 v12, v12, 0xf

    and-int/lit8 v6, v6, 0x3f

    and-int/lit8 v1, v22, 0x3f

    shl-int/lit8 v12, v12, 0xc

    shl-int/lit8 v6, v6, 0x6

    or-int/2addr v12, v6

    or-int/2addr v12, v1

    int-to-char v1, v12

    .line 48
    aput-char v1, v3, v5

    move/from16 v1, v19

    move/from16 v5, v21

    :goto_f
    move/from16 v4, v23

    goto/16 :goto_d

    .line 49
    :cond_14
    invoke-static {}, Ljn3;->a()Ljn3;

    move-result-object v0

    throw v0

    .line 50
    :cond_15
    invoke-static {}, Ljn3;->a()Ljn3;

    move-result-object v0

    throw v0

    :cond_16
    move/from16 v23, v4

    add-int/lit8 v4, v23, -0x2

    if-ge v6, v4, :cond_18

    add-int/lit8 v1, v19, 0x2

    .line 51
    aget-byte v4, v8, v6

    add-int/lit8 v6, v19, 0x3

    aget-byte v1, v8, v1

    add-int/lit8 v19, v19, 0x4

    aget-byte v6, v8, v6

    .line 52
    invoke-static {v4}, Lk04;->j(B)Z

    move-result v20

    if-nez v20, :cond_17

    shl-int/lit8 v20, v12, 0x1c

    add-int/lit8 v21, v4, 0x70

    add-int v21, v21, v20

    shr-int/lit8 v21, v21, 0x1e

    if-nez v21, :cond_17

    invoke-static {v1}, Lk04;->j(B)Z

    move-result v20

    if-nez v20, :cond_17

    invoke-static {v6}, Lk04;->j(B)Z

    move-result v20

    if-nez v20, :cond_17

    and-int/lit8 v12, v12, 0x7

    and-int/lit8 v4, v4, 0x3f

    and-int/lit8 v1, v1, 0x3f

    and-int/lit8 v6, v6, 0x3f

    shl-int/lit8 v12, v12, 0x12

    shl-int/lit8 v4, v4, 0xc

    or-int/2addr v12, v4

    shl-int/lit8 v1, v1, 0x6

    or-int/2addr v12, v1

    or-int/2addr v12, v6

    ushr-int/lit8 v1, v12, 0xa

    const v4, 0xd7c0

    add-int/2addr v1, v4

    int-to-char v1, v1

    .line 53
    aput-char v1, v3, v5

    add-int/lit8 v1, v5, 0x1

    and-int/lit16 v12, v12, 0x3ff

    const v4, 0xdc00

    add-int/2addr v12, v4

    int-to-char v4, v12

    .line 54
    aput-char v4, v3, v1

    add-int/lit8 v5, v5, 0x2

    move/from16 v1, v19

    goto :goto_f

    .line 55
    :cond_17
    invoke-static {}, Ljn3;->a()Ljn3;

    move-result-object v0

    throw v0

    .line 56
    :cond_18
    invoke-static {}, Ljn3;->a()Ljn3;

    move-result-object v0

    throw v0

    :cond_19
    move/from16 v23, v4

    .line 57
    new-instance v1, Ljava/lang/String;

    const/4 v4, 0x0

    invoke-direct {v1, v3, v4, v5}, Ljava/lang/String;-><init>([CII)V

    iput-object v1, v9, Loz;->c:Ljava/lang/Object;

    move-object v5, v1

    move/from16 v1, v23

    goto :goto_10

    .line 58
    :cond_1a
    new-instance v0, Ljava/lang/ArrayIndexOutOfBoundsException;

    .line 59
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v2

    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v1

    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v3

    filled-new-array {v2, v1, v3}, [Ljava/lang/Object;

    move-result-object v1

    const-string v2, "buffer length=%d, index=%d, size=%d"

    invoke-static {v2, v1}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    move-result-object v1

    invoke-direct {v0, v1}, Ljava/lang/ArrayIndexOutOfBoundsException;-><init>(Ljava/lang/String;)V

    throw v0

    .line 60
    :cond_1b
    invoke-static {}, Ljn3;->b()Ljn3;

    move-result-object v0

    throw v0

    .line 61
    :cond_1c
    invoke-static {v8, v12, v9}, Lg04;->f([BILoz;)I

    move-result v1

    iget v3, v9, Loz;->a:I

    if-ltz v3, :cond_1e

    if-nez v3, :cond_1d

    .line 62
    iput-object v5, v9, Loz;->c:Ljava/lang/Object;

    goto :goto_10

    :cond_1d
    new-instance v5, Ljava/lang/String;

    .line 63
    sget-object v4, Lhn3;->a:Ljava/nio/charset/Charset;

    invoke-direct {v5, v8, v1, v3, v4}, Ljava/lang/String;-><init>([BIILjava/nio/charset/Charset;)V

    iput-object v5, v9, Loz;->c:Ljava/lang/Object;

    add-int/2addr v1, v3

    .line 64
    :goto_10
    invoke-virtual {v2, v7, v14, v15, v5}, Lsun/misc/Unsafe;->putObject(Ljava/lang/Object;JLjava/lang/Object;)V

    :goto_11
    or-int v2, v31, v27

    move-object v3, v9

    move v9, v2

    move-object v2, v7

    :goto_12
    move-object v7, v3

    move/from16 v14, p3

    move/from16 v5, p4

    goto/16 :goto_b

    .line 65
    :cond_1e
    invoke-static {}, Ljn3;->b()Ljn3;

    move-result-object v0

    throw v0

    :pswitch_6
    move-object/from16 v8, p2

    move-object/from16 v9, p6

    move-object v7, v2

    move-object v2, v12

    move/from16 p3, v14

    move/from16 v12, v17

    move-wide/from16 v32, v20

    move-object/from16 v20, v15

    move-wide/from16 v14, v32

    if-nez v4, :cond_20

    .line 66
    invoke-static {v8, v12, v9}, Lg04;->h([BILoz;)I

    move-result v1

    iget-wide v2, v9, Loz;->b:J

    cmp-long v2, v2, v25

    if-eqz v2, :cond_1f

    move/from16 v2, v29

    goto :goto_13

    :cond_1f
    const/4 v2, 0x0

    .line 67
    :goto_13
    sget-object v3, Lvq3;->c:Lc23;

    invoke-virtual {v3, v7, v14, v15, v2}, Lc23;->l(Ljava/lang/Object;JZ)V

    goto :goto_11

    :pswitch_7
    move-object/from16 v8, p2

    move-object/from16 v9, p6

    move-object v7, v2

    move-object v2, v12

    move/from16 p3, v14

    move/from16 v12, v17

    const/4 v1, 0x5

    move-wide/from16 v32, v20

    move-object/from16 v20, v15

    move-wide/from16 v14, v32

    if-ne v4, v1, :cond_20

    .line 68
    invoke-static {v12, v8}, Lg04;->c(I[B)I

    move-result v1

    invoke-virtual {v2, v7, v14, v15, v1}, Lsun/misc/Unsafe;->putInt(Ljava/lang/Object;JI)V

    add-int/lit8 v1, v12, 0x4

    goto :goto_11

    :pswitch_8
    move-object/from16 v8, p2

    move-object/from16 v9, p6

    move-object v7, v2

    move-object v2, v12

    move/from16 p3, v14

    move/from16 v12, v17

    move/from16 v1, v29

    move-wide/from16 v32, v20

    move-object/from16 v20, v15

    move-wide/from16 v14, v32

    if-ne v4, v1, :cond_20

    .line 69
    invoke-static {v12, v8}, Lg04;->j(I[B)J

    move-result-wide v5

    move-object v1, v2

    move-object v2, v7

    move-wide v3, v14

    invoke-virtual/range {v1 .. v6}, Lsun/misc/Unsafe;->putLong(Ljava/lang/Object;JJ)V

    add-int/lit8 v1, v12, 0x8

    :goto_14
    or-int v3, v31, v27

    move/from16 v14, p3

    move/from16 v5, p4

    move-object v7, v9

    move v6, v11

    move v4, v13

    move v9, v3

    :goto_15
    move-object v3, v8

    goto/16 :goto_9

    :cond_20
    move-object v15, v2

    move-object v14, v7

    goto/16 :goto_16

    :pswitch_9
    move-object/from16 v8, p2

    move-object/from16 v9, p6

    move-object v1, v12

    move/from16 p3, v14

    move/from16 v12, v17

    move-wide/from16 v32, v20

    move-object/from16 v20, v15

    move-wide/from16 v14, v32

    if-nez v4, :cond_21

    .line 70
    invoke-static {v8, v12, v9}, Lg04;->f([BILoz;)I

    move-result v3

    iget v4, v9, Loz;->a:I

    .line 71
    invoke-virtual {v1, v2, v14, v15, v4}, Lsun/misc/Unsafe;->putInt(Ljava/lang/Object;JI)V

    or-int v1, v31, v27

    move/from16 v14, p3

    move/from16 v5, p4

    move-object v7, v9

    move v6, v11

    move v4, v13

    move v9, v1

    move v1, v3

    goto :goto_15

    :pswitch_a
    move-object/from16 v8, p2

    move-object/from16 v9, p6

    move-object v1, v12

    move/from16 p3, v14

    move/from16 v12, v17

    move-wide/from16 v32, v20

    move-object/from16 v20, v15

    move-wide/from16 v14, v32

    if-nez v4, :cond_21

    .line 72
    invoke-static {v8, v12, v9}, Lg04;->h([BILoz;)I

    move-result v7

    iget-wide v5, v9, Loz;->b:J

    move-wide v3, v14

    .line 73
    invoke-virtual/range {v1 .. v6}, Lsun/misc/Unsafe;->putLong(Ljava/lang/Object;JJ)V

    or-int v1, v31, v27

    move-object v3, v9

    move v9, v1

    move v1, v7

    goto/16 :goto_12

    :cond_21
    move-object v15, v1

    :cond_22
    move-object v14, v2

    goto/16 :goto_16

    :pswitch_b
    move-object/from16 v8, p2

    move-object/from16 v9, p6

    move/from16 p3, v14

    move-wide/from16 v5, v20

    const/4 v1, 0x5

    move-object/from16 v20, v15

    move-object v15, v12

    move/from16 v12, v17

    if-ne v4, v1, :cond_22

    .line 74
    invoke-static {v12, v8}, Lg04;->c(I[B)I

    move-result v1

    invoke-static {v1}, Ljava/lang/Float;->intBitsToFloat(I)F

    move-result v1

    .line 75
    sget-object v3, Lvq3;->c:Lc23;

    invoke-virtual {v3, v2, v5, v6, v1}, Lc23;->n(Ljava/lang/Object;JF)V

    add-int/lit8 v1, v12, 0x4

    goto :goto_14

    :pswitch_c
    move-object/from16 v8, p2

    move-object/from16 v9, p6

    move/from16 p3, v14

    move-wide/from16 v5, v20

    move/from16 v1, v29

    move-object/from16 v20, v15

    move-object v15, v12

    move/from16 v12, v17

    if-ne v4, v1, :cond_22

    .line 76
    invoke-static {v12, v8}, Lg04;->j(I[B)J

    move-result-wide v3

    invoke-static {v3, v4}, Ljava/lang/Double;->longBitsToDouble(J)D

    move-result-wide v3

    .line 77
    sget-object v1, Lvq3;->c:Lc23;

    move-wide/from16 v32, v5

    move-wide v5, v3

    move-wide/from16 v3, v32

    invoke-virtual/range {v1 .. v6}, Lc23;->m(Ljava/lang/Object;JD)V

    move-object v14, v2

    add-int/lit8 v1, v12, 0x8

    or-int v2, v31, v27

    move/from16 v5, p4

    move-object v3, v8

    move-object v7, v9

    move v6, v11

    move v4, v13

    move/from16 v8, v30

    move v9, v2

    move-object v2, v14

    move/from16 v14, p3

    goto/16 :goto_0

    :goto_16
    move/from16 v10, p5

    move-object v3, v8

    move v1, v12

    move/from16 v27, v30

    move/from16 v28, v31

    move/from16 v8, p3

    goto/16 :goto_30

    :cond_23
    move/from16 p3, v14

    move-wide/from16 v6, v20

    move-object v14, v2

    move-object/from16 v20, v15

    move/from16 v21, v17

    move-object v15, v12

    move-object/from16 v12, v28

    const/16 v2, 0x1b

    const/16 v27, 0xa

    if-ne v3, v2, :cond_27

    const/4 v2, 0x2

    if-ne v4, v2, :cond_26

    .line 78
    invoke-virtual {v15, v14, v6, v7}, Lsun/misc/Unsafe;->getObject(Ljava/lang/Object;J)Ljava/lang/Object;

    move-result-object v1

    check-cast v1, Lan3;

    .line 79
    move-object v2, v1

    check-cast v2, Lhl3;

    .line 80
    iget-boolean v2, v2, Lhl3;->W:Z

    if-nez v2, :cond_25

    .line 81
    invoke-interface {v1}, Ljava/util/List;->size()I

    move-result v2

    if-nez v2, :cond_24

    :goto_17
    move/from16 v2, v27

    goto :goto_18

    :cond_24
    shl-int/lit8 v27, v2, 0x1

    goto :goto_17

    .line 82
    :goto_18
    invoke-interface {v1, v2}, Lan3;->zzd(I)Lan3;

    move-result-object v1

    .line 83
    invoke-virtual {v15, v14, v6, v7, v1}, Lsun/misc/Unsafe;->putObject(Ljava/lang/Object;JLjava/lang/Object;)V

    :cond_25
    move-object v6, v1

    .line 84
    invoke-virtual {v0, v11}, Lvo3;->r(I)Lvo3;

    move-result-object v1

    move-object/from16 v3, p2

    move/from16 v2, p3

    move/from16 v5, p4

    move-object/from16 v7, p6

    move/from16 v4, v21

    .line 85
    invoke-static/range {v1 .. v7}, Lg04;->d(Lvo3;I[BIILan3;Loz;)I

    move-result v1

    move-object v3, v14

    move v14, v2

    move-object v2, v3

    move-object/from16 v3, p2

    move v6, v11

    move v4, v13

    goto/16 :goto_0

    :cond_26
    move/from16 v27, v8

    move/from16 v28, v9

    move-object/from16 v9, p2

    move/from16 v8, p3

    goto/16 :goto_26

    :cond_27
    const/16 v2, 0x31

    if-gt v3, v2, :cond_4e

    int-to-long v1, v1

    .line 86
    invoke-virtual {v15, v14, v6, v7}, Lsun/misc/Unsafe;->getObject(Ljava/lang/Object;J)Ljava/lang/Object;

    move-result-object v12

    check-cast v12, Lan3;

    move-wide/from16 v22, v1

    .line 87
    move-object v1, v12

    check-cast v1, Lhl3;

    .line 88
    iget-boolean v1, v1, Lhl3;->W:Z

    if-nez v1, :cond_29

    .line 89
    invoke-interface {v12}, Ljava/util/List;->size()I

    move-result v1

    if-nez v1, :cond_28

    :goto_19
    move/from16 v1, v27

    goto :goto_1a

    :cond_28
    shl-int/lit8 v27, v1, 0x1

    goto :goto_19

    .line 90
    :goto_1a
    invoke-interface {v12, v1}, Lan3;->zzd(I)Lan3;

    move-result-object v12

    .line 91
    invoke-virtual {v15, v14, v6, v7, v12}, Lsun/misc/Unsafe;->putObject(Ljava/lang/Object;JLjava/lang/Object;)V

    :cond_29
    packed-switch v3, :pswitch_data_1

    const/4 v3, 0x3

    if-ne v4, v3, :cond_2d

    .line 92
    invoke-virtual {v0, v11}, Lvo3;->r(I)Lvo3;

    move-result-object v1

    and-int/lit8 v2, p3, -0x8

    or-int/lit8 v6, v2, 0x4

    .line 93
    invoke-virtual {v1}, Lvo3;->g()Lvm3;

    move-result-object v2

    move-object/from16 v3, p2

    move/from16 v5, p4

    move-object/from16 v7, p6

    move/from16 v27, v8

    move/from16 v4, v21

    move/from16 v8, p3

    .line 94
    invoke-virtual/range {v1 .. v7}, Lvo3;->f(Ljava/lang/Object;[BIIILoz;)I

    move-result v19

    iput-object v2, v7, Loz;->c:Ljava/lang/Object;

    .line 95
    invoke-virtual {v1, v2}, Lvo3;->h(Ljava/lang/Object;)V

    iput-object v2, v7, Loz;->c:Ljava/lang/Object;

    .line 96
    invoke-interface {v12, v2}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    move/from16 v2, v19

    :goto_1b
    if-ge v2, v5, :cond_2b

    move/from16 v21, v4

    .line 97
    invoke-static {v3, v2, v7}, Lg04;->f([BILoz;)I

    move-result v4

    move-object/from16 v19, v1

    iget v1, v7, Loz;->a:I

    if-ne v8, v1, :cond_2a

    .line 98
    invoke-virtual/range {v19 .. v19}, Lvo3;->g()Lvm3;

    move-result-object v2

    move/from16 v28, v9

    move-object/from16 v1, v19

    move/from16 v9, v21

    .line 99
    invoke-virtual/range {v1 .. v7}, Lvo3;->f(Ljava/lang/Object;[BIIILoz;)I

    move-result v4

    iput-object v2, v7, Loz;->c:Ljava/lang/Object;

    .line 100
    invoke-virtual {v1, v2}, Lvo3;->h(Ljava/lang/Object;)V

    iput-object v2, v7, Loz;->c:Ljava/lang/Object;

    .line 101
    invoke-interface {v12, v2}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    move v2, v4

    move v4, v9

    move/from16 v9, v28

    goto :goto_1b

    :cond_2a
    move/from16 v28, v9

    move/from16 v9, v21

    goto :goto_1c

    :cond_2b
    move/from16 v28, v9

    move v9, v4

    :goto_1c
    move v1, v2

    :cond_2c
    move-object v6, v7

    move v7, v9

    move-object v9, v3

    goto/16 :goto_23

    :cond_2d
    move/from16 v27, v8

    move/from16 v28, v9

    move-object/from16 v9, p2

    move/from16 v8, p3

    move-object/from16 v6, p6

    move/from16 v7, v21

    goto/16 :goto_22

    :pswitch_d
    move-object/from16 v3, p2

    move-object/from16 v7, p6

    move/from16 v27, v8

    move/from16 v28, v9

    move/from16 v9, v21

    const/4 v2, 0x2

    move/from16 v8, p3

    if-eq v4, v2, :cond_2e

    if-nez v4, :cond_37

    .line 102
    invoke-static {}, Lkk;->a()V

    const/16 v18, 0x0

    return v18

    :cond_2e
    const/16 v18, 0x0

    .line 103
    invoke-static {}, Lkk;->a()V

    return v18

    :pswitch_e
    move-object/from16 v3, p2

    move-object/from16 v7, p6

    move/from16 v27, v8

    move/from16 v28, v9

    move/from16 v9, v21

    const/4 v2, 0x2

    const/16 v18, 0x0

    move/from16 v8, p3

    if-eq v4, v2, :cond_2f

    if-nez v4, :cond_37

    .line 104
    invoke-static {}, Lkk;->a()V

    return v18

    .line 105
    :cond_2f
    invoke-static {}, Lkk;->a()V

    return v18

    :pswitch_f
    move-object/from16 v3, p2

    move-object/from16 v7, p6

    move/from16 v27, v8

    move/from16 v28, v9

    move/from16 v9, v21

    const/4 v2, 0x2

    const/16 v18, 0x0

    move/from16 v8, p3

    if-eq v4, v2, :cond_30

    if-nez v4, :cond_37

    .line 106
    invoke-static {}, Lkk;->a()V

    return v18

    .line 107
    :cond_30
    invoke-static {}, Lkk;->a()V

    return v18

    :pswitch_10
    move-object/from16 v3, p2

    move/from16 v5, p4

    move-object/from16 v7, p6

    move/from16 v27, v8

    move/from16 v28, v9

    move/from16 v9, v21

    const/4 v2, 0x2

    move/from16 v8, p3

    if-ne v4, v2, :cond_37

    .line 108
    invoke-static {v3, v9, v7}, Lg04;->f([BILoz;)I

    move-result v1

    iget v2, v7, Loz;->a:I

    if-ltz v2, :cond_36

    .line 109
    array-length v4, v3

    sub-int/2addr v4, v1

    if-gt v2, v4, :cond_35

    if-nez v2, :cond_31

    .line 110
    sget-object v2, Lyl3;->Y:Lyl3;

    invoke-interface {v12, v2}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    goto :goto_1e

    .line 111
    :cond_31
    invoke-static {v3, v1, v2}, Lyl3;->e([BII)Lyl3;

    move-result-object v4

    invoke-interface {v12, v4}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    :goto_1d
    add-int/2addr v1, v2

    :goto_1e
    if-ge v1, v5, :cond_2c

    .line 112
    invoke-static {v3, v1, v7}, Lg04;->f([BILoz;)I

    move-result v2

    iget v4, v7, Loz;->a:I

    if-ne v8, v4, :cond_2c

    .line 113
    invoke-static {v3, v2, v7}, Lg04;->f([BILoz;)I

    move-result v1

    iget v2, v7, Loz;->a:I

    if-ltz v2, :cond_34

    .line 114
    array-length v4, v3

    sub-int/2addr v4, v1

    if-gt v2, v4, :cond_33

    if-nez v2, :cond_32

    .line 115
    sget-object v2, Lyl3;->Y:Lyl3;

    .line 116
    invoke-interface {v12, v2}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    goto :goto_1e

    .line 117
    :cond_32
    invoke-static {v3, v1, v2}, Lyl3;->e([BII)Lyl3;

    move-result-object v4

    invoke-interface {v12, v4}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    goto :goto_1d

    .line 118
    :cond_33
    invoke-static {}, Ljn3;->c()Ljn3;

    move-result-object v0

    throw v0

    .line 119
    :cond_34
    invoke-static {}, Ljn3;->b()Ljn3;

    move-result-object v0

    throw v0

    .line 120
    :cond_35
    invoke-static {}, Ljn3;->c()Ljn3;

    move-result-object v0

    throw v0

    .line 121
    :cond_36
    invoke-static {}, Ljn3;->b()Ljn3;

    move-result-object v0

    throw v0

    :pswitch_11
    move-object/from16 v3, p2

    move/from16 v5, p4

    move-object/from16 v7, p6

    move/from16 v27, v8

    move/from16 v28, v9

    move/from16 v9, v21

    const/4 v2, 0x2

    move/from16 v8, p3

    if-ne v4, v2, :cond_37

    .line 122
    invoke-virtual {v0, v11}, Lvo3;->r(I)Lvo3;

    move-result-object v1

    move v2, v8

    move v4, v9

    move-object v6, v12

    .line 123
    invoke-static/range {v1 .. v7}, Lg04;->d(Lvo3;I[BIILan3;Loz;)I

    move-result v1

    move-object v9, v3

    move-object v6, v7

    move v7, v4

    goto/16 :goto_23

    :cond_37
    move-object v6, v7

    move v7, v9

    move-object v9, v3

    goto/16 :goto_22

    :pswitch_12
    move/from16 v3, p4

    move-object/from16 v6, p6

    move/from16 v27, v8

    move/from16 v28, v9

    move/from16 v7, v21

    const/4 v2, 0x2

    move-object/from16 v9, p2

    move/from16 v8, p3

    if-ne v4, v2, :cond_49

    const-wide/32 v1, 0x20000000

    and-long v1, v22, v1

    cmp-long v1, v1, v25

    if-nez v1, :cond_3c

    .line 124
    invoke-static {v9, v7, v6}, Lg04;->f([BILoz;)I

    move-result v1

    iget v2, v6, Loz;->a:I

    if-ltz v2, :cond_3b

    if-nez v2, :cond_38

    .line 125
    invoke-interface {v12, v5}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    goto :goto_20

    .line 126
    :cond_38
    new-instance v4, Ljava/lang/String;

    .line 127
    sget-object v10, Lhn3;->a:Ljava/nio/charset/Charset;

    invoke-direct {v4, v9, v1, v2, v10}, Ljava/lang/String;-><init>([BIILjava/nio/charset/Charset;)V

    .line 128
    invoke-interface {v12, v4}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    :goto_1f
    add-int/2addr v1, v2

    :goto_20
    if-ge v1, v3, :cond_4a

    .line 129
    invoke-static {v9, v1, v6}, Lg04;->f([BILoz;)I

    move-result v2

    iget v4, v6, Loz;->a:I

    if-ne v8, v4, :cond_4a

    .line 130
    invoke-static {v9, v2, v6}, Lg04;->f([BILoz;)I

    move-result v1

    iget v2, v6, Loz;->a:I

    if-ltz v2, :cond_3a

    if-nez v2, :cond_39

    .line 131
    invoke-interface {v12, v5}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    goto :goto_20

    :cond_39
    new-instance v4, Ljava/lang/String;

    .line 132
    sget-object v10, Lhn3;->a:Ljava/nio/charset/Charset;

    invoke-direct {v4, v9, v1, v2, v10}, Ljava/lang/String;-><init>([BIILjava/nio/charset/Charset;)V

    .line 133
    invoke-interface {v12, v4}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    goto :goto_1f

    .line 134
    :cond_3a
    invoke-static {}, Ljn3;->b()Ljn3;

    move-result-object v0

    throw v0

    .line 135
    :cond_3b
    invoke-static {}, Ljn3;->b()Ljn3;

    move-result-object v0

    throw v0

    .line 136
    :cond_3c
    invoke-static {v9, v7, v6}, Lg04;->f([BILoz;)I

    move-result v1

    iget v2, v6, Loz;->a:I

    if-ltz v2, :cond_42

    if-nez v2, :cond_3d

    .line 137
    invoke-interface {v12, v5}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    goto :goto_21

    :cond_3d
    add-int v4, v1, v2

    .line 138
    sget-object v10, Lar3;->a:Lgw1;

    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-static {v9, v1, v4}, Lgw1;->k([BII)Z

    move-result v10

    if-eqz v10, :cond_41

    .line 139
    new-instance v10, Ljava/lang/String;

    move/from16 p3, v4

    .line 140
    sget-object v4, Lhn3;->a:Ljava/nio/charset/Charset;

    invoke-direct {v10, v9, v1, v2, v4}, Ljava/lang/String;-><init>([BIILjava/nio/charset/Charset;)V

    .line 141
    invoke-interface {v12, v10}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    move/from16 v1, p3

    :goto_21
    if-ge v1, v3, :cond_4a

    .line 142
    invoke-static {v9, v1, v6}, Lg04;->f([BILoz;)I

    move-result v2

    iget v4, v6, Loz;->a:I

    if-ne v8, v4, :cond_4a

    .line 143
    invoke-static {v9, v2, v6}, Lg04;->f([BILoz;)I

    move-result v1

    iget v2, v6, Loz;->a:I

    if-ltz v2, :cond_40

    if-nez v2, :cond_3e

    .line 144
    invoke-interface {v12, v5}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    goto :goto_21

    :cond_3e
    add-int v4, v1, v2

    .line 145
    sget-object v10, Lar3;->a:Lgw1;

    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-static {v9, v1, v4}, Lgw1;->k([BII)Z

    move-result v10

    if-eqz v10, :cond_3f

    .line 146
    new-instance v10, Ljava/lang/String;

    .line 147
    sget-object v3, Lhn3;->a:Ljava/nio/charset/Charset;

    invoke-direct {v10, v9, v1, v2, v3}, Ljava/lang/String;-><init>([BIILjava/nio/charset/Charset;)V

    .line 148
    invoke-interface {v12, v10}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    move/from16 v3, p4

    move v1, v4

    goto :goto_21

    .line 149
    :cond_3f
    invoke-static {}, Ljn3;->a()Ljn3;

    move-result-object v0

    throw v0

    .line 150
    :cond_40
    invoke-static {}, Ljn3;->b()Ljn3;

    move-result-object v0

    throw v0

    .line 151
    :cond_41
    invoke-static {}, Ljn3;->a()Ljn3;

    move-result-object v0

    throw v0

    .line 152
    :cond_42
    invoke-static {}, Ljn3;->b()Ljn3;

    move-result-object v0

    throw v0

    :pswitch_13
    move-object/from16 v6, p6

    move/from16 v27, v8

    move/from16 v28, v9

    move/from16 v7, v21

    const/4 v2, 0x2

    move-object/from16 v9, p2

    move/from16 v8, p3

    if-eq v4, v2, :cond_43

    if-nez v4, :cond_49

    .line 153
    invoke-static {}, Lkk;->a()V

    const/16 v18, 0x0

    return v18

    :cond_43
    const/16 v18, 0x0

    .line 154
    invoke-static {}, Lkk;->a()V

    return v18

    :pswitch_14
    move-object/from16 v6, p6

    move/from16 v27, v8

    move/from16 v28, v9

    move/from16 v7, v21

    const/4 v2, 0x2

    const/16 v18, 0x0

    move-object/from16 v9, p2

    move/from16 v8, p3

    if-eq v4, v2, :cond_44

    const/4 v1, 0x5

    if-ne v4, v1, :cond_49

    .line 155
    invoke-static {}, Lkk;->a()V

    return v18

    .line 156
    :cond_44
    invoke-static {}, Lkk;->a()V

    return v18

    :pswitch_15
    move-object/from16 v6, p6

    move/from16 v27, v8

    move/from16 v28, v9

    move/from16 v7, v21

    const/4 v2, 0x2

    const/16 v18, 0x0

    move-object/from16 v9, p2

    move/from16 v8, p3

    if-eq v4, v2, :cond_45

    const/4 v1, 0x1

    if-ne v4, v1, :cond_49

    .line 157
    invoke-static {}, Lkk;->a()V

    return v18

    .line 158
    :cond_45
    invoke-static {}, Lkk;->a()V

    return v18

    :pswitch_16
    move-object/from16 v6, p6

    move/from16 v27, v8

    move/from16 v28, v9

    move/from16 v7, v21

    const/4 v2, 0x2

    const/16 v18, 0x0

    move-object/from16 v9, p2

    move/from16 v8, p3

    if-eq v4, v2, :cond_46

    if-nez v4, :cond_49

    .line 159
    invoke-static {}, Lkk;->a()V

    return v18

    .line 160
    :cond_46
    invoke-static {}, Lkk;->a()V

    return v18

    :pswitch_17
    move-object/from16 v6, p6

    move/from16 v27, v8

    move/from16 v28, v9

    move/from16 v7, v21

    const/4 v2, 0x2

    const/16 v18, 0x0

    move-object/from16 v9, p2

    move/from16 v8, p3

    if-eq v4, v2, :cond_47

    if-nez v4, :cond_49

    .line 161
    invoke-static {}, Lkk;->a()V

    return v18

    .line 162
    :cond_47
    invoke-static {}, Lkk;->a()V

    return v18

    :pswitch_18
    move-object/from16 v6, p6

    move/from16 v27, v8

    move/from16 v28, v9

    move/from16 v7, v21

    const/4 v2, 0x2

    const/16 v18, 0x0

    move-object/from16 v9, p2

    move/from16 v8, p3

    if-eq v4, v2, :cond_48

    const/4 v1, 0x5

    if-ne v4, v1, :cond_49

    .line 163
    invoke-static {}, Lkk;->a()V

    return v18

    .line 164
    :cond_48
    invoke-static {}, Lkk;->a()V

    return v18

    :pswitch_19
    move-object/from16 v6, p6

    move/from16 v27, v8

    move/from16 v28, v9

    move/from16 v7, v21

    const/4 v2, 0x2

    const/16 v18, 0x0

    move-object/from16 v9, p2

    move/from16 v8, p3

    if-eq v4, v2, :cond_4d

    const/4 v1, 0x1

    if-eq v4, v1, :cond_4c

    :cond_49
    :goto_22
    move v1, v7

    :cond_4a
    :goto_23
    if-eq v1, v7, :cond_4b

    move/from16 v5, p4

    move-object v7, v6

    move-object v3, v9

    move v6, v11

    move v4, v13

    move-object v2, v14

    :goto_24
    move/from16 v9, v28

    move v14, v8

    move/from16 v8, v27

    goto/16 :goto_0

    :cond_4b
    move/from16 v10, p5

    move-object v3, v9

    move-object v9, v6

    goto/16 :goto_30

    .line 165
    :cond_4c
    invoke-static {}, Lkk;->a()V

    return v18

    .line 166
    :cond_4d
    invoke-static {}, Lkk;->a()V

    return v18

    :cond_4e
    move/from16 v27, v8

    move/from16 v28, v9

    move-object/from16 v9, p2

    move/from16 v8, p3

    const/16 v2, 0x32

    if-ne v3, v2, :cond_52

    const/4 v2, 0x2

    if-ne v4, v2, :cond_51

    const/16 v19, 0x3

    .line 167
    div-int/lit8 v11, v11, 0x3

    iget-object v0, v0, Lvo3;->b:[Ljava/lang/Object;

    const/16 v29, 0x1

    shl-int/lit8 v11, v11, 0x1

    aget-object v0, v0, v11

    .line 168
    invoke-virtual {v15, v14, v6, v7}, Lsun/misc/Unsafe;->getObject(Ljava/lang/Object;J)Ljava/lang/Object;

    move-result-object v1

    .line 169
    move-object v2, v1

    check-cast v2, Lgo3;

    .line 170
    iget-boolean v2, v2, Lgo3;->W:Z

    if-nez v2, :cond_50

    .line 171
    sget-object v2, Lgo3;->X:Lgo3;

    .line 172
    invoke-virtual {v2}, Ljava/util/AbstractMap;->isEmpty()Z

    move-result v3

    if-eqz v3, :cond_4f

    .line 173
    new-instance v2, Lgo3;

    invoke-direct {v2}, Lgo3;-><init>()V

    goto :goto_25

    :cond_4f
    new-instance v3, Lgo3;

    .line 174
    invoke-direct {v3, v2}, Ljava/util/LinkedHashMap;-><init>(Ljava/util/Map;)V

    const/4 v2, 0x1

    iput-boolean v2, v3, Lgo3;->W:Z

    move-object v2, v3

    .line 175
    :goto_25
    invoke-static {v2, v1}, Lio3;->a(Ljava/lang/Object;Ljava/lang/Object;)Lgo3;

    .line 176
    invoke-virtual {v15, v14, v6, v7, v2}, Lsun/misc/Unsafe;->putObject(Ljava/lang/Object;JLjava/lang/Object;)V

    .line 177
    :cond_50
    invoke-static {v0}, Lc70;->e(Ljava/lang/Object;)Ljava/lang/ClassCastException;

    move-result-object v0

    .line 178
    throw v0

    :cond_51
    :goto_26
    move/from16 v10, p5

    move-object v3, v9

    move/from16 v1, v21

    move-object/from16 v9, p6

    goto/16 :goto_30

    :cond_52
    add-int/lit8 v10, v11, 0x2

    .line 179
    aget v2, v20, v10

    const v16, 0xfffff

    and-int v2, v2, v16

    move/from16 p3, v1

    int-to-long v1, v2

    packed-switch v3, :pswitch_data_2

    move-object v3, v9

    move/from16 v19, v11

    move/from16 v12, v21

    move-object/from16 v9, p6

    goto/16 :goto_2e

    :pswitch_1a
    const/4 v3, 0x3

    if-ne v4, v3, :cond_53

    .line 180
    invoke-virtual {v0, v14, v13, v11}, Lvo3;->t(Ljava/lang/Object;II)Ljava/lang/Object;

    move-result-object v2

    and-int/lit8 v1, v8, -0x8

    or-int/lit8 v6, v1, 0x4

    .line 181
    invoke-virtual {v0, v11}, Lvo3;->r(I)Lvo3;

    move-result-object v1

    move/from16 v5, p4

    move-object/from16 v7, p6

    move-object v3, v9

    move/from16 v4, v21

    .line 182
    invoke-virtual/range {v1 .. v7}, Lvo3;->f(Ljava/lang/Object;[BIIILoz;)I

    move-result v1

    move v5, v4

    move-object v9, v7

    iput-object v2, v9, Loz;->c:Ljava/lang/Object;

    .line 183
    invoke-virtual {v0, v11}, Lvo3;->p(I)I

    move-result v4

    const v16, 0xfffff

    and-int v4, v4, v16

    int-to-long v6, v4

    invoke-virtual {v12, v14, v6, v7, v2}, Lsun/misc/Unsafe;->putObject(Ljava/lang/Object;JLjava/lang/Object;)V

    .line 184
    aget v2, v20, v10

    and-int v2, v2, v16

    int-to-long v6, v2

    .line 185
    invoke-static {v14, v6, v7, v13}, Lvq3;->f(Ljava/lang/Object;JI)V

    :goto_27
    move v12, v5

    :goto_28
    move/from16 v19, v11

    goto/16 :goto_2f

    :cond_53
    move-object v3, v9

    move-object/from16 v9, p6

    move/from16 v19, v11

    move/from16 v12, v21

    goto/16 :goto_2e

    :pswitch_1b
    move-object v3, v9

    move/from16 v5, v21

    move-object/from16 v9, p6

    if-nez v4, :cond_55

    .line 186
    invoke-static {v3, v5, v9}, Lg04;->h([BILoz;)I

    move-result v4

    move/from16 v19, v11

    iget-wide v10, v9, Loz;->b:J

    move-wide/from16 v24, v10

    and-long v10, v24, v22

    const/16 v29, 0x1

    ushr-long v21, v24, v29

    neg-long v10, v10

    xor-long v21, v21, v10

    .line 187
    invoke-static/range {v21 .. v22}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    move-result-object v10

    invoke-virtual {v15, v14, v6, v7, v10}, Lsun/misc/Unsafe;->putObject(Ljava/lang/Object;JLjava/lang/Object;)V

    .line 188
    invoke-virtual {v15, v14, v1, v2, v13}, Lsun/misc/Unsafe;->putInt(Ljava/lang/Object;JI)V

    :goto_29
    move v1, v4

    move v12, v5

    goto/16 :goto_2f

    :pswitch_1c
    move-object v3, v9

    move/from16 v19, v11

    move/from16 v5, v21

    move-object/from16 v9, p6

    if-nez v4, :cond_54

    .line 189
    invoke-static {v3, v5, v9}, Lg04;->f([BILoz;)I

    move-result v4

    iget v10, v9, Loz;->a:I

    and-int/lit8 v11, v10, 0x1

    const/16 v29, 0x1

    ushr-int/lit8 v10, v10, 0x1

    neg-int v11, v11

    xor-int/2addr v10, v11

    .line 190
    invoke-static {v10}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v10

    invoke-virtual {v15, v14, v6, v7, v10}, Lsun/misc/Unsafe;->putObject(Ljava/lang/Object;JLjava/lang/Object;)V

    .line 191
    invoke-virtual {v15, v14, v1, v2, v13}, Lsun/misc/Unsafe;->putInt(Ljava/lang/Object;JI)V

    goto :goto_29

    :pswitch_1d
    move-object v3, v9

    move/from16 v19, v11

    move/from16 v5, v21

    move-object/from16 v9, p6

    if-nez v4, :cond_54

    .line 192
    invoke-static {v3, v5, v9}, Lg04;->f([BILoz;)I

    move-result v4

    iget v10, v9, Loz;->a:I

    move/from16 v11, v19

    .line 193
    invoke-virtual {v0, v11}, Lvo3;->q(I)V

    .line 194
    invoke-static {v10}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v10

    invoke-virtual {v15, v14, v6, v7, v10}, Lsun/misc/Unsafe;->putObject(Ljava/lang/Object;JLjava/lang/Object;)V

    .line 195
    invoke-virtual {v15, v14, v1, v2, v13}, Lsun/misc/Unsafe;->putInt(Ljava/lang/Object;JI)V

    goto :goto_29

    :cond_54
    move v12, v5

    goto/16 :goto_2e

    :pswitch_1e
    move-object v3, v9

    move/from16 v5, v21

    const/4 v10, 0x2

    move-object/from16 v9, p6

    if-ne v4, v10, :cond_55

    .line 196
    invoke-static {v3, v5, v9}, Lg04;->b([BILoz;)I

    move-result v4

    iget-object v10, v9, Loz;->c:Ljava/lang/Object;

    .line 197
    invoke-virtual {v15, v14, v6, v7, v10}, Lsun/misc/Unsafe;->putObject(Ljava/lang/Object;JLjava/lang/Object;)V

    .line 198
    invoke-virtual {v15, v14, v1, v2, v13}, Lsun/misc/Unsafe;->putInt(Ljava/lang/Object;JI)V

    move v1, v4

    goto/16 :goto_27

    :pswitch_1f
    move-object v3, v9

    move/from16 v5, v21

    const/4 v2, 0x2

    move-object/from16 v9, p6

    if-ne v4, v2, :cond_55

    .line 199
    invoke-virtual {v0, v14, v13, v11}, Lvo3;->t(Ljava/lang/Object;II)Ljava/lang/Object;

    move-result-object v1

    .line 200
    invoke-virtual {v0, v11}, Lvo3;->r(I)Lvo3;

    move-result-object v2

    move v4, v5

    move-object v6, v9

    move/from16 v5, p4

    .line 201
    invoke-static/range {v1 .. v6}, Lg04;->i(Ljava/lang/Object;Lvo3;[BIILoz;)I

    move-result v2

    .line 202
    invoke-virtual {v0, v11}, Lvo3;->p(I)I

    move-result v5

    const v16, 0xfffff

    and-int v5, v5, v16

    int-to-long v5, v5

    invoke-virtual {v12, v14, v5, v6, v1}, Lsun/misc/Unsafe;->putObject(Ljava/lang/Object;JLjava/lang/Object;)V

    .line 203
    aget v1, v20, v10

    and-int v1, v1, v16

    int-to-long v5, v1

    .line 204
    invoke-static {v14, v5, v6, v13}, Lvq3;->f(Ljava/lang/Object;JI)V

    move v1, v2

    move v12, v4

    goto/16 :goto_28

    :cond_55
    move v12, v5

    :cond_56
    move/from16 v19, v11

    goto/16 :goto_2e

    :pswitch_20
    move-object v3, v9

    move/from16 v12, v21

    const/4 v10, 0x2

    move-object/from16 v9, p6

    if-ne v4, v10, :cond_56

    .line 205
    invoke-static {v3, v12, v9}, Lg04;->f([BILoz;)I

    move-result v4

    iget v10, v9, Loz;->a:I

    if-nez v10, :cond_57

    .line 206
    invoke-virtual {v15, v14, v6, v7, v5}, Lsun/misc/Unsafe;->putObject(Ljava/lang/Object;JLjava/lang/Object;)V

    move/from16 v19, v11

    goto :goto_2a

    :cond_57
    and-int v5, p3, v24

    if-eqz v5, :cond_58

    add-int v5, v4, v10

    .line 207
    sget-object v19, Lar3;->a:Lgw1;

    invoke-virtual/range {v19 .. v19}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-static {v3, v4, v5}, Lgw1;->k([BII)Z

    move-result v5

    if-nez v5, :cond_58

    .line 208
    invoke-static {}, Ljn3;->a()Ljn3;

    move-result-object v0

    throw v0

    .line 209
    :cond_58
    new-instance v5, Ljava/lang/String;

    move/from16 v19, v11

    .line 210
    sget-object v11, Lhn3;->a:Ljava/nio/charset/Charset;

    invoke-direct {v5, v3, v4, v10, v11}, Ljava/lang/String;-><init>([BIILjava/nio/charset/Charset;)V

    .line 211
    invoke-virtual {v15, v14, v6, v7, v5}, Lsun/misc/Unsafe;->putObject(Ljava/lang/Object;JLjava/lang/Object;)V

    add-int/2addr v4, v10

    .line 212
    :goto_2a
    invoke-virtual {v15, v14, v1, v2, v13}, Lsun/misc/Unsafe;->putInt(Ljava/lang/Object;JI)V

    :goto_2b
    move v1, v4

    goto/16 :goto_2f

    :pswitch_21
    move-object v3, v9

    move/from16 v19, v11

    move/from16 v12, v21

    move-object/from16 v9, p6

    if-nez v4, :cond_5a

    .line 213
    invoke-static {v3, v12, v9}, Lg04;->h([BILoz;)I

    move-result v4

    iget-wide v10, v9, Loz;->b:J

    cmp-long v5, v10, v25

    if-eqz v5, :cond_59

    const/16 v29, 0x1

    goto :goto_2c

    :cond_59
    const/16 v29, 0x0

    .line 214
    :goto_2c
    invoke-static/range {v29 .. v29}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    move-result-object v5

    invoke-virtual {v15, v14, v6, v7, v5}, Lsun/misc/Unsafe;->putObject(Ljava/lang/Object;JLjava/lang/Object;)V

    .line 215
    invoke-virtual {v15, v14, v1, v2, v13}, Lsun/misc/Unsafe;->putInt(Ljava/lang/Object;JI)V

    goto :goto_2b

    :pswitch_22
    move-object v3, v9

    move/from16 v19, v11

    move/from16 v12, v21

    const/4 v5, 0x5

    move-object/from16 v9, p6

    if-ne v4, v5, :cond_5a

    .line 216
    invoke-static {v12, v3}, Lg04;->c(I[B)I

    move-result v4

    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v4

    invoke-virtual {v15, v14, v6, v7, v4}, Lsun/misc/Unsafe;->putObject(Ljava/lang/Object;JLjava/lang/Object;)V

    add-int/lit8 v6, v12, 0x4

    .line 217
    invoke-virtual {v15, v14, v1, v2, v13}, Lsun/misc/Unsafe;->putInt(Ljava/lang/Object;JI)V

    :goto_2d
    move v1, v6

    goto/16 :goto_2f

    :pswitch_23
    move-object v3, v9

    move/from16 v19, v11

    move/from16 v12, v21

    const/4 v5, 0x1

    move-object/from16 v9, p6

    if-ne v4, v5, :cond_5a

    .line 218
    invoke-static {v12, v3}, Lg04;->j(I[B)J

    move-result-wide v4

    invoke-static {v4, v5}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    move-result-object v4

    invoke-virtual {v15, v14, v6, v7, v4}, Lsun/misc/Unsafe;->putObject(Ljava/lang/Object;JLjava/lang/Object;)V

    add-int/lit8 v6, v12, 0x8

    .line 219
    invoke-virtual {v15, v14, v1, v2, v13}, Lsun/misc/Unsafe;->putInt(Ljava/lang/Object;JI)V

    goto :goto_2d

    :pswitch_24
    move-object v3, v9

    move/from16 v19, v11

    move/from16 v12, v21

    move-object/from16 v9, p6

    if-nez v4, :cond_5a

    .line 220
    invoke-static {v3, v12, v9}, Lg04;->f([BILoz;)I

    move-result v4

    iget v5, v9, Loz;->a:I

    .line 221
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v5

    invoke-virtual {v15, v14, v6, v7, v5}, Lsun/misc/Unsafe;->putObject(Ljava/lang/Object;JLjava/lang/Object;)V

    .line 222
    invoke-virtual {v15, v14, v1, v2, v13}, Lsun/misc/Unsafe;->putInt(Ljava/lang/Object;JI)V

    goto :goto_2b

    :pswitch_25
    move-object v3, v9

    move/from16 v19, v11

    move/from16 v12, v21

    move-object/from16 v9, p6

    if-nez v4, :cond_5a

    .line 223
    invoke-static {v3, v12, v9}, Lg04;->h([BILoz;)I

    move-result v4

    iget-wide v10, v9, Loz;->b:J

    .line 224
    invoke-static {v10, v11}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    move-result-object v5

    invoke-virtual {v15, v14, v6, v7, v5}, Lsun/misc/Unsafe;->putObject(Ljava/lang/Object;JLjava/lang/Object;)V

    .line 225
    invoke-virtual {v15, v14, v1, v2, v13}, Lsun/misc/Unsafe;->putInt(Ljava/lang/Object;JI)V

    goto/16 :goto_2b

    :pswitch_26
    move-object v3, v9

    move/from16 v19, v11

    move/from16 v12, v21

    const/4 v5, 0x5

    move-object/from16 v9, p6

    if-ne v4, v5, :cond_5a

    .line 226
    invoke-static {v12, v3}, Lg04;->c(I[B)I

    move-result v4

    invoke-static {v4}, Ljava/lang/Float;->intBitsToFloat(I)F

    move-result v4

    .line 227
    invoke-static {v4}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    move-result-object v4

    invoke-virtual {v15, v14, v6, v7, v4}, Lsun/misc/Unsafe;->putObject(Ljava/lang/Object;JLjava/lang/Object;)V

    add-int/lit8 v6, v12, 0x4

    .line 228
    invoke-virtual {v15, v14, v1, v2, v13}, Lsun/misc/Unsafe;->putInt(Ljava/lang/Object;JI)V

    goto :goto_2d

    :pswitch_27
    move-object v3, v9

    move/from16 v19, v11

    move/from16 v12, v21

    const/4 v5, 0x1

    move-object/from16 v9, p6

    if-ne v4, v5, :cond_5a

    .line 229
    invoke-static {v12, v3}, Lg04;->j(I[B)J

    move-result-wide v4

    invoke-static {v4, v5}, Ljava/lang/Double;->longBitsToDouble(J)D

    move-result-wide v4

    .line 230
    invoke-static {v4, v5}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    move-result-object v4

    invoke-virtual {v15, v14, v6, v7, v4}, Lsun/misc/Unsafe;->putObject(Ljava/lang/Object;JLjava/lang/Object;)V

    add-int/lit8 v6, v12, 0x8

    .line 231
    invoke-virtual {v15, v14, v1, v2, v13}, Lsun/misc/Unsafe;->putInt(Ljava/lang/Object;JI)V

    goto/16 :goto_2d

    :cond_5a
    :goto_2e
    move v1, v12

    :goto_2f
    if-eq v1, v12, :cond_5b

    move/from16 v5, p4

    move-object v7, v9

    move v4, v13

    move-object v2, v14

    move/from16 v6, v19

    goto/16 :goto_24

    :cond_5b
    move/from16 v10, p5

    move/from16 v11, v19

    :goto_30
    if-ne v8, v10, :cond_5c

    if-eqz v10, :cond_5c

    move/from16 v5, p4

    move-object v2, v14

    move v14, v8

    move/from16 v9, v28

    const v7, 0xfffff

    move/from16 v8, v27

    goto :goto_31

    .line 232
    :cond_5c
    move-object v2, v14

    check-cast v2, Lvm3;

    iget-object v4, v2, Lvm3;->zzc:Lgq3;

    .line 233
    sget-object v5, Lgq3;->e:Lgq3;

    if-ne v4, v5, :cond_5d

    .line 234
    invoke-static {}, Lgq3;->a()Lgq3;

    move-result-object v4

    .line 235
    iput-object v4, v2, Lvm3;->zzc:Lgq3;

    :cond_5d
    move-object v2, v3

    move-object v5, v4

    move-object v6, v9

    move/from16 v4, p4

    move v3, v1

    move v1, v8

    .line 236
    invoke-static/range {v1 .. v6}, Lg04;->e(I[BIILgq3;Loz;)I

    move-result v3

    move v2, v1

    move-object v1, v14

    move v14, v2

    move-object v2, v1

    move-object/from16 v7, p6

    move v1, v3

    move v5, v4

    move v6, v11

    move v4, v13

    move/from16 v8, v27

    move/from16 v9, v28

    move-object/from16 v3, p2

    goto/16 :goto_0

    :cond_5e
    move/from16 v10, p5

    move-object/from16 v20, v15

    move-object v15, v12

    const v7, 0xfffff

    :goto_31
    if-eq v8, v7, :cond_5f

    int-to-long v3, v8

    .line 237
    invoke-virtual {v15, v2, v3, v4, v9}, Lsun/misc/Unsafe;->putInt(Ljava/lang/Object;JI)V

    :cond_5f
    iget v3, v0, Lvo3;->g:I

    :goto_32
    iget v4, v0, Lvo3;->h:I

    if-ge v3, v4, :cond_61

    iget-object v4, v0, Lvo3;->f:[I

    .line 238
    aget v4, v4, v3

    .line 239
    aget v6, v20, v4

    .line 240
    invoke-virtual {v0, v4}, Lvo3;->p(I)I

    move-result v6

    const v16, 0xfffff

    and-int v6, v6, v16

    int-to-long v6, v6

    .line 241
    invoke-static {v2, v6, v7}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    move-result-object v6

    if-eqz v6, :cond_60

    .line 242
    invoke-virtual {v0, v4}, Lvo3;->q(I)V

    :cond_60
    add-int/lit8 v3, v3, 0x1

    goto :goto_32

    .line 243
    :cond_61
    const-string v0, "Failed to parse the message."

    if-nez v10, :cond_62

    if-eq v1, v5, :cond_63

    .line 244
    new-instance v1, Ljn3;

    .line 245
    invoke-direct {v1, v0}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 246
    throw v1

    :cond_62
    if-gt v1, v5, :cond_64

    if-ne v14, v10, :cond_64

    :cond_63
    return v1

    .line 247
    :cond_64
    new-instance v1, Ljn3;

    .line 248
    invoke-direct {v1, v0}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 249
    throw v1

    .line 250
    :cond_65
    invoke-static {v2}, Ljava/lang/String;->valueOf(Ljava/lang/Object;)Ljava/lang/String;

    move-result-object v0

    const-string v1, "Mutating immutable message: "

    invoke-virtual {v1, v0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v0

    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    const/16 v18, 0x0

    return v18

    nop

    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_c
        :pswitch_b
        :pswitch_a
        :pswitch_a
        :pswitch_9
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_9
        :pswitch_2
        :pswitch_7
        :pswitch_8
        :pswitch_1
        :pswitch_0
    .end packed-switch

    :pswitch_data_1
    .packed-switch 0x12
        :pswitch_19
        :pswitch_18
        :pswitch_17
        :pswitch_17
        :pswitch_16
        :pswitch_15
        :pswitch_14
        :pswitch_13
        :pswitch_12
        :pswitch_11
        :pswitch_10
        :pswitch_16
        :pswitch_f
        :pswitch_14
        :pswitch_15
        :pswitch_e
        :pswitch_d
        :pswitch_19
        :pswitch_18
        :pswitch_17
        :pswitch_17
        :pswitch_16
        :pswitch_15
        :pswitch_14
        :pswitch_13
        :pswitch_16
        :pswitch_f
        :pswitch_14
        :pswitch_15
        :pswitch_e
        :pswitch_d
    .end packed-switch

    :pswitch_data_2
    .packed-switch 0x33
        :pswitch_27
        :pswitch_26
        :pswitch_25
        :pswitch_25
        :pswitch_24
        :pswitch_23
        :pswitch_22
        :pswitch_21
        :pswitch_20
        :pswitch_1f
        :pswitch_1e
        :pswitch_24
        :pswitch_1d
        :pswitch_22
        :pswitch_23
        :pswitch_1c
        :pswitch_1b
        :pswitch_1a
    .end packed-switch
.end method

.method public final g()Lvm3;
    .locals 0

    .line 1
    iget-object p0, p0, Lvo3;->e:Lhr3;

    .line 2
    .line 3
    invoke-virtual {p0}, Lvm3;->b()Lvm3;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final h(Ljava/lang/Object;)V
    .locals 9

    .line 1
    invoke-static {p1}, Lvo3;->c(Ljava/lang/Object;)Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_5

    .line 6
    .line 7
    instance-of v0, p1, Lvm3;

    .line 8
    .line 9
    const/4 v1, 0x0

    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    move-object v0, p1

    .line 13
    check-cast v0, Lvm3;

    .line 14
    .line 15
    invoke-virtual {v0}, Lvm3;->f()V

    .line 16
    .line 17
    .line 18
    iput v1, v0, Lfl3;->zza:I

    .line 19
    .line 20
    invoke-virtual {v0}, Lvm3;->d()V

    .line 21
    .line 22
    .line 23
    :cond_0
    iget-object v0, p0, Lvo3;->a:[I

    .line 24
    .line 25
    array-length v2, v0

    .line 26
    move v3, v1

    .line 27
    :goto_0
    if-ge v3, v2, :cond_4

    .line 28
    .line 29
    invoke-virtual {p0, v3}, Lvo3;->p(I)I

    .line 30
    .line 31
    .line 32
    move-result v4

    .line 33
    const v5, 0xfffff

    .line 34
    .line 35
    .line 36
    and-int/2addr v5, v4

    .line 37
    invoke-static {v4}, Lvo3;->o(I)I

    .line 38
    .line 39
    .line 40
    move-result v4

    .line 41
    int-to-long v5, v5

    .line 42
    const/16 v7, 0x9

    .line 43
    .line 44
    sget-object v8, Lvo3;->k:Lsun/misc/Unsafe;

    .line 45
    .line 46
    if-eq v4, v7, :cond_2

    .line 47
    .line 48
    const/16 v7, 0x3c

    .line 49
    .line 50
    if-eq v4, v7, :cond_1

    .line 51
    .line 52
    const/16 v7, 0x44

    .line 53
    .line 54
    if-eq v4, v7, :cond_1

    .line 55
    .line 56
    packed-switch v4, :pswitch_data_0

    .line 57
    .line 58
    .line 59
    goto :goto_1

    .line 60
    :pswitch_0
    invoke-virtual {v8, p1, v5, v6}, Lsun/misc/Unsafe;->getObject(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 61
    .line 62
    .line 63
    move-result-object v4

    .line 64
    if-eqz v4, :cond_3

    .line 65
    .line 66
    move-object v7, v4

    .line 67
    check-cast v7, Lgo3;

    .line 68
    .line 69
    iput-boolean v1, v7, Lgo3;->W:Z

    .line 70
    .line 71
    invoke-virtual {v8, p1, v5, v6, v4}, Lsun/misc/Unsafe;->putObject(Ljava/lang/Object;JLjava/lang/Object;)V

    .line 72
    .line 73
    .line 74
    goto :goto_1

    .line 75
    :pswitch_1
    iget-object v4, p0, Lvo3;->i:Lyn3;

    .line 76
    .line 77
    invoke-virtual {v4, p1, v5, v6}, Lyn3;->a(Ljava/lang/Object;J)V

    .line 78
    .line 79
    .line 80
    goto :goto_1

    .line 81
    :cond_1
    aget v4, v0, v3

    .line 82
    .line 83
    invoke-virtual {p0, p1, v4, v3}, Lvo3;->d(Ljava/lang/Object;II)Z

    .line 84
    .line 85
    .line 86
    move-result v4

    .line 87
    if-eqz v4, :cond_3

    .line 88
    .line 89
    invoke-virtual {p0, v3}, Lvo3;->r(I)Lvo3;

    .line 90
    .line 91
    .line 92
    move-result-object v4

    .line 93
    invoke-virtual {v8, p1, v5, v6}, Lsun/misc/Unsafe;->getObject(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 94
    .line 95
    .line 96
    move-result-object v5

    .line 97
    invoke-virtual {v4, v5}, Lvo3;->h(Ljava/lang/Object;)V

    .line 98
    .line 99
    .line 100
    goto :goto_1

    .line 101
    :cond_2
    :pswitch_2
    invoke-virtual {p0, v3, p1}, Lvo3;->b(ILjava/lang/Object;)Z

    .line 102
    .line 103
    .line 104
    move-result v4

    .line 105
    if-eqz v4, :cond_3

    .line 106
    .line 107
    invoke-virtual {p0, v3}, Lvo3;->r(I)Lvo3;

    .line 108
    .line 109
    .line 110
    move-result-object v4

    .line 111
    invoke-virtual {v8, p1, v5, v6}, Lsun/misc/Unsafe;->getObject(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 112
    .line 113
    .line 114
    move-result-object v5

    .line 115
    invoke-virtual {v4, v5}, Lvo3;->h(Ljava/lang/Object;)V

    .line 116
    .line 117
    .line 118
    :cond_3
    :goto_1
    add-int/lit8 v3, v3, 0x3

    .line 119
    .line 120
    goto :goto_0

    .line 121
    :cond_4
    iget-object p0, p0, Lvo3;->j:Liq3;

    .line 122
    .line 123
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 124
    .line 125
    .line 126
    check-cast p1, Lvm3;

    .line 127
    .line 128
    iget-object p0, p1, Lvm3;->zzc:Lgq3;

    .line 129
    .line 130
    iget-boolean p1, p0, Lgq3;->d:Z

    .line 131
    .line 132
    if-eqz p1, :cond_5

    .line 133
    .line 134
    iput-boolean v1, p0, Lgq3;->d:Z

    .line 135
    .line 136
    :cond_5
    return-void

    .line 137
    :pswitch_data_0
    .packed-switch 0x11
        :pswitch_2
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final i(Ljava/lang/Object;Ljava/lang/Object;)V
    .locals 13

    .line 1
    invoke-static {p1}, Lvo3;->c(Ljava/lang/Object;)Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_6

    .line 6
    .line 7
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    const/4 v0, 0x0

    .line 11
    move v1, v0

    .line 12
    :goto_0
    iget-object v2, p0, Lvo3;->a:[I

    .line 13
    .line 14
    array-length v3, v2

    .line 15
    if-ge v1, v3, :cond_2

    .line 16
    .line 17
    invoke-virtual {p0, v1}, Lvo3;->p(I)I

    .line 18
    .line 19
    .line 20
    move-result v3

    .line 21
    const v4, 0xfffff

    .line 22
    .line 23
    .line 24
    and-int v5, v3, v4

    .line 25
    .line 26
    aget v6, v2, v1

    .line 27
    .line 28
    invoke-static {v3}, Lvo3;->o(I)I

    .line 29
    .line 30
    .line 31
    move-result v3

    .line 32
    int-to-long v9, v5

    .line 33
    packed-switch v3, :pswitch_data_0

    .line 34
    .line 35
    .line 36
    goto :goto_1

    .line 37
    :pswitch_0
    invoke-virtual {p0, v1, p1, p2}, Lvo3;->w(ILjava/lang/Object;Ljava/lang/Object;)V

    .line 38
    .line 39
    .line 40
    :cond_0
    :goto_1
    move-object v8, p1

    .line 41
    goto/16 :goto_2

    .line 42
    .line 43
    :pswitch_1
    invoke-virtual {p0, p2, v6, v1}, Lvo3;->d(Ljava/lang/Object;II)Z

    .line 44
    .line 45
    .line 46
    move-result v3

    .line 47
    if-eqz v3, :cond_0

    .line 48
    .line 49
    invoke-static {p2, v9, v10}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 50
    .line 51
    .line 52
    move-result-object v3

    .line 53
    invoke-static {p1, v9, v10, v3}, Lvq3;->g(Ljava/lang/Object;JLjava/lang/Object;)V

    .line 54
    .line 55
    .line 56
    add-int/lit8 v3, v1, 0x2

    .line 57
    .line 58
    aget v2, v2, v3

    .line 59
    .line 60
    and-int/2addr v2, v4

    .line 61
    int-to-long v2, v2

    .line 62
    invoke-static {p1, v2, v3, v6}, Lvq3;->f(Ljava/lang/Object;JI)V

    .line 63
    .line 64
    .line 65
    goto :goto_1

    .line 66
    :pswitch_2
    invoke-virtual {p0, v1, p1, p2}, Lvo3;->w(ILjava/lang/Object;Ljava/lang/Object;)V

    .line 67
    .line 68
    .line 69
    goto :goto_1

    .line 70
    :pswitch_3
    invoke-virtual {p0, p2, v6, v1}, Lvo3;->d(Ljava/lang/Object;II)Z

    .line 71
    .line 72
    .line 73
    move-result v3

    .line 74
    if-eqz v3, :cond_0

    .line 75
    .line 76
    invoke-static {p2, v9, v10}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 77
    .line 78
    .line 79
    move-result-object v3

    .line 80
    invoke-static {p1, v9, v10, v3}, Lvq3;->g(Ljava/lang/Object;JLjava/lang/Object;)V

    .line 81
    .line 82
    .line 83
    add-int/lit8 v3, v1, 0x2

    .line 84
    .line 85
    aget v2, v2, v3

    .line 86
    .line 87
    and-int/2addr v2, v4

    .line 88
    int-to-long v2, v2

    .line 89
    invoke-static {p1, v2, v3, v6}, Lvq3;->f(Ljava/lang/Object;JI)V

    .line 90
    .line 91
    .line 92
    goto :goto_1

    .line 93
    :pswitch_4
    sget-object v2, Llp3;->a:Ljava/lang/Class;

    .line 94
    .line 95
    invoke-static {p1, v9, v10}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 96
    .line 97
    .line 98
    move-result-object v2

    .line 99
    invoke-static {p2, v9, v10}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 100
    .line 101
    .line 102
    move-result-object v3

    .line 103
    invoke-static {v2, v3}, Lio3;->a(Ljava/lang/Object;Ljava/lang/Object;)Lgo3;

    .line 104
    .line 105
    .line 106
    move-result-object v2

    .line 107
    invoke-static {p1, v9, v10, v2}, Lvq3;->g(Ljava/lang/Object;JLjava/lang/Object;)V

    .line 108
    .line 109
    .line 110
    goto :goto_1

    .line 111
    :pswitch_5
    iget-object v2, p0, Lvo3;->i:Lyn3;

    .line 112
    .line 113
    invoke-virtual {v2, p1, v9, v10, p2}, Lyn3;->b(Ljava/lang/Object;JLjava/lang/Object;)V

    .line 114
    .line 115
    .line 116
    goto :goto_1

    .line 117
    :pswitch_6
    invoke-virtual {p0, v1, p1, p2}, Lvo3;->v(ILjava/lang/Object;Ljava/lang/Object;)V

    .line 118
    .line 119
    .line 120
    goto :goto_1

    .line 121
    :pswitch_7
    invoke-virtual {p0, v1, p2}, Lvo3;->b(ILjava/lang/Object;)Z

    .line 122
    .line 123
    .line 124
    move-result v2

    .line 125
    if-eqz v2, :cond_0

    .line 126
    .line 127
    invoke-static {p2, v9, v10}, Lvq3;->b(Ljava/lang/Object;J)J

    .line 128
    .line 129
    .line 130
    move-result-wide v11

    .line 131
    sget-object v2, Lvq3;->c:Lc23;

    .line 132
    .line 133
    iget-object v7, v2, Lc23;->a:Lsun/misc/Unsafe;

    .line 134
    .line 135
    move-object v8, p1

    .line 136
    invoke-virtual/range {v7 .. v12}, Lsun/misc/Unsafe;->putLong(Ljava/lang/Object;JJ)V

    .line 137
    .line 138
    .line 139
    invoke-virtual {p0, v1, v8}, Lvo3;->x(ILjava/lang/Object;)V

    .line 140
    .line 141
    .line 142
    goto/16 :goto_2

    .line 143
    .line 144
    :pswitch_8
    move-object v8, p1

    .line 145
    invoke-virtual {p0, v1, p2}, Lvo3;->b(ILjava/lang/Object;)Z

    .line 146
    .line 147
    .line 148
    move-result p1

    .line 149
    if-eqz p1, :cond_1

    .line 150
    .line 151
    invoke-static {p2, v9, v10}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 152
    .line 153
    .line 154
    move-result p1

    .line 155
    invoke-static {v8, v9, v10, p1}, Lvq3;->f(Ljava/lang/Object;JI)V

    .line 156
    .line 157
    .line 158
    invoke-virtual {p0, v1, v8}, Lvo3;->x(ILjava/lang/Object;)V

    .line 159
    .line 160
    .line 161
    goto/16 :goto_2

    .line 162
    .line 163
    :pswitch_9
    move-object v8, p1

    .line 164
    invoke-virtual {p0, v1, p2}, Lvo3;->b(ILjava/lang/Object;)Z

    .line 165
    .line 166
    .line 167
    move-result p1

    .line 168
    if-eqz p1, :cond_1

    .line 169
    .line 170
    invoke-static {p2, v9, v10}, Lvq3;->b(Ljava/lang/Object;J)J

    .line 171
    .line 172
    .line 173
    move-result-wide v11

    .line 174
    sget-object p1, Lvq3;->c:Lc23;

    .line 175
    .line 176
    iget-object v7, p1, Lc23;->a:Lsun/misc/Unsafe;

    .line 177
    .line 178
    invoke-virtual/range {v7 .. v12}, Lsun/misc/Unsafe;->putLong(Ljava/lang/Object;JJ)V

    .line 179
    .line 180
    .line 181
    invoke-virtual {p0, v1, v8}, Lvo3;->x(ILjava/lang/Object;)V

    .line 182
    .line 183
    .line 184
    goto/16 :goto_2

    .line 185
    .line 186
    :pswitch_a
    move-object v8, p1

    .line 187
    invoke-virtual {p0, v1, p2}, Lvo3;->b(ILjava/lang/Object;)Z

    .line 188
    .line 189
    .line 190
    move-result p1

    .line 191
    if-eqz p1, :cond_1

    .line 192
    .line 193
    invoke-static {p2, v9, v10}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 194
    .line 195
    .line 196
    move-result p1

    .line 197
    invoke-static {v8, v9, v10, p1}, Lvq3;->f(Ljava/lang/Object;JI)V

    .line 198
    .line 199
    .line 200
    invoke-virtual {p0, v1, v8}, Lvo3;->x(ILjava/lang/Object;)V

    .line 201
    .line 202
    .line 203
    goto/16 :goto_2

    .line 204
    .line 205
    :pswitch_b
    move-object v8, p1

    .line 206
    invoke-virtual {p0, v1, p2}, Lvo3;->b(ILjava/lang/Object;)Z

    .line 207
    .line 208
    .line 209
    move-result p1

    .line 210
    if-eqz p1, :cond_1

    .line 211
    .line 212
    invoke-static {p2, v9, v10}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 213
    .line 214
    .line 215
    move-result p1

    .line 216
    invoke-static {v8, v9, v10, p1}, Lvq3;->f(Ljava/lang/Object;JI)V

    .line 217
    .line 218
    .line 219
    invoke-virtual {p0, v1, v8}, Lvo3;->x(ILjava/lang/Object;)V

    .line 220
    .line 221
    .line 222
    goto/16 :goto_2

    .line 223
    .line 224
    :pswitch_c
    move-object v8, p1

    .line 225
    invoke-virtual {p0, v1, p2}, Lvo3;->b(ILjava/lang/Object;)Z

    .line 226
    .line 227
    .line 228
    move-result p1

    .line 229
    if-eqz p1, :cond_1

    .line 230
    .line 231
    invoke-static {p2, v9, v10}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 232
    .line 233
    .line 234
    move-result p1

    .line 235
    invoke-static {v8, v9, v10, p1}, Lvq3;->f(Ljava/lang/Object;JI)V

    .line 236
    .line 237
    .line 238
    invoke-virtual {p0, v1, v8}, Lvo3;->x(ILjava/lang/Object;)V

    .line 239
    .line 240
    .line 241
    goto/16 :goto_2

    .line 242
    .line 243
    :pswitch_d
    move-object v8, p1

    .line 244
    invoke-virtual {p0, v1, p2}, Lvo3;->b(ILjava/lang/Object;)Z

    .line 245
    .line 246
    .line 247
    move-result p1

    .line 248
    if-eqz p1, :cond_1

    .line 249
    .line 250
    invoke-static {p2, v9, v10}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 251
    .line 252
    .line 253
    move-result-object p1

    .line 254
    invoke-static {v8, v9, v10, p1}, Lvq3;->g(Ljava/lang/Object;JLjava/lang/Object;)V

    .line 255
    .line 256
    .line 257
    invoke-virtual {p0, v1, v8}, Lvo3;->x(ILjava/lang/Object;)V

    .line 258
    .line 259
    .line 260
    goto/16 :goto_2

    .line 261
    .line 262
    :pswitch_e
    move-object v8, p1

    .line 263
    invoke-virtual {p0, v1, v8, p2}, Lvo3;->v(ILjava/lang/Object;Ljava/lang/Object;)V

    .line 264
    .line 265
    .line 266
    goto/16 :goto_2

    .line 267
    .line 268
    :pswitch_f
    move-object v8, p1

    .line 269
    invoke-virtual {p0, v1, p2}, Lvo3;->b(ILjava/lang/Object;)Z

    .line 270
    .line 271
    .line 272
    move-result p1

    .line 273
    if-eqz p1, :cond_1

    .line 274
    .line 275
    invoke-static {p2, v9, v10}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 276
    .line 277
    .line 278
    move-result-object p1

    .line 279
    invoke-static {v8, v9, v10, p1}, Lvq3;->g(Ljava/lang/Object;JLjava/lang/Object;)V

    .line 280
    .line 281
    .line 282
    invoke-virtual {p0, v1, v8}, Lvo3;->x(ILjava/lang/Object;)V

    .line 283
    .line 284
    .line 285
    goto/16 :goto_2

    .line 286
    .line 287
    :pswitch_10
    move-object v8, p1

    .line 288
    invoke-virtual {p0, v1, p2}, Lvo3;->b(ILjava/lang/Object;)Z

    .line 289
    .line 290
    .line 291
    move-result p1

    .line 292
    if-eqz p1, :cond_1

    .line 293
    .line 294
    sget-object p1, Lvq3;->c:Lc23;

    .line 295
    .line 296
    invoke-virtual {p1, p2, v9, v10}, Lc23;->o(Ljava/lang/Object;J)Z

    .line 297
    .line 298
    .line 299
    move-result v2

    .line 300
    invoke-virtual {p1, v8, v9, v10, v2}, Lc23;->l(Ljava/lang/Object;JZ)V

    .line 301
    .line 302
    .line 303
    invoke-virtual {p0, v1, v8}, Lvo3;->x(ILjava/lang/Object;)V

    .line 304
    .line 305
    .line 306
    goto/16 :goto_2

    .line 307
    .line 308
    :pswitch_11
    move-object v8, p1

    .line 309
    invoke-virtual {p0, v1, p2}, Lvo3;->b(ILjava/lang/Object;)Z

    .line 310
    .line 311
    .line 312
    move-result p1

    .line 313
    if-eqz p1, :cond_1

    .line 314
    .line 315
    invoke-static {p2, v9, v10}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 316
    .line 317
    .line 318
    move-result p1

    .line 319
    invoke-static {v8, v9, v10, p1}, Lvq3;->f(Ljava/lang/Object;JI)V

    .line 320
    .line 321
    .line 322
    invoke-virtual {p0, v1, v8}, Lvo3;->x(ILjava/lang/Object;)V

    .line 323
    .line 324
    .line 325
    goto/16 :goto_2

    .line 326
    .line 327
    :pswitch_12
    move-object v8, p1

    .line 328
    invoke-virtual {p0, v1, p2}, Lvo3;->b(ILjava/lang/Object;)Z

    .line 329
    .line 330
    .line 331
    move-result p1

    .line 332
    if-eqz p1, :cond_1

    .line 333
    .line 334
    invoke-static {p2, v9, v10}, Lvq3;->b(Ljava/lang/Object;J)J

    .line 335
    .line 336
    .line 337
    move-result-wide v11

    .line 338
    sget-object p1, Lvq3;->c:Lc23;

    .line 339
    .line 340
    iget-object v7, p1, Lc23;->a:Lsun/misc/Unsafe;

    .line 341
    .line 342
    invoke-virtual/range {v7 .. v12}, Lsun/misc/Unsafe;->putLong(Ljava/lang/Object;JJ)V

    .line 343
    .line 344
    .line 345
    invoke-virtual {p0, v1, v8}, Lvo3;->x(ILjava/lang/Object;)V

    .line 346
    .line 347
    .line 348
    goto :goto_2

    .line 349
    :pswitch_13
    move-object v8, p1

    .line 350
    invoke-virtual {p0, v1, p2}, Lvo3;->b(ILjava/lang/Object;)Z

    .line 351
    .line 352
    .line 353
    move-result p1

    .line 354
    if-eqz p1, :cond_1

    .line 355
    .line 356
    invoke-static {p2, v9, v10}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 357
    .line 358
    .line 359
    move-result p1

    .line 360
    invoke-static {v8, v9, v10, p1}, Lvq3;->f(Ljava/lang/Object;JI)V

    .line 361
    .line 362
    .line 363
    invoke-virtual {p0, v1, v8}, Lvo3;->x(ILjava/lang/Object;)V

    .line 364
    .line 365
    .line 366
    goto :goto_2

    .line 367
    :pswitch_14
    move-object v8, p1

    .line 368
    invoke-virtual {p0, v1, p2}, Lvo3;->b(ILjava/lang/Object;)Z

    .line 369
    .line 370
    .line 371
    move-result p1

    .line 372
    if-eqz p1, :cond_1

    .line 373
    .line 374
    invoke-static {p2, v9, v10}, Lvq3;->b(Ljava/lang/Object;J)J

    .line 375
    .line 376
    .line 377
    move-result-wide v11

    .line 378
    sget-object p1, Lvq3;->c:Lc23;

    .line 379
    .line 380
    iget-object v7, p1, Lc23;->a:Lsun/misc/Unsafe;

    .line 381
    .line 382
    invoke-virtual/range {v7 .. v12}, Lsun/misc/Unsafe;->putLong(Ljava/lang/Object;JJ)V

    .line 383
    .line 384
    .line 385
    invoke-virtual {p0, v1, v8}, Lvo3;->x(ILjava/lang/Object;)V

    .line 386
    .line 387
    .line 388
    goto :goto_2

    .line 389
    :pswitch_15
    move-object v8, p1

    .line 390
    invoke-virtual {p0, v1, p2}, Lvo3;->b(ILjava/lang/Object;)Z

    .line 391
    .line 392
    .line 393
    move-result p1

    .line 394
    if-eqz p1, :cond_1

    .line 395
    .line 396
    invoke-static {p2, v9, v10}, Lvq3;->b(Ljava/lang/Object;J)J

    .line 397
    .line 398
    .line 399
    move-result-wide v11

    .line 400
    sget-object p1, Lvq3;->c:Lc23;

    .line 401
    .line 402
    iget-object v7, p1, Lc23;->a:Lsun/misc/Unsafe;

    .line 403
    .line 404
    invoke-virtual/range {v7 .. v12}, Lsun/misc/Unsafe;->putLong(Ljava/lang/Object;JJ)V

    .line 405
    .line 406
    .line 407
    invoke-virtual {p0, v1, v8}, Lvo3;->x(ILjava/lang/Object;)V

    .line 408
    .line 409
    .line 410
    goto :goto_2

    .line 411
    :pswitch_16
    move-object v8, p1

    .line 412
    invoke-virtual {p0, v1, p2}, Lvo3;->b(ILjava/lang/Object;)Z

    .line 413
    .line 414
    .line 415
    move-result p1

    .line 416
    if-eqz p1, :cond_1

    .line 417
    .line 418
    sget-object p1, Lvq3;->c:Lc23;

    .line 419
    .line 420
    invoke-virtual {p1, p2, v9, v10}, Lc23;->k(Ljava/lang/Object;J)F

    .line 421
    .line 422
    .line 423
    move-result v2

    .line 424
    invoke-virtual {p1, v8, v9, v10, v2}, Lc23;->n(Ljava/lang/Object;JF)V

    .line 425
    .line 426
    .line 427
    invoke-virtual {p0, v1, v8}, Lvo3;->x(ILjava/lang/Object;)V

    .line 428
    .line 429
    .line 430
    goto :goto_2

    .line 431
    :pswitch_17
    move-object v8, p1

    .line 432
    invoke-virtual {p0, v1, p2}, Lvo3;->b(ILjava/lang/Object;)Z

    .line 433
    .line 434
    .line 435
    move-result p1

    .line 436
    if-eqz p1, :cond_1

    .line 437
    .line 438
    sget-object v7, Lvq3;->c:Lc23;

    .line 439
    .line 440
    invoke-virtual {v7, p2, v9, v10}, Lc23;->j(Ljava/lang/Object;J)D

    .line 441
    .line 442
    .line 443
    move-result-wide v11

    .line 444
    invoke-virtual/range {v7 .. v12}, Lc23;->m(Ljava/lang/Object;JD)V

    .line 445
    .line 446
    .line 447
    invoke-virtual {p0, v1, v8}, Lvo3;->x(ILjava/lang/Object;)V

    .line 448
    .line 449
    .line 450
    :cond_1
    :goto_2
    add-int/lit8 v1, v1, 0x3

    .line 451
    .line 452
    move-object p1, v8

    .line 453
    goto/16 :goto_0

    .line 454
    .line 455
    :cond_2
    move-object v8, p1

    .line 456
    sget-object p1, Llp3;->a:Ljava/lang/Class;

    .line 457
    .line 458
    iget-object p0, p0, Lvo3;->j:Liq3;

    .line 459
    .line 460
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 461
    .line 462
    .line 463
    move-object p1, v8

    .line 464
    check-cast p1, Lvm3;

    .line 465
    .line 466
    iget-object p0, p1, Lvm3;->zzc:Lgq3;

    .line 467
    .line 468
    check-cast p2, Lvm3;

    .line 469
    .line 470
    iget-object p2, p2, Lvm3;->zzc:Lgq3;

    .line 471
    .line 472
    sget-object v1, Lgq3;->e:Lgq3;

    .line 473
    .line 474
    invoke-virtual {v1, p2}, Lgq3;->equals(Ljava/lang/Object;)Z

    .line 475
    .line 476
    .line 477
    move-result v2

    .line 478
    if-nez v2, :cond_5

    .line 479
    .line 480
    invoke-virtual {v1, p0}, Lgq3;->equals(Ljava/lang/Object;)Z

    .line 481
    .line 482
    .line 483
    move-result v2

    .line 484
    if-eqz v2, :cond_3

    .line 485
    .line 486
    iget v1, p0, Lgq3;->a:I

    .line 487
    .line 488
    iget v2, p2, Lgq3;->a:I

    .line 489
    .line 490
    add-int/2addr v1, v2

    .line 491
    iget-object v2, p0, Lgq3;->b:[I

    .line 492
    .line 493
    invoke-static {v2, v1}, Ljava/util/Arrays;->copyOf([II)[I

    .line 494
    .line 495
    .line 496
    move-result-object v2

    .line 497
    iget-object v3, p2, Lgq3;->b:[I

    .line 498
    .line 499
    iget v4, p0, Lgq3;->a:I

    .line 500
    .line 501
    iget v5, p2, Lgq3;->a:I

    .line 502
    .line 503
    invoke-static {v3, v0, v2, v4, v5}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 504
    .line 505
    .line 506
    iget-object v3, p0, Lgq3;->c:[Ljava/lang/Object;

    .line 507
    .line 508
    invoke-static {v3, v1}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 509
    .line 510
    .line 511
    move-result-object v3

    .line 512
    iget-object v4, p2, Lgq3;->c:[Ljava/lang/Object;

    .line 513
    .line 514
    iget p0, p0, Lgq3;->a:I

    .line 515
    .line 516
    iget p2, p2, Lgq3;->a:I

    .line 517
    .line 518
    invoke-static {v4, v0, v3, p0, p2}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 519
    .line 520
    .line 521
    new-instance p0, Lgq3;

    .line 522
    .line 523
    const/4 p2, 0x1

    .line 524
    invoke-direct {p0, v1, v2, v3, p2}, Lgq3;-><init>(I[I[Ljava/lang/Object;Z)V

    .line 525
    .line 526
    .line 527
    goto :goto_3

    .line 528
    :cond_3
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 529
    .line 530
    .line 531
    invoke-virtual {p2, v1}, Lgq3;->equals(Ljava/lang/Object;)Z

    .line 532
    .line 533
    .line 534
    move-result v1

    .line 535
    if-nez v1, :cond_5

    .line 536
    .line 537
    iget-boolean v1, p0, Lgq3;->d:Z

    .line 538
    .line 539
    if-eqz v1, :cond_4

    .line 540
    .line 541
    iget v1, p0, Lgq3;->a:I

    .line 542
    .line 543
    iget v2, p2, Lgq3;->a:I

    .line 544
    .line 545
    add-int/2addr v1, v2

    .line 546
    invoke-virtual {p0, v1}, Lgq3;->c(I)V

    .line 547
    .line 548
    .line 549
    iget-object v2, p2, Lgq3;->b:[I

    .line 550
    .line 551
    iget-object v3, p0, Lgq3;->b:[I

    .line 552
    .line 553
    iget v4, p0, Lgq3;->a:I

    .line 554
    .line 555
    iget v5, p2, Lgq3;->a:I

    .line 556
    .line 557
    invoke-static {v2, v0, v3, v4, v5}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 558
    .line 559
    .line 560
    iget-object v2, p2, Lgq3;->c:[Ljava/lang/Object;

    .line 561
    .line 562
    iget-object v3, p0, Lgq3;->c:[Ljava/lang/Object;

    .line 563
    .line 564
    iget v4, p0, Lgq3;->a:I

    .line 565
    .line 566
    iget p2, p2, Lgq3;->a:I

    .line 567
    .line 568
    invoke-static {v2, v0, v3, v4, p2}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 569
    .line 570
    .line 571
    iput v1, p0, Lgq3;->a:I

    .line 572
    .line 573
    goto :goto_3

    .line 574
    :cond_4
    invoke-static {}, Lw41;->l()V

    .line 575
    .line 576
    .line 577
    return-void

    .line 578
    :cond_5
    :goto_3
    iput-object p0, p1, Lvm3;->zzc:Lgq3;

    .line 579
    .line 580
    return-void

    .line 581
    :cond_6
    move-object v8, p1

    .line 582
    invoke-static {v8}, Ljava/lang/String;->valueOf(Ljava/lang/Object;)Ljava/lang/String;

    .line 583
    .line 584
    .line 585
    move-result-object p0

    .line 586
    const-string p1, "Mutating immutable message: "

    .line 587
    .line 588
    invoke-virtual {p1, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 589
    .line 590
    .line 591
    move-result-object p0

    .line 592
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 593
    .line 594
    .line 595
    return-void

    .line 596
    nop

    .line 597
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_17
        :pswitch_16
        :pswitch_15
        :pswitch_14
        :pswitch_13
        :pswitch_12
        :pswitch_11
        :pswitch_10
        :pswitch_f
        :pswitch_e
        :pswitch_d
        :pswitch_c
        :pswitch_b
        :pswitch_a
        :pswitch_9
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_3
        :pswitch_3
        :pswitch_3
        :pswitch_3
        :pswitch_3
        :pswitch_3
        :pswitch_3
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final j(Ljava/lang/Object;[BIILoz;)V
    .locals 7

    .line 1
    const/4 v5, 0x0

    .line 2
    move-object v0, p0

    .line 3
    move-object v1, p1

    .line 4
    move-object v2, p2

    .line 5
    move v3, p3

    .line 6
    move v4, p4

    .line 7
    move-object v6, p5

    .line 8
    invoke-virtual/range {v0 .. v6}, Lvo3;->f(Ljava/lang/Object;[BIIILoz;)I

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public final k(Ljava/lang/Object;)Z
    .locals 12

    .line 1
    const/4 v0, 0x0

    .line 2
    const v1, 0xfffff

    .line 3
    .line 4
    .line 5
    move v2, v0

    .line 6
    move v4, v2

    .line 7
    move v3, v1

    .line 8
    :goto_0
    iget v5, p0, Lvo3;->g:I

    .line 9
    .line 10
    const/4 v6, 0x1

    .line 11
    if-ge v2, v5, :cond_c

    .line 12
    .line 13
    iget-object v5, p0, Lvo3;->f:[I

    .line 14
    .line 15
    aget v5, v5, v2

    .line 16
    .line 17
    iget-object v7, p0, Lvo3;->a:[I

    .line 18
    .line 19
    aget v8, v7, v5

    .line 20
    .line 21
    invoke-virtual {p0, v5}, Lvo3;->p(I)I

    .line 22
    .line 23
    .line 24
    move-result v9

    .line 25
    add-int/lit8 v10, v5, 0x2

    .line 26
    .line 27
    aget v7, v7, v10

    .line 28
    .line 29
    and-int v10, v7, v1

    .line 30
    .line 31
    ushr-int/lit8 v7, v7, 0x14

    .line 32
    .line 33
    shl-int v7, v6, v7

    .line 34
    .line 35
    if-eq v10, v3, :cond_1

    .line 36
    .line 37
    if-eq v10, v1, :cond_0

    .line 38
    .line 39
    int-to-long v3, v10

    .line 40
    sget-object v11, Lvo3;->k:Lsun/misc/Unsafe;

    .line 41
    .line 42
    invoke-virtual {v11, p1, v3, v4}, Lsun/misc/Unsafe;->getInt(Ljava/lang/Object;J)I

    .line 43
    .line 44
    .line 45
    move-result v4

    .line 46
    :cond_0
    move v3, v10

    .line 47
    :cond_1
    const/high16 v10, 0x10000000

    .line 48
    .line 49
    and-int/2addr v10, v9

    .line 50
    if-eqz v10, :cond_4

    .line 51
    .line 52
    if-ne v3, v1, :cond_2

    .line 53
    .line 54
    invoke-virtual {p0, v5, p1}, Lvo3;->b(ILjava/lang/Object;)Z

    .line 55
    .line 56
    .line 57
    move-result v10

    .line 58
    goto :goto_1

    .line 59
    :cond_2
    and-int v10, v4, v7

    .line 60
    .line 61
    if-eqz v10, :cond_3

    .line 62
    .line 63
    move v10, v6

    .line 64
    goto :goto_1

    .line 65
    :cond_3
    move v10, v0

    .line 66
    :goto_1
    if-eqz v10, :cond_a

    .line 67
    .line 68
    :cond_4
    invoke-static {v9}, Lvo3;->o(I)I

    .line 69
    .line 70
    .line 71
    move-result v10

    .line 72
    const/16 v11, 0x9

    .line 73
    .line 74
    if-eq v10, v11, :cond_7

    .line 75
    .line 76
    const/16 v11, 0x11

    .line 77
    .line 78
    if-eq v10, v11, :cond_7

    .line 79
    .line 80
    const/16 v7, 0x1b

    .line 81
    .line 82
    if-eq v10, v7, :cond_6

    .line 83
    .line 84
    const/16 v7, 0x3c

    .line 85
    .line 86
    if-eq v10, v7, :cond_5

    .line 87
    .line 88
    const/16 v7, 0x44

    .line 89
    .line 90
    if-eq v10, v7, :cond_5

    .line 91
    .line 92
    const/16 v7, 0x31

    .line 93
    .line 94
    if-eq v10, v7, :cond_6

    .line 95
    .line 96
    const/16 v7, 0x32

    .line 97
    .line 98
    if-ne v10, v7, :cond_b

    .line 99
    .line 100
    and-int/2addr v9, v1

    .line 101
    int-to-long v7, v9

    .line 102
    invoke-static {p1, v7, v8}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 103
    .line 104
    .line 105
    move-result-object v7

    .line 106
    check-cast v7, Lgo3;

    .line 107
    .line 108
    invoke-virtual {v7}, Ljava/util/HashMap;->isEmpty()Z

    .line 109
    .line 110
    .line 111
    move-result v7

    .line 112
    if-nez v7, :cond_b

    .line 113
    .line 114
    div-int/lit8 v5, v5, 0x3

    .line 115
    .line 116
    iget-object p0, p0, Lvo3;->b:[Ljava/lang/Object;

    .line 117
    .line 118
    shl-int/2addr v5, v6

    .line 119
    aget-object p0, p0, v5

    .line 120
    .line 121
    invoke-static {p0}, Lc70;->e(Ljava/lang/Object;)Ljava/lang/ClassCastException;

    .line 122
    .line 123
    .line 124
    move-result-object p0

    .line 125
    throw p0

    .line 126
    :cond_5
    invoke-virtual {p0, p1, v8, v5}, Lvo3;->d(Ljava/lang/Object;II)Z

    .line 127
    .line 128
    .line 129
    move-result v6

    .line 130
    if-eqz v6, :cond_b

    .line 131
    .line 132
    invoke-virtual {p0, v5}, Lvo3;->r(I)Lvo3;

    .line 133
    .line 134
    .line 135
    move-result-object v5

    .line 136
    and-int/2addr v9, v1

    .line 137
    int-to-long v6, v9

    .line 138
    invoke-static {p1, v6, v7}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 139
    .line 140
    .line 141
    move-result-object v6

    .line 142
    invoke-virtual {v5, v6}, Lvo3;->k(Ljava/lang/Object;)Z

    .line 143
    .line 144
    .line 145
    move-result v5

    .line 146
    if-nez v5, :cond_b

    .line 147
    .line 148
    goto :goto_4

    .line 149
    :cond_6
    and-int/2addr v9, v1

    .line 150
    int-to-long v6, v9

    .line 151
    invoke-static {p1, v6, v7}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 152
    .line 153
    .line 154
    move-result-object v6

    .line 155
    check-cast v6, Ljava/util/List;

    .line 156
    .line 157
    invoke-interface {v6}, Ljava/util/List;->isEmpty()Z

    .line 158
    .line 159
    .line 160
    move-result v7

    .line 161
    if-nez v7, :cond_b

    .line 162
    .line 163
    invoke-virtual {p0, v5}, Lvo3;->r(I)Lvo3;

    .line 164
    .line 165
    .line 166
    move-result-object v5

    .line 167
    move v7, v0

    .line 168
    :goto_2
    invoke-interface {v6}, Ljava/util/List;->size()I

    .line 169
    .line 170
    .line 171
    move-result v8

    .line 172
    if-ge v7, v8, :cond_b

    .line 173
    .line 174
    invoke-interface {v6, v7}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 175
    .line 176
    .line 177
    move-result-object v8

    .line 178
    invoke-virtual {v5, v8}, Lvo3;->k(Ljava/lang/Object;)Z

    .line 179
    .line 180
    .line 181
    move-result v8

    .line 182
    if-eqz v8, :cond_a

    .line 183
    .line 184
    add-int/lit8 v7, v7, 0x1

    .line 185
    .line 186
    goto :goto_2

    .line 187
    :cond_7
    if-ne v3, v1, :cond_8

    .line 188
    .line 189
    invoke-virtual {p0, v5, p1}, Lvo3;->b(ILjava/lang/Object;)Z

    .line 190
    .line 191
    .line 192
    move-result v6

    .line 193
    goto :goto_3

    .line 194
    :cond_8
    and-int/2addr v7, v4

    .line 195
    if-nez v7, :cond_9

    .line 196
    .line 197
    move v6, v0

    .line 198
    :cond_9
    :goto_3
    if-eqz v6, :cond_b

    .line 199
    .line 200
    invoke-virtual {p0, v5}, Lvo3;->r(I)Lvo3;

    .line 201
    .line 202
    .line 203
    move-result-object v5

    .line 204
    and-int/2addr v9, v1

    .line 205
    int-to-long v6, v9

    .line 206
    invoke-static {p1, v6, v7}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 207
    .line 208
    .line 209
    move-result-object v6

    .line 210
    invoke-virtual {v5, v6}, Lvo3;->k(Ljava/lang/Object;)Z

    .line 211
    .line 212
    .line 213
    move-result v5

    .line 214
    if-nez v5, :cond_b

    .line 215
    .line 216
    :cond_a
    :goto_4
    return v0

    .line 217
    :cond_b
    add-int/lit8 v2, v2, 0x1

    .line 218
    .line 219
    goto/16 :goto_0

    .line 220
    .line 221
    :cond_c
    return v6
.end method

.method public final n(II)I
    .locals 5

    .line 1
    iget-object p0, p0, Lvo3;->a:[I

    .line 2
    .line 3
    array-length v0, p0

    .line 4
    div-int/lit8 v0, v0, 0x3

    .line 5
    .line 6
    const/4 v1, -0x1

    .line 7
    add-int/2addr v0, v1

    .line 8
    :goto_0
    if-gt p2, v0, :cond_2

    .line 9
    .line 10
    add-int v2, v0, p2

    .line 11
    .line 12
    ushr-int/lit8 v2, v2, 0x1

    .line 13
    .line 14
    mul-int/lit8 v3, v2, 0x3

    .line 15
    .line 16
    aget v4, p0, v3

    .line 17
    .line 18
    if-ne p1, v4, :cond_0

    .line 19
    .line 20
    return v3

    .line 21
    :cond_0
    if-ge p1, v4, :cond_1

    .line 22
    .line 23
    add-int/lit8 v0, v2, -0x1

    .line 24
    .line 25
    goto :goto_0

    .line 26
    :cond_1
    add-int/lit8 p2, v2, 0x1

    .line 27
    .line 28
    goto :goto_0

    .line 29
    :cond_2
    return v1
.end method

.method public final p(I)I
    .locals 0

    .line 1
    add-int/lit8 p1, p1, 0x1

    .line 2
    .line 3
    iget-object p0, p0, Lvo3;->a:[I

    .line 4
    .line 5
    aget p0, p0, p1

    .line 6
    .line 7
    return p0
.end method

.method public final q(I)V
    .locals 0

    .line 1
    div-int/lit8 p1, p1, 0x3

    .line 2
    .line 3
    shl-int/lit8 p1, p1, 0x1

    .line 4
    .line 5
    iget-object p0, p0, Lvo3;->b:[Ljava/lang/Object;

    .line 6
    .line 7
    add-int/lit8 p1, p1, 0x1

    .line 8
    .line 9
    aget-object p0, p0, p1

    .line 10
    .line 11
    if-nez p0, :cond_0

    .line 12
    .line 13
    return-void

    .line 14
    :cond_0
    invoke-static {}, Lkk;->a()V

    .line 15
    .line 16
    .line 17
    return-void
.end method

.method public final r(I)Lvo3;
    .locals 2

    .line 1
    div-int/lit8 p1, p1, 0x3

    .line 2
    .line 3
    shl-int/lit8 p1, p1, 0x1

    .line 4
    .line 5
    iget-object p0, p0, Lvo3;->b:[Ljava/lang/Object;

    .line 6
    .line 7
    aget-object v0, p0, p1

    .line 8
    .line 9
    check-cast v0, Lvo3;

    .line 10
    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    return-object v0

    .line 14
    :cond_0
    sget-object v0, Ldp3;->c:Ldp3;

    .line 15
    .line 16
    add-int/lit8 v1, p1, 0x1

    .line 17
    .line 18
    aget-object v1, p0, v1

    .line 19
    .line 20
    check-cast v1, Ljava/lang/Class;

    .line 21
    .line 22
    invoke-virtual {v0, v1}, Ldp3;->a(Ljava/lang/Class;)Lvo3;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    aput-object v0, p0, p1

    .line 27
    .line 28
    return-object v0
.end method

.method public final s(ILjava/lang/Object;)Ljava/lang/Object;
    .locals 3

    .line 1
    invoke-virtual {p0, p1}, Lvo3;->r(I)Lvo3;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {p0, p1}, Lvo3;->p(I)I

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    const v2, 0xfffff

    .line 10
    .line 11
    .line 12
    and-int/2addr v1, v2

    .line 13
    invoke-virtual {p0, p1, p2}, Lvo3;->b(ILjava/lang/Object;)Z

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    if-nez p0, :cond_0

    .line 18
    .line 19
    invoke-virtual {v0}, Lvo3;->g()Lvm3;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0

    .line 24
    :cond_0
    int-to-long p0, v1

    .line 25
    sget-object v1, Lvo3;->k:Lsun/misc/Unsafe;

    .line 26
    .line 27
    invoke-virtual {v1, p2, p0, p1}, Lsun/misc/Unsafe;->getObject(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    invoke-static {p0}, Lvo3;->c(Ljava/lang/Object;)Z

    .line 32
    .line 33
    .line 34
    move-result p1

    .line 35
    if-eqz p1, :cond_1

    .line 36
    .line 37
    return-object p0

    .line 38
    :cond_1
    invoke-virtual {v0}, Lvo3;->g()Lvm3;

    .line 39
    .line 40
    .line 41
    move-result-object p1

    .line 42
    if-eqz p0, :cond_2

    .line 43
    .line 44
    invoke-virtual {v0, p1, p0}, Lvo3;->i(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 45
    .line 46
    .line 47
    :cond_2
    return-object p1
.end method

.method public final t(Ljava/lang/Object;II)Ljava/lang/Object;
    .locals 1

    .line 1
    invoke-virtual {p0, p3}, Lvo3;->r(I)Lvo3;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {p0, p1, p2, p3}, Lvo3;->d(Ljava/lang/Object;II)Z

    .line 6
    .line 7
    .line 8
    move-result p2

    .line 9
    if-nez p2, :cond_0

    .line 10
    .line 11
    invoke-virtual {v0}, Lvo3;->g()Lvm3;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0

    .line 16
    :cond_0
    invoke-virtual {p0, p3}, Lvo3;->p(I)I

    .line 17
    .line 18
    .line 19
    move-result p0

    .line 20
    const p2, 0xfffff

    .line 21
    .line 22
    .line 23
    and-int/2addr p0, p2

    .line 24
    int-to-long p2, p0

    .line 25
    sget-object p0, Lvo3;->k:Lsun/misc/Unsafe;

    .line 26
    .line 27
    invoke-virtual {p0, p1, p2, p3}, Lsun/misc/Unsafe;->getObject(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    invoke-static {p0}, Lvo3;->c(Ljava/lang/Object;)Z

    .line 32
    .line 33
    .line 34
    move-result p1

    .line 35
    if-eqz p1, :cond_1

    .line 36
    .line 37
    return-object p0

    .line 38
    :cond_1
    invoke-virtual {v0}, Lvo3;->g()Lvm3;

    .line 39
    .line 40
    .line 41
    move-result-object p1

    .line 42
    if-eqz p0, :cond_2

    .line 43
    .line 44
    invoke-virtual {v0, p1, p0}, Lvo3;->i(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 45
    .line 46
    .line 47
    :cond_2
    return-object p1
.end method

.method public final v(ILjava/lang/Object;Ljava/lang/Object;)V
    .locals 5

    .line 1
    invoke-virtual {p0, p1, p3}, Lvo3;->b(ILjava/lang/Object;)Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    invoke-virtual {p0, p1}, Lvo3;->p(I)I

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    const v1, 0xfffff

    .line 13
    .line 14
    .line 15
    and-int/2addr v0, v1

    .line 16
    int-to-long v0, v0

    .line 17
    sget-object v2, Lvo3;->k:Lsun/misc/Unsafe;

    .line 18
    .line 19
    invoke-virtual {v2, p3, v0, v1}, Lsun/misc/Unsafe;->getObject(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object v3

    .line 23
    if-eqz v3, :cond_4

    .line 24
    .line 25
    invoke-virtual {p0, p1}, Lvo3;->r(I)Lvo3;

    .line 26
    .line 27
    .line 28
    move-result-object p3

    .line 29
    invoke-virtual {p0, p1, p2}, Lvo3;->b(ILjava/lang/Object;)Z

    .line 30
    .line 31
    .line 32
    move-result v4

    .line 33
    if-nez v4, :cond_2

    .line 34
    .line 35
    invoke-static {v3}, Lvo3;->c(Ljava/lang/Object;)Z

    .line 36
    .line 37
    .line 38
    move-result v4

    .line 39
    if-nez v4, :cond_1

    .line 40
    .line 41
    invoke-virtual {v2, p2, v0, v1, v3}, Lsun/misc/Unsafe;->putObject(Ljava/lang/Object;JLjava/lang/Object;)V

    .line 42
    .line 43
    .line 44
    goto :goto_0

    .line 45
    :cond_1
    invoke-virtual {p3}, Lvo3;->g()Lvm3;

    .line 46
    .line 47
    .line 48
    move-result-object v4

    .line 49
    invoke-virtual {p3, v4, v3}, Lvo3;->i(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 50
    .line 51
    .line 52
    invoke-virtual {v2, p2, v0, v1, v4}, Lsun/misc/Unsafe;->putObject(Ljava/lang/Object;JLjava/lang/Object;)V

    .line 53
    .line 54
    .line 55
    :goto_0
    invoke-virtual {p0, p1, p2}, Lvo3;->x(ILjava/lang/Object;)V

    .line 56
    .line 57
    .line 58
    return-void

    .line 59
    :cond_2
    invoke-virtual {v2, p2, v0, v1}, Lsun/misc/Unsafe;->getObject(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 60
    .line 61
    .line 62
    move-result-object p0

    .line 63
    invoke-static {p0}, Lvo3;->c(Ljava/lang/Object;)Z

    .line 64
    .line 65
    .line 66
    move-result p1

    .line 67
    if-nez p1, :cond_3

    .line 68
    .line 69
    invoke-virtual {p3}, Lvo3;->g()Lvm3;

    .line 70
    .line 71
    .line 72
    move-result-object p1

    .line 73
    invoke-virtual {p3, p1, p0}, Lvo3;->i(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 74
    .line 75
    .line 76
    invoke-virtual {v2, p2, v0, v1, p1}, Lsun/misc/Unsafe;->putObject(Ljava/lang/Object;JLjava/lang/Object;)V

    .line 77
    .line 78
    .line 79
    move-object p0, p1

    .line 80
    :cond_3
    invoke-virtual {p3, p0, v3}, Lvo3;->i(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 81
    .line 82
    .line 83
    return-void

    .line 84
    :cond_4
    iget-object p0, p0, Lvo3;->a:[I

    .line 85
    .line 86
    aget p0, p0, p1

    .line 87
    .line 88
    invoke-static {p0, p3}, Lyt2;->a(ILjava/lang/Object;)V

    .line 89
    .line 90
    .line 91
    return-void
.end method

.method public final w(ILjava/lang/Object;Ljava/lang/Object;)V
    .locals 7

    .line 1
    iget-object v0, p0, Lvo3;->a:[I

    .line 2
    .line 3
    aget v1, v0, p1

    .line 4
    .line 5
    invoke-virtual {p0, p3, v1, p1}, Lvo3;->d(Ljava/lang/Object;II)Z

    .line 6
    .line 7
    .line 8
    move-result v2

    .line 9
    if-nez v2, :cond_0

    .line 10
    .line 11
    return-void

    .line 12
    :cond_0
    invoke-virtual {p0, p1}, Lvo3;->p(I)I

    .line 13
    .line 14
    .line 15
    move-result v2

    .line 16
    const v3, 0xfffff

    .line 17
    .line 18
    .line 19
    and-int/2addr v2, v3

    .line 20
    int-to-long v4, v2

    .line 21
    sget-object v2, Lvo3;->k:Lsun/misc/Unsafe;

    .line 22
    .line 23
    invoke-virtual {v2, p3, v4, v5}, Lsun/misc/Unsafe;->getObject(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    move-result-object v6

    .line 27
    if-eqz v6, :cond_4

    .line 28
    .line 29
    invoke-virtual {p0, p1}, Lvo3;->r(I)Lvo3;

    .line 30
    .line 31
    .line 32
    move-result-object p3

    .line 33
    invoke-virtual {p0, p2, v1, p1}, Lvo3;->d(Ljava/lang/Object;II)Z

    .line 34
    .line 35
    .line 36
    move-result p0

    .line 37
    if-nez p0, :cond_2

    .line 38
    .line 39
    invoke-static {v6}, Lvo3;->c(Ljava/lang/Object;)Z

    .line 40
    .line 41
    .line 42
    move-result p0

    .line 43
    if-nez p0, :cond_1

    .line 44
    .line 45
    invoke-virtual {v2, p2, v4, v5, v6}, Lsun/misc/Unsafe;->putObject(Ljava/lang/Object;JLjava/lang/Object;)V

    .line 46
    .line 47
    .line 48
    goto :goto_0

    .line 49
    :cond_1
    invoke-virtual {p3}, Lvo3;->g()Lvm3;

    .line 50
    .line 51
    .line 52
    move-result-object p0

    .line 53
    invoke-virtual {p3, p0, v6}, Lvo3;->i(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 54
    .line 55
    .line 56
    invoke-virtual {v2, p2, v4, v5, p0}, Lsun/misc/Unsafe;->putObject(Ljava/lang/Object;JLjava/lang/Object;)V

    .line 57
    .line 58
    .line 59
    :goto_0
    add-int/lit8 p1, p1, 0x2

    .line 60
    .line 61
    aget p0, v0, p1

    .line 62
    .line 63
    and-int/2addr p0, v3

    .line 64
    int-to-long p0, p0

    .line 65
    invoke-static {p2, p0, p1, v1}, Lvq3;->f(Ljava/lang/Object;JI)V

    .line 66
    .line 67
    .line 68
    return-void

    .line 69
    :cond_2
    invoke-virtual {v2, p2, v4, v5}, Lsun/misc/Unsafe;->getObject(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 70
    .line 71
    .line 72
    move-result-object p0

    .line 73
    invoke-static {p0}, Lvo3;->c(Ljava/lang/Object;)Z

    .line 74
    .line 75
    .line 76
    move-result p1

    .line 77
    if-nez p1, :cond_3

    .line 78
    .line 79
    invoke-virtual {p3}, Lvo3;->g()Lvm3;

    .line 80
    .line 81
    .line 82
    move-result-object p1

    .line 83
    invoke-virtual {p3, p1, p0}, Lvo3;->i(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 84
    .line 85
    .line 86
    invoke-virtual {v2, p2, v4, v5, p1}, Lsun/misc/Unsafe;->putObject(Ljava/lang/Object;JLjava/lang/Object;)V

    .line 87
    .line 88
    .line 89
    move-object p0, p1

    .line 90
    :cond_3
    invoke-virtual {p3, p0, v6}, Lvo3;->i(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 91
    .line 92
    .line 93
    return-void

    .line 94
    :cond_4
    aget p0, v0, p1

    .line 95
    .line 96
    invoke-static {p0, p3}, Lyt2;->a(ILjava/lang/Object;)V

    .line 97
    .line 98
    .line 99
    return-void
.end method

.method public final x(ILjava/lang/Object;)V
    .locals 4

    .line 1
    add-int/lit8 p1, p1, 0x2

    .line 2
    .line 3
    iget-object p0, p0, Lvo3;->a:[I

    .line 4
    .line 5
    aget p0, p0, p1

    .line 6
    .line 7
    const p1, 0xfffff

    .line 8
    .line 9
    .line 10
    and-int/2addr p1, p0

    .line 11
    int-to-long v0, p1

    .line 12
    const-wide/32 v2, 0xfffff

    .line 13
    .line 14
    .line 15
    cmp-long p1, v0, v2

    .line 16
    .line 17
    if-nez p1, :cond_0

    .line 18
    .line 19
    return-void

    .line 20
    :cond_0
    ushr-int/lit8 p0, p0, 0x14

    .line 21
    .line 22
    invoke-static {p2, v0, v1}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 23
    .line 24
    .line 25
    move-result p1

    .line 26
    const/4 v2, 0x1

    .line 27
    shl-int/2addr v2, p0

    .line 28
    or-int/2addr p1, v2

    .line 29
    invoke-static {p2, v0, v1, p1}, Lvq3;->f(Ljava/lang/Object;JI)V

    .line 30
    .line 31
    .line 32
    return-void
.end method
