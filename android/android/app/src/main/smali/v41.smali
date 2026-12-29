.class public abstract Lv41;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    sget-object v0, Lfm;->Z:Lfm;

    .line 2
    .line 3
    const-string v0, "\"\\"

    .line 4
    .line 5
    invoke-static {v0}, Lfw1;->g(Ljava/lang/String;)Lfm;

    .line 6
    .line 7
    .line 8
    const-string v0, "\t ,="

    .line 9
    .line 10
    invoke-static {v0}, Lfw1;->g(Ljava/lang/String;)Lfm;

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public static final a(Lqe2;)Z
    .locals 4

    .line 1
    iget-object v0, p0, Lqe2;->X:Lgd2;

    .line 2
    .line 3
    iget-object v0, v0, Lgd2;->c:Ljava/lang/String;

    .line 4
    .line 5
    const-string v1, "HEAD"

    .line 6
    .line 7
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-nez v0, :cond_3

    .line 12
    .line 13
    iget v0, p0, Lqe2;->a0:I

    .line 14
    .line 15
    const/16 v1, 0x64

    .line 16
    .line 17
    if-lt v0, v1, :cond_0

    .line 18
    .line 19
    const/16 v1, 0xc8

    .line 20
    .line 21
    if-lt v0, v1, :cond_1

    .line 22
    .line 23
    :cond_0
    const/16 v1, 0xcc

    .line 24
    .line 25
    if-eq v0, v1, :cond_1

    .line 26
    .line 27
    const/16 v1, 0x130

    .line 28
    .line 29
    if-ne v0, v1, :cond_4

    .line 30
    .line 31
    :cond_1
    invoke-static {p0}, Lh43;->j(Lqe2;)J

    .line 32
    .line 33
    .line 34
    move-result-wide v0

    .line 35
    const-wide/16 v2, -0x1

    .line 36
    .line 37
    cmp-long v0, v0, v2

    .line 38
    .line 39
    if-nez v0, :cond_4

    .line 40
    .line 41
    const-string v0, "Transfer-Encoding"

    .line 42
    .line 43
    iget-object p0, p0, Lqe2;->c0:Lh31;

    .line 44
    .line 45
    invoke-virtual {p0, v0}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 46
    .line 47
    .line 48
    move-result-object p0

    .line 49
    if-nez p0, :cond_2

    .line 50
    .line 51
    const/4 p0, 0x0

    .line 52
    :cond_2
    const-string v0, "chunked"

    .line 53
    .line 54
    invoke-virtual {v0, p0}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 55
    .line 56
    .line 57
    move-result p0

    .line 58
    if-nez p0, :cond_4

    .line 59
    .line 60
    :cond_3
    const/4 p0, 0x0

    .line 61
    return p0

    .line 62
    :cond_4
    const/4 p0, 0x1

    .line 63
    return p0
.end method

.method public static final b(Lz60;Ly41;Lh31;)V
    .locals 35

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-object/from16 v2, p1

    .line 4
    .line 5
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    invoke-virtual/range {p2 .. p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    sget-object v0, Lz60;->k:Ljb0;

    .line 15
    .line 16
    if-eq v1, v0, :cond_1e

    .line 17
    .line 18
    sget-object v0, Ly60;->j:Ljava/util/regex/Pattern;

    .line 19
    .line 20
    const-string v0, "Set-Cookie"

    .line 21
    .line 22
    move-object/from16 v3, p2

    .line 23
    .line 24
    invoke-virtual {v3, v0}, Lh31;->g(Ljava/lang/String;)Ljava/util/List;

    .line 25
    .line 26
    .line 27
    move-result-object v3

    .line 28
    invoke-interface {v3}, Ljava/util/List;->size()I

    .line 29
    .line 30
    .line 31
    move-result v4

    .line 32
    const/4 v5, 0x0

    .line 33
    move v7, v5

    .line 34
    const/4 v8, 0x0

    .line 35
    :goto_0
    if-ge v7, v4, :cond_1c

    .line 36
    .line 37
    invoke-interface {v3, v7}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 38
    .line 39
    .line 40
    move-result-object v0

    .line 41
    move-object v9, v0

    .line 42
    check-cast v9, Ljava/lang/String;

    .line 43
    .line 44
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 45
    .line 46
    .line 47
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 48
    .line 49
    .line 50
    move-result-wide v10

    .line 51
    const/16 v12, 0x3b

    .line 52
    .line 53
    const/4 v13, 0x6

    .line 54
    invoke-static {v9, v12, v5, v5, v13}, Lh43;->g(Ljava/lang/String;CIII)I

    .line 55
    .line 56
    .line 57
    move-result v0

    .line 58
    const/4 v14, 0x2

    .line 59
    const/16 v15, 0x3d

    .line 60
    .line 61
    invoke-static {v9, v15, v5, v0, v14}, Lh43;->g(Ljava/lang/String;CIII)I

    .line 62
    .line 63
    .line 64
    move-result v14

    .line 65
    if-eq v14, v0, :cond_0

    .line 66
    .line 67
    invoke-static {v5, v14, v9}, Lh43;->m(IILjava/lang/String;)I

    .line 68
    .line 69
    .line 70
    move-result v6

    .line 71
    invoke-static {v6, v14, v9}, Lh43;->n(IILjava/lang/String;)I

    .line 72
    .line 73
    .line 74
    move-result v13

    .line 75
    invoke-virtual {v9, v6, v13}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 76
    .line 77
    .line 78
    move-result-object v17

    .line 79
    invoke-virtual/range {v17 .. v17}, Ljava/lang/String;->length()I

    .line 80
    .line 81
    .line 82
    move-result v6

    .line 83
    if-eqz v6, :cond_0

    .line 84
    .line 85
    invoke-static/range {v17 .. v17}, Lh43;->l(Ljava/lang/String;)I

    .line 86
    .line 87
    .line 88
    move-result v6

    .line 89
    const/4 v13, -0x1

    .line 90
    if-ne v6, v13, :cond_0

    .line 91
    .line 92
    add-int/lit8 v14, v14, 0x1

    .line 93
    .line 94
    invoke-static {v14, v0, v9}, Lh43;->m(IILjava/lang/String;)I

    .line 95
    .line 96
    .line 97
    move-result v6

    .line 98
    invoke-static {v6, v0, v9}, Lh43;->n(IILjava/lang/String;)I

    .line 99
    .line 100
    .line 101
    move-result v14

    .line 102
    invoke-virtual {v9, v6, v14}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 103
    .line 104
    .line 105
    move-result-object v18

    .line 106
    invoke-static/range {v18 .. v18}, Lh43;->l(Ljava/lang/String;)I

    .line 107
    .line 108
    .line 109
    move-result v6

    .line 110
    if-eq v6, v13, :cond_1

    .line 111
    .line 112
    :cond_0
    move v15, v5

    .line 113
    const/4 v0, 0x0

    .line 114
    goto/16 :goto_8

    .line 115
    .line 116
    :cond_1
    add-int/lit8 v0, v0, 0x1

    .line 117
    .line 118
    invoke-virtual {v9}, Ljava/lang/String;->length()I

    .line 119
    .line 120
    .line 121
    move-result v6

    .line 122
    const-wide/16 v19, -0x1

    .line 123
    .line 124
    const-wide v21, 0xe677d21fdbffL

    .line 125
    .line 126
    .line 127
    .line 128
    .line 129
    move/from16 v25, v5

    .line 130
    .line 131
    move/from16 v27, v25

    .line 132
    .line 133
    move/from16 v30, v27

    .line 134
    .line 135
    move-wide/from16 v23, v19

    .line 136
    .line 137
    move-wide/from16 v28, v21

    .line 138
    .line 139
    const/4 v13, 0x0

    .line 140
    const/4 v14, 0x0

    .line 141
    const/16 v16, 0x1

    .line 142
    .line 143
    const/16 v26, 0x1

    .line 144
    .line 145
    :goto_1
    const-wide v31, 0x7fffffffffffffffL

    .line 146
    .line 147
    .line 148
    .line 149
    .line 150
    const-wide/high16 v33, -0x8000000000000000L

    .line 151
    .line 152
    if-ge v0, v6, :cond_e

    .line 153
    .line 154
    invoke-static {v9, v12, v0, v6}, Lh43;->f(Ljava/lang/String;CII)I

    .line 155
    .line 156
    .line 157
    move-result v5

    .line 158
    invoke-static {v9, v15, v0, v5}, Lh43;->f(Ljava/lang/String;CII)I

    .line 159
    .line 160
    .line 161
    move-result v12

    .line 162
    invoke-static {v0, v12, v9}, Lh43;->m(IILjava/lang/String;)I

    .line 163
    .line 164
    .line 165
    move-result v0

    .line 166
    invoke-static {v0, v12, v9}, Lh43;->n(IILjava/lang/String;)I

    .line 167
    .line 168
    .line 169
    move-result v15

    .line 170
    invoke-virtual {v9, v0, v15}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 171
    .line 172
    .line 173
    move-result-object v0

    .line 174
    if-ge v12, v5, :cond_2

    .line 175
    .line 176
    add-int/lit8 v12, v12, 0x1

    .line 177
    .line 178
    invoke-static {v12, v5, v9}, Lh43;->m(IILjava/lang/String;)I

    .line 179
    .line 180
    .line 181
    move-result v12

    .line 182
    invoke-static {v12, v5, v9}, Lh43;->n(IILjava/lang/String;)I

    .line 183
    .line 184
    .line 185
    move-result v15

    .line 186
    invoke-virtual {v9, v12, v15}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 187
    .line 188
    .line 189
    move-result-object v12

    .line 190
    goto :goto_2

    .line 191
    :cond_2
    const-string v12, ""

    .line 192
    .line 193
    :goto_2
    const-string v15, "expires"

    .line 194
    .line 195
    invoke-virtual {v0, v15}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 196
    .line 197
    .line 198
    move-result v15

    .line 199
    if-eqz v15, :cond_3

    .line 200
    .line 201
    :try_start_0
    invoke-virtual {v12}, Ljava/lang/String;->length()I

    .line 202
    .line 203
    .line 204
    move-result v0

    .line 205
    invoke-static {v0, v12}, Loy3;->b(ILjava/lang/String;)J

    .line 206
    .line 207
    .line 208
    move-result-wide v28
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_1

    .line 209
    goto :goto_3

    .line 210
    :cond_3
    const-string v15, "max-age"

    .line 211
    .line 212
    invoke-virtual {v0, v15}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 213
    .line 214
    .line 215
    move-result v15

    .line 216
    if-eqz v15, :cond_7

    .line 217
    .line 218
    :try_start_1
    invoke-static {v12}, Ljava/lang/Long;->parseLong(Ljava/lang/String;)J

    .line 219
    .line 220
    .line 221
    move-result-wide v23
    :try_end_1
    .catch Ljava/lang/NumberFormatException; {:try_start_1 .. :try_end_1} :catch_0

    .line 222
    const-wide/16 v31, 0x0

    .line 223
    .line 224
    cmp-long v0, v23, v31

    .line 225
    .line 226
    if-gtz v0, :cond_5

    .line 227
    .line 228
    move-wide/from16 v23, v33

    .line 229
    .line 230
    goto :goto_3

    .line 231
    :catch_0
    move-exception v0

    .line 232
    :try_start_2
    const-string v15, "-?\\d+"

    .line 233
    .line 234
    invoke-static {v15}, Ljava/util/regex/Pattern;->compile(Ljava/lang/String;)Ljava/util/regex/Pattern;

    .line 235
    .line 236
    .line 237
    move-result-object v15

    .line 238
    invoke-virtual {v15}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 239
    .line 240
    .line 241
    invoke-virtual {v15, v12}, Ljava/util/regex/Pattern;->matcher(Ljava/lang/CharSequence;)Ljava/util/regex/Matcher;

    .line 242
    .line 243
    .line 244
    move-result-object v15

    .line 245
    invoke-virtual {v15}, Ljava/util/regex/Matcher;->matches()Z

    .line 246
    .line 247
    .line 248
    move-result v15

    .line 249
    if-eqz v15, :cond_6

    .line 250
    .line 251
    const-string v0, "-"

    .line 252
    .line 253
    const/4 v15, 0x0

    .line 254
    invoke-static {v12, v0, v15}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 255
    .line 256
    .line 257
    move-result v0

    .line 258
    if-eqz v0, :cond_4

    .line 259
    .line 260
    move-wide/from16 v31, v33

    .line 261
    .line 262
    :cond_4
    move-wide/from16 v23, v31

    .line 263
    .line 264
    :cond_5
    :goto_3
    move/from16 v27, v16

    .line 265
    .line 266
    goto :goto_4

    .line 267
    :cond_6
    throw v0
    :try_end_2
    .catch Ljava/lang/NumberFormatException; {:try_start_2 .. :try_end_2} :catch_1

    .line 268
    :cond_7
    const-string v15, "domain"

    .line 269
    .line 270
    invoke-virtual {v0, v15}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 271
    .line 272
    .line 273
    move-result v15

    .line 274
    if-eqz v15, :cond_a

    .line 275
    .line 276
    :try_start_3
    const-string v0, "."

    .line 277
    .line 278
    const/4 v15, 0x0

    .line 279
    invoke-static {v12, v0, v15}, Lzq2;->i(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 280
    .line 281
    .line 282
    move-result v31

    .line 283
    if-nez v31, :cond_9

    .line 284
    .line 285
    invoke-static {v12, v0}, Lrq2;->E(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 286
    .line 287
    .line 288
    move-result-object v0

    .line 289
    invoke-static {v0}, Llr;->d(Ljava/lang/String;)Ljava/lang/String;

    .line 290
    .line 291
    .line 292
    move-result-object v0

    .line 293
    if-eqz v0, :cond_8

    .line 294
    .line 295
    move-object v14, v0

    .line 296
    const/16 v26, 0x0

    .line 297
    .line 298
    goto :goto_4

    .line 299
    :cond_8
    new-instance v0, Ljava/lang/IllegalArgumentException;

    .line 300
    .line 301
    invoke-direct {v0}, Ljava/lang/IllegalArgumentException;-><init>()V

    .line 302
    .line 303
    .line 304
    throw v0

    .line 305
    :cond_9
    const-string v0, "Failed requirement."

    .line 306
    .line 307
    new-instance v12, Ljava/lang/IllegalArgumentException;

    .line 308
    .line 309
    invoke-direct {v12, v0}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 310
    .line 311
    .line 312
    throw v12
    :try_end_3
    .catch Ljava/lang/IllegalArgumentException; {:try_start_3 .. :try_end_3} :catch_1

    .line 313
    :cond_a
    const-string v15, "path"

    .line 314
    .line 315
    invoke-virtual {v0, v15}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 316
    .line 317
    .line 318
    move-result v15

    .line 319
    if-eqz v15, :cond_b

    .line 320
    .line 321
    move-object v13, v12

    .line 322
    goto :goto_4

    .line 323
    :cond_b
    const-string v12, "secure"

    .line 324
    .line 325
    invoke-virtual {v0, v12}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 326
    .line 327
    .line 328
    move-result v12

    .line 329
    if-eqz v12, :cond_c

    .line 330
    .line 331
    move/from16 v30, v16

    .line 332
    .line 333
    goto :goto_4

    .line 334
    :cond_c
    const-string v12, "httponly"

    .line 335
    .line 336
    invoke-virtual {v0, v12}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 337
    .line 338
    .line 339
    move-result v0

    .line 340
    if-eqz v0, :cond_d

    .line 341
    .line 342
    move/from16 v25, v16

    .line 343
    .line 344
    :catch_1
    :cond_d
    :goto_4
    add-int/lit8 v0, v5, 0x1

    .line 345
    .line 346
    const/16 v12, 0x3b

    .line 347
    .line 348
    const/16 v15, 0x3d

    .line 349
    .line 350
    goto/16 :goto_1

    .line 351
    .line 352
    :cond_e
    cmp-long v0, v23, v33

    .line 353
    .line 354
    if-nez v0, :cond_f

    .line 355
    .line 356
    move-wide/from16 v19, v33

    .line 357
    .line 358
    goto :goto_5

    .line 359
    :cond_f
    cmp-long v0, v23, v19

    .line 360
    .line 361
    if-eqz v0, :cond_12

    .line 362
    .line 363
    const-wide v5, 0x20c49ba5e353f7L

    .line 364
    .line 365
    .line 366
    .line 367
    .line 368
    cmp-long v0, v23, v5

    .line 369
    .line 370
    if-gtz v0, :cond_10

    .line 371
    .line 372
    const-wide/16 v5, 0x3e8

    .line 373
    .line 374
    mul-long v31, v23, v5

    .line 375
    .line 376
    :cond_10
    add-long v31, v10, v31

    .line 377
    .line 378
    cmp-long v0, v31, v10

    .line 379
    .line 380
    if-ltz v0, :cond_11

    .line 381
    .line 382
    cmp-long v0, v31, v21

    .line 383
    .line 384
    if-gtz v0, :cond_11

    .line 385
    .line 386
    move-wide/from16 v19, v31

    .line 387
    .line 388
    goto :goto_5

    .line 389
    :cond_11
    move-wide/from16 v19, v21

    .line 390
    .line 391
    goto :goto_5

    .line 392
    :cond_12
    move-wide/from16 v19, v28

    .line 393
    .line 394
    :goto_5
    iget-object v0, v2, Ly41;->e:Ljava/lang/String;

    .line 395
    .line 396
    if-nez v14, :cond_13

    .line 397
    .line 398
    move-object v14, v0

    .line 399
    goto :goto_6

    .line 400
    :cond_13
    invoke-static {v0, v14}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 401
    .line 402
    .line 403
    move-result v5

    .line 404
    if-nez v5, :cond_14

    .line 405
    .line 406
    const/4 v15, 0x0

    .line 407
    invoke-static {v0, v14, v15}, Lzq2;->i(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 408
    .line 409
    .line 410
    move-result v5

    .line 411
    if-eqz v5, :cond_15

    .line 412
    .line 413
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 414
    .line 415
    .line 416
    move-result v5

    .line 417
    invoke-virtual {v14}, Ljava/lang/String;->length()I

    .line 418
    .line 419
    .line 420
    move-result v6

    .line 421
    sub-int/2addr v5, v6

    .line 422
    add-int/lit8 v5, v5, -0x1

    .line 423
    .line 424
    invoke-virtual {v0, v5}, Ljava/lang/String;->charAt(I)C

    .line 425
    .line 426
    .line 427
    move-result v5

    .line 428
    const/16 v6, 0x2e

    .line 429
    .line 430
    if-ne v5, v6, :cond_15

    .line 431
    .line 432
    sget-object v5, Lh43;->f:Ltc2;

    .line 433
    .line 434
    invoke-virtual {v5, v0}, Ltc2;->b(Ljava/lang/CharSequence;)Z

    .line 435
    .line 436
    .line 437
    move-result v5

    .line 438
    if-nez v5, :cond_15

    .line 439
    .line 440
    :cond_14
    :goto_6
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 441
    .line 442
    .line 443
    move-result v0

    .line 444
    invoke-virtual {v14}, Ljava/lang/String;->length()I

    .line 445
    .line 446
    .line 447
    move-result v5

    .line 448
    if-eq v0, v5, :cond_16

    .line 449
    .line 450
    sget-object v0, Lokhttp3/internal/publicsuffix/PublicSuffixDatabase;->g:Lokhttp3/internal/publicsuffix/PublicSuffixDatabase;

    .line 451
    .line 452
    invoke-virtual {v0, v14}, Lokhttp3/internal/publicsuffix/PublicSuffixDatabase;->a(Ljava/lang/String;)Ljava/lang/String;

    .line 453
    .line 454
    .line 455
    move-result-object v0

    .line 456
    if-nez v0, :cond_16

    .line 457
    .line 458
    :cond_15
    const/4 v15, 0x0

    .line 459
    const/16 v16, 0x0

    .line 460
    .line 461
    goto :goto_7

    .line 462
    :cond_16
    const-string v0, "/"

    .line 463
    .line 464
    const/4 v15, 0x0

    .line 465
    if-eqz v13, :cond_17

    .line 466
    .line 467
    invoke-static {v13, v0, v15}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 468
    .line 469
    .line 470
    move-result v5

    .line 471
    if-nez v5, :cond_19

    .line 472
    .line 473
    :cond_17
    invoke-virtual {v2}, Ly41;->b()Ljava/lang/String;

    .line 474
    .line 475
    .line 476
    move-result-object v5

    .line 477
    const/16 v6, 0x2f

    .line 478
    .line 479
    const/4 v9, 0x6

    .line 480
    invoke-static {v5, v6, v15, v9}, Lrq2;->z(Ljava/lang/CharSequence;CII)I

    .line 481
    .line 482
    .line 483
    move-result v6

    .line 484
    if-eqz v6, :cond_18

    .line 485
    .line 486
    invoke-virtual {v5, v15, v6}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 487
    .line 488
    .line 489
    move-result-object v0

    .line 490
    :cond_18
    move-object v13, v0

    .line 491
    :cond_19
    move-object/from16 v22, v13

    .line 492
    .line 493
    new-instance v16, Ly60;

    .line 494
    .line 495
    move-object/from16 v21, v14

    .line 496
    .line 497
    move/from16 v24, v25

    .line 498
    .line 499
    move/from16 v25, v27

    .line 500
    .line 501
    move/from16 v23, v30

    .line 502
    .line 503
    invoke-direct/range {v16 .. v26}, Ly60;-><init>(Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;Ljava/lang/String;ZZZZ)V

    .line 504
    .line 505
    .line 506
    :goto_7
    move-object/from16 v0, v16

    .line 507
    .line 508
    :goto_8
    if-eqz v0, :cond_1b

    .line 509
    .line 510
    if-nez v8, :cond_1a

    .line 511
    .line 512
    new-instance v5, Ljava/util/ArrayList;

    .line 513
    .line 514
    invoke-direct {v5}, Ljava/util/ArrayList;-><init>()V

    .line 515
    .line 516
    .line 517
    move-object v8, v5

    .line 518
    :cond_1a
    invoke-interface {v8, v0}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 519
    .line 520
    .line 521
    :cond_1b
    add-int/lit8 v7, v7, 0x1

    .line 522
    .line 523
    move v5, v15

    .line 524
    goto/16 :goto_0

    .line 525
    .line 526
    :cond_1c
    if-eqz v8, :cond_1d

    .line 527
    .line 528
    invoke-static {v8}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    .line 529
    .line 530
    .line 531
    move-result-object v0

    .line 532
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 533
    .line 534
    .line 535
    goto :goto_9

    .line 536
    :cond_1d
    sget-object v0, Lvk0;->W:Lvk0;

    .line 537
    .line 538
    :goto_9
    invoke-interface {v0}, Ljava/util/List;->isEmpty()Z

    .line 539
    .line 540
    .line 541
    move-result v3

    .line 542
    if-eqz v3, :cond_1f

    .line 543
    .line 544
    :cond_1e
    return-void

    .line 545
    :cond_1f
    invoke-interface {v1, v2, v0}, Lz60;->saveFromResponse(Ly41;Ljava/util/List;)V

    .line 546
    .line 547
    .line 548
    return-void
.end method
