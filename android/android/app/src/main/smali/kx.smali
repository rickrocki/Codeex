.class public final Lkx;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Lo23;

.field public final b:Lhd3;

.field public final c:Ly33;

.field public final d:Liw2;

.field public final e:Z


# direct methods
.method public constructor <init>(Lxt;Lo23;Lhd3;Ly33;Liw2;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object p2, p0, Lkx;->a:Lo23;

    .line 17
    .line 18
    iput-object p3, p0, Lkx;->b:Lhd3;

    .line 19
    .line 20
    iput-object p4, p0, Lkx;->c:Ly33;

    .line 21
    .line 22
    iput-object p5, p0, Lkx;->d:Liw2;

    .line 23
    .line 24
    sget-object p2, Lot;->i:Lnt;

    .line 25
    .line 26
    iget-object p1, p1, Lxt;->b:Lot;

    .line 27
    .line 28
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 29
    .line 30
    .line 31
    invoke-static {p1}, Lnt;->g(Lot;)Z

    .line 32
    .line 33
    .line 34
    move-result p1

    .line 35
    iput-boolean p1, p0, Lkx;->e:Z

    .line 36
    .line 37
    return-void
.end method


# virtual methods
.method public final a(Lix;ILyp;Ljava/util/List;)Lhd2;
    .locals 11

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget v0, p1, Lix;->c:I

    .line 5
    .line 6
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    iget-object v1, p1, Lix;->a:Ljava/util/ArrayList;

    .line 10
    .line 11
    invoke-static {v1}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    invoke-interface {v1}, Ljava/util/Collection;->isEmpty()Z

    .line 19
    .line 20
    .line 21
    move-result v2

    .line 22
    const/4 v3, 0x0

    .line 23
    if-nez v2, :cond_10

    .line 24
    .line 25
    new-instance v5, Ljava/util/ArrayList;

    .line 26
    .line 27
    const/16 v2, 0xa

    .line 28
    .line 29
    invoke-static {v1, v2}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 30
    .line 31
    .line 32
    move-result v2

    .line 33
    invoke-direct {v5, v2}, Ljava/util/ArrayList;-><init>(I)V

    .line 34
    .line 35
    .line 36
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 37
    .line 38
    .line 39
    move-result-object v1

    .line 40
    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 41
    .line 42
    .line 43
    move-result v2

    .line 44
    if-eqz v2, :cond_1

    .line 45
    .line 46
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object v2

    .line 50
    check-cast v2, Lzc0;

    .line 51
    .line 52
    iget-object v4, p0, Lkx;->a:Lo23;

    .line 53
    .line 54
    iget-object v4, v4, Lo23;->f:Lxt2;

    .line 55
    .line 56
    invoke-virtual {v4}, Lxt2;->getValue()Ljava/lang/Object;

    .line 57
    .line 58
    .line 59
    move-result-object v4

    .line 60
    check-cast v4, Ljava/util/Map;

    .line 61
    .line 62
    invoke-interface {v4, v2}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 63
    .line 64
    .line 65
    move-result-object v4

    .line 66
    if-eqz v4, :cond_0

    .line 67
    .line 68
    check-cast v4, Lbq2;

    .line 69
    .line 70
    invoke-virtual {v5, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 71
    .line 72
    .line 73
    goto :goto_0

    .line 74
    :cond_0
    const-string p0, "Attempted to issue a capture with an unrecognized surface: "

    .line 75
    .line 76
    invoke-static {v2, p0}, Lw41;->c(Ljava/lang/Object;Ljava/lang/String;)V

    .line 77
    .line 78
    .line 79
    return-object v3

    .line 80
    :cond_1
    iget-object v1, p1, Lix;->b:Li02;

    .line 81
    .line 82
    iget-object v2, v1, Li02;->W:Ljava/util/TreeMap;

    .line 83
    .line 84
    new-instance v4, Lxp;

    .line 85
    .line 86
    const/4 v6, 0x0

    .line 87
    invoke-direct {v4, v6}, Lxp;-><init>(B)V

    .line 88
    .line 89
    .line 90
    invoke-virtual {v4, p3}, Lxp;->c(Lb50;)V

    .line 91
    .line 92
    .line 93
    invoke-virtual {v4, v1}, Lxp;->c(Lb50;)V

    .line 94
    .line 95
    .line 96
    invoke-virtual {v4}, Lxp;->a()Lyp;

    .line 97
    .line 98
    .line 99
    move-result-object p3

    .line 100
    sget-object v6, Lyp;->q0:Lce;

    .line 101
    .line 102
    invoke-interface {p3, v6, v3}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 103
    .line 104
    .line 105
    move-result-object p3

    .line 106
    check-cast p3, Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;

    .line 107
    .line 108
    new-instance v6, Lpq;

    .line 109
    .line 110
    invoke-direct {v6}, Lpq;-><init>()V

    .line 111
    .line 112
    .line 113
    iget-object v7, p1, Lix;->d:Ljava/util/List;

    .line 114
    .line 115
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 116
    .line 117
    .line 118
    invoke-interface {v7}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 119
    .line 120
    .line 121
    move-result-object v7

    .line 122
    :goto_1
    invoke-interface {v7}, Ljava/util/Iterator;->hasNext()Z

    .line 123
    .line 124
    .line 125
    move-result v8

    .line 126
    iget-object v9, p0, Lkx;->c:Ly33;

    .line 127
    .line 128
    if-eqz v8, :cond_2

    .line 129
    .line 130
    invoke-interface {v7}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 131
    .line 132
    .line 133
    move-result-object v8

    .line 134
    check-cast v8, Lqq;

    .line 135
    .line 136
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 137
    .line 138
    .line 139
    iget-object v9, v9, Ly33;->d:Lx33;

    .line 140
    .line 141
    invoke-virtual {v6, v8, v9}, Lpq;->a(Lqq;Ljava/util/concurrent/Executor;)V

    .line 142
    .line 143
    .line 144
    goto :goto_1

    .line 145
    :cond_2
    if-eqz p3, :cond_3

    .line 146
    .line 147
    new-instance v7, Lgw;

    .line 148
    .line 149
    invoke-direct {v7, p3}, Lgw;-><init>(Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;)V

    .line 150
    .line 151
    .line 152
    iget-object p3, v9, Ly33;->d:Lx33;

    .line 153
    .line 154
    invoke-virtual {v6, v7, p3}, Lpq;->a(Lqq;Ljava/util/concurrent/Executor;)V

    .line 155
    .line 156
    .line 157
    :cond_3
    sget-object p3, Lix;->f:Lce;

    .line 158
    .line 159
    invoke-virtual {v2, p3}, Ljava/util/TreeMap;->containsKey(Ljava/lang/Object;)Z

    .line 160
    .line 161
    .line 162
    move-result v7

    .line 163
    iget-object v8, v4, Lxp;->X:Lcu1;

    .line 164
    .line 165
    if-eqz v7, :cond_4

    .line 166
    .line 167
    sget-object v7, Landroid/hardware/camera2/CaptureRequest;->JPEG_ORIENTATION:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 168
    .line 169
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 170
    .line 171
    .line 172
    invoke-virtual {v1, p3}, Li02;->e(Lce;)Ljava/lang/Object;

    .line 173
    .line 174
    .line 175
    move-result-object p3

    .line 176
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 177
    .line 178
    .line 179
    invoke-static {v7}, Llw3;->a(Landroid/hardware/camera2/CaptureRequest$Key;)Lce;

    .line 180
    .line 181
    .line 182
    move-result-object v7

    .line 183
    invoke-virtual {v8, v7, p3}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 184
    .line 185
    .line 186
    :cond_4
    sget-object p3, Lix;->g:Lce;

    .line 187
    .line 188
    invoke-virtual {v2, p3}, Ljava/util/TreeMap;->containsKey(Ljava/lang/Object;)Z

    .line 189
    .line 190
    .line 191
    move-result v2

    .line 192
    if-eqz v2, :cond_5

    .line 193
    .line 194
    sget-object v2, Landroid/hardware/camera2/CaptureRequest;->JPEG_QUALITY:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 195
    .line 196
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 197
    .line 198
    .line 199
    invoke-virtual {v1, p3}, Li02;->e(Lce;)Ljava/lang/Object;

    .line 200
    .line 201
    .line 202
    move-result-object p3

    .line 203
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 204
    .line 205
    .line 206
    check-cast p3, Ljava/lang/Number;

    .line 207
    .line 208
    invoke-virtual {p3}, Ljava/lang/Number;->intValue()I

    .line 209
    .line 210
    .line 211
    move-result p3

    .line 212
    int-to-byte p3, p3

    .line 213
    invoke-static {p3}, Ljava/lang/Byte;->valueOf(B)Ljava/lang/Byte;

    .line 214
    .line 215
    .line 216
    move-result-object p3

    .line 217
    invoke-static {v2}, Llw3;->a(Landroid/hardware/camera2/CaptureRequest$Key;)Lce;

    .line 218
    .line 219
    .line 220
    move-result-object v1

    .line 221
    invoke-virtual {v8, v1, p3}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 222
    .line 223
    .line 224
    :cond_5
    const/4 p3, 0x5

    .line 225
    if-ne v0, p3, :cond_b

    .line 226
    .line 227
    iget-object v1, p0, Lkx;->b:Lhd3;

    .line 228
    .line 229
    invoke-interface {v1}, Lhd3;->c()Z

    .line 230
    .line 231
    .line 232
    move-result v2

    .line 233
    if-nez v2, :cond_b

    .line 234
    .line 235
    invoke-interface {v1}, Lhd3;->d()Z

    .line 236
    .line 237
    .line 238
    move-result v2

    .line 239
    if-nez v2, :cond_b

    .line 240
    .line 241
    invoke-interface {v1}, Lhd3;->g()Lcd1;

    .line 242
    .line 243
    .line 244
    move-result-object v1

    .line 245
    if-eqz v1, :cond_b

    .line 246
    .line 247
    invoke-interface {v1}, Lcd1;->a0()Lnc1;

    .line 248
    .line 249
    .line 250
    move-result-object v2

    .line 251
    instance-of v7, v2, Lzq;

    .line 252
    .line 253
    if-eqz v7, :cond_6

    .line 254
    .line 255
    check-cast v2, Lzq;

    .line 256
    .line 257
    iget-object v2, v2, Lzq;->a:Lyq;

    .line 258
    .line 259
    goto :goto_2

    .line 260
    :cond_6
    move-object v2, v3

    .line 261
    :goto_2
    if-eqz v2, :cond_a

    .line 262
    .line 263
    instance-of v7, v2, Lyy;

    .line 264
    .line 265
    if-eqz v7, :cond_9

    .line 266
    .line 267
    new-instance v7, Lr5;

    .line 268
    .line 269
    invoke-interface {v1}, Lcd1;->k()Landroid/media/Image;

    .line 270
    .line 271
    .line 272
    move-result-object v8

    .line 273
    const-string v9, "Required value was null."

    .line 274
    .line 275
    if-eqz v8, :cond_8

    .line 276
    .line 277
    invoke-direct {v7, v8}, Lr5;-><init>(Landroid/media/Image;)V

    .line 278
    .line 279
    .line 280
    check-cast v2, Le23;

    .line 281
    .line 282
    const-class v8, Lsx0;

    .line 283
    .line 284
    invoke-interface {v2, v8}, Le23;->c(Ljava/lang/Class;)Ljava/lang/Object;

    .line 285
    .line 286
    .line 287
    move-result-object v2

    .line 288
    if-eqz v2, :cond_7

    .line 289
    .line 290
    check-cast v2, Lsx0;

    .line 291
    .line 292
    new-instance v3, Lff1;

    .line 293
    .line 294
    invoke-direct {v3, v7, v2}, Lff1;-><init>(Lr5;Lsx0;)V

    .line 295
    .line 296
    .line 297
    new-instance v2, Ljava/util/concurrent/atomic/AtomicReference;

    .line 298
    .line 299
    invoke-direct {v2, v1}, Ljava/util/concurrent/atomic/AtomicReference;-><init>(Ljava/lang/Object;)V

    .line 300
    .line 301
    .line 302
    new-instance v1, Ljx;

    .line 303
    .line 304
    invoke-direct {v1, v2}, Ljx;-><init>(Ljava/util/concurrent/atomic/AtomicReference;)V

    .line 305
    .line 306
    .line 307
    goto :goto_3

    .line 308
    :cond_7
    invoke-static {v9}, Lyt2;->d(Ljava/lang/String;)V

    .line 309
    .line 310
    .line 311
    return-object v3

    .line 312
    :cond_8
    invoke-static {v9}, Lyt2;->d(Ljava/lang/String;)V

    .line 313
    .line 314
    .line 315
    return-object v3

    .line 316
    :cond_9
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 317
    .line 318
    .line 319
    move-result-object p0

    .line 320
    const-string p1, "Unexpected capture result type: "

    .line 321
    .line 322
    invoke-static {p0, p1}, Lc70;->h(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/String;

    .line 323
    .line 324
    .line 325
    move-result-object p0

    .line 326
    invoke-static {p0}, Lyt2;->b(Ljava/lang/Object;)V

    .line 327
    .line 328
    .line 329
    return-object v3

    .line 330
    :cond_a
    move-object v1, v3

    .line 331
    :goto_3
    move-object v10, v3

    .line 332
    move-object v3, v1

    .line 333
    goto :goto_4

    .line 334
    :cond_b
    move-object v10, v3

    .line 335
    :goto_4
    if-nez v10, :cond_e

    .line 336
    .line 337
    const/4 v1, 0x3

    .line 338
    const/4 v2, -0x1

    .line 339
    if-ne p2, v1, :cond_c

    .line 340
    .line 341
    iget-boolean p2, p0, Lkx;->e:Z

    .line 342
    .line 343
    if-nez p2, :cond_c

    .line 344
    .line 345
    const/4 p2, 0x4

    .line 346
    goto :goto_5

    .line 347
    :cond_c
    if-eq v0, v2, :cond_d

    .line 348
    .line 349
    if-eq v0, p3, :cond_d

    .line 350
    .line 351
    move p2, v2

    .line 352
    goto :goto_5

    .line 353
    :cond_d
    const/4 p2, 0x2

    .line 354
    :goto_5
    if-eq p2, v2, :cond_e

    .line 355
    .line 356
    move v0, p2

    .line 357
    :cond_e
    new-instance p2, Lwd2;

    .line 358
    .line 359
    invoke-direct {p2, v0}, Lwd2;-><init>(I)V

    .line 360
    .line 361
    .line 362
    iget-object p0, p0, Lkx;->d:Liw2;

    .line 363
    .line 364
    invoke-interface {p0, p2}, Liw2;->b(Lwd2;)Ljava/util/Map;

    .line 365
    .line 366
    .line 367
    move-result-object p0

    .line 368
    invoke-virtual {v4}, Lxp;->a()Lyp;

    .line 369
    .line 370
    .line 371
    move-result-object p2

    .line 372
    invoke-static {p2}, Llw3;->b(Lb50;)Ljava/util/LinkedHashMap;

    .line 373
    .line 374
    .line 375
    move-result-object p2

    .line 376
    invoke-static {p0, p2}, Lfp1;->g(Ljava/util/Map;Ljava/util/Map;)Ljava/util/LinkedHashMap;

    .line 377
    .line 378
    .line 379
    move-result-object p0

    .line 380
    invoke-static {}, Lq20;->c()Lxl1;

    .line 381
    .line 382
    .line 383
    move-result-object p2

    .line 384
    invoke-virtual {p2, v6}, Lxl1;->add(Ljava/lang/Object;)Z

    .line 385
    .line 386
    .line 387
    if-eqz v3, :cond_f

    .line 388
    .line 389
    invoke-virtual {p2, v3}, Lxl1;->add(Ljava/lang/Object;)Z

    .line 390
    .line 391
    .line 392
    :cond_f
    invoke-virtual {p2, p4}, Lxl1;->addAll(Ljava/util/Collection;)Z

    .line 393
    .line 394
    .line 395
    invoke-static {p2}, Lq20;->b(Lxl1;)Lxl1;

    .line 396
    .line 397
    .line 398
    move-result-object v8

    .line 399
    sget-object p2, Lnu2;->a:Lds1;

    .line 400
    .line 401
    iget-object p1, p1, Lix;->e:Lmu2;

    .line 402
    .line 403
    invoke-static {p2, p1}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 404
    .line 405
    .line 406
    move-result-object v7

    .line 407
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 408
    .line 409
    .line 410
    new-instance v4, Lhd2;

    .line 411
    .line 412
    new-instance v9, Lwd2;

    .line 413
    .line 414
    invoke-direct {v9, v0}, Lwd2;-><init>(I)V

    .line 415
    .line 416
    .line 417
    move-object v6, p0

    .line 418
    invoke-direct/range {v4 .. v10}, Lhd2;-><init>(Ljava/util/List;Ljava/util/Map;Ljava/util/Map;Ljava/util/List;Lwd2;Lff1;)V

    .line 419
    .line 420
    .line 421
    return-object v4

    .line 422
    :cond_10
    const-string p0, "Attempted to issue a capture without surfaces using "

    .line 423
    .line 424
    invoke-static {p1, p0}, Lw41;->c(Ljava/lang/Object;Ljava/lang/String;)V

    .line 425
    .line 426
    .line 427
    return-object v3
.end method
