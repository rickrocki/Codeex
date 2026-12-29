.class public abstract Lyj3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static a(Landroid/view/Surface;ILwp2;Landroid/os/Handler;)Lx5;
    .locals 5

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 5
    .line 6
    iget p2, p2, Lwp2;->a:I

    .line 7
    .line 8
    const/16 v1, 0x1d

    .line 9
    .line 10
    if-lt v0, v1, :cond_0

    .line 11
    .line 12
    invoke-static {p2, p0}, Lu0;->e(ILandroid/view/Surface;)Landroid/media/ImageWriter;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    invoke-static {p2}, Lwp2;->a(I)Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object p2

    .line 24
    const-string v1, "Input-"

    .line 25
    .line 26
    invoke-static {p1, v1}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object v1

    .line 30
    const-string v2, ") for "

    .line 31
    .line 32
    const-string v3, ". Android "

    .line 33
    .line 34
    const-string v4, "Ignoring format ("

    .line 35
    .line 36
    invoke-static {v4, p2, v2, v1, v3}, Lo50;->s(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    move-result-object p2

    .line 40
    invoke-virtual {p2, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    const-string v0, " does not support creating ImageWriters with formats. This may lead to unexpected behaviors."

    .line 44
    .line 45
    invoke-virtual {p2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 49
    .line 50
    .line 51
    move-result-object p2

    .line 52
    const-string v0, "CXCP"

    .line 53
    .line 54
    invoke-static {v0, p2}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 55
    .line 56
    .line 57
    const/4 p2, 0x1

    .line 58
    invoke-static {p0, p2}, Landroid/media/ImageWriter;->newInstance(Landroid/view/Surface;I)Landroid/media/ImageWriter;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 63
    .line 64
    .line 65
    :goto_0
    new-instance p2, Lx5;

    .line 66
    .line 67
    invoke-direct {p2, p0, p1}, Lx5;-><init>(Landroid/media/ImageWriter;I)V

    .line 68
    .line 69
    .line 70
    invoke-virtual {p0, p2, p3}, Landroid/media/ImageWriter;->setOnImageReleasedListener(Landroid/media/ImageWriter$OnImageReleasedListener;Landroid/os/Handler;)V

    .line 71
    .line 72
    .line 73
    return-object p2
.end method

.method public static b(Luj0;)[Ljava/lang/String;
    .locals 4

    .line 1
    instance-of v0, p0, Lvj0;

    .line 2
    .line 3
    if-eqz v0, :cond_1

    .line 4
    .line 5
    check-cast p0, Lvj0;

    .line 6
    .line 7
    const/4 v0, 0x0

    .line 8
    :goto_0
    :try_start_0
    invoke-static {p0}, Lyj3;->c(Luj0;)[Ljava/lang/String;

    .line 9
    .line 10
    .line 11
    move-result-object p0
    :try_end_0
    .catch Ljava/nio/channels/ClosedByInterruptException; {:try_start_0 .. :try_end_0} :catch_0

    .line 12
    return-object p0

    .line 13
    :catch_0
    move-exception v1

    .line 14
    add-int/lit8 v0, v0, 0x1

    .line 15
    .line 16
    const/4 v2, 0x4

    .line 17
    if-gt v0, v2, :cond_0

    .line 18
    .line 19
    invoke-static {}, Ljava/lang/Thread;->interrupted()Z

    .line 20
    .line 21
    .line 22
    const-string v2, "MinElf"

    .line 23
    .line 24
    const-string v3, "retrying extract_DT_NEEDED due to ClosedByInterruptException"

    .line 25
    .line 26
    invoke-static {v2, v3, v1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 27
    .line 28
    .line 29
    new-instance v1, Ljava/io/FileInputStream;

    .line 30
    .line 31
    iget-object v2, p0, Lvj0;->W:Ljava/io/File;

    .line 32
    .line 33
    invoke-direct {v1, v2}, Ljava/io/FileInputStream;-><init>(Ljava/io/File;)V

    .line 34
    .line 35
    .line 36
    iput-object v1, p0, Lvj0;->X:Ljava/io/FileInputStream;

    .line 37
    .line 38
    invoke-virtual {v1}, Ljava/io/FileInputStream;->getChannel()Ljava/nio/channels/FileChannel;

    .line 39
    .line 40
    .line 41
    move-result-object v1

    .line 42
    iput-object v1, p0, Lvj0;->Y:Ljava/nio/channels/FileChannel;

    .line 43
    .line 44
    goto :goto_0

    .line 45
    :cond_0
    throw v1

    .line 46
    :cond_1
    invoke-static {p0}, Lyj3;->c(Luj0;)[Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object p0

    .line 50
    return-object p0
.end method

.method public static c(Luj0;)[Ljava/lang/String;
    .locals 37

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    const/16 v1, 0x8

    .line 4
    .line 5
    invoke-static {v1}, Ljava/nio/ByteBuffer;->allocate(I)Ljava/nio/ByteBuffer;

    .line 6
    .line 7
    .line 8
    move-result-object v2

    .line 9
    sget-object v3, Ljava/nio/ByteOrder;->LITTLE_ENDIAN:Ljava/nio/ByteOrder;

    .line 10
    .line 11
    invoke-virtual {v2, v3}, Ljava/nio/ByteBuffer;->order(Ljava/nio/ByteOrder;)Ljava/nio/ByteBuffer;

    .line 12
    .line 13
    .line 14
    const-wide/16 v3, 0x0

    .line 15
    .line 16
    invoke-static {v0, v2, v3, v4}, Lyj3;->d(Luj0;Ljava/nio/ByteBuffer;J)J

    .line 17
    .line 18
    .line 19
    move-result-wide v5

    .line 20
    const-wide/32 v7, 0x464c457f

    .line 21
    .line 22
    .line 23
    cmp-long v7, v5, v7

    .line 24
    .line 25
    if-nez v7, :cond_21

    .line 26
    .line 27
    const/4 v5, 0x1

    .line 28
    const-wide/16 v6, 0x4

    .line 29
    .line 30
    invoke-static {v0, v2, v5, v6, v7}, Lyj3;->e(Luj0;Ljava/nio/ByteBuffer;IJ)V

    .line 31
    .line 32
    .line 33
    invoke-virtual {v2}, Ljava/nio/ByteBuffer;->get()B

    .line 34
    .line 35
    .line 36
    move-result v8

    .line 37
    and-int/lit16 v8, v8, 0xff

    .line 38
    .line 39
    int-to-short v8, v8

    .line 40
    if-ne v8, v5, :cond_0

    .line 41
    .line 42
    move v8, v5

    .line 43
    goto :goto_0

    .line 44
    :cond_0
    const/4 v8, 0x0

    .line 45
    :goto_0
    const-wide/16 v10, 0x5

    .line 46
    .line 47
    invoke-static {v0, v2, v5, v10, v11}, Lyj3;->e(Luj0;Ljava/nio/ByteBuffer;IJ)V

    .line 48
    .line 49
    .line 50
    invoke-virtual {v2}, Ljava/nio/ByteBuffer;->get()B

    .line 51
    .line 52
    .line 53
    move-result v12

    .line 54
    and-int/lit16 v12, v12, 0xff

    .line 55
    .line 56
    int-to-short v12, v12

    .line 57
    const/4 v13, 0x2

    .line 58
    if-ne v12, v13, :cond_1

    .line 59
    .line 60
    sget-object v12, Ljava/nio/ByteOrder;->BIG_ENDIAN:Ljava/nio/ByteOrder;

    .line 61
    .line 62
    invoke-virtual {v2, v12}, Ljava/nio/ByteBuffer;->order(Ljava/nio/ByteOrder;)Ljava/nio/ByteBuffer;

    .line 63
    .line 64
    .line 65
    :cond_1
    const v12, 0xffff

    .line 66
    .line 67
    .line 68
    const-wide/16 v14, 0x20

    .line 69
    .line 70
    move-wide/from16 v16, v3

    .line 71
    .line 72
    const-wide/16 v3, 0x2c

    .line 73
    .line 74
    move-wide/from16 v18, v6

    .line 75
    .line 76
    const-wide/16 v6, 0x1c

    .line 77
    .line 78
    if-eqz v8, :cond_2

    .line 79
    .line 80
    invoke-static {v0, v2, v6, v7}, Lyj3;->d(Luj0;Ljava/nio/ByteBuffer;J)J

    .line 81
    .line 82
    .line 83
    move-result-wide v20

    .line 84
    invoke-static {v0, v2, v13, v3, v4}, Lyj3;->e(Luj0;Ljava/nio/ByteBuffer;IJ)V

    .line 85
    .line 86
    .line 87
    invoke-virtual {v2}, Ljava/nio/ByteBuffer;->getShort()S

    .line 88
    .line 89
    .line 90
    move-result v22

    .line 91
    move-wide/from16 v23, v3

    .line 92
    .line 93
    and-int v3, v22, v12

    .line 94
    .line 95
    int-to-long v3, v3

    .line 96
    move-wide/from16 v25, v6

    .line 97
    .line 98
    const-wide/16 v6, 0x2a

    .line 99
    .line 100
    :goto_1
    invoke-static {v0, v2, v13, v6, v7}, Lyj3;->e(Luj0;Ljava/nio/ByteBuffer;IJ)V

    .line 101
    .line 102
    .line 103
    invoke-virtual {v2}, Ljava/nio/ByteBuffer;->getShort()S

    .line 104
    .line 105
    .line 106
    move-result v6

    .line 107
    and-int/2addr v6, v12

    .line 108
    goto :goto_2

    .line 109
    :cond_2
    move-wide/from16 v23, v3

    .line 110
    .line 111
    move-wide/from16 v25, v6

    .line 112
    .line 113
    invoke-static {v0, v2, v1, v14, v15}, Lyj3;->e(Luj0;Ljava/nio/ByteBuffer;IJ)V

    .line 114
    .line 115
    .line 116
    invoke-virtual {v2}, Ljava/nio/ByteBuffer;->getLong()J

    .line 117
    .line 118
    .line 119
    move-result-wide v20

    .line 120
    const-wide/16 v3, 0x38

    .line 121
    .line 122
    invoke-static {v0, v2, v13, v3, v4}, Lyj3;->e(Luj0;Ljava/nio/ByteBuffer;IJ)V

    .line 123
    .line 124
    .line 125
    invoke-virtual {v2}, Ljava/nio/ByteBuffer;->getShort()S

    .line 126
    .line 127
    .line 128
    move-result v3

    .line 129
    and-int/2addr v3, v12

    .line 130
    int-to-long v3, v3

    .line 131
    const-wide/16 v6, 0x36

    .line 132
    .line 133
    goto :goto_1

    .line 134
    :goto_2
    const-wide/32 v12, 0xffff

    .line 135
    .line 136
    .line 137
    cmp-long v7, v3, v12

    .line 138
    .line 139
    const-wide/16 v12, 0x28

    .line 140
    .line 141
    if-nez v7, :cond_4

    .line 142
    .line 143
    if-eqz v8, :cond_3

    .line 144
    .line 145
    invoke-static {v0, v2, v14, v15}, Lyj3;->d(Luj0;Ljava/nio/ByteBuffer;J)J

    .line 146
    .line 147
    .line 148
    move-result-wide v3

    .line 149
    add-long v3, v3, v25

    .line 150
    .line 151
    invoke-static {v0, v2, v3, v4}, Lyj3;->d(Luj0;Ljava/nio/ByteBuffer;J)J

    .line 152
    .line 153
    .line 154
    move-result-wide v3

    .line 155
    goto :goto_3

    .line 156
    :cond_3
    invoke-static {v0, v2, v1, v12, v13}, Lyj3;->e(Luj0;Ljava/nio/ByteBuffer;IJ)V

    .line 157
    .line 158
    .line 159
    invoke-virtual {v2}, Ljava/nio/ByteBuffer;->getLong()J

    .line 160
    .line 161
    .line 162
    move-result-wide v3

    .line 163
    add-long v3, v3, v23

    .line 164
    .line 165
    invoke-static {v0, v2, v3, v4}, Lyj3;->d(Luj0;Ljava/nio/ByteBuffer;J)J

    .line 166
    .line 167
    .line 168
    move-result-wide v3

    .line 169
    :cond_4
    :goto_3
    move-wide/from16 v22, v10

    .line 170
    .line 171
    move-wide/from16 v14, v16

    .line 172
    .line 173
    move-wide/from16 v9, v20

    .line 174
    .line 175
    :goto_4
    cmp-long v11, v14, v3

    .line 176
    .line 177
    const-wide/16 v24, 0x1

    .line 178
    .line 179
    const-wide/16 v26, 0x8

    .line 180
    .line 181
    if-gez v11, :cond_8

    .line 182
    .line 183
    if-eqz v8, :cond_5

    .line 184
    .line 185
    invoke-static {v0, v2, v9, v10}, Lyj3;->d(Luj0;Ljava/nio/ByteBuffer;J)J

    .line 186
    .line 187
    .line 188
    move-result-wide v28

    .line 189
    goto :goto_5

    .line 190
    :cond_5
    invoke-static {v0, v2, v9, v10}, Lyj3;->d(Luj0;Ljava/nio/ByteBuffer;J)J

    .line 191
    .line 192
    .line 193
    move-result-wide v28

    .line 194
    :goto_5
    const-wide/16 v30, 0x2

    .line 195
    .line 196
    cmp-long v11, v28, v30

    .line 197
    .line 198
    if-nez v11, :cond_7

    .line 199
    .line 200
    if-eqz v8, :cond_6

    .line 201
    .line 202
    add-long v9, v9, v18

    .line 203
    .line 204
    invoke-static {v0, v2, v9, v10}, Lyj3;->d(Luj0;Ljava/nio/ByteBuffer;J)J

    .line 205
    .line 206
    .line 207
    move-result-wide v9

    .line 208
    goto :goto_6

    .line 209
    :cond_6
    add-long v9, v9, v26

    .line 210
    .line 211
    invoke-static {v0, v2, v1, v9, v10}, Lyj3;->e(Luj0;Ljava/nio/ByteBuffer;IJ)V

    .line 212
    .line 213
    .line 214
    invoke-virtual {v2}, Ljava/nio/ByteBuffer;->getLong()J

    .line 215
    .line 216
    .line 217
    move-result-wide v9

    .line 218
    :goto_6
    move v11, v8

    .line 219
    goto :goto_7

    .line 220
    :cond_7
    move v11, v8

    .line 221
    int-to-long v7, v6

    .line 222
    add-long/2addr v9, v7

    .line 223
    add-long v14, v14, v24

    .line 224
    .line 225
    move v8, v11

    .line 226
    goto :goto_4

    .line 227
    :cond_8
    move-wide/from16 v9, v16

    .line 228
    .line 229
    goto :goto_6

    .line 230
    :goto_7
    cmp-long v7, v9, v16

    .line 231
    .line 232
    if-eqz v7, :cond_20

    .line 233
    .line 234
    move-wide v7, v9

    .line 235
    move-wide/from16 v29, v16

    .line 236
    .line 237
    const/4 v14, 0x0

    .line 238
    :goto_8
    if-eqz v11, :cond_9

    .line 239
    .line 240
    invoke-static {v0, v2, v7, v8}, Lyj3;->d(Luj0;Ljava/nio/ByteBuffer;J)J

    .line 241
    .line 242
    .line 243
    move-result-wide v31

    .line 244
    goto :goto_9

    .line 245
    :cond_9
    invoke-static {v0, v2, v1, v7, v8}, Lyj3;->e(Luj0;Ljava/nio/ByteBuffer;IJ)V

    .line 246
    .line 247
    .line 248
    invoke-virtual {v2}, Ljava/nio/ByteBuffer;->getLong()J

    .line 249
    .line 250
    .line 251
    move-result-wide v31

    .line 252
    :goto_9
    cmp-long v15, v31, v24

    .line 253
    .line 254
    move-wide/from16 v33, v12

    .line 255
    .line 256
    const v12, 0x7fffffff

    .line 257
    .line 258
    .line 259
    const-string v13, "malformed DT_NEEDED section"

    .line 260
    .line 261
    if-nez v15, :cond_c

    .line 262
    .line 263
    if-eq v14, v12, :cond_b

    .line 264
    .line 265
    add-int/lit8 v14, v14, 0x1

    .line 266
    .line 267
    :cond_a
    move-object v15, v13

    .line 268
    goto :goto_b

    .line 269
    :cond_b
    new-instance v0, Lws1;

    .line 270
    .line 271
    invoke-direct {v0, v13}, Ljava/lang/UnsatisfiedLinkError;-><init>(Ljava/lang/String;)V

    .line 272
    .line 273
    .line 274
    throw v0

    .line 275
    :cond_c
    cmp-long v15, v31, v22

    .line 276
    .line 277
    if-nez v15, :cond_a

    .line 278
    .line 279
    move-object v15, v13

    .line 280
    if-eqz v11, :cond_d

    .line 281
    .line 282
    add-long v12, v7, v18

    .line 283
    .line 284
    invoke-static {v0, v2, v12, v13}, Lyj3;->d(Luj0;Ljava/nio/ByteBuffer;J)J

    .line 285
    .line 286
    .line 287
    move-result-wide v12

    .line 288
    :goto_a
    move-wide/from16 v29, v12

    .line 289
    .line 290
    goto :goto_b

    .line 291
    :cond_d
    add-long v12, v7, v26

    .line 292
    .line 293
    invoke-static {v0, v2, v1, v12, v13}, Lyj3;->e(Luj0;Ljava/nio/ByteBuffer;IJ)V

    .line 294
    .line 295
    .line 296
    invoke-virtual {v2}, Ljava/nio/ByteBuffer;->getLong()J

    .line 297
    .line 298
    .line 299
    move-result-wide v12

    .line 300
    goto :goto_a

    .line 301
    :goto_b
    if-eqz v11, :cond_e

    .line 302
    .line 303
    move-wide/from16 v35, v26

    .line 304
    .line 305
    goto :goto_c

    .line 306
    :cond_e
    const-wide/16 v35, 0x10

    .line 307
    .line 308
    :goto_c
    add-long v7, v7, v35

    .line 309
    .line 310
    cmp-long v31, v31, v16

    .line 311
    .line 312
    if-nez v31, :cond_1f

    .line 313
    .line 314
    cmp-long v7, v29, v16

    .line 315
    .line 316
    if-eqz v7, :cond_1e

    .line 317
    .line 318
    move-wide/from16 v7, v20

    .line 319
    .line 320
    const/4 v12, 0x0

    .line 321
    const-wide/16 v31, 0x10

    .line 322
    .line 323
    :goto_d
    move/from16 v35, v6

    .line 324
    .line 325
    int-to-long v5, v12

    .line 326
    cmp-long v5, v5, v3

    .line 327
    .line 328
    if-gez v5, :cond_14

    .line 329
    .line 330
    if-eqz v11, :cond_f

    .line 331
    .line 332
    invoke-static {v0, v2, v7, v8}, Lyj3;->d(Luj0;Ljava/nio/ByteBuffer;J)J

    .line 333
    .line 334
    .line 335
    move-result-wide v5

    .line 336
    goto :goto_e

    .line 337
    :cond_f
    invoke-static {v0, v2, v7, v8}, Lyj3;->d(Luj0;Ljava/nio/ByteBuffer;J)J

    .line 338
    .line 339
    .line 340
    move-result-wide v5

    .line 341
    :goto_e
    cmp-long v5, v5, v24

    .line 342
    .line 343
    if-nez v5, :cond_13

    .line 344
    .line 345
    if-eqz v11, :cond_10

    .line 346
    .line 347
    add-long v5, v7, v26

    .line 348
    .line 349
    invoke-static {v0, v2, v5, v6}, Lyj3;->d(Luj0;Ljava/nio/ByteBuffer;J)J

    .line 350
    .line 351
    .line 352
    move-result-wide v5

    .line 353
    const-wide/16 v20, 0x14

    .line 354
    .line 355
    move/from16 v36, v14

    .line 356
    .line 357
    add-long v13, v7, v20

    .line 358
    .line 359
    invoke-static {v0, v2, v13, v14}, Lyj3;->d(Luj0;Ljava/nio/ByteBuffer;J)J

    .line 360
    .line 361
    .line 362
    move-result-wide v13

    .line 363
    goto :goto_f

    .line 364
    :cond_10
    move/from16 v36, v14

    .line 365
    .line 366
    add-long v5, v7, v31

    .line 367
    .line 368
    invoke-static {v0, v2, v1, v5, v6}, Lyj3;->e(Luj0;Ljava/nio/ByteBuffer;IJ)V

    .line 369
    .line 370
    .line 371
    invoke-virtual {v2}, Ljava/nio/ByteBuffer;->getLong()J

    .line 372
    .line 373
    .line 374
    move-result-wide v5

    .line 375
    add-long v13, v7, v33

    .line 376
    .line 377
    invoke-static {v0, v2, v1, v13, v14}, Lyj3;->e(Luj0;Ljava/nio/ByteBuffer;IJ)V

    .line 378
    .line 379
    .line 380
    invoke-virtual {v2}, Ljava/nio/ByteBuffer;->getLong()J

    .line 381
    .line 382
    .line 383
    move-result-wide v13

    .line 384
    :goto_f
    cmp-long v20, v5, v29

    .line 385
    .line 386
    if-gtz v20, :cond_12

    .line 387
    .line 388
    add-long/2addr v13, v5

    .line 389
    cmp-long v13, v29, v13

    .line 390
    .line 391
    if-gez v13, :cond_12

    .line 392
    .line 393
    if-eqz v11, :cond_11

    .line 394
    .line 395
    add-long v7, v7, v18

    .line 396
    .line 397
    invoke-static {v0, v2, v7, v8}, Lyj3;->d(Luj0;Ljava/nio/ByteBuffer;J)J

    .line 398
    .line 399
    .line 400
    move-result-wide v3

    .line 401
    goto :goto_10

    .line 402
    :cond_11
    add-long v7, v7, v26

    .line 403
    .line 404
    invoke-static {v0, v2, v1, v7, v8}, Lyj3;->e(Luj0;Ljava/nio/ByteBuffer;IJ)V

    .line 405
    .line 406
    .line 407
    invoke-virtual {v2}, Ljava/nio/ByteBuffer;->getLong()J

    .line 408
    .line 409
    .line 410
    move-result-wide v3

    .line 411
    :goto_10
    sub-long v29, v29, v5

    .line 412
    .line 413
    add-long v29, v29, v3

    .line 414
    .line 415
    goto :goto_13

    .line 416
    :cond_12
    :goto_11
    move/from16 v6, v35

    .line 417
    .line 418
    goto :goto_12

    .line 419
    :cond_13
    move/from16 v36, v14

    .line 420
    .line 421
    goto :goto_11

    .line 422
    :goto_12
    int-to-long v13, v6

    .line 423
    add-long/2addr v7, v13

    .line 424
    add-int/lit8 v12, v12, 0x1

    .line 425
    .line 426
    move/from16 v14, v36

    .line 427
    .line 428
    goto :goto_d

    .line 429
    :cond_14
    move/from16 v36, v14

    .line 430
    .line 431
    move-wide/from16 v29, v16

    .line 432
    .line 433
    :goto_13
    cmp-long v3, v29, v16

    .line 434
    .line 435
    if-eqz v3, :cond_1d

    .line 436
    .line 437
    move/from16 v14, v36

    .line 438
    .line 439
    new-array v3, v14, [Ljava/lang/String;

    .line 440
    .line 441
    const/4 v4, 0x0

    .line 442
    :cond_15
    if-eqz v11, :cond_16

    .line 443
    .line 444
    invoke-static {v0, v2, v9, v10}, Lyj3;->d(Luj0;Ljava/nio/ByteBuffer;J)J

    .line 445
    .line 446
    .line 447
    move-result-wide v5

    .line 448
    goto :goto_14

    .line 449
    :cond_16
    invoke-static {v0, v2, v1, v9, v10}, Lyj3;->e(Luj0;Ljava/nio/ByteBuffer;IJ)V

    .line 450
    .line 451
    .line 452
    invoke-virtual {v2}, Ljava/nio/ByteBuffer;->getLong()J

    .line 453
    .line 454
    .line 455
    move-result-wide v5

    .line 456
    :goto_14
    cmp-long v7, v5, v24

    .line 457
    .line 458
    if-nez v7, :cond_1a

    .line 459
    .line 460
    if-eqz v11, :cond_17

    .line 461
    .line 462
    add-long v7, v9, v18

    .line 463
    .line 464
    invoke-static {v0, v2, v7, v8}, Lyj3;->d(Luj0;Ljava/nio/ByteBuffer;J)J

    .line 465
    .line 466
    .line 467
    move-result-wide v7

    .line 468
    goto :goto_15

    .line 469
    :cond_17
    add-long v7, v9, v26

    .line 470
    .line 471
    invoke-static {v0, v2, v1, v7, v8}, Lyj3;->e(Luj0;Ljava/nio/ByteBuffer;IJ)V

    .line 472
    .line 473
    .line 474
    invoke-virtual {v2}, Ljava/nio/ByteBuffer;->getLong()J

    .line 475
    .line 476
    .line 477
    move-result-wide v7

    .line 478
    :goto_15
    add-long v7, v29, v7

    .line 479
    .line 480
    new-instance v12, Ljava/lang/StringBuilder;

    .line 481
    .line 482
    invoke-direct {v12}, Ljava/lang/StringBuilder;-><init>()V

    .line 483
    .line 484
    .line 485
    :goto_16
    add-long v20, v7, v24

    .line 486
    .line 487
    const/4 v13, 0x1

    .line 488
    invoke-static {v0, v2, v13, v7, v8}, Lyj3;->e(Luj0;Ljava/nio/ByteBuffer;IJ)V

    .line 489
    .line 490
    .line 491
    invoke-virtual {v2}, Ljava/nio/ByteBuffer;->get()B

    .line 492
    .line 493
    .line 494
    move-result v7

    .line 495
    and-int/lit16 v7, v7, 0xff

    .line 496
    .line 497
    int-to-short v7, v7

    .line 498
    if-eqz v7, :cond_18

    .line 499
    .line 500
    int-to-char v7, v7

    .line 501
    invoke-virtual {v12, v7}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 502
    .line 503
    .line 504
    move-wide/from16 v7, v20

    .line 505
    .line 506
    goto :goto_16

    .line 507
    :cond_18
    invoke-virtual {v12}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 508
    .line 509
    .line 510
    move-result-object v7

    .line 511
    aput-object v7, v3, v4

    .line 512
    .line 513
    const v7, 0x7fffffff

    .line 514
    .line 515
    .line 516
    if-eq v4, v7, :cond_19

    .line 517
    .line 518
    add-int/lit8 v4, v4, 0x1

    .line 519
    .line 520
    goto :goto_17

    .line 521
    :cond_19
    new-instance v0, Lws1;

    .line 522
    .line 523
    invoke-direct {v0, v15}, Ljava/lang/UnsatisfiedLinkError;-><init>(Ljava/lang/String;)V

    .line 524
    .line 525
    .line 526
    throw v0

    .line 527
    :cond_1a
    :goto_17
    if-eqz v11, :cond_1b

    .line 528
    .line 529
    move-wide/from16 v20, v26

    .line 530
    .line 531
    goto :goto_18

    .line 532
    :cond_1b
    move-wide/from16 v20, v31

    .line 533
    .line 534
    :goto_18
    add-long v9, v9, v20

    .line 535
    .line 536
    cmp-long v5, v5, v16

    .line 537
    .line 538
    if-nez v5, :cond_15

    .line 539
    .line 540
    if-ne v4, v14, :cond_1c

    .line 541
    .line 542
    return-object v3

    .line 543
    :cond_1c
    new-instance v0, Lws1;

    .line 544
    .line 545
    invoke-direct {v0, v15}, Ljava/lang/UnsatisfiedLinkError;-><init>(Ljava/lang/String;)V

    .line 546
    .line 547
    .line 548
    throw v0

    .line 549
    :cond_1d
    new-instance v0, Lws1;

    .line 550
    .line 551
    const-string v1, "did not find file offset of DT_STRTAB table"

    .line 552
    .line 553
    invoke-direct {v0, v1}, Ljava/lang/UnsatisfiedLinkError;-><init>(Ljava/lang/String;)V

    .line 554
    .line 555
    .line 556
    throw v0

    .line 557
    :cond_1e
    new-instance v0, Lws1;

    .line 558
    .line 559
    const-string v1, "Dynamic section string-table not found"

    .line 560
    .line 561
    invoke-direct {v0, v1}, Ljava/lang/UnsatisfiedLinkError;-><init>(Ljava/lang/String;)V

    .line 562
    .line 563
    .line 564
    throw v0

    .line 565
    :cond_1f
    move-wide/from16 v12, v33

    .line 566
    .line 567
    goto/16 :goto_8

    .line 568
    .line 569
    :cond_20
    new-instance v0, Lws1;

    .line 570
    .line 571
    const-string v1, "ELF file does not contain dynamic linking information"

    .line 572
    .line 573
    invoke-direct {v0, v1}, Ljava/lang/UnsatisfiedLinkError;-><init>(Ljava/lang/String;)V

    .line 574
    .line 575
    .line 576
    throw v0

    .line 577
    :cond_21
    new-instance v0, Lws1;

    .line 578
    .line 579
    invoke-static {v5, v6}, Ljava/lang/Long;->toHexString(J)Ljava/lang/String;

    .line 580
    .line 581
    .line 582
    move-result-object v1

    .line 583
    new-instance v2, Ljava/lang/StringBuilder;

    .line 584
    .line 585
    const-string v3, "file is not ELF: magic is 0x"

    .line 586
    .line 587
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 588
    .line 589
    .line 590
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 591
    .line 592
    .line 593
    const-string v1, ", it should be 464c457f"

    .line 594
    .line 595
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 596
    .line 597
    .line 598
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 599
    .line 600
    .line 601
    move-result-object v1

    .line 602
    invoke-direct {v0, v1}, Ljava/lang/UnsatisfiedLinkError;-><init>(Ljava/lang/String;)V

    .line 603
    .line 604
    .line 605
    throw v0
.end method

.method public static d(Luj0;Ljava/nio/ByteBuffer;J)J
    .locals 1

    .line 1
    const/4 v0, 0x4

    .line 2
    invoke-static {p0, p1, v0, p2, p3}, Lyj3;->e(Luj0;Ljava/nio/ByteBuffer;IJ)V

    .line 3
    .line 4
    .line 5
    invoke-virtual {p1}, Ljava/nio/ByteBuffer;->getInt()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    int-to-long p0, p0

    .line 10
    const-wide p2, 0xffffffffL

    .line 11
    .line 12
    .line 13
    .line 14
    .line 15
    and-long/2addr p0, p2

    .line 16
    return-wide p0
.end method

.method public static e(Luj0;Ljava/nio/ByteBuffer;IJ)V
    .locals 3

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-virtual {p1, v0}, Ljava/nio/ByteBuffer;->position(I)Ljava/nio/Buffer;

    .line 3
    .line 4
    .line 5
    invoke-virtual {p1, p2}, Ljava/nio/ByteBuffer;->limit(I)Ljava/nio/Buffer;

    .line 6
    .line 7
    .line 8
    :goto_0
    invoke-virtual {p1}, Ljava/nio/Buffer;->remaining()I

    .line 9
    .line 10
    .line 11
    move-result p2

    .line 12
    if-lez p2, :cond_0

    .line 13
    .line 14
    invoke-interface {p0, p3, p4, p1}, Luj0;->g(JLjava/nio/ByteBuffer;)I

    .line 15
    .line 16
    .line 17
    move-result p2

    .line 18
    const/4 v1, -0x1

    .line 19
    if-eq p2, v1, :cond_0

    .line 20
    .line 21
    int-to-long v1, p2

    .line 22
    add-long/2addr p3, v1

    .line 23
    goto :goto_0

    .line 24
    :cond_0
    invoke-virtual {p1}, Ljava/nio/Buffer;->remaining()I

    .line 25
    .line 26
    .line 27
    move-result p0

    .line 28
    if-gtz p0, :cond_1

    .line 29
    .line 30
    invoke-virtual {p1, v0}, Ljava/nio/ByteBuffer;->position(I)Ljava/nio/Buffer;

    .line 31
    .line 32
    .line 33
    return-void

    .line 34
    :cond_1
    new-instance p0, Lws1;

    .line 35
    .line 36
    const-string p1, "ELF file truncated"

    .line 37
    .line 38
    invoke-direct {p0, p1}, Ljava/lang/UnsatisfiedLinkError;-><init>(Ljava/lang/String;)V

    .line 39
    .line 40
    .line 41
    throw p0
.end method
