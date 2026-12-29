.class public final Lyo0;
.super Ljava/io/FilterOutputStream;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final c0:[B


# instance fields
.field public final W:Lqo0;

.field public final X:[B

.field public final Y:Ljava/nio/ByteBuffer;

.field public Z:B

.field public a0:I

.field public b0:I


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    const-string v0, "Exif\u0000\u0000"

    .line 2
    .line 3
    sget-object v1, Lmo0;->d:Ljava/nio/charset/Charset;

    .line 4
    .line 5
    invoke-virtual {v0, v1}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    sput-object v0, Lyo0;->c0:[B

    .line 10
    .line 11
    return-void
.end method

.method public constructor <init>(Ljava/io/ByteArrayOutputStream;Lqo0;)V
    .locals 2

    .line 1
    new-instance v0, Ljava/io/BufferedOutputStream;

    .line 2
    .line 3
    const/high16 v1, 0x10000

    .line 4
    .line 5
    invoke-direct {v0, p1, v1}, Ljava/io/BufferedOutputStream;-><init>(Ljava/io/OutputStream;I)V

    .line 6
    .line 7
    .line 8
    invoke-direct {p0, v0}, Ljava/io/FilterOutputStream;-><init>(Ljava/io/OutputStream;)V

    .line 9
    .line 10
    .line 11
    const/4 p1, 0x1

    .line 12
    new-array p1, p1, [B

    .line 13
    .line 14
    iput-object p1, p0, Lyo0;->X:[B

    .line 15
    .line 16
    const/4 p1, 0x4

    .line 17
    invoke-static {p1}, Ljava/nio/ByteBuffer;->allocate(I)Ljava/nio/ByteBuffer;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    iput-object p1, p0, Lyo0;->Y:Ljava/nio/ByteBuffer;

    .line 22
    .line 23
    const/4 p1, 0x0

    .line 24
    iput-byte p1, p0, Lyo0;->Z:B

    .line 25
    .line 26
    iput-object p2, p0, Lyo0;->W:Lqo0;

    .line 27
    .line 28
    return-void
.end method


# virtual methods
.method public final write(I)V
    .locals 2

    and-int/lit16 p1, p1, 0xff

    int-to-byte p1, p1

    .line 841
    iget-object v0, p0, Lyo0;->X:[B

    const/4 v1, 0x0

    aput-byte p1, v0, v1

    .line 842
    invoke-virtual {p0, v0}, Lyo0;->write([B)V

    return-void
.end method

.method public final write([B)V
    .locals 2

    const/4 v0, 0x0

    .line 843
    array-length v1, p1

    invoke-virtual {p0, p1, v0, v1}, Lyo0;->write([BII)V

    return-void
.end method

.method public final write([BII)V
    .locals 17

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    move/from16 v2, p2

    .line 6
    .line 7
    move/from16 v3, p3

    .line 8
    .line 9
    :cond_0
    :goto_0
    iget v4, v0, Lyo0;->a0:I

    .line 10
    .line 11
    const/4 v5, 0x2

    .line 12
    if-gtz v4, :cond_1

    .line 13
    .line 14
    iget v6, v0, Lyo0;->b0:I

    .line 15
    .line 16
    if-gtz v6, :cond_1

    .line 17
    .line 18
    iget-byte v6, v0, Lyo0;->Z:B

    .line 19
    .line 20
    if-eq v6, v5, :cond_1c

    .line 21
    .line 22
    :cond_1
    if-lez v3, :cond_1c

    .line 23
    .line 24
    if-lez v4, :cond_2

    .line 25
    .line 26
    invoke-static {v3, v4}, Ljava/lang/Math;->min(II)I

    .line 27
    .line 28
    .line 29
    move-result v4

    .line 30
    sub-int/2addr v3, v4

    .line 31
    iget v6, v0, Lyo0;->a0:I

    .line 32
    .line 33
    sub-int/2addr v6, v4

    .line 34
    iput v6, v0, Lyo0;->a0:I

    .line 35
    .line 36
    add-int/2addr v2, v4

    .line 37
    :cond_2
    iget v4, v0, Lyo0;->b0:I

    .line 38
    .line 39
    if-lez v4, :cond_3

    .line 40
    .line 41
    invoke-static {v3, v4}, Ljava/lang/Math;->min(II)I

    .line 42
    .line 43
    .line 44
    move-result v4

    .line 45
    iget-object v6, v0, Ljava/io/FilterOutputStream;->out:Ljava/io/OutputStream;

    .line 46
    .line 47
    invoke-virtual {v6, v1, v2, v4}, Ljava/io/OutputStream;->write([BII)V

    .line 48
    .line 49
    .line 50
    sub-int/2addr v3, v4

    .line 51
    iget v6, v0, Lyo0;->b0:I

    .line 52
    .line 53
    sub-int/2addr v6, v4

    .line 54
    iput v6, v0, Lyo0;->b0:I

    .line 55
    .line 56
    add-int/2addr v2, v4

    .line 57
    :cond_3
    if-eqz v3, :cond_1d

    .line 58
    .line 59
    iget-byte v4, v0, Lyo0;->Z:B

    .line 60
    .line 61
    const/16 v6, -0x1f

    .line 62
    .line 63
    const/4 v7, 0x1

    .line 64
    const/4 v8, 0x0

    .line 65
    const/4 v9, 0x4

    .line 66
    iget-object v10, v0, Lyo0;->Y:Ljava/nio/ByteBuffer;

    .line 67
    .line 68
    if-eqz v4, :cond_7

    .line 69
    .line 70
    if-ne v4, v7, :cond_0

    .line 71
    .line 72
    invoke-virtual {v10}, Ljava/nio/Buffer;->position()I

    .line 73
    .line 74
    .line 75
    move-result v4

    .line 76
    rsub-int/lit8 v4, v4, 0x4

    .line 77
    .line 78
    invoke-static {v3, v4}, Ljava/lang/Math;->min(II)I

    .line 79
    .line 80
    .line 81
    move-result v4

    .line 82
    invoke-virtual {v10, v1, v2, v4}, Ljava/nio/ByteBuffer;->put([BII)Ljava/nio/ByteBuffer;

    .line 83
    .line 84
    .line 85
    add-int/2addr v2, v4

    .line 86
    sub-int/2addr v3, v4

    .line 87
    invoke-virtual {v10}, Ljava/nio/Buffer;->position()I

    .line 88
    .line 89
    .line 90
    move-result v4

    .line 91
    if-ne v4, v5, :cond_4

    .line 92
    .line 93
    invoke-virtual {v10}, Ljava/nio/ByteBuffer;->getShort()S

    .line 94
    .line 95
    .line 96
    move-result v4

    .line 97
    const/16 v7, -0x27

    .line 98
    .line 99
    if-ne v4, v7, :cond_4

    .line 100
    .line 101
    iget-object v4, v0, Ljava/io/FilterOutputStream;->out:Ljava/io/OutputStream;

    .line 102
    .line 103
    invoke-virtual {v10}, Ljava/nio/ByteBuffer;->array()[B

    .line 104
    .line 105
    .line 106
    move-result-object v7

    .line 107
    invoke-virtual {v4, v7, v8, v5}, Ljava/io/OutputStream;->write([BII)V

    .line 108
    .line 109
    .line 110
    invoke-virtual {v10}, Ljava/nio/ByteBuffer;->rewind()Ljava/nio/Buffer;

    .line 111
    .line 112
    .line 113
    :cond_4
    invoke-virtual {v10}, Ljava/nio/Buffer;->position()I

    .line 114
    .line 115
    .line 116
    move-result v4

    .line 117
    if-lt v4, v9, :cond_1d

    .line 118
    .line 119
    invoke-virtual {v10}, Ljava/nio/ByteBuffer;->rewind()Ljava/nio/Buffer;

    .line 120
    .line 121
    .line 122
    invoke-virtual {v10}, Ljava/nio/ByteBuffer;->getShort()S

    .line 123
    .line 124
    .line 125
    move-result v4

    .line 126
    const v7, 0xffff

    .line 127
    .line 128
    .line 129
    if-ne v4, v6, :cond_5

    .line 130
    .line 131
    invoke-virtual {v10}, Ljava/nio/ByteBuffer;->getShort()S

    .line 132
    .line 133
    .line 134
    move-result v4

    .line 135
    and-int/2addr v4, v7

    .line 136
    sub-int/2addr v4, v5

    .line 137
    iput v4, v0, Lyo0;->a0:I

    .line 138
    .line 139
    iput-byte v5, v0, Lyo0;->Z:B

    .line 140
    .line 141
    goto :goto_1

    .line 142
    :cond_5
    const/16 v6, -0x40

    .line 143
    .line 144
    if-lt v4, v6, :cond_6

    .line 145
    .line 146
    const/16 v6, -0x31

    .line 147
    .line 148
    if-gt v4, v6, :cond_6

    .line 149
    .line 150
    const/16 v6, -0x3c

    .line 151
    .line 152
    if-eq v4, v6, :cond_6

    .line 153
    .line 154
    const/16 v6, -0x38

    .line 155
    .line 156
    if-eq v4, v6, :cond_6

    .line 157
    .line 158
    const/16 v6, -0x34

    .line 159
    .line 160
    if-eq v4, v6, :cond_6

    .line 161
    .line 162
    iget-object v4, v0, Ljava/io/FilterOutputStream;->out:Ljava/io/OutputStream;

    .line 163
    .line 164
    invoke-virtual {v10}, Ljava/nio/ByteBuffer;->array()[B

    .line 165
    .line 166
    .line 167
    move-result-object v6

    .line 168
    invoke-virtual {v4, v6, v8, v9}, Ljava/io/OutputStream;->write([BII)V

    .line 169
    .line 170
    .line 171
    iput-byte v5, v0, Lyo0;->Z:B

    .line 172
    .line 173
    goto :goto_1

    .line 174
    :cond_6
    iget-object v4, v0, Ljava/io/FilterOutputStream;->out:Ljava/io/OutputStream;

    .line 175
    .line 176
    invoke-virtual {v10}, Ljava/nio/ByteBuffer;->array()[B

    .line 177
    .line 178
    .line 179
    move-result-object v6

    .line 180
    invoke-virtual {v4, v6, v8, v9}, Ljava/io/OutputStream;->write([BII)V

    .line 181
    .line 182
    .line 183
    invoke-virtual {v10}, Ljava/nio/ByteBuffer;->getShort()S

    .line 184
    .line 185
    .line 186
    move-result v4

    .line 187
    and-int/2addr v4, v7

    .line 188
    sub-int/2addr v4, v5

    .line 189
    iput v4, v0, Lyo0;->b0:I

    .line 190
    .line 191
    :goto_1
    invoke-virtual {v10}, Ljava/nio/ByteBuffer;->rewind()Ljava/nio/Buffer;

    .line 192
    .line 193
    .line 194
    goto/16 :goto_0

    .line 195
    .line 196
    :cond_7
    invoke-virtual {v10}, Ljava/nio/Buffer;->position()I

    .line 197
    .line 198
    .line 199
    move-result v4

    .line 200
    rsub-int/lit8 v4, v4, 0x2

    .line 201
    .line 202
    invoke-static {v3, v4}, Ljava/lang/Math;->min(II)I

    .line 203
    .line 204
    .line 205
    move-result v4

    .line 206
    invoke-virtual {v10, v1, v2, v4}, Ljava/nio/ByteBuffer;->put([BII)Ljava/nio/ByteBuffer;

    .line 207
    .line 208
    .line 209
    add-int/2addr v2, v4

    .line 210
    sub-int/2addr v3, v4

    .line 211
    invoke-virtual {v10}, Ljava/nio/Buffer;->position()I

    .line 212
    .line 213
    .line 214
    move-result v4

    .line 215
    if-lt v4, v5, :cond_1d

    .line 216
    .line 217
    invoke-virtual {v10}, Ljava/nio/ByteBuffer;->rewind()Ljava/nio/Buffer;

    .line 218
    .line 219
    .line 220
    invoke-virtual {v10}, Ljava/nio/ByteBuffer;->getShort()S

    .line 221
    .line 222
    .line 223
    move-result v4

    .line 224
    const/16 v11, -0x28

    .line 225
    .line 226
    if-ne v4, v11, :cond_1b

    .line 227
    .line 228
    iget-object v4, v0, Ljava/io/FilterOutputStream;->out:Ljava/io/OutputStream;

    .line 229
    .line 230
    invoke-virtual {v10}, Ljava/nio/ByteBuffer;->array()[B

    .line 231
    .line 232
    .line 233
    move-result-object v11

    .line 234
    invoke-virtual {v4, v11, v8, v5}, Ljava/io/OutputStream;->write([BII)V

    .line 235
    .line 236
    .line 237
    iput-byte v7, v0, Lyo0;->Z:B

    .line 238
    .line 239
    invoke-virtual {v10}, Ljava/nio/ByteBuffer;->rewind()Ljava/nio/Buffer;

    .line 240
    .line 241
    .line 242
    new-instance v4, Lzl;

    .line 243
    .line 244
    iget-object v10, v0, Ljava/io/FilterOutputStream;->out:Ljava/io/OutputStream;

    .line 245
    .line 246
    sget-object v11, Ljava/nio/ByteOrder;->BIG_ENDIAN:Ljava/nio/ByteOrder;

    .line 247
    .line 248
    invoke-direct {v4, v10}, Lzl;-><init>(Ljava/io/OutputStream;)V

    .line 249
    .line 250
    .line 251
    invoke-virtual {v4, v6}, Lzl;->h(S)V

    .line 252
    .line 253
    .line 254
    new-array v6, v9, [I

    .line 255
    .line 256
    new-array v10, v9, [I

    .line 257
    .line 258
    sget-object v11, Lqo0;->b:[Lzo0;

    .line 259
    .line 260
    move v12, v8

    .line 261
    :goto_2
    iget-object v13, v0, Lyo0;->W:Lqo0;

    .line 262
    .line 263
    if-ge v12, v9, :cond_9

    .line 264
    .line 265
    aget-object v14, v11, v12

    .line 266
    .line 267
    move v15, v8

    .line 268
    :goto_3
    sget-object v16, Lqo0;->b:[Lzo0;

    .line 269
    .line 270
    if-ge v15, v9, :cond_8

    .line 271
    .line 272
    invoke-virtual {v13, v15}, Lqo0;->a(I)Ljava/util/Map;

    .line 273
    .line 274
    .line 275
    move-result-object v9

    .line 276
    iget-object v5, v14, Lzo0;->b:Ljava/lang/String;

    .line 277
    .line 278
    invoke-interface {v9, v5}, Ljava/util/Map;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 279
    .line 280
    .line 281
    add-int/lit8 v15, v15, 0x1

    .line 282
    .line 283
    const/4 v9, 0x4

    .line 284
    goto :goto_3

    .line 285
    :cond_8
    add-int/lit8 v12, v12, 0x1

    .line 286
    .line 287
    const/4 v9, 0x4

    .line 288
    goto :goto_2

    .line 289
    :cond_9
    invoke-virtual {v13, v7}, Lqo0;->a(I)Ljava/util/Map;

    .line 290
    .line 291
    .line 292
    move-result-object v5

    .line 293
    sget-object v9, Ljava/nio/ByteOrder;->BIG_ENDIAN:Ljava/nio/ByteOrder;

    .line 294
    .line 295
    invoke-interface {v5}, Ljava/util/Map;->isEmpty()Z

    .line 296
    .line 297
    .line 298
    move-result v5

    .line 299
    const-wide/16 v11, 0x0

    .line 300
    .line 301
    if-nez v5, :cond_a

    .line 302
    .line 303
    invoke-virtual {v13, v8}, Lqo0;->a(I)Ljava/util/Map;

    .line 304
    .line 305
    .line 306
    move-result-object v5

    .line 307
    sget-object v14, Lqo0;->b:[Lzo0;

    .line 308
    .line 309
    aget-object v14, v14, v7

    .line 310
    .line 311
    iget-object v14, v14, Lzo0;->b:Ljava/lang/String;

    .line 312
    .line 313
    invoke-static {v11, v12, v9}, Lmo0;->a(JLjava/nio/ByteOrder;)Lmo0;

    .line 314
    .line 315
    .line 316
    move-result-object v15

    .line 317
    invoke-interface {v5, v14, v15}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 318
    .line 319
    .line 320
    :cond_a
    const/4 v5, 0x2

    .line 321
    invoke-virtual {v13, v5}, Lqo0;->a(I)Ljava/util/Map;

    .line 322
    .line 323
    .line 324
    move-result-object v14

    .line 325
    invoke-interface {v14}, Ljava/util/Map;->isEmpty()Z

    .line 326
    .line 327
    .line 328
    move-result v14

    .line 329
    if-nez v14, :cond_b

    .line 330
    .line 331
    invoke-virtual {v13, v8}, Lqo0;->a(I)Ljava/util/Map;

    .line 332
    .line 333
    .line 334
    move-result-object v14

    .line 335
    sget-object v15, Lqo0;->b:[Lzo0;

    .line 336
    .line 337
    aget-object v15, v15, v5

    .line 338
    .line 339
    iget-object v5, v15, Lzo0;->b:Ljava/lang/String;

    .line 340
    .line 341
    invoke-static {v11, v12, v9}, Lmo0;->a(JLjava/nio/ByteOrder;)Lmo0;

    .line 342
    .line 343
    .line 344
    move-result-object v15

    .line 345
    invoke-interface {v14, v5, v15}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 346
    .line 347
    .line 348
    :cond_b
    const/4 v5, 0x3

    .line 349
    invoke-virtual {v13, v5}, Lqo0;->a(I)Ljava/util/Map;

    .line 350
    .line 351
    .line 352
    move-result-object v14

    .line 353
    invoke-interface {v14}, Ljava/util/Map;->isEmpty()Z

    .line 354
    .line 355
    .line 356
    move-result v14

    .line 357
    if-nez v14, :cond_c

    .line 358
    .line 359
    invoke-virtual {v13, v7}, Lqo0;->a(I)Ljava/util/Map;

    .line 360
    .line 361
    .line 362
    move-result-object v14

    .line 363
    sget-object v15, Lqo0;->b:[Lzo0;

    .line 364
    .line 365
    aget-object v15, v15, v5

    .line 366
    .line 367
    iget-object v15, v15, Lzo0;->b:Ljava/lang/String;

    .line 368
    .line 369
    invoke-static {v11, v12, v9}, Lmo0;->a(JLjava/nio/ByteOrder;)Lmo0;

    .line 370
    .line 371
    .line 372
    move-result-object v11

    .line 373
    invoke-interface {v14, v15, v11}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 374
    .line 375
    .line 376
    :cond_c
    move v11, v8

    .line 377
    :goto_4
    sget-object v12, Lqo0;->b:[Lzo0;

    .line 378
    .line 379
    const/4 v12, 0x4

    .line 380
    if-ge v11, v12, :cond_f

    .line 381
    .line 382
    invoke-virtual {v13, v11}, Lqo0;->a(I)Ljava/util/Map;

    .line 383
    .line 384
    .line 385
    move-result-object v12

    .line 386
    invoke-interface {v12}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 387
    .line 388
    .line 389
    move-result-object v12

    .line 390
    invoke-interface {v12}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 391
    .line 392
    .line 393
    move-result-object v12

    .line 394
    move v14, v8

    .line 395
    :cond_d
    :goto_5
    invoke-interface {v12}, Ljava/util/Iterator;->hasNext()Z

    .line 396
    .line 397
    .line 398
    move-result v15

    .line 399
    if-eqz v15, :cond_e

    .line 400
    .line 401
    invoke-interface {v12}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 402
    .line 403
    .line 404
    move-result-object v15

    .line 405
    check-cast v15, Ljava/util/Map$Entry;

    .line 406
    .line 407
    invoke-interface {v15}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 408
    .line 409
    .line 410
    move-result-object v15

    .line 411
    check-cast v15, Lmo0;

    .line 412
    .line 413
    sget-object v16, Lmo0;->f:[I

    .line 414
    .line 415
    iget-byte v5, v15, Lmo0;->a:B

    .line 416
    .line 417
    aget v5, v16, v5

    .line 418
    .line 419
    iget v15, v15, Lmo0;->b:I

    .line 420
    .line 421
    mul-int/2addr v5, v15

    .line 422
    const/4 v15, 0x4

    .line 423
    if-le v5, v15, :cond_d

    .line 424
    .line 425
    add-int/2addr v14, v5

    .line 426
    goto :goto_5

    .line 427
    :cond_e
    aget v5, v10, v11

    .line 428
    .line 429
    add-int/2addr v5, v14

    .line 430
    aput v5, v10, v11

    .line 431
    .line 432
    add-int/lit8 v11, v11, 0x1

    .line 433
    .line 434
    goto :goto_4

    .line 435
    :cond_f
    move v11, v8

    .line 436
    const/16 v12, 0x8

    .line 437
    .line 438
    :goto_6
    sget-object v14, Lqo0;->b:[Lzo0;

    .line 439
    .line 440
    const/4 v15, 0x4

    .line 441
    if-ge v11, v15, :cond_11

    .line 442
    .line 443
    invoke-virtual {v13, v11}, Lqo0;->a(I)Ljava/util/Map;

    .line 444
    .line 445
    .line 446
    move-result-object v14

    .line 447
    invoke-interface {v14}, Ljava/util/Map;->isEmpty()Z

    .line 448
    .line 449
    .line 450
    move-result v14

    .line 451
    if-nez v14, :cond_10

    .line 452
    .line 453
    aput v12, v6, v11

    .line 454
    .line 455
    invoke-virtual {v13, v11}, Lqo0;->a(I)Ljava/util/Map;

    .line 456
    .line 457
    .line 458
    move-result-object v14

    .line 459
    invoke-interface {v14}, Ljava/util/Map;->size()I

    .line 460
    .line 461
    .line 462
    move-result v14

    .line 463
    mul-int/lit8 v14, v14, 0xc

    .line 464
    .line 465
    add-int/lit8 v14, v14, 0x6

    .line 466
    .line 467
    aget v15, v10, v11

    .line 468
    .line 469
    add-int/2addr v14, v15

    .line 470
    add-int/2addr v12, v14

    .line 471
    :cond_10
    add-int/lit8 v11, v11, 0x1

    .line 472
    .line 473
    goto :goto_6

    .line 474
    :cond_11
    add-int/lit8 v12, v12, 0x8

    .line 475
    .line 476
    invoke-virtual {v13, v7}, Lqo0;->a(I)Ljava/util/Map;

    .line 477
    .line 478
    .line 479
    move-result-object v10

    .line 480
    invoke-interface {v10}, Ljava/util/Map;->isEmpty()Z

    .line 481
    .line 482
    .line 483
    move-result v10

    .line 484
    if-nez v10, :cond_12

    .line 485
    .line 486
    invoke-virtual {v13, v8}, Lqo0;->a(I)Ljava/util/Map;

    .line 487
    .line 488
    .line 489
    move-result-object v10

    .line 490
    sget-object v11, Lqo0;->b:[Lzo0;

    .line 491
    .line 492
    aget-object v11, v11, v7

    .line 493
    .line 494
    iget-object v11, v11, Lzo0;->b:Ljava/lang/String;

    .line 495
    .line 496
    aget v14, v6, v7

    .line 497
    .line 498
    int-to-long v14, v14

    .line 499
    invoke-static {v14, v15, v9}, Lmo0;->a(JLjava/nio/ByteOrder;)Lmo0;

    .line 500
    .line 501
    .line 502
    move-result-object v14

    .line 503
    invoke-interface {v10, v11, v14}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 504
    .line 505
    .line 506
    :cond_12
    const/4 v10, 0x2

    .line 507
    invoke-virtual {v13, v10}, Lqo0;->a(I)Ljava/util/Map;

    .line 508
    .line 509
    .line 510
    move-result-object v11

    .line 511
    invoke-interface {v11}, Ljava/util/Map;->isEmpty()Z

    .line 512
    .line 513
    .line 514
    move-result v11

    .line 515
    if-nez v11, :cond_13

    .line 516
    .line 517
    invoke-virtual {v13, v8}, Lqo0;->a(I)Ljava/util/Map;

    .line 518
    .line 519
    .line 520
    move-result-object v11

    .line 521
    sget-object v14, Lqo0;->b:[Lzo0;

    .line 522
    .line 523
    aget-object v14, v14, v10

    .line 524
    .line 525
    iget-object v14, v14, Lzo0;->b:Ljava/lang/String;

    .line 526
    .line 527
    aget v15, v6, v10

    .line 528
    .line 529
    move-object v10, v6

    .line 530
    int-to-long v5, v15

    .line 531
    invoke-static {v5, v6, v9}, Lmo0;->a(JLjava/nio/ByteOrder;)Lmo0;

    .line 532
    .line 533
    .line 534
    move-result-object v5

    .line 535
    invoke-interface {v11, v14, v5}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 536
    .line 537
    .line 538
    :goto_7
    const/4 v5, 0x3

    .line 539
    goto :goto_8

    .line 540
    :cond_13
    move-object v10, v6

    .line 541
    goto :goto_7

    .line 542
    :goto_8
    invoke-virtual {v13, v5}, Lqo0;->a(I)Ljava/util/Map;

    .line 543
    .line 544
    .line 545
    move-result-object v6

    .line 546
    invoke-interface {v6}, Ljava/util/Map;->isEmpty()Z

    .line 547
    .line 548
    .line 549
    move-result v6

    .line 550
    if-nez v6, :cond_14

    .line 551
    .line 552
    invoke-virtual {v13, v7}, Lqo0;->a(I)Ljava/util/Map;

    .line 553
    .line 554
    .line 555
    move-result-object v6

    .line 556
    sget-object v7, Lqo0;->b:[Lzo0;

    .line 557
    .line 558
    aget-object v7, v7, v5

    .line 559
    .line 560
    iget-object v7, v7, Lzo0;->b:Ljava/lang/String;

    .line 561
    .line 562
    aget v5, v10, v5

    .line 563
    .line 564
    int-to-long v14, v5

    .line 565
    invoke-static {v14, v15, v9}, Lmo0;->a(JLjava/nio/ByteOrder;)Lmo0;

    .line 566
    .line 567
    .line 568
    move-result-object v5

    .line 569
    invoke-interface {v6, v7, v5}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 570
    .line 571
    .line 572
    :cond_14
    int-to-short v5, v12

    .line 573
    invoke-virtual {v4, v5}, Lzl;->h(S)V

    .line 574
    .line 575
    .line 576
    sget-object v5, Lyo0;->c0:[B

    .line 577
    .line 578
    invoke-virtual {v4, v5}, Lzl;->write([B)V

    .line 579
    .line 580
    .line 581
    sget-object v5, Ljava/nio/ByteOrder;->BIG_ENDIAN:Ljava/nio/ByteOrder;

    .line 582
    .line 583
    const/16 v5, 0x4d4d

    .line 584
    .line 585
    invoke-virtual {v4, v5}, Lzl;->h(S)V

    .line 586
    .line 587
    .line 588
    iput-object v9, v4, Lzl;->X:Ljava/nio/ByteOrder;

    .line 589
    .line 590
    const/16 v5, 0x2a

    .line 591
    .line 592
    invoke-virtual {v4, v5}, Lzl;->h(S)V

    .line 593
    .line 594
    .line 595
    const/16 v5, 0x8

    .line 596
    .line 597
    invoke-virtual {v4, v5}, Lzl;->e(I)V

    .line 598
    .line 599
    .line 600
    move v5, v8

    .line 601
    :goto_9
    sget-object v6, Lqo0;->b:[Lzo0;

    .line 602
    .line 603
    const/4 v15, 0x4

    .line 604
    if-ge v5, v15, :cond_1a

    .line 605
    .line 606
    invoke-virtual {v13, v5}, Lqo0;->a(I)Ljava/util/Map;

    .line 607
    .line 608
    .line 609
    move-result-object v6

    .line 610
    invoke-interface {v6}, Ljava/util/Map;->isEmpty()Z

    .line 611
    .line 612
    .line 613
    move-result v6

    .line 614
    if-nez v6, :cond_19

    .line 615
    .line 616
    invoke-virtual {v13, v5}, Lqo0;->a(I)Ljava/util/Map;

    .line 617
    .line 618
    .line 619
    move-result-object v6

    .line 620
    invoke-interface {v6}, Ljava/util/Map;->size()I

    .line 621
    .line 622
    .line 623
    move-result v6

    .line 624
    int-to-short v6, v6

    .line 625
    invoke-virtual {v4, v6}, Lzl;->h(S)V

    .line 626
    .line 627
    .line 628
    aget v6, v10, v5

    .line 629
    .line 630
    const/4 v7, 0x2

    .line 631
    add-int/2addr v6, v7

    .line 632
    invoke-virtual {v13, v5}, Lqo0;->a(I)Ljava/util/Map;

    .line 633
    .line 634
    .line 635
    move-result-object v9

    .line 636
    invoke-interface {v9}, Ljava/util/Map;->size()I

    .line 637
    .line 638
    .line 639
    move-result v9

    .line 640
    mul-int/lit8 v9, v9, 0xc

    .line 641
    .line 642
    add-int/2addr v9, v6

    .line 643
    const/4 v15, 0x4

    .line 644
    add-int/2addr v9, v15

    .line 645
    invoke-virtual {v13, v5}, Lqo0;->a(I)Ljava/util/Map;

    .line 646
    .line 647
    .line 648
    move-result-object v6

    .line 649
    invoke-interface {v6}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 650
    .line 651
    .line 652
    move-result-object v6

    .line 653
    invoke-interface {v6}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 654
    .line 655
    .line 656
    move-result-object v6

    .line 657
    :cond_15
    :goto_a
    invoke-interface {v6}, Ljava/util/Iterator;->hasNext()Z

    .line 658
    .line 659
    .line 660
    move-result v11

    .line 661
    if-eqz v11, :cond_17

    .line 662
    .line 663
    invoke-interface {v6}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 664
    .line 665
    .line 666
    move-result-object v11

    .line 667
    check-cast v11, Ljava/util/Map$Entry;

    .line 668
    .line 669
    sget-object v12, Lpo0;->e:Ljava/util/ArrayList;

    .line 670
    .line 671
    invoke-interface {v12, v5}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 672
    .line 673
    .line 674
    move-result-object v12

    .line 675
    check-cast v12, Ljava/util/HashMap;

    .line 676
    .line 677
    invoke-interface {v11}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 678
    .line 679
    .line 680
    move-result-object v14

    .line 681
    invoke-virtual {v12, v14}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 682
    .line 683
    .line 684
    move-result-object v12

    .line 685
    check-cast v12, Lzo0;

    .line 686
    .line 687
    new-instance v14, Ljava/lang/StringBuilder;

    .line 688
    .line 689
    const-string v15, "Tag not supported: "

    .line 690
    .line 691
    invoke-direct {v14, v15}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 692
    .line 693
    .line 694
    invoke-interface {v11}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 695
    .line 696
    .line 697
    move-result-object v15

    .line 698
    check-cast v15, Ljava/lang/String;

    .line 699
    .line 700
    invoke-virtual {v14, v15}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 701
    .line 702
    .line 703
    const-string v15, ". Tag needs to be ported from ExifInterface to ExifData."

    .line 704
    .line 705
    invoke-virtual {v14, v15}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 706
    .line 707
    .line 708
    invoke-virtual {v14}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 709
    .line 710
    .line 711
    move-result-object v14

    .line 712
    invoke-static {v12, v14}, Lsv3;->d(Ljava/lang/Object;Ljava/lang/String;)V

    .line 713
    .line 714
    .line 715
    iget-char v12, v12, Lzo0;->a:C

    .line 716
    .line 717
    invoke-interface {v11}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 718
    .line 719
    .line 720
    move-result-object v11

    .line 721
    check-cast v11, Lmo0;

    .line 722
    .line 723
    sget-object v14, Lmo0;->f:[I

    .line 724
    .line 725
    iget-byte v15, v11, Lmo0;->a:B

    .line 726
    .line 727
    iget v7, v11, Lmo0;->b:I

    .line 728
    .line 729
    aget v14, v14, v15

    .line 730
    .line 731
    mul-int/2addr v14, v7

    .line 732
    int-to-short v12, v12

    .line 733
    invoke-virtual {v4, v12}, Lzl;->h(S)V

    .line 734
    .line 735
    .line 736
    iget-byte v12, v11, Lmo0;->a:B

    .line 737
    .line 738
    int-to-short v12, v12

    .line 739
    invoke-virtual {v4, v12}, Lzl;->h(S)V

    .line 740
    .line 741
    .line 742
    invoke-virtual {v4, v7}, Lzl;->e(I)V

    .line 743
    .line 744
    .line 745
    const/4 v15, 0x4

    .line 746
    if-le v14, v15, :cond_16

    .line 747
    .line 748
    int-to-long v11, v9

    .line 749
    long-to-int v7, v11

    .line 750
    invoke-virtual {v4, v7}, Lzl;->e(I)V

    .line 751
    .line 752
    .line 753
    add-int/2addr v9, v14

    .line 754
    goto :goto_a

    .line 755
    :cond_16
    iget-object v7, v11, Lmo0;->c:[B

    .line 756
    .line 757
    invoke-virtual {v4, v7}, Lzl;->write([B)V

    .line 758
    .line 759
    .line 760
    if-ge v14, v15, :cond_15

    .line 761
    .line 762
    :goto_b
    if-ge v14, v15, :cond_15

    .line 763
    .line 764
    iget-object v7, v4, Lzl;->Y:Ljava/io/OutputStream;

    .line 765
    .line 766
    invoke-virtual {v7, v8}, Ljava/io/OutputStream;->write(I)V

    .line 767
    .line 768
    .line 769
    add-int/lit8 v14, v14, 0x1

    .line 770
    .line 771
    const/4 v15, 0x4

    .line 772
    goto :goto_b

    .line 773
    :cond_17
    invoke-virtual {v4, v8}, Lzl;->e(I)V

    .line 774
    .line 775
    .line 776
    invoke-virtual {v13, v5}, Lqo0;->a(I)Ljava/util/Map;

    .line 777
    .line 778
    .line 779
    move-result-object v6

    .line 780
    invoke-interface {v6}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 781
    .line 782
    .line 783
    move-result-object v6

    .line 784
    invoke-interface {v6}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 785
    .line 786
    .line 787
    move-result-object v6

    .line 788
    :cond_18
    :goto_c
    invoke-interface {v6}, Ljava/util/Iterator;->hasNext()Z

    .line 789
    .line 790
    .line 791
    move-result v7

    .line 792
    if-eqz v7, :cond_19

    .line 793
    .line 794
    invoke-interface {v6}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 795
    .line 796
    .line 797
    move-result-object v7

    .line 798
    check-cast v7, Ljava/util/Map$Entry;

    .line 799
    .line 800
    invoke-interface {v7}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 801
    .line 802
    .line 803
    move-result-object v7

    .line 804
    check-cast v7, Lmo0;

    .line 805
    .line 806
    iget-object v7, v7, Lmo0;->c:[B

    .line 807
    .line 808
    array-length v9, v7

    .line 809
    const/4 v15, 0x4

    .line 810
    if-le v9, v15, :cond_18

    .line 811
    .line 812
    array-length v9, v7

    .line 813
    invoke-virtual {v4, v7, v8, v9}, Lzl;->write([BII)V

    .line 814
    .line 815
    .line 816
    goto :goto_c

    .line 817
    :cond_19
    add-int/lit8 v5, v5, 0x1

    .line 818
    .line 819
    goto/16 :goto_9

    .line 820
    .line 821
    :cond_1a
    sget-object v5, Ljava/nio/ByteOrder;->BIG_ENDIAN:Ljava/nio/ByteOrder;

    .line 822
    .line 823
    iput-object v5, v4, Lzl;->X:Ljava/nio/ByteOrder;

    .line 824
    .line 825
    goto/16 :goto_0

    .line 826
    .line 827
    :cond_1b
    const-string v0, "Not a valid jpeg image, cannot write exif"

    .line 828
    .line 829
    invoke-static {v0}, Lkk;->r(Ljava/lang/String;)V

    .line 830
    .line 831
    .line 832
    return-void

    .line 833
    :cond_1c
    if-lez v3, :cond_1d

    .line 834
    .line 835
    iget-object v0, v0, Ljava/io/FilterOutputStream;->out:Ljava/io/OutputStream;

    .line 836
    .line 837
    invoke-virtual {v0, v1, v2, v3}, Ljava/io/OutputStream;->write([BII)V

    .line 838
    .line 839
    .line 840
    :cond_1d
    return-void
.end method
