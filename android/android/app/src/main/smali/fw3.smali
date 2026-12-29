.class public abstract Lfw3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static a([B[[BI)Ljava/lang/String;
    .locals 18

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    array-length v2, v0

    .line 6
    const/4 v4, 0x0

    .line 7
    :goto_0
    if-ge v4, v2, :cond_b

    .line 8
    .line 9
    add-int v5, v4, v2

    .line 10
    .line 11
    div-int/lit8 v5, v5, 0x2

    .line 12
    .line 13
    :goto_1
    const/16 v6, 0xa

    .line 14
    .line 15
    const/4 v7, -0x1

    .line 16
    if-le v5, v7, :cond_0

    .line 17
    .line 18
    aget-byte v8, v0, v5

    .line 19
    .line 20
    if-eq v8, v6, :cond_0

    .line 21
    .line 22
    add-int/lit8 v5, v5, -0x1

    .line 23
    .line 24
    goto :goto_1

    .line 25
    :cond_0
    add-int/lit8 v8, v5, 0x1

    .line 26
    .line 27
    const/4 v9, 0x1

    .line 28
    move v10, v9

    .line 29
    :goto_2
    add-int v11, v8, v10

    .line 30
    .line 31
    aget-byte v12, v0, v11

    .line 32
    .line 33
    if-eq v12, v6, :cond_1

    .line 34
    .line 35
    add-int/lit8 v10, v10, 0x1

    .line 36
    .line 37
    goto :goto_2

    .line 38
    :cond_1
    sub-int v6, v11, v8

    .line 39
    .line 40
    move/from16 v12, p2

    .line 41
    .line 42
    const/4 v10, 0x0

    .line 43
    const/4 v13, 0x0

    .line 44
    const/4 v14, 0x0

    .line 45
    :goto_3
    if-eqz v10, :cond_2

    .line 46
    .line 47
    const/16 v10, 0x2e

    .line 48
    .line 49
    const/4 v15, 0x0

    .line 50
    goto :goto_4

    .line 51
    :cond_2
    aget-object v15, v1, v12

    .line 52
    .line 53
    aget-byte v15, v15, v13

    .line 54
    .line 55
    sget-object v16, Lh43;->a:[B

    .line 56
    .line 57
    and-int/lit16 v15, v15, 0xff

    .line 58
    .line 59
    move/from16 v17, v15

    .line 60
    .line 61
    move v15, v10

    .line 62
    move/from16 v10, v17

    .line 63
    .line 64
    :goto_4
    add-int v16, v8, v14

    .line 65
    .line 66
    aget-byte v3, v0, v16

    .line 67
    .line 68
    sget-object v16, Lh43;->a:[B

    .line 69
    .line 70
    and-int/lit16 v3, v3, 0xff

    .line 71
    .line 72
    sub-int/2addr v10, v3

    .line 73
    if-nez v10, :cond_3

    .line 74
    .line 75
    add-int/lit8 v14, v14, 0x1

    .line 76
    .line 77
    add-int/lit8 v13, v13, 0x1

    .line 78
    .line 79
    if-eq v14, v6, :cond_3

    .line 80
    .line 81
    aget-object v3, v1, v12

    .line 82
    .line 83
    array-length v3, v3

    .line 84
    if-ne v3, v13, :cond_a

    .line 85
    .line 86
    array-length v3, v1

    .line 87
    sub-int/2addr v3, v9

    .line 88
    if-ne v12, v3, :cond_9

    .line 89
    .line 90
    :cond_3
    if-ltz v10, :cond_5

    .line 91
    .line 92
    if-gtz v10, :cond_7

    .line 93
    .line 94
    sub-int v3, v6, v14

    .line 95
    .line 96
    aget-object v7, v1, v12

    .line 97
    .line 98
    array-length v7, v7

    .line 99
    sub-int/2addr v7, v13

    .line 100
    add-int/lit8 v12, v12, 0x1

    .line 101
    .line 102
    array-length v9, v1

    .line 103
    :goto_5
    if-ge v12, v9, :cond_4

    .line 104
    .line 105
    aget-object v10, v1, v12

    .line 106
    .line 107
    array-length v10, v10

    .line 108
    add-int/2addr v7, v10

    .line 109
    add-int/lit8 v12, v12, 0x1

    .line 110
    .line 111
    goto :goto_5

    .line 112
    :cond_4
    if-ge v7, v3, :cond_6

    .line 113
    .line 114
    :cond_5
    move v2, v5

    .line 115
    goto :goto_0

    .line 116
    :cond_6
    if-le v7, v3, :cond_8

    .line 117
    .line 118
    :cond_7
    add-int/lit8 v4, v11, 0x1

    .line 119
    .line 120
    goto :goto_0

    .line 121
    :cond_8
    sget-object v1, Ljava/nio/charset/StandardCharsets;->UTF_8:Ljava/nio/charset/Charset;

    .line 122
    .line 123
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 124
    .line 125
    .line 126
    new-instance v2, Ljava/lang/String;

    .line 127
    .line 128
    invoke-direct {v2, v0, v8, v6, v1}, Ljava/lang/String;-><init>([BIILjava/nio/charset/Charset;)V

    .line 129
    .line 130
    .line 131
    return-object v2

    .line 132
    :cond_9
    add-int/lit8 v12, v12, 0x1

    .line 133
    .line 134
    move v13, v7

    .line 135
    move v10, v9

    .line 136
    goto :goto_3

    .line 137
    :cond_a
    move v10, v15

    .line 138
    goto :goto_3

    .line 139
    :cond_b
    const/4 v0, 0x0

    .line 140
    return-object v0
.end method

.method public static b(Lh31;)Lom;
    .locals 26

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    invoke-virtual {v0}, Lh31;->size()I

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    const/4 v6, 0x0

    .line 8
    const/4 v7, 0x1

    .line 9
    const/4 v8, 0x0

    .line 10
    const/4 v9, 0x0

    .line 11
    const/4 v10, 0x0

    .line 12
    const/4 v11, -0x1

    .line 13
    const/4 v12, -0x1

    .line 14
    const/4 v13, 0x0

    .line 15
    const/4 v14, 0x0

    .line 16
    const/4 v15, 0x0

    .line 17
    const/16 v16, -0x1

    .line 18
    .line 19
    const/16 v17, -0x1

    .line 20
    .line 21
    const/16 v18, 0x0

    .line 22
    .line 23
    const/16 v19, 0x0

    .line 24
    .line 25
    const/16 v20, 0x0

    .line 26
    .line 27
    :goto_0
    if-ge v6, v1, :cond_18

    .line 28
    .line 29
    invoke-virtual {v0, v6}, Lh31;->c(I)Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object v2

    .line 33
    const/16 v22, 0x1

    .line 34
    .line 35
    invoke-virtual {v0, v6}, Lh31;->f(I)Ljava/lang/String;

    .line 36
    .line 37
    .line 38
    move-result-object v4

    .line 39
    const-string v5, "Cache-Control"

    .line 40
    .line 41
    invoke-static {v2, v5}, Lzq2;->j(Ljava/lang/String;Ljava/lang/String;)Z

    .line 42
    .line 43
    .line 44
    move-result v5

    .line 45
    if-eqz v5, :cond_0

    .line 46
    .line 47
    if-nez v8, :cond_1

    .line 48
    .line 49
    move-object v8, v4

    .line 50
    goto :goto_1

    .line 51
    :cond_0
    const-string v5, "Pragma"

    .line 52
    .line 53
    invoke-static {v2, v5}, Lzq2;->j(Ljava/lang/String;Ljava/lang/String;)Z

    .line 54
    .line 55
    .line 56
    move-result v2

    .line 57
    if-eqz v2, :cond_17

    .line 58
    .line 59
    :cond_1
    const/4 v7, 0x0

    .line 60
    :goto_1
    const/4 v2, 0x0

    .line 61
    :goto_2
    invoke-virtual {v4}, Ljava/lang/String;->length()I

    .line 62
    .line 63
    .line 64
    move-result v5

    .line 65
    if-ge v2, v5, :cond_17

    .line 66
    .line 67
    invoke-virtual {v4}, Ljava/lang/String;->length()I

    .line 68
    .line 69
    .line 70
    move-result v5

    .line 71
    move v3, v2

    .line 72
    :goto_3
    if-ge v3, v5, :cond_2

    .line 73
    .line 74
    invoke-virtual {v4, v3}, Ljava/lang/String;->charAt(I)C

    .line 75
    .line 76
    .line 77
    move-result v0

    .line 78
    move/from16 v23, v1

    .line 79
    .line 80
    const-string v1, "=,;"

    .line 81
    .line 82
    invoke-static {v1, v0}, Lrq2;->q(Ljava/lang/CharSequence;C)Z

    .line 83
    .line 84
    .line 85
    move-result v0

    .line 86
    if-nez v0, :cond_3

    .line 87
    .line 88
    add-int/lit8 v3, v3, 0x1

    .line 89
    .line 90
    move/from16 v1, v23

    .line 91
    .line 92
    goto :goto_3

    .line 93
    :cond_2
    move/from16 v23, v1

    .line 94
    .line 95
    invoke-virtual {v4}, Ljava/lang/String;->length()I

    .line 96
    .line 97
    .line 98
    move-result v3

    .line 99
    :cond_3
    invoke-virtual {v4, v2, v3}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 100
    .line 101
    .line 102
    move-result-object v0

    .line 103
    invoke-static {v0}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 104
    .line 105
    .line 106
    move-result-object v0

    .line 107
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 108
    .line 109
    .line 110
    move-result-object v0

    .line 111
    invoke-virtual {v4}, Ljava/lang/String;->length()I

    .line 112
    .line 113
    .line 114
    move-result v1

    .line 115
    if-eq v3, v1, :cond_a

    .line 116
    .line 117
    invoke-virtual {v4, v3}, Ljava/lang/String;->charAt(I)C

    .line 118
    .line 119
    .line 120
    move-result v1

    .line 121
    const/16 v2, 0x2c

    .line 122
    .line 123
    if-eq v1, v2, :cond_a

    .line 124
    .line 125
    invoke-virtual {v4, v3}, Ljava/lang/String;->charAt(I)C

    .line 126
    .line 127
    .line 128
    move-result v1

    .line 129
    const/16 v2, 0x3b

    .line 130
    .line 131
    if-eq v1, v2, :cond_a

    .line 132
    .line 133
    add-int/lit8 v3, v3, 0x1

    .line 134
    .line 135
    sget-object v1, Lh43;->a:[B

    .line 136
    .line 137
    invoke-virtual {v4}, Ljava/lang/String;->length()I

    .line 138
    .line 139
    .line 140
    move-result v1

    .line 141
    :goto_4
    if-ge v3, v1, :cond_5

    .line 142
    .line 143
    invoke-virtual {v4, v3}, Ljava/lang/String;->charAt(I)C

    .line 144
    .line 145
    .line 146
    move-result v2

    .line 147
    const/16 v5, 0x20

    .line 148
    .line 149
    if-eq v2, v5, :cond_4

    .line 150
    .line 151
    const/16 v5, 0x9

    .line 152
    .line 153
    if-ne v2, v5, :cond_6

    .line 154
    .line 155
    :cond_4
    add-int/lit8 v3, v3, 0x1

    .line 156
    .line 157
    goto :goto_4

    .line 158
    :cond_5
    invoke-virtual {v4}, Ljava/lang/String;->length()I

    .line 159
    .line 160
    .line 161
    move-result v3

    .line 162
    :cond_6
    invoke-virtual {v4}, Ljava/lang/String;->length()I

    .line 163
    .line 164
    .line 165
    move-result v1

    .line 166
    if-ge v3, v1, :cond_7

    .line 167
    .line 168
    invoke-virtual {v4, v3}, Ljava/lang/String;->charAt(I)C

    .line 169
    .line 170
    .line 171
    move-result v1

    .line 172
    const/16 v2, 0x22

    .line 173
    .line 174
    if-ne v1, v2, :cond_7

    .line 175
    .line 176
    add-int/lit8 v3, v3, 0x1

    .line 177
    .line 178
    const/4 v1, 0x4

    .line 179
    invoke-static {v4, v2, v3, v1}, Lrq2;->u(Ljava/lang/CharSequence;CII)I

    .line 180
    .line 181
    .line 182
    move-result v1

    .line 183
    invoke-virtual {v4, v3, v1}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 184
    .line 185
    .line 186
    move-result-object v2

    .line 187
    add-int/lit8 v1, v1, 0x1

    .line 188
    .line 189
    goto :goto_6

    .line 190
    :cond_7
    invoke-virtual {v4}, Ljava/lang/String;->length()I

    .line 191
    .line 192
    .line 193
    move-result v1

    .line 194
    move v2, v3

    .line 195
    :goto_5
    if-ge v2, v1, :cond_8

    .line 196
    .line 197
    invoke-virtual {v4, v2}, Ljava/lang/String;->charAt(I)C

    .line 198
    .line 199
    .line 200
    move-result v5

    .line 201
    move/from16 v24, v1

    .line 202
    .line 203
    const-string v1, ",;"

    .line 204
    .line 205
    invoke-static {v1, v5}, Lrq2;->q(Ljava/lang/CharSequence;C)Z

    .line 206
    .line 207
    .line 208
    move-result v1

    .line 209
    if-nez v1, :cond_9

    .line 210
    .line 211
    add-int/lit8 v2, v2, 0x1

    .line 212
    .line 213
    move/from16 v1, v24

    .line 214
    .line 215
    goto :goto_5

    .line 216
    :cond_8
    invoke-virtual {v4}, Ljava/lang/String;->length()I

    .line 217
    .line 218
    .line 219
    move-result v2

    .line 220
    :cond_9
    invoke-virtual {v4, v3, v2}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 221
    .line 222
    .line 223
    move-result-object v1

    .line 224
    invoke-static {v1}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 225
    .line 226
    .line 227
    move-result-object v1

    .line 228
    invoke-virtual {v1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 229
    .line 230
    .line 231
    move-result-object v1

    .line 232
    move/from16 v25, v2

    .line 233
    .line 234
    move-object v2, v1

    .line 235
    move/from16 v1, v25

    .line 236
    .line 237
    goto :goto_6

    .line 238
    :cond_a
    add-int/lit8 v3, v3, 0x1

    .line 239
    .line 240
    move v1, v3

    .line 241
    const/4 v2, 0x0

    .line 242
    :goto_6
    const-string v3, "no-cache"

    .line 243
    .line 244
    invoke-virtual {v3, v0}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 245
    .line 246
    .line 247
    move-result v3

    .line 248
    if-eqz v3, :cond_b

    .line 249
    .line 250
    move/from16 v9, v22

    .line 251
    .line 252
    goto/16 :goto_7

    .line 253
    .line 254
    :cond_b
    const-string v3, "no-store"

    .line 255
    .line 256
    invoke-virtual {v3, v0}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 257
    .line 258
    .line 259
    move-result v3

    .line 260
    if-eqz v3, :cond_c

    .line 261
    .line 262
    move/from16 v10, v22

    .line 263
    .line 264
    goto/16 :goto_7

    .line 265
    .line 266
    :cond_c
    const-string v3, "max-age"

    .line 267
    .line 268
    invoke-virtual {v3, v0}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 269
    .line 270
    .line 271
    move-result v3

    .line 272
    if-eqz v3, :cond_d

    .line 273
    .line 274
    const/4 v3, -0x1

    .line 275
    invoke-static {v3, v2}, Lh43;->x(ILjava/lang/String;)I

    .line 276
    .line 277
    .line 278
    move-result v0

    .line 279
    move v11, v0

    .line 280
    goto/16 :goto_7

    .line 281
    .line 282
    :cond_d
    const/4 v3, -0x1

    .line 283
    const-string v5, "s-maxage"

    .line 284
    .line 285
    invoke-virtual {v5, v0}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 286
    .line 287
    .line 288
    move-result v5

    .line 289
    if-eqz v5, :cond_e

    .line 290
    .line 291
    invoke-static {v3, v2}, Lh43;->x(ILjava/lang/String;)I

    .line 292
    .line 293
    .line 294
    move-result v0

    .line 295
    move v12, v0

    .line 296
    goto/16 :goto_7

    .line 297
    .line 298
    :cond_e
    const-string v3, "private"

    .line 299
    .line 300
    invoke-virtual {v3, v0}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 301
    .line 302
    .line 303
    move-result v3

    .line 304
    if-eqz v3, :cond_f

    .line 305
    .line 306
    move/from16 v13, v22

    .line 307
    .line 308
    goto :goto_7

    .line 309
    :cond_f
    const-string v3, "public"

    .line 310
    .line 311
    invoke-virtual {v3, v0}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 312
    .line 313
    .line 314
    move-result v3

    .line 315
    if-eqz v3, :cond_10

    .line 316
    .line 317
    move/from16 v14, v22

    .line 318
    .line 319
    goto :goto_7

    .line 320
    :cond_10
    const-string v3, "must-revalidate"

    .line 321
    .line 322
    invoke-virtual {v3, v0}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 323
    .line 324
    .line 325
    move-result v3

    .line 326
    if-eqz v3, :cond_11

    .line 327
    .line 328
    move/from16 v15, v22

    .line 329
    .line 330
    goto :goto_7

    .line 331
    :cond_11
    const-string v3, "max-stale"

    .line 332
    .line 333
    invoke-virtual {v3, v0}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 334
    .line 335
    .line 336
    move-result v3

    .line 337
    if-eqz v3, :cond_12

    .line 338
    .line 339
    const v0, 0x7fffffff

    .line 340
    .line 341
    .line 342
    invoke-static {v0, v2}, Lh43;->x(ILjava/lang/String;)I

    .line 343
    .line 344
    .line 345
    move-result v0

    .line 346
    move/from16 v16, v0

    .line 347
    .line 348
    goto :goto_7

    .line 349
    :cond_12
    const-string v3, "min-fresh"

    .line 350
    .line 351
    invoke-virtual {v3, v0}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 352
    .line 353
    .line 354
    move-result v3

    .line 355
    if-eqz v3, :cond_13

    .line 356
    .line 357
    const/4 v3, -0x1

    .line 358
    invoke-static {v3, v2}, Lh43;->x(ILjava/lang/String;)I

    .line 359
    .line 360
    .line 361
    move-result v0

    .line 362
    move/from16 v17, v0

    .line 363
    .line 364
    goto :goto_7

    .line 365
    :cond_13
    const-string v2, "only-if-cached"

    .line 366
    .line 367
    invoke-virtual {v2, v0}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 368
    .line 369
    .line 370
    move-result v2

    .line 371
    if-eqz v2, :cond_14

    .line 372
    .line 373
    move/from16 v18, v22

    .line 374
    .line 375
    goto :goto_7

    .line 376
    :cond_14
    const-string v2, "no-transform"

    .line 377
    .line 378
    invoke-virtual {v2, v0}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 379
    .line 380
    .line 381
    move-result v2

    .line 382
    if-eqz v2, :cond_15

    .line 383
    .line 384
    move/from16 v19, v22

    .line 385
    .line 386
    goto :goto_7

    .line 387
    :cond_15
    const-string v2, "immutable"

    .line 388
    .line 389
    invoke-virtual {v2, v0}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 390
    .line 391
    .line 392
    move-result v0

    .line 393
    if-eqz v0, :cond_16

    .line 394
    .line 395
    move/from16 v20, v22

    .line 396
    .line 397
    :cond_16
    :goto_7
    move v2, v1

    .line 398
    move/from16 v1, v23

    .line 399
    .line 400
    goto/16 :goto_2

    .line 401
    .line 402
    :cond_17
    move/from16 v23, v1

    .line 403
    .line 404
    add-int/lit8 v6, v6, 0x1

    .line 405
    .line 406
    move-object/from16 v0, p0

    .line 407
    .line 408
    move/from16 v1, v23

    .line 409
    .line 410
    goto/16 :goto_0

    .line 411
    .line 412
    :cond_18
    if-nez v7, :cond_19

    .line 413
    .line 414
    const/16 v21, 0x0

    .line 415
    .line 416
    goto :goto_8

    .line 417
    :cond_19
    move-object/from16 v21, v8

    .line 418
    .line 419
    :goto_8
    new-instance v8, Lom;

    .line 420
    .line 421
    invoke-direct/range {v8 .. v21}, Lom;-><init>(ZZIIZZZIIZZZLjava/lang/String;)V

    .line 422
    .line 423
    .line 424
    return-object v8
.end method
