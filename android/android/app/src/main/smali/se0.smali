.class public final synthetic Lse0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lz50;


# instance fields
.field public final synthetic a:B


# direct methods
.method public synthetic constructor <init>(B)V
    .locals 0

    .line 1
    iput-byte p1, p0, Lse0;->a:B

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method private final a(Ljava/lang/Object;)V
    .locals 14

    .line 1
    sget-object p0, Lwo2;->W:Lwo2;

    .line 2
    .line 3
    check-cast p1, Lc82;

    .line 4
    .line 5
    new-instance v0, Lf82;

    .line 6
    .line 7
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    new-instance v1, Ljava/util/ArrayList;

    .line 11
    .line 12
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 13
    .line 14
    .line 15
    sget v2, Landroidx/camera/camera2/compat/quirk/PixelJpegRSupportedQuirk;->b:I

    .line 16
    .line 17
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 18
    .line 19
    const/4 v3, 0x1

    .line 20
    const/4 v4, 0x0

    .line 21
    const/16 v5, 0x22

    .line 22
    .line 23
    if-lt v2, v5, :cond_3

    .line 24
    .line 25
    new-instance v6, Landroidx/camera/camera2/compat/quirk/PixelJpegRSupportedQuirk;

    .line 26
    .line 27
    sget-object v6, Landroidx/camera/core/internal/compat/quirk/BackportedFixQuirk;->a:Lxt2;

    .line 28
    .line 29
    invoke-virtual {v6}, Lxt2;->getValue()Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object v6

    .line 33
    check-cast v6, Lng;

    .line 34
    .line 35
    sget-object v7, Lak1;->a:Lzj1;

    .line 36
    .line 37
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 38
    .line 39
    .line 40
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 41
    .line 42
    .line 43
    iget-object v8, v7, Lzj1;->d:Lji1;

    .line 44
    .line 45
    invoke-virtual {v8}, Lji1;->invoke()Ljava/lang/Object;

    .line 46
    .line 47
    .line 48
    move-result-object v8

    .line 49
    check-cast v8, Ljava/lang/Boolean;

    .line 50
    .line 51
    invoke-virtual {v8}, Ljava/lang/Boolean;->booleanValue()Z

    .line 52
    .line 53
    .line 54
    move-result v8

    .line 55
    if-eqz v8, :cond_0

    .line 56
    .line 57
    iget-object v7, v7, Lzj1;->c:Ljava/util/Set;

    .line 58
    .line 59
    sget-object v8, Landroid/os/Build;->FINGERPRINT:Ljava/lang/String;

    .line 60
    .line 61
    invoke-interface {v7, v8}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 62
    .line 63
    .line 64
    move-result v7

    .line 65
    if-nez v7, :cond_1

    .line 66
    .line 67
    iget-object v6, v6, Lng;->a:Lsr2;

    .line 68
    .line 69
    iget-object v6, v6, Lsr2;->X:Ljava/lang/Object;

    .line 70
    .line 71
    check-cast v6, Lxt2;

    .line 72
    .line 73
    invoke-virtual {v6}, Lxt2;->getValue()Ljava/lang/Object;

    .line 74
    .line 75
    .line 76
    move-result-object v6

    .line 77
    check-cast v6, Ljava/util/Set;

    .line 78
    .line 79
    const/4 v7, 0x5

    .line 80
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 81
    .line 82
    .line 83
    move-result-object v7

    .line 84
    invoke-interface {v6, v7}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 85
    .line 86
    .line 87
    move-result v6

    .line 88
    if-nez v6, :cond_1

    .line 89
    .line 90
    sget-object p0, Lwo2;->Y:Lwo2;

    .line 91
    .line 92
    goto :goto_0

    .line 93
    :cond_0
    sget-object p0, Lwo2;->X:Lwo2;

    .line 94
    .line 95
    :cond_1
    :goto_0
    invoke-virtual {p0}, Ljava/lang/Enum;->ordinal()I

    .line 96
    .line 97
    .line 98
    move-result p0

    .line 99
    if-eqz p0, :cond_2

    .line 100
    .line 101
    if-eq p0, v3, :cond_3

    .line 102
    .line 103
    const/4 v6, 0x2

    .line 104
    if-eq p0, v6, :cond_3

    .line 105
    .line 106
    const/4 v6, 0x3

    .line 107
    if-eq p0, v6, :cond_2

    .line 108
    .line 109
    invoke-static {}, Lw41;->a()V

    .line 110
    .line 111
    .line 112
    return-void

    .line 113
    :cond_2
    move p0, v3

    .line 114
    goto :goto_1

    .line 115
    :cond_3
    move p0, v4

    .line 116
    :goto_1
    const-class v6, Landroidx/camera/camera2/compat/quirk/PixelJpegRSupportedQuirk;

    .line 117
    .line 118
    invoke-virtual {p1, v6, p0}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 119
    .line 120
    .line 121
    move-result p0

    .line 122
    if-eqz p0, :cond_4

    .line 123
    .line 124
    new-instance p0, Landroidx/camera/camera2/compat/quirk/PixelJpegRSupportedQuirk;

    .line 125
    .line 126
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 127
    .line 128
    .line 129
    invoke-virtual {v1, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 130
    .line 131
    .line 132
    :cond_4
    invoke-static {}, Ley3;->d()Z

    .line 133
    .line 134
    .line 135
    move-result p0

    .line 136
    const-string v6, "Vivo"

    .line 137
    .line 138
    if-nez p0, :cond_9

    .line 139
    .line 140
    const/16 p0, 0x1e

    .line 141
    .line 142
    if-gt p0, v2, :cond_5

    .line 143
    .line 144
    if-ge v2, v5, :cond_5

    .line 145
    .line 146
    const-string p0, "Oppo"

    .line 147
    .line 148
    invoke-static {p0}, Ld43;->c(Ljava/lang/String;)Z

    .line 149
    .line 150
    .line 151
    move-result p0

    .line 152
    if-nez p0, :cond_9

    .line 153
    .line 154
    const-string p0, "OnePlus"

    .line 155
    .line 156
    invoke-static {p0}, Ld43;->c(Ljava/lang/String;)Z

    .line 157
    .line 158
    .line 159
    move-result p0

    .line 160
    if-nez p0, :cond_9

    .line 161
    .line 162
    const-string p0, "Realme"

    .line 163
    .line 164
    invoke-static {p0}, Ld43;->c(Ljava/lang/String;)Z

    .line 165
    .line 166
    .line 167
    move-result p0

    .line 168
    if-nez p0, :cond_9

    .line 169
    .line 170
    :cond_5
    sget-object p0, Landroid/os/Build;->MANUFACTURER:Ljava/lang/String;

    .line 171
    .line 172
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 173
    .line 174
    .line 175
    invoke-virtual {p0, v6}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 176
    .line 177
    .line 178
    move-result v2

    .line 179
    if-nez v2, :cond_9

    .line 180
    .line 181
    sget-object v2, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 182
    .line 183
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 184
    .line 185
    .line 186
    invoke-virtual {v2, v6}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 187
    .line 188
    .line 189
    move-result v5

    .line 190
    if-nez v5, :cond_9

    .line 191
    .line 192
    invoke-static {}, Ley3;->e()Z

    .line 193
    .line 194
    .line 195
    move-result v5

    .line 196
    if-nez v5, :cond_9

    .line 197
    .line 198
    invoke-static {}, Ley3;->c()Z

    .line 199
    .line 200
    .line 201
    move-result v5

    .line 202
    if-nez v5, :cond_9

    .line 203
    .line 204
    const-string v5, "Sony"

    .line 205
    .line 206
    invoke-virtual {p0, v5}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 207
    .line 208
    .line 209
    move-result p0

    .line 210
    if-nez p0, :cond_6

    .line 211
    .line 212
    invoke-virtual {v2, v5}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 213
    .line 214
    .line 215
    move-result p0

    .line 216
    if-eqz p0, :cond_8

    .line 217
    .line 218
    :cond_6
    const-string p0, "SO"

    .line 219
    .line 220
    const-string v2, "A301SO"

    .line 221
    .line 222
    const-string v5, "XQ-DQ"

    .line 223
    .line 224
    filled-new-array {v5, p0, v2}, [Ljava/lang/String;

    .line 225
    .line 226
    .line 227
    move-result-object p0

    .line 228
    invoke-static {p0}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 229
    .line 230
    .line 231
    move-result-object p0

    .line 232
    invoke-interface {p0}, Ljava/util/Collection;->isEmpty()Z

    .line 233
    .line 234
    .line 235
    move-result v2

    .line 236
    if-nez v2, :cond_8

    .line 237
    .line 238
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 239
    .line 240
    .line 241
    move-result-object p0

    .line 242
    :cond_7
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 243
    .line 244
    .line 245
    move-result v2

    .line 246
    if-eqz v2, :cond_8

    .line 247
    .line 248
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 249
    .line 250
    .line 251
    move-result-object v2

    .line 252
    check-cast v2, Ljava/lang/String;

    .line 253
    .line 254
    sget-object v5, Landroid/os/Build;->DEVICE:Ljava/lang/String;

    .line 255
    .line 256
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 257
    .line 258
    .line 259
    invoke-static {v5, v2, v3}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 260
    .line 261
    .line 262
    move-result v2

    .line 263
    if-eqz v2, :cond_7

    .line 264
    .line 265
    goto :goto_2

    .line 266
    :cond_8
    move p0, v4

    .line 267
    goto :goto_3

    .line 268
    :cond_9
    :goto_2
    move p0, v3

    .line 269
    :goto_3
    const-class v2, Landroidx/camera/camera2/compat/quirk/CloseCameraDeviceOnCameraGraphCloseQuirk;

    .line 270
    .line 271
    invoke-virtual {p1, v2, p0}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 272
    .line 273
    .line 274
    move-result p0

    .line 275
    if-eqz p0, :cond_a

    .line 276
    .line 277
    new-instance p0, Landroidx/camera/camera2/compat/quirk/CloseCameraDeviceOnCameraGraphCloseQuirk;

    .line 278
    .line 279
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 280
    .line 281
    .line 282
    invoke-virtual {v1, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 283
    .line 284
    .line 285
    :cond_a
    sget-object p0, Landroidx/camera/camera2/compat/quirk/CrashWhenTakingPhotoWithAutoFlashAEModeQuirk;->a:Ljava/util/List;

    .line 286
    .line 287
    sget-object v2, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 288
    .line 289
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 290
    .line 291
    .line 292
    sget-object v5, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 293
    .line 294
    invoke-virtual {v2, v5}, Ljava/lang/String;->toUpperCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 295
    .line 296
    .line 297
    move-result-object v7

    .line 298
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 299
    .line 300
    .line 301
    invoke-interface {p0, v7}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 302
    .line 303
    .line 304
    move-result p0

    .line 305
    const-class v7, Landroidx/camera/camera2/compat/quirk/CrashWhenTakingPhotoWithAutoFlashAEModeQuirk;

    .line 306
    .line 307
    invoke-virtual {p1, v7, p0}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 308
    .line 309
    .line 310
    move-result p0

    .line 311
    if-eqz p0, :cond_b

    .line 312
    .line 313
    new-instance p0, Landroidx/camera/camera2/compat/quirk/CrashWhenTakingPhotoWithAutoFlashAEModeQuirk;

    .line 314
    .line 315
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 316
    .line 317
    .line 318
    invoke-virtual {v1, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 319
    .line 320
    .line 321
    :cond_b
    sget-object p0, Landroid/os/Build;->MANUFACTURER:Ljava/lang/String;

    .line 322
    .line 323
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 324
    .line 325
    .line 326
    const-string v7, "Jio"

    .line 327
    .line 328
    invoke-virtual {p0, v7}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 329
    .line 330
    .line 331
    move-result v8

    .line 332
    const-string v9, "Samsung"

    .line 333
    .line 334
    if-nez v8, :cond_c

    .line 335
    .line 336
    sget-object v8, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 337
    .line 338
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 339
    .line 340
    .line 341
    invoke-virtual {v8, v7}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 342
    .line 343
    .line 344
    move-result v7

    .line 345
    if-eqz v7, :cond_d

    .line 346
    .line 347
    :cond_c
    const-string v7, "LS1542QW"

    .line 348
    .line 349
    invoke-static {v2, v7, v3}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 350
    .line 351
    .line 352
    move-result v7

    .line 353
    if-nez v7, :cond_12

    .line 354
    .line 355
    :cond_d
    invoke-virtual {p0, v9}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 356
    .line 357
    .line 358
    move-result v7

    .line 359
    if-nez v7, :cond_e

    .line 360
    .line 361
    sget-object v7, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 362
    .line 363
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 364
    .line 365
    .line 366
    invoke-virtual {v7, v9}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 367
    .line 368
    .line 369
    move-result v7

    .line 370
    if-eqz v7, :cond_f

    .line 371
    .line 372
    :cond_e
    const-string v7, "SM-A025"

    .line 373
    .line 374
    invoke-static {v2, v7, v3}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 375
    .line 376
    .line 377
    move-result v7

    .line 378
    if-nez v7, :cond_12

    .line 379
    .line 380
    const-string v7, "SM-S124DL"

    .line 381
    .line 382
    invoke-virtual {v2, v7}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 383
    .line 384
    .line 385
    move-result v7

    .line 386
    if-nez v7, :cond_12

    .line 387
    .line 388
    :cond_f
    invoke-virtual {p0, v6}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 389
    .line 390
    .line 391
    move-result v7

    .line 392
    if-nez v7, :cond_10

    .line 393
    .line 394
    sget-object v7, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 395
    .line 396
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 397
    .line 398
    .line 399
    invoke-virtual {v7, v6}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 400
    .line 401
    .line 402
    move-result v6

    .line 403
    if-eqz v6, :cond_11

    .line 404
    .line 405
    :cond_10
    const-string v6, "VIVO 2039"

    .line 406
    .line 407
    invoke-virtual {v2, v6}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 408
    .line 409
    .line 410
    move-result v6

    .line 411
    if-nez v6, :cond_12

    .line 412
    .line 413
    :cond_11
    move v6, v4

    .line 414
    goto :goto_4

    .line 415
    :cond_12
    move v6, v3

    .line 416
    :goto_4
    const-class v7, Landroidx/camera/camera2/compat/quirk/ControlZoomRatioRangeAssertionErrorQuirk;

    .line 417
    .line 418
    invoke-virtual {p1, v7, v6}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 419
    .line 420
    .line 421
    move-result v6

    .line 422
    if-eqz v6, :cond_13

    .line 423
    .line 424
    new-instance v6, Landroidx/camera/camera2/compat/quirk/ControlZoomRatioRangeAssertionErrorQuirk;

    .line 425
    .line 426
    invoke-direct {v6}, Ljava/lang/Object;-><init>()V

    .line 427
    .line 428
    .line 429
    invoke-virtual {v1, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 430
    .line 431
    .line 432
    :cond_13
    sget-boolean v6, Landroidx/camera/camera2/compat/quirk/DisableAbortCapturesOnStopQuirk;->a:Z

    .line 433
    .line 434
    const-string v6, "Tecno"

    .line 435
    .line 436
    invoke-virtual {p0, v6}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 437
    .line 438
    .line 439
    move-result v7

    .line 440
    if-nez v7, :cond_14

    .line 441
    .line 442
    sget-object v7, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 443
    .line 444
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 445
    .line 446
    .line 447
    invoke-virtual {v7, v6}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 448
    .line 449
    .line 450
    move-result v6

    .line 451
    if-nez v6, :cond_14

    .line 452
    .line 453
    const-string v6, "Tecno-mobile"

    .line 454
    .line 455
    invoke-virtual {p0, v6}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 456
    .line 457
    .line 458
    move-result v8

    .line 459
    if-nez v8, :cond_14

    .line 460
    .line 461
    invoke-virtual {v7, v6}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 462
    .line 463
    .line 464
    move-result v6

    .line 465
    if-nez v6, :cond_14

    .line 466
    .line 467
    sget-boolean v6, Landroidx/camera/camera2/compat/quirk/DisableAbortCapturesOnStopQuirk;->a:Z

    .line 468
    .line 469
    if-nez v6, :cond_14

    .line 470
    .line 471
    sget-boolean v6, Landroidx/camera/camera2/compat/quirk/DisableAbortCapturesOnStopQuirk;->b:Z

    .line 472
    .line 473
    if-nez v6, :cond_14

    .line 474
    .line 475
    move v6, v4

    .line 476
    goto :goto_5

    .line 477
    :cond_14
    move v6, v3

    .line 478
    :goto_5
    const-class v7, Landroidx/camera/camera2/compat/quirk/DisableAbortCapturesOnStopQuirk;

    .line 479
    .line 480
    invoke-virtual {p1, v7, v6}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 481
    .line 482
    .line 483
    move-result v6

    .line 484
    if-eqz v6, :cond_15

    .line 485
    .line 486
    new-instance v6, Landroidx/camera/camera2/compat/quirk/DisableAbortCapturesOnStopQuirk;

    .line 487
    .line 488
    invoke-direct {v6}, Ljava/lang/Object;-><init>()V

    .line 489
    .line 490
    .line 491
    invoke-virtual {v1, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 492
    .line 493
    .line 494
    :cond_15
    invoke-virtual {p0, v9}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 495
    .line 496
    .line 497
    move-result v6

    .line 498
    const-string v7, "Xiaomi"

    .line 499
    .line 500
    if-nez v6, :cond_16

    .line 501
    .line 502
    sget-object v6, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 503
    .line 504
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 505
    .line 506
    .line 507
    invoke-virtual {v6, v9}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 508
    .line 509
    .line 510
    move-result v8

    .line 511
    if-nez v8, :cond_16

    .line 512
    .line 513
    invoke-virtual {p0, v7}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 514
    .line 515
    .line 516
    move-result v8

    .line 517
    if-nez v8, :cond_16

    .line 518
    .line 519
    invoke-virtual {v6, v7}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 520
    .line 521
    .line 522
    move-result v6

    .line 523
    if-nez v6, :cond_16

    .line 524
    .line 525
    move v6, v4

    .line 526
    goto :goto_6

    .line 527
    :cond_16
    move v6, v3

    .line 528
    :goto_6
    const-class v8, Landroidx/camera/camera2/compat/quirk/DisableAbortCapturesOnStopWithSessionProcessorQuirk;

    .line 529
    .line 530
    invoke-virtual {p1, v8, v6}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 531
    .line 532
    .line 533
    move-result v6

    .line 534
    if-eqz v6, :cond_17

    .line 535
    .line 536
    new-instance v6, Landroidx/camera/camera2/compat/quirk/DisableAbortCapturesOnStopWithSessionProcessorQuirk;

    .line 537
    .line 538
    invoke-direct {v6}, Ljava/lang/Object;-><init>()V

    .line 539
    .line 540
    .line 541
    invoke-virtual {v1, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 542
    .line 543
    .line 544
    :cond_17
    sget-object v6, Landroid/os/Build;->DEVICE:Ljava/lang/String;

    .line 545
    .line 546
    const-string v8, "olivelite"

    .line 547
    .line 548
    invoke-virtual {v8, v6}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 549
    .line 550
    .line 551
    move-result v8

    .line 552
    if-nez v8, :cond_18

    .line 553
    .line 554
    const-string v8, "olive"

    .line 555
    .line 556
    invoke-virtual {v8, v6}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 557
    .line 558
    .line 559
    move-result v8

    .line 560
    if-nez v8, :cond_18

    .line 561
    .line 562
    move v8, v4

    .line 563
    goto :goto_7

    .line 564
    :cond_18
    move v8, v3

    .line 565
    :goto_7
    const-class v10, Landroidx/camera/camera2/compat/quirk/DngCreatorSizeMismatchQuirk;

    .line 566
    .line 567
    invoke-virtual {p1, v10, v8}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 568
    .line 569
    .line 570
    move-result v8

    .line 571
    if-eqz v8, :cond_19

    .line 572
    .line 573
    new-instance v8, Landroidx/camera/camera2/compat/quirk/DngCreatorSizeMismatchQuirk;

    .line 574
    .line 575
    invoke-direct {v8}, Ljava/lang/Object;-><init>()V

    .line 576
    .line 577
    .line 578
    invoke-virtual {v1, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 579
    .line 580
    .line 581
    :cond_19
    sget-object v8, Landroidx/camera/camera2/compat/quirk/FlashAvailabilityBufferUnderflowQuirk;->a:Ljava/util/Set;

    .line 582
    .line 583
    new-instance v10, Lss0;

    .line 584
    .line 585
    sget-object v11, Ljava/util/Locale;->US:Ljava/util/Locale;

    .line 586
    .line 587
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 588
    .line 589
    .line 590
    invoke-virtual {p0, v11}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 591
    .line 592
    .line 593
    move-result-object v12

    .line 594
    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 595
    .line 596
    .line 597
    invoke-virtual {v2, v11}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 598
    .line 599
    .line 600
    move-result-object v11

    .line 601
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 602
    .line 603
    .line 604
    invoke-direct {v10, v12, v11}, Lss0;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 605
    .line 606
    .line 607
    invoke-interface {v8, v10}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 608
    .line 609
    .line 610
    move-result v8

    .line 611
    const-class v10, Landroidx/camera/camera2/compat/quirk/FlashAvailabilityBufferUnderflowQuirk;

    .line 612
    .line 613
    invoke-virtual {p1, v10, v8}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 614
    .line 615
    .line 616
    move-result v8

    .line 617
    if-eqz v8, :cond_1a

    .line 618
    .line 619
    new-instance v8, Landroidx/camera/camera2/compat/quirk/FlashAvailabilityBufferUnderflowQuirk;

    .line 620
    .line 621
    invoke-direct {v8}, Ljava/lang/Object;-><init>()V

    .line 622
    .line 623
    .line 624
    invoke-virtual {v1, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 625
    .line 626
    .line 627
    :cond_1a
    sget-object v8, Landroidx/camera/camera2/compat/quirk/ImageCapturePixelHDRPlusQuirk;->a:Ljava/util/List;

    .line 628
    .line 629
    invoke-interface {v8, v2}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 630
    .line 631
    .line 632
    move-result v8

    .line 633
    const-string v10, "Google"

    .line 634
    .line 635
    if-eqz v8, :cond_1c

    .line 636
    .line 637
    invoke-virtual {p0, v10}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 638
    .line 639
    .line 640
    move-result v8

    .line 641
    if-nez v8, :cond_1b

    .line 642
    .line 643
    sget-object v8, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 644
    .line 645
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 646
    .line 647
    .line 648
    invoke-virtual {v8, v10}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 649
    .line 650
    .line 651
    move-result v8

    .line 652
    if-eqz v8, :cond_1c

    .line 653
    .line 654
    :cond_1b
    sget v8, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 655
    .line 656
    const/16 v11, 0x1a

    .line 657
    .line 658
    if-lt v8, v11, :cond_1c

    .line 659
    .line 660
    move v8, v3

    .line 661
    goto :goto_8

    .line 662
    :cond_1c
    move v8, v4

    .line 663
    :goto_8
    const-class v11, Landroidx/camera/camera2/compat/quirk/ImageCapturePixelHDRPlusQuirk;

    .line 664
    .line 665
    invoke-virtual {p1, v11, v8}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 666
    .line 667
    .line 668
    move-result v8

    .line 669
    if-eqz v8, :cond_1d

    .line 670
    .line 671
    new-instance v8, Landroidx/camera/camera2/compat/quirk/ImageCapturePixelHDRPlusQuirk;

    .line 672
    .line 673
    invoke-direct {v8}, Ljava/lang/Object;-><init>()V

    .line 674
    .line 675
    .line 676
    invoke-virtual {v1, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 677
    .line 678
    .line 679
    :cond_1d
    sget-object v8, Landroidx/camera/camera2/compat/quirk/InvalidVideoProfilesQuirk;->a:Ljava/util/List;

    .line 680
    .line 681
    invoke-virtual {p0, v9}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 682
    .line 683
    .line 684
    move-result v8

    .line 685
    const-string v11, "TP1A"

    .line 686
    .line 687
    const-string v12, "Redmi"

    .line 688
    .line 689
    if-nez v8, :cond_1e

    .line 690
    .line 691
    sget-object v8, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 692
    .line 693
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 694
    .line 695
    .line 696
    invoke-virtual {v8, v9}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 697
    .line 698
    .line 699
    move-result v8

    .line 700
    if-eqz v8, :cond_1f

    .line 701
    .line 702
    :cond_1e
    sget-object v8, Landroid/os/Build;->ID:Ljava/lang/String;

    .line 703
    .line 704
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 705
    .line 706
    .line 707
    invoke-static {v8, v11, v3}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 708
    .line 709
    .line 710
    move-result v8

    .line 711
    if-nez v8, :cond_25

    .line 712
    .line 713
    :cond_1f
    sget-object v8, Landroidx/camera/camera2/compat/quirk/InvalidVideoProfilesQuirk;->a:Ljava/util/List;

    .line 714
    .line 715
    invoke-virtual {v2, v5}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 716
    .line 717
    .line 718
    move-result-object v13

    .line 719
    invoke-virtual {v13}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 720
    .line 721
    .line 722
    invoke-interface {v8, v13}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 723
    .line 724
    .line 725
    move-result v8

    .line 726
    if-eqz v8, :cond_20

    .line 727
    .line 728
    sget-object v8, Landroid/os/Build;->ID:Ljava/lang/String;

    .line 729
    .line 730
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 731
    .line 732
    .line 733
    invoke-static {v8, v11, v3}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 734
    .line 735
    .line 736
    move-result v13

    .line 737
    if-nez v13, :cond_25

    .line 738
    .line 739
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 740
    .line 741
    .line 742
    const-string v13, "TD1A"

    .line 743
    .line 744
    invoke-static {v8, v13, v3}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 745
    .line 746
    .line 747
    move-result v8

    .line 748
    if-nez v8, :cond_25

    .line 749
    .line 750
    :cond_20
    invoke-virtual {p0, v12}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 751
    .line 752
    .line 753
    move-result v8

    .line 754
    if-nez v8, :cond_21

    .line 755
    .line 756
    sget-object v8, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 757
    .line 758
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 759
    .line 760
    .line 761
    invoke-virtual {v8, v12}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 762
    .line 763
    .line 764
    move-result v8

    .line 765
    if-nez v8, :cond_21

    .line 766
    .line 767
    move v8, v4

    .line 768
    goto :goto_9

    .line 769
    :cond_21
    move v8, v3

    .line 770
    :goto_9
    invoke-virtual {p0, v7}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 771
    .line 772
    .line 773
    move-result v13

    .line 774
    if-nez v13, :cond_22

    .line 775
    .line 776
    sget-object v13, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 777
    .line 778
    invoke-virtual {v13}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 779
    .line 780
    .line 781
    invoke-virtual {v13, v7}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 782
    .line 783
    .line 784
    move-result v13

    .line 785
    if-nez v13, :cond_22

    .line 786
    .line 787
    move v13, v4

    .line 788
    goto :goto_a

    .line 789
    :cond_22
    move v13, v3

    .line 790
    :goto_a
    or-int/2addr v8, v13

    .line 791
    if-eqz v8, :cond_23

    .line 792
    .line 793
    sget-object v8, Landroid/os/Build;->ID:Ljava/lang/String;

    .line 794
    .line 795
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 796
    .line 797
    .line 798
    const-string v13, "TKQ1"

    .line 799
    .line 800
    invoke-static {v8, v13, v3}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 801
    .line 802
    .line 803
    move-result v13

    .line 804
    if-nez v13, :cond_25

    .line 805
    .line 806
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 807
    .line 808
    .line 809
    invoke-static {v8, v11, v3}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 810
    .line 811
    .line 812
    move-result v8

    .line 813
    if-nez v8, :cond_25

    .line 814
    .line 815
    :cond_23
    sget-object v8, Landroidx/camera/camera2/compat/quirk/InvalidVideoProfilesQuirk;->c:Ljava/util/List;

    .line 816
    .line 817
    invoke-virtual {v2, v5}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 818
    .line 819
    .line 820
    move-result-object v11

    .line 821
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 822
    .line 823
    .line 824
    invoke-interface {v8, v11}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 825
    .line 826
    .line 827
    move-result v8

    .line 828
    const/16 v11, 0x21

    .line 829
    .line 830
    if-eqz v8, :cond_24

    .line 831
    .line 832
    sget v8, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 833
    .line 834
    if-eq v8, v11, :cond_25

    .line 835
    .line 836
    :cond_24
    sget-object v8, Landroidx/camera/camera2/compat/quirk/InvalidVideoProfilesQuirk;->b:Ljava/util/List;

    .line 837
    .line 838
    invoke-virtual {v2, v5}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 839
    .line 840
    .line 841
    move-result-object v13

    .line 842
    invoke-virtual {v13}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 843
    .line 844
    .line 845
    invoke-interface {v8, v13}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 846
    .line 847
    .line 848
    move-result v8

    .line 849
    if-eqz v8, :cond_26

    .line 850
    .line 851
    sget v8, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 852
    .line 853
    if-ne v8, v11, :cond_26

    .line 854
    .line 855
    :cond_25
    move v8, v3

    .line 856
    goto :goto_b

    .line 857
    :cond_26
    move v8, v4

    .line 858
    :goto_b
    const-class v11, Landroidx/camera/camera2/compat/quirk/InvalidVideoProfilesQuirk;

    .line 859
    .line 860
    invoke-virtual {p1, v11, v8}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 861
    .line 862
    .line 863
    move-result v8

    .line 864
    if-eqz v8, :cond_27

    .line 865
    .line 866
    new-instance v8, Landroidx/camera/camera2/compat/quirk/InvalidVideoProfilesQuirk;

    .line 867
    .line 868
    invoke-direct {v8}, Ljava/lang/Object;-><init>()V

    .line 869
    .line 870
    .line 871
    invoke-virtual {v1, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 872
    .line 873
    .line 874
    :cond_27
    sget-object v8, Landroidx/camera/camera2/compat/quirk/ExcludePhysicalCameraIdQuirk;->b:Ljava/util/Map;

    .line 875
    .line 876
    invoke-static {}, Lj04;->a()Ljava/util/Set;

    .line 877
    .line 878
    .line 879
    move-result-object v8

    .line 880
    invoke-interface {v8}, Ljava/util/Collection;->isEmpty()Z

    .line 881
    .line 882
    .line 883
    move-result v8

    .line 884
    xor-int/2addr v8, v3

    .line 885
    const-class v11, Landroidx/camera/camera2/compat/quirk/ExcludePhysicalCameraIdQuirk;

    .line 886
    .line 887
    invoke-virtual {p1, v11, v8}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 888
    .line 889
    .line 890
    move-result v8

    .line 891
    if-eqz v8, :cond_28

    .line 892
    .line 893
    new-instance v8, Landroidx/camera/camera2/compat/quirk/ExcludePhysicalCameraIdQuirk;

    .line 894
    .line 895
    invoke-direct {v8}, Landroidx/camera/camera2/compat/quirk/ExcludePhysicalCameraIdQuirk;-><init>()V

    .line 896
    .line 897
    .line 898
    invoke-virtual {v1, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 899
    .line 900
    .line 901
    :cond_28
    invoke-static {}, Lk04;->c()Z

    .line 902
    .line 903
    .line 904
    move-result v8

    .line 905
    if-nez v8, :cond_29

    .line 906
    .line 907
    invoke-static {}, Lk04;->d()Z

    .line 908
    .line 909
    .line 910
    move-result v8

    .line 911
    if-nez v8, :cond_29

    .line 912
    .line 913
    invoke-static {}, Lk04;->a()Z

    .line 914
    .line 915
    .line 916
    move-result v8

    .line 917
    if-nez v8, :cond_29

    .line 918
    .line 919
    invoke-static {}, Lk04;->h()Z

    .line 920
    .line 921
    .line 922
    move-result v8

    .line 923
    if-nez v8, :cond_29

    .line 924
    .line 925
    invoke-static {}, Lk04;->g()Z

    .line 926
    .line 927
    .line 928
    move-result v8

    .line 929
    if-nez v8, :cond_29

    .line 930
    .line 931
    invoke-static {}, Lk04;->e()Z

    .line 932
    .line 933
    .line 934
    move-result v8

    .line 935
    if-nez v8, :cond_29

    .line 936
    .line 937
    invoke-static {}, Lk04;->f()Z

    .line 938
    .line 939
    .line 940
    move-result v8

    .line 941
    if-nez v8, :cond_29

    .line 942
    .line 943
    invoke-static {}, Lk04;->b()Z

    .line 944
    .line 945
    .line 946
    move-result v8

    .line 947
    if-nez v8, :cond_29

    .line 948
    .line 949
    invoke-static {}, Lk04;->i()Z

    .line 950
    .line 951
    .line 952
    move-result v8

    .line 953
    if-nez v8, :cond_29

    .line 954
    .line 955
    move v8, v4

    .line 956
    goto :goto_c

    .line 957
    :cond_29
    move v8, v3

    .line 958
    :goto_c
    const-class v11, Landroidx/camera/camera2/compat/quirk/ExcludedSupportedSizesQuirk;

    .line 959
    .line 960
    invoke-virtual {p1, v11, v8}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 961
    .line 962
    .line 963
    move-result v8

    .line 964
    if-eqz v8, :cond_2a

    .line 965
    .line 966
    new-instance v8, Landroidx/camera/camera2/compat/quirk/ExcludedSupportedSizesQuirk;

    .line 967
    .line 968
    invoke-direct {v8}, Ljava/lang/Object;-><init>()V

    .line 969
    .line 970
    .line 971
    invoke-virtual {v1, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 972
    .line 973
    .line 974
    :cond_2a
    sget-object v8, Landroidx/camera/camera2/compat/quirk/ExtraCroppingQuirk;->a:Ljava/util/LinkedHashMap;

    .line 975
    .line 976
    invoke-static {}, Ln04;->a()Z

    .line 977
    .line 978
    .line 979
    move-result v8

    .line 980
    const-class v11, Landroidx/camera/camera2/compat/quirk/ExtraCroppingQuirk;

    .line 981
    .line 982
    invoke-virtual {p1, v11, v8}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 983
    .line 984
    .line 985
    move-result v8

    .line 986
    if-eqz v8, :cond_2b

    .line 987
    .line 988
    new-instance v8, Landroidx/camera/camera2/compat/quirk/ExtraCroppingQuirk;

    .line 989
    .line 990
    invoke-direct {v8}, Ljava/lang/Object;-><init>()V

    .line 991
    .line 992
    .line 993
    invoke-virtual {v1, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 994
    .line 995
    .line 996
    :cond_2b
    const-string v8, "Motorola"

    .line 997
    .line 998
    invoke-virtual {p0, v8}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 999
    .line 1000
    .line 1001
    move-result v11

    .line 1002
    if-nez v11, :cond_2c

    .line 1003
    .line 1004
    sget-object v11, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 1005
    .line 1006
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1007
    .line 1008
    .line 1009
    invoke-virtual {v11, v8}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1010
    .line 1011
    .line 1012
    move-result v11

    .line 1013
    if-eqz v11, :cond_2d

    .line 1014
    .line 1015
    :cond_2c
    const-string v11, "moto e5 play"

    .line 1016
    .line 1017
    invoke-virtual {v11, v2}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1018
    .line 1019
    .line 1020
    move-result v11

    .line 1021
    if-eqz v11, :cond_2d

    .line 1022
    .line 1023
    move v11, v3

    .line 1024
    goto :goto_d

    .line 1025
    :cond_2d
    move v11, v4

    .line 1026
    :goto_d
    const-class v13, Landroidx/camera/camera2/compat/quirk/ExtraSupportedOutputSizeQuirk;

    .line 1027
    .line 1028
    invoke-virtual {p1, v13, v11}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1029
    .line 1030
    .line 1031
    move-result v11

    .line 1032
    if-eqz v11, :cond_2e

    .line 1033
    .line 1034
    new-instance v11, Landroidx/camera/camera2/compat/quirk/ExtraSupportedOutputSizeQuirk;

    .line 1035
    .line 1036
    invoke-direct {v11}, Ljava/lang/Object;-><init>()V

    .line 1037
    .line 1038
    .line 1039
    invoke-virtual {v1, v11}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1040
    .line 1041
    .line 1042
    :cond_2e
    sget-object v11, Landroidx/camera/camera2/compat/quirk/ExtraSupportedSurfaceCombinationsQuirk;->a:Ljs2;

    .line 1043
    .line 1044
    const-string v11, "heroqltevzw"

    .line 1045
    .line 1046
    invoke-virtual {v11, v6}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1047
    .line 1048
    .line 1049
    move-result v11

    .line 1050
    if-nez v11, :cond_2f

    .line 1051
    .line 1052
    const-string v11, "heroqltetmo"

    .line 1053
    .line 1054
    invoke-virtual {v11, v6}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1055
    .line 1056
    .line 1057
    move-result v11

    .line 1058
    if-nez v11, :cond_2f

    .line 1059
    .line 1060
    invoke-static {}, Lo04;->a()Z

    .line 1061
    .line 1062
    .line 1063
    move-result v11

    .line 1064
    if-nez v11, :cond_2f

    .line 1065
    .line 1066
    invoke-static {}, Lo04;->b()Z

    .line 1067
    .line 1068
    .line 1069
    move-result v11

    .line 1070
    if-nez v11, :cond_2f

    .line 1071
    .line 1072
    move v11, v4

    .line 1073
    goto :goto_e

    .line 1074
    :cond_2f
    move v11, v3

    .line 1075
    :goto_e
    const-class v13, Landroidx/camera/camera2/compat/quirk/ExtraSupportedSurfaceCombinationsQuirk;

    .line 1076
    .line 1077
    invoke-virtual {p1, v13, v11}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1078
    .line 1079
    .line 1080
    move-result v11

    .line 1081
    if-eqz v11, :cond_30

    .line 1082
    .line 1083
    new-instance v11, Landroidx/camera/camera2/compat/quirk/ExtraSupportedSurfaceCombinationsQuirk;

    .line 1084
    .line 1085
    invoke-direct {v11}, Ljava/lang/Object;-><init>()V

    .line 1086
    .line 1087
    .line 1088
    invoke-virtual {v1, v11}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1089
    .line 1090
    .line 1091
    :cond_30
    sget-object v11, Landroidx/camera/camera2/compat/quirk/Nexus4AndroidLTargetAspectRatioQuirk;->a:Ljava/util/List;

    .line 1092
    .line 1093
    invoke-virtual {p0, v10}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1094
    .line 1095
    .line 1096
    move-result v11

    .line 1097
    if-nez v11, :cond_31

    .line 1098
    .line 1099
    sget-object v11, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 1100
    .line 1101
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1102
    .line 1103
    .line 1104
    invoke-virtual {v11, v10}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1105
    .line 1106
    .line 1107
    :cond_31
    const-class v11, Landroidx/camera/camera2/compat/quirk/Nexus4AndroidLTargetAspectRatioQuirk;

    .line 1108
    .line 1109
    invoke-virtual {p1, v11, v4}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1110
    .line 1111
    .line 1112
    move-result v11

    .line 1113
    if-eqz v11, :cond_32

    .line 1114
    .line 1115
    new-instance v11, Landroidx/camera/camera2/compat/quirk/Nexus4AndroidLTargetAspectRatioQuirk;

    .line 1116
    .line 1117
    invoke-direct {v11}, Ljava/lang/Object;-><init>()V

    .line 1118
    .line 1119
    .line 1120
    invoke-virtual {v1, v11}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1121
    .line 1122
    .line 1123
    :cond_32
    sget-object v11, Landroidx/camera/camera2/compat/quirk/PreviewPixelHDRnetQuirk;->a:Ljava/util/List;

    .line 1124
    .line 1125
    invoke-virtual {p0, v10}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1126
    .line 1127
    .line 1128
    move-result v11

    .line 1129
    if-nez v11, :cond_33

    .line 1130
    .line 1131
    sget-object v11, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 1132
    .line 1133
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1134
    .line 1135
    .line 1136
    invoke-virtual {v11, v10}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1137
    .line 1138
    .line 1139
    move-result v10

    .line 1140
    if-eqz v10, :cond_34

    .line 1141
    .line 1142
    :cond_33
    sget-object v10, Landroidx/camera/camera2/compat/quirk/PreviewPixelHDRnetQuirk;->a:Ljava/util/List;

    .line 1143
    .line 1144
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1145
    .line 1146
    .line 1147
    invoke-static {}, Ljava/util/Locale;->getDefault()Ljava/util/Locale;

    .line 1148
    .line 1149
    .line 1150
    move-result-object v11

    .line 1151
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1152
    .line 1153
    .line 1154
    invoke-virtual {v6, v11}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 1155
    .line 1156
    .line 1157
    move-result-object v11

    .line 1158
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1159
    .line 1160
    .line 1161
    invoke-interface {v10, v11}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 1162
    .line 1163
    .line 1164
    move-result v10

    .line 1165
    if-eqz v10, :cond_34

    .line 1166
    .line 1167
    move v10, v3

    .line 1168
    goto :goto_f

    .line 1169
    :cond_34
    move v10, v4

    .line 1170
    :goto_f
    const-class v11, Landroidx/camera/camera2/compat/quirk/PreviewPixelHDRnetQuirk;

    .line 1171
    .line 1172
    invoke-virtual {p1, v11, v10}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1173
    .line 1174
    .line 1175
    move-result v10

    .line 1176
    if-eqz v10, :cond_35

    .line 1177
    .line 1178
    new-instance v10, Landroidx/camera/camera2/compat/quirk/PreviewPixelHDRnetQuirk;

    .line 1179
    .line 1180
    invoke-direct {v10}, Ljava/lang/Object;-><init>()V

    .line 1181
    .line 1182
    .line 1183
    invoke-virtual {v1, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1184
    .line 1185
    .line 1186
    :cond_35
    const-string v10, "Huawei"

    .line 1187
    .line 1188
    invoke-virtual {p0, v10}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1189
    .line 1190
    .line 1191
    move-result v11

    .line 1192
    if-nez v11, :cond_36

    .line 1193
    .line 1194
    sget-object v11, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 1195
    .line 1196
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1197
    .line 1198
    .line 1199
    invoke-virtual {v11, v10}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1200
    .line 1201
    .line 1202
    move-result v10

    .line 1203
    if-eqz v10, :cond_37

    .line 1204
    .line 1205
    :cond_36
    const-string v10, "mha-l29"

    .line 1206
    .line 1207
    invoke-virtual {v10, v2}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1208
    .line 1209
    .line 1210
    move-result v10

    .line 1211
    if-eqz v10, :cond_37

    .line 1212
    .line 1213
    move v10, v3

    .line 1214
    goto :goto_10

    .line 1215
    :cond_37
    move v10, v4

    .line 1216
    :goto_10
    const-class v11, Landroidx/camera/camera2/compat/quirk/RepeatingStreamConstraintForVideoRecordingQuirk;

    .line 1217
    .line 1218
    invoke-virtual {p1, v11, v10}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1219
    .line 1220
    .line 1221
    move-result v10

    .line 1222
    if-eqz v10, :cond_38

    .line 1223
    .line 1224
    new-instance v10, Landroidx/camera/camera2/compat/quirk/RepeatingStreamConstraintForVideoRecordingQuirk;

    .line 1225
    .line 1226
    invoke-direct {v10}, Ljava/lang/Object;-><init>()V

    .line 1227
    .line 1228
    .line 1229
    invoke-virtual {v1, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1230
    .line 1231
    .line 1232
    :cond_38
    invoke-virtual {p0, v9}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1233
    .line 1234
    .line 1235
    move-result v10

    .line 1236
    if-nez v10, :cond_39

    .line 1237
    .line 1238
    sget-object v10, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 1239
    .line 1240
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1241
    .line 1242
    .line 1243
    invoke-virtual {v10, v9}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1244
    .line 1245
    .line 1246
    move-result v10

    .line 1247
    if-eqz v10, :cond_3a

    .line 1248
    .line 1249
    :cond_39
    invoke-virtual {v2, v5}, Ljava/lang/String;->toUpperCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 1250
    .line 1251
    .line 1252
    move-result-object v10

    .line 1253
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1254
    .line 1255
    .line 1256
    const-string v11, "SM-A716"

    .line 1257
    .line 1258
    invoke-static {v10, v11, v4}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 1259
    .line 1260
    .line 1261
    move-result v10

    .line 1262
    if-eqz v10, :cond_3a

    .line 1263
    .line 1264
    move v10, v3

    .line 1265
    goto :goto_11

    .line 1266
    :cond_3a
    move v10, v4

    .line 1267
    :goto_11
    const-class v11, Landroidx/camera/camera2/compat/quirk/StillCaptureFlashStopRepeatingQuirk;

    .line 1268
    .line 1269
    invoke-virtual {p1, v11, v10}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1270
    .line 1271
    .line 1272
    move-result v10

    .line 1273
    if-eqz v10, :cond_3b

    .line 1274
    .line 1275
    new-instance v10, Landroidx/camera/camera2/compat/quirk/StillCaptureFlashStopRepeatingQuirk;

    .line 1276
    .line 1277
    invoke-direct {v10}, Ljava/lang/Object;-><init>()V

    .line 1278
    .line 1279
    .line 1280
    invoke-virtual {v1, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1281
    .line 1282
    .line 1283
    :cond_3b
    sget-object v10, Landroidx/camera/camera2/compat/quirk/TorchIsClosedAfterImageCapturingQuirk;->a:Ljava/util/List;

    .line 1284
    .line 1285
    invoke-virtual {v2, v5}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 1286
    .line 1287
    .line 1288
    move-result-object v11

    .line 1289
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1290
    .line 1291
    .line 1292
    invoke-interface {v10, v11}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 1293
    .line 1294
    .line 1295
    move-result v10

    .line 1296
    const-class v11, Landroidx/camera/camera2/compat/quirk/TorchIsClosedAfterImageCapturingQuirk;

    .line 1297
    .line 1298
    invoke-virtual {p1, v11, v10}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1299
    .line 1300
    .line 1301
    move-result v10

    .line 1302
    if-eqz v10, :cond_3c

    .line 1303
    .line 1304
    new-instance v10, Landroidx/camera/camera2/compat/quirk/TorchIsClosedAfterImageCapturingQuirk;

    .line 1305
    .line 1306
    invoke-direct {v10}, Ljava/lang/Object;-><init>()V

    .line 1307
    .line 1308
    .line 1309
    invoke-virtual {v1, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1310
    .line 1311
    .line 1312
    :cond_3c
    sget-object v10, Landroidx/camera/camera2/compat/quirk/SurfaceOrderQuirk;->a:Ljava/util/List;

    .line 1313
    .line 1314
    invoke-virtual {p0, v9}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1315
    .line 1316
    .line 1317
    move-result v10

    .line 1318
    if-nez v10, :cond_3d

    .line 1319
    .line 1320
    sget-object v10, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 1321
    .line 1322
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1323
    .line 1324
    .line 1325
    invoke-virtual {v10, v9}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1326
    .line 1327
    .line 1328
    move-result v10

    .line 1329
    if-eqz v10, :cond_3e

    .line 1330
    .line 1331
    :cond_3d
    sget-object v10, Landroidx/camera/camera2/compat/quirk/SurfaceOrderQuirk;->a:Ljava/util/List;

    .line 1332
    .line 1333
    sget-object v11, Landroid/os/Build;->HARDWARE:Ljava/lang/String;

    .line 1334
    .line 1335
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1336
    .line 1337
    .line 1338
    invoke-static {}, Ljava/util/Locale;->getDefault()Ljava/util/Locale;

    .line 1339
    .line 1340
    .line 1341
    move-result-object v13

    .line 1342
    invoke-virtual {v13}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1343
    .line 1344
    .line 1345
    invoke-virtual {v11, v13}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 1346
    .line 1347
    .line 1348
    move-result-object v11

    .line 1349
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1350
    .line 1351
    .line 1352
    invoke-interface {v10, v11}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 1353
    .line 1354
    .line 1355
    move-result v10

    .line 1356
    if-eqz v10, :cond_3e

    .line 1357
    .line 1358
    move v10, v3

    .line 1359
    goto :goto_12

    .line 1360
    :cond_3e
    move v10, v4

    .line 1361
    :goto_12
    const-class v11, Landroidx/camera/camera2/compat/quirk/SurfaceOrderQuirk;

    .line 1362
    .line 1363
    invoke-virtual {p1, v11, v10}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1364
    .line 1365
    .line 1366
    move-result v10

    .line 1367
    if-eqz v10, :cond_3f

    .line 1368
    .line 1369
    new-instance v10, Landroidx/camera/camera2/compat/quirk/SurfaceOrderQuirk;

    .line 1370
    .line 1371
    invoke-direct {v10}, Ljava/lang/Object;-><init>()V

    .line 1372
    .line 1373
    .line 1374
    invoke-virtual {v1, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1375
    .line 1376
    .line 1377
    :cond_3f
    const-class v10, Landroidx/camera/camera2/compat/quirk/CaptureSessionOnClosedNotCalledQuirk;

    .line 1378
    .line 1379
    invoke-virtual {p1, v10, v4}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1380
    .line 1381
    .line 1382
    move-result v10

    .line 1383
    if-eqz v10, :cond_40

    .line 1384
    .line 1385
    new-instance v10, Landroidx/camera/camera2/compat/quirk/CaptureSessionOnClosedNotCalledQuirk;

    .line 1386
    .line 1387
    invoke-direct {v10}, Ljava/lang/Object;-><init>()V

    .line 1388
    .line 1389
    .line 1390
    invoke-virtual {v1, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1391
    .line 1392
    .line 1393
    :cond_40
    const-string v10, "OPPO"

    .line 1394
    .line 1395
    invoke-virtual {v10, p0}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1396
    .line 1397
    .line 1398
    move-result v10

    .line 1399
    if-eqz v10, :cond_42

    .line 1400
    .line 1401
    const-string v10, "CPH1931"

    .line 1402
    .line 1403
    invoke-virtual {v10, v2}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1404
    .line 1405
    .line 1406
    move-result v10

    .line 1407
    if-nez v10, :cond_41

    .line 1408
    .line 1409
    const-string v10, "OP4B79L1"

    .line 1410
    .line 1411
    invoke-virtual {v10, v6}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1412
    .line 1413
    .line 1414
    move-result v6

    .line 1415
    if-eqz v6, :cond_42

    .line 1416
    .line 1417
    :cond_41
    move v6, v3

    .line 1418
    goto :goto_13

    .line 1419
    :cond_42
    move v6, v4

    .line 1420
    :goto_13
    const-class v10, Landroidx/camera/camera2/compat/quirk/UnsupportedFormatsQuirk;

    .line 1421
    .line 1422
    invoke-virtual {p1, v10, v6}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1423
    .line 1424
    .line 1425
    move-result v6

    .line 1426
    if-eqz v6, :cond_43

    .line 1427
    .line 1428
    new-instance v6, Landroidx/camera/camera2/compat/quirk/UnsupportedFormatsQuirk;

    .line 1429
    .line 1430
    invoke-direct {v6}, Ljava/lang/Object;-><init>()V

    .line 1431
    .line 1432
    .line 1433
    invoke-virtual {v1, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1434
    .line 1435
    .line 1436
    :cond_43
    sget-object v6, Landroidx/camera/camera2/compat/quirk/ZslDisablerQuirk;->a:Ljava/util/List;

    .line 1437
    .line 1438
    invoke-virtual {p0, v9}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1439
    .line 1440
    .line 1441
    move-result v6

    .line 1442
    if-nez v6, :cond_44

    .line 1443
    .line 1444
    sget-object v6, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 1445
    .line 1446
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1447
    .line 1448
    .line 1449
    invoke-virtual {v6, v9}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1450
    .line 1451
    .line 1452
    move-result v6

    .line 1453
    if-eqz v6, :cond_45

    .line 1454
    .line 1455
    :cond_44
    sget-object v6, Landroidx/camera/camera2/compat/quirk/ZslDisablerQuirk;->a:Ljava/util/List;

    .line 1456
    .line 1457
    invoke-static {v6}, Lc04;->b(Ljava/util/List;)Z

    .line 1458
    .line 1459
    .line 1460
    move-result v6

    .line 1461
    if-nez v6, :cond_4a

    .line 1462
    .line 1463
    :cond_45
    invoke-static {v7}, Ld43;->c(Ljava/lang/String;)Z

    .line 1464
    .line 1465
    .line 1466
    move-result v6

    .line 1467
    if-nez v6, :cond_46

    .line 1468
    .line 1469
    invoke-static {v12}, Ld43;->c(Ljava/lang/String;)Z

    .line 1470
    .line 1471
    .line 1472
    move-result v6

    .line 1473
    if-nez v6, :cond_46

    .line 1474
    .line 1475
    const-string v6, "Poco"

    .line 1476
    .line 1477
    invoke-static {v6}, Ld43;->c(Ljava/lang/String;)Z

    .line 1478
    .line 1479
    .line 1480
    move-result v6

    .line 1481
    if-eqz v6, :cond_47

    .line 1482
    .line 1483
    :cond_46
    sget-object v6, Landroidx/camera/camera2/compat/quirk/ZslDisablerQuirk;->b:Ljava/util/List;

    .line 1484
    .line 1485
    invoke-static {v6}, Lc04;->b(Ljava/util/List;)Z

    .line 1486
    .line 1487
    .line 1488
    move-result v6

    .line 1489
    if-nez v6, :cond_4a

    .line 1490
    .line 1491
    :cond_47
    invoke-virtual {p0, v8}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1492
    .line 1493
    .line 1494
    move-result p0

    .line 1495
    if-nez p0, :cond_48

    .line 1496
    .line 1497
    sget-object p0, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 1498
    .line 1499
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1500
    .line 1501
    .line 1502
    invoke-virtual {p0, v8}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1503
    .line 1504
    .line 1505
    move-result p0

    .line 1506
    if-eqz p0, :cond_49

    .line 1507
    .line 1508
    :cond_48
    sget-object p0, Landroidx/camera/camera2/compat/quirk/ZslDisablerQuirk;->c:Ljava/util/List;

    .line 1509
    .line 1510
    invoke-static {p0}, Lc04;->b(Ljava/util/List;)Z

    .line 1511
    .line 1512
    .line 1513
    move-result p0

    .line 1514
    if-nez p0, :cond_4a

    .line 1515
    .line 1516
    :cond_49
    sget-object p0, Landroidx/camera/camera2/compat/quirk/ZslDisablerQuirk;->d:Ljava/util/List;

    .line 1517
    .line 1518
    invoke-static {p0}, Lc04;->b(Ljava/util/List;)Z

    .line 1519
    .line 1520
    .line 1521
    move-result p0

    .line 1522
    if-nez p0, :cond_4a

    .line 1523
    .line 1524
    move v3, v4

    .line 1525
    :cond_4a
    const-class p0, Landroidx/camera/camera2/compat/quirk/ZslDisablerQuirk;

    .line 1526
    .line 1527
    invoke-virtual {p1, p0, v3}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1528
    .line 1529
    .line 1530
    move-result p0

    .line 1531
    if-eqz p0, :cond_4b

    .line 1532
    .line 1533
    new-instance p0, Landroidx/camera/camera2/compat/quirk/ZslDisablerQuirk;

    .line 1534
    .line 1535
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 1536
    .line 1537
    .line 1538
    invoke-virtual {v1, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1539
    .line 1540
    .line 1541
    :cond_4b
    sget-object p0, Landroidx/camera/camera2/compat/quirk/SmallDisplaySizeQuirk;->a:Ljava/util/Map;

    .line 1542
    .line 1543
    invoke-virtual {v2, v5}, Ljava/lang/String;->toUpperCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 1544
    .line 1545
    .line 1546
    move-result-object v2

    .line 1547
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1548
    .line 1549
    .line 1550
    invoke-interface {p0, v2}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 1551
    .line 1552
    .line 1553
    move-result p0

    .line 1554
    const-class v2, Landroidx/camera/camera2/compat/quirk/SmallDisplaySizeQuirk;

    .line 1555
    .line 1556
    invoke-virtual {p1, v2, p0}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1557
    .line 1558
    .line 1559
    move-result p0

    .line 1560
    if-eqz p0, :cond_4c

    .line 1561
    .line 1562
    new-instance p0, Landroidx/camera/camera2/compat/quirk/SmallDisplaySizeQuirk;

    .line 1563
    .line 1564
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 1565
    .line 1566
    .line 1567
    invoke-virtual {v1, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1568
    .line 1569
    .line 1570
    :cond_4c
    const-class p0, Landroidx/camera/camera2/compat/quirk/PreviewUnderExposureQuirk;

    .line 1571
    .line 1572
    sget-boolean v2, Landroidx/camera/camera2/compat/quirk/PreviewUnderExposureQuirk;->b:Z

    .line 1573
    .line 1574
    invoke-virtual {p1, p0, v2}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1575
    .line 1576
    .line 1577
    move-result p0

    .line 1578
    if-eqz p0, :cond_4d

    .line 1579
    .line 1580
    sget-object p0, Landroidx/camera/camera2/compat/quirk/PreviewUnderExposureQuirk;->a:Landroidx/camera/camera2/compat/quirk/PreviewUnderExposureQuirk;

    .line 1581
    .line 1582
    invoke-virtual {v1, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1583
    .line 1584
    .line 1585
    :cond_4d
    invoke-direct {v0, v1}, Lf82;-><init>(Ljava/util/ArrayList;)V

    .line 1586
    .line 1587
    .line 1588
    sput-object v0, Lxe0;->a:Lf82;

    .line 1589
    .line 1590
    invoke-static {}, Lxe0;->a()Lf82;

    .line 1591
    .line 1592
    .line 1593
    move-result-object p0

    .line 1594
    invoke-static {p0}, Lf82;->d(Lf82;)Ljava/lang/String;

    .line 1595
    .line 1596
    .line 1597
    move-result-object p0

    .line 1598
    const-string p1, "camera2 DeviceQuirks = "

    .line 1599
    .line 1600
    invoke-virtual {p1, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 1601
    .line 1602
    .line 1603
    move-result-object p0

    .line 1604
    const-string p1, "DeviceQuirks"

    .line 1605
    .line 1606
    invoke-static {p1, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 1607
    .line 1608
    .line 1609
    return-void
.end method


# virtual methods
.method public final accept(Ljava/lang/Object;)V
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-byte v1, v0, Lse0;->a:B

    .line 4
    .line 5
    const-string v2, "Xiaomi"

    .line 6
    .line 7
    const-string v4, "motorola"

    .line 8
    .line 9
    const-string v5, "SAMSUNG"

    .line 10
    .line 11
    const-string v6, "Samsung"

    .line 12
    .line 13
    const-string v7, "DeviceQuirks"

    .line 14
    .line 15
    packed-switch v1, :pswitch_data_0

    .line 16
    .line 17
    .line 18
    move-object/from16 v0, p1

    .line 19
    .line 20
    check-cast v0, Ljava/util/Set;

    .line 21
    .line 22
    return-void

    .line 23
    :pswitch_0
    move-object/from16 v0, p1

    .line 24
    .line 25
    check-cast v0, Landroid/net/Uri;

    .line 26
    .line 27
    return-void

    .line 28
    :pswitch_1
    invoke-direct/range {p0 .. p1}, Lse0;->a(Ljava/lang/Object;)V

    .line 29
    .line 30
    .line 31
    return-void

    .line 32
    :pswitch_2
    move-object/from16 v0, p1

    .line 33
    .line 34
    check-cast v0, Lc82;

    .line 35
    .line 36
    new-instance v1, Lf82;

    .line 37
    .line 38
    new-instance v2, Ljava/util/ArrayList;

    .line 39
    .line 40
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 41
    .line 42
    .line 43
    sget v3, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 44
    .line 45
    const/16 v4, 0x21

    .line 46
    .line 47
    if-ge v3, v4, :cond_3

    .line 48
    .line 49
    sget-object v3, Landroid/os/Build;->MANUFACTURER:Ljava/lang/String;

    .line 50
    .line 51
    invoke-virtual {v5, v3}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 52
    .line 53
    .line 54
    move-result v4

    .line 55
    if-eqz v4, :cond_0

    .line 56
    .line 57
    sget-object v4, Landroid/os/Build;->DEVICE:Ljava/lang/String;

    .line 58
    .line 59
    const-string v5, "F2Q"

    .line 60
    .line 61
    invoke-virtual {v5, v4}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 62
    .line 63
    .line 64
    move-result v5

    .line 65
    if-nez v5, :cond_2

    .line 66
    .line 67
    const-string v5, "Q2Q"

    .line 68
    .line 69
    invoke-virtual {v5, v4}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 70
    .line 71
    .line 72
    move-result v4

    .line 73
    if-nez v4, :cond_2

    .line 74
    .line 75
    :cond_0
    const-string v4, "OPPO"

    .line 76
    .line 77
    invoke-virtual {v4, v3}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 78
    .line 79
    .line 80
    move-result v4

    .line 81
    if-eqz v4, :cond_1

    .line 82
    .line 83
    const-string v4, "OP4E75L1"

    .line 84
    .line 85
    sget-object v5, Landroid/os/Build;->DEVICE:Ljava/lang/String;

    .line 86
    .line 87
    invoke-virtual {v4, v5}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 88
    .line 89
    .line 90
    move-result v4

    .line 91
    if-nez v4, :cond_2

    .line 92
    .line 93
    :cond_1
    const-string v4, "LENOVO"

    .line 94
    .line 95
    invoke-virtual {v4, v3}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 96
    .line 97
    .line 98
    move-result v3

    .line 99
    if-eqz v3, :cond_3

    .line 100
    .line 101
    const-string v3, "Q706F"

    .line 102
    .line 103
    sget-object v4, Landroid/os/Build;->DEVICE:Ljava/lang/String;

    .line 104
    .line 105
    invoke-virtual {v3, v4}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 106
    .line 107
    .line 108
    move-result v3

    .line 109
    if-eqz v3, :cond_3

    .line 110
    .line 111
    :cond_2
    const/4 v3, 0x1

    .line 112
    goto :goto_0

    .line 113
    :cond_3
    const/4 v3, 0x0

    .line 114
    :goto_0
    const-class v4, Landroidx/camera/view/internal/compat/quirk/SurfaceViewStretchedQuirk;

    .line 115
    .line 116
    invoke-virtual {v0, v4, v3}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 117
    .line 118
    .line 119
    move-result v3

    .line 120
    if-eqz v3, :cond_4

    .line 121
    .line 122
    new-instance v3, Landroidx/camera/view/internal/compat/quirk/SurfaceViewStretchedQuirk;

    .line 123
    .line 124
    invoke-direct {v3}, Ljava/lang/Object;-><init>()V

    .line 125
    .line 126
    .line 127
    invoke-virtual {v2, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 128
    .line 129
    .line 130
    :cond_4
    const-string v3, "XIAOMI"

    .line 131
    .line 132
    sget-object v4, Landroid/os/Build;->MANUFACTURER:Ljava/lang/String;

    .line 133
    .line 134
    invoke-virtual {v3, v4}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 135
    .line 136
    .line 137
    move-result v3

    .line 138
    if-eqz v3, :cond_5

    .line 139
    .line 140
    const-string v3, "M2101K7AG"

    .line 141
    .line 142
    sget-object v4, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 143
    .line 144
    invoke-virtual {v3, v4}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 145
    .line 146
    .line 147
    move-result v3

    .line 148
    if-eqz v3, :cond_5

    .line 149
    .line 150
    const/4 v8, 0x1

    .line 151
    goto :goto_1

    .line 152
    :cond_5
    const/4 v8, 0x0

    .line 153
    :goto_1
    const-class v3, Landroidx/camera/view/internal/compat/quirk/SurfaceViewNotCroppedByParentQuirk;

    .line 154
    .line 155
    invoke-virtual {v0, v3, v8}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 156
    .line 157
    .line 158
    move-result v0

    .line 159
    if-eqz v0, :cond_6

    .line 160
    .line 161
    new-instance v0, Landroidx/camera/view/internal/compat/quirk/SurfaceViewNotCroppedByParentQuirk;

    .line 162
    .line 163
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 164
    .line 165
    .line 166
    invoke-virtual {v2, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 167
    .line 168
    .line 169
    :cond_6
    invoke-direct {v1, v2}, Lf82;-><init>(Ljava/util/ArrayList;)V

    .line 170
    .line 171
    .line 172
    sput-object v1, Lwe0;->a:Lf82;

    .line 173
    .line 174
    sget-object v0, Lwe0;->a:Lf82;

    .line 175
    .line 176
    invoke-static {v0}, Lf82;->d(Lf82;)Ljava/lang/String;

    .line 177
    .line 178
    .line 179
    move-result-object v0

    .line 180
    const-string v1, "view DeviceQuirks = "

    .line 181
    .line 182
    invoke-virtual {v1, v0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 183
    .line 184
    .line 185
    move-result-object v0

    .line 186
    invoke-static {v7, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 187
    .line 188
    .line 189
    return-void

    .line 190
    :pswitch_3
    move-object/from16 v0, p1

    .line 191
    .line 192
    check-cast v0, Lc82;

    .line 193
    .line 194
    new-instance v1, Lf82;

    .line 195
    .line 196
    new-instance v10, Ljava/util/ArrayList;

    .line 197
    .line 198
    invoke-direct {v10}, Ljava/util/ArrayList;-><init>()V

    .line 199
    .line 200
    .line 201
    sget-object v11, Landroidx/camera/video/internal/compat/quirk/MediaCodecInfoReportIncorrectInfoQuirk;->a:Ljava/util/List;

    .line 202
    .line 203
    sget-object v11, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 204
    .line 205
    const-string v12, "Nokia"

    .line 206
    .line 207
    invoke-virtual {v12, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 208
    .line 209
    .line 210
    move-result v13

    .line 211
    const-string v14, "twist 2 pro"

    .line 212
    .line 213
    const-string v15, "positivo"

    .line 214
    .line 215
    const-string v9, "moto c"

    .line 216
    .line 217
    const-string v8, "Nokia 1"

    .line 218
    .line 219
    if-eqz v13, :cond_7

    .line 220
    .line 221
    sget-object v13, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 222
    .line 223
    invoke-virtual {v8, v13}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 224
    .line 225
    .line 226
    move-result v16

    .line 227
    if-nez v16, :cond_d

    .line 228
    .line 229
    :cond_7
    invoke-virtual {v4, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 230
    .line 231
    .line 232
    move-result v13

    .line 233
    if-eqz v13, :cond_8

    .line 234
    .line 235
    sget-object v13, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 236
    .line 237
    invoke-virtual {v9, v13}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 238
    .line 239
    .line 240
    move-result v16

    .line 241
    if-nez v16, :cond_d

    .line 242
    .line 243
    :cond_8
    const-string v13, "infinix"

    .line 244
    .line 245
    invoke-virtual {v13, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 246
    .line 247
    .line 248
    move-result v13

    .line 249
    if-eqz v13, :cond_9

    .line 250
    .line 251
    sget-object v13, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 252
    .line 253
    const-string v3, "infinix x650"

    .line 254
    .line 255
    invoke-virtual {v3, v13}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 256
    .line 257
    .line 258
    move-result v3

    .line 259
    if-nez v3, :cond_d

    .line 260
    .line 261
    :cond_9
    const-string v3, "LGE"

    .line 262
    .line 263
    invoke-virtual {v3, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 264
    .line 265
    .line 266
    move-result v3

    .line 267
    if-eqz v3, :cond_a

    .line 268
    .line 269
    sget-object v13, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 270
    .line 271
    const-string v3, "LG-X230"

    .line 272
    .line 273
    invoke-virtual {v3, v13}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 274
    .line 275
    .line 276
    move-result v3

    .line 277
    if-nez v3, :cond_d

    .line 278
    .line 279
    :cond_a
    const-string v3, "Huawei"

    .line 280
    .line 281
    invoke-virtual {v3, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 282
    .line 283
    .line 284
    move-result v3

    .line 285
    if-eqz v3, :cond_b

    .line 286
    .line 287
    sget-object v13, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 288
    .line 289
    const-string v3, "mha-l29"

    .line 290
    .line 291
    invoke-virtual {v3, v13}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 292
    .line 293
    .line 294
    move-result v3

    .line 295
    if-nez v3, :cond_d

    .line 296
    .line 297
    :cond_b
    const-string v3, "Redmi"

    .line 298
    .line 299
    invoke-virtual {v3, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 300
    .line 301
    .line 302
    move-result v3

    .line 303
    if-eqz v3, :cond_c

    .line 304
    .line 305
    sget-object v13, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 306
    .line 307
    const-string v3, "Redmi Note 8 Pro"

    .line 308
    .line 309
    invoke-virtual {v3, v13}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 310
    .line 311
    .line 312
    move-result v3

    .line 313
    if-nez v3, :cond_d

    .line 314
    .line 315
    :cond_c
    invoke-virtual {v15, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 316
    .line 317
    .line 318
    move-result v3

    .line 319
    if-eqz v3, :cond_e

    .line 320
    .line 321
    sget-object v13, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 322
    .line 323
    invoke-virtual {v14, v13}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 324
    .line 325
    .line 326
    move-result v3

    .line 327
    if-eqz v3, :cond_e

    .line 328
    .line 329
    :cond_d
    move-object/from16 v17, v7

    .line 330
    .line 331
    :goto_2
    move-object v3, v13

    .line 332
    goto :goto_3

    .line 333
    :cond_e
    sget-object v3, Landroidx/camera/video/internal/compat/quirk/MediaCodecInfoReportIncorrectInfoQuirk;->a:Ljava/util/List;

    .line 334
    .line 335
    sget-object v13, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 336
    .line 337
    move-object/from16 v17, v7

    .line 338
    .line 339
    sget-object v7, Ljava/util/Locale;->US:Ljava/util/Locale;

    .line 340
    .line 341
    invoke-virtual {v13, v7}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 342
    .line 343
    .line 344
    move-result-object v7

    .line 345
    invoke-interface {v3, v7}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 346
    .line 347
    .line 348
    move-result v3

    .line 349
    if-eqz v3, :cond_f

    .line 350
    .line 351
    goto :goto_2

    .line 352
    :goto_3
    const/4 v7, 0x1

    .line 353
    :goto_4
    move-object/from16 p0, v1

    .line 354
    .line 355
    goto :goto_5

    .line 356
    :cond_f
    move-object v3, v13

    .line 357
    const/4 v7, 0x0

    .line 358
    goto :goto_4

    .line 359
    :goto_5
    const-class v1, Landroidx/camera/video/internal/compat/quirk/MediaCodecInfoReportIncorrectInfoQuirk;

    .line 360
    .line 361
    invoke-virtual {v0, v1, v7}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 362
    .line 363
    .line 364
    move-result v1

    .line 365
    if-eqz v1, :cond_10

    .line 366
    .line 367
    new-instance v1, Landroidx/camera/video/internal/compat/quirk/MediaCodecInfoReportIncorrectInfoQuirk;

    .line 368
    .line 369
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 370
    .line 371
    .line 372
    invoke-virtual {v10, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 373
    .line 374
    .line 375
    :cond_10
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 376
    .line 377
    const/16 v7, 0x1f

    .line 378
    .line 379
    if-lt v1, v7, :cond_11

    .line 380
    .line 381
    sget-object v7, Landroidx/camera/video/internal/compat/quirk/CameraUseInconsistentTimebaseQuirk;->b:Ljava/util/HashSet;

    .line 382
    .line 383
    invoke-static {}, Lw4;->o()Ljava/lang/String;

    .line 384
    .line 385
    .line 386
    move-result-object v18

    .line 387
    move-object/from16 p1, v8

    .line 388
    .line 389
    invoke-virtual/range {v18 .. v18}, Ljava/lang/String;->toLowerCase()Ljava/lang/String;

    .line 390
    .line 391
    .line 392
    move-result-object v8

    .line 393
    invoke-virtual {v7, v8}, Ljava/util/HashSet;->contains(Ljava/lang/Object;)Z

    .line 394
    .line 395
    .line 396
    move-result v7

    .line 397
    if-eqz v7, :cond_12

    .line 398
    .line 399
    goto :goto_6

    .line 400
    :cond_11
    move-object/from16 p1, v8

    .line 401
    .line 402
    sget-object v7, Landroidx/camera/video/internal/compat/quirk/CameraUseInconsistentTimebaseQuirk;->a:Ljava/util/HashSet;

    .line 403
    .line 404
    :cond_12
    invoke-virtual {v5, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 405
    .line 406
    .line 407
    move-result v5

    .line 408
    if-eqz v5, :cond_13

    .line 409
    .line 410
    sget-object v5, Landroidx/camera/video/internal/compat/quirk/CameraUseInconsistentTimebaseQuirk;->a:Ljava/util/HashSet;

    .line 411
    .line 412
    sget-object v7, Landroid/os/Build;->HARDWARE:Ljava/lang/String;

    .line 413
    .line 414
    invoke-virtual {v7}, Ljava/lang/String;->toLowerCase()Ljava/lang/String;

    .line 415
    .line 416
    .line 417
    move-result-object v7

    .line 418
    invoke-virtual {v5, v7}, Ljava/util/HashSet;->contains(Ljava/lang/Object;)Z

    .line 419
    .line 420
    .line 421
    move-result v5

    .line 422
    if-nez v5, :cond_14

    .line 423
    .line 424
    :cond_13
    sget-object v5, Landroidx/camera/video/internal/compat/quirk/CameraUseInconsistentTimebaseQuirk;->c:Ljava/util/HashSet;

    .line 425
    .line 426
    invoke-virtual {v13}, Ljava/lang/String;->toLowerCase()Ljava/lang/String;

    .line 427
    .line 428
    .line 429
    move-result-object v7

    .line 430
    invoke-virtual {v5, v7}, Ljava/util/HashSet;->contains(Ljava/lang/Object;)Z

    .line 431
    .line 432
    .line 433
    move-result v5

    .line 434
    if-eqz v5, :cond_15

    .line 435
    .line 436
    :cond_14
    :goto_6
    const/4 v5, 0x1

    .line 437
    goto :goto_7

    .line 438
    :cond_15
    const/4 v5, 0x0

    .line 439
    :goto_7
    const-class v7, Landroidx/camera/video/internal/compat/quirk/CameraUseInconsistentTimebaseQuirk;

    .line 440
    .line 441
    invoke-virtual {v0, v7, v5}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 442
    .line 443
    .line 444
    move-result v5

    .line 445
    if-eqz v5, :cond_16

    .line 446
    .line 447
    new-instance v5, Landroidx/camera/video/internal/compat/quirk/CameraUseInconsistentTimebaseQuirk;

    .line 448
    .line 449
    invoke-direct {v5}, Ljava/lang/Object;-><init>()V

    .line 450
    .line 451
    .line 452
    invoke-virtual {v10, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 453
    .line 454
    .line 455
    :cond_16
    invoke-static {}, Landroidx/camera/video/internal/compat/quirk/ReportedVideoQualityNotSupportedQuirk;->e()Z

    .line 456
    .line 457
    .line 458
    move-result v5

    .line 459
    const-string v7, "vivo 1820"

    .line 460
    .line 461
    if-nez v5, :cond_18

    .line 462
    .line 463
    invoke-static {}, Landroidx/camera/video/internal/compat/quirk/ReportedVideoQualityNotSupportedQuirk;->f()Z

    .line 464
    .line 465
    .line 466
    move-result v5

    .line 467
    if-nez v5, :cond_18

    .line 468
    .line 469
    const-string v5, "Vivo"

    .line 470
    .line 471
    invoke-virtual {v5, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 472
    .line 473
    .line 474
    move-result v5

    .line 475
    if-eqz v5, :cond_17

    .line 476
    .line 477
    invoke-virtual {v7, v3}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 478
    .line 479
    .line 480
    move-result v5

    .line 481
    if-nez v5, :cond_18

    .line 482
    .line 483
    :cond_17
    invoke-static {}, Landroidx/camera/video/internal/compat/quirk/ReportedVideoQualityNotSupportedQuirk;->g()Z

    .line 484
    .line 485
    .line 486
    move-result v5

    .line 487
    if-nez v5, :cond_18

    .line 488
    .line 489
    invoke-static {}, Landroidx/camera/video/internal/compat/quirk/ReportedVideoQualityNotSupportedQuirk;->h()Z

    .line 490
    .line 491
    .line 492
    move-result v5

    .line 493
    if-nez v5, :cond_18

    .line 494
    .line 495
    const/4 v5, 0x0

    .line 496
    goto :goto_8

    .line 497
    :cond_18
    const/4 v5, 0x1

    .line 498
    :goto_8
    const-class v8, Landroidx/camera/video/internal/compat/quirk/ReportedVideoQualityNotSupportedQuirk;

    .line 499
    .line 500
    invoke-virtual {v0, v8, v5}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 501
    .line 502
    .line 503
    move-result v5

    .line 504
    if-eqz v5, :cond_19

    .line 505
    .line 506
    new-instance v5, Landroidx/camera/video/internal/compat/quirk/ReportedVideoQualityNotSupportedQuirk;

    .line 507
    .line 508
    invoke-direct {v5}, Ljava/lang/Object;-><init>()V

    .line 509
    .line 510
    .line 511
    invoke-virtual {v10, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 512
    .line 513
    .line 514
    :cond_19
    invoke-virtual {v15, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 515
    .line 516
    .line 517
    move-result v5

    .line 518
    if-eqz v5, :cond_1a

    .line 519
    .line 520
    invoke-virtual {v14, v3}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 521
    .line 522
    .line 523
    move-result v5

    .line 524
    if-eqz v5, :cond_1a

    .line 525
    .line 526
    const/4 v5, 0x1

    .line 527
    goto :goto_9

    .line 528
    :cond_1a
    const/4 v5, 0x0

    .line 529
    :goto_9
    const-class v8, Landroidx/camera/video/internal/compat/quirk/VideoEncoderCrashQuirk;

    .line 530
    .line 531
    invoke-virtual {v0, v8, v5}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 532
    .line 533
    .line 534
    move-result v5

    .line 535
    if-eqz v5, :cond_1b

    .line 536
    .line 537
    new-instance v5, Landroidx/camera/video/internal/compat/quirk/VideoEncoderCrashQuirk;

    .line 538
    .line 539
    invoke-direct {v5}, Ljava/lang/Object;-><init>()V

    .line 540
    .line 541
    .line 542
    invoke-virtual {v10, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 543
    .line 544
    .line 545
    :cond_1b
    invoke-virtual {v6, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 546
    .line 547
    .line 548
    move-result v5

    .line 549
    if-eqz v5, :cond_1c

    .line 550
    .line 551
    const-string v5, "SM-J260F"

    .line 552
    .line 553
    invoke-virtual {v5, v3}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 554
    .line 555
    .line 556
    move-result v5

    .line 557
    if-nez v5, :cond_21

    .line 558
    .line 559
    :cond_1c
    invoke-virtual {v6, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 560
    .line 561
    .line 562
    move-result v5

    .line 563
    if-eqz v5, :cond_1d

    .line 564
    .line 565
    const-string v5, "SM-J400G"

    .line 566
    .line 567
    invoke-virtual {v5, v3}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 568
    .line 569
    .line 570
    move-result v5

    .line 571
    if-nez v5, :cond_21

    .line 572
    .line 573
    :cond_1d
    invoke-virtual {v6, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 574
    .line 575
    .line 576
    move-result v5

    .line 577
    if-eqz v5, :cond_1e

    .line 578
    .line 579
    const-string v5, "SM-J530F"

    .line 580
    .line 581
    invoke-virtual {v5, v3}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 582
    .line 583
    .line 584
    move-result v5

    .line 585
    if-nez v5, :cond_21

    .line 586
    .line 587
    :cond_1e
    invoke-virtual {v6, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 588
    .line 589
    .line 590
    move-result v5

    .line 591
    if-eqz v5, :cond_1f

    .line 592
    .line 593
    const-string v5, "sm-j600g"

    .line 594
    .line 595
    invoke-virtual {v5, v3}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 596
    .line 597
    .line 598
    move-result v5

    .line 599
    if-nez v5, :cond_21

    .line 600
    .line 601
    :cond_1f
    invoke-virtual {v6, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 602
    .line 603
    .line 604
    move-result v5

    .line 605
    if-eqz v5, :cond_20

    .line 606
    .line 607
    const-string v5, "SM-J701F"

    .line 608
    .line 609
    invoke-virtual {v5, v3}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 610
    .line 611
    .line 612
    move-result v5

    .line 613
    if-nez v5, :cond_21

    .line 614
    .line 615
    :cond_20
    invoke-static {}, Landroidx/camera/video/internal/compat/quirk/ExcludeStretchedVideoQualityQuirk;->f()Z

    .line 616
    .line 617
    .line 618
    move-result v5

    .line 619
    if-nez v5, :cond_21

    .line 620
    .line 621
    invoke-static {}, Landroidx/camera/video/internal/compat/quirk/ExcludeStretchedVideoQualityQuirk;->e()Z

    .line 622
    .line 623
    .line 624
    move-result v5

    .line 625
    if-nez v5, :cond_21

    .line 626
    .line 627
    const/4 v5, 0x0

    .line 628
    goto :goto_a

    .line 629
    :cond_21
    const/4 v5, 0x1

    .line 630
    :goto_a
    const-class v8, Landroidx/camera/video/internal/compat/quirk/ExcludeStretchedVideoQualityQuirk;

    .line 631
    .line 632
    invoke-virtual {v0, v8, v5}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 633
    .line 634
    .line 635
    move-result v5

    .line 636
    if-eqz v5, :cond_22

    .line 637
    .line 638
    new-instance v5, Landroidx/camera/video/internal/compat/quirk/ExcludeStretchedVideoQualityQuirk;

    .line 639
    .line 640
    invoke-direct {v5}, Ljava/lang/Object;-><init>()V

    .line 641
    .line 642
    .line 643
    invoke-virtual {v10, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 644
    .line 645
    .line 646
    :cond_22
    invoke-virtual {v15, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 647
    .line 648
    .line 649
    move-result v5

    .line 650
    if-eqz v5, :cond_23

    .line 651
    .line 652
    invoke-virtual {v14, v13}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 653
    .line 654
    .line 655
    move-result v5

    .line 656
    if-nez v5, :cond_24

    .line 657
    .line 658
    :cond_23
    const-string v5, "itel"

    .line 659
    .line 660
    invoke-virtual {v5, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 661
    .line 662
    .line 663
    move-result v5

    .line 664
    if-eqz v5, :cond_25

    .line 665
    .line 666
    const-string v5, "itel w6004"

    .line 667
    .line 668
    invoke-virtual {v5, v13}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 669
    .line 670
    .line 671
    move-result v5

    .line 672
    if-eqz v5, :cond_25

    .line 673
    .line 674
    :cond_24
    const/4 v5, 0x1

    .line 675
    goto :goto_b

    .line 676
    :cond_25
    const/4 v5, 0x0

    .line 677
    :goto_b
    const-class v8, Landroidx/camera/video/internal/compat/quirk/MediaStoreVideoCannotWrite;

    .line 678
    .line 679
    invoke-virtual {v0, v8, v5}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 680
    .line 681
    .line 682
    move-result v5

    .line 683
    if-eqz v5, :cond_26

    .line 684
    .line 685
    new-instance v5, Landroidx/camera/video/internal/compat/quirk/MediaStoreVideoCannotWrite;

    .line 686
    .line 687
    invoke-direct {v5}, Ljava/lang/Object;-><init>()V

    .line 688
    .line 689
    .line 690
    invoke-virtual {v10, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 691
    .line 692
    .line 693
    :cond_26
    const-string v5, "Sony"

    .line 694
    .line 695
    invoke-virtual {v5, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 696
    .line 697
    .line 698
    move-result v5

    .line 699
    if-eqz v5, :cond_27

    .line 700
    .line 701
    const-string v5, "G3125"

    .line 702
    .line 703
    invoke-virtual {v5, v13}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 704
    .line 705
    .line 706
    move-result v5

    .line 707
    if-eqz v5, :cond_27

    .line 708
    .line 709
    const/4 v5, 0x1

    .line 710
    goto :goto_c

    .line 711
    :cond_27
    const/4 v5, 0x0

    .line 712
    :goto_c
    const-class v8, Landroidx/camera/video/internal/compat/quirk/AudioEncoderIgnoresInputTimestampQuirk;

    .line 713
    .line 714
    invoke-virtual {v0, v8, v5}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 715
    .line 716
    .line 717
    move-result v5

    .line 718
    if-eqz v5, :cond_28

    .line 719
    .line 720
    new-instance v5, Landroidx/camera/video/internal/compat/quirk/AudioEncoderIgnoresInputTimestampQuirk;

    .line 721
    .line 722
    invoke-direct {v5}, Ljava/lang/Object;-><init>()V

    .line 723
    .line 724
    .line 725
    invoke-virtual {v10, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 726
    .line 727
    .line 728
    :cond_28
    invoke-virtual {v6, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 729
    .line 730
    .line 731
    move-result v5

    .line 732
    const/16 v8, 0x1d

    .line 733
    .line 734
    if-eqz v5, :cond_29

    .line 735
    .line 736
    if-ge v1, v8, :cond_29

    .line 737
    .line 738
    const/4 v5, 0x1

    .line 739
    goto :goto_d

    .line 740
    :cond_29
    const/4 v5, 0x0

    .line 741
    :goto_d
    const-class v8, Landroidx/camera/video/internal/compat/quirk/VideoEncoderSuspendDoesNotIncludeSuspendTimeQuirk;

    .line 742
    .line 743
    invoke-virtual {v0, v8, v5}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 744
    .line 745
    .line 746
    move-result v5

    .line 747
    if-eqz v5, :cond_2a

    .line 748
    .line 749
    new-instance v5, Landroidx/camera/video/internal/compat/quirk/VideoEncoderSuspendDoesNotIncludeSuspendTimeQuirk;

    .line 750
    .line 751
    invoke-direct {v5}, Ljava/lang/Object;-><init>()V

    .line 752
    .line 753
    .line 754
    invoke-virtual {v10, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 755
    .line 756
    .line 757
    :cond_2a
    const/16 v5, 0x22

    .line 758
    .line 759
    if-ge v1, v5, :cond_2b

    .line 760
    .line 761
    const/4 v5, 0x1

    .line 762
    goto :goto_e

    .line 763
    :cond_2b
    const/4 v5, 0x0

    .line 764
    :goto_e
    const-class v8, Landroidx/camera/video/internal/compat/quirk/NegativeLatLongSavesIncorrectlyQuirk;

    .line 765
    .line 766
    invoke-virtual {v0, v8, v5}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 767
    .line 768
    .line 769
    move-result v5

    .line 770
    if-eqz v5, :cond_2c

    .line 771
    .line 772
    new-instance v5, Landroidx/camera/video/internal/compat/quirk/NegativeLatLongSavesIncorrectlyQuirk;

    .line 773
    .line 774
    invoke-direct {v5}, Ljava/lang/Object;-><init>()V

    .line 775
    .line 776
    .line 777
    invoke-virtual {v10, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 778
    .line 779
    .line 780
    :cond_2c
    sget-object v5, Landroidx/camera/video/internal/compat/quirk/AudioTimestampFramePositionIncorrectQuirk;->a:Ljava/util/List;

    .line 781
    .line 782
    const-string v5, "oppo"

    .line 783
    .line 784
    invoke-virtual {v5, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 785
    .line 786
    .line 787
    move-result v5

    .line 788
    if-eqz v5, :cond_2d

    .line 789
    .line 790
    sget-object v5, Landroidx/camera/video/internal/compat/quirk/AudioTimestampFramePositionIncorrectQuirk;->a:Ljava/util/List;

    .line 791
    .line 792
    sget-object v8, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 793
    .line 794
    invoke-virtual {v13, v8}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 795
    .line 796
    .line 797
    move-result-object v8

    .line 798
    invoke-interface {v5, v8}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 799
    .line 800
    .line 801
    move-result v5

    .line 802
    if-nez v5, :cond_33

    .line 803
    .line 804
    :cond_2d
    const-string v5, "lge"

    .line 805
    .line 806
    invoke-virtual {v5, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 807
    .line 808
    .line 809
    move-result v5

    .line 810
    if-eqz v5, :cond_2e

    .line 811
    .line 812
    const-string v5, "lg-m250"

    .line 813
    .line 814
    invoke-virtual {v5, v13}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 815
    .line 816
    .line 817
    move-result v5

    .line 818
    if-nez v5, :cond_33

    .line 819
    .line 820
    :cond_2e
    invoke-virtual {v4, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 821
    .line 822
    .line 823
    move-result v5

    .line 824
    if-eqz v5, :cond_2f

    .line 825
    .line 826
    invoke-virtual {v9, v13}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 827
    .line 828
    .line 829
    move-result v5

    .line 830
    if-nez v5, :cond_33

    .line 831
    .line 832
    :cond_2f
    const-string v5, "realme"

    .line 833
    .line 834
    invoke-virtual {v5, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 835
    .line 836
    .line 837
    move-result v5

    .line 838
    if-eqz v5, :cond_30

    .line 839
    .line 840
    const-string v5, "rmx1941"

    .line 841
    .line 842
    invoke-virtual {v5, v13}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 843
    .line 844
    .line 845
    move-result v5

    .line 846
    if-nez v5, :cond_33

    .line 847
    .line 848
    :cond_30
    invoke-virtual {v2, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 849
    .line 850
    .line 851
    move-result v2

    .line 852
    if-eqz v2, :cond_31

    .line 853
    .line 854
    const-string v2, "Redmi 6A"

    .line 855
    .line 856
    invoke-virtual {v2, v13}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 857
    .line 858
    .line 859
    move-result v2

    .line 860
    if-nez v2, :cond_33

    .line 861
    .line 862
    :cond_31
    const-string v2, "vivo"

    .line 863
    .line 864
    invoke-virtual {v2, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 865
    .line 866
    .line 867
    move-result v5

    .line 868
    if-eqz v5, :cond_32

    .line 869
    .line 870
    invoke-virtual {v7, v13}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 871
    .line 872
    .line 873
    move-result v5

    .line 874
    if-nez v5, :cond_33

    .line 875
    .line 876
    :cond_32
    invoke-virtual {v2, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 877
    .line 878
    .line 879
    move-result v2

    .line 880
    if-eqz v2, :cond_34

    .line 881
    .line 882
    const-string v2, "VIVO Y17"

    .line 883
    .line 884
    invoke-virtual {v2, v13}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 885
    .line 886
    .line 887
    move-result v2

    .line 888
    if-eqz v2, :cond_34

    .line 889
    .line 890
    :cond_33
    const/4 v2, 0x1

    .line 891
    goto :goto_f

    .line 892
    :cond_34
    const/4 v2, 0x0

    .line 893
    :goto_f
    const-class v5, Landroidx/camera/video/internal/compat/quirk/AudioTimestampFramePositionIncorrectQuirk;

    .line 894
    .line 895
    invoke-virtual {v0, v5, v2}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 896
    .line 897
    .line 898
    move-result v2

    .line 899
    if-eqz v2, :cond_35

    .line 900
    .line 901
    new-instance v2, Landroidx/camera/video/internal/compat/quirk/AudioTimestampFramePositionIncorrectQuirk;

    .line 902
    .line 903
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 904
    .line 905
    .line 906
    invoke-virtual {v10, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 907
    .line 908
    .line 909
    :cond_35
    invoke-virtual {v4, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 910
    .line 911
    .line 912
    move-result v2

    .line 913
    const-string v5, "moto e5 play"

    .line 914
    .line 915
    if-eqz v2, :cond_36

    .line 916
    .line 917
    invoke-virtual {v5, v13}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 918
    .line 919
    .line 920
    move-result v2

    .line 921
    if-eqz v2, :cond_36

    .line 922
    .line 923
    const/4 v2, 0x1

    .line 924
    goto :goto_10

    .line 925
    :cond_36
    const/4 v2, 0x0

    .line 926
    :goto_10
    const-class v7, Landroidx/camera/video/internal/compat/quirk/ExtraSupportedResolutionQuirk;

    .line 927
    .line 928
    invoke-virtual {v0, v7, v2}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 929
    .line 930
    .line 931
    move-result v2

    .line 932
    if-eqz v2, :cond_37

    .line 933
    .line 934
    new-instance v2, Landroidx/camera/video/internal/compat/quirk/ExtraSupportedResolutionQuirk;

    .line 935
    .line 936
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 937
    .line 938
    .line 939
    invoke-virtual {v10, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 940
    .line 941
    .line 942
    :cond_37
    invoke-virtual {v4, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 943
    .line 944
    .line 945
    move-result v2

    .line 946
    if-eqz v2, :cond_38

    .line 947
    .line 948
    invoke-virtual {v5, v13}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 949
    .line 950
    .line 951
    move-result v2

    .line 952
    if-eqz v2, :cond_38

    .line 953
    .line 954
    const/4 v2, 0x1

    .line 955
    goto :goto_11

    .line 956
    :cond_38
    const/4 v2, 0x0

    .line 957
    :goto_11
    const-class v5, Landroidx/camera/video/internal/compat/quirk/StretchedVideoResolutionQuirk;

    .line 958
    .line 959
    invoke-virtual {v0, v5, v2}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 960
    .line 961
    .line 962
    move-result v2

    .line 963
    if-eqz v2, :cond_39

    .line 964
    .line 965
    new-instance v2, Landroidx/camera/video/internal/compat/quirk/StretchedVideoResolutionQuirk;

    .line 966
    .line 967
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 968
    .line 969
    .line 970
    invoke-virtual {v10, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 971
    .line 972
    .line 973
    :cond_39
    invoke-virtual {v12, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 974
    .line 975
    .line 976
    move-result v2

    .line 977
    if-eqz v2, :cond_3a

    .line 978
    .line 979
    move-object/from16 v2, p1

    .line 980
    .line 981
    invoke-virtual {v2, v13}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 982
    .line 983
    .line 984
    move-result v5

    .line 985
    if-eqz v5, :cond_3b

    .line 986
    .line 987
    const/4 v5, 0x1

    .line 988
    goto :goto_12

    .line 989
    :cond_3a
    move-object/from16 v2, p1

    .line 990
    .line 991
    :cond_3b
    const/4 v5, 0x0

    .line 992
    :goto_12
    const-class v7, Landroidx/camera/video/internal/compat/quirk/CodecStuckOnFlushQuirk;

    .line 993
    .line 994
    invoke-virtual {v0, v7, v5}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 995
    .line 996
    .line 997
    move-result v5

    .line 998
    if-eqz v5, :cond_3c

    .line 999
    .line 1000
    new-instance v5, Landroidx/camera/video/internal/compat/quirk/CodecStuckOnFlushQuirk;

    .line 1001
    .line 1002
    invoke-direct {v5}, Ljava/lang/Object;-><init>()V

    .line 1003
    .line 1004
    .line 1005
    invoke-virtual {v10, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1006
    .line 1007
    .line 1008
    :cond_3c
    invoke-virtual {v4, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1009
    .line 1010
    .line 1011
    move-result v5

    .line 1012
    if-eqz v5, :cond_3d

    .line 1013
    .line 1014
    invoke-virtual {v9, v13}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1015
    .line 1016
    .line 1017
    move-result v5

    .line 1018
    if-eqz v5, :cond_3d

    .line 1019
    .line 1020
    const/4 v5, 0x1

    .line 1021
    goto :goto_13

    .line 1022
    :cond_3d
    const/4 v5, 0x0

    .line 1023
    :goto_13
    const-class v7, Landroidx/camera/video/internal/compat/quirk/StopCodecAfterSurfaceRemovalCrashMediaServerQuirk;

    .line 1024
    .line 1025
    invoke-virtual {v0, v7, v5}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1026
    .line 1027
    .line 1028
    move-result v5

    .line 1029
    if-eqz v5, :cond_3e

    .line 1030
    .line 1031
    new-instance v5, Landroidx/camera/video/internal/compat/quirk/StopCodecAfterSurfaceRemovalCrashMediaServerQuirk;

    .line 1032
    .line 1033
    invoke-direct {v5}, Ljava/lang/Object;-><init>()V

    .line 1034
    .line 1035
    .line 1036
    invoke-virtual {v10, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1037
    .line 1038
    .line 1039
    :cond_3e
    invoke-virtual {v4, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1040
    .line 1041
    .line 1042
    move-result v5

    .line 1043
    if-eqz v5, :cond_3f

    .line 1044
    .line 1045
    invoke-virtual {v9, v3}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1046
    .line 1047
    .line 1048
    move-result v5

    .line 1049
    if-eqz v5, :cond_3f

    .line 1050
    .line 1051
    const/4 v5, 0x1

    .line 1052
    goto :goto_14

    .line 1053
    :cond_3f
    const/4 v5, 0x0

    .line 1054
    :goto_14
    const-class v7, Landroidx/camera/video/internal/compat/quirk/ExtraSupportedQualityQuirk;

    .line 1055
    .line 1056
    invoke-virtual {v0, v7, v5}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1057
    .line 1058
    .line 1059
    move-result v5

    .line 1060
    if-eqz v5, :cond_40

    .line 1061
    .line 1062
    new-instance v5, Landroidx/camera/video/internal/compat/quirk/ExtraSupportedQualityQuirk;

    .line 1063
    .line 1064
    invoke-direct {v5}, Ljava/lang/Object;-><init>()V

    .line 1065
    .line 1066
    .line 1067
    invoke-virtual {v10, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1068
    .line 1069
    .line 1070
    :cond_40
    invoke-virtual {v12, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1071
    .line 1072
    .line 1073
    move-result v5

    .line 1074
    if-eqz v5, :cond_41

    .line 1075
    .line 1076
    invoke-virtual {v2, v13}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1077
    .line 1078
    .line 1079
    move-result v2

    .line 1080
    if-eqz v2, :cond_41

    .line 1081
    .line 1082
    const/4 v2, 0x1

    .line 1083
    goto :goto_15

    .line 1084
    :cond_41
    const/4 v2, 0x0

    .line 1085
    :goto_15
    const-class v5, Landroidx/camera/video/internal/compat/quirk/SignalEosOutputBufferNotComeQuirk;

    .line 1086
    .line 1087
    invoke-virtual {v0, v5, v2}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1088
    .line 1089
    .line 1090
    move-result v2

    .line 1091
    if-eqz v2, :cond_42

    .line 1092
    .line 1093
    new-instance v2, Landroidx/camera/video/internal/compat/quirk/SignalEosOutputBufferNotComeQuirk;

    .line 1094
    .line 1095
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 1096
    .line 1097
    .line 1098
    invoke-virtual {v10, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1099
    .line 1100
    .line 1101
    :cond_42
    invoke-virtual {v4, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1102
    .line 1103
    .line 1104
    move-result v2

    .line 1105
    if-eqz v2, :cond_43

    .line 1106
    .line 1107
    invoke-virtual {v9, v3}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1108
    .line 1109
    .line 1110
    move-result v2

    .line 1111
    if-eqz v2, :cond_43

    .line 1112
    .line 1113
    const/4 v2, 0x1

    .line 1114
    goto :goto_16

    .line 1115
    :cond_43
    const/4 v2, 0x0

    .line 1116
    :goto_16
    const-class v3, Landroidx/camera/video/internal/compat/quirk/SizeCannotEncodeVideoQuirk;

    .line 1117
    .line 1118
    invoke-virtual {v0, v3, v2}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1119
    .line 1120
    .line 1121
    move-result v2

    .line 1122
    if-eqz v2, :cond_44

    .line 1123
    .line 1124
    new-instance v2, Landroidx/camera/video/internal/compat/quirk/SizeCannotEncodeVideoQuirk;

    .line 1125
    .line 1126
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 1127
    .line 1128
    .line 1129
    invoke-virtual {v10, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1130
    .line 1131
    .line 1132
    :cond_44
    sget-boolean v2, Landroidx/camera/video/internal/compat/quirk/PreviewBlackScreenQuirk;->a:Z

    .line 1133
    .line 1134
    if-nez v2, :cond_45

    .line 1135
    .line 1136
    sget-boolean v2, Landroidx/camera/video/internal/compat/quirk/PreviewBlackScreenQuirk;->b:Z

    .line 1137
    .line 1138
    if-nez v2, :cond_45

    .line 1139
    .line 1140
    const/4 v2, 0x0

    .line 1141
    goto :goto_17

    .line 1142
    :cond_45
    const/4 v2, 0x1

    .line 1143
    :goto_17
    const-class v3, Landroidx/camera/video/internal/compat/quirk/PreviewBlackScreenQuirk;

    .line 1144
    .line 1145
    invoke-virtual {v0, v3, v2}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1146
    .line 1147
    .line 1148
    move-result v2

    .line 1149
    if-eqz v2, :cond_46

    .line 1150
    .line 1151
    new-instance v2, Landroidx/camera/video/internal/compat/quirk/PreviewBlackScreenQuirk;

    .line 1152
    .line 1153
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 1154
    .line 1155
    .line 1156
    invoke-virtual {v10, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1157
    .line 1158
    .line 1159
    :cond_46
    const-class v2, Landroidx/camera/video/internal/compat/quirk/PrematureEndOfStreamVideoQuirk;

    .line 1160
    .line 1161
    sget-boolean v3, Landroidx/camera/video/internal/compat/quirk/PrematureEndOfStreamVideoQuirk;->b:Z

    .line 1162
    .line 1163
    invoke-virtual {v0, v2, v3}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1164
    .line 1165
    .line 1166
    move-result v2

    .line 1167
    if-eqz v2, :cond_47

    .line 1168
    .line 1169
    sget-object v2, Landroidx/camera/video/internal/compat/quirk/PrematureEndOfStreamVideoQuirk;->a:Landroidx/camera/video/internal/compat/quirk/PrematureEndOfStreamVideoQuirk;

    .line 1170
    .line 1171
    invoke-virtual {v10, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1172
    .line 1173
    .line 1174
    :cond_47
    const-class v2, Landroidx/camera/video/internal/compat/quirk/MediaCodecDefaultDataSpaceQuirk;

    .line 1175
    .line 1176
    const/4 v3, 0x1

    .line 1177
    invoke-virtual {v0, v2, v3}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1178
    .line 1179
    .line 1180
    move-result v2

    .line 1181
    if-eqz v2, :cond_48

    .line 1182
    .line 1183
    new-instance v2, Landroidx/camera/video/internal/compat/quirk/MediaCodecDefaultDataSpaceQuirk;

    .line 1184
    .line 1185
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 1186
    .line 1187
    .line 1188
    invoke-virtual {v10, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1189
    .line 1190
    .line 1191
    :cond_48
    const-class v2, Landroidx/camera/video/internal/compat/quirk/HdrRepeatingRequestFailureQuirk;

    .line 1192
    .line 1193
    invoke-static {}, Landroidx/camera/video/internal/compat/quirk/HdrRepeatingRequestFailureQuirk;->e()Z

    .line 1194
    .line 1195
    .line 1196
    move-result v3

    .line 1197
    invoke-virtual {v0, v2, v3}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1198
    .line 1199
    .line 1200
    move-result v2

    .line 1201
    if-eqz v2, :cond_49

    .line 1202
    .line 1203
    new-instance v2, Landroidx/camera/video/internal/compat/quirk/HdrRepeatingRequestFailureQuirk;

    .line 1204
    .line 1205
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 1206
    .line 1207
    .line 1208
    invoke-virtual {v10, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1209
    .line 1210
    .line 1211
    :cond_49
    const-class v2, Landroidx/camera/video/internal/compat/quirk/PreviewFreezeAfterHighSpeedRecordingQuirk;

    .line 1212
    .line 1213
    sget-boolean v3, Landroidx/camera/video/internal/compat/quirk/PreviewFreezeAfterHighSpeedRecordingQuirk;->b:Z

    .line 1214
    .line 1215
    invoke-virtual {v0, v2, v3}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1216
    .line 1217
    .line 1218
    move-result v2

    .line 1219
    if-eqz v2, :cond_4a

    .line 1220
    .line 1221
    sget-object v2, Landroidx/camera/video/internal/compat/quirk/PreviewFreezeAfterHighSpeedRecordingQuirk;->a:Landroidx/camera/video/internal/compat/quirk/PreviewFreezeAfterHighSpeedRecordingQuirk;

    .line 1222
    .line 1223
    invoke-virtual {v10, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1224
    .line 1225
    .line 1226
    :cond_4a
    invoke-virtual {v15, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1227
    .line 1228
    .line 1229
    move-result v2

    .line 1230
    if-eqz v2, :cond_4b

    .line 1231
    .line 1232
    invoke-virtual {v14, v13}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1233
    .line 1234
    .line 1235
    move-result v2

    .line 1236
    if-eqz v2, :cond_4b

    .line 1237
    .line 1238
    const/4 v2, 0x1

    .line 1239
    goto :goto_18

    .line 1240
    :cond_4b
    const/4 v2, 0x0

    .line 1241
    :goto_18
    const-class v3, Landroidx/camera/video/internal/compat/quirk/GLProcessingStuckOnCodecFlushQuirk;

    .line 1242
    .line 1243
    invoke-virtual {v0, v3, v2}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1244
    .line 1245
    .line 1246
    move-result v2

    .line 1247
    if-eqz v2, :cond_4c

    .line 1248
    .line 1249
    sget-object v2, Landroidx/camera/video/internal/compat/quirk/GLProcessingStuckOnCodecFlushQuirk;->a:Landroidx/camera/video/internal/compat/quirk/GLProcessingStuckOnCodecFlushQuirk;

    .line 1250
    .line 1251
    invoke-virtual {v10, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1252
    .line 1253
    .line 1254
    :cond_4c
    const-string v2, "SM-N9208"

    .line 1255
    .line 1256
    invoke-static {v2}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 1257
    .line 1258
    .line 1259
    move-result-object v2

    .line 1260
    invoke-virtual {v13}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1261
    .line 1262
    .line 1263
    invoke-static {}, Ljava/util/Locale;->getDefault()Ljava/util/Locale;

    .line 1264
    .line 1265
    .line 1266
    move-result-object v3

    .line 1267
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1268
    .line 1269
    .line 1270
    invoke-virtual {v13, v3}, Ljava/lang/String;->toUpperCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 1271
    .line 1272
    .line 1273
    move-result-object v3

    .line 1274
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1275
    .line 1276
    .line 1277
    invoke-interface {v2, v3}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 1278
    .line 1279
    .line 1280
    move-result v2

    .line 1281
    if-nez v2, :cond_4e

    .line 1282
    .line 1283
    invoke-static {v11, v6}, Lzq2;->j(Ljava/lang/String;Ljava/lang/String;)Z

    .line 1284
    .line 1285
    .line 1286
    move-result v2

    .line 1287
    if-eqz v2, :cond_4d

    .line 1288
    .line 1289
    sget-object v2, Landroid/os/Build;->PRODUCT:Ljava/lang/String;

    .line 1290
    .line 1291
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1292
    .line 1293
    .line 1294
    const-string v3, "zeroflte"

    .line 1295
    .line 1296
    const/4 v4, 0x1

    .line 1297
    invoke-static {v2, v3, v4}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 1298
    .line 1299
    .line 1300
    move-result v2

    .line 1301
    if-nez v2, :cond_4e

    .line 1302
    .line 1303
    :cond_4d
    const/4 v3, 0x0

    .line 1304
    goto :goto_19

    .line 1305
    :cond_4e
    const/4 v3, 0x1

    .line 1306
    :goto_19
    const-class v2, Landroidx/camera/video/internal/compat/quirk/VideoInterlacingQuirk;

    .line 1307
    .line 1308
    invoke-virtual {v0, v2, v3}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1309
    .line 1310
    .line 1311
    move-result v2

    .line 1312
    if-eqz v2, :cond_4f

    .line 1313
    .line 1314
    sget-object v2, Landroidx/camera/video/internal/compat/quirk/VideoInterlacingQuirk;->a:Landroidx/camera/video/internal/compat/quirk/VideoInterlacingQuirk;

    .line 1315
    .line 1316
    invoke-virtual {v10, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1317
    .line 1318
    .line 1319
    :cond_4f
    const/16 v2, 0x1d

    .line 1320
    .line 1321
    if-lt v1, v2, :cond_50

    .line 1322
    .line 1323
    const/4 v8, 0x1

    .line 1324
    goto :goto_1a

    .line 1325
    :cond_50
    const/4 v8, 0x0

    .line 1326
    :goto_1a
    const-class v1, Landroidx/camera/video/internal/compat/quirk/VideoEncoderLeaksThreadOnReleaseWithoutStartQuirk;

    .line 1327
    .line 1328
    invoke-virtual {v0, v1, v8}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1329
    .line 1330
    .line 1331
    move-result v0

    .line 1332
    if-eqz v0, :cond_51

    .line 1333
    .line 1334
    sget-object v0, Landroidx/camera/video/internal/compat/quirk/VideoEncoderLeaksThreadOnReleaseWithoutStartQuirk;->a:Landroidx/camera/video/internal/compat/quirk/VideoEncoderLeaksThreadOnReleaseWithoutStartQuirk;

    .line 1335
    .line 1336
    invoke-virtual {v10, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1337
    .line 1338
    .line 1339
    :cond_51
    move-object/from16 v0, p0

    .line 1340
    .line 1341
    invoke-direct {v0, v10}, Lf82;-><init>(Ljava/util/ArrayList;)V

    .line 1342
    .line 1343
    .line 1344
    sput-object v0, Lve0;->a:Lf82;

    .line 1345
    .line 1346
    sget-object v0, Lve0;->a:Lf82;

    .line 1347
    .line 1348
    invoke-static {v0}, Lf82;->d(Lf82;)Ljava/lang/String;

    .line 1349
    .line 1350
    .line 1351
    move-result-object v0

    .line 1352
    const-string v1, "video DeviceQuirks = "

    .line 1353
    .line 1354
    invoke-virtual {v1, v0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 1355
    .line 1356
    .line 1357
    move-result-object v0

    .line 1358
    move-object/from16 v1, v17

    .line 1359
    .line 1360
    invoke-static {v1, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 1361
    .line 1362
    .line 1363
    return-void

    .line 1364
    :pswitch_4
    move-object v1, v7

    .line 1365
    move-object/from16 v0, p1

    .line 1366
    .line 1367
    check-cast v0, Lc82;

    .line 1368
    .line 1369
    new-instance v3, Lf82;

    .line 1370
    .line 1371
    new-instance v4, Ljava/util/ArrayList;

    .line 1372
    .line 1373
    invoke-direct {v4}, Ljava/util/ArrayList;-><init>()V

    .line 1374
    .line 1375
    .line 1376
    sget v5, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 1377
    .line 1378
    const/16 v7, 0x22

    .line 1379
    .line 1380
    if-ne v5, v7, :cond_52

    .line 1381
    .line 1382
    const/4 v5, 0x1

    .line 1383
    goto :goto_1b

    .line 1384
    :cond_52
    const/4 v5, 0x0

    .line 1385
    :goto_1b
    const-class v7, Landroidx/camera/extensions/internal/compat/quirk/EnsurePostviewFormatEquivalenceQuirk;

    .line 1386
    .line 1387
    invoke-virtual {v0, v7, v5}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1388
    .line 1389
    .line 1390
    move-result v5

    .line 1391
    if-eqz v5, :cond_53

    .line 1392
    .line 1393
    new-instance v5, Landroidx/camera/extensions/internal/compat/quirk/EnsurePostviewFormatEquivalenceQuirk;

    .line 1394
    .line 1395
    invoke-direct {v5}, Ljava/lang/Object;-><init>()V

    .line 1396
    .line 1397
    .line 1398
    invoke-virtual {v4, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1399
    .line 1400
    .line 1401
    :cond_53
    sget-object v5, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 1402
    .line 1403
    invoke-virtual {v2, v5}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1404
    .line 1405
    .line 1406
    move-result v7

    .line 1407
    const-string v8, "dada"

    .line 1408
    .line 1409
    if-eqz v7, :cond_54

    .line 1410
    .line 1411
    sget-object v7, Landroid/os/Build;->DEVICE:Ljava/lang/String;

    .line 1412
    .line 1413
    invoke-virtual {v8, v7}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1414
    .line 1415
    .line 1416
    move-result v7

    .line 1417
    if-eqz v7, :cond_54

    .line 1418
    .line 1419
    const/4 v7, 0x1

    .line 1420
    goto :goto_1c

    .line 1421
    :cond_54
    const/4 v7, 0x0

    .line 1422
    :goto_1c
    const-class v9, Landroidx/camera/extensions/internal/compat/quirk/AvoidPostviewAvailabilityCheckQuirk;

    .line 1423
    .line 1424
    invoke-virtual {v0, v9, v7}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1425
    .line 1426
    .line 1427
    move-result v7

    .line 1428
    if-eqz v7, :cond_55

    .line 1429
    .line 1430
    new-instance v7, Landroidx/camera/extensions/internal/compat/quirk/AvoidPostviewAvailabilityCheckQuirk;

    .line 1431
    .line 1432
    invoke-direct {v7}, Ljava/lang/Object;-><init>()V

    .line 1433
    .line 1434
    .line 1435
    invoke-virtual {v4, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1436
    .line 1437
    .line 1438
    :cond_55
    invoke-virtual {v2, v5}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1439
    .line 1440
    .line 1441
    move-result v2

    .line 1442
    if-eqz v2, :cond_56

    .line 1443
    .line 1444
    sget-object v2, Landroid/os/Build;->DEVICE:Ljava/lang/String;

    .line 1445
    .line 1446
    invoke-virtual {v8, v2}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1447
    .line 1448
    .line 1449
    move-result v2

    .line 1450
    if-eqz v2, :cond_56

    .line 1451
    .line 1452
    const/4 v2, 0x1

    .line 1453
    goto :goto_1d

    .line 1454
    :cond_56
    const/4 v2, 0x0

    .line 1455
    :goto_1d
    const-class v7, Landroidx/camera/extensions/internal/compat/quirk/AvoidCaptureProcessProgressAvailabilityCheckQuirk;

    .line 1456
    .line 1457
    invoke-virtual {v0, v7, v2}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1458
    .line 1459
    .line 1460
    move-result v2

    .line 1461
    if-eqz v2, :cond_57

    .line 1462
    .line 1463
    new-instance v2, Landroidx/camera/extensions/internal/compat/quirk/AvoidCaptureProcessProgressAvailabilityCheckQuirk;

    .line 1464
    .line 1465
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 1466
    .line 1467
    .line 1468
    invoke-virtual {v4, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1469
    .line 1470
    .line 1471
    :cond_57
    invoke-virtual {v6, v5}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1472
    .line 1473
    .line 1474
    move-result v2

    .line 1475
    if-eqz v2, :cond_58

    .line 1476
    .line 1477
    const-string v2, "SM-A528B"

    .line 1478
    .line 1479
    sget-object v5, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 1480
    .line 1481
    invoke-virtual {v2, v5}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1482
    .line 1483
    .line 1484
    move-result v2

    .line 1485
    if-eqz v2, :cond_58

    .line 1486
    .line 1487
    const/4 v8, 0x1

    .line 1488
    goto :goto_1e

    .line 1489
    :cond_58
    const/4 v8, 0x0

    .line 1490
    :goto_1e
    const-class v2, Landroidx/camera/extensions/internal/compat/quirk/ExtensionDisabledQuirk;

    .line 1491
    .line 1492
    invoke-virtual {v0, v2, v8}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1493
    .line 1494
    .line 1495
    move-result v0

    .line 1496
    if-eqz v0, :cond_59

    .line 1497
    .line 1498
    new-instance v0, Landroidx/camera/extensions/internal/compat/quirk/ExtensionDisabledQuirk;

    .line 1499
    .line 1500
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 1501
    .line 1502
    .line 1503
    invoke-virtual {v4, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1504
    .line 1505
    .line 1506
    :cond_59
    invoke-direct {v3, v4}, Lf82;-><init>(Ljava/util/ArrayList;)V

    .line 1507
    .line 1508
    .line 1509
    sput-object v3, Lue0;->a:Lf82;

    .line 1510
    .line 1511
    sget-object v0, Lue0;->a:Lf82;

    .line 1512
    .line 1513
    invoke-static {v0}, Lf82;->d(Lf82;)Ljava/lang/String;

    .line 1514
    .line 1515
    .line 1516
    move-result-object v0

    .line 1517
    const-string v2, "extensions DeviceQuirks = "

    .line 1518
    .line 1519
    invoke-virtual {v2, v0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 1520
    .line 1521
    .line 1522
    move-result-object v0

    .line 1523
    invoke-static {v1, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 1524
    .line 1525
    .line 1526
    return-void

    .line 1527
    :pswitch_5
    move-object v1, v7

    .line 1528
    move-object/from16 v0, p1

    .line 1529
    .line 1530
    check-cast v0, Lc82;

    .line 1531
    .line 1532
    new-instance v2, Lf82;

    .line 1533
    .line 1534
    new-instance v3, Ljava/util/ArrayList;

    .line 1535
    .line 1536
    invoke-direct {v3}, Ljava/util/ArrayList;-><init>()V

    .line 1537
    .line 1538
    .line 1539
    sget-object v5, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 1540
    .line 1541
    const-string v7, "HUAWEI"

    .line 1542
    .line 1543
    invoke-virtual {v7, v5}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1544
    .line 1545
    .line 1546
    move-result v7

    .line 1547
    if-eqz v7, :cond_5a

    .line 1548
    .line 1549
    const-string v7, "SNE-LX1"

    .line 1550
    .line 1551
    sget-object v8, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 1552
    .line 1553
    invoke-virtual {v7, v8}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1554
    .line 1555
    .line 1556
    move-result v7

    .line 1557
    if-nez v7, :cond_5b

    .line 1558
    .line 1559
    :cond_5a
    const-string v7, "HONOR"

    .line 1560
    .line 1561
    invoke-virtual {v7, v5}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1562
    .line 1563
    .line 1564
    move-result v7

    .line 1565
    if-eqz v7, :cond_5c

    .line 1566
    .line 1567
    const-string v7, "STK-LX1"

    .line 1568
    .line 1569
    sget-object v8, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 1570
    .line 1571
    invoke-virtual {v7, v8}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1572
    .line 1573
    .line 1574
    move-result v7

    .line 1575
    if-eqz v7, :cond_5c

    .line 1576
    .line 1577
    :cond_5b
    const/4 v7, 0x1

    .line 1578
    goto :goto_1f

    .line 1579
    :cond_5c
    const/4 v7, 0x0

    .line 1580
    :goto_1f
    const-class v8, Landroidx/camera/core/internal/compat/quirk/ImageCaptureRotationOptionQuirk;

    .line 1581
    .line 1582
    invoke-virtual {v0, v8, v7}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1583
    .line 1584
    .line 1585
    move-result v7

    .line 1586
    if-eqz v7, :cond_5d

    .line 1587
    .line 1588
    new-instance v7, Landroidx/camera/core/internal/compat/quirk/ImageCaptureRotationOptionQuirk;

    .line 1589
    .line 1590
    invoke-direct {v7}, Ljava/lang/Object;-><init>()V

    .line 1591
    .line 1592
    .line 1593
    invoke-virtual {v3, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1594
    .line 1595
    .line 1596
    :cond_5d
    const-class v7, Landroidx/camera/core/internal/compat/quirk/SurfaceOrderQuirk;

    .line 1597
    .line 1598
    const/4 v8, 0x1

    .line 1599
    invoke-virtual {v0, v7, v8}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1600
    .line 1601
    .line 1602
    move-result v7

    .line 1603
    if-eqz v7, :cond_5e

    .line 1604
    .line 1605
    new-instance v7, Landroidx/camera/core/internal/compat/quirk/SurfaceOrderQuirk;

    .line 1606
    .line 1607
    invoke-direct {v7}, Ljava/lang/Object;-><init>()V

    .line 1608
    .line 1609
    .line 1610
    invoke-virtual {v3, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1611
    .line 1612
    .line 1613
    :cond_5e
    sget-object v7, Landroidx/camera/core/internal/compat/quirk/CaptureFailedRetryQuirk;->a:Ljava/util/HashSet;

    .line 1614
    .line 1615
    sget-object v7, Ljava/util/Locale;->US:Ljava/util/Locale;

    .line 1616
    .line 1617
    invoke-virtual {v5, v7}, Ljava/lang/String;->toUpperCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 1618
    .line 1619
    .line 1620
    move-result-object v9

    .line 1621
    sget-object v10, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 1622
    .line 1623
    invoke-virtual {v10, v7}, Ljava/lang/String;->toUpperCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 1624
    .line 1625
    .line 1626
    move-result-object v11

    .line 1627
    sget-object v12, Landroidx/camera/core/internal/compat/quirk/CaptureFailedRetryQuirk;->a:Ljava/util/HashSet;

    .line 1628
    .line 1629
    invoke-static {v9, v11}, Landroid/util/Pair;->create(Ljava/lang/Object;Ljava/lang/Object;)Landroid/util/Pair;

    .line 1630
    .line 1631
    .line 1632
    move-result-object v9

    .line 1633
    invoke-virtual {v12, v9}, Ljava/util/HashSet;->contains(Ljava/lang/Object;)Z

    .line 1634
    .line 1635
    .line 1636
    move-result v9

    .line 1637
    const-class v11, Landroidx/camera/core/internal/compat/quirk/CaptureFailedRetryQuirk;

    .line 1638
    .line 1639
    invoke-virtual {v0, v11, v9}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1640
    .line 1641
    .line 1642
    move-result v9

    .line 1643
    if-eqz v9, :cond_5f

    .line 1644
    .line 1645
    new-instance v9, Landroidx/camera/core/internal/compat/quirk/CaptureFailedRetryQuirk;

    .line 1646
    .line 1647
    invoke-direct {v9}, Ljava/lang/Object;-><init>()V

    .line 1648
    .line 1649
    .line 1650
    invoke-virtual {v3, v9}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1651
    .line 1652
    .line 1653
    :cond_5f
    sget-object v9, Landroidx/camera/core/internal/compat/quirk/LowMemoryQuirk;->a:Ljava/util/HashSet;

    .line 1654
    .line 1655
    invoke-virtual {v10, v7}, Ljava/lang/String;->toUpperCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 1656
    .line 1657
    .line 1658
    move-result-object v11

    .line 1659
    invoke-virtual {v9, v11}, Ljava/util/HashSet;->contains(Ljava/lang/Object;)Z

    .line 1660
    .line 1661
    .line 1662
    move-result v9

    .line 1663
    const-class v11, Landroidx/camera/core/internal/compat/quirk/LowMemoryQuirk;

    .line 1664
    .line 1665
    invoke-virtual {v0, v11, v9}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1666
    .line 1667
    .line 1668
    move-result v9

    .line 1669
    if-eqz v9, :cond_60

    .line 1670
    .line 1671
    new-instance v9, Landroidx/camera/core/internal/compat/quirk/LowMemoryQuirk;

    .line 1672
    .line 1673
    invoke-direct {v9}, Ljava/lang/Object;-><init>()V

    .line 1674
    .line 1675
    .line 1676
    invoke-virtual {v3, v9}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1677
    .line 1678
    .line 1679
    :cond_60
    sget-object v9, Landroidx/camera/core/internal/compat/quirk/LargeJpegImageQuirk;->a:Ljava/util/HashSet;

    .line 1680
    .line 1681
    invoke-virtual {v6, v5}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1682
    .line 1683
    .line 1684
    move-result v9

    .line 1685
    if-nez v9, :cond_61

    .line 1686
    .line 1687
    invoke-static {}, Landroidx/camera/core/internal/compat/quirk/LargeJpegImageQuirk;->e()Z

    .line 1688
    .line 1689
    .line 1690
    move-result v9

    .line 1691
    if-nez v9, :cond_61

    .line 1692
    .line 1693
    const/4 v9, 0x0

    .line 1694
    goto :goto_20

    .line 1695
    :cond_61
    move v9, v8

    .line 1696
    :goto_20
    const-class v11, Landroidx/camera/core/internal/compat/quirk/LargeJpegImageQuirk;

    .line 1697
    .line 1698
    invoke-virtual {v0, v11, v9}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1699
    .line 1700
    .line 1701
    move-result v9

    .line 1702
    if-eqz v9, :cond_62

    .line 1703
    .line 1704
    new-instance v9, Landroidx/camera/core/internal/compat/quirk/LargeJpegImageQuirk;

    .line 1705
    .line 1706
    invoke-direct {v9}, Ljava/lang/Object;-><init>()V

    .line 1707
    .line 1708
    .line 1709
    invoke-virtual {v3, v9}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1710
    .line 1711
    .line 1712
    :cond_62
    sget-object v9, Landroidx/camera/core/internal/compat/quirk/IncorrectJpegMetadataQuirk;->a:Ljava/util/HashSet;

    .line 1713
    .line 1714
    invoke-virtual {v6, v5}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1715
    .line 1716
    .line 1717
    move-result v6

    .line 1718
    if-eqz v6, :cond_63

    .line 1719
    .line 1720
    sget-object v6, Landroidx/camera/core/internal/compat/quirk/IncorrectJpegMetadataQuirk;->a:Ljava/util/HashSet;

    .line 1721
    .line 1722
    sget-object v9, Landroid/os/Build;->DEVICE:Ljava/lang/String;

    .line 1723
    .line 1724
    invoke-virtual {v9, v7}, Ljava/lang/String;->toUpperCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 1725
    .line 1726
    .line 1727
    move-result-object v7

    .line 1728
    invoke-virtual {v6, v7}, Ljava/util/HashSet;->contains(Ljava/lang/Object;)Z

    .line 1729
    .line 1730
    .line 1731
    move-result v6

    .line 1732
    if-eqz v6, :cond_63

    .line 1733
    .line 1734
    move v6, v8

    .line 1735
    goto :goto_21

    .line 1736
    :cond_63
    const/4 v6, 0x0

    .line 1737
    :goto_21
    const-class v7, Landroidx/camera/core/internal/compat/quirk/IncorrectJpegMetadataQuirk;

    .line 1738
    .line 1739
    invoke-virtual {v0, v7, v6}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1740
    .line 1741
    .line 1742
    move-result v6

    .line 1743
    if-eqz v6, :cond_64

    .line 1744
    .line 1745
    new-instance v6, Landroidx/camera/core/internal/compat/quirk/IncorrectJpegMetadataQuirk;

    .line 1746
    .line 1747
    invoke-direct {v6}, Ljava/lang/Object;-><init>()V

    .line 1748
    .line 1749
    .line 1750
    invoke-virtual {v3, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1751
    .line 1752
    .line 1753
    :cond_64
    sget-object v6, Landroidx/camera/core/internal/compat/quirk/ImageCaptureFailedForSpecificCombinationQuirk;->a:Ljava/util/HashSet;

    .line 1754
    .line 1755
    const-string v6, "oneplus"

    .line 1756
    .line 1757
    invoke-virtual {v6, v5}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1758
    .line 1759
    .line 1760
    move-result v6

    .line 1761
    if-eqz v6, :cond_65

    .line 1762
    .line 1763
    const-string v6, "cph2583"

    .line 1764
    .line 1765
    invoke-virtual {v6, v10}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1766
    .line 1767
    .line 1768
    move-result v6

    .line 1769
    if-nez v6, :cond_66

    .line 1770
    .line 1771
    :cond_65
    const-string v6, "google"

    .line 1772
    .line 1773
    invoke-virtual {v6, v5}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1774
    .line 1775
    .line 1776
    move-result v6

    .line 1777
    if-eqz v6, :cond_67

    .line 1778
    .line 1779
    sget-object v6, Landroidx/camera/core/internal/compat/quirk/ImageCaptureFailedForSpecificCombinationQuirk;->a:Ljava/util/HashSet;

    .line 1780
    .line 1781
    invoke-virtual {v10}, Ljava/lang/String;->toLowerCase()Ljava/lang/String;

    .line 1782
    .line 1783
    .line 1784
    move-result-object v7

    .line 1785
    invoke-virtual {v6, v7}, Ljava/util/HashSet;->contains(Ljava/lang/Object;)Z

    .line 1786
    .line 1787
    .line 1788
    move-result v6

    .line 1789
    if-eqz v6, :cond_67

    .line 1790
    .line 1791
    :cond_66
    move v6, v8

    .line 1792
    goto :goto_22

    .line 1793
    :cond_67
    const/4 v6, 0x0

    .line 1794
    :goto_22
    const-class v7, Landroidx/camera/core/internal/compat/quirk/ImageCaptureFailedForSpecificCombinationQuirk;

    .line 1795
    .line 1796
    invoke-virtual {v0, v7, v6}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1797
    .line 1798
    .line 1799
    move-result v6

    .line 1800
    if-eqz v6, :cond_68

    .line 1801
    .line 1802
    new-instance v6, Landroidx/camera/core/internal/compat/quirk/ImageCaptureFailedForSpecificCombinationQuirk;

    .line 1803
    .line 1804
    invoke-direct {v6}, Ljava/lang/Object;-><init>()V

    .line 1805
    .line 1806
    .line 1807
    invoke-virtual {v3, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1808
    .line 1809
    .line 1810
    :cond_68
    sget-object v6, Landroidx/camera/core/internal/compat/quirk/PreviewGreenTintQuirk;->a:Landroidx/camera/core/internal/compat/quirk/PreviewGreenTintQuirk;

    .line 1811
    .line 1812
    invoke-virtual {v4, v5}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1813
    .line 1814
    .line 1815
    move-result v4

    .line 1816
    if-eqz v4, :cond_69

    .line 1817
    .line 1818
    const-string v4, "moto e20"

    .line 1819
    .line 1820
    invoke-virtual {v4, v10}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1821
    .line 1822
    .line 1823
    move-result v4

    .line 1824
    if-eqz v4, :cond_69

    .line 1825
    .line 1826
    move v4, v8

    .line 1827
    goto :goto_23

    .line 1828
    :cond_69
    const/4 v4, 0x0

    .line 1829
    :goto_23
    const-class v5, Landroidx/camera/core/internal/compat/quirk/PreviewGreenTintQuirk;

    .line 1830
    .line 1831
    invoke-virtual {v0, v5, v4}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1832
    .line 1833
    .line 1834
    move-result v4

    .line 1835
    if-eqz v4, :cond_6a

    .line 1836
    .line 1837
    invoke-virtual {v3, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1838
    .line 1839
    .line 1840
    :cond_6a
    const-string v4, "op56dbl1"

    .line 1841
    .line 1842
    sget-object v5, Landroid/os/Build;->DEVICE:Ljava/lang/String;

    .line 1843
    .line 1844
    invoke-virtual {v4, v5}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1845
    .line 1846
    .line 1847
    move-result v4

    .line 1848
    if-nez v4, :cond_6b

    .line 1849
    .line 1850
    const-string v4, "cph2525"

    .line 1851
    .line 1852
    invoke-virtual {v4, v10}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1853
    .line 1854
    .line 1855
    move-result v4

    .line 1856
    if-nez v4, :cond_6b

    .line 1857
    .line 1858
    const/4 v8, 0x0

    .line 1859
    :cond_6b
    const-class v4, Landroidx/camera/core/internal/compat/quirk/SimultaneousRawJpegNotSupportedQuirk;

    .line 1860
    .line 1861
    invoke-virtual {v0, v4, v8}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1862
    .line 1863
    .line 1864
    move-result v0

    .line 1865
    if-eqz v0, :cond_6c

    .line 1866
    .line 1867
    new-instance v0, Landroidx/camera/core/internal/compat/quirk/SimultaneousRawJpegNotSupportedQuirk;

    .line 1868
    .line 1869
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 1870
    .line 1871
    .line 1872
    invoke-virtual {v3, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1873
    .line 1874
    .line 1875
    :cond_6c
    invoke-direct {v2, v3}, Lf82;-><init>(Ljava/util/ArrayList;)V

    .line 1876
    .line 1877
    .line 1878
    sput-object v2, Lte0;->a:Lf82;

    .line 1879
    .line 1880
    sget-object v0, Lte0;->a:Lf82;

    .line 1881
    .line 1882
    invoke-static {v0}, Lf82;->d(Lf82;)Ljava/lang/String;

    .line 1883
    .line 1884
    .line 1885
    move-result-object v0

    .line 1886
    const-string v2, "core DeviceQuirks = "

    .line 1887
    .line 1888
    invoke-virtual {v2, v0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 1889
    .line 1890
    .line 1891
    move-result-object v0

    .line 1892
    invoke-static {v1, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 1893
    .line 1894
    .line 1895
    return-void

    .line 1896
    nop

    .line 1897
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
