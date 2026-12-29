.class public final synthetic Lpd3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/util/Comparator;


# static fields
.field public static final synthetic X:Lpd3;

.field public static final synthetic Y:Lpd3;


# instance fields
.field public final synthetic W:B


# direct methods
.method static synthetic constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lpd3;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lpd3;-><init>(B)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lpd3;->X:Lpd3;

    .line 8
    .line 9
    new-instance v0, Lpd3;

    .line 10
    .line 11
    const/4 v1, 0x1

    .line 12
    invoke-direct {v0, v1}, Lpd3;-><init>(B)V

    .line 13
    .line 14
    .line 15
    sput-object v0, Lpd3;->Y:Lpd3;

    .line 16
    .line 17
    return-void
.end method

.method public synthetic constructor <init>(B)V
    .locals 0

    .line 1
    iput-byte p1, p0, Lpd3;->W:B

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final compare(Ljava/lang/Object;Ljava/lang/Object;)I
    .locals 6

    .line 1
    iget-byte p0, p0, Lpd3;->W:B

    .line 2
    .line 3
    const/4 v0, 0x1

    .line 4
    const/4 v1, -0x1

    .line 5
    const/4 v2, 0x0

    .line 6
    packed-switch p0, :pswitch_data_0

    .line 7
    .line 8
    .line 9
    check-cast p1, Lcom/google/android/gms/common/api/Scope;

    .line 10
    .line 11
    check-cast p2, Lcom/google/android/gms/common/api/Scope;

    .line 12
    .line 13
    iget-object p0, p1, Lcom/google/android/gms/common/api/Scope;->X:Ljava/lang/String;

    .line 14
    .line 15
    iget-object p1, p2, Lcom/google/android/gms/common/api/Scope;->X:Ljava/lang/String;

    .line 16
    .line 17
    invoke-virtual {p0, p1}, Ljava/lang/String;->compareTo(Ljava/lang/String;)I

    .line 18
    .line 19
    .line 20
    move-result p0

    .line 21
    return p0

    .line 22
    :pswitch_0
    check-cast p1, Lku2;

    .line 23
    .line 24
    iget-object p0, p1, Lku2;->a:Ljava/lang/String;

    .line 25
    .line 26
    check-cast p2, Lku2;

    .line 27
    .line 28
    iget-object p1, p2, Lku2;->a:Ljava/lang/String;

    .line 29
    .line 30
    invoke-static {p0, p1}, Lgy3;->a(Ljava/lang/Comparable;Ljava/lang/Comparable;)I

    .line 31
    .line 32
    .line 33
    move-result p0

    .line 34
    return p0

    .line 35
    :pswitch_1
    check-cast p1, Liu2;

    .line 36
    .line 37
    iget-object p0, p1, Liu2;->a:Ljava/lang/String;

    .line 38
    .line 39
    check-cast p2, Liu2;

    .line 40
    .line 41
    iget-object p1, p2, Liu2;->a:Ljava/lang/String;

    .line 42
    .line 43
    invoke-static {p0, p1}, Lgy3;->a(Ljava/lang/Comparable;Ljava/lang/Comparable;)I

    .line 44
    .line 45
    .line 46
    move-result p0

    .line 47
    return p0

    .line 48
    :pswitch_2
    check-cast p1, Lxv;

    .line 49
    .line 50
    iget-object p0, p1, Lxv;->b:Ljava/util/ArrayList;

    .line 51
    .line 52
    invoke-virtual {p0}, Ljava/util/ArrayList;->iterator()Ljava/util/Iterator;

    .line 53
    .line 54
    .line 55
    move-result-object p0

    .line 56
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 57
    .line 58
    .line 59
    move-result p1

    .line 60
    if-eqz p1, :cond_4

    .line 61
    .line 62
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 63
    .line 64
    .line 65
    move-result-object p1

    .line 66
    check-cast p1, Lzp2;

    .line 67
    .line 68
    sget-object v0, Laq2;->m0:Ljava/util/List;

    .line 69
    .line 70
    iget p1, p1, Lzp2;->c:I

    .line 71
    .line 72
    new-instance v1, Lwp2;

    .line 73
    .line 74
    invoke-direct {v1, p1}, Lwp2;-><init>(I)V

    .line 75
    .line 76
    .line 77
    invoke-interface {v0, v1}, Ljava/util/List;->indexOf(Ljava/lang/Object;)I

    .line 78
    .line 79
    .line 80
    move-result p1

    .line 81
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 82
    .line 83
    .line 84
    move-result-object p1

    .line 85
    :cond_0
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 86
    .line 87
    .line 88
    move-result v0

    .line 89
    if-eqz v0, :cond_1

    .line 90
    .line 91
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 92
    .line 93
    .line 94
    move-result-object v0

    .line 95
    check-cast v0, Lzp2;

    .line 96
    .line 97
    sget-object v1, Laq2;->m0:Ljava/util/List;

    .line 98
    .line 99
    iget v0, v0, Lzp2;->c:I

    .line 100
    .line 101
    new-instance v3, Lwp2;

    .line 102
    .line 103
    invoke-direct {v3, v0}, Lwp2;-><init>(I)V

    .line 104
    .line 105
    .line 106
    invoke-interface {v1, v3}, Ljava/util/List;->indexOf(Ljava/lang/Object;)I

    .line 107
    .line 108
    .line 109
    move-result v0

    .line 110
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 111
    .line 112
    .line 113
    move-result-object v0

    .line 114
    invoke-virtual {p1, v0}, Ljava/lang/Integer;->compareTo(Ljava/lang/Object;)I

    .line 115
    .line 116
    .line 117
    move-result v1

    .line 118
    if-gez v1, :cond_0

    .line 119
    .line 120
    move-object p1, v0

    .line 121
    goto :goto_0

    .line 122
    :cond_1
    check-cast p2, Lxv;

    .line 123
    .line 124
    iget-object p0, p2, Lxv;->b:Ljava/util/ArrayList;

    .line 125
    .line 126
    invoke-virtual {p0}, Ljava/util/ArrayList;->iterator()Ljava/util/Iterator;

    .line 127
    .line 128
    .line 129
    move-result-object p0

    .line 130
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 131
    .line 132
    .line 133
    move-result p2

    .line 134
    if-eqz p2, :cond_4

    .line 135
    .line 136
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 137
    .line 138
    .line 139
    move-result-object p2

    .line 140
    check-cast p2, Lzp2;

    .line 141
    .line 142
    sget-object v0, Laq2;->m0:Ljava/util/List;

    .line 143
    .line 144
    iget p2, p2, Lzp2;->c:I

    .line 145
    .line 146
    new-instance v1, Lwp2;

    .line 147
    .line 148
    invoke-direct {v1, p2}, Lwp2;-><init>(I)V

    .line 149
    .line 150
    .line 151
    invoke-interface {v0, v1}, Ljava/util/List;->indexOf(Ljava/lang/Object;)I

    .line 152
    .line 153
    .line 154
    move-result p2

    .line 155
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 156
    .line 157
    .line 158
    move-result-object p2

    .line 159
    :cond_2
    :goto_1
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 160
    .line 161
    .line 162
    move-result v0

    .line 163
    if-eqz v0, :cond_3

    .line 164
    .line 165
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 166
    .line 167
    .line 168
    move-result-object v0

    .line 169
    check-cast v0, Lzp2;

    .line 170
    .line 171
    sget-object v1, Laq2;->m0:Ljava/util/List;

    .line 172
    .line 173
    iget v0, v0, Lzp2;->c:I

    .line 174
    .line 175
    new-instance v2, Lwp2;

    .line 176
    .line 177
    invoke-direct {v2, v0}, Lwp2;-><init>(I)V

    .line 178
    .line 179
    .line 180
    invoke-interface {v1, v2}, Ljava/util/List;->indexOf(Ljava/lang/Object;)I

    .line 181
    .line 182
    .line 183
    move-result v0

    .line 184
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 185
    .line 186
    .line 187
    move-result-object v0

    .line 188
    invoke-virtual {p2, v0}, Ljava/lang/Integer;->compareTo(Ljava/lang/Object;)I

    .line 189
    .line 190
    .line 191
    move-result v1

    .line 192
    if-gez v1, :cond_2

    .line 193
    .line 194
    move-object p2, v0

    .line 195
    goto :goto_1

    .line 196
    :cond_3
    invoke-virtual {p1, p2}, Ljava/lang/Integer;->compareTo(Ljava/lang/Object;)I

    .line 197
    .line 198
    .line 199
    move-result v2

    .line 200
    goto :goto_2

    .line 201
    :cond_4
    invoke-static {}, Lw41;->i()V

    .line 202
    .line 203
    .line 204
    :goto_2
    return v2

    .line 205
    :pswitch_3
    check-cast p1, Lxv;

    .line 206
    .line 207
    iget-object p0, p1, Lxv;->b:Ljava/util/ArrayList;

    .line 208
    .line 209
    invoke-virtual {p0}, Ljava/util/ArrayList;->iterator()Ljava/util/Iterator;

    .line 210
    .line 211
    .line 212
    move-result-object p0

    .line 213
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 214
    .line 215
    .line 216
    move-result p1

    .line 217
    if-eqz p1, :cond_9

    .line 218
    .line 219
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 220
    .line 221
    .line 222
    move-result-object p1

    .line 223
    check-cast p1, Lzp2;

    .line 224
    .line 225
    sget-object v0, Laq2;->k0:Ljava/util/List;

    .line 226
    .line 227
    iget-object p1, p1, Lzp2;->i:Lhw1;

    .line 228
    .line 229
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 230
    .line 231
    .line 232
    invoke-interface {v0, p1}, Ljava/util/List;->indexOf(Ljava/lang/Object;)I

    .line 233
    .line 234
    .line 235
    move-result p1

    .line 236
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 237
    .line 238
    .line 239
    move-result-object p1

    .line 240
    :cond_5
    :goto_3
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 241
    .line 242
    .line 243
    move-result v0

    .line 244
    if-eqz v0, :cond_6

    .line 245
    .line 246
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 247
    .line 248
    .line 249
    move-result-object v0

    .line 250
    check-cast v0, Lzp2;

    .line 251
    .line 252
    sget-object v1, Laq2;->k0:Ljava/util/List;

    .line 253
    .line 254
    iget-object v0, v0, Lzp2;->i:Lhw1;

    .line 255
    .line 256
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 257
    .line 258
    .line 259
    invoke-interface {v1, v0}, Ljava/util/List;->indexOf(Ljava/lang/Object;)I

    .line 260
    .line 261
    .line 262
    move-result v0

    .line 263
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 264
    .line 265
    .line 266
    move-result-object v0

    .line 267
    invoke-virtual {p1, v0}, Ljava/lang/Integer;->compareTo(Ljava/lang/Object;)I

    .line 268
    .line 269
    .line 270
    move-result v1

    .line 271
    if-gez v1, :cond_5

    .line 272
    .line 273
    move-object p1, v0

    .line 274
    goto :goto_3

    .line 275
    :cond_6
    check-cast p2, Lxv;

    .line 276
    .line 277
    iget-object p0, p2, Lxv;->b:Ljava/util/ArrayList;

    .line 278
    .line 279
    invoke-virtual {p0}, Ljava/util/ArrayList;->iterator()Ljava/util/Iterator;

    .line 280
    .line 281
    .line 282
    move-result-object p0

    .line 283
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 284
    .line 285
    .line 286
    move-result p2

    .line 287
    if-eqz p2, :cond_9

    .line 288
    .line 289
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 290
    .line 291
    .line 292
    move-result-object p2

    .line 293
    check-cast p2, Lzp2;

    .line 294
    .line 295
    sget-object v0, Laq2;->k0:Ljava/util/List;

    .line 296
    .line 297
    iget-object p2, p2, Lzp2;->i:Lhw1;

    .line 298
    .line 299
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 300
    .line 301
    .line 302
    invoke-interface {v0, p2}, Ljava/util/List;->indexOf(Ljava/lang/Object;)I

    .line 303
    .line 304
    .line 305
    move-result p2

    .line 306
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 307
    .line 308
    .line 309
    move-result-object p2

    .line 310
    :cond_7
    :goto_4
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 311
    .line 312
    .line 313
    move-result v0

    .line 314
    if-eqz v0, :cond_8

    .line 315
    .line 316
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 317
    .line 318
    .line 319
    move-result-object v0

    .line 320
    check-cast v0, Lzp2;

    .line 321
    .line 322
    sget-object v1, Laq2;->k0:Ljava/util/List;

    .line 323
    .line 324
    iget-object v0, v0, Lzp2;->i:Lhw1;

    .line 325
    .line 326
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 327
    .line 328
    .line 329
    invoke-interface {v1, v0}, Ljava/util/List;->indexOf(Ljava/lang/Object;)I

    .line 330
    .line 331
    .line 332
    move-result v0

    .line 333
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 334
    .line 335
    .line 336
    move-result-object v0

    .line 337
    invoke-virtual {p2, v0}, Ljava/lang/Integer;->compareTo(Ljava/lang/Object;)I

    .line 338
    .line 339
    .line 340
    move-result v1

    .line 341
    if-gez v1, :cond_7

    .line 342
    .line 343
    move-object p2, v0

    .line 344
    goto :goto_4

    .line 345
    :cond_8
    invoke-virtual {p1, p2}, Ljava/lang/Integer;->compareTo(Ljava/lang/Object;)I

    .line 346
    .line 347
    .line 348
    move-result v2

    .line 349
    goto :goto_5

    .line 350
    :cond_9
    invoke-static {}, Lw41;->i()V

    .line 351
    .line 352
    .line 353
    :goto_5
    return v2

    .line 354
    :pswitch_4
    check-cast p1, Ljava/util/Map$Entry;

    .line 355
    .line 356
    invoke-interface {p1}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 357
    .line 358
    .line 359
    move-result-object p0

    .line 360
    check-cast p0, Ljava/lang/Integer;

    .line 361
    .line 362
    check-cast p2, Ljava/util/Map$Entry;

    .line 363
    .line 364
    invoke-interface {p2}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 365
    .line 366
    .line 367
    move-result-object p1

    .line 368
    check-cast p1, Ljava/lang/Integer;

    .line 369
    .line 370
    invoke-static {p0, p1}, Lgy3;->a(Ljava/lang/Comparable;Ljava/lang/Comparable;)I

    .line 371
    .line 372
    .line 373
    move-result p0

    .line 374
    return p0

    .line 375
    :pswitch_5
    check-cast p1, Ljava/util/Map$Entry;

    .line 376
    .line 377
    invoke-interface {p1}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 378
    .line 379
    .line 380
    move-result-object p0

    .line 381
    check-cast p0, Ljava/lang/Integer;

    .line 382
    .line 383
    check-cast p2, Ljava/util/Map$Entry;

    .line 384
    .line 385
    invoke-interface {p2}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 386
    .line 387
    .line 388
    move-result-object p1

    .line 389
    check-cast p1, Ljava/lang/Integer;

    .line 390
    .line 391
    invoke-static {p0, p1}, Lgy3;->a(Ljava/lang/Comparable;Ljava/lang/Comparable;)I

    .line 392
    .line 393
    .line 394
    move-result p0

    .line 395
    return p0

    .line 396
    :pswitch_6
    check-cast p1, Landroid/util/Size;

    .line 397
    .line 398
    invoke-virtual {p1}, Landroid/util/Size;->getWidth()I

    .line 399
    .line 400
    .line 401
    move-result p0

    .line 402
    int-to-long v0, p0

    .line 403
    invoke-virtual {p1}, Landroid/util/Size;->getHeight()I

    .line 404
    .line 405
    .line 406
    move-result p0

    .line 407
    int-to-long p0, p0

    .line 408
    mul-long/2addr v0, p0

    .line 409
    invoke-static {v0, v1}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 410
    .line 411
    .line 412
    move-result-object p0

    .line 413
    check-cast p2, Landroid/util/Size;

    .line 414
    .line 415
    invoke-virtual {p2}, Landroid/util/Size;->getWidth()I

    .line 416
    .line 417
    .line 418
    move-result p1

    .line 419
    int-to-long v0, p1

    .line 420
    invoke-virtual {p2}, Landroid/util/Size;->getHeight()I

    .line 421
    .line 422
    .line 423
    move-result p1

    .line 424
    int-to-long p1, p1

    .line 425
    mul-long/2addr v0, p1

    .line 426
    invoke-static {v0, v1}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 427
    .line 428
    .line 429
    move-result-object p1

    .line 430
    invoke-interface {p0, p1}, Ljava/lang/Comparable;->compareTo(Ljava/lang/Object;)I

    .line 431
    .line 432
    .line 433
    move-result p0

    .line 434
    return p0

    .line 435
    :pswitch_7
    check-cast p1, Lal1;

    .line 436
    .line 437
    iget-object p0, p1, Lal1;->a:Lzs;

    .line 438
    .line 439
    invoke-interface {p0}, Lzs;->x0()F

    .line 440
    .line 441
    .line 442
    move-result p0

    .line 443
    invoke-static {p0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 444
    .line 445
    .line 446
    move-result-object p0

    .line 447
    check-cast p2, Lal1;

    .line 448
    .line 449
    iget-object p1, p2, Lal1;->a:Lzs;

    .line 450
    .line 451
    invoke-interface {p1}, Lzs;->x0()F

    .line 452
    .line 453
    .line 454
    move-result p1

    .line 455
    invoke-static {p1}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 456
    .line 457
    .line 458
    move-result-object p1

    .line 459
    invoke-virtual {p0, p1}, Ljava/lang/Float;->compareTo(Ljava/lang/Object;)I

    .line 460
    .line 461
    .line 462
    move-result p0

    .line 463
    return p0

    .line 464
    :pswitch_8
    check-cast p1, Lpb0;

    .line 465
    .line 466
    check-cast p2, Lpb0;

    .line 467
    .line 468
    invoke-virtual {p1}, Lpb0;->a()J

    .line 469
    .line 470
    .line 471
    move-result-wide p0

    .line 472
    invoke-virtual {p2}, Lpb0;->a()J

    .line 473
    .line 474
    .line 475
    move-result-wide v3

    .line 476
    cmp-long p2, p0, v3

    .line 477
    .line 478
    if-gez p2, :cond_a

    .line 479
    .line 480
    move v0, v1

    .line 481
    goto :goto_6

    .line 482
    :cond_a
    cmp-long p0, v3, p0

    .line 483
    .line 484
    if-nez p0, :cond_b

    .line 485
    .line 486
    move v0, v2

    .line 487
    :cond_b
    :goto_6
    return v0

    .line 488
    :pswitch_9
    check-cast p1, Li12;

    .line 489
    .line 490
    iget-object p0, p1, Li12;->W:Ljava/lang/Object;

    .line 491
    .line 492
    check-cast p0, Ljava/lang/String;

    .line 493
    .line 494
    check-cast p2, Li12;

    .line 495
    .line 496
    iget-object p1, p2, Li12;->W:Ljava/lang/Object;

    .line 497
    .line 498
    check-cast p1, Ljava/lang/String;

    .line 499
    .line 500
    invoke-static {p0, p1}, Lgy3;->a(Ljava/lang/Comparable;Ljava/lang/Comparable;)I

    .line 501
    .line 502
    .line 503
    move-result p0

    .line 504
    return p0

    .line 505
    :pswitch_a
    check-cast p1, Ljava/lang/String;

    .line 506
    .line 507
    check-cast p2, Ljava/lang/String;

    .line 508
    .line 509
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 510
    .line 511
    .line 512
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 513
    .line 514
    .line 515
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    .line 516
    .line 517
    .line 518
    move-result p0

    .line 519
    invoke-virtual {p2}, Ljava/lang/String;->length()I

    .line 520
    .line 521
    .line 522
    move-result v3

    .line 523
    invoke-static {p0, v3}, Ljava/lang/Math;->min(II)I

    .line 524
    .line 525
    .line 526
    move-result p0

    .line 527
    const/4 v3, 0x4

    .line 528
    :goto_7
    if-ge v3, p0, :cond_d

    .line 529
    .line 530
    invoke-virtual {p1, v3}, Ljava/lang/String;->charAt(I)C

    .line 531
    .line 532
    .line 533
    move-result v4

    .line 534
    invoke-virtual {p2, v3}, Ljava/lang/String;->charAt(I)C

    .line 535
    .line 536
    .line 537
    move-result v5

    .line 538
    if-eq v4, v5, :cond_c

    .line 539
    .line 540
    invoke-static {v4, v5}, Lag1;->g(II)I

    .line 541
    .line 542
    .line 543
    move-result p0

    .line 544
    if-gez p0, :cond_f

    .line 545
    .line 546
    goto :goto_8

    .line 547
    :cond_c
    add-int/lit8 v3, v3, 0x1

    .line 548
    .line 549
    goto :goto_7

    .line 550
    :cond_d
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    .line 551
    .line 552
    .line 553
    move-result p0

    .line 554
    invoke-virtual {p2}, Ljava/lang/String;->length()I

    .line 555
    .line 556
    .line 557
    move-result p1

    .line 558
    if-eq p0, p1, :cond_e

    .line 559
    .line 560
    if-ge p0, p1, :cond_f

    .line 561
    .line 562
    :goto_8
    move v0, v1

    .line 563
    goto :goto_9

    .line 564
    :cond_e
    move v0, v2

    .line 565
    :cond_f
    :goto_9
    return v0

    .line 566
    :pswitch_b
    check-cast p1, Lrq0;

    .line 567
    .line 568
    check-cast p2, Lrq0;

    .line 569
    .line 570
    iget-object p0, p1, Lrq0;->W:Ljava/lang/String;

    .line 571
    .line 572
    iget-object v0, p2, Lrq0;->W:Ljava/lang/String;

    .line 573
    .line 574
    invoke-virtual {p0, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 575
    .line 576
    .line 577
    move-result p0

    .line 578
    if-nez p0, :cond_10

    .line 579
    .line 580
    iget-object p0, p1, Lrq0;->W:Ljava/lang/String;

    .line 581
    .line 582
    iget-object p1, p2, Lrq0;->W:Ljava/lang/String;

    .line 583
    .line 584
    invoke-virtual {p0, p1}, Ljava/lang/String;->compareTo(Ljava/lang/String;)I

    .line 585
    .line 586
    .line 587
    move-result p0

    .line 588
    goto :goto_a

    .line 589
    :cond_10
    invoke-virtual {p1}, Lrq0;->b()J

    .line 590
    .line 591
    .line 592
    move-result-wide p0

    .line 593
    invoke-virtual {p2}, Lrq0;->b()J

    .line 594
    .line 595
    .line 596
    move-result-wide v0

    .line 597
    cmp-long p0, p0, v0

    .line 598
    .line 599
    :goto_a
    return p0

    .line 600
    :pswitch_c
    check-cast p1, Lcom/google/android/gms/common/api/Scope;

    .line 601
    .line 602
    check-cast p2, Lcom/google/android/gms/common/api/Scope;

    .line 603
    .line 604
    iget-object p0, p1, Lcom/google/android/gms/common/api/Scope;->X:Ljava/lang/String;

    .line 605
    .line 606
    iget-object p1, p2, Lcom/google/android/gms/common/api/Scope;->X:Ljava/lang/String;

    .line 607
    .line 608
    invoke-virtual {p0, p1}, Ljava/lang/String;->compareTo(Ljava/lang/String;)I

    .line 609
    .line 610
    .line 611
    move-result p0

    .line 612
    return p0

    .line 613
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_c
        :pswitch_b
        :pswitch_a
        :pswitch_9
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
