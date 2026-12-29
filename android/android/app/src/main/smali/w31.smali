.class public final Lw31;
.super Lu31;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public Z:J

.field public a0:Z

.field public final b0:Ly41;

.field public final synthetic c0:Lz31;


# direct methods
.method public constructor <init>(Lz31;Ly41;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lw31;->c0:Lz31;

    .line 5
    .line 6
    invoke-direct {p0, p1}, Lu31;-><init>(Lz31;)V

    .line 7
    .line 8
    .line 9
    iput-object p2, p0, Lw31;->b0:Ly41;

    .line 10
    .line 11
    const-wide/16 p1, -0x1

    .line 12
    .line 13
    iput-wide p1, p0, Lw31;->Z:J

    .line 14
    .line 15
    const/4 p1, 0x1

    .line 16
    iput-boolean p1, p0, Lw31;->a0:Z

    .line 17
    .line 18
    return-void
.end method


# virtual methods
.method public final close()V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lu31;->X:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    iget-boolean v0, p0, Lw31;->a0:Z

    .line 7
    .line 8
    if-eqz v0, :cond_1

    .line 9
    .line 10
    sget-object v0, Lh43;->a:[B

    .line 11
    .line 12
    sget-object v0, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 13
    .line 14
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    const/16 v0, 0x64

    .line 18
    .line 19
    :try_start_0
    invoke-static {p0, v0}, Lh43;->t(Lsn2;I)Z

    .line 20
    .line 21
    .line 22
    move-result v0
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0

    .line 23
    goto :goto_0

    .line 24
    :catch_0
    const/4 v0, 0x0

    .line 25
    :goto_0
    if-nez v0, :cond_1

    .line 26
    .line 27
    iget-object v0, p0, Lw31;->c0:Lz31;

    .line 28
    .line 29
    iget-object v0, v0, Lz31;->e:Lnb2;

    .line 30
    .line 31
    invoke-virtual {v0}, Lnb2;->k()V

    .line 32
    .line 33
    .line 34
    invoke-virtual {p0}, Lu31;->d()V

    .line 35
    .line 36
    .line 37
    :cond_1
    const/4 v0, 0x1

    .line 38
    iput-boolean v0, p0, Lu31;->X:Z

    .line 39
    .line 40
    return-void
.end method

.method public final read(Luk;J)J
    .locals 18

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-wide/from16 v1, p2

    .line 4
    .line 5
    iget-object v3, v0, Lw31;->c0:Lz31;

    .line 6
    .line 7
    iget-object v4, v3, Lz31;->f:Lfb2;

    .line 8
    .line 9
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    const-wide/16 v5, 0x0

    .line 13
    .line 14
    cmp-long v7, v1, v5

    .line 15
    .line 16
    if-ltz v7, :cond_f

    .line 17
    .line 18
    iget-boolean v7, v0, Lu31;->X:Z

    .line 19
    .line 20
    if-nez v7, :cond_e

    .line 21
    .line 22
    iget-boolean v7, v0, Lw31;->a0:Z

    .line 23
    .line 24
    const-wide/16 v8, -0x1

    .line 25
    .line 26
    if-eqz v7, :cond_a

    .line 27
    .line 28
    iget-wide v10, v0, Lw31;->Z:J

    .line 29
    .line 30
    cmp-long v7, v10, v5

    .line 31
    .line 32
    if-eqz v7, :cond_0

    .line 33
    .line 34
    cmp-long v7, v10, v8

    .line 35
    .line 36
    if-nez v7, :cond_b

    .line 37
    .line 38
    :cond_0
    const-string v7, "expected chunk size and optional extensions but was \""

    .line 39
    .line 40
    cmp-long v10, v10, v8

    .line 41
    .line 42
    const-wide v11, 0x7fffffffffffffffL

    .line 43
    .line 44
    .line 45
    .line 46
    .line 47
    if-eqz v10, :cond_1

    .line 48
    .line 49
    invoke-virtual {v4, v11, v12}, Lfb2;->w(J)Ljava/lang/String;

    .line 50
    .line 51
    .line 52
    :cond_1
    :try_start_0
    iget-object v10, v4, Lfb2;->X:Luk;

    .line 53
    .line 54
    const-wide/16 v13, 0x1

    .line 55
    .line 56
    invoke-virtual {v4, v13, v14}, Lfb2;->x(J)V

    .line 57
    .line 58
    .line 59
    const/4 v13, 0x0

    .line 60
    move v14, v13

    .line 61
    :goto_0
    add-int/lit8 v15, v14, 0x1

    .line 62
    .line 63
    move-wide/from16 v16, v5

    .line 64
    .line 65
    int-to-long v5, v15

    .line 66
    invoke-virtual {v4, v5, v6}, Lfb2;->W(J)Z

    .line 67
    .line 68
    .line 69
    move-result v5

    .line 70
    if-eqz v5, :cond_6

    .line 71
    .line 72
    int-to-long v5, v14

    .line 73
    invoke-virtual {v10, v5, v6}, Luk;->o(J)B

    .line 74
    .line 75
    .line 76
    move-result v5

    .line 77
    const/16 v6, 0x30

    .line 78
    .line 79
    if-lt v5, v6, :cond_2

    .line 80
    .line 81
    const/16 v6, 0x39

    .line 82
    .line 83
    if-le v5, v6, :cond_4

    .line 84
    .line 85
    :cond_2
    const/16 v6, 0x61

    .line 86
    .line 87
    if-lt v5, v6, :cond_3

    .line 88
    .line 89
    const/16 v6, 0x66

    .line 90
    .line 91
    if-le v5, v6, :cond_4

    .line 92
    .line 93
    :cond_3
    const/16 v6, 0x41

    .line 94
    .line 95
    if-lt v5, v6, :cond_5

    .line 96
    .line 97
    const/16 v6, 0x46

    .line 98
    .line 99
    if-gt v5, v6, :cond_5

    .line 100
    .line 101
    :cond_4
    move v14, v15

    .line 102
    move-wide/from16 v5, v16

    .line 103
    .line 104
    goto :goto_0

    .line 105
    :cond_5
    if-nez v14, :cond_6

    .line 106
    .line 107
    new-instance v0, Ljava/lang/NumberFormatException;

    .line 108
    .line 109
    const/16 v1, 0x10

    .line 110
    .line 111
    invoke-static {v1}, Lcy3;->a(I)V

    .line 112
    .line 113
    .line 114
    invoke-static {v5, v1}, Ljava/lang/Integer;->toString(II)Ljava/lang/String;

    .line 115
    .line 116
    .line 117
    move-result-object v1

    .line 118
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 119
    .line 120
    .line 121
    const-string v2, "Expected leading [0-9a-fA-F] character but was 0x"

    .line 122
    .line 123
    invoke-virtual {v2, v1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 124
    .line 125
    .line 126
    move-result-object v1

    .line 127
    invoke-direct {v0, v1}, Ljava/lang/NumberFormatException;-><init>(Ljava/lang/String;)V

    .line 128
    .line 129
    .line 130
    throw v0

    .line 131
    :cond_6
    invoke-virtual {v10}, Luk;->E()J

    .line 132
    .line 133
    .line 134
    move-result-wide v5

    .line 135
    iput-wide v5, v0, Lw31;->Z:J

    .line 136
    .line 137
    invoke-virtual {v4, v11, v12}, Lfb2;->w(J)Ljava/lang/String;

    .line 138
    .line 139
    .line 140
    move-result-object v4

    .line 141
    invoke-static {v4}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 142
    .line 143
    .line 144
    move-result-object v4

    .line 145
    invoke-virtual {v4}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 146
    .line 147
    .line 148
    move-result-object v4

    .line 149
    iget-wide v5, v0, Lw31;->Z:J

    .line 150
    .line 151
    cmp-long v5, v5, v16

    .line 152
    .line 153
    if-ltz v5, :cond_d

    .line 154
    .line 155
    invoke-virtual {v4}, Ljava/lang/String;->length()I

    .line 156
    .line 157
    .line 158
    move-result v5

    .line 159
    if-lez v5, :cond_7

    .line 160
    .line 161
    const-string v5, ";"

    .line 162
    .line 163
    invoke-static {v4, v5, v13}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 164
    .line 165
    .line 166
    move-result v5
    :try_end_0
    .catch Ljava/lang/NumberFormatException; {:try_start_0 .. :try_end_0} :catch_0

    .line 167
    if-eqz v5, :cond_d

    .line 168
    .line 169
    :cond_7
    iget-wide v4, v0, Lw31;->Z:J

    .line 170
    .line 171
    cmp-long v4, v4, v16

    .line 172
    .line 173
    if-nez v4, :cond_9

    .line 174
    .line 175
    iput-boolean v13, v0, Lw31;->a0:Z

    .line 176
    .line 177
    iget-object v4, v3, Lz31;->b:Li31;

    .line 178
    .line 179
    new-instance v5, Lg31;

    .line 180
    .line 181
    invoke-direct {v5, v13}, Lg31;-><init>(B)V

    .line 182
    .line 183
    .line 184
    :goto_1
    iget-object v6, v4, Li31;->X:Ljava/lang/Object;

    .line 185
    .line 186
    check-cast v6, Lfb2;

    .line 187
    .line 188
    iget-wide v10, v4, Li31;->W:J

    .line 189
    .line 190
    invoke-virtual {v6, v10, v11}, Lfb2;->w(J)Ljava/lang/String;

    .line 191
    .line 192
    .line 193
    move-result-object v6

    .line 194
    iget-wide v10, v4, Li31;->W:J

    .line 195
    .line 196
    invoke-virtual {v6}, Ljava/lang/String;->length()I

    .line 197
    .line 198
    .line 199
    move-result v7

    .line 200
    int-to-long v12, v7

    .line 201
    sub-long/2addr v10, v12

    .line 202
    iput-wide v10, v4, Li31;->W:J

    .line 203
    .line 204
    invoke-virtual {v6}, Ljava/lang/String;->length()I

    .line 205
    .line 206
    .line 207
    move-result v7

    .line 208
    if-nez v7, :cond_8

    .line 209
    .line 210
    invoke-virtual {v5}, Lg31;->e()Lh31;

    .line 211
    .line 212
    .line 213
    move-result-object v4

    .line 214
    iput-object v4, v3, Lz31;->c:Lh31;

    .line 215
    .line 216
    iget-object v4, v3, Lz31;->d:Loy1;

    .line 217
    .line 218
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 219
    .line 220
    .line 221
    iget-object v4, v4, Loy1;->f0:Lz60;

    .line 222
    .line 223
    iget-object v5, v3, Lz31;->c:Lh31;

    .line 224
    .line 225
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 226
    .line 227
    .line 228
    iget-object v6, v0, Lw31;->b0:Ly41;

    .line 229
    .line 230
    invoke-static {v4, v6, v5}, Lv41;->b(Lz60;Ly41;Lh31;)V

    .line 231
    .line 232
    .line 233
    invoke-virtual {v0}, Lu31;->d()V

    .line 234
    .line 235
    .line 236
    goto :goto_2

    .line 237
    :cond_8
    invoke-virtual {v5, v6}, Lg31;->c(Ljava/lang/String;)V

    .line 238
    .line 239
    .line 240
    goto :goto_1

    .line 241
    :cond_9
    :goto_2
    iget-boolean v4, v0, Lw31;->a0:Z

    .line 242
    .line 243
    if-nez v4, :cond_b

    .line 244
    .line 245
    :cond_a
    return-wide v8

    .line 246
    :cond_b
    iget-wide v4, v0, Lw31;->Z:J

    .line 247
    .line 248
    invoke-static {v1, v2, v4, v5}, Ljava/lang/Math;->min(JJ)J

    .line 249
    .line 250
    .line 251
    move-result-wide v1

    .line 252
    move-object/from16 v4, p1

    .line 253
    .line 254
    invoke-super {v0, v4, v1, v2}, Lu31;->read(Luk;J)J

    .line 255
    .line 256
    .line 257
    move-result-wide v1

    .line 258
    cmp-long v4, v1, v8

    .line 259
    .line 260
    if-eqz v4, :cond_c

    .line 261
    .line 262
    iget-wide v3, v0, Lw31;->Z:J

    .line 263
    .line 264
    sub-long/2addr v3, v1

    .line 265
    iput-wide v3, v0, Lw31;->Z:J

    .line 266
    .line 267
    return-wide v1

    .line 268
    :cond_c
    iget-object v1, v3, Lz31;->e:Lnb2;

    .line 269
    .line 270
    invoke-virtual {v1}, Lnb2;->k()V

    .line 271
    .line 272
    .line 273
    new-instance v1, Ljava/net/ProtocolException;

    .line 274
    .line 275
    const-string v2, "unexpected end of stream"

    .line 276
    .line 277
    invoke-direct {v1, v2}, Ljava/net/ProtocolException;-><init>(Ljava/lang/String;)V

    .line 278
    .line 279
    .line 280
    invoke-virtual {v0}, Lu31;->d()V

    .line 281
    .line 282
    .line 283
    throw v1

    .line 284
    :cond_d
    :try_start_1
    new-instance v1, Ljava/net/ProtocolException;

    .line 285
    .line 286
    new-instance v2, Ljava/lang/StringBuilder;

    .line 287
    .line 288
    invoke-direct {v2, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 289
    .line 290
    .line 291
    iget-wide v5, v0, Lw31;->Z:J

    .line 292
    .line 293
    invoke-virtual {v2, v5, v6}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 294
    .line 295
    .line 296
    invoke-virtual {v2, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 297
    .line 298
    .line 299
    const/16 v0, 0x22

    .line 300
    .line 301
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 302
    .line 303
    .line 304
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 305
    .line 306
    .line 307
    move-result-object v0

    .line 308
    invoke-direct {v1, v0}, Ljava/net/ProtocolException;-><init>(Ljava/lang/String;)V

    .line 309
    .line 310
    .line 311
    throw v1
    :try_end_1
    .catch Ljava/lang/NumberFormatException; {:try_start_1 .. :try_end_1} :catch_0

    .line 312
    :catch_0
    move-exception v0

    .line 313
    new-instance v1, Ljava/net/ProtocolException;

    .line 314
    .line 315
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 316
    .line 317
    .line 318
    move-result-object v0

    .line 319
    invoke-direct {v1, v0}, Ljava/net/ProtocolException;-><init>(Ljava/lang/String;)V

    .line 320
    .line 321
    .line 322
    throw v1

    .line 323
    :cond_e
    move-wide/from16 v16, v5

    .line 324
    .line 325
    const-string v0, "closed"

    .line 326
    .line 327
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 328
    .line 329
    .line 330
    return-wide v16

    .line 331
    :cond_f
    move-wide/from16 v16, v5

    .line 332
    .line 333
    const-string v0, "byteCount < 0: "

    .line 334
    .line 335
    invoke-static {v0, v1, v2}, Lo50;->m(Ljava/lang/String;J)Ljava/lang/String;

    .line 336
    .line 337
    .line 338
    move-result-object v0

    .line 339
    invoke-static {v0}, Lkk;->e(Ljava/lang/Object;)V

    .line 340
    .line 341
    .line 342
    return-wide v16
.end method
