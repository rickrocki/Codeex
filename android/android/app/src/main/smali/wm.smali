.class public final Lwm;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ltf1;


# instance fields
.field public final a:Z


# direct methods
.method public constructor <init>(Z)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-boolean p1, p0, Lwm;->a:Z

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final intercept(Lsf1;)Lqe2;
    .locals 14

    .line 1
    check-cast p1, Lob2;

    .line 2
    .line 3
    iget-object v0, p1, Lob2;->e:Lp4;

    .line 4
    .line 5
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    iget-object v1, v0, Lp4;->X:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast v1, Lnb2;

    .line 11
    .line 12
    iget-object v2, v0, Lp4;->b0:Ljava/lang/Object;

    .line 13
    .line 14
    check-cast v2, Lfo0;

    .line 15
    .line 16
    iget-object p1, p1, Lob2;->f:Lgd2;

    .line 17
    .line 18
    iget-object v3, p1, Lgd2;->e:Lld2;

    .line 19
    .line 20
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 21
    .line 22
    .line 23
    move-result-wide v4

    .line 24
    iget-object v6, v0, Lp4;->Y:Ljava/lang/Object;

    .line 25
    .line 26
    check-cast v6, Ljb2;

    .line 27
    .line 28
    iget-object v7, v0, Lp4;->Z:Ljava/lang/Object;

    .line 29
    .line 30
    check-cast v7, Lwn0;

    .line 31
    .line 32
    :try_start_0
    invoke-virtual {v7, v6}, Lwn0;->requestHeadersStart(Lvm;)V

    .line 33
    .line 34
    .line 35
    invoke-interface {v2, p1}, Lfo0;->b(Lgd2;)V

    .line 36
    .line 37
    .line 38
    invoke-virtual {v7, v6, p1}, Lwn0;->requestHeadersEnd(Lvm;Lgd2;)V
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_4

    .line 39
    .line 40
    .line 41
    iget-object v8, p1, Lgd2;->c:Ljava/lang/String;

    .line 42
    .line 43
    invoke-static {v8}, Ldy;->c(Ljava/lang/String;)Z

    .line 44
    .line 45
    .line 46
    move-result v8

    .line 47
    const/4 v9, 0x1

    .line 48
    const/4 v10, 0x0

    .line 49
    const/4 v11, 0x0

    .line 50
    if-eqz v8, :cond_4

    .line 51
    .line 52
    if-eqz v3, :cond_4

    .line 53
    .line 54
    const-string v8, "Expect"

    .line 55
    .line 56
    iget-object v12, p1, Lgd2;->d:Lh31;

    .line 57
    .line 58
    invoke-virtual {v12, v8}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object v8

    .line 62
    const-string v12, "100-continue"

    .line 63
    .line 64
    invoke-virtual {v12, v8}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 65
    .line 66
    .line 67
    move-result v8

    .line 68
    if-eqz v8, :cond_0

    .line 69
    .line 70
    :try_start_1
    invoke-interface {v2}, Lfo0;->h()V
    :try_end_1
    .catch Ljava/io/IOException; {:try_start_1 .. :try_end_1} :catch_0

    .line 71
    .line 72
    .line 73
    invoke-virtual {v0, v9}, Lp4;->e(Z)Lpe2;

    .line 74
    .line 75
    .line 76
    move-result-object v8

    .line 77
    invoke-virtual {v7, v6}, Lwn0;->responseHeadersStart(Lvm;)V

    .line 78
    .line 79
    .line 80
    move v12, v10

    .line 81
    goto :goto_0

    .line 82
    :catch_0
    move-exception p0

    .line 83
    invoke-virtual {v7, v6, p0}, Lwn0;->requestFailed(Lvm;Ljava/io/IOException;)V

    .line 84
    .line 85
    .line 86
    invoke-virtual {v0, p0}, Lp4;->f(Ljava/io/IOException;)V

    .line 87
    .line 88
    .line 89
    throw p0

    .line 90
    :cond_0
    move v12, v9

    .line 91
    move-object v8, v11

    .line 92
    :goto_0
    if-nez v8, :cond_2

    .line 93
    .line 94
    invoke-virtual {v3}, Lld2;->isDuplex()Z

    .line 95
    .line 96
    .line 97
    move-result v13

    .line 98
    if-eqz v13, :cond_1

    .line 99
    .line 100
    :try_start_2
    invoke-interface {v2}, Lfo0;->h()V
    :try_end_2
    .catch Ljava/io/IOException; {:try_start_2 .. :try_end_2} :catch_1

    .line 101
    .line 102
    .line 103
    invoke-virtual {v0, p1, v9}, Lp4;->b(Lgd2;Z)Ldo0;

    .line 104
    .line 105
    .line 106
    move-result-object v9

    .line 107
    new-instance v13, Leb2;

    .line 108
    .line 109
    invoke-direct {v13, v9}, Leb2;-><init>(Lcn2;)V

    .line 110
    .line 111
    .line 112
    invoke-virtual {v3, v13}, Lld2;->writeTo(Lsl;)V

    .line 113
    .line 114
    .line 115
    goto :goto_1

    .line 116
    :catch_1
    move-exception p0

    .line 117
    invoke-virtual {v7, v6, p0}, Lwn0;->requestFailed(Lvm;Ljava/io/IOException;)V

    .line 118
    .line 119
    .line 120
    invoke-virtual {v0, p0}, Lp4;->f(Ljava/io/IOException;)V

    .line 121
    .line 122
    .line 123
    throw p0

    .line 124
    :cond_1
    invoke-virtual {v0, p1, v10}, Lp4;->b(Lgd2;Z)Ldo0;

    .line 125
    .line 126
    .line 127
    move-result-object v9

    .line 128
    new-instance v13, Leb2;

    .line 129
    .line 130
    invoke-direct {v13, v9}, Leb2;-><init>(Lcn2;)V

    .line 131
    .line 132
    .line 133
    invoke-virtual {v3, v13}, Lld2;->writeTo(Lsl;)V

    .line 134
    .line 135
    .line 136
    invoke-virtual {v13}, Leb2;->close()V

    .line 137
    .line 138
    .line 139
    goto :goto_1

    .line 140
    :cond_2
    invoke-virtual {v6, v0, v9, v10, v11}, Ljb2;->h(Lp4;ZZLjava/io/IOException;)Ljava/io/IOException;

    .line 141
    .line 142
    .line 143
    iget-object v9, v1, Lnb2;->f:Lm41;

    .line 144
    .line 145
    if-nez v9, :cond_3

    .line 146
    .line 147
    invoke-interface {v2}, Lfo0;->g()Lnb2;

    .line 148
    .line 149
    .line 150
    move-result-object v9

    .line 151
    invoke-virtual {v9}, Lnb2;->k()V

    .line 152
    .line 153
    .line 154
    :cond_3
    :goto_1
    move v9, v12

    .line 155
    goto :goto_2

    .line 156
    :cond_4
    invoke-virtual {v6, v0, v9, v10, v11}, Ljb2;->h(Lp4;ZZLjava/io/IOException;)Ljava/io/IOException;

    .line 157
    .line 158
    .line 159
    move-object v8, v11

    .line 160
    :goto_2
    if-eqz v3, :cond_5

    .line 161
    .line 162
    invoke-virtual {v3}, Lld2;->isDuplex()Z

    .line 163
    .line 164
    .line 165
    move-result v3

    .line 166
    if-nez v3, :cond_6

    .line 167
    .line 168
    :cond_5
    :try_start_3
    invoke-interface {v2}, Lfo0;->c()V
    :try_end_3
    .catch Ljava/io/IOException; {:try_start_3 .. :try_end_3} :catch_3

    .line 169
    .line 170
    .line 171
    :cond_6
    if-nez v8, :cond_7

    .line 172
    .line 173
    invoke-virtual {v0, v10}, Lp4;->e(Z)Lpe2;

    .line 174
    .line 175
    .line 176
    move-result-object v8

    .line 177
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 178
    .line 179
    .line 180
    if-eqz v9, :cond_7

    .line 181
    .line 182
    invoke-virtual {v7, v6}, Lwn0;->responseHeadersStart(Lvm;)V

    .line 183
    .line 184
    .line 185
    move v9, v10

    .line 186
    :cond_7
    iput-object p1, v8, Lpe2;->a:Lgd2;

    .line 187
    .line 188
    iget-object v3, v1, Lnb2;->d:Lb31;

    .line 189
    .line 190
    iput-object v3, v8, Lpe2;->e:Lb31;

    .line 191
    .line 192
    iput-wide v4, v8, Lpe2;->k:J

    .line 193
    .line 194
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 195
    .line 196
    .line 197
    move-result-wide v12

    .line 198
    iput-wide v12, v8, Lpe2;->l:J

    .line 199
    .line 200
    invoke-virtual {v8}, Lpe2;->a()Lqe2;

    .line 201
    .line 202
    .line 203
    move-result-object v3

    .line 204
    iget v8, v3, Lqe2;->a0:I

    .line 205
    .line 206
    const/16 v12, 0x64

    .line 207
    .line 208
    if-ne v8, v12, :cond_9

    .line 209
    .line 210
    invoke-virtual {v0, v10}, Lp4;->e(Z)Lpe2;

    .line 211
    .line 212
    .line 213
    move-result-object v3

    .line 214
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 215
    .line 216
    .line 217
    if-eqz v9, :cond_8

    .line 218
    .line 219
    invoke-virtual {v7, v6}, Lwn0;->responseHeadersStart(Lvm;)V

    .line 220
    .line 221
    .line 222
    :cond_8
    iput-object p1, v3, Lpe2;->a:Lgd2;

    .line 223
    .line 224
    iget-object p1, v1, Lnb2;->d:Lb31;

    .line 225
    .line 226
    iput-object p1, v3, Lpe2;->e:Lb31;

    .line 227
    .line 228
    iput-wide v4, v3, Lpe2;->k:J

    .line 229
    .line 230
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 231
    .line 232
    .line 233
    move-result-wide v4

    .line 234
    iput-wide v4, v3, Lpe2;->l:J

    .line 235
    .line 236
    invoke-virtual {v3}, Lpe2;->a()Lqe2;

    .line 237
    .line 238
    .line 239
    move-result-object v3

    .line 240
    iget v8, v3, Lqe2;->a0:I

    .line 241
    .line 242
    :cond_9
    invoke-virtual {v7, v6, v3}, Lwn0;->responseHeadersEnd(Lvm;Lqe2;)V

    .line 243
    .line 244
    .line 245
    iget-boolean p0, p0, Lwm;->a:Z

    .line 246
    .line 247
    if-eqz p0, :cond_a

    .line 248
    .line 249
    const/16 p0, 0x65

    .line 250
    .line 251
    if-ne v8, p0, :cond_a

    .line 252
    .line 253
    invoke-virtual {v3}, Lqe2;->h()Lpe2;

    .line 254
    .line 255
    .line 256
    move-result-object p0

    .line 257
    sget-object p1, Lh43;->c:Lpb2;

    .line 258
    .line 259
    iput-object p1, p0, Lpe2;->g:Lte2;

    .line 260
    .line 261
    invoke-virtual {p0}, Lpe2;->a()Lqe2;

    .line 262
    .line 263
    .line 264
    move-result-object p0

    .line 265
    goto :goto_3

    .line 266
    :cond_a
    invoke-virtual {v3}, Lqe2;->h()Lpe2;

    .line 267
    .line 268
    .line 269
    move-result-object p0

    .line 270
    :try_start_4
    const-string p1, "Content-Type"

    .line 271
    .line 272
    iget-object v1, v3, Lqe2;->c0:Lh31;

    .line 273
    .line 274
    invoke-virtual {v1, p1}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 275
    .line 276
    .line 277
    move-result-object p1

    .line 278
    if-nez p1, :cond_b

    .line 279
    .line 280
    move-object p1, v11

    .line 281
    :cond_b
    invoke-interface {v2, v3}, Lfo0;->d(Lqe2;)J

    .line 282
    .line 283
    .line 284
    move-result-wide v4

    .line 285
    invoke-interface {v2, v3}, Lfo0;->a(Lqe2;)Lsn2;

    .line 286
    .line 287
    .line 288
    move-result-object v1

    .line 289
    new-instance v3, Leo0;

    .line 290
    .line 291
    invoke-direct {v3, v0, v1, v4, v5}, Leo0;-><init>(Lp4;Lsn2;J)V

    .line 292
    .line 293
    .line 294
    new-instance v1, Lpb2;

    .line 295
    .line 296
    new-instance v9, Lfb2;

    .line 297
    .line 298
    invoke-direct {v9, v3}, Lfb2;-><init>(Lsn2;)V

    .line 299
    .line 300
    .line 301
    invoke-direct {v1, p1, v4, v5, v9}, Lpb2;-><init>(Ljava/lang/String;JLfb2;)V
    :try_end_4
    .catch Ljava/io/IOException; {:try_start_4 .. :try_end_4} :catch_2

    .line 302
    .line 303
    .line 304
    iput-object v1, p0, Lpe2;->g:Lte2;

    .line 305
    .line 306
    invoke-virtual {p0}, Lpe2;->a()Lqe2;

    .line 307
    .line 308
    .line 309
    move-result-object p0

    .line 310
    :goto_3
    iget-object p1, p0, Lqe2;->d0:Lte2;

    .line 311
    .line 312
    iget-object v0, p0, Lqe2;->X:Lgd2;

    .line 313
    .line 314
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 315
    .line 316
    .line 317
    iget-object v0, v0, Lgd2;->d:Lh31;

    .line 318
    .line 319
    const-string v1, "Connection"

    .line 320
    .line 321
    invoke-virtual {v0, v1}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 322
    .line 323
    .line 324
    move-result-object v0

    .line 325
    const-string v3, "close"

    .line 326
    .line 327
    invoke-virtual {v3, v0}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 328
    .line 329
    .line 330
    move-result v0

    .line 331
    if-nez v0, :cond_d

    .line 332
    .line 333
    iget-object v0, p0, Lqe2;->c0:Lh31;

    .line 334
    .line 335
    invoke-virtual {v0, v1}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 336
    .line 337
    .line 338
    move-result-object v0

    .line 339
    if-nez v0, :cond_c

    .line 340
    .line 341
    move-object v0, v11

    .line 342
    :cond_c
    invoke-virtual {v3, v0}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 343
    .line 344
    .line 345
    move-result v0

    .line 346
    if-eqz v0, :cond_e

    .line 347
    .line 348
    :cond_d
    invoke-interface {v2}, Lfo0;->g()Lnb2;

    .line 349
    .line 350
    .line 351
    move-result-object v0

    .line 352
    invoke-virtual {v0}, Lnb2;->k()V

    .line 353
    .line 354
    .line 355
    :cond_e
    const/16 v0, 0xcc

    .line 356
    .line 357
    if-eq v8, v0, :cond_f

    .line 358
    .line 359
    const/16 v0, 0xcd

    .line 360
    .line 361
    if-ne v8, v0, :cond_12

    .line 362
    .line 363
    :cond_f
    if-eqz p1, :cond_10

    .line 364
    .line 365
    invoke-virtual {p1}, Lte2;->contentLength()J

    .line 366
    .line 367
    .line 368
    move-result-wide v0

    .line 369
    goto :goto_4

    .line 370
    :cond_10
    const-wide/16 v0, -0x1

    .line 371
    .line 372
    :goto_4
    const-wide/16 v2, 0x0

    .line 373
    .line 374
    cmp-long v0, v0, v2

    .line 375
    .line 376
    if-lez v0, :cond_12

    .line 377
    .line 378
    new-instance p0, Ljava/net/ProtocolException;

    .line 379
    .line 380
    const-string v0, "HTTP "

    .line 381
    .line 382
    const-string v1, " had non-zero Content-Length: "

    .line 383
    .line 384
    invoke-static {v0, v8, v1}, Lc70;->o(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 385
    .line 386
    .line 387
    move-result-object v0

    .line 388
    if-eqz p1, :cond_11

    .line 389
    .line 390
    invoke-virtual {p1}, Lte2;->contentLength()J

    .line 391
    .line 392
    .line 393
    move-result-wide v1

    .line 394
    invoke-static {v1, v2}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 395
    .line 396
    .line 397
    move-result-object v11

    .line 398
    :cond_11
    invoke-virtual {v0, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 399
    .line 400
    .line 401
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 402
    .line 403
    .line 404
    move-result-object p1

    .line 405
    invoke-direct {p0, p1}, Ljava/net/ProtocolException;-><init>(Ljava/lang/String;)V

    .line 406
    .line 407
    .line 408
    throw p0

    .line 409
    :cond_12
    return-object p0

    .line 410
    :catch_2
    move-exception p0

    .line 411
    invoke-virtual {v7, v6, p0}, Lwn0;->responseFailed(Lvm;Ljava/io/IOException;)V

    .line 412
    .line 413
    .line 414
    invoke-virtual {v0, p0}, Lp4;->f(Ljava/io/IOException;)V

    .line 415
    .line 416
    .line 417
    throw p0

    .line 418
    :catch_3
    move-exception p0

    .line 419
    invoke-virtual {v7, v6, p0}, Lwn0;->requestFailed(Lvm;Ljava/io/IOException;)V

    .line 420
    .line 421
    .line 422
    invoke-virtual {v0, p0}, Lp4;->f(Ljava/io/IOException;)V

    .line 423
    .line 424
    .line 425
    throw p0

    .line 426
    :catch_4
    move-exception p0

    .line 427
    invoke-virtual {v7, v6, p0}, Lwn0;->requestFailed(Lvm;Ljava/io/IOException;)V

    .line 428
    .line 429
    .line 430
    invoke-virtual {v0, p0}, Lp4;->f(Ljava/io/IOException;)V

    .line 431
    .line 432
    .line 433
    throw p0
.end method
