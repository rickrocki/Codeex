.class public final Lhk2;
.super Lgk2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static c(Lm33;Landroid/util/Size;)Lhk2;
    .locals 11

    .line 1
    sget-object v0, Lm33;->G:Lce;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-interface {p0, v0, v1}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    check-cast v0, Ljw;

    .line 9
    .line 10
    if-eqz v0, :cond_10

    .line 11
    .line 12
    new-instance v0, Lhk2;

    .line 13
    .line 14
    invoke-direct {v0}, Lgk2;-><init>()V

    .line 15
    .line 16
    .line 17
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    sget-object v2, Lm33;->E:Lce;

    .line 21
    .line 22
    invoke-interface {p0, v2, v1}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v2

    .line 26
    check-cast v2, Llk2;

    .line 27
    .line 28
    sget-object v3, Li02;->Y:Li02;

    .line 29
    .line 30
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 31
    .line 32
    .line 33
    invoke-static {}, Llk2;->a()Llk2;

    .line 34
    .line 35
    .line 36
    move-result-object v4

    .line 37
    iget-object v4, v4, Llk2;->g:Lix;

    .line 38
    .line 39
    iget v4, v4, Lix;->c:I

    .line 40
    .line 41
    iget-object v5, v0, Lgk2;->d:Ljava/util/ArrayList;

    .line 42
    .line 43
    iget-object v6, v0, Lgk2;->c:Ljava/util/ArrayList;

    .line 44
    .line 45
    iget-object v7, v0, Lgk2;->b:Lhx;

    .line 46
    .line 47
    if-eqz v2, :cond_4

    .line 48
    .line 49
    iget-object v3, v2, Llk2;->g:Lix;

    .line 50
    .line 51
    iget v4, v3, Lix;->c:I

    .line 52
    .line 53
    iget-object v8, v2, Llk2;->c:Ljava/util/List;

    .line 54
    .line 55
    invoke-interface {v8}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 56
    .line 57
    .line 58
    move-result-object v8

    .line 59
    :cond_0
    :goto_0
    invoke-interface {v8}, Ljava/util/Iterator;->hasNext()Z

    .line 60
    .line 61
    .line 62
    move-result v9

    .line 63
    if-eqz v9, :cond_1

    .line 64
    .line 65
    invoke-interface {v8}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 66
    .line 67
    .line 68
    move-result-object v9

    .line 69
    check-cast v9, Landroid/hardware/camera2/CameraDevice$StateCallback;

    .line 70
    .line 71
    invoke-virtual {v6, v9}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 72
    .line 73
    .line 74
    move-result v10

    .line 75
    if-nez v10, :cond_0

    .line 76
    .line 77
    invoke-virtual {v6, v9}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 78
    .line 79
    .line 80
    goto :goto_0

    .line 81
    :cond_1
    iget-object v2, v2, Llk2;->d:Ljava/util/List;

    .line 82
    .line 83
    invoke-interface {v2}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 84
    .line 85
    .line 86
    move-result-object v2

    .line 87
    :cond_2
    :goto_1
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 88
    .line 89
    .line 90
    move-result v8

    .line 91
    if-eqz v8, :cond_3

    .line 92
    .line 93
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 94
    .line 95
    .line 96
    move-result-object v8

    .line 97
    check-cast v8, Landroid/hardware/camera2/CameraCaptureSession$StateCallback;

    .line 98
    .line 99
    invoke-virtual {v5, v8}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 100
    .line 101
    .line 102
    move-result v9

    .line 103
    if-nez v9, :cond_2

    .line 104
    .line 105
    invoke-virtual {v5, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 106
    .line 107
    .line 108
    goto :goto_1

    .line 109
    :cond_3
    iget-object v2, v3, Lix;->d:Ljava/util/List;

    .line 110
    .line 111
    invoke-virtual {v7, v2}, Lhx;->b(Ljava/util/Collection;)V

    .line 112
    .line 113
    .line 114
    iget-object v3, v3, Lix;->b:Li02;

    .line 115
    .line 116
    :cond_4
    invoke-static {v3}, Lcu1;->k(Lb50;)Lcu1;

    .line 117
    .line 118
    .line 119
    move-result-object v2

    .line 120
    iput-object v2, v7, Lhx;->a0:Ljava/lang/Object;

    .line 121
    .line 122
    instance-of v2, p0, Lu42;

    .line 123
    .line 124
    const/16 v3, 0x8

    .line 125
    .line 126
    if-eqz v2, :cond_5

    .line 127
    .line 128
    sget-object v2, Lx42;->a:Landroid/util/Rational;

    .line 129
    .line 130
    const-class v2, Landroidx/camera/camera2/compat/quirk/PreviewPixelHDRnetQuirk;

    .line 131
    .line 132
    invoke-static {}, Lxe0;->a()Lf82;

    .line 133
    .line 134
    .line 135
    move-result-object v8

    .line 136
    invoke-virtual {v8, v2}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 137
    .line 138
    .line 139
    move-result-object v2

    .line 140
    check-cast v2, Landroidx/camera/camera2/compat/quirk/PreviewPixelHDRnetQuirk;

    .line 141
    .line 142
    if-eqz v2, :cond_5

    .line 143
    .line 144
    sget-object v2, Lx42;->a:Landroid/util/Rational;

    .line 145
    .line 146
    new-instance v8, Landroid/util/Rational;

    .line 147
    .line 148
    invoke-virtual {p1}, Landroid/util/Size;->getWidth()I

    .line 149
    .line 150
    .line 151
    move-result v9

    .line 152
    invoke-virtual {p1}, Landroid/util/Size;->getHeight()I

    .line 153
    .line 154
    .line 155
    move-result p1

    .line 156
    invoke-direct {v8, v9, p1}, Landroid/util/Rational;-><init>(II)V

    .line 157
    .line 158
    .line 159
    invoke-static {v2, v8}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 160
    .line 161
    .line 162
    move-result p1

    .line 163
    if-nez p1, :cond_5

    .line 164
    .line 165
    invoke-static {}, Lcu1;->j()Lcu1;

    .line 166
    .line 167
    .line 168
    move-result-object p1

    .line 169
    sget-object v2, Landroid/hardware/camera2/CaptureRequest;->TONEMAP_MODE:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 170
    .line 171
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 172
    .line 173
    .line 174
    const/4 v8, 0x2

    .line 175
    invoke-static {v8}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 176
    .line 177
    .line 178
    move-result-object v8

    .line 179
    invoke-static {v2}, Llw3;->a(Landroid/hardware/camera2/CaptureRequest$Key;)Lce;

    .line 180
    .line 181
    .line 182
    move-result-object v2

    .line 183
    invoke-virtual {p1, v2, v8}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 184
    .line 185
    .line 186
    new-instance v2, Lyp;

    .line 187
    .line 188
    invoke-static {p1}, Li02;->d(Lb50;)Li02;

    .line 189
    .line 190
    .line 191
    move-result-object p1

    .line 192
    invoke-direct {v2, p1, v3}, Lcg2;-><init>(Ljava/lang/Object;B)V

    .line 193
    .line 194
    .line 195
    invoke-virtual {v7, v2}, Lhx;->e(Lb50;)V

    .line 196
    .line 197
    .line 198
    :cond_5
    new-instance p1, Lyp;

    .line 199
    .line 200
    invoke-direct {p1, p0, v3}, Lcg2;-><init>(Ljava/lang/Object;B)V

    .line 201
    .line 202
    .line 203
    invoke-virtual {p1, v4}, Lyp;->U(I)I

    .line 204
    .line 205
    .line 206
    move-result v2

    .line 207
    iput v2, v7, Lhx;->X:I

    .line 208
    .line 209
    sget-object v2, Lyp;->g0:Lce;

    .line 210
    .line 211
    invoke-interface {p0, v2, v1}, Lb50;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 212
    .line 213
    .line 214
    move-result-object v2

    .line 215
    check-cast v2, Landroid/hardware/camera2/CameraDevice$StateCallback;

    .line 216
    .line 217
    if-eqz v2, :cond_6

    .line 218
    .line 219
    invoke-virtual {v6, v2}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 220
    .line 221
    .line 222
    move-result v4

    .line 223
    if-nez v4, :cond_6

    .line 224
    .line 225
    invoke-virtual {v6, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 226
    .line 227
    .line 228
    :cond_6
    sget-object v2, Lyp;->h0:Lce;

    .line 229
    .line 230
    invoke-interface {p0, v2, v1}, Lb50;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 231
    .line 232
    .line 233
    move-result-object v2

    .line 234
    check-cast v2, Landroid/hardware/camera2/CameraCaptureSession$StateCallback;

    .line 235
    .line 236
    if-eqz v2, :cond_7

    .line 237
    .line 238
    invoke-virtual {v5, v2}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 239
    .line 240
    .line 241
    move-result v4

    .line 242
    if-nez v4, :cond_7

    .line 243
    .line 244
    invoke-virtual {v5, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 245
    .line 246
    .line 247
    :cond_7
    invoke-static {p1}, Lyp;->V(Lyp;)Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;

    .line 248
    .line 249
    .line 250
    move-result-object v2

    .line 251
    if-eqz v2, :cond_8

    .line 252
    .line 253
    new-instance v4, Lgw;

    .line 254
    .line 255
    invoke-direct {v4, v2}, Lgw;-><init>(Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;)V

    .line 256
    .line 257
    .line 258
    invoke-virtual {v7, v4}, Lhx;->c(Lqq;)V

    .line 259
    .line 260
    .line 261
    iget-object v2, v0, Lgk2;->e:Ljava/util/ArrayList;

    .line 262
    .line 263
    invoke-virtual {v2, v4}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 264
    .line 265
    .line 266
    move-result v5

    .line 267
    if-nez v5, :cond_8

    .line 268
    .line 269
    invoke-virtual {v2, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 270
    .line 271
    .line 272
    :cond_8
    invoke-static {p1}, Lyp;->W(Lyp;)Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;

    .line 273
    .line 274
    .line 275
    move-result-object p1

    .line 276
    if-eqz p1, :cond_9

    .line 277
    .line 278
    new-instance v2, Lgw;

    .line 279
    .line 280
    invoke-direct {v2, p1}, Lgw;-><init>(Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;)V

    .line 281
    .line 282
    .line 283
    invoke-virtual {v7, v2}, Lhx;->c(Lqq;)V

    .line 284
    .line 285
    .line 286
    :cond_9
    invoke-interface {p0}, Lm33;->B()I

    .line 287
    .line 288
    .line 289
    move-result p1

    .line 290
    if-eqz p1, :cond_a

    .line 291
    .line 292
    if-eqz p1, :cond_a

    .line 293
    .line 294
    sget-object v2, Lm33;->Q:Lce;

    .line 295
    .line 296
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 297
    .line 298
    .line 299
    move-result-object p1

    .line 300
    invoke-virtual {v7, v2, p1}, Lhx;->d(Lce;Ljava/lang/Object;)V

    .line 301
    .line 302
    .line 303
    :cond_a
    invoke-interface {p0}, Lm33;->x()I

    .line 304
    .line 305
    .line 306
    move-result p1

    .line 307
    if-eqz p1, :cond_b

    .line 308
    .line 309
    if-eqz p1, :cond_b

    .line 310
    .line 311
    sget-object v2, Lm33;->R:Lce;

    .line 312
    .line 313
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 314
    .line 315
    .line 316
    move-result-object p1

    .line 317
    invoke-virtual {v7, v2, p1}, Lhx;->d(Lce;Ljava/lang/Object;)V

    .line 318
    .line 319
    .line 320
    :cond_b
    invoke-static {}, Lcu1;->j()Lcu1;

    .line 321
    .line 322
    .line 323
    move-result-object p1

    .line 324
    sget-object v2, Lyp;->m0:Lce;

    .line 325
    .line 326
    invoke-interface {p0, v2, v1}, Lb50;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 327
    .line 328
    .line 329
    move-result-object v4

    .line 330
    check-cast v4, Ljava/lang/String;

    .line 331
    .line 332
    if-eqz v4, :cond_c

    .line 333
    .line 334
    invoke-virtual {p1, v2, v4}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 335
    .line 336
    .line 337
    :cond_c
    sget-object v2, Lyp;->k0:Lce;

    .line 338
    .line 339
    invoke-interface {p0, v2, v1}, Lb50;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 340
    .line 341
    .line 342
    move-result-object v4

    .line 343
    check-cast v4, Ljava/lang/Long;

    .line 344
    .line 345
    if-eqz v4, :cond_d

    .line 346
    .line 347
    invoke-virtual {v4}, Ljava/lang/Number;->longValue()J

    .line 348
    .line 349
    .line 350
    move-result-wide v4

    .line 351
    invoke-static {v4, v5}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 352
    .line 353
    .line 354
    move-result-object v4

    .line 355
    invoke-virtual {p1, v2, v4}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 356
    .line 357
    .line 358
    :cond_d
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 359
    .line 360
    const/16 v4, 0x1f

    .line 361
    .line 362
    if-lt v2, v4, :cond_e

    .line 363
    .line 364
    sget-object v4, Lyp;->u0:Lce;

    .line 365
    .line 366
    invoke-interface {p0, v4, v1}, Lb50;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 367
    .line 368
    .line 369
    move-result-object v5

    .line 370
    check-cast v5, Ljava/util/Set;

    .line 371
    .line 372
    if-eqz v5, :cond_e

    .line 373
    .line 374
    invoke-virtual {p1, v4, v5}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 375
    .line 376
    .line 377
    :cond_e
    const/16 v4, 0x22

    .line 378
    .line 379
    if-lt v2, v4, :cond_f

    .line 380
    .line 381
    sget-object v2, Lyp;->r0:Lce;

    .line 382
    .line 383
    invoke-interface {p0, v2, v1}, Lb50;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 384
    .line 385
    .line 386
    move-result-object v1

    .line 387
    check-cast v1, Ljava/lang/Integer;

    .line 388
    .line 389
    if-eqz v1, :cond_f

    .line 390
    .line 391
    invoke-virtual {v1}, Ljava/lang/Number;->intValue()I

    .line 392
    .line 393
    .line 394
    move-result v1

    .line 395
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 396
    .line 397
    .line 398
    move-result-object v1

    .line 399
    invoke-virtual {p1, v2, v1}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 400
    .line 401
    .line 402
    :cond_f
    invoke-virtual {v7, p1}, Lhx;->e(Lb50;)V

    .line 403
    .line 404
    .line 405
    new-instance p1, La93;

    .line 406
    .line 407
    const/4 v1, 0x6

    .line 408
    invoke-direct {p1, v1}, La93;-><init>(B)V

    .line 409
    .line 410
    .line 411
    new-instance v1, Lql;

    .line 412
    .line 413
    const/4 v2, 0x1

    .line 414
    invoke-direct {v1, p1, p0, v2}, Lql;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 415
    .line 416
    .line 417
    invoke-interface {p0, v1}, Lb50;->a(Lql;)V

    .line 418
    .line 419
    .line 420
    new-instance p0, Lcg2;

    .line 421
    .line 422
    iget-object p1, p1, La93;->X:Ljava/lang/Object;

    .line 423
    .line 424
    check-cast p1, Lcu1;

    .line 425
    .line 426
    invoke-static {p1}, Li02;->d(Lb50;)Li02;

    .line 427
    .line 428
    .line 429
    move-result-object p1

    .line 430
    invoke-direct {p0, p1, v3}, Lcg2;-><init>(Ljava/lang/Object;B)V

    .line 431
    .line 432
    .line 433
    invoke-virtual {v7, p0}, Lhx;->e(Lb50;)V

    .line 434
    .line 435
    .line 436
    return-object v0

    .line 437
    :cond_10
    invoke-virtual {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 438
    .line 439
    .line 440
    move-result-object p1

    .line 441
    sget-object v0, Lxu2;->B:Lce;

    .line 442
    .line 443
    invoke-interface {p0, v0, p1}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 444
    .line 445
    .line 446
    move-result-object p0

    .line 447
    check-cast p0, Ljava/lang/String;

    .line 448
    .line 449
    const-string p1, "Implementation is missing option unpacker for "

    .line 450
    .line 451
    invoke-static {p0, p1}, Lp42;->e(Ljava/lang/Object;Ljava/lang/String;)V

    .line 452
    .line 453
    .line 454
    return-object v1
.end method


# virtual methods
.method public final a(Lzc0;Lzi0;Ljava/lang/String;I)V
    .locals 1

    .line 1
    invoke-static {p1}, Lnf;->a(Lzc0;)Ll8;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    iput-object p3, v0, Ll8;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    if-eqz p2, :cond_0

    .line 8
    .line 9
    iput-object p2, v0, Ll8;->b0:Ljava/lang/Object;

    .line 10
    .line 11
    invoke-static {p4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 12
    .line 13
    .line 14
    move-result-object p2

    .line 15
    iput-object p2, v0, Ll8;->Z:Ljava/lang/Object;

    .line 16
    .line 17
    invoke-virtual {v0}, Ll8;->d()Lnf;

    .line 18
    .line 19
    .line 20
    move-result-object p2

    .line 21
    iget-object p3, p0, Lgk2;->a:Ljava/util/LinkedHashSet;

    .line 22
    .line 23
    invoke-interface {p3, p2}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 24
    .line 25
    .line 26
    iget-object p0, p0, Lgk2;->b:Lhx;

    .line 27
    .line 28
    iget-object p0, p0, Lhx;->Z:Ljava/lang/Object;

    .line 29
    .line 30
    check-cast p0, Ljava/util/HashSet;

    .line 31
    .line 32
    invoke-virtual {p0, p1}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 33
    .line 34
    .line 35
    return-void

    .line 36
    :cond_0
    const-string p0, "Null dynamicRange"

    .line 37
    .line 38
    invoke-static {p0}, Lkk;->n(Ljava/lang/String;)V

    .line 39
    .line 40
    .line 41
    return-void
.end method

.method public final b()Llk2;
    .locals 10

    .line 1
    new-instance v0, Llk2;

    .line 2
    .line 3
    new-instance v1, Ljava/util/ArrayList;

    .line 4
    .line 5
    iget-object v2, p0, Lgk2;->a:Ljava/util/LinkedHashSet;

    .line 6
    .line 7
    invoke-direct {v1, v2}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 8
    .line 9
    .line 10
    new-instance v2, Ljava/util/ArrayList;

    .line 11
    .line 12
    iget-object v3, p0, Lgk2;->c:Ljava/util/ArrayList;

    .line 13
    .line 14
    invoke-direct {v2, v3}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 15
    .line 16
    .line 17
    new-instance v3, Ljava/util/ArrayList;

    .line 18
    .line 19
    iget-object v4, p0, Lgk2;->d:Ljava/util/ArrayList;

    .line 20
    .line 21
    invoke-direct {v3, v4}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 22
    .line 23
    .line 24
    new-instance v4, Ljava/util/ArrayList;

    .line 25
    .line 26
    iget-object v5, p0, Lgk2;->e:Ljava/util/ArrayList;

    .line 27
    .line 28
    invoke-direct {v4, v5}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 29
    .line 30
    .line 31
    iget-object v5, p0, Lgk2;->b:Lhx;

    .line 32
    .line 33
    invoke-virtual {v5}, Lhx;->g()Lix;

    .line 34
    .line 35
    .line 36
    move-result-object v5

    .line 37
    iget-object v6, p0, Lgk2;->f:Lik2;

    .line 38
    .line 39
    iget-object v7, p0, Lgk2;->g:Landroid/hardware/camera2/params/InputConfiguration;

    .line 40
    .line 41
    iget v8, p0, Lgk2;->h:I

    .line 42
    .line 43
    iget-object v9, p0, Lgk2;->i:Lnf;

    .line 44
    .line 45
    invoke-direct/range {v0 .. v9}, Llk2;-><init>(Ljava/util/ArrayList;Ljava/util/ArrayList;Ljava/util/ArrayList;Ljava/util/ArrayList;Lix;Ljk2;Landroid/hardware/camera2/params/InputConfiguration;ILnf;)V

    .line 46
    .line 47
    .line 48
    return-object v0
.end method
