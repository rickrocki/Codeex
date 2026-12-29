.class public final Lh93;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/io/Closeable;


# instance fields
.field public final W:Luk;

.field public final X:Luk;

.field public Y:Z

.field public Z:Lwr1;

.field public final a0:[B

.field public final b0:Lrk;

.field public final c0:Leb2;

.field public final d0:Ljava/util/Random;

.field public final e0:Z

.field public final f0:Z

.field public final g0:S


# direct methods
.method public constructor <init>(Leb2;Ljava/util/Random;ZZJ)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lh93;->c0:Leb2;

    .line 5
    .line 6
    iput-object p2, p0, Lh93;->d0:Ljava/util/Random;

    .line 7
    .line 8
    iput-boolean p3, p0, Lh93;->e0:Z

    .line 9
    .line 10
    iput-boolean p4, p0, Lh93;->f0:Z

    .line 11
    .line 12
    long-to-int p2, p5

    .line 13
    iput-short p2, p0, Lh93;->g0:S

    .line 14
    .line 15
    new-instance p2, Luk;

    .line 16
    .line 17
    invoke-direct {p2}, Ljava/lang/Object;-><init>()V

    .line 18
    .line 19
    .line 20
    iput-object p2, p0, Lh93;->W:Luk;

    .line 21
    .line 22
    iget-object p1, p1, Leb2;->X:Luk;

    .line 23
    .line 24
    iput-object p1, p0, Lh93;->X:Luk;

    .line 25
    .line 26
    const/4 p1, 0x4

    .line 27
    new-array p1, p1, [B

    .line 28
    .line 29
    iput-object p1, p0, Lh93;->a0:[B

    .line 30
    .line 31
    new-instance p1, Lrk;

    .line 32
    .line 33
    invoke-direct {p1}, Lrk;-><init>()V

    .line 34
    .line 35
    .line 36
    iput-object p1, p0, Lh93;->b0:Lrk;

    .line 37
    .line 38
    return-void
.end method


# virtual methods
.method public final close()V
    .locals 0

    .line 1
    iget-object p0, p0, Lh93;->Z:Lwr1;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Lwr1;->close()V

    .line 6
    .line 7
    .line 8
    :cond_0
    return-void
.end method

.method public final d(Lfm;I)V
    .locals 5

    .line 1
    iget-boolean v0, p0, Lh93;->Y:Z

    .line 2
    .line 3
    if-nez v0, :cond_2

    .line 4
    .line 5
    invoke-virtual {p1}, Lfm;->c()I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    int-to-long v1, v0

    .line 10
    const-wide/16 v3, 0x7d

    .line 11
    .line 12
    cmp-long v1, v1, v3

    .line 13
    .line 14
    if-gtz v1, :cond_1

    .line 15
    .line 16
    or-int/lit16 p2, p2, 0x80

    .line 17
    .line 18
    iget-object v1, p0, Lh93;->X:Luk;

    .line 19
    .line 20
    invoke-virtual {v1, p2}, Luk;->U(I)V

    .line 21
    .line 22
    .line 23
    or-int/lit16 p2, v0, 0x80

    .line 24
    .line 25
    invoke-virtual {v1, p2}, Luk;->U(I)V

    .line 26
    .line 27
    .line 28
    iget-object p2, p0, Lh93;->a0:[B

    .line 29
    .line 30
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 31
    .line 32
    .line 33
    iget-object v2, p0, Lh93;->d0:Ljava/util/Random;

    .line 34
    .line 35
    invoke-virtual {v2, p2}, Ljava/util/Random;->nextBytes([B)V

    .line 36
    .line 37
    .line 38
    const/4 v2, 0x0

    .line 39
    array-length v3, p2

    .line 40
    invoke-virtual {v1, p2, v2, v3}, Luk;->write([BII)V

    .line 41
    .line 42
    .line 43
    if-lez v0, :cond_0

    .line 44
    .line 45
    iget-wide v2, v1, Luk;->X:J

    .line 46
    .line 47
    invoke-virtual {v1, p1}, Luk;->T(Lfm;)V

    .line 48
    .line 49
    .line 50
    iget-object p1, p0, Lh93;->b0:Lrk;

    .line 51
    .line 52
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 53
    .line 54
    .line 55
    invoke-virtual {v1, p1}, Luk;->v(Lrk;)Lrk;

    .line 56
    .line 57
    .line 58
    invoke-virtual {p1, v2, v3}, Lrk;->e(J)I

    .line 59
    .line 60
    .line 61
    invoke-static {p1, p2}, Lqz3;->d(Lrk;[B)V

    .line 62
    .line 63
    .line 64
    invoke-virtual {p1}, Lrk;->close()V

    .line 65
    .line 66
    .line 67
    :cond_0
    iget-object p0, p0, Lh93;->c0:Leb2;

    .line 68
    .line 69
    invoke-virtual {p0}, Leb2;->flush()V

    .line 70
    .line 71
    .line 72
    return-void

    .line 73
    :cond_1
    const-string p0, "Payload size must be less than or equal to 125"

    .line 74
    .line 75
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 76
    .line 77
    .line 78
    return-void

    .line 79
    :cond_2
    const-string p0, "closed"

    .line 80
    .line 81
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 82
    .line 83
    .line 84
    return-void
.end method

.method public final e(Lfm;I)V
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move/from16 v1, p2

    .line 4
    .line 5
    iget-boolean v2, v0, Lh93;->Y:Z

    .line 6
    .line 7
    const-string v3, "closed"

    .line 8
    .line 9
    if-nez v2, :cond_c

    .line 10
    .line 11
    iget-object v2, v0, Lh93;->W:Luk;

    .line 12
    .line 13
    move-object/from16 v4, p1

    .line 14
    .line 15
    invoke-virtual {v2, v4}, Luk;->T(Lfm;)V

    .line 16
    .line 17
    .line 18
    or-int/lit16 v5, v1, 0x80

    .line 19
    .line 20
    iget-boolean v6, v0, Lh93;->e0:Z

    .line 21
    .line 22
    const/4 v7, 0x0

    .line 23
    const-wide/16 v8, 0x0

    .line 24
    .line 25
    if-eqz v6, :cond_6

    .line 26
    .line 27
    invoke-virtual {v4}, Lfm;->c()I

    .line 28
    .line 29
    .line 30
    move-result v4

    .line 31
    int-to-long v10, v4

    .line 32
    iget-short v4, v0, Lh93;->g0:S

    .line 33
    .line 34
    int-to-long v12, v4

    .line 35
    cmp-long v4, v10, v12

    .line 36
    .line 37
    if-ltz v4, :cond_6

    .line 38
    .line 39
    iget-object v4, v0, Lh93;->Z:Lwr1;

    .line 40
    .line 41
    if-nez v4, :cond_0

    .line 42
    .line 43
    new-instance v4, Lwr1;

    .line 44
    .line 45
    iget-boolean v5, v0, Lh93;->f0:Z

    .line 46
    .line 47
    invoke-direct {v4, v7, v5}, Lwr1;-><init>(BZ)V

    .line 48
    .line 49
    .line 50
    iput-object v4, v0, Lh93;->Z:Lwr1;

    .line 51
    .line 52
    :cond_0
    iget-object v5, v4, Lwr1;->a0:Ljava/io/Closeable;

    .line 53
    .line 54
    check-cast v5, Lod0;

    .line 55
    .line 56
    iget-object v6, v4, Lwr1;->X:Luk;

    .line 57
    .line 58
    iget-wide v10, v6, Luk;->X:J

    .line 59
    .line 60
    cmp-long v10, v10, v8

    .line 61
    .line 62
    if-nez v10, :cond_5

    .line 63
    .line 64
    iget-boolean v10, v4, Lwr1;->Y:Z

    .line 65
    .line 66
    if-eqz v10, :cond_1

    .line 67
    .line 68
    iget-object v4, v4, Lwr1;->Z:Ljava/lang/Object;

    .line 69
    .line 70
    check-cast v4, Ljava/util/zip/Deflater;

    .line 71
    .line 72
    invoke-virtual {v4}, Ljava/util/zip/Deflater;->reset()V

    .line 73
    .line 74
    .line 75
    :cond_1
    iget-wide v10, v2, Luk;->X:J

    .line 76
    .line 77
    invoke-virtual {v5, v2, v10, v11}, Lod0;->write(Luk;J)V

    .line 78
    .line 79
    .line 80
    invoke-virtual {v5}, Lod0;->flush()V

    .line 81
    .line 82
    .line 83
    sget-object v4, Lxr1;->a:Lfm;

    .line 84
    .line 85
    iget-wide v10, v6, Luk;->X:J

    .line 86
    .line 87
    iget-object v5, v4, Lfm;->W:[B

    .line 88
    .line 89
    array-length v12, v5

    .line 90
    int-to-long v12, v12

    .line 91
    sub-long v12, v10, v12

    .line 92
    .line 93
    array-length v14, v5

    .line 94
    cmp-long v15, v12, v8

    .line 95
    .line 96
    if-ltz v15, :cond_3

    .line 97
    .line 98
    if-ltz v14, :cond_3

    .line 99
    .line 100
    sub-long/2addr v10, v12

    .line 101
    move-wide v15, v8

    .line 102
    int-to-long v8, v14

    .line 103
    cmp-long v8, v10, v8

    .line 104
    .line 105
    if-ltz v8, :cond_4

    .line 106
    .line 107
    array-length v5, v5

    .line 108
    if-lt v5, v14, :cond_4

    .line 109
    .line 110
    move v5, v7

    .line 111
    :goto_0
    if-ge v5, v14, :cond_2

    .line 112
    .line 113
    int-to-long v8, v5

    .line 114
    add-long/2addr v8, v12

    .line 115
    invoke-virtual {v6, v8, v9}, Luk;->o(J)B

    .line 116
    .line 117
    .line 118
    move-result v8

    .line 119
    iget-object v9, v4, Lfm;->W:[B

    .line 120
    .line 121
    aget-byte v9, v9, v5

    .line 122
    .line 123
    if-ne v8, v9, :cond_4

    .line 124
    .line 125
    add-int/lit8 v5, v5, 0x1

    .line 126
    .line 127
    goto :goto_0

    .line 128
    :cond_2
    iget-wide v4, v6, Luk;->X:J

    .line 129
    .line 130
    const-wide/16 v8, 0x4

    .line 131
    .line 132
    sub-long/2addr v4, v8

    .line 133
    sget-object v8, Lzj;->a:Lrk;

    .line 134
    .line 135
    invoke-virtual {v6, v8}, Luk;->v(Lrk;)Lrk;

    .line 136
    .line 137
    .line 138
    move-result-object v8

    .line 139
    :try_start_0
    invoke-virtual {v8, v4, v5}, Lrk;->d(J)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 140
    .line 141
    .line 142
    invoke-virtual {v8}, Lrk;->close()V

    .line 143
    .line 144
    .line 145
    goto :goto_1

    .line 146
    :catchall_0
    move-exception v0

    .line 147
    move-object v1, v0

    .line 148
    :try_start_1
    throw v1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 149
    :catchall_1
    move-exception v0

    .line 150
    invoke-static {v8, v1}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 151
    .line 152
    .line 153
    throw v0

    .line 154
    :cond_3
    move-wide v15, v8

    .line 155
    :cond_4
    invoke-virtual {v6, v7}, Luk;->U(I)V

    .line 156
    .line 157
    .line 158
    :goto_1
    iget-wide v4, v6, Luk;->X:J

    .line 159
    .line 160
    invoke-virtual {v2, v6, v4, v5}, Luk;->write(Luk;J)V

    .line 161
    .line 162
    .line 163
    or-int/lit16 v5, v1, 0xc0

    .line 164
    .line 165
    goto :goto_2

    .line 166
    :cond_5
    const-string v0, "Failed requirement."

    .line 167
    .line 168
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 169
    .line 170
    .line 171
    return-void

    .line 172
    :cond_6
    move-wide v15, v8

    .line 173
    :goto_2
    iget-wide v8, v2, Luk;->X:J

    .line 174
    .line 175
    iget-object v1, v0, Lh93;->X:Luk;

    .line 176
    .line 177
    invoke-virtual {v1, v5}, Luk;->U(I)V

    .line 178
    .line 179
    .line 180
    const-wide/16 v4, 0x7d

    .line 181
    .line 182
    cmp-long v4, v8, v4

    .line 183
    .line 184
    if-gtz v4, :cond_7

    .line 185
    .line 186
    long-to-int v4, v8

    .line 187
    const/16 v5, 0x80

    .line 188
    .line 189
    or-int/2addr v5, v4

    .line 190
    invoke-virtual {v1, v5}, Luk;->U(I)V

    .line 191
    .line 192
    .line 193
    goto/16 :goto_3

    .line 194
    .line 195
    :cond_7
    const-wide/32 v4, 0xffff

    .line 196
    .line 197
    .line 198
    cmp-long v4, v8, v4

    .line 199
    .line 200
    if-gtz v4, :cond_8

    .line 201
    .line 202
    const/16 v4, 0xfe

    .line 203
    .line 204
    invoke-virtual {v1, v4}, Luk;->U(I)V

    .line 205
    .line 206
    .line 207
    long-to-int v4, v8

    .line 208
    invoke-virtual {v1, v4}, Luk;->m0(I)V

    .line 209
    .line 210
    .line 211
    goto :goto_3

    .line 212
    :cond_8
    const/16 v4, 0xff

    .line 213
    .line 214
    invoke-virtual {v1, v4}, Luk;->U(I)V

    .line 215
    .line 216
    .line 217
    const/16 v4, 0x8

    .line 218
    .line 219
    invoke-virtual {v1, v4}, Luk;->R(I)Lej2;

    .line 220
    .line 221
    .line 222
    move-result-object v5

    .line 223
    iget-object v6, v5, Lej2;->a:[B

    .line 224
    .line 225
    iget v10, v5, Lej2;->c:I

    .line 226
    .line 227
    add-int/lit8 v11, v10, 0x1

    .line 228
    .line 229
    const/16 v12, 0x38

    .line 230
    .line 231
    ushr-long v12, v8, v12

    .line 232
    .line 233
    const-wide/16 v17, 0xff

    .line 234
    .line 235
    and-long v12, v12, v17

    .line 236
    .line 237
    long-to-int v12, v12

    .line 238
    int-to-byte v12, v12

    .line 239
    aput-byte v12, v6, v10

    .line 240
    .line 241
    add-int/lit8 v12, v10, 0x2

    .line 242
    .line 243
    const/16 v13, 0x30

    .line 244
    .line 245
    ushr-long v13, v8, v13

    .line 246
    .line 247
    and-long v13, v13, v17

    .line 248
    .line 249
    long-to-int v13, v13

    .line 250
    int-to-byte v13, v13

    .line 251
    aput-byte v13, v6, v11

    .line 252
    .line 253
    add-int/lit8 v11, v10, 0x3

    .line 254
    .line 255
    const/16 v13, 0x28

    .line 256
    .line 257
    ushr-long v13, v8, v13

    .line 258
    .line 259
    and-long v13, v13, v17

    .line 260
    .line 261
    long-to-int v13, v13

    .line 262
    int-to-byte v13, v13

    .line 263
    aput-byte v13, v6, v12

    .line 264
    .line 265
    add-int/lit8 v12, v10, 0x4

    .line 266
    .line 267
    const/16 v13, 0x20

    .line 268
    .line 269
    ushr-long v13, v8, v13

    .line 270
    .line 271
    and-long v13, v13, v17

    .line 272
    .line 273
    long-to-int v13, v13

    .line 274
    int-to-byte v13, v13

    .line 275
    aput-byte v13, v6, v11

    .line 276
    .line 277
    add-int/lit8 v11, v10, 0x5

    .line 278
    .line 279
    const/16 v13, 0x18

    .line 280
    .line 281
    ushr-long v13, v8, v13

    .line 282
    .line 283
    and-long v13, v13, v17

    .line 284
    .line 285
    long-to-int v13, v13

    .line 286
    int-to-byte v13, v13

    .line 287
    aput-byte v13, v6, v12

    .line 288
    .line 289
    add-int/lit8 v12, v10, 0x6

    .line 290
    .line 291
    const/16 v13, 0x10

    .line 292
    .line 293
    ushr-long v13, v8, v13

    .line 294
    .line 295
    and-long v13, v13, v17

    .line 296
    .line 297
    long-to-int v13, v13

    .line 298
    int-to-byte v13, v13

    .line 299
    aput-byte v13, v6, v11

    .line 300
    .line 301
    add-int/lit8 v11, v10, 0x7

    .line 302
    .line 303
    ushr-long v13, v8, v4

    .line 304
    .line 305
    and-long v13, v13, v17

    .line 306
    .line 307
    long-to-int v13, v13

    .line 308
    int-to-byte v13, v13

    .line 309
    aput-byte v13, v6, v12

    .line 310
    .line 311
    add-int/2addr v10, v4

    .line 312
    and-long v12, v8, v17

    .line 313
    .line 314
    long-to-int v4, v12

    .line 315
    int-to-byte v4, v4

    .line 316
    aput-byte v4, v6, v11

    .line 317
    .line 318
    iput v10, v5, Lej2;->c:I

    .line 319
    .line 320
    iget-wide v4, v1, Luk;->X:J

    .line 321
    .line 322
    const-wide/16 v10, 0x8

    .line 323
    .line 324
    add-long/2addr v4, v10

    .line 325
    iput-wide v4, v1, Luk;->X:J

    .line 326
    .line 327
    :goto_3
    iget-object v4, v0, Lh93;->a0:[B

    .line 328
    .line 329
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 330
    .line 331
    .line 332
    iget-object v5, v0, Lh93;->d0:Ljava/util/Random;

    .line 333
    .line 334
    invoke-virtual {v5, v4}, Ljava/util/Random;->nextBytes([B)V

    .line 335
    .line 336
    .line 337
    array-length v5, v4

    .line 338
    invoke-virtual {v1, v4, v7, v5}, Luk;->write([BII)V

    .line 339
    .line 340
    .line 341
    cmp-long v5, v8, v15

    .line 342
    .line 343
    if-lez v5, :cond_9

    .line 344
    .line 345
    iget-object v5, v0, Lh93;->b0:Lrk;

    .line 346
    .line 347
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 348
    .line 349
    .line 350
    invoke-virtual {v2, v5}, Luk;->v(Lrk;)Lrk;

    .line 351
    .line 352
    .line 353
    move-wide v6, v15

    .line 354
    invoke-virtual {v5, v6, v7}, Lrk;->e(J)I

    .line 355
    .line 356
    .line 357
    invoke-static {v5, v4}, Lqz3;->d(Lrk;[B)V

    .line 358
    .line 359
    .line 360
    invoke-virtual {v5}, Lrk;->close()V

    .line 361
    .line 362
    .line 363
    goto :goto_4

    .line 364
    :cond_9
    move-wide v6, v15

    .line 365
    :goto_4
    invoke-virtual {v1, v2, v8, v9}, Luk;->write(Luk;J)V

    .line 366
    .line 367
    .line 368
    iget-object v0, v0, Lh93;->c0:Leb2;

    .line 369
    .line 370
    iget-boolean v1, v0, Leb2;->Y:Z

    .line 371
    .line 372
    if-nez v1, :cond_b

    .line 373
    .line 374
    iget-object v1, v0, Leb2;->X:Luk;

    .line 375
    .line 376
    iget-wide v2, v1, Luk;->X:J

    .line 377
    .line 378
    cmp-long v4, v2, v6

    .line 379
    .line 380
    if-lez v4, :cond_a

    .line 381
    .line 382
    iget-object v0, v0, Leb2;->W:Lcn2;

    .line 383
    .line 384
    invoke-interface {v0, v1, v2, v3}, Lcn2;->write(Luk;J)V

    .line 385
    .line 386
    .line 387
    :cond_a
    return-void

    .line 388
    :cond_b
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 389
    .line 390
    .line 391
    return-void

    .line 392
    :cond_c
    invoke-static {v3}, Lkk;->r(Ljava/lang/String;)V

    .line 393
    .line 394
    .line 395
    return-void
.end method
