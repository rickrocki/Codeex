.class public final Lu81;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public W:Ljava/io/File;

.field public X:Lmc2;

.field public Y:Lpc2;

.field public Z:Z

.field public a0:Z

.field public final synthetic b0:Lv81;

.field public final synthetic c0:Lcom/margelo/nitro/camera/CapturePhotoSettings;

.field public final synthetic d0:Lcom/margelo/nitro/camera/CapturePhotoCallbacks;


# direct methods
.method public constructor <init>(Lv81;Lcom/margelo/nitro/camera/CapturePhotoSettings;Lcom/margelo/nitro/camera/CapturePhotoCallbacks;Lq60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lu81;->b0:Lv81;

    .line 2
    .line 3
    iput-object p2, p0, Lu81;->c0:Lcom/margelo/nitro/camera/CapturePhotoSettings;

    .line 4
    .line 5
    iput-object p3, p0, Lu81;->d0:Lcom/margelo/nitro/camera/CapturePhotoCallbacks;

    .line 6
    .line 7
    const/4 p1, 0x1

    .line 8
    invoke-direct {p0, p1, p4}, Lht2;-><init>(ILq60;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final create(Lq60;)Lq60;
    .locals 3

    .line 1
    new-instance v0, Lu81;

    .line 2
    .line 3
    iget-object v1, p0, Lu81;->c0:Lcom/margelo/nitro/camera/CapturePhotoSettings;

    .line 4
    .line 5
    iget-object v2, p0, Lu81;->d0:Lcom/margelo/nitro/camera/CapturePhotoCallbacks;

    .line 6
    .line 7
    iget-object p0, p0, Lu81;->b0:Lv81;

    .line 8
    .line 9
    invoke-direct {v0, p0, v1, v2, p1}, Lu81;-><init>(Lv81;Lcom/margelo/nitro/camera/CapturePhotoSettings;Lcom/margelo/nitro/camera/CapturePhotoCallbacks;Lq60;)V

    .line 10
    .line 11
    .line 12
    return-object v0
.end method

.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p1, Lq60;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lu81;->create(Lq60;)Lq60;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lu81;

    .line 8
    .line 9
    sget-object p1, Ln13;->a:Ln13;

    .line 10
    .line 11
    invoke-virtual {p0, p1}, Lu81;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 26

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 4
    .line 5
    .line 6
    iget-boolean v1, v0, Lu81;->a0:Z

    .line 7
    .line 8
    iget-object v2, v0, Lu81;->d0:Lcom/margelo/nitro/camera/CapturePhotoCallbacks;

    .line 9
    .line 10
    const/4 v3, 0x0

    .line 11
    const/4 v4, 0x1

    .line 12
    const/4 v5, 0x0

    .line 13
    if-eqz v1, :cond_1

    .line 14
    .line 15
    if-ne v1, v4, :cond_0

    .line 16
    .line 17
    iget-boolean v1, v0, Lu81;->Z:Z

    .line 18
    .line 19
    iget-object v6, v0, Lu81;->Y:Lpc2;

    .line 20
    .line 21
    iget-object v7, v0, Lu81;->X:Lmc2;

    .line 22
    .line 23
    iget-object v0, v0, Lu81;->W:Ljava/io/File;

    .line 24
    .line 25
    move-object v13, v0

    .line 26
    move/from16 v21, v1

    .line 27
    .line 28
    move-object/from16 v0, p1

    .line 29
    .line 30
    goto/16 :goto_7

    .line 31
    .line 32
    :cond_0
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 33
    .line 34
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 35
    .line 36
    .line 37
    return-object v5

    .line 38
    :cond_1
    iget-object v1, v0, Lu81;->b0:Lv81;

    .line 39
    .line 40
    iget-object v7, v1, Lv81;->Z:Lac1;

    .line 41
    .line 42
    if-eqz v7, :cond_17

    .line 43
    .line 44
    const-string v6, "HybridCameraPhotoOutputSpec"

    .line 45
    .line 46
    const-string v8, "Capturing Photo to file..."

    .line 47
    .line 48
    invoke-static {v6, v8}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 49
    .line 50
    .line 51
    invoke-virtual {v1}, Lv81;->l()Z

    .line 52
    .line 53
    .line 54
    move-result v12

    .line 55
    iget-object v6, v0, Lu81;->c0:Lcom/margelo/nitro/camera/CapturePhotoSettings;

    .line 56
    .line 57
    invoke-virtual {v6}, Lcom/margelo/nitro/camera/CapturePhotoSettings;->getEnableShutterSound()Ljava/lang/Boolean;

    .line 58
    .line 59
    .line 60
    move-result-object v8

    .line 61
    if-eqz v8, :cond_2

    .line 62
    .line 63
    invoke-virtual {v8}, Ljava/lang/Boolean;->booleanValue()Z

    .line 64
    .line 65
    .line 66
    move-result v8

    .line 67
    goto :goto_0

    .line 68
    :cond_2
    move v8, v4

    .line 69
    :goto_0
    if-nez v8, :cond_3

    .line 70
    .line 71
    invoke-static {}, Llj3;->e()Z

    .line 72
    .line 73
    .line 74
    move-result v8

    .line 75
    if-nez v8, :cond_3

    .line 76
    .line 77
    move v8, v3

    .line 78
    goto :goto_1

    .line 79
    :cond_3
    move v8, v4

    .line 80
    :goto_1
    invoke-virtual {v6}, Lcom/margelo/nitro/camera/CapturePhotoSettings;->getFlashMode()Lcom/margelo/nitro/camera/FlashMode;

    .line 81
    .line 82
    .line 83
    move-result-object v9

    .line 84
    const/4 v10, 0x3

    .line 85
    const/4 v11, 0x2

    .line 86
    if-eqz v9, :cond_6

    .line 87
    .line 88
    sget-object v13, Lct0;->a:[I

    .line 89
    .line 90
    invoke-virtual {v9}, Ljava/lang/Enum;->ordinal()I

    .line 91
    .line 92
    .line 93
    move-result v14

    .line 94
    aget v13, v13, v14

    .line 95
    .line 96
    if-eq v13, v4, :cond_5

    .line 97
    .line 98
    if-eq v13, v11, :cond_6

    .line 99
    .line 100
    if-ne v13, v10, :cond_4

    .line 101
    .line 102
    move v9, v3

    .line 103
    goto :goto_2

    .line 104
    :cond_4
    invoke-static {v9}, Loy3;->c(Ljava/lang/Object;)V

    .line 105
    .line 106
    .line 107
    throw v5

    .line 108
    :cond_5
    move v9, v4

    .line 109
    goto :goto_2

    .line 110
    :cond_6
    move v9, v11

    .line 111
    :goto_2
    invoke-virtual {v7, v9}, Lac1;->N(I)V

    .line 112
    .line 113
    .line 114
    invoke-virtual {v6}, Lcom/margelo/nitro/camera/CapturePhotoSettings;->getLocation()Lcom/margelo/nitro/camera/HybridLocationSpec;

    .line 115
    .line 116
    .line 117
    move-result-object v9

    .line 118
    if-nez v9, :cond_16

    .line 119
    .line 120
    iget-object v6, v1, Lv81;->W:Lcom/margelo/nitro/camera/PhotoOutputOptions;

    .line 121
    .line 122
    invoke-virtual {v6}, Lcom/margelo/nitro/camera/PhotoOutputOptions;->getContainerFormat()Lcom/margelo/nitro/camera/TargetPhotoContainerFormat;

    .line 123
    .line 124
    .line 125
    move-result-object v6

    .line 126
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 127
    .line 128
    .line 129
    sget-object v9, Le22;->b:[I

    .line 130
    .line 131
    invoke-virtual {v6}, Ljava/lang/Enum;->ordinal()I

    .line 132
    .line 133
    .line 134
    move-result v13

    .line 135
    aget v9, v9, v13

    .line 136
    .line 137
    if-eq v9, v4, :cond_a

    .line 138
    .line 139
    if-eq v9, v11, :cond_9

    .line 140
    .line 141
    if-eq v9, v10, :cond_8

    .line 142
    .line 143
    const/4 v10, 0x4

    .line 144
    if-ne v9, v10, :cond_7

    .line 145
    .line 146
    sget-object v6, Lcom/margelo/nitro/camera/PhotoContainerFormat;->JPEG:Lcom/margelo/nitro/camera/PhotoContainerFormat;

    .line 147
    .line 148
    goto :goto_3

    .line 149
    :cond_7
    invoke-static {v6}, Loy3;->c(Ljava/lang/Object;)V

    .line 150
    .line 151
    .line 152
    throw v5

    .line 153
    :cond_8
    sget-object v6, Lcom/margelo/nitro/camera/PhotoContainerFormat;->JPEG:Lcom/margelo/nitro/camera/PhotoContainerFormat;

    .line 154
    .line 155
    goto :goto_3

    .line 156
    :cond_9
    sget-object v6, Lcom/margelo/nitro/camera/PhotoContainerFormat;->HEIC:Lcom/margelo/nitro/camera/PhotoContainerFormat;

    .line 157
    .line 158
    goto :goto_3

    .line 159
    :cond_a
    sget-object v6, Lcom/margelo/nitro/camera/PhotoContainerFormat;->DNG:Lcom/margelo/nitro/camera/PhotoContainerFormat;

    .line 160
    .line 161
    :goto_3
    invoke-static {v6}, Lev3;->b(Lcom/margelo/nitro/camera/PhotoContainerFormat;)Ljava/lang/String;

    .line 162
    .line 163
    .line 164
    move-result-object v6

    .line 165
    const-string v9, "VisionCamera_"

    .line 166
    .line 167
    invoke-static {v9, v6}, Ljava/io/File;->createTempFile(Ljava/lang/String;Ljava/lang/String;)Ljava/io/File;

    .line 168
    .line 169
    .line 170
    move-result-object v13

    .line 171
    new-instance v6, Lub1;

    .line 172
    .line 173
    invoke-direct {v6, v3, v3}, Lub1;-><init>(BZ)V

    .line 174
    .line 175
    .line 176
    iput-boolean v12, v6, Lub1;->X:Z

    .line 177
    .line 178
    new-instance v9, Ltl0;

    .line 179
    .line 180
    const/16 v10, 0xc

    .line 181
    .line 182
    invoke-direct {v9, v13, v6, v10}, Ltl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 183
    .line 184
    .line 185
    new-instance v14, Lmc2;

    .line 186
    .line 187
    invoke-direct {v14}, Ljava/lang/Object;-><init>()V

    .line 188
    .line 189
    .line 190
    new-instance v15, Lpc2;

    .line 191
    .line 192
    invoke-direct {v15}, Ljava/lang/Object;-><init>()V

    .line 193
    .line 194
    .line 195
    new-instance v6, Lfn0;

    .line 196
    .line 197
    invoke-direct {v6, v15, v2, v8, v1}, Lfn0;-><init>(Lpc2;Lcom/margelo/nitro/camera/CapturePhotoCallbacks;ZLv81;)V

    .line 198
    .line 199
    .line 200
    new-instance v1, Lr81;

    .line 201
    .line 202
    invoke-direct {v1, v2, v14, v4}, Lr81;-><init>(Lcom/margelo/nitro/camera/CapturePhotoCallbacks;Lmc2;B)V

    .line 203
    .line 204
    .line 205
    new-instance v8, Ls81;

    .line 206
    .line 207
    invoke-direct {v8, v2, v4}, Ls81;-><init>(Lcom/margelo/nitro/camera/CapturePhotoCallbacks;B)V

    .line 208
    .line 209
    .line 210
    iput-object v13, v0, Lu81;->W:Ljava/io/File;

    .line 211
    .line 212
    iput-object v14, v0, Lu81;->X:Lmc2;

    .line 213
    .line 214
    iput-object v15, v0, Lu81;->Y:Lpc2;

    .line 215
    .line 216
    iput-boolean v12, v0, Lu81;->Z:Z

    .line 217
    .line 218
    iput-boolean v4, v0, Lu81;->a0:Z

    .line 219
    .line 220
    invoke-interface {v0}, Lq60;->getContext()Lg70;

    .line 221
    .line 222
    .line 223
    move-result-object v10

    .line 224
    sget-object v11, Lhw1;->Z:Lhw1;

    .line 225
    .line 226
    invoke-interface {v10, v11}, Lg70;->J(Lf70;)Le70;

    .line 227
    .line 228
    .line 229
    move-result-object v10

    .line 230
    instance-of v11, v10, Li70;

    .line 231
    .line 232
    if-eqz v11, :cond_b

    .line 233
    .line 234
    check-cast v10, Li70;

    .line 235
    .line 236
    goto :goto_4

    .line 237
    :cond_b
    move-object v10, v5

    .line 238
    :goto_4
    if-eqz v10, :cond_c

    .line 239
    .line 240
    invoke-static {v10}, Ll04;->a(Li70;)Ljava/util/concurrent/Executor;

    .line 241
    .line 242
    .line 243
    move-result-object v10

    .line 244
    goto :goto_5

    .line 245
    :cond_c
    invoke-static {}, Lif0;->a()Lif0;

    .line 246
    .line 247
    .line 248
    move-result-object v10

    .line 249
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 250
    .line 251
    .line 252
    :goto_5
    new-instance v11, Lzw;

    .line 253
    .line 254
    invoke-static {v0}, Lvh3;->b(Lq60;)Lq60;

    .line 255
    .line 256
    .line 257
    move-result-object v0

    .line 258
    invoke-direct {v11, v4, v0}, Lzw;-><init>(ILq60;)V

    .line 259
    .line 260
    .line 261
    invoke-virtual {v11}, Lzw;->t()V

    .line 262
    .line 263
    .line 264
    new-instance v20, Lpc2;

    .line 265
    .line 266
    invoke-direct/range {v20 .. v20}, Ljava/lang/Object;-><init>()V

    .line 267
    .line 268
    .line 269
    new-instance v0, Lsd0;

    .line 270
    .line 271
    new-instance v16, Lfc1;

    .line 272
    .line 273
    move-object/from16 v18, v1

    .line 274
    .line 275
    move-object/from16 v17, v6

    .line 276
    .line 277
    move-object/from16 v19, v8

    .line 278
    .line 279
    move-object/from16 v21, v11

    .line 280
    .line 281
    invoke-direct/range {v16 .. v21}, Lfc1;-><init>(Lfn0;Lr81;Ls81;Lpc2;Lzw;)V

    .line 282
    .line 283
    .line 284
    move-object/from16 v8, v16

    .line 285
    .line 286
    move-object/from16 v6, v20

    .line 287
    .line 288
    move-object/from16 v1, v21

    .line 289
    .line 290
    invoke-direct {v0, v8}, Lsd0;-><init>(Lfc1;)V

    .line 291
    .line 292
    .line 293
    iput-object v0, v6, Lpc2;->W:Ljava/lang/Object;

    .line 294
    .line 295
    new-instance v0, Lec1;

    .line 296
    .line 297
    invoke-direct {v0, v6, v4}, Lec1;-><init>(Lpc2;B)V

    .line 298
    .line 299
    .line 300
    invoke-virtual {v1, v0}, Lzw;->v(Lkotlin/jvm/functions/Function1;)V

    .line 301
    .line 302
    .line 303
    iget-object v0, v6, Lpc2;->W:Ljava/lang/Object;

    .line 304
    .line 305
    if-eqz v0, :cond_15

    .line 306
    .line 307
    check-cast v0, Lsd0;

    .line 308
    .line 309
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 310
    .line 311
    .line 312
    move-result-object v6

    .line 313
    invoke-static {}, Landroid/os/Looper;->myLooper()Landroid/os/Looper;

    .line 314
    .line 315
    .line 316
    move-result-object v8

    .line 317
    if-eq v6, v8, :cond_d

    .line 318
    .line 319
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 320
    .line 321
    .line 322
    move-result-object v16

    .line 323
    new-instance v6, Liq;

    .line 324
    .line 325
    const/4 v11, 0x2

    .line 326
    move-object v8, v9

    .line 327
    move-object v9, v10

    .line 328
    move-object v10, v0

    .line 329
    invoke-direct/range {v6 .. v11}, Liq;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 330
    .line 331
    .line 332
    move-object/from16 v0, v16

    .line 333
    .line 334
    check-cast v0, Ly21;

    .line 335
    .line 336
    invoke-virtual {v0, v6}, Ly21;->execute(Ljava/lang/Runnable;)V

    .line 337
    .line 338
    .line 339
    goto :goto_6

    .line 340
    :cond_d
    move-object v8, v9

    .line 341
    move-object v9, v10

    .line 342
    move-object v10, v0

    .line 343
    invoke-virtual {v7, v9, v5, v10, v8}, Lac1;->P(Ljava/util/concurrent/Executor;Lrd0;Lsd0;Ltl0;)V

    .line 344
    .line 345
    .line 346
    :goto_6
    invoke-virtual {v1}, Lzw;->r()Ljava/lang/Object;

    .line 347
    .line 348
    .line 349
    move-result-object v0

    .line 350
    sget-object v1, Lq70;->W:Lq70;

    .line 351
    .line 352
    if-ne v0, v1, :cond_e

    .line 353
    .line 354
    return-object v1

    .line 355
    :cond_e
    move/from16 v21, v12

    .line 356
    .line 357
    move-object v7, v14

    .line 358
    move-object v6, v15

    .line 359
    :goto_7
    check-cast v0, Lxb1;

    .line 360
    .line 361
    iget-boolean v1, v7, Lmc2;->W:Z

    .line 362
    .line 363
    if-nez v1, :cond_f

    .line 364
    .line 365
    invoke-virtual {v2}, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->getOnDidCapturePhoto()Lcom/margelo/nitro/camera/Func_void;

    .line 366
    .line 367
    .line 368
    move-result-object v1

    .line 369
    if-eqz v1, :cond_f

    .line 370
    .line 371
    invoke-interface {v1}, Lcom/margelo/nitro/camera/Func_void;->invoke()V

    .line 372
    .line 373
    .line 374
    :cond_f
    iget-object v1, v6, Lpc2;->W:Ljava/lang/Object;

    .line 375
    .line 376
    check-cast v1, Ljava/lang/Double;

    .line 377
    .line 378
    if-eqz v1, :cond_14

    .line 379
    .line 380
    invoke-virtual {v1}, Ljava/lang/Double;->doubleValue()D

    .line 381
    .line 382
    .line 383
    move-result-wide v22

    .line 384
    sget-object v1, Lcom/margelo/nitro/camera/PhotoFile;->Companion:Lcom/margelo/nitro/camera/PhotoFile$Companion;

    .line 385
    .line 386
    invoke-virtual {v13}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 387
    .line 388
    .line 389
    iget-short v0, v0, Lxb1;->a:S

    .line 390
    .line 391
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 392
    .line 393
    .line 394
    sget-object v1, Llo0;->b:Lra0;

    .line 395
    .line 396
    invoke-virtual {v13}, Ljava/io/File;->toString()Ljava/lang/String;

    .line 397
    .line 398
    .line 399
    move-result-object v1

    .line 400
    new-instance v2, Llo0;

    .line 401
    .line 402
    new-instance v5, Lxo0;

    .line 403
    .line 404
    invoke-direct {v5, v1}, Lxo0;-><init>(Ljava/lang/String;)V

    .line 405
    .line 406
    .line 407
    invoke-direct {v2, v5}, Llo0;-><init>(Lxo0;)V

    .line 408
    .line 409
    .line 410
    sget-object v1, Lcom/margelo/nitro/camera/PhotoContainerFormat;->Companion:Ld22;

    .line 411
    .line 412
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 413
    .line 414
    .line 415
    const v1, 0x48454946

    .line 416
    .line 417
    .line 418
    if-eq v0, v1, :cond_12

    .line 419
    .line 420
    const/16 v1, 0x1006

    .line 421
    .line 422
    if-eq v0, v1, :cond_12

    .line 423
    .line 424
    sget-object v1, Lc03;->c:[Ljava/lang/Integer;

    .line 425
    .line 426
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 427
    .line 428
    .line 429
    move-result-object v6

    .line 430
    invoke-static {v1, v6}, Lbb;->g([Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 431
    .line 432
    .line 433
    move-result v1

    .line 434
    if-eqz v1, :cond_10

    .line 435
    .line 436
    sget-object v0, Lcom/margelo/nitro/camera/PhotoContainerFormat;->DNG:Lcom/margelo/nitro/camera/PhotoContainerFormat;

    .line 437
    .line 438
    goto :goto_8

    .line 439
    :cond_10
    sget-object v1, Lc03;->d:[Ljava/lang/Integer;

    .line 440
    .line 441
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 442
    .line 443
    .line 444
    move-result-object v0

    .line 445
    invoke-static {v1, v0}, Lbb;->g([Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 446
    .line 447
    .line 448
    move-result v0

    .line 449
    if-eqz v0, :cond_11

    .line 450
    .line 451
    sget-object v0, Lcom/margelo/nitro/camera/PhotoContainerFormat;->JPEG:Lcom/margelo/nitro/camera/PhotoContainerFormat;

    .line 452
    .line 453
    goto :goto_8

    .line 454
    :cond_11
    sget-object v0, Lcom/margelo/nitro/camera/PhotoContainerFormat;->UNKNOWN:Lcom/margelo/nitro/camera/PhotoContainerFormat;

    .line 455
    .line 456
    goto :goto_8

    .line 457
    :cond_12
    sget-object v0, Lcom/margelo/nitro/camera/PhotoContainerFormat;->HEIC:Lcom/margelo/nitro/camera/PhotoContainerFormat;

    .line 458
    .line 459
    :goto_8
    new-instance v14, Lcom/margelo/nitro/camera/PhotoFile;

    .line 460
    .line 461
    invoke-virtual {v13}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 462
    .line 463
    .line 464
    move-result-object v15

    .line 465
    invoke-virtual {v15}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 466
    .line 467
    .line 468
    const-string v1, "ImageWidth"

    .line 469
    .line 470
    invoke-virtual {v5, v3, v1}, Lxo0;->d(ILjava/lang/String;)I

    .line 471
    .line 472
    .line 473
    move-result v1

    .line 474
    int-to-double v6, v1

    .line 475
    const-string v1, "ImageLength"

    .line 476
    .line 477
    invoke-virtual {v5, v3, v1}, Lxo0;->d(ILjava/lang/String;)I

    .line 478
    .line 479
    .line 480
    move-result v1

    .line 481
    int-to-double v8, v1

    .line 482
    sget-object v1, Lcom/margelo/nitro/camera/CameraOrientation;->Companion:Lqt;

    .line 483
    .line 484
    invoke-virtual {v2}, Llo0;->b()I

    .line 485
    .line 486
    .line 487
    move-result v2

    .line 488
    invoke-static {v1, v2}, Lox3;->a(Lqt;I)Lcom/margelo/nitro/camera/CameraOrientation;

    .line 489
    .line 490
    .line 491
    move-result-object v20

    .line 492
    sget-object v1, Lcom/margelo/nitro/camera/PhotoContainerFormat;->DNG:Lcom/margelo/nitro/camera/PhotoContainerFormat;

    .line 493
    .line 494
    if-ne v0, v1, :cond_13

    .line 495
    .line 496
    move/from16 v24, v4

    .line 497
    .line 498
    :goto_9
    move-object/from16 v25, v0

    .line 499
    .line 500
    move-wide/from16 v16, v6

    .line 501
    .line 502
    move-wide/from16 v18, v8

    .line 503
    .line 504
    goto :goto_a

    .line 505
    :cond_13
    move/from16 v24, v3

    .line 506
    .line 507
    goto :goto_9

    .line 508
    :goto_a
    invoke-direct/range {v14 .. v25}, Lcom/margelo/nitro/camera/PhotoFile;-><init>(Ljava/lang/String;DDLcom/margelo/nitro/camera/CameraOrientation;ZDZLcom/margelo/nitro/camera/PhotoContainerFormat;)V

    .line 509
    .line 510
    .line 511
    return-object v14

    .line 512
    :cond_14
    const-string v0, "Photo capture did not report when exposure started!"

    .line 513
    .line 514
    invoke-static {v0}, Lw41;->d(Ljava/lang/String;)V

    .line 515
    .line 516
    .line 517
    return-object v5

    .line 518
    :cond_15
    const-string v0, "delegatingCallback"

    .line 519
    .line 520
    invoke-static {v0}, Lag1;->j(Ljava/lang/String;)V

    .line 521
    .line 522
    .line 523
    throw v5

    .line 524
    :cond_16
    invoke-virtual {v6}, Lcom/margelo/nitro/camera/CapturePhotoSettings;->getLocation()Lcom/margelo/nitro/camera/HybridLocationSpec;

    .line 525
    .line 526
    .line 527
    const-string v0, "Location is not of type `NativeLocation`!"

    .line 528
    .line 529
    invoke-static {v0}, Lw41;->d(Ljava/lang/String;)V

    .line 530
    .line 531
    .line 532
    return-object v5

    .line 533
    :cond_17
    const-string v0, "Photo Output is not yet attached to the CameraSession!"

    .line 534
    .line 535
    invoke-static {v0}, Lw41;->d(Ljava/lang/String;)V

    .line 536
    .line 537
    .line 538
    return-object v5
.end method
