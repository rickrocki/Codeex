.class public final Lgo0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public a:Lk4;

.field public b:Lx41;

.field public c:I

.field public d:I

.field public e:I

.field public f:Lsg2;

.field public final g:Ltj0;

.field public final h:Ly3;

.field public final i:Ljb2;

.field public final j:Lwn0;


# direct methods
.method public constructor <init>(Ltj0;Ly3;Ljb2;Lwn0;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lgo0;->g:Ltj0;

    .line 11
    .line 12
    iput-object p2, p0, Lgo0;->h:Ly3;

    .line 13
    .line 14
    iput-object p3, p0, Lgo0;->i:Ljb2;

    .line 15
    .line 16
    iput-object p4, p0, Lgo0;->j:Lwn0;

    .line 17
    .line 18
    return-void
.end method


# virtual methods
.method public final a(IIIIZZ)Lnb2;
    .locals 14

    .line 1
    :cond_0
    iget-object v0, p0, Lgo0;->i:Ljb2;

    .line 2
    .line 3
    iget-boolean v0, v0, Ljb2;->i0:Z

    .line 4
    .line 5
    const/4 v1, 0x0

    .line 6
    if-nez v0, :cond_21

    .line 7
    .line 8
    iget-object v0, p0, Lgo0;->i:Ljb2;

    .line 9
    .line 10
    iget-object v2, v0, Ljb2;->c0:Lnb2;

    .line 11
    .line 12
    const/4 v0, 0x0

    .line 13
    const/4 v3, 0x1

    .line 14
    if-eqz v2, :cond_6

    .line 15
    .line 16
    monitor-enter v2

    .line 17
    :try_start_0
    iget-boolean v4, v2, Lnb2;->i:Z

    .line 18
    .line 19
    if-nez v4, :cond_2

    .line 20
    .line 21
    iget-object v4, v2, Lnb2;->q:Lsg2;

    .line 22
    .line 23
    iget-object v4, v4, Lsg2;->a:Ly3;

    .line 24
    .line 25
    iget-object v4, v4, Ly3;->a:Ly41;

    .line 26
    .line 27
    iget-object v5, p0, Lgo0;->h:Ly3;

    .line 28
    .line 29
    iget-object v5, v5, Ly3;->a:Ly41;

    .line 30
    .line 31
    iget v6, v4, Ly41;->f:I

    .line 32
    .line 33
    iget v7, v5, Ly41;->f:I

    .line 34
    .line 35
    if-ne v6, v7, :cond_1

    .line 36
    .line 37
    iget-object v4, v4, Ly41;->e:Ljava/lang/String;

    .line 38
    .line 39
    iget-object v5, v5, Ly41;->e:Ljava/lang/String;

    .line 40
    .line 41
    invoke-static {v4, v5}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 42
    .line 43
    .line 44
    move-result v4

    .line 45
    if-eqz v4, :cond_1

    .line 46
    .line 47
    move v4, v3

    .line 48
    goto :goto_0

    .line 49
    :cond_1
    move v4, v0

    .line 50
    :goto_0
    if-eqz v4, :cond_2

    .line 51
    .line 52
    move-object v4, v1

    .line 53
    goto :goto_1

    .line 54
    :cond_2
    iget-object v4, p0, Lgo0;->i:Ljb2;

    .line 55
    .line 56
    invoke-virtual {v4}, Ljb2;->j()Ljava/net/Socket;

    .line 57
    .line 58
    .line 59
    move-result-object v4
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 60
    :goto_1
    monitor-exit v2

    .line 61
    iget-object v5, p0, Lgo0;->i:Ljb2;

    .line 62
    .line 63
    iget-object v5, v5, Ljb2;->c0:Lnb2;

    .line 64
    .line 65
    if-eqz v5, :cond_4

    .line 66
    .line 67
    if-nez v4, :cond_3

    .line 68
    .line 69
    :goto_2
    move/from16 v0, p6

    .line 70
    .line 71
    goto/16 :goto_d

    .line 72
    .line 73
    :cond_3
    const-string p0, "Check failed."

    .line 74
    .line 75
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 76
    .line 77
    .line 78
    return-object v1

    .line 79
    :cond_4
    if-eqz v4, :cond_5

    .line 80
    .line 81
    invoke-static {v4}, Lh43;->d(Ljava/net/Socket;)V

    .line 82
    .line 83
    .line 84
    :cond_5
    iget-object v4, p0, Lgo0;->j:Lwn0;

    .line 85
    .line 86
    iget-object v5, p0, Lgo0;->i:Ljb2;

    .line 87
    .line 88
    invoke-virtual {v4, v5, v2}, Lwn0;->connectionReleased(Lvm;Lg50;)V

    .line 89
    .line 90
    .line 91
    goto :goto_3

    .line 92
    :catchall_0
    move-exception v0

    .line 93
    move-object p0, v0

    .line 94
    monitor-exit v2

    .line 95
    throw p0

    .line 96
    :cond_6
    :goto_3
    iput v0, p0, Lgo0;->c:I

    .line 97
    .line 98
    iput v0, p0, Lgo0;->d:I

    .line 99
    .line 100
    iput v0, p0, Lgo0;->e:I

    .line 101
    .line 102
    iget-object v2, p0, Lgo0;->g:Ltj0;

    .line 103
    .line 104
    iget-object v4, p0, Lgo0;->h:Ly3;

    .line 105
    .line 106
    iget-object v5, p0, Lgo0;->i:Ljb2;

    .line 107
    .line 108
    invoke-virtual {v2, v4, v5, v1, v0}, Ltj0;->a(Ly3;Ljb2;Ljava/util/ArrayList;Z)Z

    .line 109
    .line 110
    .line 111
    move-result v2

    .line 112
    if-eqz v2, :cond_7

    .line 113
    .line 114
    iget-object v0, p0, Lgo0;->i:Ljb2;

    .line 115
    .line 116
    iget-object v2, v0, Ljb2;->c0:Lnb2;

    .line 117
    .line 118
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 119
    .line 120
    .line 121
    iget-object v0, p0, Lgo0;->j:Lwn0;

    .line 122
    .line 123
    iget-object v4, p0, Lgo0;->i:Ljb2;

    .line 124
    .line 125
    invoke-virtual {v0, v4, v2}, Lwn0;->connectionAcquired(Lvm;Lg50;)V

    .line 126
    .line 127
    .line 128
    goto :goto_2

    .line 129
    :cond_7
    iget-object v2, p0, Lgo0;->f:Lsg2;

    .line 130
    .line 131
    if-eqz v2, :cond_8

    .line 132
    .line 133
    iput-object v1, p0, Lgo0;->f:Lsg2;

    .line 134
    .line 135
    :goto_4
    move-object v4, v1

    .line 136
    goto/16 :goto_c

    .line 137
    .line 138
    :cond_8
    iget-object v2, p0, Lgo0;->a:Lk4;

    .line 139
    .line 140
    if-eqz v2, :cond_a

    .line 141
    .line 142
    invoke-virtual {v2}, Lk4;->c()Z

    .line 143
    .line 144
    .line 145
    move-result v2

    .line 146
    if-eqz v2, :cond_a

    .line 147
    .line 148
    iget-object v0, p0, Lgo0;->a:Lk4;

    .line 149
    .line 150
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 151
    .line 152
    .line 153
    invoke-virtual {v0}, Lk4;->c()Z

    .line 154
    .line 155
    .line 156
    move-result v2

    .line 157
    if-eqz v2, :cond_9

    .line 158
    .line 159
    iget-object v2, v0, Lk4;->X:Ljava/lang/Object;

    .line 160
    .line 161
    check-cast v2, Ljava/util/ArrayList;

    .line 162
    .line 163
    iget v4, v0, Lk4;->W:I

    .line 164
    .line 165
    add-int/lit8 v5, v4, 0x1

    .line 166
    .line 167
    iput v5, v0, Lk4;->W:I

    .line 168
    .line 169
    invoke-virtual {v2, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 170
    .line 171
    .line 172
    move-result-object v0

    .line 173
    move-object v2, v0

    .line 174
    check-cast v2, Lsg2;

    .line 175
    .line 176
    goto :goto_4

    .line 177
    :cond_9
    invoke-static {}, Lw41;->i()V

    .line 178
    .line 179
    .line 180
    return-object v1

    .line 181
    :cond_a
    iget-object v2, p0, Lgo0;->b:Lx41;

    .line 182
    .line 183
    if-nez v2, :cond_b

    .line 184
    .line 185
    new-instance v2, Lx41;

    .line 186
    .line 187
    iget-object v4, p0, Lgo0;->h:Ly3;

    .line 188
    .line 189
    iget-object v5, p0, Lgo0;->i:Ljb2;

    .line 190
    .line 191
    iget-object v6, v5, Ljb2;->l0:Loy1;

    .line 192
    .line 193
    iget-object v6, v6, Loy1;->z0:La93;

    .line 194
    .line 195
    iget-object v7, p0, Lgo0;->j:Lwn0;

    .line 196
    .line 197
    invoke-direct {v2, v4, v6, v5, v7}, Lx41;-><init>(Ly3;La93;Lvm;Lwn0;)V

    .line 198
    .line 199
    .line 200
    iput-object v2, p0, Lgo0;->b:Lx41;

    .line 201
    .line 202
    :cond_b
    invoke-virtual {v2}, Lx41;->c()Z

    .line 203
    .line 204
    .line 205
    move-result v4

    .line 206
    if-eqz v4, :cond_20

    .line 207
    .line 208
    new-instance v4, Ljava/util/ArrayList;

    .line 209
    .line 210
    invoke-direct {v4}, Ljava/util/ArrayList;-><init>()V

    .line 211
    .line 212
    .line 213
    :cond_c
    iget v5, v2, Lx41;->b:I

    .line 214
    .line 215
    iget-object v6, v2, Lx41;->d:Ljava/lang/Object;

    .line 216
    .line 217
    check-cast v6, Ljava/util/List;

    .line 218
    .line 219
    invoke-interface {v6}, Ljava/util/List;->size()I

    .line 220
    .line 221
    .line 222
    move-result v6

    .line 223
    if-ge v5, v6, :cond_17

    .line 224
    .line 225
    iget-object v5, v2, Lx41;->f:Ljava/lang/Object;

    .line 226
    .line 227
    check-cast v5, Ly3;

    .line 228
    .line 229
    const-string v6, "No route to "

    .line 230
    .line 231
    iget v7, v2, Lx41;->b:I

    .line 232
    .line 233
    iget-object v8, v2, Lx41;->d:Ljava/lang/Object;

    .line 234
    .line 235
    check-cast v8, Ljava/util/List;

    .line 236
    .line 237
    invoke-interface {v8}, Ljava/util/List;->size()I

    .line 238
    .line 239
    .line 240
    move-result v8

    .line 241
    if-ge v7, v8, :cond_16

    .line 242
    .line 243
    iget-object v7, v2, Lx41;->d:Ljava/lang/Object;

    .line 244
    .line 245
    check-cast v7, Ljava/util/List;

    .line 246
    .line 247
    iget v8, v2, Lx41;->b:I

    .line 248
    .line 249
    add-int/lit8 v9, v8, 0x1

    .line 250
    .line 251
    iput v9, v2, Lx41;->b:I

    .line 252
    .line 253
    invoke-interface {v7, v8}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 254
    .line 255
    .line 256
    move-result-object v7

    .line 257
    check-cast v7, Ljava/net/Proxy;

    .line 258
    .line 259
    iget-object v8, v2, Lx41;->h:Ljava/lang/Object;

    .line 260
    .line 261
    check-cast v8, Lvm;

    .line 262
    .line 263
    iget-object v9, v2, Lx41;->i:Ljava/lang/Object;

    .line 264
    .line 265
    check-cast v9, Lwn0;

    .line 266
    .line 267
    new-instance v10, Ljava/util/ArrayList;

    .line 268
    .line 269
    invoke-direct {v10}, Ljava/util/ArrayList;-><init>()V

    .line 270
    .line 271
    .line 272
    iput-object v10, v2, Lx41;->e:Ljava/lang/Object;

    .line 273
    .line 274
    invoke-virtual {v7}, Ljava/net/Proxy;->type()Ljava/net/Proxy$Type;

    .line 275
    .line 276
    .line 277
    move-result-object v11

    .line 278
    sget-object v12, Ljava/net/Proxy$Type;->DIRECT:Ljava/net/Proxy$Type;

    .line 279
    .line 280
    if-eq v11, v12, :cond_f

    .line 281
    .line 282
    invoke-virtual {v7}, Ljava/net/Proxy;->type()Ljava/net/Proxy$Type;

    .line 283
    .line 284
    .line 285
    move-result-object v11

    .line 286
    sget-object v12, Ljava/net/Proxy$Type;->SOCKS:Ljava/net/Proxy$Type;

    .line 287
    .line 288
    if-eq v11, v12, :cond_f

    .line 289
    .line 290
    invoke-virtual {v7}, Ljava/net/Proxy;->address()Ljava/net/SocketAddress;

    .line 291
    .line 292
    .line 293
    move-result-object v11

    .line 294
    instance-of v12, v11, Ljava/net/InetSocketAddress;

    .line 295
    .line 296
    if-eqz v12, :cond_e

    .line 297
    .line 298
    check-cast v11, Ljava/net/InetSocketAddress;

    .line 299
    .line 300
    invoke-virtual {v11}, Ljava/net/InetSocketAddress;->getAddress()Ljava/net/InetAddress;

    .line 301
    .line 302
    .line 303
    move-result-object v12

    .line 304
    if-eqz v12, :cond_d

    .line 305
    .line 306
    invoke-virtual {v12}, Ljava/net/InetAddress;->getHostAddress()Ljava/lang/String;

    .line 307
    .line 308
    .line 309
    move-result-object v12

    .line 310
    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 311
    .line 312
    .line 313
    goto :goto_5

    .line 314
    :cond_d
    invoke-virtual {v11}, Ljava/net/InetSocketAddress;->getHostName()Ljava/lang/String;

    .line 315
    .line 316
    .line 317
    move-result-object v12

    .line 318
    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 319
    .line 320
    .line 321
    :goto_5
    invoke-virtual {v11}, Ljava/net/InetSocketAddress;->getPort()I

    .line 322
    .line 323
    .line 324
    move-result v11

    .line 325
    goto :goto_6

    .line 326
    :cond_e
    const-string p0, "Proxy.address() is not an InetSocketAddress: "

    .line 327
    .line 328
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 329
    .line 330
    .line 331
    move-result-object v0

    .line 332
    invoke-static {v0, p0}, Lw41;->k(Ljava/lang/Object;Ljava/lang/String;)V

    .line 333
    .line 334
    .line 335
    return-object v1

    .line 336
    :cond_f
    iget-object v11, v5, Ly3;->a:Ly41;

    .line 337
    .line 338
    iget-object v12, v11, Ly41;->e:Ljava/lang/String;

    .line 339
    .line 340
    iget v11, v11, Ly41;->f:I

    .line 341
    .line 342
    :goto_6
    if-gt v3, v11, :cond_15

    .line 343
    .line 344
    const v13, 0xffff

    .line 345
    .line 346
    .line 347
    if-lt v13, v11, :cond_15

    .line 348
    .line 349
    invoke-virtual {v7}, Ljava/net/Proxy;->type()Ljava/net/Proxy$Type;

    .line 350
    .line 351
    .line 352
    move-result-object v6

    .line 353
    sget-object v13, Ljava/net/Proxy$Type;->SOCKS:Ljava/net/Proxy$Type;

    .line 354
    .line 355
    if-ne v6, v13, :cond_10

    .line 356
    .line 357
    invoke-static {v12, v11}, Ljava/net/InetSocketAddress;->createUnresolved(Ljava/lang/String;I)Ljava/net/InetSocketAddress;

    .line 358
    .line 359
    .line 360
    move-result-object v5

    .line 361
    invoke-virtual {v10, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 362
    .line 363
    .line 364
    goto :goto_8

    .line 365
    :cond_10
    invoke-virtual {v9, v8, v12}, Lwn0;->dnsStart(Lvm;Ljava/lang/String;)V

    .line 366
    .line 367
    .line 368
    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 369
    .line 370
    .line 371
    :try_start_1
    invoke-static {v12}, Ljava/net/InetAddress;->getAllByName(Ljava/lang/String;)[Ljava/net/InetAddress;

    .line 372
    .line 373
    .line 374
    move-result-object v6

    .line 375
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 376
    .line 377
    .line 378
    invoke-static {v6}, Lbb;->E([Ljava/lang/Object;)Ljava/util/List;

    .line 379
    .line 380
    .line 381
    move-result-object v6
    :try_end_1
    .catch Ljava/lang/NullPointerException; {:try_start_1 .. :try_end_1} :catch_0

    .line 382
    invoke-interface {v6}, Ljava/util/List;->isEmpty()Z

    .line 383
    .line 384
    .line 385
    move-result v13

    .line 386
    if-nez v13, :cond_14

    .line 387
    .line 388
    invoke-virtual {v9, v8, v12, v6}, Lwn0;->dnsEnd(Lvm;Ljava/lang/String;Ljava/util/List;)V

    .line 389
    .line 390
    .line 391
    invoke-interface {v6}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 392
    .line 393
    .line 394
    move-result-object v5

    .line 395
    :goto_7
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 396
    .line 397
    .line 398
    move-result v6

    .line 399
    if-eqz v6, :cond_11

    .line 400
    .line 401
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 402
    .line 403
    .line 404
    move-result-object v6

    .line 405
    check-cast v6, Ljava/net/InetAddress;

    .line 406
    .line 407
    new-instance v8, Ljava/net/InetSocketAddress;

    .line 408
    .line 409
    invoke-direct {v8, v6, v11}, Ljava/net/InetSocketAddress;-><init>(Ljava/net/InetAddress;I)V

    .line 410
    .line 411
    .line 412
    invoke-virtual {v10, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 413
    .line 414
    .line 415
    goto :goto_7

    .line 416
    :cond_11
    :goto_8
    iget-object v5, v2, Lx41;->e:Ljava/lang/Object;

    .line 417
    .line 418
    check-cast v5, Ljava/util/List;

    .line 419
    .line 420
    invoke-interface {v5}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 421
    .line 422
    .line 423
    move-result-object v5

    .line 424
    :goto_9
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 425
    .line 426
    .line 427
    move-result v6

    .line 428
    if-eqz v6, :cond_13

    .line 429
    .line 430
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 431
    .line 432
    .line 433
    move-result-object v6

    .line 434
    check-cast v6, Ljava/net/InetSocketAddress;

    .line 435
    .line 436
    new-instance v8, Lsg2;

    .line 437
    .line 438
    iget-object v9, v2, Lx41;->f:Ljava/lang/Object;

    .line 439
    .line 440
    check-cast v9, Ly3;

    .line 441
    .line 442
    invoke-direct {v8, v9, v7, v6}, Lsg2;-><init>(Ly3;Ljava/net/Proxy;Ljava/net/InetSocketAddress;)V

    .line 443
    .line 444
    .line 445
    iget-object v6, v2, Lx41;->g:Ljava/lang/Object;

    .line 446
    .line 447
    check-cast v6, La93;

    .line 448
    .line 449
    monitor-enter v6

    .line 450
    :try_start_2
    iget-object v9, v6, La93;->X:Ljava/lang/Object;

    .line 451
    .line 452
    check-cast v9, Ljava/util/LinkedHashSet;

    .line 453
    .line 454
    invoke-interface {v9, v8}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 455
    .line 456
    .line 457
    move-result v9
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 458
    monitor-exit v6

    .line 459
    if-eqz v9, :cond_12

    .line 460
    .line 461
    iget-object v6, v2, Lx41;->c:Ljava/util/ArrayList;

    .line 462
    .line 463
    invoke-virtual {v6, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 464
    .line 465
    .line 466
    goto :goto_9

    .line 467
    :cond_12
    invoke-virtual {v4, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 468
    .line 469
    .line 470
    goto :goto_9

    .line 471
    :goto_a
    :try_start_3
    monitor-exit v6
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 472
    throw p0

    .line 473
    :catchall_1
    move-exception v0

    .line 474
    move-object p0, v0

    .line 475
    goto :goto_a

    .line 476
    :cond_13
    invoke-virtual {v4}, Ljava/util/ArrayList;->isEmpty()Z

    .line 477
    .line 478
    .line 479
    move-result v5

    .line 480
    if-nez v5, :cond_c

    .line 481
    .line 482
    goto :goto_b

    .line 483
    :cond_14
    new-instance p0, Ljava/net/UnknownHostException;

    .line 484
    .line 485
    iget-object v0, v5, Ly3;->d:Lew1;

    .line 486
    .line 487
    new-instance v1, Ljava/lang/StringBuilder;

    .line 488
    .line 489
    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    .line 490
    .line 491
    .line 492
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 493
    .line 494
    .line 495
    const-string v0, " returned no addresses for "

    .line 496
    .line 497
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 498
    .line 499
    .line 500
    invoke-virtual {v1, v12}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 501
    .line 502
    .line 503
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 504
    .line 505
    .line 506
    move-result-object v0

    .line 507
    invoke-direct {p0, v0}, Ljava/net/UnknownHostException;-><init>(Ljava/lang/String;)V

    .line 508
    .line 509
    .line 510
    throw p0

    .line 511
    :catch_0
    move-exception v0

    .line 512
    move-object p0, v0

    .line 513
    new-instance v0, Ljava/net/UnknownHostException;

    .line 514
    .line 515
    const-string v1, "Broken system behaviour for dns lookup of "

    .line 516
    .line 517
    invoke-virtual {v1, v12}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 518
    .line 519
    .line 520
    move-result-object v1

    .line 521
    invoke-direct {v0, v1}, Ljava/net/UnknownHostException;-><init>(Ljava/lang/String;)V

    .line 522
    .line 523
    .line 524
    invoke-virtual {v0, p0}, Ljava/lang/Throwable;->initCause(Ljava/lang/Throwable;)Ljava/lang/Throwable;

    .line 525
    .line 526
    .line 527
    throw v0

    .line 528
    :cond_15
    new-instance p0, Ljava/net/SocketException;

    .line 529
    .line 530
    new-instance v0, Ljava/lang/StringBuilder;

    .line 531
    .line 532
    invoke-direct {v0, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 533
    .line 534
    .line 535
    invoke-virtual {v0, v12}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 536
    .line 537
    .line 538
    const/16 v1, 0x3a

    .line 539
    .line 540
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 541
    .line 542
    .line 543
    invoke-virtual {v0, v11}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 544
    .line 545
    .line 546
    const-string v1, "; port is out of range"

    .line 547
    .line 548
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 549
    .line 550
    .line 551
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 552
    .line 553
    .line 554
    move-result-object v0

    .line 555
    invoke-direct {p0, v0}, Ljava/net/SocketException;-><init>(Ljava/lang/String;)V

    .line 556
    .line 557
    .line 558
    throw p0

    .line 559
    :cond_16
    new-instance p0, Ljava/net/SocketException;

    .line 560
    .line 561
    iget-object v0, v5, Ly3;->a:Ly41;

    .line 562
    .line 563
    iget-object v0, v0, Ly41;->e:Ljava/lang/String;

    .line 564
    .line 565
    const-string v1, "; exhausted proxy configurations: "

    .line 566
    .line 567
    iget-object v2, v2, Lx41;->d:Ljava/lang/Object;

    .line 568
    .line 569
    check-cast v2, Ljava/util/List;

    .line 570
    .line 571
    new-instance v3, Ljava/lang/StringBuilder;

    .line 572
    .line 573
    invoke-direct {v3, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 574
    .line 575
    .line 576
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 577
    .line 578
    .line 579
    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 580
    .line 581
    .line 582
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 583
    .line 584
    .line 585
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 586
    .line 587
    .line 588
    move-result-object v0

    .line 589
    invoke-direct {p0, v0}, Ljava/net/SocketException;-><init>(Ljava/lang/String;)V

    .line 590
    .line 591
    .line 592
    throw p0

    .line 593
    :cond_17
    :goto_b
    invoke-virtual {v4}, Ljava/util/ArrayList;->isEmpty()Z

    .line 594
    .line 595
    .line 596
    move-result v5

    .line 597
    if-eqz v5, :cond_18

    .line 598
    .line 599
    iget-object v5, v2, Lx41;->c:Ljava/util/ArrayList;

    .line 600
    .line 601
    invoke-static {v5, v4}, Lv20;->o(Ljava/lang/Iterable;Ljava/util/AbstractCollection;)V

    .line 602
    .line 603
    .line 604
    iget-object v2, v2, Lx41;->c:Ljava/util/ArrayList;

    .line 605
    .line 606
    invoke-virtual {v2}, Ljava/util/ArrayList;->clear()V

    .line 607
    .line 608
    .line 609
    :cond_18
    new-instance v2, Lk4;

    .line 610
    .line 611
    invoke-direct {v2, v4}, Lk4;-><init>(Ljava/util/ArrayList;)V

    .line 612
    .line 613
    .line 614
    iput-object v2, p0, Lgo0;->a:Lk4;

    .line 615
    .line 616
    iget-object v5, p0, Lgo0;->i:Ljb2;

    .line 617
    .line 618
    iget-boolean v5, v5, Ljb2;->i0:Z

    .line 619
    .line 620
    if-nez v5, :cond_1f

    .line 621
    .line 622
    iget-object v5, p0, Lgo0;->g:Ltj0;

    .line 623
    .line 624
    iget-object v6, p0, Lgo0;->h:Ly3;

    .line 625
    .line 626
    iget-object v7, p0, Lgo0;->i:Ljb2;

    .line 627
    .line 628
    invoke-virtual {v5, v6, v7, v4, v0}, Ltj0;->a(Ly3;Ljb2;Ljava/util/ArrayList;Z)Z

    .line 629
    .line 630
    .line 631
    move-result v0

    .line 632
    if-eqz v0, :cond_19

    .line 633
    .line 634
    iget-object v0, p0, Lgo0;->i:Ljb2;

    .line 635
    .line 636
    iget-object v2, v0, Ljb2;->c0:Lnb2;

    .line 637
    .line 638
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 639
    .line 640
    .line 641
    iget-object v0, p0, Lgo0;->j:Lwn0;

    .line 642
    .line 643
    iget-object v4, p0, Lgo0;->i:Ljb2;

    .line 644
    .line 645
    invoke-virtual {v0, v4, v2}, Lwn0;->connectionAcquired(Lvm;Lg50;)V

    .line 646
    .line 647
    .line 648
    goto/16 :goto_2

    .line 649
    .line 650
    :cond_19
    invoke-virtual {v2}, Lk4;->c()Z

    .line 651
    .line 652
    .line 653
    move-result v0

    .line 654
    if-eqz v0, :cond_1e

    .line 655
    .line 656
    iget v0, v2, Lk4;->W:I

    .line 657
    .line 658
    add-int/lit8 v5, v0, 0x1

    .line 659
    .line 660
    iput v5, v2, Lk4;->W:I

    .line 661
    .line 662
    invoke-virtual {v4, v0}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 663
    .line 664
    .line 665
    move-result-object v0

    .line 666
    move-object v2, v0

    .line 667
    check-cast v2, Lsg2;

    .line 668
    .line 669
    :goto_c
    new-instance v5, Lnb2;

    .line 670
    .line 671
    iget-object v0, p0, Lgo0;->g:Ltj0;

    .line 672
    .line 673
    invoke-direct {v5, v0, v2}, Lnb2;-><init>(Ltj0;Lsg2;)V

    .line 674
    .line 675
    .line 676
    iget-object v0, p0, Lgo0;->i:Ljb2;

    .line 677
    .line 678
    iput-object v5, v0, Ljb2;->k0:Lnb2;

    .line 679
    .line 680
    :try_start_4
    iget-object v11, p0, Lgo0;->i:Ljb2;

    .line 681
    .line 682
    iget-object v12, p0, Lgo0;->j:Lwn0;

    .line 683
    .line 684
    move v6, p1

    .line 685
    move/from16 v7, p2

    .line 686
    .line 687
    move/from16 v8, p3

    .line 688
    .line 689
    move/from16 v9, p4

    .line 690
    .line 691
    move/from16 v10, p5

    .line 692
    .line 693
    invoke-virtual/range {v5 .. v12}, Lnb2;->c(IIIIZLvm;Lwn0;)V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_4

    .line 694
    .line 695
    .line 696
    iget-object v0, p0, Lgo0;->i:Ljb2;

    .line 697
    .line 698
    iput-object v1, v0, Ljb2;->k0:Lnb2;

    .line 699
    .line 700
    iget-object v0, p0, Lgo0;->i:Ljb2;

    .line 701
    .line 702
    iget-object v0, v0, Ljb2;->l0:Loy1;

    .line 703
    .line 704
    iget-object v6, v0, Loy1;->z0:La93;

    .line 705
    .line 706
    monitor-enter v6

    .line 707
    :try_start_5
    iget-object v0, v6, La93;->X:Ljava/lang/Object;

    .line 708
    .line 709
    check-cast v0, Ljava/util/LinkedHashSet;

    .line 710
    .line 711
    invoke-interface {v0, v2}, Ljava/util/Set;->remove(Ljava/lang/Object;)Z
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_3

    .line 712
    .line 713
    .line 714
    monitor-exit v6

    .line 715
    iget-object v0, p0, Lgo0;->g:Ltj0;

    .line 716
    .line 717
    iget-object v6, p0, Lgo0;->h:Ly3;

    .line 718
    .line 719
    iget-object v7, p0, Lgo0;->i:Ljb2;

    .line 720
    .line 721
    invoke-virtual {v0, v6, v7, v4, v3}, Ltj0;->a(Ly3;Ljb2;Ljava/util/ArrayList;Z)Z

    .line 722
    .line 723
    .line 724
    move-result v0

    .line 725
    if-eqz v0, :cond_1a

    .line 726
    .line 727
    iget-object v0, p0, Lgo0;->i:Ljb2;

    .line 728
    .line 729
    iget-object v0, v0, Ljb2;->c0:Lnb2;

    .line 730
    .line 731
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 732
    .line 733
    .line 734
    iput-object v2, p0, Lgo0;->f:Lsg2;

    .line 735
    .line 736
    iget-object v2, v5, Lnb2;->c:Ljava/net/Socket;

    .line 737
    .line 738
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 739
    .line 740
    .line 741
    invoke-static {v2}, Lh43;->d(Ljava/net/Socket;)V

    .line 742
    .line 743
    .line 744
    iget-object v2, p0, Lgo0;->j:Lwn0;

    .line 745
    .line 746
    iget-object v4, p0, Lgo0;->i:Ljb2;

    .line 747
    .line 748
    invoke-virtual {v2, v4, v0}, Lwn0;->connectionAcquired(Lvm;Lg50;)V

    .line 749
    .line 750
    .line 751
    move-object v2, v0

    .line 752
    goto/16 :goto_2

    .line 753
    .line 754
    :cond_1a
    monitor-enter v5

    .line 755
    :try_start_6
    iget-object v0, p0, Lgo0;->g:Ltj0;

    .line 756
    .line 757
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 758
    .line 759
    .line 760
    sget-object v2, Lh43;->a:[B

    .line 761
    .line 762
    iget-object v2, v0, Ltj0;->d:Ljava/io/Serializable;

    .line 763
    .line 764
    check-cast v2, Ljava/util/concurrent/ConcurrentLinkedQueue;

    .line 765
    .line 766
    invoke-virtual {v2, v5}, Ljava/util/concurrent/ConcurrentLinkedQueue;->add(Ljava/lang/Object;)Z

    .line 767
    .line 768
    .line 769
    iget-object v2, v0, Ltj0;->b:Ljava/lang/Object;

    .line 770
    .line 771
    check-cast v2, Lbw2;

    .line 772
    .line 773
    iget-object v0, v0, Ltj0;->c:Ljava/lang/Object;

    .line 774
    .line 775
    check-cast v0, Lwf0;

    .line 776
    .line 777
    invoke-static {v2, v0}, Lbw2;->d(Lbw2;Llv2;)V

    .line 778
    .line 779
    .line 780
    iget-object v0, p0, Lgo0;->i:Ljb2;

    .line 781
    .line 782
    invoke-virtual {v0, v5}, Ljb2;->a(Lnb2;)V
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_2

    .line 783
    .line 784
    .line 785
    monitor-exit v5

    .line 786
    iget-object v0, p0, Lgo0;->j:Lwn0;

    .line 787
    .line 788
    iget-object v2, p0, Lgo0;->i:Ljb2;

    .line 789
    .line 790
    invoke-virtual {v0, v2, v5}, Lwn0;->connectionAcquired(Lvm;Lg50;)V

    .line 791
    .line 792
    .line 793
    move/from16 v0, p6

    .line 794
    .line 795
    move-object v2, v5

    .line 796
    :goto_d
    invoke-virtual {v2, v0}, Lnb2;->i(Z)Z

    .line 797
    .line 798
    .line 799
    move-result v4

    .line 800
    if-eqz v4, :cond_1b

    .line 801
    .line 802
    return-object v2

    .line 803
    :cond_1b
    invoke-virtual {v2}, Lnb2;->k()V

    .line 804
    .line 805
    .line 806
    iget-object v2, p0, Lgo0;->f:Lsg2;

    .line 807
    .line 808
    if-nez v2, :cond_0

    .line 809
    .line 810
    iget-object v2, p0, Lgo0;->a:Lk4;

    .line 811
    .line 812
    if-eqz v2, :cond_1c

    .line 813
    .line 814
    invoke-virtual {v2}, Lk4;->c()Z

    .line 815
    .line 816
    .line 817
    move-result v2

    .line 818
    goto :goto_e

    .line 819
    :cond_1c
    move v2, v3

    .line 820
    :goto_e
    if-nez v2, :cond_0

    .line 821
    .line 822
    iget-object v2, p0, Lgo0;->b:Lx41;

    .line 823
    .line 824
    if-eqz v2, :cond_1d

    .line 825
    .line 826
    invoke-virtual {v2}, Lx41;->c()Z

    .line 827
    .line 828
    .line 829
    move-result v3

    .line 830
    :cond_1d
    if-nez v3, :cond_0

    .line 831
    .line 832
    const-string p0, "exhausted all routes"

    .line 833
    .line 834
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 835
    .line 836
    .line 837
    return-object v1

    .line 838
    :catchall_2
    move-exception v0

    .line 839
    move-object p0, v0

    .line 840
    monitor-exit v5

    .line 841
    throw p0

    .line 842
    :goto_f
    :try_start_7
    monitor-exit v6
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_3

    .line 843
    throw p0

    .line 844
    :catchall_3
    move-exception v0

    .line 845
    move-object p0, v0

    .line 846
    goto :goto_f

    .line 847
    :catchall_4
    move-exception v0

    .line 848
    iget-object p0, p0, Lgo0;->i:Ljb2;

    .line 849
    .line 850
    iput-object v1, p0, Ljb2;->k0:Lnb2;

    .line 851
    .line 852
    throw v0

    .line 853
    :cond_1e
    invoke-static {}, Lw41;->i()V

    .line 854
    .line 855
    .line 856
    return-object v1

    .line 857
    :cond_1f
    const-string p0, "Canceled"

    .line 858
    .line 859
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 860
    .line 861
    .line 862
    return-object v1

    .line 863
    :cond_20
    invoke-static {}, Lw41;->i()V

    .line 864
    .line 865
    .line 866
    return-object v1

    .line 867
    :cond_21
    const-string p0, "Canceled"

    .line 868
    .line 869
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 870
    .line 871
    .line 872
    return-object v1
.end method

.method public final b(Ljava/io/IOException;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    iput-object v0, p0, Lgo0;->f:Lsg2;

    .line 6
    .line 7
    instance-of v0, p1, Leq2;

    .line 8
    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    move-object v0, p1

    .line 12
    check-cast v0, Leq2;

    .line 13
    .line 14
    iget v0, v0, Leq2;->W:I

    .line 15
    .line 16
    const/16 v1, 0x8

    .line 17
    .line 18
    if-ne v0, v1, :cond_0

    .line 19
    .line 20
    iget p1, p0, Lgo0;->c:I

    .line 21
    .line 22
    add-int/lit8 p1, p1, 0x1

    .line 23
    .line 24
    iput p1, p0, Lgo0;->c:I

    .line 25
    .line 26
    return-void

    .line 27
    :cond_0
    instance-of p1, p1, Lj50;

    .line 28
    .line 29
    if-eqz p1, :cond_1

    .line 30
    .line 31
    iget p1, p0, Lgo0;->d:I

    .line 32
    .line 33
    add-int/lit8 p1, p1, 0x1

    .line 34
    .line 35
    iput p1, p0, Lgo0;->d:I

    .line 36
    .line 37
    return-void

    .line 38
    :cond_1
    iget p1, p0, Lgo0;->e:I

    .line 39
    .line 40
    add-int/lit8 p1, p1, 0x1

    .line 41
    .line 42
    iput p1, p0, Lgo0;->e:I

    .line 43
    .line 44
    return-void
.end method
