.class public final Lkn;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Lbx2;

.field public final b:Lzo;

.field public final c:Lzp;

.field public final d:Ltp;

.field public final e:Lnu0;

.field public final f:Ljava/lang/Object;

.field public final g:Ljava/util/LinkedHashSet;


# direct methods
.method public constructor <init>(Lbx2;Lzo;Lzp;Ltp;Lnu0;Landroid/content/Context;)V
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
    iput-object p1, p0, Lkn;->a:Lbx2;

    .line 17
    .line 18
    iput-object p2, p0, Lkn;->b:Lzo;

    .line 19
    .line 20
    iput-object p3, p0, Lkn;->c:Lzp;

    .line 21
    .line 22
    iput-object p4, p0, Lkn;->d:Ltp;

    .line 23
    .line 24
    iput-object p5, p0, Lkn;->e:Lnu0;

    .line 25
    .line 26
    new-instance p1, Ljava/lang/Object;

    .line 27
    .line 28
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 29
    .line 30
    .line 31
    iput-object p1, p0, Lkn;->f:Ljava/lang/Object;

    .line 32
    .line 33
    new-instance p1, Ljava/util/LinkedHashSet;

    .line 34
    .line 35
    invoke-direct {p1}, Ljava/util/LinkedHashSet;-><init>()V

    .line 36
    .line 37
    .line 38
    iput-object p1, p0, Lkn;->g:Ljava/util/LinkedHashSet;

    .line 39
    .line 40
    return-void
.end method


# virtual methods
.method public final a(Ljs;Ls60;)Ljava/lang/Object;
    .locals 29

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    move-object/from16 v2, p2

    .line 6
    .line 7
    instance-of v3, v2, Lin;

    .line 8
    .line 9
    if-eqz v3, :cond_0

    .line 10
    .line 11
    move-object v3, v2

    .line 12
    check-cast v3, Lin;

    .line 13
    .line 14
    iget v4, v3, Lin;->b0:I

    .line 15
    .line 16
    const/high16 v5, -0x80000000

    .line 17
    .line 18
    and-int v6, v4, v5

    .line 19
    .line 20
    if-eqz v6, :cond_0

    .line 21
    .line 22
    sub-int/2addr v4, v5

    .line 23
    iput v4, v3, Lin;->b0:I

    .line 24
    .line 25
    goto :goto_0

    .line 26
    :cond_0
    new-instance v3, Lin;

    .line 27
    .line 28
    invoke-direct {v3, v0, v2}, Lin;-><init>(Lkn;Ls60;)V

    .line 29
    .line 30
    .line 31
    :goto_0
    iget-object v2, v3, Lin;->Z:Ljava/lang/Object;

    .line 32
    .line 33
    iget v4, v3, Lin;->b0:I

    .line 34
    .line 35
    const-string v5, "CXCP"

    .line 36
    .line 37
    iget-object v0, v0, Lkn;->b:Lzo;

    .line 38
    .line 39
    const/4 v6, 0x2

    .line 40
    const/4 v7, 0x0

    .line 41
    const/4 v8, 0x1

    .line 42
    const/4 v9, 0x0

    .line 43
    sget-object v10, Lq70;->W:Lq70;

    .line 44
    .line 45
    if-eqz v4, :cond_3

    .line 46
    .line 47
    if-eq v4, v8, :cond_2

    .line 48
    .line 49
    if-ne v4, v6, :cond_1

    .line 50
    .line 51
    iget-object v0, v3, Lin;->Y:Ljava/lang/Object;

    .line 52
    .line 53
    invoke-static {v0}, Ljk;->j(Ljava/lang/Object;)Landroid/hardware/camera2/params/SessionConfiguration;

    .line 54
    .line 55
    .line 56
    move-result-object v0

    .line 57
    iget-object v1, v3, Lin;->X:Lxr;

    .line 58
    .line 59
    iget-object v3, v3, Lin;->W:Ljs;

    .line 60
    .line 61
    invoke-static {v2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 62
    .line 63
    .line 64
    move-object v4, v0

    .line 65
    goto/16 :goto_6

    .line 66
    .line 67
    :cond_1
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 68
    .line 69
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 70
    .line 71
    .line 72
    return-object v7

    .line 73
    :cond_2
    iget-object v1, v3, Lin;->W:Ljs;

    .line 74
    .line 75
    invoke-static {v2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 76
    .line 77
    .line 78
    goto :goto_1

    .line 79
    :cond_3
    invoke-static {v2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 80
    .line 81
    .line 82
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 83
    .line 84
    const/16 v4, 0x23

    .line 85
    .line 86
    if-ge v2, v4, :cond_4

    .line 87
    .line 88
    new-instance v0, Lc50;

    .line 89
    .line 90
    invoke-direct {v0, v9}, Lc50;-><init>(I)V

    .line 91
    .line 92
    .line 93
    return-object v0

    .line 94
    :cond_4
    iget-object v2, v1, Ljs;->a:Ljava/lang/String;

    .line 95
    .line 96
    iput-object v1, v3, Lin;->W:Ljs;

    .line 97
    .line 98
    iput v8, v3, Lin;->b0:I

    .line 99
    .line 100
    invoke-virtual {v0, v2, v3}, Lzo;->a(Ljava/lang/String;Ls60;)Ljava/lang/Object;

    .line 101
    .line 102
    .line 103
    move-result-object v2

    .line 104
    if-eq v2, v10, :cond_d

    .line 105
    .line 106
    :goto_1
    check-cast v2, Lxr;

    .line 107
    .line 108
    iget v4, v1, Ljs;->h:I

    .line 109
    .line 110
    iget-object v11, v1, Ljs;->a:Ljava/lang/String;

    .line 111
    .line 112
    if-nez v4, :cond_5

    .line 113
    .line 114
    move v4, v9

    .line 115
    goto :goto_2

    .line 116
    :cond_5
    if-ne v4, v8, :cond_6

    .line 117
    .line 118
    move v4, v8

    .line 119
    goto :goto_2

    .line 120
    :cond_6
    if-ne v4, v6, :cond_7

    .line 121
    .line 122
    invoke-static {v4}, Lix3;->b(I)Ljava/lang/String;

    .line 123
    .line 124
    .line 125
    move-result-object v0

    .line 126
    const-string v1, "Unsupported session mode: "

    .line 127
    .line 128
    invoke-virtual {v1, v0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 129
    .line 130
    .line 131
    move-result-object v0

    .line 132
    invoke-static {v5, v0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 133
    .line 134
    .line 135
    new-instance v0, Lc50;

    .line 136
    .line 137
    invoke-direct {v0, v9}, Lc50;-><init>(I)V

    .line 138
    .line 139
    .line 140
    return-object v0

    .line 141
    :cond_7
    :goto_2
    new-instance v12, Ljava/util/LinkedHashSet;

    .line 142
    .line 143
    invoke-direct {v12}, Ljava/util/LinkedHashSet;-><init>()V

    .line 144
    .line 145
    .line 146
    iget-object v13, v1, Ljs;->b:Ljava/util/List;

    .line 147
    .line 148
    invoke-interface {v13}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 149
    .line 150
    .line 151
    move-result-object v13

    .line 152
    :cond_8
    invoke-interface {v13}, Ljava/util/Iterator;->hasNext()Z

    .line 153
    .line 154
    .line 155
    move-result v14

    .line 156
    if-eqz v14, :cond_c

    .line 157
    .line 158
    invoke-interface {v13}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 159
    .line 160
    .line 161
    move-result-object v14

    .line 162
    check-cast v14, Lwv;

    .line 163
    .line 164
    iget-object v14, v14, Lwv;->a:Ljava/util/List;

    .line 165
    .line 166
    invoke-interface {v14}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 167
    .line 168
    .line 169
    move-result-object v14

    .line 170
    :cond_9
    :goto_3
    invoke-interface {v14}, Ljava/util/Iterator;->hasNext()Z

    .line 171
    .line 172
    .line 173
    move-result v15

    .line 174
    if-eqz v15, :cond_8

    .line 175
    .line 176
    invoke-interface {v14}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 177
    .line 178
    .line 179
    move-result-object v15

    .line 180
    check-cast v15, Lw02;

    .line 181
    .line 182
    iget v7, v15, Lw02;->b:I

    .line 183
    .line 184
    iget-object v9, v15, Lw02;->c:Ljava/lang/String;

    .line 185
    .line 186
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 187
    .line 188
    .line 189
    move-result-object v17

    .line 190
    sget-object v18, Lhw1;->f0:Lhw1;

    .line 191
    .line 192
    iget-object v7, v15, Lw02;->d:Ly02;

    .line 193
    .line 194
    iget-object v8, v15, Lw02;->e:Lc12;

    .line 195
    .line 196
    iget-object v6, v15, Lw02;->f:Lx02;

    .line 197
    .line 198
    move-object/from16 v21, v6

    .line 199
    .line 200
    iget-object v6, v15, Lw02;->g:La12;

    .line 201
    .line 202
    move-object/from16 v22, v6

    .line 203
    .line 204
    iget-object v6, v15, Lw02;->i:Ljava/util/List;

    .line 205
    .line 206
    iget-object v15, v15, Lw02;->a:Landroid/util/Size;

    .line 207
    .line 208
    if-nez v9, :cond_a

    .line 209
    .line 210
    const/16 v16, 0x0

    .line 211
    .line 212
    goto :goto_4

    .line 213
    :cond_a
    invoke-virtual {v9, v11}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 214
    .line 215
    .line 216
    move-result v16

    .line 217
    :goto_4
    if-nez v16, :cond_b

    .line 218
    .line 219
    move-object/from16 v27, v9

    .line 220
    .line 221
    goto :goto_5

    .line 222
    :cond_b
    const/16 v27, 0x0

    .line 223
    .line 224
    :goto_5
    const/16 v28, 0x600

    .line 225
    .line 226
    const/16 v16, 0x0

    .line 227
    .line 228
    const/16 v25, 0x0

    .line 229
    .line 230
    const/16 v26, 0x0

    .line 231
    .line 232
    move-object/from16 v23, v6

    .line 233
    .line 234
    move-object/from16 v19, v7

    .line 235
    .line 236
    move-object/from16 v20, v8

    .line 237
    .line 238
    move-object/from16 v24, v15

    .line 239
    .line 240
    invoke-static/range {v16 .. v28}, La24;->h(Landroid/view/Surface;Ljava/lang/Integer;Lhw1;Ly02;Lc12;Lx02;La12;Ljava/util/List;Landroid/util/Size;ZILjava/lang/String;I)Lc6;

    .line 241
    .line 242
    .line 243
    move-result-object v6

    .line 244
    if-eqz v6, :cond_9

    .line 245
    .line 246
    const-class v7, Landroid/hardware/camera2/params/OutputConfiguration;

    .line 247
    .line 248
    invoke-virtual {v6, v7}, Lc6;->c(Ljava/lang/Class;)Ljava/lang/Object;

    .line 249
    .line 250
    .line 251
    move-result-object v6

    .line 252
    check-cast v6, Landroid/hardware/camera2/params/OutputConfiguration;

    .line 253
    .line 254
    if-eqz v6, :cond_9

    .line 255
    .line 256
    invoke-interface {v12, v6}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 257
    .line 258
    .line 259
    goto :goto_3

    .line 260
    :cond_c
    invoke-static {v12}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 261
    .line 262
    .line 263
    move-result-object v6

    .line 264
    invoke-static {v4, v6}, Lb7;->h(ILjava/util/List;)Landroid/hardware/camera2/params/SessionConfiguration;

    .line 265
    .line 266
    .line 267
    move-result-object v4

    .line 268
    iput-object v1, v3, Lin;->W:Ljs;

    .line 269
    .line 270
    iput-object v2, v3, Lin;->X:Lxr;

    .line 271
    .line 272
    iput-object v4, v3, Lin;->Y:Ljava/lang/Object;

    .line 273
    .line 274
    const/4 v6, 0x2

    .line 275
    iput v6, v3, Lin;->b0:I

    .line 276
    .line 277
    invoke-virtual {v0, v11, v3}, Lzo;->b(Ljava/lang/String;Ls60;)Ljava/lang/Object;

    .line 278
    .line 279
    .line 280
    move-result-object v0

    .line 281
    if-ne v0, v10, :cond_e

    .line 282
    .line 283
    :cond_d
    return-object v10

    .line 284
    :cond_e
    move-object v3, v1

    .line 285
    move-object v1, v2

    .line 286
    move-object v2, v0

    .line 287
    :goto_6
    check-cast v2, Lup;

    .line 288
    .line 289
    if-eqz v2, :cond_17

    .line 290
    .line 291
    iget v0, v3, Ljs;->f:I

    .line 292
    .line 293
    iget-object v6, v2, Lup;->b:Ljava/lang/String;

    .line 294
    .line 295
    iget-object v7, v2, Lup;->c:Lvp;

    .line 296
    .line 297
    :try_start_0
    iget-object v2, v2, Lup;->a:Landroid/hardware/camera2/CameraDevice$CameraDeviceSetup;

    .line 298
    .line 299
    invoke-static {v2, v0}, Lb7;->d(Landroid/hardware/camera2/CameraDevice$CameraDeviceSetup;I)Landroid/hardware/camera2/CaptureRequest$Builder;

    .line 300
    .line 301
    .line 302
    move-result-object v0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 303
    goto/16 :goto_a

    .line 304
    .line 305
    :catch_0
    move-exception v0

    .line 306
    instance-of v2, v0, Landroid/hardware/camera2/CameraAccessException;

    .line 307
    .line 308
    if-eqz v2, :cond_14

    .line 309
    .line 310
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 311
    .line 312
    .line 313
    move-result-object v2

    .line 314
    const-string v8, "Failed to execute call: Camera encountered an error: "

    .line 315
    .line 316
    invoke-static {v8, v2, v5}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 317
    .line 318
    .line 319
    check-cast v0, Landroid/hardware/camera2/CameraAccessException;

    .line 320
    .line 321
    invoke-virtual {v0}, Landroid/hardware/camera2/CameraAccessException;->getReason()I

    .line 322
    .line 323
    .line 324
    move-result v2

    .line 325
    const/4 v8, 0x3

    .line 326
    const/4 v9, 0x1

    .line 327
    if-eq v2, v9, :cond_13

    .line 328
    .line 329
    const/4 v9, 0x2

    .line 330
    if-eq v2, v9, :cond_12

    .line 331
    .line 332
    if-eq v2, v8, :cond_11

    .line 333
    .line 334
    const/4 v8, 0x4

    .line 335
    if-eq v2, v8, :cond_10

    .line 336
    .line 337
    const/4 v8, 0x5

    .line 338
    if-eq v2, v8, :cond_f

    .line 339
    .line 340
    new-instance v2, Ljava/lang/StringBuilder;

    .line 341
    .line 342
    const-string v8, "Unexpected CameraAccessException: "

    .line 343
    .line 344
    invoke-direct {v2, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 345
    .line 346
    .line 347
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 348
    .line 349
    .line 350
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 351
    .line 352
    .line 353
    move-result-object v0

    .line 354
    invoke-static {v5, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 355
    .line 356
    .line 357
    const/16 v0, 0xb

    .line 358
    .line 359
    :goto_7
    const/4 v9, 0x1

    .line 360
    goto :goto_8

    .line 361
    :cond_f
    move v0, v9

    .line 362
    goto :goto_7

    .line 363
    :cond_10
    const/4 v0, 0x1

    .line 364
    goto :goto_7

    .line 365
    :cond_11
    const/4 v0, 0x0

    .line 366
    goto :goto_7

    .line 367
    :cond_12
    const/4 v0, 0x6

    .line 368
    goto :goto_7

    .line 369
    :cond_13
    move v0, v8

    .line 370
    :goto_8
    invoke-virtual {v7, v0, v6, v9}, Lvp;->a(ILjava/lang/String;Z)V

    .line 371
    .line 372
    .line 373
    goto :goto_9

    .line 374
    :cond_14
    instance-of v2, v0, Ljava/lang/IllegalArgumentException;

    .line 375
    .line 376
    if-nez v2, :cond_16

    .line 377
    .line 378
    instance-of v2, v0, Ljava/lang/SecurityException;

    .line 379
    .line 380
    if-nez v2, :cond_16

    .line 381
    .line 382
    instance-of v2, v0, Ljava/lang/UnsupportedOperationException;

    .line 383
    .line 384
    if-nez v2, :cond_16

    .line 385
    .line 386
    instance-of v2, v0, Ljava/lang/NullPointerException;

    .line 387
    .line 388
    if-nez v2, :cond_16

    .line 389
    .line 390
    instance-of v2, v0, Ljava/lang/IllegalStateException;

    .line 391
    .line 392
    if-eqz v2, :cond_15

    .line 393
    .line 394
    const-string v0, "Failed to execute call: Camera may be closed"

    .line 395
    .line 396
    invoke-static {v5, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 397
    .line 398
    .line 399
    goto :goto_9

    .line 400
    :cond_15
    throw v0

    .line 401
    :cond_16
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 402
    .line 403
    .line 404
    move-result-object v0

    .line 405
    const-string v2, "Failed to execute call: Unexpected exception: "

    .line 406
    .line 407
    invoke-static {v2, v0, v5}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 408
    .line 409
    .line 410
    const/16 v0, 0x9

    .line 411
    .line 412
    const/4 v2, 0x0

    .line 413
    invoke-virtual {v7, v0, v6, v2}, Lvp;->a(ILjava/lang/String;Z)V

    .line 414
    .line 415
    .line 416
    :cond_17
    :goto_9
    const/4 v0, 0x0

    .line 417
    :goto_a
    if-eqz v0, :cond_1b

    .line 418
    .line 419
    iget-object v2, v3, Ljs;->g:Ljava/util/Map;

    .line 420
    .line 421
    invoke-interface {v2}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 422
    .line 423
    .line 424
    move-result-object v2

    .line 425
    invoke-interface {v2}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 426
    .line 427
    .line 428
    move-result-object v2

    .line 429
    :cond_18
    :goto_b
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 430
    .line 431
    .line 432
    move-result v3

    .line 433
    if-eqz v3, :cond_1a

    .line 434
    .line 435
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 436
    .line 437
    .line 438
    move-result-object v3

    .line 439
    check-cast v3, Ljava/util/Map$Entry;

    .line 440
    .line 441
    invoke-interface {v3}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 442
    .line 443
    .line 444
    move-result-object v5

    .line 445
    invoke-interface {v3}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 446
    .line 447
    .line 448
    move-result-object v3

    .line 449
    instance-of v6, v5, Landroid/hardware/camera2/CaptureRequest$Key;

    .line 450
    .line 451
    if-eqz v6, :cond_19

    .line 452
    .line 453
    check-cast v5, Landroid/hardware/camera2/CaptureRequest$Key;

    .line 454
    .line 455
    goto :goto_c

    .line 456
    :cond_19
    const/4 v5, 0x0

    .line 457
    :goto_c
    if-eqz v5, :cond_18

    .line 458
    .line 459
    invoke-virtual {v0, v5, v3}, Landroid/hardware/camera2/CaptureRequest$Builder;->set(Landroid/hardware/camera2/CaptureRequest$Key;Ljava/lang/Object;)V

    .line 460
    .line 461
    .line 462
    goto :goto_b

    .line 463
    :cond_1a
    invoke-virtual {v0}, Landroid/hardware/camera2/CaptureRequest$Builder;->build()Landroid/hardware/camera2/CaptureRequest;

    .line 464
    .line 465
    .line 466
    move-result-object v0

    .line 467
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 468
    .line 469
    .line 470
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 471
    .line 472
    .line 473
    invoke-static {v4, v0}, Lv0;->n(Landroid/hardware/camera2/params/SessionConfiguration;Landroid/hardware/camera2/CaptureRequest;)V

    .line 474
    .line 475
    .line 476
    :cond_1b
    if-eqz v1, :cond_1c

    .line 477
    .line 478
    invoke-interface {v1, v4}, Lxr;->a(Landroid/hardware/camera2/params/SessionConfiguration;)Lwr;

    .line 479
    .line 480
    .line 481
    move-result-object v0

    .line 482
    iget-byte v0, v0, Lwr;->a:B

    .line 483
    .line 484
    new-instance v7, Ljava/lang/Integer;

    .line 485
    .line 486
    invoke-direct {v7, v0}, Ljava/lang/Integer;-><init>(I)V

    .line 487
    .line 488
    .line 489
    goto :goto_d

    .line 490
    :cond_1c
    const/4 v7, 0x0

    .line 491
    :goto_d
    if-eqz v7, :cond_1d

    .line 492
    .line 493
    invoke-virtual {v7}, Ljava/lang/Integer;->intValue()I

    .line 494
    .line 495
    .line 496
    move-result v0

    .line 497
    new-instance v1, Lc50;

    .line 498
    .line 499
    invoke-direct {v1, v0}, Lc50;-><init>(I)V

    .line 500
    .line 501
    .line 502
    return-object v1

    .line 503
    :cond_1d
    new-instance v0, Lc50;

    .line 504
    .line 505
    const/4 v2, 0x0

    .line 506
    invoke-direct {v0, v2}, Lc50;-><init>(I)V

    .line 507
    .line 508
    .line 509
    return-object v0
.end method
