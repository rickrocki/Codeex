.class public final Lp41;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/io/Closeable;


# static fields
.field public static final Z:Ljava/util/logging/Logger;


# instance fields
.field public final W:Lo41;

.field public final X:Lr31;

.field public final Y:Lfb2;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    const-class v0, La41;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Class;->getName()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-static {v0}, Ljava/util/logging/Logger;->getLogger(Ljava/lang/String;)Ljava/util/logging/Logger;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    sput-object v0, Lp41;->Z:Ljava/util/logging/Logger;

    .line 15
    .line 16
    return-void
.end method

.method public constructor <init>(Lfb2;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lp41;->Y:Lfb2;

    .line 8
    .line 9
    new-instance v0, Lo41;

    .line 10
    .line 11
    invoke-direct {v0, p1}, Lo41;-><init>(Lfb2;)V

    .line 12
    .line 13
    .line 14
    iput-object v0, p0, Lp41;->W:Lo41;

    .line 15
    .line 16
    new-instance p1, Lr31;

    .line 17
    .line 18
    invoke-direct {p1, v0}, Lr31;-><init>(Lo41;)V

    .line 19
    .line 20
    .line 21
    iput-object p1, p0, Lp41;->X:Lr31;

    .line 22
    .line 23
    return-void
.end method


# virtual methods
.method public final close()V
    .locals 0

    .line 1
    iget-object p0, p0, Lp41;->Y:Lfb2;

    .line 2
    .line 3
    invoke-virtual {p0}, Lfb2;->close()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final d(ZLh41;)Z
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v2, p2

    .line 4
    .line 5
    const/4 v1, 0x0

    .line 6
    :try_start_0
    iget-object v3, v0, Lp41;->Y:Lfb2;

    .line 7
    .line 8
    const-wide/16 v4, 0x9

    .line 9
    .line 10
    invoke-virtual {v3, v4, v5}, Lfb2;->x(J)V
    :try_end_0
    .catch Ljava/io/EOFException; {:try_start_0 .. :try_end_0} :catch_0

    .line 11
    .line 12
    .line 13
    iget-object v3, v0, Lp41;->Y:Lfb2;

    .line 14
    .line 15
    invoke-static {v3}, Lh43;->s(Lfb2;)I

    .line 16
    .line 17
    .line 18
    move-result v3

    .line 19
    const/16 v4, 0x4000

    .line 20
    .line 21
    if-gt v3, v4, :cond_2f

    .line 22
    .line 23
    iget-object v5, v0, Lp41;->Y:Lfb2;

    .line 24
    .line 25
    invoke-virtual {v5}, Lfb2;->h()B

    .line 26
    .line 27
    .line 28
    move-result v5

    .line 29
    and-int/lit16 v5, v5, 0xff

    .line 30
    .line 31
    iget-object v6, v0, Lp41;->Y:Lfb2;

    .line 32
    .line 33
    invoke-virtual {v6}, Lfb2;->h()B

    .line 34
    .line 35
    .line 36
    move-result v6

    .line 37
    and-int/lit16 v7, v6, 0xff

    .line 38
    .line 39
    iget-object v8, v0, Lp41;->Y:Lfb2;

    .line 40
    .line 41
    invoke-virtual {v8}, Lfb2;->p()I

    .line 42
    .line 43
    .line 44
    move-result v8

    .line 45
    const v9, 0x7fffffff

    .line 46
    .line 47
    .line 48
    and-int v13, v8, v9

    .line 49
    .line 50
    sget-object v9, Lp41;->Z:Ljava/util/logging/Logger;

    .line 51
    .line 52
    sget-object v10, Ljava/util/logging/Level;->FINE:Ljava/util/logging/Level;

    .line 53
    .line 54
    invoke-virtual {v9, v10}, Ljava/util/logging/Logger;->isLoggable(Ljava/util/logging/Level;)Z

    .line 55
    .line 56
    .line 57
    move-result v10

    .line 58
    const/4 v11, 0x1

    .line 59
    if-eqz v10, :cond_0

    .line 60
    .line 61
    invoke-static {v13, v3, v5, v7, v11}, La41;->a(IIIIZ)Ljava/lang/String;

    .line 62
    .line 63
    .line 64
    move-result-object v10

    .line 65
    invoke-virtual {v9, v10}, Ljava/util/logging/Logger;->fine(Ljava/lang/String;)V

    .line 66
    .line 67
    .line 68
    :cond_0
    const/4 v9, 0x4

    .line 69
    if-eqz p1, :cond_2

    .line 70
    .line 71
    if-eq v5, v9, :cond_2

    .line 72
    .line 73
    new-instance v0, Ljava/io/IOException;

    .line 74
    .line 75
    new-instance v1, Ljava/lang/StringBuilder;

    .line 76
    .line 77
    const-string v2, "Expected a SETTINGS frame but was "

    .line 78
    .line 79
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 80
    .line 81
    .line 82
    sget-object v2, La41;->b:[Ljava/lang/String;

    .line 83
    .line 84
    array-length v3, v2

    .line 85
    if-ge v5, v3, :cond_1

    .line 86
    .line 87
    aget-object v2, v2, v5

    .line 88
    .line 89
    goto :goto_0

    .line 90
    :cond_1
    const-string v2, "0x%02x"

    .line 91
    .line 92
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 93
    .line 94
    .line 95
    move-result-object v3

    .line 96
    filled-new-array {v3}, [Ljava/lang/Object;

    .line 97
    .line 98
    .line 99
    move-result-object v3

    .line 100
    invoke-static {v2, v3}, Lh43;->h(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 101
    .line 102
    .line 103
    move-result-object v2

    .line 104
    :goto_0
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 105
    .line 106
    .line 107
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 108
    .line 109
    .line 110
    move-result-object v1

    .line 111
    invoke-direct {v0, v1}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 112
    .line 113
    .line 114
    throw v0

    .line 115
    :cond_2
    const/4 v12, 0x5

    .line 116
    const/4 v14, 0x3

    .line 117
    const/4 v15, 0x2

    .line 118
    const/16 p1, 0xe

    .line 119
    .line 120
    const/16 v10, 0x8

    .line 121
    .line 122
    move/from16 v17, v5

    .line 123
    .line 124
    move/from16 v16, v6

    .line 125
    .line 126
    const-wide/16 v5, 0x0

    .line 127
    .line 128
    packed-switch v17, :pswitch_data_0

    .line 129
    .line 130
    .line 131
    iget-object v0, v0, Lp41;->Y:Lfb2;

    .line 132
    .line 133
    int-to-long v1, v3

    .line 134
    invoke-virtual {v0, v1, v2}, Lfb2;->z(J)V

    .line 135
    .line 136
    .line 137
    return v11

    .line 138
    :pswitch_0
    if-ne v3, v9, :cond_6

    .line 139
    .line 140
    iget-object v0, v0, Lp41;->Y:Lfb2;

    .line 141
    .line 142
    invoke-virtual {v0}, Lfb2;->p()I

    .line 143
    .line 144
    .line 145
    move-result v0

    .line 146
    const-wide/32 v3, 0x7fffffff

    .line 147
    .line 148
    .line 149
    int-to-long v7, v0

    .line 150
    and-long/2addr v7, v3

    .line 151
    cmp-long v0, v7, v5

    .line 152
    .line 153
    if-eqz v0, :cond_5

    .line 154
    .line 155
    iget-object v1, v2, Lh41;->X:Lm41;

    .line 156
    .line 157
    if-nez v13, :cond_3

    .line 158
    .line 159
    monitor-enter v1

    .line 160
    :try_start_1
    iget-object v0, v2, Lh41;->X:Lm41;

    .line 161
    .line 162
    iget-wide v2, v0, Lm41;->r0:J

    .line 163
    .line 164
    add-long/2addr v2, v7

    .line 165
    iput-wide v2, v0, Lm41;->r0:J

    .line 166
    .line 167
    invoke-virtual {v0}, Ljava/lang/Object;->notifyAll()V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 168
    .line 169
    .line 170
    monitor-exit v1

    .line 171
    return v11

    .line 172
    :catchall_0
    move-exception v0

    .line 173
    monitor-exit v1

    .line 174
    throw v0

    .line 175
    :cond_3
    invoke-virtual {v1, v13}, Lm41;->e(I)Lt41;

    .line 176
    .line 177
    .line 178
    move-result-object v1

    .line 179
    if-eqz v1, :cond_17

    .line 180
    .line 181
    monitor-enter v1

    .line 182
    :try_start_2
    iget-wide v2, v1, Lt41;->d:J

    .line 183
    .line 184
    add-long/2addr v2, v7

    .line 185
    iput-wide v2, v1, Lt41;->d:J

    .line 186
    .line 187
    if-lez v0, :cond_4

    .line 188
    .line 189
    invoke-virtual {v1}, Ljava/lang/Object;->notifyAll()V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 190
    .line 191
    .line 192
    :cond_4
    monitor-exit v1

    .line 193
    return v11

    .line 194
    :catchall_1
    move-exception v0

    .line 195
    monitor-exit v1

    .line 196
    throw v0

    .line 197
    :cond_5
    const-string v0, "windowSizeIncrement was 0"

    .line 198
    .line 199
    invoke-static {v0}, Lkk;->r(Ljava/lang/String;)V

    .line 200
    .line 201
    .line 202
    return v1

    .line 203
    :cond_6
    const-string v0, "TYPE_WINDOW_UPDATE length !=4: "

    .line 204
    .line 205
    invoke-static {v3, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 206
    .line 207
    .line 208
    move-result-object v0

    .line 209
    invoke-static {v0}, Lkk;->r(Ljava/lang/String;)V

    .line 210
    .line 211
    .line 212
    return v1

    .line 213
    :pswitch_1
    if-lt v3, v10, :cond_f

    .line 214
    .line 215
    if-nez v13, :cond_e

    .line 216
    .line 217
    iget-object v4, v0, Lp41;->Y:Lfb2;

    .line 218
    .line 219
    invoke-virtual {v4}, Lfb2;->p()I

    .line 220
    .line 221
    .line 222
    move-result v4

    .line 223
    iget-object v5, v0, Lp41;->Y:Lfb2;

    .line 224
    .line 225
    invoke-virtual {v5}, Lfb2;->p()I

    .line 226
    .line 227
    .line 228
    move-result v5

    .line 229
    sub-int/2addr v3, v10

    .line 230
    invoke-static/range {p1 .. p1}, Lc70;->z(I)[I

    .line 231
    .line 232
    .line 233
    move-result-object v6

    .line 234
    array-length v7, v6

    .line 235
    move v8, v1

    .line 236
    :goto_1
    if-ge v8, v7, :cond_7

    .line 237
    .line 238
    aget v9, v6, v8

    .line 239
    .line 240
    invoke-static {v9}, Lo50;->b(I)B

    .line 241
    .line 242
    .line 243
    move-result v12

    .line 244
    if-eq v12, v5, :cond_8

    .line 245
    .line 246
    add-int/lit8 v8, v8, 0x1

    .line 247
    .line 248
    goto :goto_1

    .line 249
    :cond_7
    move v9, v1

    .line 250
    :cond_8
    if-eqz v9, :cond_d

    .line 251
    .line 252
    sget-object v5, Lfm;->Z:Lfm;

    .line 253
    .line 254
    if-lez v3, :cond_9

    .line 255
    .line 256
    iget-object v0, v0, Lp41;->Y:Lfb2;

    .line 257
    .line 258
    int-to-long v5, v3

    .line 259
    invoke-virtual {v0, v5, v6}, Lfb2;->j(J)Lfm;

    .line 260
    .line 261
    .line 262
    move-result-object v5

    .line 263
    :cond_9
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 264
    .line 265
    .line 266
    invoke-virtual {v5}, Lfm;->c()I

    .line 267
    .line 268
    .line 269
    iget-object v3, v2, Lh41;->X:Lm41;

    .line 270
    .line 271
    monitor-enter v3

    .line 272
    :try_start_3
    iget-object v0, v2, Lh41;->X:Lm41;

    .line 273
    .line 274
    iget-object v0, v0, Lm41;->X:Ljava/util/LinkedHashMap;

    .line 275
    .line 276
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->values()Ljava/util/Collection;

    .line 277
    .line 278
    .line 279
    move-result-object v0

    .line 280
    new-array v5, v1, [Lt41;

    .line 281
    .line 282
    invoke-interface {v0, v5}, Ljava/util/Collection;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 283
    .line 284
    .line 285
    move-result-object v0

    .line 286
    if-eqz v0, :cond_c

    .line 287
    .line 288
    check-cast v0, [Lt41;

    .line 289
    .line 290
    iget-object v5, v2, Lh41;->X:Lm41;

    .line 291
    .line 292
    iput-boolean v11, v5, Lm41;->b0:Z
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_3

    .line 293
    .line 294
    monitor-exit v3

    .line 295
    array-length v3, v0

    .line 296
    :goto_2
    if-ge v1, v3, :cond_17

    .line 297
    .line 298
    aget-object v5, v0, v1

    .line 299
    .line 300
    iget v6, v5, Lt41;->m:I

    .line 301
    .line 302
    if-le v6, v4, :cond_b

    .line 303
    .line 304
    invoke-virtual {v5}, Lt41;->h()Z

    .line 305
    .line 306
    .line 307
    move-result v6

    .line 308
    if-eqz v6, :cond_b

    .line 309
    .line 310
    monitor-enter v5

    .line 311
    :try_start_4
    iget v6, v5, Lt41;->k:I

    .line 312
    .line 313
    if-nez v6, :cond_a

    .line 314
    .line 315
    iput v10, v5, Lt41;->k:I

    .line 316
    .line 317
    invoke-virtual {v5}, Ljava/lang/Object;->notifyAll()V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 318
    .line 319
    .line 320
    :cond_a
    monitor-exit v5

    .line 321
    iget-object v6, v2, Lh41;->X:Lm41;

    .line 322
    .line 323
    iget v5, v5, Lt41;->m:I

    .line 324
    .line 325
    invoke-virtual {v6, v5}, Lm41;->h(I)Lt41;

    .line 326
    .line 327
    .line 328
    goto :goto_4

    .line 329
    :goto_3
    :try_start_5
    monitor-exit v5
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 330
    throw v0

    .line 331
    :catchall_2
    move-exception v0

    .line 332
    goto :goto_3

    .line 333
    :cond_b
    :goto_4
    add-int/lit8 v1, v1, 0x1

    .line 334
    .line 335
    goto :goto_2

    .line 336
    :cond_c
    :try_start_6
    new-instance v0, Ljava/lang/NullPointerException;

    .line 337
    .line 338
    const-string v1, "null cannot be cast to non-null type kotlin.Array<T>"

    .line 339
    .line 340
    invoke-direct {v0, v1}, Ljava/lang/NullPointerException;-><init>(Ljava/lang/String;)V

    .line 341
    .line 342
    .line 343
    throw v0
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_3

    .line 344
    :catchall_3
    move-exception v0

    .line 345
    monitor-exit v3

    .line 346
    throw v0

    .line 347
    :cond_d
    const-string v0, "TYPE_GOAWAY unexpected error code: "

    .line 348
    .line 349
    invoke-static {v5, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 350
    .line 351
    .line 352
    move-result-object v0

    .line 353
    invoke-static {v0}, Lkk;->r(Ljava/lang/String;)V

    .line 354
    .line 355
    .line 356
    return v1

    .line 357
    :cond_e
    const-string v0, "TYPE_GOAWAY streamId != 0"

    .line 358
    .line 359
    invoke-static {v0}, Lkk;->r(Ljava/lang/String;)V

    .line 360
    .line 361
    .line 362
    return v1

    .line 363
    :cond_f
    const-string v0, "TYPE_GOAWAY length < 8: "

    .line 364
    .line 365
    invoke-static {v3, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 366
    .line 367
    .line 368
    move-result-object v0

    .line 369
    invoke-static {v0}, Lkk;->r(Ljava/lang/String;)V

    .line 370
    .line 371
    .line 372
    return v1

    .line 373
    :pswitch_2
    if-ne v3, v10, :cond_16

    .line 374
    .line 375
    if-nez v13, :cond_15

    .line 376
    .line 377
    iget-object v3, v0, Lp41;->Y:Lfb2;

    .line 378
    .line 379
    invoke-virtual {v3}, Lfb2;->p()I

    .line 380
    .line 381
    .line 382
    move-result v3

    .line 383
    iget-object v0, v0, Lp41;->Y:Lfb2;

    .line 384
    .line 385
    invoke-virtual {v0}, Lfb2;->p()I

    .line 386
    .line 387
    .line 388
    move-result v4

    .line 389
    and-int/lit8 v0, v16, 0x1

    .line 390
    .line 391
    if-eqz v0, :cond_10

    .line 392
    .line 393
    move v1, v11

    .line 394
    :cond_10
    iget-object v7, v2, Lh41;->X:Lm41;

    .line 395
    .line 396
    if-eqz v1, :cond_14

    .line 397
    .line 398
    monitor-enter v7

    .line 399
    const-wide/16 v0, 0x1

    .line 400
    .line 401
    if-eq v3, v11, :cond_12

    .line 402
    .line 403
    if-eq v3, v15, :cond_11

    .line 404
    .line 405
    if-ne v3, v14, :cond_13

    .line 406
    .line 407
    :try_start_7
    iget-object v0, v2, Lh41;->X:Lm41;

    .line 408
    .line 409
    invoke-virtual {v0}, Ljava/lang/Object;->notifyAll()V

    .line 410
    .line 411
    .line 412
    goto :goto_5

    .line 413
    :cond_11
    iget-object v2, v2, Lh41;->X:Lm41;

    .line 414
    .line 415
    iget-wide v3, v2, Lm41;->k0:J

    .line 416
    .line 417
    add-long/2addr v3, v0

    .line 418
    iput-wide v3, v2, Lm41;->k0:J

    .line 419
    .line 420
    goto :goto_5

    .line 421
    :cond_12
    iget-object v2, v2, Lh41;->X:Lm41;

    .line 422
    .line 423
    iget-wide v3, v2, Lm41;->i0:J

    .line 424
    .line 425
    add-long/2addr v3, v0

    .line 426
    iput-wide v3, v2, Lm41;->i0:J
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_4

    .line 427
    .line 428
    :cond_13
    :goto_5
    monitor-exit v7

    .line 429
    return v11

    .line 430
    :catchall_4
    move-exception v0

    .line 431
    monitor-exit v7

    .line 432
    throw v0

    .line 433
    :cond_14
    iget-object v7, v7, Lm41;->d0:Lbw2;

    .line 434
    .line 435
    new-instance v0, Ljava/lang/StringBuilder;

    .line 436
    .line 437
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 438
    .line 439
    .line 440
    iget-object v1, v2, Lh41;->X:Lm41;

    .line 441
    .line 442
    iget-object v1, v1, Lm41;->Y:Ljava/lang/String;

    .line 443
    .line 444
    const-string v8, " ping"

    .line 445
    .line 446
    invoke-static {v0, v1, v8}, Lc70;->n(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 447
    .line 448
    .line 449
    move-result-object v1

    .line 450
    new-instance v0, Lk41;

    .line 451
    .line 452
    move-wide v8, v5

    .line 453
    const/4 v5, 0x2

    .line 454
    invoke-direct/range {v0 .. v5}, Lk41;-><init>(Ljava/lang/String;Ljava/lang/Object;IIB)V

    .line 455
    .line 456
    .line 457
    invoke-virtual {v7, v0, v8, v9}, Lbw2;->c(Llv2;J)V

    .line 458
    .line 459
    .line 460
    return v11

    .line 461
    :cond_15
    const-string v0, "TYPE_PING streamId != 0"

    .line 462
    .line 463
    invoke-static {v0}, Lkk;->r(Ljava/lang/String;)V

    .line 464
    .line 465
    .line 466
    return v1

    .line 467
    :cond_16
    const-string v0, "TYPE_PING length != 8: "

    .line 468
    .line 469
    invoke-static {v3, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 470
    .line 471
    .line 472
    move-result-object v0

    .line 473
    invoke-static {v0}, Lkk;->r(Ljava/lang/String;)V

    .line 474
    .line 475
    .line 476
    return v1

    .line 477
    :pswitch_3
    invoke-virtual {v0, v2, v3, v7, v13}, Lp41;->o(Lh41;III)V

    .line 478
    .line 479
    .line 480
    return v11

    .line 481
    :pswitch_4
    iget-object v0, v0, Lp41;->Y:Lfb2;

    .line 482
    .line 483
    if-nez v13, :cond_23

    .line 484
    .line 485
    and-int/lit8 v7, v16, 0x1

    .line 486
    .line 487
    if-eqz v7, :cond_19

    .line 488
    .line 489
    if-nez v3, :cond_18

    .line 490
    .line 491
    :cond_17
    move v1, v11

    .line 492
    goto/16 :goto_b

    .line 493
    .line 494
    :cond_18
    const-string v0, "FRAME_SIZE_ERROR ack frame should be empty!"

    .line 495
    .line 496
    invoke-static {v0}, Lkk;->r(Ljava/lang/String;)V

    .line 497
    .line 498
    .line 499
    return v1

    .line 500
    :cond_19
    rem-int/lit8 v7, v3, 0x6

    .line 501
    .line 502
    if-nez v7, :cond_22

    .line 503
    .line 504
    new-instance v7, Lyk2;

    .line 505
    .line 506
    invoke-direct {v7}, Lyk2;-><init>()V

    .line 507
    .line 508
    .line 509
    invoke-static {v1, v3}, Lhw3;->i(II)Lof1;

    .line 510
    .line 511
    .line 512
    move-result-object v3

    .line 513
    const/4 v8, 0x6

    .line 514
    invoke-static {v3, v8}, Lhw3;->h(Lmf1;I)Lmf1;

    .line 515
    .line 516
    .line 517
    move-result-object v3

    .line 518
    iget v8, v3, Lmf1;->W:I

    .line 519
    .line 520
    iget v10, v3, Lmf1;->X:I

    .line 521
    .line 522
    iget v3, v3, Lmf1;->Y:I

    .line 523
    .line 524
    if-ltz v3, :cond_1a

    .line 525
    .line 526
    if-gt v8, v10, :cond_21

    .line 527
    .line 528
    goto :goto_6

    .line 529
    :cond_1a
    if-lt v8, v10, :cond_21

    .line 530
    .line 531
    :goto_6
    invoke-virtual {v0}, Lfb2;->v()S

    .line 532
    .line 533
    .line 534
    move-result v13

    .line 535
    sget-object v16, Lh43;->a:[B

    .line 536
    .line 537
    const v16, 0xffff

    .line 538
    .line 539
    .line 540
    and-int v13, v13, v16

    .line 541
    .line 542
    move/from16 v16, v1

    .line 543
    .line 544
    invoke-virtual {v0}, Lfb2;->p()I

    .line 545
    .line 546
    .line 547
    move-result v1

    .line 548
    if-eq v13, v15, :cond_1f

    .line 549
    .line 550
    if-eq v13, v14, :cond_1e

    .line 551
    .line 552
    if-eq v13, v9, :cond_1c

    .line 553
    .line 554
    if-ne v13, v12, :cond_20

    .line 555
    .line 556
    if-lt v1, v4, :cond_1b

    .line 557
    .line 558
    const v4, 0xffffff

    .line 559
    .line 560
    .line 561
    if-le v1, v4, :cond_20

    .line 562
    .line 563
    :cond_1b
    const-string v0, "PROTOCOL_ERROR SETTINGS_MAX_FRAME_SIZE: "

    .line 564
    .line 565
    invoke-static {v1, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 566
    .line 567
    .line 568
    move-result-object v0

    .line 569
    invoke-static {v0}, Lkk;->r(Ljava/lang/String;)V

    .line 570
    .line 571
    .line 572
    return v16

    .line 573
    :cond_1c
    if-ltz v1, :cond_1d

    .line 574
    .line 575
    const/4 v13, 0x7

    .line 576
    goto :goto_7

    .line 577
    :cond_1d
    const-string v0, "PROTOCOL_ERROR SETTINGS_INITIAL_WINDOW_SIZE > 2^31 - 1"

    .line 578
    .line 579
    invoke-static {v0}, Lkk;->r(Ljava/lang/String;)V

    .line 580
    .line 581
    .line 582
    return v16

    .line 583
    :cond_1e
    move v13, v9

    .line 584
    goto :goto_7

    .line 585
    :cond_1f
    if-eqz v1, :cond_20

    .line 586
    .line 587
    if-eq v1, v11, :cond_20

    .line 588
    .line 589
    const-string v0, "PROTOCOL_ERROR SETTINGS_ENABLE_PUSH != 0 or 1"

    .line 590
    .line 591
    invoke-static {v0}, Lkk;->r(Ljava/lang/String;)V

    .line 592
    .line 593
    .line 594
    return v16

    .line 595
    :cond_20
    :goto_7
    invoke-virtual {v7, v13, v1}, Lyk2;->b(II)V

    .line 596
    .line 597
    .line 598
    if-eq v8, v10, :cond_21

    .line 599
    .line 600
    add-int/2addr v8, v3

    .line 601
    move/from16 v1, v16

    .line 602
    .line 603
    const/16 v4, 0x4000

    .line 604
    .line 605
    goto :goto_6

    .line 606
    :cond_21
    iget-object v0, v2, Lh41;->X:Lm41;

    .line 607
    .line 608
    iget-object v1, v0, Lm41;->d0:Lbw2;

    .line 609
    .line 610
    new-instance v3, Ljava/lang/StringBuilder;

    .line 611
    .line 612
    invoke-direct {v3}, Ljava/lang/StringBuilder;-><init>()V

    .line 613
    .line 614
    .line 615
    iget-object v0, v0, Lm41;->Y:Ljava/lang/String;

    .line 616
    .line 617
    const-string v4, " applyAndAckSettings"

    .line 618
    .line 619
    invoke-static {v3, v0, v4}, Lc70;->n(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 620
    .line 621
    .line 622
    move-result-object v0

    .line 623
    new-instance v3, Lf41;

    .line 624
    .line 625
    invoke-direct {v3, v0, v2, v7, v11}, Lf41;-><init>(Ljava/lang/String;Lh41;Ljava/lang/Object;B)V

    .line 626
    .line 627
    .line 628
    invoke-virtual {v1, v3, v5, v6}, Lbw2;->c(Llv2;J)V

    .line 629
    .line 630
    .line 631
    return v11

    .line 632
    :cond_22
    move/from16 v16, v1

    .line 633
    .line 634
    const-string v0, "TYPE_SETTINGS length % 6 != 0: "

    .line 635
    .line 636
    invoke-static {v3, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 637
    .line 638
    .line 639
    move-result-object v0

    .line 640
    invoke-static {v0}, Lkk;->r(Ljava/lang/String;)V

    .line 641
    .line 642
    .line 643
    return v16

    .line 644
    :cond_23
    move/from16 v16, v1

    .line 645
    .line 646
    const-string v0, "TYPE_SETTINGS streamId != 0"

    .line 647
    .line 648
    invoke-static {v0}, Lkk;->r(Ljava/lang/String;)V

    .line 649
    .line 650
    .line 651
    return v16

    .line 652
    :pswitch_5
    move/from16 v16, v1

    .line 653
    .line 654
    if-ne v3, v9, :cond_2c

    .line 655
    .line 656
    if-eqz v13, :cond_2b

    .line 657
    .line 658
    iget-object v0, v0, Lp41;->Y:Lfb2;

    .line 659
    .line 660
    invoke-virtual {v0}, Lfb2;->p()I

    .line 661
    .line 662
    .line 663
    move-result v0

    .line 664
    invoke-static/range {p1 .. p1}, Lc70;->z(I)[I

    .line 665
    .line 666
    .line 667
    move-result-object v1

    .line 668
    array-length v3, v1

    .line 669
    move/from16 v4, v16

    .line 670
    .line 671
    :goto_8
    if-ge v4, v3, :cond_25

    .line 672
    .line 673
    aget v7, v1, v4

    .line 674
    .line 675
    invoke-static {v7}, Lo50;->b(I)B

    .line 676
    .line 677
    .line 678
    move-result v9

    .line 679
    if-ne v9, v0, :cond_24

    .line 680
    .line 681
    move v14, v7

    .line 682
    goto :goto_9

    .line 683
    :cond_24
    add-int/lit8 v4, v4, 0x1

    .line 684
    .line 685
    goto :goto_8

    .line 686
    :cond_25
    move/from16 v14, v16

    .line 687
    .line 688
    :goto_9
    if-eqz v14, :cond_2a

    .line 689
    .line 690
    iget-object v12, v2, Lh41;->X:Lm41;

    .line 691
    .line 692
    if-eqz v13, :cond_26

    .line 693
    .line 694
    and-int/2addr v8, v11

    .line 695
    if-nez v8, :cond_26

    .line 696
    .line 697
    iget-object v0, v12, Lm41;->e0:Lbw2;

    .line 698
    .line 699
    new-instance v1, Ljava/lang/StringBuilder;

    .line 700
    .line 701
    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    .line 702
    .line 703
    .line 704
    iget-object v2, v12, Lm41;->Y:Ljava/lang/String;

    .line 705
    .line 706
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 707
    .line 708
    .line 709
    const/16 v2, 0x5b

    .line 710
    .line 711
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 712
    .line 713
    .line 714
    invoke-virtual {v1, v13}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 715
    .line 716
    .line 717
    const-string v2, "] onReset"

    .line 718
    .line 719
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 720
    .line 721
    .line 722
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 723
    .line 724
    .line 725
    move-result-object v1

    .line 726
    new-instance v10, Lk41;

    .line 727
    .line 728
    const/4 v15, 0x0

    .line 729
    move/from16 v18, v11

    .line 730
    .line 731
    move-object v11, v1

    .line 732
    move/from16 v1, v18

    .line 733
    .line 734
    invoke-direct/range {v10 .. v15}, Lk41;-><init>(Ljava/lang/String;Ljava/lang/Object;IIB)V

    .line 735
    .line 736
    .line 737
    invoke-virtual {v0, v10, v5, v6}, Lbw2;->c(Llv2;J)V

    .line 738
    .line 739
    .line 740
    return v1

    .line 741
    :cond_26
    move v1, v11

    .line 742
    invoke-virtual {v12, v13}, Lm41;->h(I)Lt41;

    .line 743
    .line 744
    .line 745
    move-result-object v2

    .line 746
    if-eqz v2, :cond_29

    .line 747
    .line 748
    monitor-enter v2

    .line 749
    if-eqz v14, :cond_28

    .line 750
    .line 751
    :try_start_8
    iget v0, v2, Lt41;->k:I

    .line 752
    .line 753
    if-nez v0, :cond_27

    .line 754
    .line 755
    iput v14, v2, Lt41;->k:I

    .line 756
    .line 757
    invoke-virtual {v2}, Ljava/lang/Object;->notifyAll()V
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_5

    .line 758
    .line 759
    .line 760
    :cond_27
    monitor-exit v2

    .line 761
    return v1

    .line 762
    :cond_28
    const/4 v0, 0x0

    .line 763
    :try_start_9
    throw v0

    .line 764
    :goto_a
    monitor-exit v2
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_5

    .line 765
    throw v0

    .line 766
    :catchall_5
    move-exception v0

    .line 767
    goto :goto_a

    .line 768
    :cond_29
    :goto_b
    return v1

    .line 769
    :cond_2a
    const-string v1, "TYPE_RST_STREAM unexpected error code: "

    .line 770
    .line 771
    invoke-static {v0, v1}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 772
    .line 773
    .line 774
    move-result-object v0

    .line 775
    invoke-static {v0}, Lkk;->r(Ljava/lang/String;)V

    .line 776
    .line 777
    .line 778
    return v16

    .line 779
    :cond_2b
    const-string v0, "TYPE_RST_STREAM streamId == 0"

    .line 780
    .line 781
    invoke-static {v0}, Lkk;->r(Ljava/lang/String;)V

    .line 782
    .line 783
    .line 784
    return v16

    .line 785
    :cond_2c
    const-string v0, "TYPE_RST_STREAM length: "

    .line 786
    .line 787
    const-string v1, " != 4"

    .line 788
    .line 789
    invoke-static {v0, v3, v1}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 790
    .line 791
    .line 792
    move-result-object v0

    .line 793
    invoke-static {v0}, Lkk;->r(Ljava/lang/String;)V

    .line 794
    .line 795
    .line 796
    return v16

    .line 797
    :pswitch_6
    move/from16 v16, v1

    .line 798
    .line 799
    move v1, v11

    .line 800
    if-ne v3, v12, :cond_2e

    .line 801
    .line 802
    if-eqz v13, :cond_2d

    .line 803
    .line 804
    iget-object v0, v0, Lp41;->Y:Lfb2;

    .line 805
    .line 806
    invoke-virtual {v0}, Lfb2;->p()I

    .line 807
    .line 808
    .line 809
    invoke-virtual {v0}, Lfb2;->h()B

    .line 810
    .line 811
    .line 812
    return v1

    .line 813
    :cond_2d
    const-string v0, "TYPE_PRIORITY streamId == 0"

    .line 814
    .line 815
    invoke-static {v0}, Lkk;->r(Ljava/lang/String;)V

    .line 816
    .line 817
    .line 818
    return v16

    .line 819
    :cond_2e
    const-string v0, "TYPE_PRIORITY length: "

    .line 820
    .line 821
    const-string v1, " != 5"

    .line 822
    .line 823
    invoke-static {v0, v3, v1}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 824
    .line 825
    .line 826
    move-result-object v0

    .line 827
    invoke-static {v0}, Lkk;->r(Ljava/lang/String;)V

    .line 828
    .line 829
    .line 830
    return v16

    .line 831
    :pswitch_7
    move v1, v11

    .line 832
    invoke-virtual {v0, v2, v3, v7, v13}, Lp41;->j(Lh41;III)V

    .line 833
    .line 834
    .line 835
    return v1

    .line 836
    :pswitch_8
    move v1, v11

    .line 837
    invoke-virtual {v0, v2, v3, v7, v13}, Lp41;->e(Lh41;III)V

    .line 838
    .line 839
    .line 840
    return v1

    .line 841
    :cond_2f
    move/from16 v16, v1

    .line 842
    .line 843
    const-string v0, "FRAME_SIZE_ERROR: "

    .line 844
    .line 845
    invoke-static {v3, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 846
    .line 847
    .line 848
    move-result-object v0

    .line 849
    invoke-static {v0}, Lkk;->r(Ljava/lang/String;)V

    .line 850
    .line 851
    .line 852
    return v16

    .line 853
    :catch_0
    move/from16 v16, v1

    .line 854
    .line 855
    return v16

    .line 856
    nop

    .line 857
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final e(Lh41;III)V
    .locals 16

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    move/from16 v2, p3

    .line 6
    .line 7
    move/from16 v4, p4

    .line 8
    .line 9
    if-eqz v4, :cond_10

    .line 10
    .line 11
    and-int/lit8 v3, v2, 0x1

    .line 12
    .line 13
    if-eqz v3, :cond_0

    .line 14
    .line 15
    const/4 v7, 0x1

    .line 16
    goto :goto_0

    .line 17
    :cond_0
    const/4 v7, 0x0

    .line 18
    :goto_0
    and-int/lit8 v3, v2, 0x20

    .line 19
    .line 20
    if-nez v3, :cond_f

    .line 21
    .line 22
    and-int/lit8 v3, v2, 0x8

    .line 23
    .line 24
    if-eqz v3, :cond_1

    .line 25
    .line 26
    iget-object v3, v0, Lp41;->Y:Lfb2;

    .line 27
    .line 28
    invoke-virtual {v3}, Lfb2;->h()B

    .line 29
    .line 30
    .line 31
    move-result v3

    .line 32
    sget-object v8, Lh43;->a:[B

    .line 33
    .line 34
    and-int/lit16 v3, v3, 0xff

    .line 35
    .line 36
    move v8, v3

    .line 37
    :goto_1
    move/from16 v3, p2

    .line 38
    .line 39
    goto :goto_2

    .line 40
    :cond_1
    const/4 v8, 0x0

    .line 41
    goto :goto_1

    .line 42
    :goto_2
    invoke-static {v3, v2, v8}, Lcy;->a(III)I

    .line 43
    .line 44
    .line 45
    move-result v2

    .line 46
    iget-object v3, v0, Lp41;->Y:Lfb2;

    .line 47
    .line 48
    iget-object v9, v1, Lh41;->X:Lm41;

    .line 49
    .line 50
    if-eqz v4, :cond_2

    .line 51
    .line 52
    and-int/lit8 v10, v4, 0x1

    .line 53
    .line 54
    if-nez v10, :cond_2

    .line 55
    .line 56
    const/4 v10, 0x1

    .line 57
    goto :goto_3

    .line 58
    :cond_2
    const/4 v10, 0x0

    .line 59
    :goto_3
    const-wide/16 v11, 0x0

    .line 60
    .line 61
    if-eqz v10, :cond_3

    .line 62
    .line 63
    new-instance v5, Luk;

    .line 64
    .line 65
    invoke-direct {v5}, Ljava/lang/Object;-><init>()V

    .line 66
    .line 67
    .line 68
    int-to-long v13, v2

    .line 69
    invoke-virtual {v3, v13, v14}, Lfb2;->x(J)V

    .line 70
    .line 71
    .line 72
    invoke-virtual {v3, v5, v13, v14}, Lfb2;->read(Luk;J)J

    .line 73
    .line 74
    .line 75
    iget-object v10, v9, Lm41;->e0:Lbw2;

    .line 76
    .line 77
    new-instance v1, Ljava/lang/StringBuilder;

    .line 78
    .line 79
    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    .line 80
    .line 81
    .line 82
    iget-object v3, v9, Lm41;->Y:Ljava/lang/String;

    .line 83
    .line 84
    invoke-virtual {v1, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 85
    .line 86
    .line 87
    const/16 v3, 0x5b

    .line 88
    .line 89
    invoke-virtual {v1, v3}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 90
    .line 91
    .line 92
    invoke-virtual {v1, v4}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 93
    .line 94
    .line 95
    const-string v3, "] onData"

    .line 96
    .line 97
    invoke-virtual {v1, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 98
    .line 99
    .line 100
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 101
    .line 102
    .line 103
    move-result-object v1

    .line 104
    move v6, v2

    .line 105
    move-object v2, v1

    .line 106
    new-instance v1, Li41;

    .line 107
    .line 108
    move-object v3, v9

    .line 109
    invoke-direct/range {v1 .. v7}, Li41;-><init>(Ljava/lang/String;Lm41;ILuk;IZ)V

    .line 110
    .line 111
    .line 112
    invoke-virtual {v10, v1, v11, v12}, Lbw2;->c(Llv2;J)V

    .line 113
    .line 114
    .line 115
    goto/16 :goto_9

    .line 116
    .line 117
    :cond_3
    invoke-virtual {v9, v4}, Lm41;->e(I)Lt41;

    .line 118
    .line 119
    .line 120
    move-result-object v9

    .line 121
    if-nez v9, :cond_4

    .line 122
    .line 123
    iget-object v5, v1, Lh41;->X:Lm41;

    .line 124
    .line 125
    const/4 v6, 0x2

    .line 126
    invoke-virtual {v5, v4, v6}, Lm41;->s(II)V

    .line 127
    .line 128
    .line 129
    iget-object v1, v1, Lh41;->X:Lm41;

    .line 130
    .line 131
    int-to-long v4, v2

    .line 132
    invoke-virtual {v1, v4, v5}, Lm41;->o(J)V

    .line 133
    .line 134
    .line 135
    invoke-virtual {v3, v4, v5}, Lfb2;->z(J)V

    .line 136
    .line 137
    .line 138
    goto/16 :goto_9

    .line 139
    .line 140
    :cond_4
    sget-object v1, Lh43;->a:[B

    .line 141
    .line 142
    iget-object v1, v9, Lt41;->g:Lr41;

    .line 143
    .line 144
    int-to-long v13, v2

    .line 145
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 146
    .line 147
    .line 148
    :goto_4
    cmp-long v2, v13, v11

    .line 149
    .line 150
    if-lez v2, :cond_d

    .line 151
    .line 152
    iget-object v2, v1, Lr41;->b0:Lt41;

    .line 153
    .line 154
    monitor-enter v2

    .line 155
    :try_start_0
    iget-boolean v4, v1, Lr41;->a0:Z

    .line 156
    .line 157
    iget-object v10, v1, Lr41;->X:Luk;

    .line 158
    .line 159
    move-wide/from16 p2, v11

    .line 160
    .line 161
    iget-wide v11, v10, Luk;->X:J

    .line 162
    .line 163
    add-long/2addr v11, v13

    .line 164
    iget-wide v5, v1, Lr41;->Z:J
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 165
    .line 166
    cmp-long v5, v11, v5

    .line 167
    .line 168
    if-lez v5, :cond_5

    .line 169
    .line 170
    const/4 v5, 0x1

    .line 171
    goto :goto_5

    .line 172
    :cond_5
    const/4 v5, 0x0

    .line 173
    :goto_5
    monitor-exit v2

    .line 174
    if-eqz v5, :cond_6

    .line 175
    .line 176
    invoke-virtual {v3, v13, v14}, Lfb2;->z(J)V

    .line 177
    .line 178
    .line 179
    iget-object v1, v1, Lr41;->b0:Lt41;

    .line 180
    .line 181
    const/4 v2, 0x4

    .line 182
    invoke-virtual {v1, v2}, Lt41;->e(I)V

    .line 183
    .line 184
    .line 185
    goto :goto_8

    .line 186
    :cond_6
    if-eqz v4, :cond_7

    .line 187
    .line 188
    invoke-virtual {v3, v13, v14}, Lfb2;->z(J)V

    .line 189
    .line 190
    .line 191
    goto :goto_8

    .line 192
    :cond_7
    iget-object v2, v1, Lr41;->W:Luk;

    .line 193
    .line 194
    invoke-virtual {v3, v2, v13, v14}, Lfb2;->read(Luk;J)J

    .line 195
    .line 196
    .line 197
    move-result-wide v4

    .line 198
    const-wide/16 v11, -0x1

    .line 199
    .line 200
    cmp-long v2, v4, v11

    .line 201
    .line 202
    if-eqz v2, :cond_c

    .line 203
    .line 204
    sub-long/2addr v13, v4

    .line 205
    iget-object v2, v1, Lr41;->b0:Lt41;

    .line 206
    .line 207
    monitor-enter v2

    .line 208
    :try_start_1
    iget-boolean v4, v1, Lr41;->Y:Z

    .line 209
    .line 210
    if-eqz v4, :cond_8

    .line 211
    .line 212
    iget-object v4, v1, Lr41;->W:Luk;

    .line 213
    .line 214
    iget-wide v5, v4, Luk;->X:J

    .line 215
    .line 216
    invoke-virtual {v4}, Luk;->d()V

    .line 217
    .line 218
    .line 219
    goto :goto_7

    .line 220
    :cond_8
    iget-object v4, v1, Lr41;->X:Luk;

    .line 221
    .line 222
    iget-wide v5, v4, Luk;->X:J

    .line 223
    .line 224
    cmp-long v5, v5, p2

    .line 225
    .line 226
    if-nez v5, :cond_9

    .line 227
    .line 228
    const/4 v5, 0x1

    .line 229
    goto :goto_6

    .line 230
    :cond_9
    const/4 v5, 0x0

    .line 231
    :goto_6
    iget-object v6, v1, Lr41;->W:Luk;

    .line 232
    .line 233
    invoke-virtual {v4, v6}, Luk;->r(Lsn2;)J

    .line 234
    .line 235
    .line 236
    if-eqz v5, :cond_a

    .line 237
    .line 238
    iget-object v4, v1, Lr41;->b0:Lt41;

    .line 239
    .line 240
    invoke-virtual {v4}, Ljava/lang/Object;->notifyAll()V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 241
    .line 242
    .line 243
    :cond_a
    move-wide/from16 v5, p2

    .line 244
    .line 245
    :goto_7
    monitor-exit v2

    .line 246
    cmp-long v2, v5, p2

    .line 247
    .line 248
    if-lez v2, :cond_b

    .line 249
    .line 250
    invoke-virtual {v1, v5, v6}, Lr41;->d(J)V

    .line 251
    .line 252
    .line 253
    :cond_b
    move-wide/from16 v11, p2

    .line 254
    .line 255
    goto :goto_4

    .line 256
    :catchall_0
    move-exception v0

    .line 257
    monitor-exit v2

    .line 258
    throw v0

    .line 259
    :cond_c
    new-instance v0, Ljava/io/EOFException;

    .line 260
    .line 261
    invoke-direct {v0}, Ljava/io/EOFException;-><init>()V

    .line 262
    .line 263
    .line 264
    throw v0

    .line 265
    :catchall_1
    move-exception v0

    .line 266
    monitor-exit v2

    .line 267
    throw v0

    .line 268
    :cond_d
    :goto_8
    if-eqz v7, :cond_e

    .line 269
    .line 270
    sget-object v1, Lh43;->b:Lh31;

    .line 271
    .line 272
    const/4 v15, 0x1

    .line 273
    invoke-virtual {v9, v1, v15}, Lt41;->j(Lh31;Z)V

    .line 274
    .line 275
    .line 276
    :cond_e
    :goto_9
    iget-object v0, v0, Lp41;->Y:Lfb2;

    .line 277
    .line 278
    int-to-long v1, v8

    .line 279
    invoke-virtual {v0, v1, v2}, Lfb2;->z(J)V

    .line 280
    .line 281
    .line 282
    return-void

    .line 283
    :cond_f
    const-string v0, "PROTOCOL_ERROR: FLAG_COMPRESSED without SETTINGS_COMPRESS_DATA"

    .line 284
    .line 285
    invoke-static {v0}, Lkk;->r(Ljava/lang/String;)V

    .line 286
    .line 287
    .line 288
    return-void

    .line 289
    :cond_10
    const-string v0, "PROTOCOL_ERROR: TYPE_DATA streamId == 0"

    .line 290
    .line 291
    invoke-static {v0}, Lkk;->r(Ljava/lang/String;)V

    .line 292
    .line 293
    .line 294
    return-void
.end method

.method public final h(IIII)Ljava/util/List;
    .locals 3

    .line 1
    iget-object v0, p0, Lp41;->W:Lo41;

    .line 2
    .line 3
    iput p1, v0, Lo41;->Z:I

    .line 4
    .line 5
    iput p1, v0, Lo41;->W:I

    .line 6
    .line 7
    iput p2, v0, Lo41;->a0:I

    .line 8
    .line 9
    iput p3, v0, Lo41;->X:I

    .line 10
    .line 11
    iput p4, v0, Lo41;->Y:I

    .line 12
    .line 13
    iget-object p0, p0, Lp41;->X:Lr31;

    .line 14
    .line 15
    iget-object p1, p0, Lr31;->b:Lfb2;

    .line 16
    .line 17
    iget-object p2, p0, Lr31;->a:Ljava/util/ArrayList;

    .line 18
    .line 19
    :cond_0
    :goto_0
    invoke-virtual {p1}, Lfb2;->d()Z

    .line 20
    .line 21
    .line 22
    move-result p3

    .line 23
    if-nez p3, :cond_b

    .line 24
    .line 25
    invoke-virtual {p1}, Lfb2;->h()B

    .line 26
    .line 27
    .line 28
    move-result p3

    .line 29
    sget-object p4, Lh43;->a:[B

    .line 30
    .line 31
    and-int/lit16 p4, p3, 0xff

    .line 32
    .line 33
    const/4 v0, 0x0

    .line 34
    const/16 v1, 0x80

    .line 35
    .line 36
    if-eq p4, v1, :cond_a

    .line 37
    .line 38
    and-int/lit16 v2, p3, 0x80

    .line 39
    .line 40
    if-ne v2, v1, :cond_3

    .line 41
    .line 42
    const/16 p3, 0x7f

    .line 43
    .line 44
    invoke-virtual {p0, p4, p3}, Lr31;->e(II)I

    .line 45
    .line 46
    .line 47
    move-result p3

    .line 48
    add-int/lit8 p4, p3, -0x1

    .line 49
    .line 50
    if-ltz p4, :cond_1

    .line 51
    .line 52
    sget-object v1, Lt31;->a:[Lf31;

    .line 53
    .line 54
    array-length v2, v1

    .line 55
    add-int/lit8 v2, v2, -0x1

    .line 56
    .line 57
    if-gt p4, v2, :cond_1

    .line 58
    .line 59
    aget-object p3, v1, p4

    .line 60
    .line 61
    invoke-virtual {p2, p3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 62
    .line 63
    .line 64
    goto :goto_0

    .line 65
    :cond_1
    sget-object v1, Lt31;->a:[Lf31;

    .line 66
    .line 67
    array-length v1, v1

    .line 68
    sub-int/2addr p4, v1

    .line 69
    iget v1, p0, Lr31;->d:I

    .line 70
    .line 71
    add-int/lit8 v1, v1, 0x1

    .line 72
    .line 73
    add-int/2addr v1, p4

    .line 74
    if-ltz v1, :cond_2

    .line 75
    .line 76
    iget-object p4, p0, Lr31;->c:[Lf31;

    .line 77
    .line 78
    array-length v2, p4

    .line 79
    if-ge v1, v2, :cond_2

    .line 80
    .line 81
    aget-object p3, p4, v1

    .line 82
    .line 83
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 84
    .line 85
    .line 86
    invoke-virtual {p2, p3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 87
    .line 88
    .line 89
    goto :goto_0

    .line 90
    :cond_2
    const-string p0, "Header index too large "

    .line 91
    .line 92
    invoke-static {p3, p0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 93
    .line 94
    .line 95
    move-result-object p0

    .line 96
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 97
    .line 98
    .line 99
    return-object v0

    .line 100
    :cond_3
    const/16 v0, 0x40

    .line 101
    .line 102
    if-ne p4, v0, :cond_4

    .line 103
    .line 104
    sget-object p3, Lt31;->a:[Lf31;

    .line 105
    .line 106
    invoke-virtual {p0}, Lr31;->d()Lfm;

    .line 107
    .line 108
    .line 109
    move-result-object p3

    .line 110
    invoke-static {p3}, Lt31;->a(Lfm;)V

    .line 111
    .line 112
    .line 113
    invoke-virtual {p0}, Lr31;->d()Lfm;

    .line 114
    .line 115
    .line 116
    move-result-object p4

    .line 117
    new-instance v0, Lf31;

    .line 118
    .line 119
    invoke-direct {v0, p3, p4}, Lf31;-><init>(Lfm;Lfm;)V

    .line 120
    .line 121
    .line 122
    invoke-virtual {p0, v0}, Lr31;->c(Lf31;)V

    .line 123
    .line 124
    .line 125
    goto :goto_0

    .line 126
    :cond_4
    and-int/lit8 v1, p3, 0x40

    .line 127
    .line 128
    if-ne v1, v0, :cond_5

    .line 129
    .line 130
    const/16 p3, 0x3f

    .line 131
    .line 132
    invoke-virtual {p0, p4, p3}, Lr31;->e(II)I

    .line 133
    .line 134
    .line 135
    move-result p3

    .line 136
    add-int/lit8 p3, p3, -0x1

    .line 137
    .line 138
    invoke-virtual {p0, p3}, Lr31;->b(I)Lfm;

    .line 139
    .line 140
    .line 141
    move-result-object p3

    .line 142
    invoke-virtual {p0}, Lr31;->d()Lfm;

    .line 143
    .line 144
    .line 145
    move-result-object p4

    .line 146
    new-instance v0, Lf31;

    .line 147
    .line 148
    invoke-direct {v0, p3, p4}, Lf31;-><init>(Lfm;Lfm;)V

    .line 149
    .line 150
    .line 151
    invoke-virtual {p0, v0}, Lr31;->c(Lf31;)V

    .line 152
    .line 153
    .line 154
    goto/16 :goto_0

    .line 155
    .line 156
    :cond_5
    and-int/lit8 p3, p3, 0x20

    .line 157
    .line 158
    const/16 v0, 0x20

    .line 159
    .line 160
    if-ne p3, v0, :cond_8

    .line 161
    .line 162
    const/16 p3, 0x1f

    .line 163
    .line 164
    invoke-virtual {p0, p4, p3}, Lr31;->e(II)I

    .line 165
    .line 166
    .line 167
    move-result p3

    .line 168
    iput p3, p0, Lr31;->g:I

    .line 169
    .line 170
    if-ltz p3, :cond_7

    .line 171
    .line 172
    const/16 p4, 0x1000

    .line 173
    .line 174
    if-gt p3, p4, :cond_7

    .line 175
    .line 176
    iget p4, p0, Lr31;->f:I

    .line 177
    .line 178
    if-ge p3, p4, :cond_0

    .line 179
    .line 180
    if-nez p3, :cond_6

    .line 181
    .line 182
    iget-object p3, p0, Lr31;->c:[Lf31;

    .line 183
    .line 184
    array-length p4, p3

    .line 185
    const/4 v0, 0x0

    .line 186
    invoke-static {p3, v0, p4}, Lbb;->p([Ljava/lang/Object;II)V

    .line 187
    .line 188
    .line 189
    iget-object p3, p0, Lr31;->c:[Lf31;

    .line 190
    .line 191
    array-length p3, p3

    .line 192
    add-int/lit8 p3, p3, -0x1

    .line 193
    .line 194
    iput p3, p0, Lr31;->d:I

    .line 195
    .line 196
    iput v0, p0, Lr31;->e:I

    .line 197
    .line 198
    iput v0, p0, Lr31;->f:I

    .line 199
    .line 200
    goto/16 :goto_0

    .line 201
    .line 202
    :cond_6
    sub-int/2addr p4, p3

    .line 203
    invoke-virtual {p0, p4}, Lr31;->a(I)I

    .line 204
    .line 205
    .line 206
    goto/16 :goto_0

    .line 207
    .line 208
    :cond_7
    new-instance p1, Ljava/io/IOException;

    .line 209
    .line 210
    iget p0, p0, Lr31;->g:I

    .line 211
    .line 212
    new-instance p2, Ljava/lang/StringBuilder;

    .line 213
    .line 214
    const-string p3, "Invalid dynamic table size update "

    .line 215
    .line 216
    invoke-direct {p2, p3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 217
    .line 218
    .line 219
    invoke-virtual {p2, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 220
    .line 221
    .line 222
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 223
    .line 224
    .line 225
    move-result-object p0

    .line 226
    invoke-direct {p1, p0}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 227
    .line 228
    .line 229
    throw p1

    .line 230
    :cond_8
    const/16 p3, 0x10

    .line 231
    .line 232
    if-eq p4, p3, :cond_9

    .line 233
    .line 234
    if-eqz p4, :cond_9

    .line 235
    .line 236
    const/16 p3, 0xf

    .line 237
    .line 238
    invoke-virtual {p0, p4, p3}, Lr31;->e(II)I

    .line 239
    .line 240
    .line 241
    move-result p3

    .line 242
    add-int/lit8 p3, p3, -0x1

    .line 243
    .line 244
    invoke-virtual {p0, p3}, Lr31;->b(I)Lfm;

    .line 245
    .line 246
    .line 247
    move-result-object p3

    .line 248
    invoke-virtual {p0}, Lr31;->d()Lfm;

    .line 249
    .line 250
    .line 251
    move-result-object p4

    .line 252
    new-instance v0, Lf31;

    .line 253
    .line 254
    invoke-direct {v0, p3, p4}, Lf31;-><init>(Lfm;Lfm;)V

    .line 255
    .line 256
    .line 257
    invoke-virtual {p2, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 258
    .line 259
    .line 260
    goto/16 :goto_0

    .line 261
    .line 262
    :cond_9
    sget-object p3, Lt31;->a:[Lf31;

    .line 263
    .line 264
    invoke-virtual {p0}, Lr31;->d()Lfm;

    .line 265
    .line 266
    .line 267
    move-result-object p3

    .line 268
    invoke-static {p3}, Lt31;->a(Lfm;)V

    .line 269
    .line 270
    .line 271
    invoke-virtual {p0}, Lr31;->d()Lfm;

    .line 272
    .line 273
    .line 274
    move-result-object p4

    .line 275
    new-instance v0, Lf31;

    .line 276
    .line 277
    invoke-direct {v0, p3, p4}, Lf31;-><init>(Lfm;Lfm;)V

    .line 278
    .line 279
    .line 280
    invoke-virtual {p2, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 281
    .line 282
    .line 283
    goto/16 :goto_0

    .line 284
    .line 285
    :cond_a
    const-string p0, "index == 0"

    .line 286
    .line 287
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 288
    .line 289
    .line 290
    return-object v0

    .line 291
    :cond_b
    invoke-static {p2}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 292
    .line 293
    .line 294
    move-result-object p0

    .line 295
    invoke-virtual {p2}, Ljava/util/ArrayList;->clear()V

    .line 296
    .line 297
    .line 298
    return-object p0
.end method

.method public final j(Lh41;III)V
    .locals 9

    .line 1
    if-eqz p4, :cond_9

    .line 2
    .line 3
    and-int/lit8 v0, p3, 0x1

    .line 4
    .line 5
    const/4 v1, 0x0

    .line 6
    const/4 v2, 0x1

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    move v7, v2

    .line 10
    goto :goto_0

    .line 11
    :cond_0
    move v7, v1

    .line 12
    :goto_0
    and-int/lit8 v0, p3, 0x8

    .line 13
    .line 14
    if-eqz v0, :cond_1

    .line 15
    .line 16
    iget-object v0, p0, Lp41;->Y:Lfb2;

    .line 17
    .line 18
    invoke-virtual {v0}, Lfb2;->h()B

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    sget-object v3, Lh43;->a:[B

    .line 23
    .line 24
    and-int/lit16 v0, v0, 0xff

    .line 25
    .line 26
    goto :goto_1

    .line 27
    :cond_1
    move v0, v1

    .line 28
    :goto_1
    and-int/lit8 v3, p3, 0x20

    .line 29
    .line 30
    if-eqz v3, :cond_2

    .line 31
    .line 32
    iget-object v3, p0, Lp41;->Y:Lfb2;

    .line 33
    .line 34
    invoke-virtual {v3}, Lfb2;->p()I

    .line 35
    .line 36
    .line 37
    invoke-virtual {v3}, Lfb2;->h()B

    .line 38
    .line 39
    .line 40
    sget-object v3, Lh43;->a:[B

    .line 41
    .line 42
    add-int/lit8 p2, p2, -0x5

    .line 43
    .line 44
    :cond_2
    invoke-static {p2, p3, v0}, Lcy;->a(III)I

    .line 45
    .line 46
    .line 47
    move-result p2

    .line 48
    invoke-virtual {p0, p2, v0, p3, p4}, Lp41;->h(IIII)Ljava/util/List;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    iget-object v5, p1, Lh41;->X:Lm41;

    .line 53
    .line 54
    if-eqz p4, :cond_3

    .line 55
    .line 56
    and-int/lit8 p2, p4, 0x1

    .line 57
    .line 58
    if-nez p2, :cond_3

    .line 59
    .line 60
    move v1, v2

    .line 61
    :cond_3
    const-wide/16 p2, 0x0

    .line 62
    .line 63
    const/16 v0, 0x5b

    .line 64
    .line 65
    if-eqz v1, :cond_4

    .line 66
    .line 67
    iget-object p1, v5, Lm41;->e0:Lbw2;

    .line 68
    .line 69
    new-instance v1, Ljava/lang/StringBuilder;

    .line 70
    .line 71
    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    .line 72
    .line 73
    .line 74
    iget-object v2, v5, Lm41;->Y:Ljava/lang/String;

    .line 75
    .line 76
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 77
    .line 78
    .line 79
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 80
    .line 81
    .line 82
    invoke-virtual {v1, p4}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 83
    .line 84
    .line 85
    const-string v0, "] onHeaders"

    .line 86
    .line 87
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 88
    .line 89
    .line 90
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 91
    .line 92
    .line 93
    move-result-object v4

    .line 94
    new-instance v3, Lj41;

    .line 95
    .line 96
    move v6, p4

    .line 97
    move v8, v7

    .line 98
    move-object v7, p0

    .line 99
    invoke-direct/range {v3 .. v8}, Lj41;-><init>(Ljava/lang/String;Lm41;ILjava/util/List;Z)V

    .line 100
    .line 101
    .line 102
    invoke-virtual {p1, v3, p2, p3}, Lbw2;->c(Llv2;J)V

    .line 103
    .line 104
    .line 105
    return-void

    .line 106
    :cond_4
    move v4, p4

    .line 107
    move-object p4, v5

    .line 108
    monitor-enter p4

    .line 109
    :try_start_0
    iget-object v1, p1, Lh41;->X:Lm41;

    .line 110
    .line 111
    invoke-virtual {v1, v4}, Lm41;->e(I)Lt41;

    .line 112
    .line 113
    .line 114
    move-result-object v1

    .line 115
    if-nez v1, :cond_8

    .line 116
    .line 117
    iget-object v1, p1, Lh41;->X:Lm41;

    .line 118
    .line 119
    iget-boolean v2, v1, Lm41;->b0:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 120
    .line 121
    if-eqz v2, :cond_5

    .line 122
    .line 123
    monitor-exit p4

    .line 124
    return-void

    .line 125
    :cond_5
    :try_start_1
    iget v2, v1, Lm41;->Z:I
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 126
    .line 127
    if-gt v4, v2, :cond_6

    .line 128
    .line 129
    monitor-exit p4

    .line 130
    return-void

    .line 131
    :cond_6
    :try_start_2
    rem-int/lit8 v2, v4, 0x2

    .line 132
    .line 133
    iget v1, v1, Lm41;->a0:I

    .line 134
    .line 135
    rem-int/lit8 v1, v1, 0x2
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 136
    .line 137
    if-ne v2, v1, :cond_7

    .line 138
    .line 139
    monitor-exit p4

    .line 140
    return-void

    .line 141
    :cond_7
    :try_start_3
    invoke-static {p0}, Lh43;->u(Ljava/util/List;)Lh31;

    .line 142
    .line 143
    .line 144
    move-result-object v8

    .line 145
    new-instance v3, Lt41;

    .line 146
    .line 147
    iget-object v5, p1, Lh41;->X:Lm41;

    .line 148
    .line 149
    const/4 v6, 0x0

    .line 150
    invoke-direct/range {v3 .. v8}, Lt41;-><init>(ILm41;ZZLh31;)V

    .line 151
    .line 152
    .line 153
    iget-object v1, p1, Lh41;->X:Lm41;

    .line 154
    .line 155
    iput v4, v1, Lm41;->Z:I

    .line 156
    .line 157
    iget-object v1, v1, Lm41;->X:Ljava/util/LinkedHashMap;

    .line 158
    .line 159
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 160
    .line 161
    .line 162
    move-result-object v2

    .line 163
    invoke-interface {v1, v2, v3}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 164
    .line 165
    .line 166
    iget-object v1, p1, Lh41;->X:Lm41;

    .line 167
    .line 168
    iget-object v1, v1, Lm41;->c0:Lcw2;

    .line 169
    .line 170
    invoke-virtual {v1}, Lcw2;->d()Lbw2;

    .line 171
    .line 172
    .line 173
    move-result-object v1

    .line 174
    new-instance v2, Ljava/lang/StringBuilder;

    .line 175
    .line 176
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 177
    .line 178
    .line 179
    iget-object v5, p1, Lh41;->X:Lm41;

    .line 180
    .line 181
    iget-object v5, v5, Lm41;->Y:Ljava/lang/String;

    .line 182
    .line 183
    invoke-virtual {v2, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 184
    .line 185
    .line 186
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 187
    .line 188
    .line 189
    invoke-virtual {v2, v4}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 190
    .line 191
    .line 192
    const-string v0, "] onStream"

    .line 193
    .line 194
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 195
    .line 196
    .line 197
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 198
    .line 199
    .line 200
    move-result-object v0

    .line 201
    new-instance v2, Lg41;

    .line 202
    .line 203
    invoke-direct {v2, v0, v3, p1, p0}, Lg41;-><init>(Ljava/lang/String;Lt41;Lh41;Ljava/util/List;)V

    .line 204
    .line 205
    .line 206
    invoke-virtual {v1, v2, p2, p3}, Lbw2;->c(Llv2;J)V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 207
    .line 208
    .line 209
    monitor-exit p4

    .line 210
    return-void

    .line 211
    :cond_8
    monitor-exit p4

    .line 212
    invoke-static {p0}, Lh43;->u(Ljava/util/List;)Lh31;

    .line 213
    .line 214
    .line 215
    move-result-object p0

    .line 216
    invoke-virtual {v1, p0, v7}, Lt41;->j(Lh31;Z)V

    .line 217
    .line 218
    .line 219
    return-void

    .line 220
    :catchall_0
    move-exception v0

    .line 221
    move-object p0, v0

    .line 222
    monitor-exit p4

    .line 223
    throw p0

    .line 224
    :cond_9
    const-string p0, "PROTOCOL_ERROR: TYPE_HEADERS streamId == 0"

    .line 225
    .line 226
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 227
    .line 228
    .line 229
    return-void
.end method

.method public final o(Lh41;III)V
    .locals 3

    .line 1
    if-eqz p4, :cond_2

    .line 2
    .line 3
    and-int/lit8 v0, p3, 0x8

    .line 4
    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    iget-object v0, p0, Lp41;->Y:Lfb2;

    .line 8
    .line 9
    invoke-virtual {v0}, Lfb2;->h()B

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    sget-object v1, Lh43;->a:[B

    .line 14
    .line 15
    and-int/lit16 v0, v0, 0xff

    .line 16
    .line 17
    goto :goto_0

    .line 18
    :cond_0
    const/4 v0, 0x0

    .line 19
    :goto_0
    iget-object v1, p0, Lp41;->Y:Lfb2;

    .line 20
    .line 21
    invoke-virtual {v1}, Lfb2;->p()I

    .line 22
    .line 23
    .line 24
    move-result v1

    .line 25
    const v2, 0x7fffffff

    .line 26
    .line 27
    .line 28
    and-int/2addr v1, v2

    .line 29
    add-int/lit8 p2, p2, -0x4

    .line 30
    .line 31
    invoke-static {p2, p3, v0}, Lcy;->a(III)I

    .line 32
    .line 33
    .line 34
    move-result p2

    .line 35
    invoke-virtual {p0, p2, v0, p3, p4}, Lp41;->h(IIII)Ljava/util/List;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    iget-object p1, p1, Lh41;->X:Lm41;

    .line 40
    .line 41
    monitor-enter p1

    .line 42
    :try_start_0
    iget-object p2, p1, Lm41;->v0:Ljava/util/LinkedHashSet;

    .line 43
    .line 44
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 45
    .line 46
    .line 47
    move-result-object p3

    .line 48
    invoke-interface {p2, p3}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 49
    .line 50
    .line 51
    move-result p2

    .line 52
    if-eqz p2, :cond_1

    .line 53
    .line 54
    const/4 p0, 0x2

    .line 55
    invoke-virtual {p1, v1, p0}, Lm41;->s(II)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 56
    .line 57
    .line 58
    monitor-exit p1

    .line 59
    return-void

    .line 60
    :cond_1
    :try_start_1
    iget-object p2, p1, Lm41;->v0:Ljava/util/LinkedHashSet;

    .line 61
    .line 62
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 63
    .line 64
    .line 65
    move-result-object p3

    .line 66
    invoke-interface {p2, p3}, Ljava/util/Set;->add(Ljava/lang/Object;)Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 67
    .line 68
    .line 69
    monitor-exit p1

    .line 70
    iget-object p2, p1, Lm41;->e0:Lbw2;

    .line 71
    .line 72
    new-instance p3, Ljava/lang/StringBuilder;

    .line 73
    .line 74
    invoke-direct {p3}, Ljava/lang/StringBuilder;-><init>()V

    .line 75
    .line 76
    .line 77
    iget-object p4, p1, Lm41;->Y:Ljava/lang/String;

    .line 78
    .line 79
    invoke-virtual {p3, p4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 80
    .line 81
    .line 82
    const/16 p4, 0x5b

    .line 83
    .line 84
    invoke-virtual {p3, p4}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 85
    .line 86
    .line 87
    invoke-virtual {p3, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 88
    .line 89
    .line 90
    const-string p4, "] onRequest"

    .line 91
    .line 92
    invoke-virtual {p3, p4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 93
    .line 94
    .line 95
    invoke-virtual {p3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 96
    .line 97
    .line 98
    move-result-object p3

    .line 99
    new-instance p4, Lj41;

    .line 100
    .line 101
    invoke-direct {p4, p3, p1, v1, p0}, Lj41;-><init>(Ljava/lang/String;Lm41;ILjava/util/List;)V

    .line 102
    .line 103
    .line 104
    const-wide/16 p0, 0x0

    .line 105
    .line 106
    invoke-virtual {p2, p4, p0, p1}, Lbw2;->c(Llv2;J)V

    .line 107
    .line 108
    .line 109
    return-void

    .line 110
    :catchall_0
    move-exception p0

    .line 111
    monitor-exit p1

    .line 112
    throw p0

    .line 113
    :cond_2
    const-string p0, "PROTOCOL_ERROR: TYPE_PUSH_PROMISE streamId == 0"

    .line 114
    .line 115
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 116
    .line 117
    .line 118
    return-void
.end method
