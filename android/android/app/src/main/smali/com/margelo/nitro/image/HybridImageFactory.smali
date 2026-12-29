.class public final Lcom/margelo/nitro/image/HybridImageFactory;
.super Lcom/margelo/nitro/image/HybridImageFactorySpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/image/HybridImageFactorySpec;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$loadFromEncodedBytes(Lcom/margelo/nitro/image/HybridImageFactory;[B)Lcom/margelo/nitro/image/HybridImageSpec;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/margelo/nitro/image/HybridImageFactory;->loadFromEncodedBytes([B)Lcom/margelo/nitro/image/HybridImageSpec;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$loadFromThumbHash(Lcom/margelo/nitro/image/HybridImageFactory;[B)Lcom/margelo/nitro/image/HybridImage;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/margelo/nitro/image/HybridImageFactory;->loadFromThumbHash([B)Lcom/margelo/nitro/image/HybridImage;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final loadFromEncodedBytes([B)Lcom/margelo/nitro/image/HybridImageSpec;
    .locals 1

    .line 1
    const/4 p0, 0x0

    .line 2
    array-length v0, p1

    .line 3
    invoke-static {p1, p0, v0}, Landroid/graphics/BitmapFactory;->decodeByteArray([BII)Landroid/graphics/Bitmap;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    new-instance p1, Lcom/margelo/nitro/image/HybridImage;

    .line 10
    .line 11
    invoke-direct {p1, p0}, Lcom/margelo/nitro/image/HybridImage;-><init>(Landroid/graphics/Bitmap;)V

    .line 12
    .line 13
    .line 14
    return-object p1

    .line 15
    :cond_0
    array-length p0, p1

    .line 16
    const-string p1, "Failed to decode EncodedImageData to an Image! (Bytes: "

    .line 17
    .line 18
    const-string v0, ")"

    .line 19
    .line 20
    invoke-static {p1, p0, v0}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    const/4 p0, 0x0

    .line 28
    return-object p0
.end method

.method private final loadFromThumbHash([B)Lcom/margelo/nitro/image/HybridImage;
    .locals 34

    .line 1
    const/4 v0, 0x0

    .line 2
    aget-byte v1, p1, v0

    .line 3
    .line 4
    and-int/lit16 v1, v1, 0xff

    .line 5
    .line 6
    const/4 v2, 0x1

    .line 7
    aget-byte v3, p1, v2

    .line 8
    .line 9
    and-int/lit16 v3, v3, 0xff

    .line 10
    .line 11
    shl-int/lit8 v3, v3, 0x8

    .line 12
    .line 13
    or-int/2addr v1, v3

    .line 14
    const/4 v3, 0x2

    .line 15
    aget-byte v4, p1, v3

    .line 16
    .line 17
    and-int/lit16 v4, v4, 0xff

    .line 18
    .line 19
    shl-int/lit8 v4, v4, 0x10

    .line 20
    .line 21
    or-int/2addr v1, v4

    .line 22
    const/4 v4, 0x3

    .line 23
    aget-byte v5, p1, v4

    .line 24
    .line 25
    and-int/lit16 v5, v5, 0xff

    .line 26
    .line 27
    const/4 v6, 0x4

    .line 28
    aget-byte v7, p1, v6

    .line 29
    .line 30
    and-int/lit16 v7, v7, 0xff

    .line 31
    .line 32
    shl-int/lit8 v7, v7, 0x8

    .line 33
    .line 34
    or-int/2addr v5, v7

    .line 35
    and-int/lit8 v7, v1, 0x3f

    .line 36
    .line 37
    int-to-float v7, v7

    .line 38
    const/high16 v8, 0x427c0000    # 63.0f

    .line 39
    .line 40
    div-float/2addr v7, v8

    .line 41
    shr-int/lit8 v9, v1, 0x6

    .line 42
    .line 43
    and-int/lit8 v9, v9, 0x3f

    .line 44
    .line 45
    int-to-float v9, v9

    .line 46
    const/high16 v10, 0x41fc0000    # 31.5f

    .line 47
    .line 48
    div-float/2addr v9, v10

    .line 49
    const/high16 v11, 0x3f800000    # 1.0f

    .line 50
    .line 51
    sub-float/2addr v9, v11

    .line 52
    shr-int/lit8 v12, v1, 0xc

    .line 53
    .line 54
    and-int/lit8 v12, v12, 0x3f

    .line 55
    .line 56
    int-to-float v12, v12

    .line 57
    div-float/2addr v12, v10

    .line 58
    sub-float/2addr v12, v11

    .line 59
    shr-int/lit8 v10, v1, 0x12

    .line 60
    .line 61
    and-int/lit8 v10, v10, 0x1f

    .line 62
    .line 63
    int-to-float v10, v10

    .line 64
    const/high16 v13, 0x41f80000    # 31.0f

    .line 65
    .line 66
    div-float/2addr v10, v13

    .line 67
    shr-int/lit8 v1, v1, 0x17

    .line 68
    .line 69
    if-eqz v1, :cond_0

    .line 70
    .line 71
    move v1, v2

    .line 72
    goto :goto_0

    .line 73
    :cond_0
    move v1, v0

    .line 74
    :goto_0
    shr-int/lit8 v13, v5, 0x3

    .line 75
    .line 76
    and-int/lit8 v13, v13, 0x3f

    .line 77
    .line 78
    int-to-float v13, v13

    .line 79
    div-float/2addr v13, v8

    .line 80
    shr-int/lit8 v14, v5, 0x9

    .line 81
    .line 82
    and-int/lit8 v14, v14, 0x3f

    .line 83
    .line 84
    int-to-float v14, v14

    .line 85
    div-float/2addr v14, v8

    .line 86
    shr-int/lit8 v8, v5, 0xf

    .line 87
    .line 88
    if-eqz v8, :cond_1

    .line 89
    .line 90
    move v8, v2

    .line 91
    goto :goto_1

    .line 92
    :cond_1
    move v8, v0

    .line 93
    :goto_1
    const/4 v15, 0x7

    .line 94
    move/from16 p0, v2

    .line 95
    .line 96
    const/4 v2, 0x5

    .line 97
    if-eqz v8, :cond_3

    .line 98
    .line 99
    move/from16 v17, v3

    .line 100
    .line 101
    if-eqz v1, :cond_2

    .line 102
    .line 103
    move v3, v2

    .line 104
    goto :goto_2

    .line 105
    :cond_2
    move v3, v15

    .line 106
    goto :goto_2

    .line 107
    :cond_3
    and-int/lit8 v16, v5, 0x7

    .line 108
    .line 109
    move/from16 v17, v3

    .line 110
    .line 111
    move/from16 v3, v16

    .line 112
    .line 113
    :goto_2
    invoke-static {v4, v3}, Ljava/lang/Math;->max(II)I

    .line 114
    .line 115
    .line 116
    move-result v3

    .line 117
    if-eqz v8, :cond_4

    .line 118
    .line 119
    and-int/2addr v5, v15

    .line 120
    goto :goto_3

    .line 121
    :cond_4
    if-eqz v1, :cond_5

    .line 122
    .line 123
    move v5, v2

    .line 124
    goto :goto_3

    .line 125
    :cond_5
    move v5, v15

    .line 126
    :goto_3
    invoke-static {v4, v5}, Ljava/lang/Math;->max(II)I

    .line 127
    .line 128
    .line 129
    move-result v5

    .line 130
    const/high16 v8, 0x41700000    # 15.0f

    .line 131
    .line 132
    if-eqz v1, :cond_6

    .line 133
    .line 134
    aget-byte v16, p1, v2

    .line 135
    .line 136
    move/from16 v18, v6

    .line 137
    .line 138
    and-int/lit8 v6, v16, 0xf

    .line 139
    .line 140
    int-to-float v6, v6

    .line 141
    div-float/2addr v6, v8

    .line 142
    goto :goto_4

    .line 143
    :cond_6
    move/from16 v18, v6

    .line 144
    .line 145
    move v6, v11

    .line 146
    :goto_4
    aget-byte v16, p1, v2

    .line 147
    .line 148
    shr-int/lit8 v16, v16, 0x4

    .line 149
    .line 150
    move/from16 v19, v8

    .line 151
    .line 152
    and-int/lit8 v8, v16, 0xf

    .line 153
    .line 154
    int-to-float v8, v8

    .line 155
    div-float v8, v8, v19

    .line 156
    .line 157
    if-eqz v1, :cond_7

    .line 158
    .line 159
    const/16 v16, 0x6

    .line 160
    .line 161
    goto :goto_5

    .line 162
    :cond_7
    move/from16 v16, v2

    .line 163
    .line 164
    :goto_5
    move/from16 v19, v15

    .line 165
    .line 166
    move v15, v0

    .line 167
    :goto_6
    if-ge v15, v5, :cond_a

    .line 168
    .line 169
    if-lez v15, :cond_8

    .line 170
    .line 171
    const/16 v20, 0x0

    .line 172
    .line 173
    goto :goto_7

    .line 174
    :cond_8
    move/from16 v20, p0

    .line 175
    .line 176
    :goto_7
    move/from16 v21, v11

    .line 177
    .line 178
    :goto_8
    mul-int v11, v20, v5

    .line 179
    .line 180
    sub-int v22, v5, v15

    .line 181
    .line 182
    mul-int v2, v22, v3

    .line 183
    .line 184
    if-ge v11, v2, :cond_9

    .line 185
    .line 186
    add-int/lit8 v0, v0, 0x1

    .line 187
    .line 188
    add-int/lit8 v20, v20, 0x1

    .line 189
    .line 190
    goto :goto_8

    .line 191
    :cond_9
    add-int/lit8 v15, v15, 0x1

    .line 192
    .line 193
    move/from16 v11, v21

    .line 194
    .line 195
    goto :goto_6

    .line 196
    :cond_a
    move/from16 v21, v11

    .line 197
    .line 198
    new-array v2, v0, [F

    .line 199
    .line 200
    const/4 v11, 0x0

    .line 201
    const/4 v15, 0x0

    .line 202
    :goto_9
    if-ge v11, v4, :cond_d

    .line 203
    .line 204
    if-lez v11, :cond_b

    .line 205
    .line 206
    const/16 v20, 0x0

    .line 207
    .line 208
    goto :goto_a

    .line 209
    :cond_b
    move/from16 v20, p0

    .line 210
    .line 211
    :goto_a
    move/from16 v22, v4

    .line 212
    .line 213
    mul-int/lit8 v4, v20, 0x3

    .line 214
    .line 215
    rsub-int/lit8 v24, v11, 0x3

    .line 216
    .line 217
    move/from16 v25, v1

    .line 218
    .line 219
    mul-int/lit8 v1, v24, 0x3

    .line 220
    .line 221
    if-ge v4, v1, :cond_c

    .line 222
    .line 223
    add-int/lit8 v15, v15, 0x1

    .line 224
    .line 225
    add-int/lit8 v20, v20, 0x1

    .line 226
    .line 227
    move/from16 v4, v22

    .line 228
    .line 229
    move/from16 v1, v25

    .line 230
    .line 231
    goto :goto_a

    .line 232
    :cond_c
    add-int/lit8 v11, v11, 0x1

    .line 233
    .line 234
    move/from16 v4, v22

    .line 235
    .line 236
    move/from16 v1, v25

    .line 237
    .line 238
    goto :goto_9

    .line 239
    :cond_d
    move/from16 v25, v1

    .line 240
    .line 241
    move/from16 v22, v4

    .line 242
    .line 243
    new-array v1, v15, [F

    .line 244
    .line 245
    move-object/from16 v20, v1

    .line 246
    .line 247
    move/from16 v1, v22

    .line 248
    .line 249
    const/4 v4, 0x0

    .line 250
    const/4 v11, 0x0

    .line 251
    :goto_b
    if-ge v4, v1, :cond_10

    .line 252
    .line 253
    if-lez v4, :cond_e

    .line 254
    .line 255
    const/16 v22, 0x0

    .line 256
    .line 257
    goto :goto_c

    .line 258
    :cond_e
    move/from16 v22, p0

    .line 259
    .line 260
    :goto_c
    move/from16 v24, v22

    .line 261
    .line 262
    :goto_d
    move/from16 v22, v1

    .line 263
    .line 264
    mul-int/lit8 v1, v24, 0x3

    .line 265
    .line 266
    rsub-int/lit8 v26, v4, 0x3

    .line 267
    .line 268
    move-object/from16 v27, v2

    .line 269
    .line 270
    mul-int/lit8 v2, v26, 0x3

    .line 271
    .line 272
    if-ge v1, v2, :cond_f

    .line 273
    .line 274
    add-int/lit8 v11, v11, 0x1

    .line 275
    .line 276
    add-int/lit8 v24, v24, 0x1

    .line 277
    .line 278
    move-object/from16 v2, v27

    .line 279
    .line 280
    const/4 v1, 0x3

    .line 281
    goto :goto_d

    .line 282
    :cond_f
    add-int/lit8 v4, v4, 0x1

    .line 283
    .line 284
    move-object/from16 v2, v27

    .line 285
    .line 286
    const/4 v1, 0x3

    .line 287
    goto :goto_b

    .line 288
    :cond_10
    move-object/from16 v27, v2

    .line 289
    .line 290
    new-array v1, v11, [F

    .line 291
    .line 292
    const/4 v2, 0x0

    .line 293
    const/4 v4, 0x0

    .line 294
    :goto_e
    const/high16 v24, 0x40f00000    # 7.5f

    .line 295
    .line 296
    if-ge v2, v0, :cond_11

    .line 297
    .line 298
    shr-int/lit8 v26, v4, 0x1

    .line 299
    .line 300
    add-int v26, v16, v26

    .line 301
    .line 302
    aget-byte v26, p1, v26

    .line 303
    .line 304
    and-int/lit8 v28, v4, 0x1

    .line 305
    .line 306
    shl-int/lit8 v28, v28, 0x2

    .line 307
    .line 308
    shr-int v26, v26, v28

    .line 309
    .line 310
    move/from16 v28, v0

    .line 311
    .line 312
    and-int/lit8 v0, v26, 0xf

    .line 313
    .line 314
    int-to-float v0, v0

    .line 315
    div-float v0, v0, v24

    .line 316
    .line 317
    sub-float v0, v0, v21

    .line 318
    .line 319
    mul-float/2addr v0, v10

    .line 320
    aput v0, v27, v2

    .line 321
    .line 322
    add-int/lit8 v4, v4, 0x1

    .line 323
    .line 324
    add-int/lit8 v2, v2, 0x1

    .line 325
    .line 326
    move/from16 v0, v28

    .line 327
    .line 328
    goto :goto_e

    .line 329
    :cond_11
    const/high16 v0, 0x3fa00000    # 1.25f

    .line 330
    .line 331
    mul-float/2addr v13, v0

    .line 332
    const/4 v2, 0x0

    .line 333
    :goto_f
    if-ge v2, v15, :cond_12

    .line 334
    .line 335
    shr-int/lit8 v10, v4, 0x1

    .line 336
    .line 337
    add-int v10, v16, v10

    .line 338
    .line 339
    aget-byte v10, p1, v10

    .line 340
    .line 341
    and-int/lit8 v26, v4, 0x1

    .line 342
    .line 343
    shl-int/lit8 v26, v26, 0x2

    .line 344
    .line 345
    shr-int v10, v10, v26

    .line 346
    .line 347
    and-int/lit8 v10, v10, 0xf

    .line 348
    .line 349
    int-to-float v10, v10

    .line 350
    div-float v10, v10, v24

    .line 351
    .line 352
    sub-float v10, v10, v21

    .line 353
    .line 354
    mul-float/2addr v10, v13

    .line 355
    aput v10, v20, v2

    .line 356
    .line 357
    add-int/lit8 v4, v4, 0x1

    .line 358
    .line 359
    add-int/lit8 v2, v2, 0x1

    .line 360
    .line 361
    goto :goto_f

    .line 362
    :cond_12
    mul-float/2addr v14, v0

    .line 363
    const/4 v0, 0x0

    .line 364
    :goto_10
    if-ge v0, v11, :cond_13

    .line 365
    .line 366
    shr-int/lit8 v2, v4, 0x1

    .line 367
    .line 368
    add-int v2, v16, v2

    .line 369
    .line 370
    aget-byte v2, p1, v2

    .line 371
    .line 372
    and-int/lit8 v10, v4, 0x1

    .line 373
    .line 374
    shl-int/lit8 v10, v10, 0x2

    .line 375
    .line 376
    shr-int/2addr v2, v10

    .line 377
    and-int/lit8 v2, v2, 0xf

    .line 378
    .line 379
    int-to-float v2, v2

    .line 380
    div-float v2, v2, v24

    .line 381
    .line 382
    sub-float v2, v2, v21

    .line 383
    .line 384
    mul-float/2addr v2, v14

    .line 385
    aput v2, v1, v0

    .line 386
    .line 387
    add-int/lit8 v4, v4, 0x1

    .line 388
    .line 389
    add-int/lit8 v0, v0, 0x1

    .line 390
    .line 391
    goto :goto_10

    .line 392
    :cond_13
    if-eqz v25, :cond_18

    .line 393
    .line 394
    const/4 v0, 0x0

    .line 395
    const/4 v2, 0x0

    .line 396
    :goto_11
    const/4 v10, 0x5

    .line 397
    if-ge v0, v10, :cond_16

    .line 398
    .line 399
    if-lez v0, :cond_14

    .line 400
    .line 401
    const/4 v11, 0x0

    .line 402
    goto :goto_12

    .line 403
    :cond_14
    move/from16 v11, p0

    .line 404
    .line 405
    :goto_12
    mul-int/lit8 v13, v11, 0x5

    .line 406
    .line 407
    rsub-int/lit8 v14, v0, 0x5

    .line 408
    .line 409
    mul-int/2addr v14, v10

    .line 410
    if-ge v13, v14, :cond_15

    .line 411
    .line 412
    add-int/lit8 v2, v2, 0x1

    .line 413
    .line 414
    add-int/lit8 v11, v11, 0x1

    .line 415
    .line 416
    const/4 v10, 0x5

    .line 417
    goto :goto_12

    .line 418
    :cond_15
    add-int/lit8 v0, v0, 0x1

    .line 419
    .line 420
    goto :goto_11

    .line 421
    :cond_16
    new-array v0, v2, [F

    .line 422
    .line 423
    const/4 v2, 0x0

    .line 424
    :goto_13
    array-length v10, v0

    .line 425
    if-ge v2, v10, :cond_17

    .line 426
    .line 427
    shr-int/lit8 v10, v4, 0x1

    .line 428
    .line 429
    add-int v10, v16, v10

    .line 430
    .line 431
    aget-byte v10, p1, v10

    .line 432
    .line 433
    and-int/lit8 v11, v4, 0x1

    .line 434
    .line 435
    shl-int/lit8 v11, v11, 0x2

    .line 436
    .line 437
    shr-int/2addr v10, v11

    .line 438
    and-int/lit8 v10, v10, 0xf

    .line 439
    .line 440
    int-to-float v10, v10

    .line 441
    div-float v10, v10, v24

    .line 442
    .line 443
    sub-float v10, v10, v21

    .line 444
    .line 445
    mul-float/2addr v10, v8

    .line 446
    aput v10, v0, v2

    .line 447
    .line 448
    add-int/lit8 v4, v4, 0x1

    .line 449
    .line 450
    add-int/lit8 v2, v2, 0x1

    .line 451
    .line 452
    goto :goto_13

    .line 453
    :cond_17
    :goto_14
    const/16 v22, 0x3

    .line 454
    .line 455
    goto :goto_15

    .line 456
    :cond_18
    const/4 v0, 0x0

    .line 457
    goto :goto_14

    .line 458
    :goto_15
    aget-byte v2, p1, v22

    .line 459
    .line 460
    aget-byte v4, p1, v17

    .line 461
    .line 462
    and-int/lit16 v4, v4, 0x80

    .line 463
    .line 464
    if-eqz v4, :cond_19

    .line 465
    .line 466
    move/from16 v4, p0

    .line 467
    .line 468
    goto :goto_16

    .line 469
    :cond_19
    const/4 v4, 0x0

    .line 470
    :goto_16
    aget-byte v8, p1, v18

    .line 471
    .line 472
    and-int/lit16 v8, v8, 0x80

    .line 473
    .line 474
    if-eqz v8, :cond_1a

    .line 475
    .line 476
    move/from16 v8, p0

    .line 477
    .line 478
    goto :goto_17

    .line 479
    :cond_1a
    const/4 v8, 0x0

    .line 480
    :goto_17
    if-eqz v8, :cond_1c

    .line 481
    .line 482
    if-eqz v4, :cond_1b

    .line 483
    .line 484
    const/4 v10, 0x5

    .line 485
    goto :goto_18

    .line 486
    :cond_1b
    move/from16 v10, v19

    .line 487
    .line 488
    goto :goto_18

    .line 489
    :cond_1c
    and-int/lit8 v10, v2, 0x7

    .line 490
    .line 491
    :goto_18
    if-eqz v8, :cond_1d

    .line 492
    .line 493
    and-int/lit8 v15, v2, 0x7

    .line 494
    .line 495
    goto :goto_19

    .line 496
    :cond_1d
    if-eqz v4, :cond_1e

    .line 497
    .line 498
    const/4 v15, 0x5

    .line 499
    goto :goto_19

    .line 500
    :cond_1e
    move/from16 v15, v19

    .line 501
    .line 502
    :goto_19
    int-to-float v2, v10

    .line 503
    int-to-float v4, v15

    .line 504
    div-float/2addr v2, v4

    .line 505
    cmpl-float v4, v2, v21

    .line 506
    .line 507
    const/high16 v8, 0x42000000    # 32.0f

    .line 508
    .line 509
    if-lez v4, :cond_1f

    .line 510
    .line 511
    move v10, v8

    .line 512
    goto :goto_1a

    .line 513
    :cond_1f
    mul-float v10, v2, v8

    .line 514
    .line 515
    :goto_1a
    invoke-static {v10}, Ljava/lang/Math;->round(F)I

    .line 516
    .line 517
    .line 518
    move-result v10

    .line 519
    if-lez v4, :cond_20

    .line 520
    .line 521
    div-float/2addr v8, v2

    .line 522
    :cond_20
    invoke-static {v8}, Ljava/lang/Math;->round(F)I

    .line 523
    .line 524
    .line 525
    move-result v2

    .line 526
    mul-int v4, v10, v2

    .line 527
    .line 528
    shl-int/lit8 v4, v4, 0x2

    .line 529
    .line 530
    new-array v4, v4, [B

    .line 531
    .line 532
    if-eqz v25, :cond_21

    .line 533
    .line 534
    const/4 v8, 0x5

    .line 535
    goto :goto_1b

    .line 536
    :cond_21
    const/4 v8, 0x3

    .line 537
    :goto_1b
    invoke-static {v3, v8}, Ljava/lang/Math;->max(II)I

    .line 538
    .line 539
    .line 540
    move-result v8

    .line 541
    if-eqz v25, :cond_22

    .line 542
    .line 543
    const/4 v11, 0x5

    .line 544
    goto :goto_1c

    .line 545
    :cond_22
    const/4 v11, 0x3

    .line 546
    :goto_1c
    invoke-static {v5, v11}, Ljava/lang/Math;->max(II)I

    .line 547
    .line 548
    .line 549
    move-result v11

    .line 550
    new-array v13, v8, [F

    .line 551
    .line 552
    new-array v14, v11, [F

    .line 553
    .line 554
    const/4 v15, 0x0

    .line 555
    const/16 v16, 0x0

    .line 556
    .line 557
    :goto_1d
    if-ge v15, v2, :cond_2f

    .line 558
    .line 559
    move-object/from16 v17, v0

    .line 560
    .line 561
    const/4 v0, 0x0

    .line 562
    :goto_1e
    if-ge v0, v10, :cond_2e

    .line 563
    .line 564
    move-object/from16 v18, v1

    .line 565
    .line 566
    const/4 v1, 0x0

    .line 567
    :goto_1f
    const/high16 v19, 0x3f000000    # 0.5f

    .line 568
    .line 569
    const-wide v28, 0x400921fb54442d18L    # Math.PI

    .line 570
    .line 571
    .line 572
    .line 573
    .line 574
    move/from16 v24, v3

    .line 575
    .line 576
    move-object/from16 v26, v4

    .line 577
    .line 578
    if-ge v1, v8, :cond_23

    .line 579
    .line 580
    int-to-double v3, v10

    .line 581
    div-double v28, v28, v3

    .line 582
    .line 583
    int-to-float v3, v0

    .line 584
    add-float v3, v3, v19

    .line 585
    .line 586
    float-to-double v3, v3

    .line 587
    mul-double v28, v28, v3

    .line 588
    .line 589
    int-to-double v3, v1

    .line 590
    mul-double v28, v28, v3

    .line 591
    .line 592
    invoke-static/range {v28 .. v29}, Ljava/lang/Math;->cos(D)D

    .line 593
    .line 594
    .line 595
    move-result-wide v3

    .line 596
    double-to-float v3, v3

    .line 597
    aput v3, v13, v1

    .line 598
    .line 599
    add-int/lit8 v1, v1, 0x1

    .line 600
    .line 601
    move/from16 v3, v24

    .line 602
    .line 603
    move-object/from16 v4, v26

    .line 604
    .line 605
    goto :goto_1f

    .line 606
    :cond_23
    const/4 v1, 0x0

    .line 607
    :goto_20
    if-ge v1, v11, :cond_24

    .line 608
    .line 609
    int-to-double v3, v2

    .line 610
    div-double v3, v28, v3

    .line 611
    .line 612
    move/from16 p1, v0

    .line 613
    .line 614
    int-to-float v0, v15

    .line 615
    add-float v0, v0, v19

    .line 616
    .line 617
    move-wide/from16 v30, v3

    .line 618
    .line 619
    float-to-double v3, v0

    .line 620
    mul-double v3, v3, v30

    .line 621
    .line 622
    move-wide/from16 v30, v3

    .line 623
    .line 624
    int-to-double v3, v1

    .line 625
    mul-double v3, v3, v30

    .line 626
    .line 627
    invoke-static {v3, v4}, Ljava/lang/Math;->cos(D)D

    .line 628
    .line 629
    .line 630
    move-result-wide v3

    .line 631
    double-to-float v0, v3

    .line 632
    aput v0, v14, v1

    .line 633
    .line 634
    add-int/lit8 v1, v1, 0x1

    .line 635
    .line 636
    move/from16 v0, p1

    .line 637
    .line 638
    goto :goto_20

    .line 639
    :cond_24
    move/from16 p1, v0

    .line 640
    .line 641
    move v1, v7

    .line 642
    const/4 v0, 0x0

    .line 643
    const/4 v3, 0x0

    .line 644
    :goto_21
    const/high16 v4, 0x40000000    # 2.0f

    .line 645
    .line 646
    if-ge v0, v5, :cond_27

    .line 647
    .line 648
    aget v19, v14, v0

    .line 649
    .line 650
    mul-float v19, v19, v4

    .line 651
    .line 652
    if-lez v0, :cond_25

    .line 653
    .line 654
    const/4 v4, 0x0

    .line 655
    goto :goto_22

    .line 656
    :cond_25
    move/from16 v4, p0

    .line 657
    .line 658
    :goto_22
    move/from16 v28, v0

    .line 659
    .line 660
    :goto_23
    mul-int v0, v4, v5

    .line 661
    .line 662
    sub-int v29, v5, v28

    .line 663
    .line 664
    move/from16 v30, v1

    .line 665
    .line 666
    mul-int v1, v29, v24

    .line 667
    .line 668
    if-ge v0, v1, :cond_26

    .line 669
    .line 670
    aget v0, v27, v3

    .line 671
    .line 672
    aget v1, v13, v4

    .line 673
    .line 674
    mul-float/2addr v0, v1

    .line 675
    mul-float v0, v0, v19

    .line 676
    .line 677
    add-float v1, v0, v30

    .line 678
    .line 679
    add-int/lit8 v4, v4, 0x1

    .line 680
    .line 681
    add-int/lit8 v3, v3, 0x1

    .line 682
    .line 683
    goto :goto_23

    .line 684
    :cond_26
    add-int/lit8 v0, v28, 0x1

    .line 685
    .line 686
    move/from16 v1, v30

    .line 687
    .line 688
    goto :goto_21

    .line 689
    :cond_27
    move/from16 v28, v4

    .line 690
    .line 691
    move v3, v9

    .line 692
    move/from16 v19, v12

    .line 693
    .line 694
    const/4 v0, 0x0

    .line 695
    const/16 v22, 0x0

    .line 696
    .line 697
    :goto_24
    const/4 v4, 0x3

    .line 698
    if-ge v0, v4, :cond_2a

    .line 699
    .line 700
    aget v29, v14, v0

    .line 701
    .line 702
    mul-float v29, v29, v28

    .line 703
    .line 704
    if-lez v0, :cond_28

    .line 705
    .line 706
    const/16 v30, 0x0

    .line 707
    .line 708
    goto :goto_25

    .line 709
    :cond_28
    move/from16 v30, p0

    .line 710
    .line 711
    :goto_25
    move/from16 v4, v30

    .line 712
    .line 713
    :goto_26
    move/from16 v31, v0

    .line 714
    .line 715
    rsub-int/lit8 v0, v31, 0x3

    .line 716
    .line 717
    if-ge v4, v0, :cond_29

    .line 718
    .line 719
    aget v0, v13, v4

    .line 720
    .line 721
    mul-float v0, v0, v29

    .line 722
    .line 723
    aget v32, v20, v22

    .line 724
    .line 725
    mul-float v32, v32, v0

    .line 726
    .line 727
    add-float v3, v32, v3

    .line 728
    .line 729
    aget v32, v18, v22

    .line 730
    .line 731
    mul-float v32, v32, v0

    .line 732
    .line 733
    add-float v19, v32, v19

    .line 734
    .line 735
    add-int/lit8 v4, v4, 0x1

    .line 736
    .line 737
    add-int/lit8 v22, v22, 0x1

    .line 738
    .line 739
    move/from16 v0, v31

    .line 740
    .line 741
    goto :goto_26

    .line 742
    :cond_29
    add-int/lit8 v0, v31, 0x1

    .line 743
    .line 744
    goto :goto_24

    .line 745
    :cond_2a
    move/from16 v23, v1

    .line 746
    .line 747
    move v4, v6

    .line 748
    if-eqz v25, :cond_2d

    .line 749
    .line 750
    const/4 v0, 0x0

    .line 751
    const/16 v22, 0x0

    .line 752
    .line 753
    :goto_27
    const/4 v1, 0x5

    .line 754
    if-ge v0, v1, :cond_2d

    .line 755
    .line 756
    aget v29, v14, v0

    .line 757
    .line 758
    mul-float v29, v29, v28

    .line 759
    .line 760
    if-lez v0, :cond_2b

    .line 761
    .line 762
    const/16 v31, 0x0

    .line 763
    .line 764
    goto :goto_28

    .line 765
    :cond_2b
    move/from16 v31, p0

    .line 766
    .line 767
    :goto_28
    move/from16 v1, v31

    .line 768
    .line 769
    :goto_29
    move/from16 v32, v0

    .line 770
    .line 771
    rsub-int/lit8 v0, v32, 0x5

    .line 772
    .line 773
    if-ge v1, v0, :cond_2c

    .line 774
    .line 775
    aget v0, v17, v22

    .line 776
    .line 777
    aget v33, v13, v1

    .line 778
    .line 779
    mul-float v0, v0, v33

    .line 780
    .line 781
    mul-float v0, v0, v29

    .line 782
    .line 783
    add-float/2addr v4, v0

    .line 784
    add-int/lit8 v1, v1, 0x1

    .line 785
    .line 786
    add-int/lit8 v22, v22, 0x1

    .line 787
    .line 788
    move/from16 v0, v32

    .line 789
    .line 790
    goto :goto_29

    .line 791
    :cond_2c
    add-int/lit8 v0, v32, 0x1

    .line 792
    .line 793
    goto :goto_27

    .line 794
    :cond_2d
    const v0, 0x3f2aaaab

    .line 795
    .line 796
    .line 797
    mul-float/2addr v3, v0

    .line 798
    sub-float v1, v23, v3

    .line 799
    .line 800
    const/high16 v0, 0x40400000    # 3.0f

    .line 801
    .line 802
    mul-float v0, v0, v23

    .line 803
    .line 804
    sub-float/2addr v0, v1

    .line 805
    add-float v0, v0, v19

    .line 806
    .line 807
    div-float v0, v0, v28

    .line 808
    .line 809
    sub-float v3, v0, v19

    .line 810
    .line 811
    move/from16 v19, v5

    .line 812
    .line 813
    move/from16 v5, v21

    .line 814
    .line 815
    invoke-static {v5, v0}, Ljava/lang/Math;->min(FF)F

    .line 816
    .line 817
    .line 818
    move-result v0

    .line 819
    const/high16 v21, 0x437f0000    # 255.0f

    .line 820
    .line 821
    mul-float v0, v0, v21

    .line 822
    .line 823
    invoke-static {v0}, Ljava/lang/Math;->round(F)I

    .line 824
    .line 825
    .line 826
    move-result v0

    .line 827
    const/4 v5, 0x0

    .line 828
    invoke-static {v5, v0}, Ljava/lang/Math;->max(II)I

    .line 829
    .line 830
    .line 831
    move-result v0

    .line 832
    int-to-byte v0, v0

    .line 833
    aput-byte v0, v26, v16

    .line 834
    .line 835
    add-int/lit8 v0, v16, 0x1

    .line 836
    .line 837
    const/high16 v5, 0x3f800000    # 1.0f

    .line 838
    .line 839
    invoke-static {v5, v3}, Ljava/lang/Math;->min(FF)F

    .line 840
    .line 841
    .line 842
    move-result v3

    .line 843
    mul-float v3, v3, v21

    .line 844
    .line 845
    invoke-static {v3}, Ljava/lang/Math;->round(F)I

    .line 846
    .line 847
    .line 848
    move-result v3

    .line 849
    const/4 v5, 0x0

    .line 850
    invoke-static {v5, v3}, Ljava/lang/Math;->max(II)I

    .line 851
    .line 852
    .line 853
    move-result v3

    .line 854
    int-to-byte v3, v3

    .line 855
    aput-byte v3, v26, v0

    .line 856
    .line 857
    add-int/lit8 v0, v16, 0x2

    .line 858
    .line 859
    const/high16 v3, 0x3f800000    # 1.0f

    .line 860
    .line 861
    invoke-static {v3, v1}, Ljava/lang/Math;->min(FF)F

    .line 862
    .line 863
    .line 864
    move-result v1

    .line 865
    mul-float v1, v1, v21

    .line 866
    .line 867
    invoke-static {v1}, Ljava/lang/Math;->round(F)I

    .line 868
    .line 869
    .line 870
    move-result v1

    .line 871
    invoke-static {v5, v1}, Ljava/lang/Math;->max(II)I

    .line 872
    .line 873
    .line 874
    move-result v1

    .line 875
    int-to-byte v1, v1

    .line 876
    aput-byte v1, v26, v0

    .line 877
    .line 878
    add-int/lit8 v0, v16, 0x3

    .line 879
    .line 880
    invoke-static {v3, v4}, Ljava/lang/Math;->min(FF)F

    .line 881
    .line 882
    .line 883
    move-result v1

    .line 884
    mul-float v1, v1, v21

    .line 885
    .line 886
    invoke-static {v1}, Ljava/lang/Math;->round(F)I

    .line 887
    .line 888
    .line 889
    move-result v1

    .line 890
    invoke-static {v5, v1}, Ljava/lang/Math;->max(II)I

    .line 891
    .line 892
    .line 893
    move-result v1

    .line 894
    int-to-byte v1, v1

    .line 895
    aput-byte v1, v26, v0

    .line 896
    .line 897
    add-int/lit8 v0, p1, 0x1

    .line 898
    .line 899
    add-int/lit8 v16, v16, 0x4

    .line 900
    .line 901
    move/from16 v21, v3

    .line 902
    .line 903
    move-object/from16 v1, v18

    .line 904
    .line 905
    move/from16 v5, v19

    .line 906
    .line 907
    move/from16 v3, v24

    .line 908
    .line 909
    move-object/from16 v4, v26

    .line 910
    .line 911
    goto/16 :goto_1e

    .line 912
    .line 913
    :cond_2e
    move/from16 v24, v3

    .line 914
    .line 915
    move/from16 v19, v5

    .line 916
    .line 917
    add-int/lit8 v15, v15, 0x1

    .line 918
    .line 919
    move-object/from16 v0, v17

    .line 920
    .line 921
    move/from16 v5, v19

    .line 922
    .line 923
    move/from16 v3, v24

    .line 924
    .line 925
    goto/16 :goto_1d

    .line 926
    .line 927
    :cond_2f
    move-object/from16 v26, v4

    .line 928
    .line 929
    sget-object v0, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    .line 930
    .line 931
    invoke-static {v10, v2, v0}, Landroid/graphics/Bitmap;->createBitmap(IILandroid/graphics/Bitmap$Config;)Landroid/graphics/Bitmap;

    .line 932
    .line 933
    .line 934
    move-result-object v0

    .line 935
    invoke-static/range {v26 .. v26}, Ljava/nio/ByteBuffer;->wrap([B)Ljava/nio/ByteBuffer;

    .line 936
    .line 937
    .line 938
    move-result-object v1

    .line 939
    invoke-virtual {v0, v1}, Landroid/graphics/Bitmap;->copyPixelsFromBuffer(Ljava/nio/Buffer;)V

    .line 940
    .line 941
    .line 942
    new-instance v1, Lcom/margelo/nitro/image/HybridImage;

    .line 943
    .line 944
    invoke-direct {v1, v0}, Lcom/margelo/nitro/image/HybridImage;-><init>(Landroid/graphics/Bitmap;)V

    .line 945
    .line 946
    .line 947
    return-object v1
.end method


# virtual methods
.method public createBlankImage(DDZLcom/margelo/nitro/image/Color;)Lcom/margelo/nitro/image/HybridImageSpec;
    .locals 0

    .line 1
    if-eqz p5, :cond_0

    .line 2
    .line 3
    sget-object p0, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    .line 4
    .line 5
    goto :goto_0

    .line 6
    :cond_0
    sget-object p0, Landroid/graphics/Bitmap$Config;->RGB_565:Landroid/graphics/Bitmap$Config;

    .line 7
    .line 8
    :goto_0
    double-to-int p1, p1

    .line 9
    double-to-int p2, p3

    .line 10
    invoke-static {p1, p2, p0}, Landroid/graphics/Bitmap;->createBitmap(IILandroid/graphics/Bitmap$Config;)Landroid/graphics/Bitmap;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    if-eqz p6, :cond_2

    .line 15
    .line 16
    invoke-virtual {p6}, Lcom/margelo/nitro/image/Color;->getA()Ljava/lang/Double;

    .line 17
    .line 18
    .line 19
    move-result-object p1

    .line 20
    if-eqz p1, :cond_1

    .line 21
    .line 22
    invoke-virtual {p6}, Lcom/margelo/nitro/image/Color;->getA()Ljava/lang/Double;

    .line 23
    .line 24
    .line 25
    move-result-object p1

    .line 26
    invoke-virtual {p1}, Ljava/lang/Double;->doubleValue()D

    .line 27
    .line 28
    .line 29
    move-result-wide p1

    .line 30
    double-to-float p1, p1

    .line 31
    invoke-virtual {p6}, Lcom/margelo/nitro/image/Color;->getR()D

    .line 32
    .line 33
    .line 34
    move-result-wide p2

    .line 35
    double-to-float p2, p2

    .line 36
    invoke-virtual {p6}, Lcom/margelo/nitro/image/Color;->getG()D

    .line 37
    .line 38
    .line 39
    move-result-wide p3

    .line 40
    double-to-float p3, p3

    .line 41
    invoke-virtual {p6}, Lcom/margelo/nitro/image/Color;->getB()D

    .line 42
    .line 43
    .line 44
    move-result-wide p4

    .line 45
    double-to-float p4, p4

    .line 46
    invoke-static {p1, p2, p3, p4}, Lcr;->c(FFFF)I

    .line 47
    .line 48
    .line 49
    move-result p1

    .line 50
    goto :goto_1

    .line 51
    :cond_1
    invoke-virtual {p6}, Lcom/margelo/nitro/image/Color;->getR()D

    .line 52
    .line 53
    .line 54
    move-result-wide p1

    .line 55
    double-to-float p1, p1

    .line 56
    invoke-virtual {p6}, Lcom/margelo/nitro/image/Color;->getG()D

    .line 57
    .line 58
    .line 59
    move-result-wide p2

    .line 60
    double-to-float p2, p2

    .line 61
    invoke-virtual {p6}, Lcom/margelo/nitro/image/Color;->getB()D

    .line 62
    .line 63
    .line 64
    move-result-wide p3

    .line 65
    double-to-float p3, p3

    .line 66
    invoke-static {p1, p2, p3}, Lcr;->b(FFF)I

    .line 67
    .line 68
    .line 69
    move-result p1

    .line 70
    :goto_1
    new-instance p2, Landroid/graphics/Canvas;

    .line 71
    .line 72
    invoke-direct {p2, p0}, Landroid/graphics/Canvas;-><init>(Landroid/graphics/Bitmap;)V

    .line 73
    .line 74
    .line 75
    invoke-virtual {p2, p1}, Landroid/graphics/Canvas;->drawColor(I)V

    .line 76
    .line 77
    .line 78
    :cond_2
    new-instance p1, Lcom/margelo/nitro/image/HybridImage;

    .line 79
    .line 80
    invoke-direct {p1, p0}, Lcom/margelo/nitro/image/HybridImage;-><init>(Landroid/graphics/Bitmap;)V

    .line 81
    .line 82
    .line 83
    return-object p1
.end method

.method public createBlankImageAsync(DDZLcom/margelo/nitro/image/Color;)Lcom/margelo/nitro/core/Promise;
    .locals 10
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(DDZ",
            "Lcom/margelo/nitro/image/Color;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/image/HybridImageSpec;",
            ">;"
        }
    .end annotation

    .line 1
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 2
    .line 3
    new-instance v1, Lq71;

    .line 4
    .line 5
    const/4 v9, 0x0

    .line 6
    move-object v2, p0

    .line 7
    move-wide v3, p1

    .line 8
    move-wide v5, p3

    .line 9
    move v7, p5

    .line 10
    move-object/from16 v8, p6

    .line 11
    .line 12
    invoke-direct/range {v1 .. v9}, Lq71;-><init>(Lcom/margelo/nitro/image/HybridImageFactory;DDZLcom/margelo/nitro/image/Color;Lq60;)V

    .line 13
    .line 14
    .line 15
    invoke-static {v0, v1}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0
.end method

.method public loadFromEncodedImageData(Lcom/margelo/nitro/image/EncodedImageData;)Lcom/margelo/nitro/image/HybridImageSpec;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Lcom/margelo/nitro/image/EncodedImageData;->getBuffer()Lcom/margelo/nitro/core/ArrayBuffer;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    invoke-virtual {p1}, Lcom/margelo/nitro/core/ArrayBuffer;->toByteArray()[B

    .line 9
    .line 10
    .line 11
    move-result-object p1

    .line 12
    invoke-direct {p0, p1}, Lcom/margelo/nitro/image/HybridImageFactory;->loadFromEncodedBytes([B)Lcom/margelo/nitro/image/HybridImageSpec;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0
.end method

.method public loadFromEncodedImageDataAsync(Lcom/margelo/nitro/image/EncodedImageData;)Lcom/margelo/nitro/core/Promise;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/margelo/nitro/image/EncodedImageData;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/image/HybridImageSpec;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Lcom/margelo/nitro/image/EncodedImageData;->getBuffer()Lcom/margelo/nitro/core/ArrayBuffer;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    invoke-virtual {p1}, Lcom/margelo/nitro/core/ArrayBuffer;->toByteArray()[B

    .line 9
    .line 10
    .line 11
    move-result-object p1

    .line 12
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 13
    .line 14
    new-instance v1, Lr71;

    .line 15
    .line 16
    const/4 v2, 0x0

    .line 17
    const/4 v3, 0x0

    .line 18
    invoke-direct {v1, p0, p1, v3, v2}, Lr71;-><init>(Lcom/margelo/nitro/image/HybridImageFactory;[BLq60;B)V

    .line 19
    .line 20
    .line 21
    invoke-static {v0, v1}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    return-object p0
.end method

.method public loadFromFile(Ljava/lang/String;)Lcom/margelo/nitro/image/HybridImageSpec;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {p1}, Lzx3;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    invoke-static {p0}, Landroid/graphics/BitmapFactory;->decodeFile(Ljava/lang/String;)Landroid/graphics/Bitmap;

    .line 9
    .line 10
    .line 11
    move-result-object p1

    .line 12
    if-eqz p1, :cond_0

    .line 13
    .line 14
    new-instance p0, Lcom/margelo/nitro/image/HybridImage;

    .line 15
    .line 16
    invoke-direct {p0, p1}, Lcom/margelo/nitro/image/HybridImage;-><init>(Landroid/graphics/Bitmap;)V

    .line 17
    .line 18
    .line 19
    return-object p0

    .line 20
    :cond_0
    const-string p1, "Failed to load Image from file! (Path: "

    .line 21
    .line 22
    const-string v0, ")"

    .line 23
    .line 24
    invoke-static {p1, p0, v0}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    const/4 p0, 0x0

    .line 32
    return-object p0
.end method

.method public loadFromFileAsync(Ljava/lang/String;)Lcom/margelo/nitro/core/Promise;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/image/HybridImageSpec;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 5
    .line 6
    new-instance v1, Ls71;

    .line 7
    .line 8
    const/4 v2, 0x0

    .line 9
    const/4 v3, 0x0

    .line 10
    invoke-direct {v1, p0, p1, v3, v2}, Ls71;-><init>(Lcom/margelo/nitro/image/HybridImageFactory;Ljava/lang/String;Lq60;B)V

    .line 11
    .line 12
    .line 13
    invoke-static {v0, v1}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method public loadFromRawPixelData(Lcom/margelo/nitro/image/RawPixelData;Ljava/lang/Boolean;)Lcom/margelo/nitro/image/HybridImageSpec;
    .locals 22

    .line 1
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    if-eqz p2, :cond_0

    .line 6
    .line 7
    invoke-virtual/range {p2 .. p2}, Ljava/lang/Boolean;->booleanValue()Z

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    goto :goto_0

    .line 12
    :cond_0
    move v1, v0

    .line 13
    :goto_0
    sget-object v2, Lij;->a:Ljava/util/Map;

    .line 14
    .line 15
    if-eqz v1, :cond_1

    .line 16
    .line 17
    invoke-virtual/range {p1 .. p1}, Lcom/margelo/nitro/image/RawPixelData;->getBuffer()Lcom/margelo/nitro/core/ArrayBuffer;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    invoke-virtual {v1}, Lcom/margelo/nitro/core/ArrayBuffer;->isHardwareBuffer()Z

    .line 22
    .line 23
    .line 24
    move-result v1

    .line 25
    if-eqz v1, :cond_1

    .line 26
    .line 27
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 28
    .line 29
    const/16 v2, 0x1d

    .line 30
    .line 31
    if-lt v1, v2, :cond_1

    .line 32
    .line 33
    invoke-virtual/range {p1 .. p1}, Lcom/margelo/nitro/image/RawPixelData;->getBuffer()Lcom/margelo/nitro/core/ArrayBuffer;

    .line 34
    .line 35
    .line 36
    move-result-object v1

    .line 37
    invoke-virtual {v1}, Lcom/margelo/nitro/core/ArrayBuffer;->getHardwareBuffer()Landroid/hardware/HardwareBuffer;

    .line 38
    .line 39
    .line 40
    move-result-object v1

    .line 41
    invoke-static {}, Lw0;->e()Landroid/graphics/ColorSpace$Named;

    .line 42
    .line 43
    .line 44
    invoke-static {}, Lk90;->g()Landroid/graphics/ColorSpace;

    .line 45
    .line 46
    .line 47
    move-result-object v2

    .line 48
    invoke-static {v1, v2}, Lu0;->b(Landroid/hardware/HardwareBuffer;Landroid/graphics/ColorSpace;)Landroid/graphics/Bitmap;

    .line 49
    .line 50
    .line 51
    move-result-object v1

    .line 52
    if-nez v1, :cond_1c

    .line 53
    .line 54
    :cond_1
    invoke-virtual/range {p1 .. p1}, Lcom/margelo/nitro/image/RawPixelData;->getWidth()D

    .line 55
    .line 56
    .line 57
    move-result-wide v1

    .line 58
    double-to-int v1, v1

    .line 59
    invoke-virtual/range {p1 .. p1}, Lcom/margelo/nitro/image/RawPixelData;->getHeight()D

    .line 60
    .line 61
    .line 62
    move-result-wide v2

    .line 63
    double-to-int v2, v2

    .line 64
    invoke-virtual/range {p1 .. p1}, Lcom/margelo/nitro/image/RawPixelData;->getBuffer()Lcom/margelo/nitro/core/ArrayBuffer;

    .line 65
    .line 66
    .line 67
    move-result-object v3

    .line 68
    invoke-virtual {v3}, Lcom/margelo/nitro/core/ArrayBuffer;->getSize()I

    .line 69
    .line 70
    .line 71
    move-result v3

    .line 72
    div-int/2addr v3, v2

    .line 73
    div-int/2addr v3, v1

    .line 74
    invoke-virtual/range {p1 .. p1}, Lcom/margelo/nitro/image/RawPixelData;->getPixelFormat()Lcom/margelo/nitro/image/PixelFormat;

    .line 75
    .line 76
    .line 77
    move-result-object v4

    .line 78
    sget-object v5, Lcom/margelo/nitro/image/PixelFormat;->RGBA:Lcom/margelo/nitro/image/PixelFormat;

    .line 79
    .line 80
    const/4 v6, 0x4

    .line 81
    const/4 v7, 0x1

    .line 82
    if-ne v4, v5, :cond_2

    .line 83
    .line 84
    if-ne v3, v6, :cond_2

    .line 85
    .line 86
    invoke-static {}, Ljava/nio/ByteOrder;->nativeOrder()Ljava/nio/ByteOrder;

    .line 87
    .line 88
    .line 89
    move-result-object v3

    .line 90
    sget-object v4, Ljava/nio/ByteOrder;->LITTLE_ENDIAN:Ljava/nio/ByteOrder;

    .line 91
    .line 92
    invoke-static {v3, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 93
    .line 94
    .line 95
    move-result v3

    .line 96
    if-eqz v3, :cond_2

    .line 97
    .line 98
    invoke-virtual/range {p1 .. p1}, Lcom/margelo/nitro/image/RawPixelData;->getBuffer()Lcom/margelo/nitro/core/ArrayBuffer;

    .line 99
    .line 100
    .line 101
    move-result-object v3

    .line 102
    invoke-virtual {v3, v0}, Lcom/margelo/nitro/core/ArrayBuffer;->getBuffer(Z)Ljava/nio/ByteBuffer;

    .line 103
    .line 104
    .line 105
    move-result-object v0

    .line 106
    invoke-virtual {v0}, Ljava/nio/ByteBuffer;->slice()Ljava/nio/ByteBuffer;

    .line 107
    .line 108
    .line 109
    move-result-object v0

    .line 110
    sget-object v3, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    .line 111
    .line 112
    invoke-static {v1, v2, v3}, Landroid/graphics/Bitmap;->createBitmap(IILandroid/graphics/Bitmap$Config;)Landroid/graphics/Bitmap;

    .line 113
    .line 114
    .line 115
    move-result-object v1

    .line 116
    invoke-virtual {v1, v7}, Landroid/graphics/Bitmap;->setPremultiplied(Z)V

    .line 117
    .line 118
    .line 119
    invoke-virtual {v1, v0}, Landroid/graphics/Bitmap;->copyPixelsFromBuffer(Ljava/nio/Buffer;)V

    .line 120
    .line 121
    .line 122
    goto/16 :goto_e

    .line 123
    .line 124
    :cond_2
    sget-object v3, Lij;->a:Ljava/util/Map;

    .line 125
    .line 126
    invoke-virtual/range {p1 .. p1}, Lcom/margelo/nitro/image/RawPixelData;->getPixelFormat()Lcom/margelo/nitro/image/PixelFormat;

    .line 127
    .line 128
    .line 129
    move-result-object v4

    .line 130
    invoke-interface {v3, v4}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 131
    .line 132
    .line 133
    move-result-object v3

    .line 134
    check-cast v3, Lut2;

    .line 135
    .line 136
    if-eqz v3, :cond_1e

    .line 137
    .line 138
    iget-byte v4, v3, Lut2;->c:B

    .line 139
    .line 140
    iget-byte v5, v3, Lut2;->b:B

    .line 141
    .line 142
    iget-byte v8, v3, Lut2;->a:B

    .line 143
    .line 144
    iget-byte v9, v3, Lut2;->e:B

    .line 145
    .line 146
    mul-int v10, v1, v9

    .line 147
    .line 148
    invoke-virtual/range {p1 .. p1}, Lcom/margelo/nitro/image/RawPixelData;->getBuffer()Lcom/margelo/nitro/core/ArrayBuffer;

    .line 149
    .line 150
    .line 151
    move-result-object v11

    .line 152
    invoke-virtual {v11, v0}, Lcom/margelo/nitro/core/ArrayBuffer;->getBuffer(Z)Ljava/nio/ByteBuffer;

    .line 153
    .line 154
    .line 155
    move-result-object v11

    .line 156
    invoke-virtual {v11}, Ljava/nio/ByteBuffer;->rewind()Ljava/nio/Buffer;

    .line 157
    .line 158
    .line 159
    invoke-virtual {v11}, Ljava/nio/Buffer;->remaining()I

    .line 160
    .line 161
    .line 162
    move-result v12

    .line 163
    mul-int v13, v10, v2

    .line 164
    .line 165
    if-lt v12, v13, :cond_1d

    .line 166
    .line 167
    mul-int v12, v1, v2

    .line 168
    .line 169
    new-array v12, v12, [I

    .line 170
    .line 171
    const/16 v14, 0xff

    .line 172
    .line 173
    if-ne v9, v6, :cond_13

    .line 174
    .line 175
    move v6, v0

    .line 176
    move v9, v6

    .line 177
    :goto_1
    if-ge v6, v2, :cond_12

    .line 178
    .line 179
    mul-int v15, v6, v10

    .line 180
    .line 181
    :goto_2
    if-ge v0, v1, :cond_11

    .line 182
    .line 183
    shl-int/lit8 v16, v0, 0x2

    .line 184
    .line 185
    add-int v13, v15, v16

    .line 186
    .line 187
    invoke-virtual {v11, v13}, Ljava/nio/ByteBuffer;->get(I)B

    .line 188
    .line 189
    .line 190
    move-result v7

    .line 191
    and-int/2addr v7, v14

    .line 192
    move/from16 v16, v0

    .line 193
    .line 194
    add-int/lit8 v0, v13, 0x1

    .line 195
    .line 196
    invoke-virtual {v11, v0}, Ljava/nio/ByteBuffer;->get(I)B

    .line 197
    .line 198
    .line 199
    move-result v0

    .line 200
    and-int/2addr v0, v14

    .line 201
    move/from16 v17, v0

    .line 202
    .line 203
    add-int/lit8 v0, v13, 0x2

    .line 204
    .line 205
    invoke-virtual {v11, v0}, Ljava/nio/ByteBuffer;->get(I)B

    .line 206
    .line 207
    .line 208
    move-result v0

    .line 209
    and-int/2addr v0, v14

    .line 210
    add-int/lit8 v13, v13, 0x3

    .line 211
    .line 212
    invoke-virtual {v11, v13}, Ljava/nio/ByteBuffer;->get(I)B

    .line 213
    .line 214
    .line 215
    move-result v13

    .line 216
    and-int/2addr v13, v14

    .line 217
    if-eqz v8, :cond_5

    .line 218
    .line 219
    const/4 v14, 0x1

    .line 220
    if-eq v8, v14, :cond_4

    .line 221
    .line 222
    const/4 v14, 0x2

    .line 223
    if-eq v8, v14, :cond_3

    .line 224
    .line 225
    move/from16 v18, v13

    .line 226
    .line 227
    goto :goto_3

    .line 228
    :cond_3
    move/from16 v18, v0

    .line 229
    .line 230
    goto :goto_3

    .line 231
    :cond_4
    const/4 v14, 0x2

    .line 232
    move/from16 v18, v17

    .line 233
    .line 234
    goto :goto_3

    .line 235
    :cond_5
    const/4 v14, 0x2

    .line 236
    move/from16 v18, v7

    .line 237
    .line 238
    :goto_3
    move/from16 v19, v0

    .line 239
    .line 240
    const/4 v0, 0x1

    .line 241
    if-eqz v5, :cond_8

    .line 242
    .line 243
    if-eq v5, v0, :cond_7

    .line 244
    .line 245
    if-eq v5, v14, :cond_6

    .line 246
    .line 247
    move/from16 v20, v13

    .line 248
    .line 249
    goto :goto_4

    .line 250
    :cond_6
    move/from16 v20, v19

    .line 251
    .line 252
    goto :goto_4

    .line 253
    :cond_7
    move/from16 v20, v17

    .line 254
    .line 255
    goto :goto_4

    .line 256
    :cond_8
    move/from16 v20, v7

    .line 257
    .line 258
    :goto_4
    if-eqz v4, :cond_b

    .line 259
    .line 260
    if-eq v4, v0, :cond_a

    .line 261
    .line 262
    if-eq v4, v14, :cond_9

    .line 263
    .line 264
    move/from16 v21, v13

    .line 265
    .line 266
    goto :goto_5

    .line 267
    :cond_9
    move/from16 v21, v19

    .line 268
    .line 269
    goto :goto_5

    .line 270
    :cond_a
    move/from16 v21, v17

    .line 271
    .line 272
    goto :goto_5

    .line 273
    :cond_b
    move/from16 v21, v7

    .line 274
    .line 275
    :goto_5
    iget v14, v3, Lut2;->d:I

    .line 276
    .line 277
    if-ltz v14, :cond_e

    .line 278
    .line 279
    if-eqz v14, :cond_f

    .line 280
    .line 281
    if-eq v14, v0, :cond_d

    .line 282
    .line 283
    const/4 v0, 0x2

    .line 284
    if-eq v14, v0, :cond_c

    .line 285
    .line 286
    move v7, v13

    .line 287
    goto :goto_6

    .line 288
    :cond_c
    move/from16 v7, v19

    .line 289
    .line 290
    goto :goto_6

    .line 291
    :cond_d
    move/from16 v7, v17

    .line 292
    .line 293
    goto :goto_6

    .line 294
    :cond_e
    const/16 v7, 0xff

    .line 295
    .line 296
    :cond_f
    :goto_6
    if-ltz v14, :cond_10

    .line 297
    .line 298
    const/4 v14, 0x1

    .line 299
    goto :goto_7

    .line 300
    :cond_10
    const/4 v14, 0x0

    .line 301
    :goto_7
    add-int/lit8 v0, v9, 0x1

    .line 302
    .line 303
    move/from16 v17, v0

    .line 304
    .line 305
    move/from16 v13, v18

    .line 306
    .line 307
    move/from16 v0, v20

    .line 308
    .line 309
    move-object/from16 v18, v3

    .line 310
    .line 311
    move/from16 v3, v21

    .line 312
    .line 313
    invoke-static {v13, v0, v3, v7, v14}, Lij;->a(IIIIZ)I

    .line 314
    .line 315
    .line 316
    move-result v0

    .line 317
    aput v0, v12, v9

    .line 318
    .line 319
    add-int/lit8 v0, v16, 0x1

    .line 320
    .line 321
    move/from16 v9, v17

    .line 322
    .line 323
    move-object/from16 v3, v18

    .line 324
    .line 325
    const/16 v14, 0xff

    .line 326
    .line 327
    goto/16 :goto_2

    .line 328
    .line 329
    :cond_11
    add-int/lit8 v6, v6, 0x1

    .line 330
    .line 331
    const/4 v0, 0x0

    .line 332
    const/4 v7, 0x1

    .line 333
    const/16 v14, 0xff

    .line 334
    .line 335
    goto/16 :goto_1

    .line 336
    .line 337
    :cond_12
    move v14, v7

    .line 338
    goto/16 :goto_d

    .line 339
    .line 340
    :cond_13
    const/4 v0, 0x0

    .line 341
    const/4 v3, 0x0

    .line 342
    :goto_8
    if-ge v0, v2, :cond_1b

    .line 343
    .line 344
    mul-int v6, v0, v10

    .line 345
    .line 346
    const/4 v7, 0x0

    .line 347
    :goto_9
    if-ge v7, v1, :cond_1a

    .line 348
    .line 349
    mul-int/lit8 v9, v7, 0x3

    .line 350
    .line 351
    add-int/2addr v9, v6

    .line 352
    invoke-virtual {v11, v9}, Ljava/nio/ByteBuffer;->get(I)B

    .line 353
    .line 354
    .line 355
    move-result v13

    .line 356
    const/16 v14, 0xff

    .line 357
    .line 358
    and-int/2addr v13, v14

    .line 359
    add-int/lit8 v15, v9, 0x1

    .line 360
    .line 361
    invoke-virtual {v11, v15}, Ljava/nio/ByteBuffer;->get(I)B

    .line 362
    .line 363
    .line 364
    move-result v15

    .line 365
    and-int/2addr v15, v14

    .line 366
    const/16 v16, 0x2

    .line 367
    .line 368
    add-int/lit8 v9, v9, 0x2

    .line 369
    .line 370
    invoke-virtual {v11, v9}, Ljava/nio/ByteBuffer;->get(I)B

    .line 371
    .line 372
    .line 373
    move-result v9

    .line 374
    and-int/2addr v9, v14

    .line 375
    const/4 v14, 0x1

    .line 376
    move/from16 v17, v0

    .line 377
    .line 378
    if-eqz v8, :cond_15

    .line 379
    .line 380
    if-eq v8, v14, :cond_14

    .line 381
    .line 382
    move v0, v9

    .line 383
    goto :goto_a

    .line 384
    :cond_14
    move v0, v15

    .line 385
    goto :goto_a

    .line 386
    :cond_15
    move v0, v13

    .line 387
    :goto_a
    move/from16 p1, v3

    .line 388
    .line 389
    if-eqz v5, :cond_17

    .line 390
    .line 391
    if-eq v5, v14, :cond_16

    .line 392
    .line 393
    move v3, v9

    .line 394
    goto :goto_b

    .line 395
    :cond_16
    move v3, v15

    .line 396
    goto :goto_b

    .line 397
    :cond_17
    move v3, v13

    .line 398
    :goto_b
    if-eqz v4, :cond_19

    .line 399
    .line 400
    if-eq v4, v14, :cond_18

    .line 401
    .line 402
    move v13, v9

    .line 403
    goto :goto_c

    .line 404
    :cond_18
    move v13, v15

    .line 405
    :cond_19
    :goto_c
    add-int/lit8 v9, p1, 0x1

    .line 406
    .line 407
    const/16 v15, 0xff

    .line 408
    .line 409
    invoke-static {v0, v3, v13, v15, v14}, Lij;->a(IIIIZ)I

    .line 410
    .line 411
    .line 412
    move-result v0

    .line 413
    aput v0, v12, p1

    .line 414
    .line 415
    add-int/lit8 v7, v7, 0x1

    .line 416
    .line 417
    move v3, v9

    .line 418
    move/from16 v0, v17

    .line 419
    .line 420
    goto :goto_9

    .line 421
    :cond_1a
    move/from16 v17, v0

    .line 422
    .line 423
    add-int/lit8 v0, v17, 0x1

    .line 424
    .line 425
    goto :goto_8

    .line 426
    :cond_1b
    const/4 v14, 0x1

    .line 427
    :goto_d
    sget-object v0, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    .line 428
    .line 429
    invoke-static {v1, v2, v0}, Landroid/graphics/Bitmap;->createBitmap(IILandroid/graphics/Bitmap$Config;)Landroid/graphics/Bitmap;

    .line 430
    .line 431
    .line 432
    move-result-object v1

    .line 433
    invoke-virtual {v1, v14}, Landroid/graphics/Bitmap;->setPremultiplied(Z)V

    .line 434
    .line 435
    .line 436
    invoke-static {v12}, Ljava/nio/IntBuffer;->wrap([I)Ljava/nio/IntBuffer;

    .line 437
    .line 438
    .line 439
    move-result-object v0

    .line 440
    invoke-virtual {v1, v0}, Landroid/graphics/Bitmap;->copyPixelsFromBuffer(Ljava/nio/Buffer;)V

    .line 441
    .line 442
    .line 443
    :cond_1c
    :goto_e
    new-instance v0, Lcom/margelo/nitro/image/HybridImage;

    .line 444
    .line 445
    invoke-direct {v0, v1}, Lcom/margelo/nitro/image/HybridImage;-><init>(Landroid/graphics/Bitmap;)V

    .line 446
    .line 447
    .line 448
    return-object v0

    .line 449
    :cond_1d
    invoke-virtual {v11}, Ljava/nio/Buffer;->remaining()I

    .line 450
    .line 451
    .line 452
    move-result v0

    .line 453
    invoke-virtual {v11}, Ljava/nio/Buffer;->capacity()I

    .line 454
    .line 455
    .line 456
    move-result v1

    .line 457
    const-string v2, "/"

    .line 458
    .line 459
    const-string v3, ", Expected Bytes: "

    .line 460
    .line 461
    const-string v4, "ByteBuffer is too small! (Remaining: "

    .line 462
    .line 463
    invoke-static {v4, v2, v0, v1, v3}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 464
    .line 465
    .line 466
    move-result-object v0

    .line 467
    const-string v1, ")"

    .line 468
    .line 469
    invoke-static {v0, v13, v1}, Les2;->l(Ljava/lang/StringBuilder;ILjava/lang/String;)Ljava/lang/String;

    .line 470
    .line 471
    .line 472
    move-result-object v0

    .line 473
    invoke-static {v0}, Lw41;->d(Ljava/lang/String;)V

    .line 474
    .line 475
    .line 476
    const/4 v0, 0x0

    .line 477
    return-object v0

    .line 478
    :cond_1e
    new-instance v0, Ljava/lang/Error;

    .line 479
    .line 480
    invoke-virtual/range {p1 .. p1}, Lcom/margelo/nitro/image/RawPixelData;->getPixelFormat()Lcom/margelo/nitro/image/PixelFormat;

    .line 481
    .line 482
    .line 483
    move-result-object v1

    .line 484
    new-instance v2, Ljava/lang/StringBuilder;

    .line 485
    .line 486
    const-string v3, "Unsupported Pixel Format: "

    .line 487
    .line 488
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 489
    .line 490
    .line 491
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 492
    .line 493
    .line 494
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 495
    .line 496
    .line 497
    move-result-object v1

    .line 498
    invoke-direct {v0, v1}, Ljava/lang/Error;-><init>(Ljava/lang/String;)V

    .line 499
    .line 500
    .line 501
    throw v0
.end method

.method public loadFromRawPixelDataAsync(Lcom/margelo/nitro/image/RawPixelData;Ljava/lang/Boolean;)Lcom/margelo/nitro/core/Promise;
    .locals 9
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/margelo/nitro/image/RawPixelData;",
            "Ljava/lang/Boolean;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/image/HybridImageSpec;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Lcom/margelo/nitro/image/RawPixelData;->getBuffer()Lcom/margelo/nitro/core/ArrayBuffer;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    invoke-virtual {v0}, Lcom/margelo/nitro/core/ArrayBuffer;->asOwning()Lcom/margelo/nitro/core/ArrayBuffer;

    .line 9
    .line 10
    .line 11
    move-result-object v2

    .line 12
    new-instance v1, Lcom/margelo/nitro/image/RawPixelData;

    .line 13
    .line 14
    invoke-virtual {p1}, Lcom/margelo/nitro/image/RawPixelData;->getWidth()D

    .line 15
    .line 16
    .line 17
    move-result-wide v3

    .line 18
    invoke-virtual {p1}, Lcom/margelo/nitro/image/RawPixelData;->getHeight()D

    .line 19
    .line 20
    .line 21
    move-result-wide v5

    .line 22
    invoke-virtual {p1}, Lcom/margelo/nitro/image/RawPixelData;->getPixelFormat()Lcom/margelo/nitro/image/PixelFormat;

    .line 23
    .line 24
    .line 25
    move-result-object v7

    .line 26
    invoke-direct/range {v1 .. v7}, Lcom/margelo/nitro/image/RawPixelData;-><init>(Lcom/margelo/nitro/core/ArrayBuffer;DDLcom/margelo/nitro/image/PixelFormat;)V

    .line 27
    .line 28
    .line 29
    sget-object p1, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 30
    .line 31
    new-instance v3, Llv;

    .line 32
    .line 33
    const/4 v8, 0x2

    .line 34
    const/4 v7, 0x0

    .line 35
    move-object v4, p0

    .line 36
    move-object v6, p2

    .line 37
    move-object v5, v1

    .line 38
    invoke-direct/range {v3 .. v8}, Llv;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 39
    .line 40
    .line 41
    invoke-static {p1, v3}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 42
    .line 43
    .line 44
    move-result-object p0

    .line 45
    return-object p0
.end method

.method public loadFromResources(Ljava/lang/String;)Lcom/margelo/nitro/image/HybridImageSpec;
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object p0, Lcom/margelo/nitro/NitroModules;->Companion:Lcw1;

    .line 5
    .line 6
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    invoke-static {}, Lcom/margelo/nitro/NitroModules;->access$getApplicationContext$cp()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    const/4 v0, 0x0

    .line 14
    if-eqz p0, :cond_1

    .line 15
    .line 16
    invoke-virtual {p0}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    const-string v2, "drawable"

    .line 21
    .line 22
    invoke-virtual {p0}, Landroid/content/Context;->getPackageName()Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object v3

    .line 26
    invoke-virtual {v1, p1, v2, v3}, Landroid/content/res/Resources;->getIdentifier(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)I

    .line 27
    .line 28
    .line 29
    move-result v1

    .line 30
    if-nez v1, :cond_0

    .line 31
    .line 32
    invoke-virtual {p0}, Landroid/content/Context;->getAssets()Landroid/content/res/AssetManager;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    invoke-virtual {p0, p1}, Landroid/content/res/AssetManager;->open(Ljava/lang/String;)Ljava/io/InputStream;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    :try_start_0
    invoke-static {p0}, Landroid/graphics/BitmapFactory;->decodeStream(Ljava/io/InputStream;)Landroid/graphics/Bitmap;

    .line 41
    .line 42
    .line 43
    move-result-object p1

    .line 44
    new-instance v1, Lcom/margelo/nitro/image/HybridImage;

    .line 45
    .line 46
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 47
    .line 48
    .line 49
    invoke-direct {v1, p1}, Lcom/margelo/nitro/image/HybridImage;-><init>(Landroid/graphics/Bitmap;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 50
    .line 51
    .line 52
    invoke-static {p0, v0}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 53
    .line 54
    .line 55
    return-object v1

    .line 56
    :catchall_0
    move-exception p1

    .line 57
    :try_start_1
    throw p1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 58
    :catchall_1
    move-exception v0

    .line 59
    invoke-static {p0, p1}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 60
    .line 61
    .line 62
    throw v0

    .line 63
    :cond_0
    invoke-virtual {p0}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 64
    .line 65
    .line 66
    move-result-object p0

    .line 67
    invoke-virtual {p0, v1}, Landroid/content/res/Resources;->openRawResource(I)Ljava/io/InputStream;

    .line 68
    .line 69
    .line 70
    move-result-object p0

    .line 71
    :try_start_2
    invoke-static {p0}, Landroid/graphics/BitmapFactory;->decodeStream(Ljava/io/InputStream;)Landroid/graphics/Bitmap;

    .line 72
    .line 73
    .line 74
    move-result-object p1

    .line 75
    new-instance v1, Lcom/margelo/nitro/image/HybridImage;

    .line 76
    .line 77
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 78
    .line 79
    .line 80
    invoke-direct {v1, p1}, Lcom/margelo/nitro/image/HybridImage;-><init>(Landroid/graphics/Bitmap;)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 81
    .line 82
    .line 83
    invoke-static {p0, v0}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 84
    .line 85
    .line 86
    return-object v1

    .line 87
    :catchall_2
    move-exception p1

    .line 88
    :try_start_3
    throw p1
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_3

    .line 89
    :catchall_3
    move-exception v0

    .line 90
    invoke-static {p0, p1}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 91
    .line 92
    .line 93
    throw v0

    .line 94
    :cond_1
    const-string p0, "No context!"

    .line 95
    .line 96
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 97
    .line 98
    .line 99
    return-object v0
.end method

.method public loadFromResourcesAsync(Ljava/lang/String;)Lcom/margelo/nitro/core/Promise;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/image/HybridImageSpec;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 5
    .line 6
    new-instance v1, Ls71;

    .line 7
    .line 8
    const/4 v2, 0x1

    .line 9
    const/4 v3, 0x0

    .line 10
    invoke-direct {v1, p0, p1, v3, v2}, Ls71;-><init>(Lcom/margelo/nitro/image/HybridImageFactory;Ljava/lang/String;Lq60;B)V

    .line 11
    .line 12
    .line 13
    invoke-static {v0, v1}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method public loadFromSymbol(Ljava/lang/String;)Lcom/margelo/nitro/image/HybridImageSpec;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Ljava/lang/Error;

    .line 5
    .line 6
    const-string p1, "ImageFactory.loadFromSymbol(symbolName:) is not supported on Android!"

    .line 7
    .line 8
    invoke-direct {p0, p1}, Ljava/lang/Error;-><init>(Ljava/lang/String;)V

    .line 9
    .line 10
    .line 11
    throw p0
.end method

.method public loadFromThumbHash(Lcom/margelo/nitro/core/ArrayBuffer;)Lcom/margelo/nitro/image/HybridImageSpec;
    .locals 0

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 948
    invoke-virtual {p1}, Lcom/margelo/nitro/core/ArrayBuffer;->toByteArray()[B

    move-result-object p1

    .line 949
    invoke-direct {p0, p1}, Lcom/margelo/nitro/image/HybridImageFactory;->loadFromThumbHash([B)Lcom/margelo/nitro/image/HybridImage;

    move-result-object p0

    return-object p0
.end method

.method public loadFromThumbHashAsync(Lcom/margelo/nitro/core/ArrayBuffer;)Lcom/margelo/nitro/core/Promise;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/margelo/nitro/core/ArrayBuffer;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/image/HybridImageSpec;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Lcom/margelo/nitro/core/ArrayBuffer;->toByteArray()[B

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 9
    .line 10
    new-instance v1, Lr71;

    .line 11
    .line 12
    const/4 v2, 0x1

    .line 13
    const/4 v3, 0x0

    .line 14
    invoke-direct {v1, p0, p1, v3, v2}, Lr71;-><init>(Lcom/margelo/nitro/image/HybridImageFactory;[BLq60;B)V

    .line 15
    .line 16
    .line 17
    invoke-static {v0, v1}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    return-object p0
.end method
