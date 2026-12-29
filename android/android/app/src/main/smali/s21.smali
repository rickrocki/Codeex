.class public final Ls21;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsn2;


# instance fields
.field public W:B

.field public final X:Lfb2;

.field public final Y:Ljava/util/zip/Inflater;

.field public final Z:Lqe1;

.field public final a0:Ljava/util/zip/CRC32;


# direct methods
.method public constructor <init>(Lsn2;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    new-instance v0, Lfb2;

    .line 8
    .line 9
    invoke-direct {v0, p1}, Lfb2;-><init>(Lsn2;)V

    .line 10
    .line 11
    .line 12
    iput-object v0, p0, Ls21;->X:Lfb2;

    .line 13
    .line 14
    new-instance p1, Ljava/util/zip/Inflater;

    .line 15
    .line 16
    const/4 v1, 0x1

    .line 17
    invoke-direct {p1, v1}, Ljava/util/zip/Inflater;-><init>(Z)V

    .line 18
    .line 19
    .line 20
    iput-object p1, p0, Ls21;->Y:Ljava/util/zip/Inflater;

    .line 21
    .line 22
    new-instance v1, Lqe1;

    .line 23
    .line 24
    invoke-direct {v1, v0, p1}, Lqe1;-><init>(Lfb2;Ljava/util/zip/Inflater;)V

    .line 25
    .line 26
    .line 27
    iput-object v1, p0, Ls21;->Z:Lqe1;

    .line 28
    .line 29
    new-instance p1, Ljava/util/zip/CRC32;

    .line 30
    .line 31
    invoke-direct {p1}, Ljava/util/zip/CRC32;-><init>()V

    .line 32
    .line 33
    .line 34
    iput-object p1, p0, Ls21;->a0:Ljava/util/zip/CRC32;

    .line 35
    .line 36
    return-void
.end method

.method public static d(IILjava/lang/String;)V
    .locals 3

    .line 1
    if-ne p1, p0, :cond_0

    .line 2
    .line 3
    return-void

    .line 4
    :cond_0
    new-instance v0, Ljava/io/IOException;

    .line 5
    .line 6
    invoke-static {p1}, Lzj;->c(I)Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    const/16 v1, 0x8

    .line 11
    .line 12
    const/16 v2, 0x30

    .line 13
    .line 14
    invoke-static {p1, v1, v2}, Lrq2;->C(Ljava/lang/String;IC)Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object p1

    .line 18
    invoke-static {p0}, Lzj;->c(I)Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    invoke-static {p0, v1, v2}, Lrq2;->C(Ljava/lang/String;IC)Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    new-instance v1, Ljava/lang/StringBuilder;

    .line 27
    .line 28
    invoke-direct {v1, p2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    const-string p2, ": actual 0x"

    .line 32
    .line 33
    invoke-virtual {v1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 34
    .line 35
    .line 36
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    const-string p1, " != expected 0x"

    .line 40
    .line 41
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 42
    .line 43
    .line 44
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 45
    .line 46
    .line 47
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object p0

    .line 51
    invoke-direct {v0, p0}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 52
    .line 53
    .line 54
    throw v0
.end method


# virtual methods
.method public final close()V
    .locals 0

    .line 1
    iget-object p0, p0, Ls21;->Z:Lqe1;

    .line 2
    .line 3
    invoke-virtual {p0}, Lqe1;->close()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final e(Luk;JJ)V
    .locals 4

    .line 1
    iget-object p1, p1, Luk;->W:Lej2;

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    :goto_0
    iget v0, p1, Lej2;->c:I

    .line 7
    .line 8
    iget v1, p1, Lej2;->b:I

    .line 9
    .line 10
    sub-int/2addr v0, v1

    .line 11
    int-to-long v0, v0

    .line 12
    cmp-long v2, p2, v0

    .line 13
    .line 14
    if-ltz v2, :cond_0

    .line 15
    .line 16
    sub-long/2addr p2, v0

    .line 17
    iget-object p1, p1, Lej2;->f:Lej2;

    .line 18
    .line 19
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    goto :goto_0

    .line 23
    :cond_0
    :goto_1
    const-wide/16 v0, 0x0

    .line 24
    .line 25
    cmp-long v2, p4, v0

    .line 26
    .line 27
    if-lez v2, :cond_1

    .line 28
    .line 29
    iget v2, p1, Lej2;->b:I

    .line 30
    .line 31
    int-to-long v2, v2

    .line 32
    add-long/2addr v2, p2

    .line 33
    long-to-int p2, v2

    .line 34
    iget p3, p1, Lej2;->c:I

    .line 35
    .line 36
    sub-int/2addr p3, p2

    .line 37
    int-to-long v2, p3

    .line 38
    invoke-static {v2, v3, p4, p5}, Ljava/lang/Math;->min(JJ)J

    .line 39
    .line 40
    .line 41
    move-result-wide v2

    .line 42
    long-to-int p3, v2

    .line 43
    iget-object v2, p0, Ls21;->a0:Ljava/util/zip/CRC32;

    .line 44
    .line 45
    iget-object v3, p1, Lej2;->a:[B

    .line 46
    .line 47
    invoke-virtual {v2, v3, p2, p3}, Ljava/util/zip/CRC32;->update([BII)V

    .line 48
    .line 49
    .line 50
    int-to-long p2, p3

    .line 51
    sub-long/2addr p4, p2

    .line 52
    iget-object p1, p1, Lej2;->f:Lej2;

    .line 53
    .line 54
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 55
    .line 56
    .line 57
    move-wide p2, v0

    .line 58
    goto :goto_1

    .line 59
    :cond_1
    return-void
.end method

.method public final read(Luk;J)J
    .locals 28

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v6, p1

    .line 4
    .line 5
    move-wide/from16 v7, p2

    .line 6
    .line 7
    iget-object v9, v0, Ls21;->X:Lfb2;

    .line 8
    .line 9
    iget-object v1, v9, Lfb2;->X:Luk;

    .line 10
    .line 11
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    const-wide/16 v10, 0x0

    .line 15
    .line 16
    cmp-long v2, v7, v10

    .line 17
    .line 18
    if-ltz v2, :cond_11

    .line 19
    .line 20
    if-nez v2, :cond_0

    .line 21
    .line 22
    return-wide v10

    .line 23
    :cond_0
    iget-byte v2, v0, Ls21;->W:B

    .line 24
    .line 25
    iget-object v12, v0, Ls21;->a0:Ljava/util/zip/CRC32;

    .line 26
    .line 27
    const/4 v13, 0x1

    .line 28
    const-wide/16 v14, -0x1

    .line 29
    .line 30
    if-nez v2, :cond_d

    .line 31
    .line 32
    const-wide/16 v2, 0xa

    .line 33
    .line 34
    invoke-virtual {v9, v2, v3}, Lfb2;->x(J)V

    .line 35
    .line 36
    .line 37
    const-wide/16 v2, 0x3

    .line 38
    .line 39
    invoke-virtual {v1, v2, v3}, Luk;->o(J)B

    .line 40
    .line 41
    .line 42
    move-result v16

    .line 43
    shr-int/lit8 v2, v16, 0x1

    .line 44
    .line 45
    and-int/2addr v2, v13

    .line 46
    const/16 v17, 0x0

    .line 47
    .line 48
    if-ne v2, v13, :cond_1

    .line 49
    .line 50
    move/from16 v18, v13

    .line 51
    .line 52
    goto :goto_0

    .line 53
    :cond_1
    move/from16 v18, v17

    .line 54
    .line 55
    :goto_0
    if-eqz v18, :cond_2

    .line 56
    .line 57
    const-wide/16 v2, 0x0

    .line 58
    .line 59
    const-wide/16 v4, 0xa

    .line 60
    .line 61
    invoke-virtual/range {v0 .. v5}, Ls21;->e(Luk;JJ)V

    .line 62
    .line 63
    .line 64
    :cond_2
    invoke-virtual {v9}, Lfb2;->v()S

    .line 65
    .line 66
    .line 67
    move-result v0

    .line 68
    const-string v2, "ID1ID2"

    .line 69
    .line 70
    const/16 v3, 0x1f8b

    .line 71
    .line 72
    invoke-static {v3, v0, v2}, Ls21;->d(IILjava/lang/String;)V

    .line 73
    .line 74
    .line 75
    const-wide/16 v2, 0x8

    .line 76
    .line 77
    invoke-virtual {v9, v2, v3}, Lfb2;->z(J)V

    .line 78
    .line 79
    .line 80
    shr-int/lit8 v0, v16, 0x2

    .line 81
    .line 82
    and-int/2addr v0, v13

    .line 83
    const v19, 0xff00

    .line 84
    .line 85
    .line 86
    const-wide/16 v2, 0x2

    .line 87
    .line 88
    if-ne v0, v13, :cond_5

    .line 89
    .line 90
    invoke-virtual {v9, v2, v3}, Lfb2;->x(J)V

    .line 91
    .line 92
    .line 93
    if-eqz v18, :cond_3

    .line 94
    .line 95
    move-wide v4, v2

    .line 96
    const-wide/16 v2, 0x0

    .line 97
    .line 98
    move-wide/from16 v20, v4

    .line 99
    .line 100
    const-wide/16 v4, 0x2

    .line 101
    .line 102
    move-object/from16 v0, p0

    .line 103
    .line 104
    move-wide/from16 v22, v10

    .line 105
    .line 106
    move-wide/from16 v10, v20

    .line 107
    .line 108
    invoke-virtual/range {v0 .. v5}, Ls21;->e(Luk;JJ)V

    .line 109
    .line 110
    .line 111
    goto :goto_1

    .line 112
    :cond_3
    move-wide/from16 v22, v10

    .line 113
    .line 114
    move-wide v10, v2

    .line 115
    :goto_1
    invoke-virtual {v1}, Luk;->J()S

    .line 116
    .line 117
    .line 118
    move-result v0

    .line 119
    and-int v2, v0, v19

    .line 120
    .line 121
    ushr-int/lit8 v2, v2, 0x8

    .line 122
    .line 123
    and-int/lit16 v0, v0, 0xff

    .line 124
    .line 125
    shl-int/lit8 v0, v0, 0x8

    .line 126
    .line 127
    or-int/2addr v2, v0

    .line 128
    int-to-short v0, v2

    .line 129
    const v2, 0xffff

    .line 130
    .line 131
    .line 132
    and-int/2addr v0, v2

    .line 133
    int-to-long v4, v0

    .line 134
    invoke-virtual {v9, v4, v5}, Lfb2;->x(J)V

    .line 135
    .line 136
    .line 137
    if-eqz v18, :cond_4

    .line 138
    .line 139
    const-wide/16 v2, 0x0

    .line 140
    .line 141
    move-object/from16 v0, p0

    .line 142
    .line 143
    invoke-virtual/range {v0 .. v5}, Ls21;->e(Luk;JJ)V

    .line 144
    .line 145
    .line 146
    :cond_4
    move-object/from16 v20, v1

    .line 147
    .line 148
    invoke-virtual {v9, v4, v5}, Lfb2;->z(J)V

    .line 149
    .line 150
    .line 151
    goto :goto_2

    .line 152
    :cond_5
    move-object/from16 v20, v1

    .line 153
    .line 154
    move-wide/from16 v22, v10

    .line 155
    .line 156
    move-wide v10, v2

    .line 157
    :goto_2
    shr-int/lit8 v0, v16, 0x3

    .line 158
    .line 159
    and-int/2addr v0, v13

    .line 160
    const-wide/16 v24, 0x1

    .line 161
    .line 162
    if-ne v0, v13, :cond_8

    .line 163
    .line 164
    const-wide/16 v2, 0x0

    .line 165
    .line 166
    const-wide v4, 0x7fffffffffffffffL

    .line 167
    .line 168
    .line 169
    .line 170
    .line 171
    move-object v0, v9

    .line 172
    move/from16 v1, v17

    .line 173
    .line 174
    invoke-virtual/range {v0 .. v5}, Lfb2;->e(BJJ)J

    .line 175
    .line 176
    .line 177
    move-result-wide v26

    .line 178
    cmp-long v0, v26, v14

    .line 179
    .line 180
    if-eqz v0, :cond_7

    .line 181
    .line 182
    if-eqz v18, :cond_6

    .line 183
    .line 184
    const-wide/16 v2, 0x0

    .line 185
    .line 186
    add-long v4, v26, v24

    .line 187
    .line 188
    move-object/from16 v0, p0

    .line 189
    .line 190
    move-object/from16 v1, v20

    .line 191
    .line 192
    invoke-virtual/range {v0 .. v5}, Ls21;->e(Luk;JJ)V

    .line 193
    .line 194
    .line 195
    :cond_6
    add-long v0, v26, v24

    .line 196
    .line 197
    invoke-virtual {v9, v0, v1}, Lfb2;->z(J)V

    .line 198
    .line 199
    .line 200
    goto :goto_3

    .line 201
    :cond_7
    new-instance v0, Ljava/io/EOFException;

    .line 202
    .line 203
    invoke-direct {v0}, Ljava/io/EOFException;-><init>()V

    .line 204
    .line 205
    .line 206
    throw v0

    .line 207
    :cond_8
    :goto_3
    shr-int/lit8 v16, v16, 0x4

    .line 208
    .line 209
    and-int/lit8 v0, v16, 0x1

    .line 210
    .line 211
    if-ne v0, v13, :cond_b

    .line 212
    .line 213
    const-wide/16 v2, 0x0

    .line 214
    .line 215
    const-wide v4, 0x7fffffffffffffffL

    .line 216
    .line 217
    .line 218
    .line 219
    .line 220
    move-object v0, v9

    .line 221
    move/from16 v1, v17

    .line 222
    .line 223
    invoke-virtual/range {v0 .. v5}, Lfb2;->e(BJJ)J

    .line 224
    .line 225
    .line 226
    move-result-wide v16

    .line 227
    cmp-long v0, v16, v14

    .line 228
    .line 229
    if-eqz v0, :cond_a

    .line 230
    .line 231
    if-eqz v18, :cond_9

    .line 232
    .line 233
    const-wide/16 v2, 0x0

    .line 234
    .line 235
    add-long v4, v16, v24

    .line 236
    .line 237
    move-object/from16 v0, p0

    .line 238
    .line 239
    move-object/from16 v1, v20

    .line 240
    .line 241
    invoke-virtual/range {v0 .. v5}, Ls21;->e(Luk;JJ)V

    .line 242
    .line 243
    .line 244
    goto :goto_4

    .line 245
    :cond_9
    move-object/from16 v0, p0

    .line 246
    .line 247
    move-object/from16 v1, v20

    .line 248
    .line 249
    :goto_4
    add-long v2, v16, v24

    .line 250
    .line 251
    invoke-virtual {v9, v2, v3}, Lfb2;->z(J)V

    .line 252
    .line 253
    .line 254
    goto :goto_5

    .line 255
    :cond_a
    new-instance v0, Ljava/io/EOFException;

    .line 256
    .line 257
    invoke-direct {v0}, Ljava/io/EOFException;-><init>()V

    .line 258
    .line 259
    .line 260
    throw v0

    .line 261
    :cond_b
    move-object/from16 v0, p0

    .line 262
    .line 263
    move-object/from16 v1, v20

    .line 264
    .line 265
    :goto_5
    if-eqz v18, :cond_c

    .line 266
    .line 267
    invoke-virtual {v9, v10, v11}, Lfb2;->x(J)V

    .line 268
    .line 269
    .line 270
    invoke-virtual {v1}, Luk;->J()S

    .line 271
    .line 272
    .line 273
    move-result v1

    .line 274
    and-int v19, v1, v19

    .line 275
    .line 276
    ushr-int/lit8 v19, v19, 0x8

    .line 277
    .line 278
    and-int/lit16 v1, v1, 0xff

    .line 279
    .line 280
    shl-int/lit8 v1, v1, 0x8

    .line 281
    .line 282
    or-int v1, v19, v1

    .line 283
    .line 284
    int-to-short v1, v1

    .line 285
    invoke-virtual {v12}, Ljava/util/zip/CRC32;->getValue()J

    .line 286
    .line 287
    .line 288
    move-result-wide v2

    .line 289
    long-to-int v2, v2

    .line 290
    int-to-short v2, v2

    .line 291
    const-string v3, "FHCRC"

    .line 292
    .line 293
    invoke-static {v1, v2, v3}, Ls21;->d(IILjava/lang/String;)V

    .line 294
    .line 295
    .line 296
    invoke-virtual {v12}, Ljava/util/zip/CRC32;->reset()V

    .line 297
    .line 298
    .line 299
    :cond_c
    iput-byte v13, v0, Ls21;->W:B

    .line 300
    .line 301
    move v2, v13

    .line 302
    goto :goto_6

    .line 303
    :cond_d
    move-wide/from16 v22, v10

    .line 304
    .line 305
    :goto_6
    const/4 v10, 0x2

    .line 306
    if-ne v2, v13, :cond_f

    .line 307
    .line 308
    iget-wide v2, v6, Luk;->X:J

    .line 309
    .line 310
    iget-object v1, v0, Ls21;->Z:Lqe1;

    .line 311
    .line 312
    invoke-virtual {v1, v6, v7, v8}, Lqe1;->read(Luk;J)J

    .line 313
    .line 314
    .line 315
    move-result-wide v4

    .line 316
    cmp-long v1, v4, v14

    .line 317
    .line 318
    if-eqz v1, :cond_e

    .line 319
    .line 320
    move-object v1, v6

    .line 321
    invoke-virtual/range {v0 .. v5}, Ls21;->e(Luk;JJ)V

    .line 322
    .line 323
    .line 324
    return-wide v4

    .line 325
    :cond_e
    iput-byte v10, v0, Ls21;->W:B

    .line 326
    .line 327
    move v2, v10

    .line 328
    :cond_f
    if-ne v2, v10, :cond_10

    .line 329
    .line 330
    invoke-virtual {v9}, Lfb2;->s()I

    .line 331
    .line 332
    .line 333
    move-result v1

    .line 334
    invoke-virtual {v12}, Ljava/util/zip/CRC32;->getValue()J

    .line 335
    .line 336
    .line 337
    move-result-wide v2

    .line 338
    long-to-int v2, v2

    .line 339
    const-string v3, "CRC"

    .line 340
    .line 341
    invoke-static {v1, v2, v3}, Ls21;->d(IILjava/lang/String;)V

    .line 342
    .line 343
    .line 344
    invoke-virtual {v9}, Lfb2;->s()I

    .line 345
    .line 346
    .line 347
    move-result v1

    .line 348
    iget-object v2, v0, Ls21;->Y:Ljava/util/zip/Inflater;

    .line 349
    .line 350
    invoke-virtual {v2}, Ljava/util/zip/Inflater;->getBytesWritten()J

    .line 351
    .line 352
    .line 353
    move-result-wide v2

    .line 354
    long-to-int v2, v2

    .line 355
    const-string v3, "ISIZE"

    .line 356
    .line 357
    invoke-static {v1, v2, v3}, Ls21;->d(IILjava/lang/String;)V

    .line 358
    .line 359
    .line 360
    const/4 v1, 0x3

    .line 361
    iput-byte v1, v0, Ls21;->W:B

    .line 362
    .line 363
    invoke-virtual {v9}, Lfb2;->d()Z

    .line 364
    .line 365
    .line 366
    move-result v0

    .line 367
    if-nez v0, :cond_10

    .line 368
    .line 369
    const-string v0, "gzip finished without exhausting source"

    .line 370
    .line 371
    invoke-static {v0}, Lkk;->r(Ljava/lang/String;)V

    .line 372
    .line 373
    .line 374
    return-wide v22

    .line 375
    :cond_10
    return-wide v14

    .line 376
    :cond_11
    move-wide/from16 v22, v10

    .line 377
    .line 378
    const-string v0, "byteCount < 0: "

    .line 379
    .line 380
    invoke-static {v0, v7, v8}, Lo50;->m(Ljava/lang/String;J)Ljava/lang/String;

    .line 381
    .line 382
    .line 383
    move-result-object v0

    .line 384
    invoke-static {v0}, Lkk;->e(Ljava/lang/Object;)V

    .line 385
    .line 386
    .line 387
    return-wide v22
.end method

.method public final timeout()Llx2;
    .locals 0

    .line 1
    iget-object p0, p0, Ls21;->X:Lfb2;

    .line 2
    .line 3
    iget-object p0, p0, Lfb2;->W:Lsn2;

    .line 4
    .line 5
    invoke-interface {p0}, Lsn2;->timeout()Llx2;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method
