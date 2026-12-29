.class public abstract Lqy0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static volatile a:Lew1;

.field public static final b:Lou0;


# direct methods
.method static constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Lou0;

    .line 2
    .line 3
    const-string v1, "CLOSED"

    .line 4
    .line 5
    const/4 v2, 0x4

    .line 6
    invoke-direct {v0, v1, v2}, Lou0;-><init>(Ljava/lang/String;B)V

    .line 7
    .line 8
    .line 9
    sput-object v0, Lqy0;->b:Lou0;

    .line 10
    .line 11
    return-void
.end method

.method public static final a(Lfj2;JLkotlin/jvm/functions/Function2;)Ljava/lang/Object;
    .locals 6

    .line 1
    :cond_0
    move-object v1, p0

    .line 2
    :goto_0
    iget-wide v2, v1, Lfj2;->Z:J

    .line 3
    .line 4
    cmp-long p0, v2, p1

    .line 5
    .line 6
    if-ltz p0, :cond_1

    .line 7
    .line 8
    invoke-virtual {v1}, Lfj2;->c()Z

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    if-nez p0, :cond_1

    .line 13
    .line 14
    return-object v1

    .line 15
    :cond_1
    sget-object p0, Lfb;->a:Lsun/misc/Unsafe;

    .line 16
    .line 17
    sget-wide v2, Lx40;->W:J

    .line 18
    .line 19
    invoke-virtual {p0, v1, v2, v3}, Lsun/misc/Unsafe;->getObjectVolatile(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    sget-object v0, Lqy0;->b:Lou0;

    .line 24
    .line 25
    if-ne p0, v0, :cond_2

    .line 26
    .line 27
    return-object v0

    .line 28
    :cond_2
    check-cast p0, Lx40;

    .line 29
    .line 30
    check-cast p0, Lfj2;

    .line 31
    .line 32
    if-nez p0, :cond_0

    .line 33
    .line 34
    iget-wide v2, v1, Lfj2;->Z:J

    .line 35
    .line 36
    const-wide/16 v4, 0x1

    .line 37
    .line 38
    add-long/2addr v2, v4

    .line 39
    invoke-static {v2, v3}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    invoke-interface {p3, p0, v1}, Lkotlin/jvm/functions/Function2;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    move-object v5, p0

    .line 48
    check-cast v5, Lfj2;

    .line 49
    .line 50
    :cond_3
    sget-object v0, Lfb;->a:Lsun/misc/Unsafe;

    .line 51
    .line 52
    sget-wide v2, Lx40;->W:J

    .line 53
    .line 54
    const/4 v4, 0x0

    .line 55
    invoke-virtual/range {v0 .. v5}, Lsun/misc/Unsafe;->compareAndSwapObject(Ljava/lang/Object;JLjava/lang/Object;Ljava/lang/Object;)Z

    .line 56
    .line 57
    .line 58
    move-result p0

    .line 59
    if-eqz p0, :cond_5

    .line 60
    .line 61
    invoke-virtual {v1}, Lfj2;->c()Z

    .line 62
    .line 63
    .line 64
    move-result p0

    .line 65
    if-eqz p0, :cond_4

    .line 66
    .line 67
    invoke-virtual {v1}, Lx40;->d()V

    .line 68
    .line 69
    .line 70
    :cond_4
    move-object v1, v5

    .line 71
    goto :goto_0

    .line 72
    :cond_5
    invoke-virtual {v0, v1, v2, v3}, Lsun/misc/Unsafe;->getObjectVolatile(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 73
    .line 74
    .line 75
    move-result-object p0

    .line 76
    if-eqz p0, :cond_3

    .line 77
    .line 78
    goto :goto_0
.end method

.method public static b(Ljava/io/InputStream;)Ljc1;
    .locals 12

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lkc1;->d:Lkotlin/Lazy;

    .line 5
    .line 6
    invoke-interface {v0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    check-cast v0, Lkc1;

    .line 11
    .line 12
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    iget v1, v0, Lkc1;->a:I

    .line 16
    .line 17
    new-array v2, v1, [B

    .line 18
    .line 19
    invoke-virtual {p0}, Ljava/io/InputStream;->markSupported()Z

    .line 20
    .line 21
    .line 22
    move-result v3

    .line 23
    if-eqz v3, :cond_0

    .line 24
    .line 25
    :try_start_0
    invoke-virtual {p0, v1}, Ljava/io/InputStream;->mark(I)V

    .line 26
    .line 27
    .line 28
    invoke-static {p0, v2, v1}, Lzv3;->b(Ljava/io/InputStream;[BI)I

    .line 29
    .line 30
    .line 31
    move-result v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 32
    invoke-virtual {p0}, Ljava/io/InputStream;->reset()V

    .line 33
    .line 34
    .line 35
    goto :goto_0

    .line 36
    :catchall_0
    move-exception v0

    .line 37
    invoke-virtual {p0}, Ljava/io/InputStream;->reset()V

    .line 38
    .line 39
    .line 40
    throw v0

    .line 41
    :cond_0
    invoke-static {p0, v2, v1}, Lzv3;->b(Ljava/io/InputStream;[BI)I

    .line 42
    .line 43
    .line 44
    move-result v1

    .line 45
    :goto_0
    iget-object p0, v0, Lkc1;->b:Lyb0;

    .line 46
    .line 47
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 48
    .line 49
    .line 50
    const/16 p0, 0x10

    .line 51
    .line 52
    const/4 v3, 0x2

    .line 53
    const/16 v4, 0x8

    .line 54
    .line 55
    const/16 v5, 0xc

    .line 56
    .line 57
    const/4 v6, 0x1

    .line 58
    const/4 v7, 0x0

    .line 59
    const/16 v8, 0x14

    .line 60
    .line 61
    if-lt v1, v8, :cond_9

    .line 62
    .line 63
    sget-object v9, Lr93;->a:[B

    .line 64
    .line 65
    invoke-static {v7, v2, v9}, Lr93;->b(I[B[B)Z

    .line 66
    .line 67
    .line 68
    move-result v10

    .line 69
    if-eqz v10, :cond_a

    .line 70
    .line 71
    sget-object v10, Lr93;->b:[B

    .line 72
    .line 73
    invoke-static {v4, v2, v10}, Lr93;->b(I[B[B)Z

    .line 74
    .line 75
    .line 76
    move-result v11

    .line 77
    if-eqz v11, :cond_a

    .line 78
    .line 79
    if-lt v1, v8, :cond_8

    .line 80
    .line 81
    invoke-static {v7, v2, v9}, Lr93;->b(I[B[B)Z

    .line 82
    .line 83
    .line 84
    move-result v9

    .line 85
    if-eqz v9, :cond_8

    .line 86
    .line 87
    invoke-static {v4, v2, v10}, Lr93;->b(I[B[B)Z

    .line 88
    .line 89
    .line 90
    move-result v4

    .line 91
    if-eqz v4, :cond_8

    .line 92
    .line 93
    sget-object v4, Lr93;->c:[B

    .line 94
    .line 95
    invoke-static {v5, v2, v4}, Lr93;->b(I[B[B)Z

    .line 96
    .line 97
    .line 98
    move-result v4

    .line 99
    if-eqz v4, :cond_1

    .line 100
    .line 101
    sget-object p0, Lzb0;->f:Ljc1;

    .line 102
    .line 103
    goto/16 :goto_7

    .line 104
    .line 105
    :cond_1
    sget-object v4, Lr93;->d:[B

    .line 106
    .line 107
    invoke-static {v5, v2, v4}, Lr93;->b(I[B[B)Z

    .line 108
    .line 109
    .line 110
    move-result v4

    .line 111
    if-eqz v4, :cond_2

    .line 112
    .line 113
    sget-object p0, Lzb0;->g:Ljc1;

    .line 114
    .line 115
    goto/16 :goto_7

    .line 116
    .line 117
    :cond_2
    const/16 v4, 0x15

    .line 118
    .line 119
    if-lt v1, v4, :cond_7

    .line 120
    .line 121
    sget-object v1, Lr93;->e:[B

    .line 122
    .line 123
    invoke-static {v5, v2, v1}, Lr93;->b(I[B[B)Z

    .line 124
    .line 125
    .line 126
    move-result v4

    .line 127
    if-eqz v4, :cond_7

    .line 128
    .line 129
    invoke-static {v5, v2, v1}, Lr93;->b(I[B[B)Z

    .line 130
    .line 131
    .line 132
    move-result v4

    .line 133
    aget-byte v9, v2, v8

    .line 134
    .line 135
    and-int/2addr v9, v3

    .line 136
    if-ne v9, v3, :cond_3

    .line 137
    .line 138
    move v3, v6

    .line 139
    goto :goto_1

    .line 140
    :cond_3
    move v3, v7

    .line 141
    :goto_1
    if-eqz v4, :cond_4

    .line 142
    .line 143
    if-eqz v3, :cond_4

    .line 144
    .line 145
    sget-object p0, Lzb0;->j:Ljc1;

    .line 146
    .line 147
    goto/16 :goto_7

    .line 148
    .line 149
    :cond_4
    invoke-static {v5, v2, v1}, Lr93;->b(I[B[B)Z

    .line 150
    .line 151
    .line 152
    move-result v1

    .line 153
    aget-byte v2, v2, v8

    .line 154
    .line 155
    and-int/2addr v2, p0

    .line 156
    if-eq v2, p0, :cond_5

    .line 157
    .line 158
    move v6, v7

    .line 159
    :cond_5
    if-eqz v1, :cond_6

    .line 160
    .line 161
    if-eqz v6, :cond_6

    .line 162
    .line 163
    sget-object p0, Lzb0;->i:Ljc1;

    .line 164
    .line 165
    goto/16 :goto_7

    .line 166
    .line 167
    :cond_6
    sget-object p0, Lzb0;->h:Ljc1;

    .line 168
    .line 169
    goto/16 :goto_7

    .line 170
    .line 171
    :cond_7
    sget-object p0, Ljc1;->c:Ljc1;

    .line 172
    .line 173
    goto/16 :goto_7

    .line 174
    .line 175
    :cond_8
    const-string p0, "Check failed."

    .line 176
    .line 177
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 178
    .line 179
    .line 180
    const/4 p0, 0x0

    .line 181
    goto/16 :goto_7

    .line 182
    .line 183
    :cond_9
    sget-object v8, Lr93;->a:[B

    .line 184
    .line 185
    :cond_a
    sget-object v8, Lyb0;->b:[B

    .line 186
    .line 187
    const/4 v9, 0x3

    .line 188
    if-lt v1, v9, :cond_b

    .line 189
    .line 190
    invoke-static {v7, v2, v8}, Lif1;->b(I[B[B)Z

    .line 191
    .line 192
    .line 193
    move-result v8

    .line 194
    if-eqz v8, :cond_b

    .line 195
    .line 196
    sget-object p0, Lzb0;->a:Ljc1;

    .line 197
    .line 198
    goto/16 :goto_7

    .line 199
    .line 200
    :cond_b
    sget-object v8, Lyb0;->d:[B

    .line 201
    .line 202
    if-lt v1, v4, :cond_c

    .line 203
    .line 204
    invoke-static {v7, v2, v8}, Lif1;->b(I[B[B)Z

    .line 205
    .line 206
    .line 207
    move-result v8

    .line 208
    if-eqz v8, :cond_c

    .line 209
    .line 210
    sget-object p0, Lzb0;->b:Ljc1;

    .line 211
    .line 212
    goto/16 :goto_7

    .line 213
    .line 214
    :cond_c
    const/4 v8, 0x6

    .line 215
    if-lt v1, v8, :cond_d

    .line 216
    .line 217
    sget-object v8, Lyb0;->f:[B

    .line 218
    .line 219
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 220
    .line 221
    .line 222
    invoke-static {v7, v2, v8}, Lif1;->b(I[B[B)Z

    .line 223
    .line 224
    .line 225
    move-result v8

    .line 226
    if-nez v8, :cond_1b

    .line 227
    .line 228
    sget-object v8, Lyb0;->g:[B

    .line 229
    .line 230
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 231
    .line 232
    .line 233
    invoke-static {v7, v2, v8}, Lif1;->b(I[B[B)Z

    .line 234
    .line 235
    .line 236
    move-result v8

    .line 237
    if-nez v8, :cond_1b

    .line 238
    .line 239
    :cond_d
    sget-object v8, Lyb0;->h:[B

    .line 240
    .line 241
    array-length v10, v8

    .line 242
    if-ge v1, v10, :cond_e

    .line 243
    .line 244
    move v8, v7

    .line 245
    goto :goto_2

    .line 246
    :cond_e
    invoke-static {v7, v2, v8}, Lif1;->b(I[B[B)Z

    .line 247
    .line 248
    .line 249
    move-result v8

    .line 250
    :goto_2
    if-eqz v8, :cond_f

    .line 251
    .line 252
    sget-object p0, Lzb0;->d:Ljc1;

    .line 253
    .line 254
    goto/16 :goto_7

    .line 255
    .line 256
    :cond_f
    sget-object v8, Lyb0;->j:[B

    .line 257
    .line 258
    array-length v10, v8

    .line 259
    if-ge v1, v10, :cond_10

    .line 260
    .line 261
    move v8, v7

    .line 262
    goto :goto_3

    .line 263
    :cond_10
    invoke-static {v7, v2, v8}, Lif1;->b(I[B[B)Z

    .line 264
    .line 265
    .line 266
    move-result v8

    .line 267
    :goto_3
    if-eqz v8, :cond_11

    .line 268
    .line 269
    sget-object p0, Lzb0;->e:Ljc1;

    .line 270
    .line 271
    goto/16 :goto_7

    .line 272
    .line 273
    :cond_11
    const/4 v8, 0x4

    .line 274
    if-lt v1, v5, :cond_13

    .line 275
    .line 276
    array-length v10, v2

    .line 277
    if-ge v10, v8, :cond_12

    .line 278
    .line 279
    const/4 p0, -0x1

    .line 280
    goto :goto_4

    .line 281
    :cond_12
    aget-byte v10, v2, v7

    .line 282
    .line 283
    and-int/lit16 v10, v10, 0xff

    .line 284
    .line 285
    shl-int/lit8 v10, v10, 0x18

    .line 286
    .line 287
    aget-byte v6, v2, v6

    .line 288
    .line 289
    and-int/lit16 v6, v6, 0xff

    .line 290
    .line 291
    shl-int/2addr v6, p0

    .line 292
    or-int/2addr v10, v6

    .line 293
    aget-byte p0, v2, v3

    .line 294
    .line 295
    and-int/lit16 p0, p0, 0xff

    .line 296
    .line 297
    shl-int/2addr p0, v4

    .line 298
    or-int/2addr v10, p0

    .line 299
    aget-byte p0, v2, v9

    .line 300
    .line 301
    and-int/lit16 p0, p0, 0xff

    .line 302
    .line 303
    or-int/2addr p0, v10

    .line 304
    :goto_4
    if-lt p0, v4, :cond_13

    .line 305
    .line 306
    sget-object p0, Lyb0;->r:[B

    .line 307
    .line 308
    invoke-static {v8, v2, p0}, Lif1;->b(I[B[B)Z

    .line 309
    .line 310
    .line 311
    move-result p0

    .line 312
    if-nez p0, :cond_14

    .line 313
    .line 314
    :cond_13
    move p0, v7

    .line 315
    goto :goto_5

    .line 316
    :cond_14
    sget-object p0, Lyb0;->s:[B

    .line 317
    .line 318
    invoke-static {v4, v2, p0}, Lif1;->b(I[B[B)Z

    .line 319
    .line 320
    .line 321
    move-result p0

    .line 322
    :goto_5
    if-eqz p0, :cond_15

    .line 323
    .line 324
    sget-object p0, Lzb0;->n:Ljc1;

    .line 325
    .line 326
    goto :goto_7

    .line 327
    :cond_15
    if-lt v1, v5, :cond_17

    .line 328
    .line 329
    aget-byte p0, v2, v9

    .line 330
    .line 331
    if-lt p0, v4, :cond_17

    .line 332
    .line 333
    sget-object p0, Lyb0;->l:[B

    .line 334
    .line 335
    invoke-static {v8, v2, p0}, Lif1;->b(I[B[B)Z

    .line 336
    .line 337
    .line 338
    move-result p0

    .line 339
    if-eqz p0, :cond_17

    .line 340
    .line 341
    sget-object p0, Lyb0;->m:[[B

    .line 342
    .line 343
    array-length v3, p0

    .line 344
    move v5, v7

    .line 345
    :goto_6
    if-ge v5, v3, :cond_17

    .line 346
    .line 347
    aget-object v6, p0, v5

    .line 348
    .line 349
    invoke-static {v4, v2, v6}, Lif1;->b(I[B[B)Z

    .line 350
    .line 351
    .line 352
    move-result v6

    .line 353
    if-eqz v6, :cond_16

    .line 354
    .line 355
    sget-object p0, Lzb0;->k:Ljc1;

    .line 356
    .line 357
    goto :goto_7

    .line 358
    :cond_16
    add-int/lit8 v5, v5, 0x1

    .line 359
    .line 360
    goto :goto_6

    .line 361
    :cond_17
    if-lt v1, v8, :cond_18

    .line 362
    .line 363
    sget-object p0, Lyb0;->q:[B

    .line 364
    .line 365
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 366
    .line 367
    .line 368
    invoke-static {v7, v2, p0}, Lif1;->b(I[B[B)Z

    .line 369
    .line 370
    .line 371
    move-result p0

    .line 372
    if-eqz p0, :cond_18

    .line 373
    .line 374
    sget-object p0, Lzb0;->m:Ljc1;

    .line 375
    .line 376
    goto :goto_7

    .line 377
    :cond_18
    sget p0, Lyb0;->p:I

    .line 378
    .line 379
    if-lt v1, p0, :cond_1a

    .line 380
    .line 381
    sget-object p0, Lyb0;->n:[B

    .line 382
    .line 383
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 384
    .line 385
    .line 386
    invoke-static {v7, v2, p0}, Lif1;->b(I[B[B)Z

    .line 387
    .line 388
    .line 389
    move-result p0

    .line 390
    if-nez p0, :cond_19

    .line 391
    .line 392
    sget-object p0, Lyb0;->o:[B

    .line 393
    .line 394
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 395
    .line 396
    .line 397
    invoke-static {v7, v2, p0}, Lif1;->b(I[B[B)Z

    .line 398
    .line 399
    .line 400
    move-result p0

    .line 401
    if-eqz p0, :cond_1a

    .line 402
    .line 403
    :cond_19
    sget-object p0, Lzb0;->l:Ljc1;

    .line 404
    .line 405
    goto :goto_7

    .line 406
    :cond_1a
    sget-object p0, Ljc1;->c:Ljc1;

    .line 407
    .line 408
    goto :goto_7

    .line 409
    :cond_1b
    sget-object p0, Lzb0;->c:Ljc1;

    .line 410
    .line 411
    :goto_7
    sget-object v1, Lzb0;->m:Ljc1;

    .line 412
    .line 413
    invoke-static {p0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 414
    .line 415
    .line 416
    move-result v1

    .line 417
    if-eqz v1, :cond_1c

    .line 418
    .line 419
    iget-boolean v0, v0, Lkc1;->c:Z

    .line 420
    .line 421
    if-nez v0, :cond_1c

    .line 422
    .line 423
    sget-object p0, Ljc1;->c:Ljc1;

    .line 424
    .line 425
    :cond_1c
    sget-object v0, Ljc1;->c:Ljc1;

    .line 426
    .line 427
    if-eq p0, v0, :cond_1d

    .line 428
    .line 429
    return-object p0

    .line 430
    :cond_1d
    return-object v0
.end method

.method public static final c()V
    .locals 2

    .line 1
    sget-object v0, Lqy0;->a:Lew1;

    .line 2
    .line 3
    if-nez v0, :cond_1

    .line 4
    .line 5
    const-class v0, Lqy0;

    .line 6
    .line 7
    monitor-enter v0

    .line 8
    :try_start_0
    sget-object v1, Lqy0;->a:Lew1;

    .line 9
    .line 10
    if-nez v1, :cond_0

    .line 11
    .line 12
    new-instance v1, Lew1;

    .line 13
    .line 14
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 15
    .line 16
    .line 17
    sput-object v1, Lqy0;->a:Lew1;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 18
    .line 19
    :cond_0
    monitor-exit v0

    .line 20
    goto :goto_0

    .line 21
    :catchall_0
    move-exception v1

    .line 22
    monitor-exit v0

    .line 23
    throw v1

    .line 24
    :cond_1
    :goto_0
    return-void
.end method
