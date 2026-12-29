.class public final Lnn;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljt0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;

.field public final synthetic Y:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lnn;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lnn;->X:Ljava/lang/Object;

    .line 4
    .line 5
    iput-object p2, p0, Lnn;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final emit(Ljava/lang/Object;Lq60;)Ljava/lang/Object;
    .locals 8

    .line 1
    iget-byte v0, p0, Lnn;->W:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/high16 v2, -0x80000000

    .line 5
    .line 6
    const/4 v3, 0x2

    .line 7
    const/4 v4, 0x1

    .line 8
    const/4 v5, 0x0

    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    instance-of v0, p2, Lcu0;

    .line 13
    .line 14
    if-eqz v0, :cond_0

    .line 15
    .line 16
    move-object v0, p2

    .line 17
    check-cast v0, Lcu0;

    .line 18
    .line 19
    iget v1, v0, Lcu0;->X:I

    .line 20
    .line 21
    and-int v6, v1, v2

    .line 22
    .line 23
    if-eqz v6, :cond_0

    .line 24
    .line 25
    sub-int/2addr v1, v2

    .line 26
    iput v1, v0, Lcu0;->X:I

    .line 27
    .line 28
    goto :goto_0

    .line 29
    :cond_0
    new-instance v0, Lcu0;

    .line 30
    .line 31
    invoke-direct {v0, p0, p2}, Lcu0;-><init>(Lnn;Lq60;)V

    .line 32
    .line 33
    .line 34
    :goto_0
    iget-object p2, v0, Lcu0;->W:Ljava/lang/Object;

    .line 35
    .line 36
    sget-object v1, Lq70;->W:Lq70;

    .line 37
    .line 38
    iget v2, v0, Lcu0;->X:I

    .line 39
    .line 40
    if-eqz v2, :cond_3

    .line 41
    .line 42
    if-eq v2, v4, :cond_2

    .line 43
    .line 44
    if-ne v2, v3, :cond_1

    .line 45
    .line 46
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 47
    .line 48
    .line 49
    goto :goto_2

    .line 50
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 51
    .line 52
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 53
    .line 54
    .line 55
    goto :goto_3

    .line 56
    :cond_2
    iget-object p0, v0, Lcu0;->a0:Ljt0;

    .line 57
    .line 58
    iget-object p1, v0, Lcu0;->Z:Ljava/lang/Object;

    .line 59
    .line 60
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 61
    .line 62
    .line 63
    goto :goto_1

    .line 64
    :cond_3
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 65
    .line 66
    .line 67
    iget-object p2, p0, Lnn;->X:Ljava/lang/Object;

    .line 68
    .line 69
    check-cast p2, Ljt0;

    .line 70
    .line 71
    iget-object p0, p0, Lnn;->Y:Ljava/lang/Object;

    .line 72
    .line 73
    check-cast p0, Lon;

    .line 74
    .line 75
    iput-object p1, v0, Lcu0;->Z:Ljava/lang/Object;

    .line 76
    .line 77
    iput-object p2, v0, Lcu0;->a0:Ljt0;

    .line 78
    .line 79
    iput v4, v0, Lcu0;->X:I

    .line 80
    .line 81
    invoke-virtual {p0, p1, v0}, Lon;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 82
    .line 83
    .line 84
    move-result-object p0

    .line 85
    if-eq p0, v1, :cond_4

    .line 86
    .line 87
    move-object p0, p2

    .line 88
    :goto_1
    iput-object v5, v0, Lcu0;->Z:Ljava/lang/Object;

    .line 89
    .line 90
    iput-object v5, v0, Lcu0;->a0:Ljt0;

    .line 91
    .line 92
    iput v3, v0, Lcu0;->X:I

    .line 93
    .line 94
    invoke-interface {p0, p1, v0}, Ljt0;->emit(Ljava/lang/Object;Lq60;)Ljava/lang/Object;

    .line 95
    .line 96
    .line 97
    move-result-object p0

    .line 98
    if-ne p0, v1, :cond_5

    .line 99
    .line 100
    :cond_4
    move-object v5, v1

    .line 101
    goto :goto_3

    .line 102
    :cond_5
    :goto_2
    sget-object v5, Ln13;->a:Ln13;

    .line 103
    .line 104
    :goto_3
    return-object v5

    .line 105
    :pswitch_0
    instance-of v0, p2, Lyt0;

    .line 106
    .line 107
    if-eqz v0, :cond_6

    .line 108
    .line 109
    move-object v0, p2

    .line 110
    check-cast v0, Lyt0;

    .line 111
    .line 112
    iget v1, v0, Lyt0;->Y:I

    .line 113
    .line 114
    and-int v3, v1, v2

    .line 115
    .line 116
    if-eqz v3, :cond_6

    .line 117
    .line 118
    sub-int/2addr v1, v2

    .line 119
    iput v1, v0, Lyt0;->Y:I

    .line 120
    .line 121
    goto :goto_4

    .line 122
    :cond_6
    new-instance v0, Lyt0;

    .line 123
    .line 124
    invoke-direct {v0, p0, p2}, Lyt0;-><init>(Lnn;Lq60;)V

    .line 125
    .line 126
    .line 127
    :goto_4
    iget-object p2, v0, Lyt0;->X:Ljava/lang/Object;

    .line 128
    .line 129
    sget-object v1, Lq70;->W:Lq70;

    .line 130
    .line 131
    iget v2, v0, Lyt0;->Y:I

    .line 132
    .line 133
    if-eqz v2, :cond_8

    .line 134
    .line 135
    if-ne v2, v4, :cond_7

    .line 136
    .line 137
    iget-object p1, v0, Lyt0;->a0:Ljava/lang/Object;

    .line 138
    .line 139
    iget-object p0, v0, Lyt0;->W:Lnn;

    .line 140
    .line 141
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 142
    .line 143
    .line 144
    goto :goto_5

    .line 145
    :cond_7
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 146
    .line 147
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 148
    .line 149
    .line 150
    goto :goto_6

    .line 151
    :cond_8
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 152
    .line 153
    .line 154
    iget-object p2, p0, Lnn;->X:Ljava/lang/Object;

    .line 155
    .line 156
    check-cast p2, Lkotlin/jvm/functions/Function2;

    .line 157
    .line 158
    iput-object p0, v0, Lyt0;->W:Lnn;

    .line 159
    .line 160
    iput-object p1, v0, Lyt0;->a0:Ljava/lang/Object;

    .line 161
    .line 162
    iput v4, v0, Lyt0;->Y:I

    .line 163
    .line 164
    invoke-interface {p2, p1, v0}, Lkotlin/jvm/functions/Function2;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 165
    .line 166
    .line 167
    move-result-object p2

    .line 168
    if-ne p2, v1, :cond_9

    .line 169
    .line 170
    move-object v5, v1

    .line 171
    goto :goto_6

    .line 172
    :cond_9
    :goto_5
    check-cast p2, Ljava/lang/Boolean;

    .line 173
    .line 174
    invoke-virtual {p2}, Ljava/lang/Boolean;->booleanValue()Z

    .line 175
    .line 176
    .line 177
    move-result p2

    .line 178
    if-nez p2, :cond_a

    .line 179
    .line 180
    sget-object v5, Ln13;->a:Ln13;

    .line 181
    .line 182
    :goto_6
    return-object v5

    .line 183
    :cond_a
    iget-object p2, p0, Lnn;->Y:Ljava/lang/Object;

    .line 184
    .line 185
    check-cast p2, Lpc2;

    .line 186
    .line 187
    iput-object p1, p2, Lpc2;->W:Ljava/lang/Object;

    .line 188
    .line 189
    new-instance p1, Lc;

    .line 190
    .line 191
    invoke-direct {p1, p0}, Lc;-><init>(Ljt0;)V

    .line 192
    .line 193
    .line 194
    throw p1

    .line 195
    :pswitch_1
    instance-of v0, p2, Lvt0;

    .line 196
    .line 197
    if-eqz v0, :cond_b

    .line 198
    .line 199
    move-object v0, p2

    .line 200
    check-cast v0, Lvt0;

    .line 201
    .line 202
    iget v6, v0, Lvt0;->Y:I

    .line 203
    .line 204
    and-int v7, v6, v2

    .line 205
    .line 206
    if-eqz v7, :cond_b

    .line 207
    .line 208
    sub-int/2addr v6, v2

    .line 209
    iput v6, v0, Lvt0;->Y:I

    .line 210
    .line 211
    goto :goto_7

    .line 212
    :cond_b
    new-instance v0, Lvt0;

    .line 213
    .line 214
    invoke-direct {v0, p0, p2}, Lvt0;-><init>(Lnn;Lq60;)V

    .line 215
    .line 216
    .line 217
    :goto_7
    iget-object p2, v0, Lvt0;->X:Ljava/lang/Object;

    .line 218
    .line 219
    sget-object v2, Lq70;->W:Lq70;

    .line 220
    .line 221
    iget v6, v0, Lvt0;->Y:I

    .line 222
    .line 223
    if-eqz v6, :cond_e

    .line 224
    .line 225
    if-eq v6, v4, :cond_d

    .line 226
    .line 227
    if-ne v6, v3, :cond_c

    .line 228
    .line 229
    iget-object p0, v0, Lvt0;->W:Lnn;

    .line 230
    .line 231
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 232
    .line 233
    .line 234
    goto :goto_9

    .line 235
    :cond_c
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 236
    .line 237
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 238
    .line 239
    .line 240
    goto :goto_a

    .line 241
    :cond_d
    iget-object p1, v0, Lvt0;->a0:Ljava/lang/Object;

    .line 242
    .line 243
    iget-object p0, v0, Lvt0;->W:Lnn;

    .line 244
    .line 245
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 246
    .line 247
    .line 248
    goto :goto_8

    .line 249
    :cond_e
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 250
    .line 251
    .line 252
    iget-object p2, p0, Lnn;->X:Ljava/lang/Object;

    .line 253
    .line 254
    check-cast p2, Ls2;

    .line 255
    .line 256
    iput-object p0, v0, Lvt0;->W:Lnn;

    .line 257
    .line 258
    iput-object p1, v0, Lvt0;->a0:Ljava/lang/Object;

    .line 259
    .line 260
    iput v4, v0, Lvt0;->Y:I

    .line 261
    .line 262
    invoke-virtual {p2, p1, v0}, Ls2;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 263
    .line 264
    .line 265
    move-result-object p2

    .line 266
    if-eq p2, v2, :cond_f

    .line 267
    .line 268
    :goto_8
    check-cast p2, Ljava/lang/Boolean;

    .line 269
    .line 270
    invoke-virtual {p2}, Ljava/lang/Boolean;->booleanValue()Z

    .line 271
    .line 272
    .line 273
    move-result p2

    .line 274
    if-eqz p2, :cond_11

    .line 275
    .line 276
    iget-object p2, p0, Lnn;->Y:Ljava/lang/Object;

    .line 277
    .line 278
    check-cast p2, Ljt0;

    .line 279
    .line 280
    iput-object p0, v0, Lvt0;->W:Lnn;

    .line 281
    .line 282
    iput-object v5, v0, Lvt0;->a0:Ljava/lang/Object;

    .line 283
    .line 284
    iput v3, v0, Lvt0;->Y:I

    .line 285
    .line 286
    invoke-interface {p2, p1, v0}, Ljt0;->emit(Ljava/lang/Object;Lq60;)Ljava/lang/Object;

    .line 287
    .line 288
    .line 289
    move-result-object p1

    .line 290
    if-ne p1, v2, :cond_10

    .line 291
    .line 292
    :cond_f
    move-object v5, v2

    .line 293
    goto :goto_a

    .line 294
    :cond_10
    :goto_9
    move v1, v4

    .line 295
    :cond_11
    if-eqz v1, :cond_12

    .line 296
    .line 297
    sget-object v5, Ln13;->a:Ln13;

    .line 298
    .line 299
    :goto_a
    return-object v5

    .line 300
    :cond_12
    new-instance p1, Lc;

    .line 301
    .line 302
    invoke-direct {p1, p0}, Lc;-><init>(Ljt0;)V

    .line 303
    .line 304
    .line 305
    throw p1

    .line 306
    :pswitch_2
    check-cast p1, Lcv;

    .line 307
    .line 308
    instance-of p2, p1, Lhv;

    .line 309
    .line 310
    if-eqz p2, :cond_14

    .line 311
    .line 312
    iget-object p0, p0, Lnn;->X:Ljava/lang/Object;

    .line 313
    .line 314
    check-cast p0, Lpc2;

    .line 315
    .line 316
    iget-object p0, p0, Lpc2;->W:Ljava/lang/Object;

    .line 317
    .line 318
    check-cast p0, Lhz;

    .line 319
    .line 320
    check-cast p1, Lhv;

    .line 321
    .line 322
    iget-object p1, p1, Lhv;->a:Lzr;

    .line 323
    .line 324
    iget-object p2, p0, Lhz;->k:Ljava/lang/Object;

    .line 325
    .line 326
    monitor-enter p2

    .line 327
    :try_start_0
    iget-object v0, p0, Lhz;->u:Ldz;

    .line 328
    .line 329
    sget-object v2, Ldz;->Z:Ldz;

    .line 330
    .line 331
    if-eq v0, v2, :cond_13

    .line 332
    .line 333
    sget-object v2, Ldz;->a0:Ldz;

    .line 334
    .line 335
    if-eq v0, v2, :cond_13

    .line 336
    .line 337
    iput-object p1, p0, Lhz;->q:Lzr;

    .line 338
    .line 339
    iget-object p1, p0, Lhz;->i:Lp70;

    .line 340
    .line 341
    new-instance v0, Lez;

    .line 342
    .line 343
    invoke-direct {v0, p0, v5, v1}, Lez;-><init>(Lhz;Lq60;B)V

    .line 344
    .line 345
    .line 346
    const/4 p0, 0x3

    .line 347
    invoke-static {p1, v5, v5, v0, p0}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 348
    .line 349
    .line 350
    :cond_13
    monitor-exit p2

    .line 351
    goto/16 :goto_c

    .line 352
    .line 353
    :catchall_0
    move-exception p0

    .line 354
    monitor-exit p2

    .line 355
    throw p0

    .line 356
    :cond_14
    instance-of p2, p1, Lgv;

    .line 357
    .line 358
    if-eqz p2, :cond_15

    .line 359
    .line 360
    iget-object p0, p0, Lnn;->X:Ljava/lang/Object;

    .line 361
    .line 362
    check-cast p0, Lpc2;

    .line 363
    .line 364
    iget-object p0, p0, Lpc2;->W:Ljava/lang/Object;

    .line 365
    .line 366
    check-cast p0, Lhz;

    .line 367
    .line 368
    invoke-virtual {p0}, Lhz;->n()V

    .line 369
    .line 370
    .line 371
    goto/16 :goto_c

    .line 372
    .line 373
    :cond_15
    instance-of p2, p1, Lfv;

    .line 374
    .line 375
    if-eqz p2, :cond_1a

    .line 376
    .line 377
    iget-object p2, p0, Lnn;->X:Ljava/lang/Object;

    .line 378
    .line 379
    check-cast p2, Lpc2;

    .line 380
    .line 381
    iget-object p2, p2, Lpc2;->W:Ljava/lang/Object;

    .line 382
    .line 383
    check-cast p2, Lhz;

    .line 384
    .line 385
    invoke-virtual {p2}, Lhz;->n()V

    .line 386
    .line 387
    .line 388
    iget-object p0, p0, Lnn;->Y:Ljava/lang/Object;

    .line 389
    .line 390
    check-cast p0, Lao;

    .line 391
    .line 392
    check-cast p1, Lfv;

    .line 393
    .line 394
    iget-object p2, p0, Lao;->r:Ljava/lang/Object;

    .line 395
    .line 396
    monitor-enter p2

    .line 397
    :try_start_1
    invoke-virtual {p0}, Lao;->c()Z

    .line 398
    .line 399
    .line 400
    move-result v0

    .line 401
    if-nez v0, :cond_19

    .line 402
    .line 403
    iget-object p1, p1, Lfv;->i:Lbs;

    .line 404
    .line 405
    if-eqz p1, :cond_18

    .line 406
    .line 407
    iput-object p1, p0, Lao;->v:Lbs;

    .line 408
    .line 409
    iget p1, p1, Lbs;->a:I

    .line 410
    .line 411
    const/4 v0, 0x6

    .line 412
    if-eq p1, v0, :cond_16

    .line 413
    .line 414
    if-eq p1, v4, :cond_16

    .line 415
    .line 416
    if-ne p1, v3, :cond_17

    .line 417
    .line 418
    :cond_16
    sget-object p1, Lrr;->c:Lrr;

    .line 419
    .line 420
    iput-object p1, p0, Lao;->t:Lgx3;

    .line 421
    .line 422
    const-string p1, "CXCP"

    .line 423
    .line 424
    new-instance v0, Ljava/lang/StringBuilder;

    .line 425
    .line 426
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 427
    .line 428
    .line 429
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 430
    .line 431
    .line 432
    const-string v1, " is disconnected"

    .line 433
    .line 434
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 435
    .line 436
    .line 437
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 438
    .line 439
    .line 440
    move-result-object v0

    .line 441
    invoke-static {p1, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 442
    .line 443
    .line 444
    goto :goto_b

    .line 445
    :cond_17
    sget-object v0, Lrr;->d:Lrr;

    .line 446
    .line 447
    iput-object v0, p0, Lao;->t:Lgx3;

    .line 448
    .line 449
    const-string v0, "CXCP"

    .line 450
    .line 451
    invoke-static {p1}, Lbs;->a(I)Ljava/lang/String;

    .line 452
    .line 453
    .line 454
    move-result-object p1

    .line 455
    new-instance v1, Ljava/lang/StringBuilder;

    .line 456
    .line 457
    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    .line 458
    .line 459
    .line 460
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 461
    .line 462
    .line 463
    const-string v2, " encountered error: "

    .line 464
    .line 465
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 466
    .line 467
    .line 468
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 469
    .line 470
    .line 471
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 472
    .line 473
    .line 474
    move-result-object p1

    .line 475
    invoke-static {v0, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 476
    .line 477
    .line 478
    goto :goto_b

    .line 479
    :cond_18
    sget-object p1, Lrr;->f:Lrr;

    .line 480
    .line 481
    iput-object p1, p0, Lao;->t:Lgx3;

    .line 482
    .line 483
    :goto_b
    iget-object p1, p0, Lao;->m:Lus2;

    .line 484
    .line 485
    invoke-virtual {p1}, Lus2;->h()V

    .line 486
    .line 487
    .line 488
    invoke-virtual {p0}, Lao;->g()V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 489
    .line 490
    .line 491
    :cond_19
    monitor-exit p2

    .line 492
    goto :goto_c

    .line 493
    :catchall_1
    move-exception p0

    .line 494
    monitor-exit p2

    .line 495
    throw p0

    .line 496
    :cond_1a
    :goto_c
    sget-object p0, Ln13;->a:Ln13;

    .line 497
    .line 498
    return-object p0

    .line 499
    :pswitch_3
    check-cast p1, Lws;

    .line 500
    .line 501
    iget-object p1, p1, Lws;->a:Ljava/lang/String;

    .line 502
    .line 503
    sget-object p2, Ln13;->a:Ln13;

    .line 504
    .line 505
    iget-object v0, p0, Lnn;->X:Ljava/lang/Object;

    .line 506
    .line 507
    check-cast v0, Ljava/lang/String;

    .line 508
    .line 509
    invoke-static {p1, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 510
    .line 511
    .line 512
    move-result v0

    .line 513
    if-eqz v0, :cond_1b

    .line 514
    .line 515
    const-string v0, "CXCP"

    .line 516
    .line 517
    invoke-static {p1}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 518
    .line 519
    .line 520
    move-result-object p1

    .line 521
    const-string v1, " has become available! Notifying listeners..."

    .line 522
    .line 523
    invoke-virtual {p1, v1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 524
    .line 525
    .line 526
    move-result-object p1

    .line 527
    invoke-static {v0, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 528
    .line 529
    .line 530
    iget-object p0, p0, Lnn;->Y:Ljava/lang/Object;

    .line 531
    .line 532
    check-cast p0, Lsn;

    .line 533
    .line 534
    iget-object p0, p0, Lsn;->X:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 535
    .line 536
    invoke-virtual {p0}, Ljava/util/concurrent/CopyOnWriteArrayList;->iterator()Ljava/util/Iterator;

    .line 537
    .line 538
    .line 539
    move-result-object p0

    .line 540
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 541
    .line 542
    .line 543
    :goto_d
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 544
    .line 545
    .line 546
    move-result p1

    .line 547
    if-eqz p1, :cond_1b

    .line 548
    .line 549
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 550
    .line 551
    .line 552
    move-result-object p1

    .line 553
    check-cast p1, Lp30;

    .line 554
    .line 555
    invoke-virtual {p1, p2}, Loh1;->T(Ljava/lang/Object;)Z

    .line 556
    .line 557
    .line 558
    goto :goto_d

    .line 559
    :cond_1b
    return-object p2

    .line 560
    nop

    .line 561
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
