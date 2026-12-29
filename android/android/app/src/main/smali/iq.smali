.class public final synthetic Liq;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;

.field public final synthetic Y:Ljava/lang/Object;

.field public final synthetic Z:Ljava/lang/Object;

.field public final synthetic a0:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p5, p0, Liq;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Liq;->X:Ljava/lang/Object;

    .line 4
    .line 5
    iput-object p2, p0, Liq;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    iput-object p3, p0, Liq;->Z:Ljava/lang/Object;

    .line 8
    .line 9
    iput-object p4, p0, Liq;->a0:Ljava/lang/Object;

    .line 10
    .line 11
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 12
    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 13

    .line 1
    iget-byte v0, p0, Liq;->W:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    packed-switch v0, :pswitch_data_0

    .line 5
    .line 6
    .line 7
    iget-object v0, p0, Liq;->X:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast v0, Lqw2;

    .line 10
    .line 11
    iget-object v2, p0, Liq;->Y:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast v2, Landroid/view/Surface;

    .line 14
    .line 15
    iget-object v3, p0, Liq;->Z:Ljava/lang/Object;

    .line 16
    .line 17
    check-cast v3, Lfn;

    .line 18
    .line 19
    iget-object p0, p0, Liq;->a0:Ljava/lang/Object;

    .line 20
    .line 21
    check-cast p0, Lct2;

    .line 22
    .line 23
    const-string v4, "TextureViewImpl"

    .line 24
    .line 25
    const-string v5, "Safe to release surface."

    .line 26
    .line 27
    invoke-static {v4, v5}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 28
    .line 29
    .line 30
    iget-object v4, v0, Lqw2;->l:Lu80;

    .line 31
    .line 32
    if-eqz v4, :cond_0

    .line 33
    .line 34
    invoke-virtual {v4}, Lu80;->b()V

    .line 35
    .line 36
    .line 37
    iput-object v1, v0, Lqw2;->l:Lu80;

    .line 38
    .line 39
    :cond_0
    invoke-virtual {v2}, Landroid/view/Surface;->release()V

    .line 40
    .line 41
    .line 42
    iget-object v2, v0, Lqw2;->g:Lfn;

    .line 43
    .line 44
    if-ne v2, v3, :cond_1

    .line 45
    .line 46
    iput-object v1, v0, Lqw2;->g:Lfn;

    .line 47
    .line 48
    :cond_1
    iget-object v2, v0, Lqw2;->h:Lct2;

    .line 49
    .line 50
    if-ne v2, p0, :cond_2

    .line 51
    .line 52
    iput-object v1, v0, Lqw2;->h:Lct2;

    .line 53
    .line 54
    :cond_2
    return-void

    .line 55
    :pswitch_0
    iget-object v0, p0, Liq;->X:Ljava/lang/Object;

    .line 56
    .line 57
    check-cast v0, Lmc2;

    .line 58
    .line 59
    iget-object v1, p0, Liq;->Y:Ljava/lang/Object;

    .line 60
    .line 61
    check-cast v1, Landroid/content/Context;

    .line 62
    .line 63
    iget-object v2, p0, Liq;->Z:Ljava/lang/Object;

    .line 64
    .line 65
    check-cast v2, Ljava/lang/String;

    .line 66
    .line 67
    iget-object p0, p0, Liq;->a0:Ljava/lang/Object;

    .line 68
    .line 69
    check-cast p0, Lpc2;

    .line 70
    .line 71
    invoke-static {v0, v1, v2, p0}, Lcom/dsh/mobile/SettledLogStore;->a(Lmc2;Landroid/content/Context;Ljava/lang/String;Lpc2;)V

    .line 72
    .line 73
    .line 74
    return-void

    .line 75
    :pswitch_1
    iget-object v0, p0, Liq;->X:Ljava/lang/Object;

    .line 76
    .line 77
    move-object v2, v0

    .line 78
    check-cast v2, Lbc2;

    .line 79
    .line 80
    iget-object v0, p0, Liq;->Y:Ljava/lang/Object;

    .line 81
    .line 82
    move-object v1, v0

    .line 83
    check-cast v1, Lct2;

    .line 84
    .line 85
    iget-object v0, p0, Liq;->Z:Ljava/lang/Object;

    .line 86
    .line 87
    move-object v4, v0

    .line 88
    check-cast v4, Lqp1;

    .line 89
    .line 90
    iget-object p0, p0, Liq;->a0:Ljava/lang/Object;

    .line 91
    .line 92
    move-object v7, p0

    .line 93
    check-cast v7, Ljx2;

    .line 94
    .line 95
    iget-object p0, v1, Lct2;->h:Lfn;

    .line 96
    .line 97
    iget-object p0, p0, Lfn;->X:Len;

    .line 98
    .line 99
    invoke-virtual {p0}, Ln0;->isDone()Z

    .line 100
    .line 101
    .line 102
    move-result p0

    .line 103
    if-nez p0, :cond_8

    .line 104
    .line 105
    iget-object p0, v2, Lbc2;->g:Ldc2;

    .line 106
    .line 107
    iget-object p0, p0, Ldc2;->g0:Lt53;

    .line 108
    .line 109
    iget v0, p0, Lt53;->g:I

    .line 110
    .line 111
    invoke-static {v0}, Lc70;->w(I)I

    .line 112
    .line 113
    .line 114
    move-result v0

    .line 115
    const/4 v3, 0x1

    .line 116
    const/4 v12, 0x2

    .line 117
    if-eqz v0, :cond_4

    .line 118
    .line 119
    if-eq v0, v3, :cond_3

    .line 120
    .line 121
    if-eq v0, v12, :cond_4

    .line 122
    .line 123
    const/4 v5, 0x3

    .line 124
    if-eq v0, v5, :cond_3

    .line 125
    .line 126
    const/4 v5, 0x4

    .line 127
    if-eq v0, v5, :cond_4

    .line 128
    .line 129
    iget p0, p0, Lt53;->g:I

    .line 130
    .line 131
    invoke-static {p0}, Les2;->x(I)Ljava/lang/String;

    .line 132
    .line 133
    .line 134
    move-result-object p0

    .line 135
    const-string v0, " is not handled"

    .line 136
    .line 137
    const-string v1, "State "

    .line 138
    .line 139
    invoke-static {p0, v0, v1}, Lp42;->q(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 140
    .line 141
    .line 142
    goto/16 :goto_5

    .line 143
    .line 144
    :cond_3
    iget-object p0, p0, Lt53;->f:Lct2;

    .line 145
    .line 146
    if-ne p0, v1, :cond_4

    .line 147
    .line 148
    iget-object p0, v2, Lbc2;->g:Ldc2;

    .line 149
    .line 150
    invoke-virtual {p0}, Ldc2;->M()Z

    .line 151
    .line 152
    .line 153
    move-result p0

    .line 154
    if-eqz p0, :cond_8

    .line 155
    .line 156
    :cond_4
    move p0, v3

    .line 157
    new-instance v3, Lt53;

    .line 158
    .line 159
    iget-object v0, v2, Lbc2;->g:Ldc2;

    .line 160
    .line 161
    iget-object v5, v0, Ldc2;->e:Lp42;

    .line 162
    .line 163
    iget-object v6, v0, Ldc2;->d:Lzj2;

    .line 164
    .line 165
    iget-object v0, v0, Ldc2;->c:Ljava/util/concurrent/Executor;

    .line 166
    .line 167
    invoke-direct {v3, v5, v6, v0}, Lt53;-><init>(Lp42;Lzj2;Ljava/util/concurrent/Executor;)V

    .line 168
    .line 169
    .line 170
    iget-object v0, v2, Lbc2;->g:Ldc2;

    .line 171
    .line 172
    iget-object v0, v0, Ldc2;->H:Lfu1;

    .line 173
    .line 174
    invoke-static {v0}, Ldc2;->p(Lfu1;)Ljava/lang/Object;

    .line 175
    .line 176
    .line 177
    move-result-object v0

    .line 178
    check-cast v0, Lfq1;

    .line 179
    .line 180
    iget-object v10, v1, Lct2;->c:Lzi0;

    .line 181
    .line 182
    iget-object v5, v4, Lqp1;->b:Lu53;

    .line 183
    .line 184
    iget-object v8, v0, Lfq1;->a:Ld63;

    .line 185
    .line 186
    iget-object v9, v1, Lct2;->b:Landroid/util/Size;

    .line 187
    .line 188
    iget-object v11, v1, Lct2;->d:Landroid/util/Range;

    .line 189
    .line 190
    sget-object v0, Lm53;->a:Ljava/util/LinkedHashMap;

    .line 191
    .line 192
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 193
    .line 194
    .line 195
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 196
    .line 197
    .line 198
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 199
    .line 200
    .line 201
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 202
    .line 203
    .line 204
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 205
    .line 206
    .line 207
    iget-object v0, v5, Lu53;->b:Lje;

    .line 208
    .line 209
    if-eqz v0, :cond_5

    .line 210
    .line 211
    new-instance v6, Ljy2;

    .line 212
    .line 213
    iget-object v5, v5, Lu53;->a:Ljava/lang/String;

    .line 214
    .line 215
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 216
    .line 217
    .line 218
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 219
    .line 220
    .line 221
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 222
    .line 223
    .line 224
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 225
    .line 226
    .line 227
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 228
    .line 229
    .line 230
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 231
    .line 232
    .line 233
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 234
    .line 235
    .line 236
    invoke-direct {v6}, Ljava/lang/Object;-><init>()V

    .line 237
    .line 238
    .line 239
    iput-object v5, v6, Ljy2;->W:Ljava/lang/Object;

    .line 240
    .line 241
    iput-object v7, v6, Ljy2;->X:Ljava/lang/Object;

    .line 242
    .line 243
    iput-object v8, v6, Ljy2;->Y:Ljava/lang/Object;

    .line 244
    .line 245
    iput-object v9, v6, Ljy2;->Z:Ljava/lang/Object;

    .line 246
    .line 247
    iput-object v0, v6, Ljy2;->a0:Ljava/lang/Object;

    .line 248
    .line 249
    iput-object v10, v6, Ljy2;->b0:Ljava/lang/Object;

    .line 250
    .line 251
    iput-object v11, v6, Ljy2;->c0:Ljava/lang/Object;

    .line 252
    .line 253
    goto :goto_0

    .line 254
    :cond_5
    move-object v0, v5

    .line 255
    new-instance v5, Lo53;

    .line 256
    .line 257
    iget-object v6, v0, Lu53;->a:Ljava/lang/String;

    .line 258
    .line 259
    invoke-direct/range {v5 .. v11}, Lo53;-><init>(Ljava/lang/String;Ljx2;Ld63;Landroid/util/Size;Lzi0;Landroid/util/Range;)V

    .line 260
    .line 261
    .line 262
    move-object v6, v5

    .line 263
    :goto_0
    invoke-interface {v6}, Lkr2;->get()Ljava/lang/Object;

    .line 264
    .line 265
    .line 266
    move-result-object v0

    .line 267
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 268
    .line 269
    .line 270
    check-cast v0, Lbg;

    .line 271
    .line 272
    iget-object v5, v2, Lbc2;->g:Ldc2;

    .line 273
    .line 274
    iget-boolean v5, v5, Ldc2;->o0:Z

    .line 275
    .line 276
    iget-object v6, v0, Lbg;->f:Lcg;

    .line 277
    .line 278
    sget-object v7, Lcg;->d:Lcg;

    .line 279
    .line 280
    invoke-static {v6, v7}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 281
    .line 282
    .line 283
    move-result v6

    .line 284
    if-eqz v6, :cond_6

    .line 285
    .line 286
    const-class v6, Landroidx/camera/video/internal/compat/quirk/MediaCodecDefaultDataSpaceQuirk;

    .line 287
    .line 288
    sget-object v7, Lve0;->a:Lf82;

    .line 289
    .line 290
    invoke-virtual {v7, v6}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 291
    .line 292
    .line 293
    move-result-object v6

    .line 294
    check-cast v6, Landroidx/camera/video/internal/compat/quirk/MediaCodecDefaultDataSpaceQuirk;

    .line 295
    .line 296
    if-eqz v5, :cond_6

    .line 297
    .line 298
    if-eqz v6, :cond_6

    .line 299
    .line 300
    sget-object v5, Lcg;->f:Lcg;

    .line 301
    .line 302
    new-instance v6, Lag;

    .line 303
    .line 304
    invoke-direct {v6}, Ljava/lang/Object;-><init>()V

    .line 305
    .line 306
    .line 307
    iget-object v7, v0, Lbg;->a:Ljava/lang/String;

    .line 308
    .line 309
    iput-object v7, v6, Lag;->a:Ljava/lang/Object;

    .line 310
    .line 311
    iget v7, v0, Lbg;->b:I

    .line 312
    .line 313
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 314
    .line 315
    .line 316
    move-result-object v7

    .line 317
    iput-object v7, v6, Lag;->b:Ljava/lang/Object;

    .line 318
    .line 319
    iget-object v7, v0, Lbg;->c:Ljx2;

    .line 320
    .line 321
    iput-object v7, v6, Lag;->h:Ljava/lang/Object;

    .line 322
    .line 323
    iget-object v7, v0, Lbg;->d:Landroid/util/Size;

    .line 324
    .line 325
    iput-object v7, v6, Lag;->i:Ljava/lang/Object;

    .line 326
    .line 327
    iget v7, v0, Lbg;->e:I

    .line 328
    .line 329
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 330
    .line 331
    .line 332
    move-result-object v7

    .line 333
    iput-object v7, v6, Lag;->c:Ljava/lang/Object;

    .line 334
    .line 335
    iget-object v7, v0, Lbg;->f:Lcg;

    .line 336
    .line 337
    iput-object v7, v6, Lag;->j:Ljava/lang/Object;

    .line 338
    .line 339
    iget v7, v0, Lbg;->g:I

    .line 340
    .line 341
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 342
    .line 343
    .line 344
    move-result-object v7

    .line 345
    iput-object v7, v6, Lag;->d:Ljava/lang/Object;

    .line 346
    .line 347
    iget v7, v0, Lbg;->h:I

    .line 348
    .line 349
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 350
    .line 351
    .line 352
    move-result-object v7

    .line 353
    iput-object v7, v6, Lag;->e:Ljava/lang/Object;

    .line 354
    .line 355
    iget v7, v0, Lbg;->i:I

    .line 356
    .line 357
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 358
    .line 359
    .line 360
    move-result-object v7

    .line 361
    iput-object v7, v6, Lag;->f:Ljava/lang/Object;

    .line 362
    .line 363
    iget v0, v0, Lbg;->j:I

    .line 364
    .line 365
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 366
    .line 367
    .line 368
    move-result-object v0

    .line 369
    iput-object v0, v6, Lag;->g:Ljava/lang/Object;

    .line 370
    .line 371
    iput-object v5, v6, Lag;->j:Ljava/lang/Object;

    .line 372
    .line 373
    invoke-virtual {v6}, Lag;->a()Lbg;

    .line 374
    .line 375
    .line 376
    move-result-object v0

    .line 377
    :cond_6
    move-object v5, v0

    .line 378
    iget-object v0, v2, Lbc2;->g:Ldc2;

    .line 379
    .line 380
    iput-object v5, v0, Ldc2;->h0:Lbg;

    .line 381
    .line 382
    iget v0, v3, Lt53;->g:I

    .line 383
    .line 384
    invoke-static {v0}, Lc70;->w(I)I

    .line 385
    .line 386
    .line 387
    move-result v0

    .line 388
    if-eqz v0, :cond_7

    .line 389
    .line 390
    new-instance v0, Ljava/lang/IllegalStateException;

    .line 391
    .line 392
    iget v1, v3, Lt53;->g:I

    .line 393
    .line 394
    invoke-static {v1}, Les2;->x(I)Ljava/lang/String;

    .line 395
    .line 396
    .line 397
    move-result-object v1

    .line 398
    const-string v5, "configure() shouldn\'t be called in "

    .line 399
    .line 400
    invoke-virtual {v5, v1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 401
    .line 402
    .line 403
    move-result-object v1

    .line 404
    invoke-direct {v0, v1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 405
    .line 406
    .line 407
    new-instance v1, Lud1;

    .line 408
    .line 409
    invoke-direct {v1, v0, p0}, Lud1;-><init>(Ljava/lang/Object;B)V

    .line 410
    .line 411
    .line 412
    :goto_1
    move-object p0, v1

    .line 413
    goto/16 :goto_4

    .line 414
    .line 415
    :cond_7
    iput v12, v3, Lt53;->g:I

    .line 416
    .line 417
    iput-object v1, v3, Lt53;->f:Lct2;

    .line 418
    .line 419
    new-instance p0, Ljava/lang/StringBuilder;

    .line 420
    .line 421
    const-string v0, "Create VideoEncoderSession: "

    .line 422
    .line 423
    invoke-direct {p0, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 424
    .line 425
    .line 426
    invoke-virtual {p0, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 427
    .line 428
    .line 429
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 430
    .line 431
    .line 432
    move-result-object p0

    .line 433
    const-string v0, "VideoEncoderSession"

    .line 434
    .line 435
    invoke-static {v0, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 436
    .line 437
    .line 438
    new-instance p0, Lcn;

    .line 439
    .line 440
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 441
    .line 442
    .line 443
    new-instance v0, Lhe2;

    .line 444
    .line 445
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 446
    .line 447
    .line 448
    iput-object v0, p0, Lcn;->c:Lhe2;

    .line 449
    .line 450
    new-instance v6, Lfn;

    .line 451
    .line 452
    invoke-direct {v6, p0}, Lfn;-><init>(Lcn;)V

    .line 453
    .line 454
    .line 455
    iput-object v6, p0, Lcn;->b:Lfn;

    .line 456
    .line 457
    const-class v7, Lc70;

    .line 458
    .line 459
    iput-object v7, p0, Lcn;->a:Ljava/lang/Object;

    .line 460
    .line 461
    :try_start_0
    iput-object p0, v3, Lt53;->i:Lcn;

    .line 462
    .line 463
    new-instance v0, Ljava/lang/StringBuilder;

    .line 464
    .line 465
    const-string v8, "ReleasedFuture "

    .line 466
    .line 467
    invoke-direct {v0, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 468
    .line 469
    .line 470
    invoke-virtual {v0, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 471
    .line 472
    .line 473
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 474
    .line 475
    .line 476
    move-result-object v0

    .line 477
    iput-object v0, p0, Lcn;->a:Ljava/lang/Object;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 478
    .line 479
    goto :goto_2

    .line 480
    :catch_0
    move-exception v0

    .line 481
    move-object p0, v0

    .line 482
    invoke-virtual {v6, p0}, Lfn;->b(Ljava/lang/Throwable;)Z

    .line 483
    .line 484
    .line 485
    :goto_2
    iput-object v6, v3, Lt53;->h:Lom1;

    .line 486
    .line 487
    new-instance p0, Lcn;

    .line 488
    .line 489
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 490
    .line 491
    .line 492
    new-instance v0, Lhe2;

    .line 493
    .line 494
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 495
    .line 496
    .line 497
    iput-object v0, p0, Lcn;->c:Lhe2;

    .line 498
    .line 499
    new-instance v6, Lfn;

    .line 500
    .line 501
    invoke-direct {v6, p0}, Lfn;-><init>(Lcn;)V

    .line 502
    .line 503
    .line 504
    iput-object v6, p0, Lcn;->b:Lfn;

    .line 505
    .line 506
    iput-object v7, p0, Lcn;->a:Ljava/lang/Object;

    .line 507
    .line 508
    :try_start_1
    iput-object p0, v3, Lt53;->k:Lcn;

    .line 509
    .line 510
    new-instance v0, Ljava/lang/StringBuilder;

    .line 511
    .line 512
    const-string v7, "ReadyToReleaseFuture "

    .line 513
    .line 514
    invoke-direct {v0, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 515
    .line 516
    .line 517
    invoke-virtual {v0, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 518
    .line 519
    .line 520
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 521
    .line 522
    .line 523
    move-result-object v0

    .line 524
    iput-object v0, p0, Lcn;->a:Ljava/lang/Object;
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 525
    .line 526
    goto :goto_3

    .line 527
    :catch_1
    move-exception v0

    .line 528
    move-object p0, v0

    .line 529
    invoke-virtual {v6, p0}, Lfn;->b(Ljava/lang/Throwable;)Z

    .line 530
    .line 531
    .line 532
    :goto_3
    iput-object v6, v3, Lt53;->j:Lom1;

    .line 533
    .line 534
    new-instance p0, Lu80;

    .line 535
    .line 536
    invoke-direct {p0, v3, v1, v5}, Lu80;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)V

    .line 537
    .line 538
    .line 539
    invoke-static {p0}, Lkw3;->a(Ldn;)Lfn;

    .line 540
    .line 541
    .line 542
    move-result-object p0

    .line 543
    new-instance v0, Ls53;

    .line 544
    .line 545
    const/4 v1, 0x0

    .line 546
    invoke-direct {v0, v3, v1}, Ls53;-><init>(Ljava/lang/Object;B)V

    .line 547
    .line 548
    .line 549
    iget-object v1, v3, Lt53;->b:Lzj2;

    .line 550
    .line 551
    invoke-static {p0, v0, v1}, Lxf2;->a(Lom1;Ltz0;Ljava/util/concurrent/Executor;)V

    .line 552
    .line 553
    .line 554
    invoke-static {p0}, Lxf2;->f(Lom1;)Lom1;

    .line 555
    .line 556
    .line 557
    move-result-object v1

    .line 558
    goto/16 :goto_1

    .line 559
    .line 560
    :goto_4
    iget-object v0, v2, Lbc2;->g:Ldc2;

    .line 561
    .line 562
    iput-object v3, v0, Ldc2;->g0:Lt53;

    .line 563
    .line 564
    new-instance v1, Lag3;

    .line 565
    .line 566
    const/16 v5, 0x1b

    .line 567
    .line 568
    const/4 v6, 0x0

    .line 569
    invoke-direct/range {v1 .. v6}, Lag3;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;BZ)V

    .line 570
    .line 571
    .line 572
    iget-object v0, v0, Ldc2;->d:Lzj2;

    .line 573
    .line 574
    invoke-static {p0, v1, v0}, Lxf2;->a(Lom1;Ltz0;Ljava/util/concurrent/Executor;)V

    .line 575
    .line 576
    .line 577
    goto :goto_5

    .line 578
    :cond_8
    new-instance p0, Ljava/lang/StringBuilder;

    .line 579
    .line 580
    const-string v0, "Ignore the SurfaceRequest "

    .line 581
    .line 582
    invoke-direct {p0, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 583
    .line 584
    .line 585
    invoke-virtual {p0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 586
    .line 587
    .line 588
    const-string v0, " isServiced: "

    .line 589
    .line 590
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 591
    .line 592
    .line 593
    iget-object v0, v1, Lct2;->h:Lfn;

    .line 594
    .line 595
    iget-object v0, v0, Lfn;->X:Len;

    .line 596
    .line 597
    invoke-virtual {v0}, Ln0;->isDone()Z

    .line 598
    .line 599
    .line 600
    move-result v0

    .line 601
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 602
    .line 603
    .line 604
    const-string v0, " VideoEncoderSession: "

    .line 605
    .line 606
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 607
    .line 608
    .line 609
    iget-object v0, v2, Lbc2;->g:Ldc2;

    .line 610
    .line 611
    iget-object v0, v0, Ldc2;->g0:Lt53;

    .line 612
    .line 613
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 614
    .line 615
    .line 616
    const-string v0, " is already configured and the active recording does not need to be retained."

    .line 617
    .line 618
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 619
    .line 620
    .line 621
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 622
    .line 623
    .line 624
    move-result-object p0

    .line 625
    const-string v0, "Recorder"

    .line 626
    .line 627
    invoke-static {v0, p0}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 628
    .line 629
    .line 630
    :goto_5
    return-void

    .line 631
    :pswitch_2
    iget-object v0, p0, Liq;->X:Ljava/lang/Object;

    .line 632
    .line 633
    check-cast v0, Ljava/lang/String;

    .line 634
    .line 635
    iget-object v1, p0, Liq;->Y:Ljava/lang/Object;

    .line 636
    .line 637
    check-cast v1, Ljava/lang/String;

    .line 638
    .line 639
    iget-object v2, p0, Liq;->Z:Ljava/lang/Object;

    .line 640
    .line 641
    check-cast v2, Ljava/lang/String;

    .line 642
    .line 643
    iget-object p0, p0, Liq;->a0:Ljava/lang/Object;

    .line 644
    .line 645
    check-cast p0, Lcom/facebook/react/bridge/Promise;

    .line 646
    .line 647
    invoke-static {v0, v1, v2, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->n(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 648
    .line 649
    .line 650
    return-void

    .line 651
    :pswitch_3
    iget-object v0, p0, Liq;->X:Ljava/lang/Object;

    .line 652
    .line 653
    check-cast v0, Ljava/lang/String;

    .line 654
    .line 655
    iget-object v1, p0, Liq;->Y:Ljava/lang/Object;

    .line 656
    .line 657
    check-cast v1, Ljava/lang/String;

    .line 658
    .line 659
    iget-object v2, p0, Liq;->Z:Ljava/lang/Object;

    .line 660
    .line 661
    check-cast v2, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$ScaleOptions;

    .line 662
    .line 663
    iget-object p0, p0, Liq;->a0:Ljava/lang/Object;

    .line 664
    .line 665
    check-cast p0, Lcom/facebook/react/bridge/Promise;

    .line 666
    .line 667
    invoke-static {v0, v1, v2, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->c(Ljava/lang/String;Ljava/lang/String;Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$ScaleOptions;Lcom/facebook/react/bridge/Promise;)V

    .line 668
    .line 669
    .line 670
    return-void

    .line 671
    :pswitch_4
    iget-object v0, p0, Liq;->X:Ljava/lang/Object;

    .line 672
    .line 673
    check-cast v0, Ljava/util/Map;

    .line 674
    .line 675
    iget-object v1, p0, Liq;->Y:Ljava/lang/Object;

    .line 676
    .line 677
    check-cast v1, Landroid/view/View;

    .line 678
    .line 679
    iget-object v2, p0, Liq;->Z:Ljava/lang/Object;

    .line 680
    .line 681
    check-cast v2, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;

    .line 682
    .line 683
    iget-object p0, p0, Liq;->a0:Ljava/lang/Object;

    .line 684
    .line 685
    check-cast p0, Landroid/view/View;

    .line 686
    .line 687
    invoke-static {v0, v1, v2, p0}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->g(Ljava/util/Map;Landroid/view/View;Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;Landroid/view/View;)V

    .line 688
    .line 689
    .line 690
    return-void

    .line 691
    :pswitch_5
    iget-object v0, p0, Liq;->X:Ljava/lang/Object;

    .line 692
    .line 693
    check-cast v0, Lpc2;

    .line 694
    .line 695
    iget-object v1, p0, Liq;->Y:Ljava/lang/Object;

    .line 696
    .line 697
    check-cast v1, Lcom/dsh/mobile/ApplicationRuntime;

    .line 698
    .line 699
    iget-object v2, p0, Liq;->Z:Ljava/lang/Object;

    .line 700
    .line 701
    check-cast v2, Ljava/io/File;

    .line 702
    .line 703
    iget-object p0, p0, Liq;->a0:Ljava/lang/Object;

    .line 704
    .line 705
    check-cast p0, Lpc2;

    .line 706
    .line 707
    invoke-static {v0, v1, v2, p0}, Lcom/dsh/mobile/ApplicationRuntime;->a(Lpc2;Lcom/dsh/mobile/ApplicationRuntime;Ljava/io/File;Lpc2;)V

    .line 708
    .line 709
    .line 710
    return-void

    .line 711
    :pswitch_6
    iget-object v0, p0, Liq;->X:Ljava/lang/Object;

    .line 712
    .line 713
    check-cast v0, Lcom/facebook/react/modules/camera/ImageStoreManager;

    .line 714
    .line 715
    iget-object v1, p0, Liq;->Y:Ljava/lang/Object;

    .line 716
    .line 717
    check-cast v1, Ljava/lang/String;

    .line 718
    .line 719
    iget-object v2, p0, Liq;->Z:Ljava/lang/Object;

    .line 720
    .line 721
    check-cast v2, Lcom/facebook/react/bridge/Callback;

    .line 722
    .line 723
    iget-object p0, p0, Liq;->a0:Ljava/lang/Object;

    .line 724
    .line 725
    check-cast p0, Lcom/facebook/react/bridge/Callback;

    .line 726
    .line 727
    invoke-static {v0, v1, v2, p0}, Lcom/facebook/react/modules/camera/ImageStoreManager;->a(Lcom/facebook/react/modules/camera/ImageStoreManager;Ljava/lang/String;Lcom/facebook/react/bridge/Callback;Lcom/facebook/react/bridge/Callback;)V

    .line 728
    .line 729
    .line 730
    return-void

    .line 731
    :pswitch_7
    iget-object v0, p0, Liq;->X:Ljava/lang/Object;

    .line 732
    .line 733
    move-object v3, v0

    .line 734
    check-cast v3, Lac1;

    .line 735
    .line 736
    iget-object v0, p0, Liq;->Y:Ljava/lang/Object;

    .line 737
    .line 738
    move-object v4, v0

    .line 739
    check-cast v4, Ltl0;

    .line 740
    .line 741
    iget-object v0, p0, Liq;->Z:Ljava/lang/Object;

    .line 742
    .line 743
    move-object v5, v0

    .line 744
    check-cast v5, Ljava/util/concurrent/Executor;

    .line 745
    .line 746
    iget-object p0, p0, Liq;->a0:Ljava/lang/Object;

    .line 747
    .line 748
    move-object v6, p0

    .line 749
    check-cast v6, Lsd0;

    .line 750
    .line 751
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 752
    .line 753
    .line 754
    move-result-object p0

    .line 755
    invoke-static {}, Landroid/os/Looper;->myLooper()Landroid/os/Looper;

    .line 756
    .line 757
    .line 758
    move-result-object v0

    .line 759
    if-eq p0, v0, :cond_9

    .line 760
    .line 761
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 762
    .line 763
    .line 764
    move-result-object p0

    .line 765
    new-instance v2, Liq;

    .line 766
    .line 767
    const/4 v7, 0x2

    .line 768
    invoke-direct/range {v2 .. v7}, Liq;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 769
    .line 770
    .line 771
    check-cast p0, Ly21;

    .line 772
    .line 773
    invoke-virtual {p0, v2}, Ly21;->execute(Ljava/lang/Runnable;)V

    .line 774
    .line 775
    .line 776
    goto :goto_6

    .line 777
    :cond_9
    invoke-virtual {v3, v5, v1, v6, v4}, Lac1;->P(Ljava/util/concurrent/Executor;Lrd0;Lsd0;Ltl0;)V

    .line 778
    .line 779
    .line 780
    :goto_6
    return-void

    .line 781
    :pswitch_8
    iget-object v0, p0, Liq;->X:Ljava/lang/Object;

    .line 782
    .line 783
    check-cast v0, Lgw;

    .line 784
    .line 785
    iget-object v1, p0, Liq;->Y:Ljava/lang/Object;

    .line 786
    .line 787
    check-cast v1, Landroid/hardware/camera2/CameraCaptureSession;

    .line 788
    .line 789
    iget-object v2, p0, Liq;->Z:Ljava/lang/Object;

    .line 790
    .line 791
    check-cast v2, Landroid/hardware/camera2/CaptureRequest;

    .line 792
    .line 793
    iget-object p0, p0, Liq;->a0:Ljava/lang/Object;

    .line 794
    .line 795
    check-cast p0, Landroid/hardware/camera2/CaptureFailure;

    .line 796
    .line 797
    iget-object v0, v0, Lgw;->a:Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;

    .line 798
    .line 799
    invoke-virtual {v0, v1, v2, p0}, Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;->onCaptureFailed(Landroid/hardware/camera2/CameraCaptureSession;Landroid/hardware/camera2/CaptureRequest;Landroid/hardware/camera2/CaptureFailure;)V

    .line 800
    .line 801
    .line 802
    return-void

    .line 803
    :pswitch_9
    iget-object v0, p0, Liq;->X:Ljava/lang/Object;

    .line 804
    .line 805
    check-cast v0, Lgw;

    .line 806
    .line 807
    iget-object v1, p0, Liq;->Y:Ljava/lang/Object;

    .line 808
    .line 809
    check-cast v1, Landroid/hardware/camera2/CameraCaptureSession;

    .line 810
    .line 811
    iget-object v2, p0, Liq;->Z:Ljava/lang/Object;

    .line 812
    .line 813
    check-cast v2, Landroid/hardware/camera2/CaptureRequest;

    .line 814
    .line 815
    iget-object p0, p0, Liq;->a0:Ljava/lang/Object;

    .line 816
    .line 817
    check-cast p0, Landroid/hardware/camera2/TotalCaptureResult;

    .line 818
    .line 819
    iget-object v0, v0, Lgw;->a:Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;

    .line 820
    .line 821
    invoke-virtual {v0, v1, v2, p0}, Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;->onCaptureCompleted(Landroid/hardware/camera2/CameraCaptureSession;Landroid/hardware/camera2/CaptureRequest;Landroid/hardware/camera2/TotalCaptureResult;)V

    .line 822
    .line 823
    .line 824
    return-void

    .line 825
    :pswitch_data_0
    .packed-switch 0x0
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
