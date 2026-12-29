.class public final synthetic Lyl0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:I

.field public final synthetic Y:Ljava/lang/Object;

.field public final synthetic Z:Ljava/lang/Object;

.field public final synthetic a0:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/String;ILjava/lang/Object;B)V
    .locals 0

    .line 16
    iput-byte p5, p0, Lyl0;->W:B

    iput-object p1, p0, Lyl0;->Y:Ljava/lang/Object;

    iput-object p2, p0, Lyl0;->Z:Ljava/lang/Object;

    iput p3, p0, Lyl0;->X:I

    iput-object p4, p0, Lyl0;->a0:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lzl0;Landroid/media/MediaCodec$BufferInfo;Landroid/media/MediaCodec;I)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-byte v0, p0, Lyl0;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lyl0;->Y:Ljava/lang/Object;

    .line 8
    .line 9
    iput-object p2, p0, Lyl0;->Z:Ljava/lang/Object;

    .line 10
    .line 11
    iput-object p3, p0, Lyl0;->a0:Ljava/lang/Object;

    .line 12
    .line 13
    iput p4, p0, Lyl0;->X:I

    .line 14
    .line 15
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 29

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-byte v1, v0, Lyl0;->W:B

    .line 4
    .line 5
    packed-switch v1, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    iget-object v1, v0, Lyl0;->Y:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast v1, Lcom/dsh/mobile/TaskKeepAliveService;

    .line 11
    .line 12
    iget-object v2, v0, Lyl0;->Z:Ljava/lang/Object;

    .line 13
    .line 14
    check-cast v2, Ljava/lang/String;

    .line 15
    .line 16
    iget v3, v0, Lyl0;->X:I

    .line 17
    .line 18
    iget-object v0, v0, Lyl0;->a0:Ljava/lang/Object;

    .line 19
    .line 20
    check-cast v0, Lkotlin/jvm/functions/Function1;

    .line 21
    .line 22
    invoke-static {v1, v2, v3, v0}, Lcom/dsh/mobile/TaskKeepAliveService;->c(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;ILkotlin/jvm/functions/Function1;)V

    .line 23
    .line 24
    .line 25
    return-void

    .line 26
    :pswitch_0
    iget-object v1, v0, Lyl0;->Y:Ljava/lang/Object;

    .line 27
    .line 28
    check-cast v1, Lcom/dsh/mobile/QrEncodeModule;

    .line 29
    .line 30
    iget-object v2, v0, Lyl0;->Z:Ljava/lang/Object;

    .line 31
    .line 32
    check-cast v2, Ljava/lang/String;

    .line 33
    .line 34
    iget v3, v0, Lyl0;->X:I

    .line 35
    .line 36
    iget-object v0, v0, Lyl0;->a0:Ljava/lang/Object;

    .line 37
    .line 38
    check-cast v0, Lcom/facebook/react/bridge/Promise;

    .line 39
    .line 40
    invoke-static {v1, v2, v3, v0}, Lcom/dsh/mobile/QrEncodeModule;->a(Lcom/dsh/mobile/QrEncodeModule;Ljava/lang/String;ILcom/facebook/react/bridge/Promise;)V

    .line 41
    .line 42
    .line 43
    return-void

    .line 44
    :pswitch_1
    iget-object v1, v0, Lyl0;->Y:Ljava/lang/Object;

    .line 45
    .line 46
    check-cast v1, Lzl0;

    .line 47
    .line 48
    iget-object v2, v0, Lyl0;->Z:Ljava/lang/Object;

    .line 49
    .line 50
    check-cast v2, Landroid/media/MediaCodec$BufferInfo;

    .line 51
    .line 52
    iget-object v3, v0, Lyl0;->a0:Ljava/lang/Object;

    .line 53
    .line 54
    check-cast v3, Landroid/media/MediaCodec;

    .line 55
    .line 56
    iget v4, v0, Lyl0;->X:I

    .line 57
    .line 58
    iget-boolean v0, v1, Lzl0;->j:Z

    .line 59
    .line 60
    iget-object v5, v1, Lzl0;->l:Lbm0;

    .line 61
    .line 62
    if-eqz v0, :cond_0

    .line 63
    .line 64
    iget-object v0, v5, Lbm0;->a:Ljava/lang/String;

    .line 65
    .line 66
    const-string v1, "Receives frame after codec is reset."

    .line 67
    .line 68
    invoke-static {v0, v1}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 69
    .line 70
    .line 71
    goto/16 :goto_13

    .line 72
    .line 73
    :cond_0
    iget v0, v5, Lbm0;->E:I

    .line 74
    .line 75
    invoke-static {v0}, Lc70;->w(I)I

    .line 76
    .line 77
    .line 78
    move-result v0

    .line 79
    packed-switch v0, :pswitch_data_1

    .line 80
    .line 81
    .line 82
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 83
    .line 84
    iget v0, v0, Lbm0;->E:I

    .line 85
    .line 86
    invoke-static {v0}, Lo50;->y(I)Ljava/lang/String;

    .line 87
    .line 88
    .line 89
    move-result-object v0

    .line 90
    const-string v1, "Unknown state: "

    .line 91
    .line 92
    invoke-virtual {v1, v0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 93
    .line 94
    .line 95
    move-result-object v0

    .line 96
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 97
    .line 98
    .line 99
    goto/16 :goto_13

    .line 100
    .line 101
    :pswitch_2
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 102
    .line 103
    iget-object v5, v0, Lbm0;->b:Ljava/lang/Object;

    .line 104
    .line 105
    monitor-enter v5

    .line 106
    :try_start_0
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 107
    .line 108
    iget-object v6, v0, Lbm0;->t:Lkl0;

    .line 109
    .line 110
    iget-object v7, v0, Lbm0;->u:Ljava/util/concurrent/Executor;

    .line 111
    .line 112
    monitor-exit v5
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 113
    sget v5, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 114
    .line 115
    const/16 v8, 0x1e

    .line 116
    .line 117
    const/4 v9, 0x1

    .line 118
    if-ge v5, v8, :cond_2

    .line 119
    .line 120
    iget-boolean v5, v0, Lbm0;->c:Z

    .line 121
    .line 122
    if-eqz v5, :cond_2

    .line 123
    .line 124
    iget-object v0, v0, Lbm0;->r:Landroid/util/Rational;

    .line 125
    .line 126
    if-eqz v0, :cond_1

    .line 127
    .line 128
    invoke-virtual {v0}, Landroid/util/Rational;->getDenominator()I

    .line 129
    .line 130
    .line 131
    move-result v5

    .line 132
    invoke-virtual {v0}, Landroid/util/Rational;->getNumerator()I

    .line 133
    .line 134
    .line 135
    move-result v0

    .line 136
    if-ne v5, v0, :cond_1

    .line 137
    .line 138
    move v0, v9

    .line 139
    goto :goto_0

    .line 140
    :cond_1
    const/4 v0, 0x0

    .line 141
    :goto_0
    if-nez v0, :cond_2

    .line 142
    .line 143
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 144
    .line 145
    iget-wide v11, v2, Landroid/media/MediaCodec$BufferInfo;->presentationTimeUs:J

    .line 146
    .line 147
    invoke-virtual {v0, v11, v12}, Lbm0;->p(J)J

    .line 148
    .line 149
    .line 150
    move-result-wide v11

    .line 151
    iput-wide v11, v2, Landroid/media/MediaCodec$BufferInfo;->presentationTimeUs:J

    .line 152
    .line 153
    :cond_2
    iget-boolean v0, v1, Lzl0;->c:Z

    .line 154
    .line 155
    if-nez v0, :cond_3

    .line 156
    .line 157
    iput-boolean v9, v1, Lzl0;->c:Z

    .line 158
    .line 159
    :try_start_1
    invoke-static {v6}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 160
    .line 161
    .line 162
    new-instance v0, Lxl0;

    .line 163
    .line 164
    invoke-direct {v0, v6, v9}, Lxl0;-><init>(Lkl0;B)V

    .line 165
    .line 166
    .line 167
    invoke-interface {v7, v0}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V
    :try_end_1
    .catch Ljava/util/concurrent/RejectedExecutionException; {:try_start_1 .. :try_end_1} :catch_0

    .line 168
    .line 169
    .line 170
    goto :goto_1

    .line 171
    :catch_0
    move-exception v0

    .line 172
    iget-object v5, v1, Lzl0;->l:Lbm0;

    .line 173
    .line 174
    iget-object v5, v5, Lbm0;->a:Ljava/lang/String;

    .line 175
    .line 176
    const-string v8, "Unable to post to the supplied executor."

    .line 177
    .line 178
    invoke-static {v5, v8, v0}, Lzi3;->d(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 179
    .line 180
    .line 181
    :cond_3
    :goto_1
    iget-boolean v0, v1, Lzl0;->e:Z

    .line 182
    .line 183
    if-eqz v0, :cond_4

    .line 184
    .line 185
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 186
    .line 187
    iget-object v0, v0, Lbm0;->a:Ljava/lang/String;

    .line 188
    .line 189
    const-string v3, "Drop buffer by already reach end of stream."

    .line 190
    .line 191
    invoke-static {v0, v3}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 192
    .line 193
    .line 194
    goto/16 :goto_f

    .line 195
    .line 196
    :cond_4
    iget v0, v2, Landroid/media/MediaCodec$BufferInfo;->size:I

    .line 197
    .line 198
    if-gtz v0, :cond_5

    .line 199
    .line 200
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 201
    .line 202
    iget-object v0, v0, Lbm0;->a:Ljava/lang/String;

    .line 203
    .line 204
    const-string v3, "Drop buffer by invalid buffer size."

    .line 205
    .line 206
    invoke-static {v0, v3}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 207
    .line 208
    .line 209
    goto/16 :goto_f

    .line 210
    .line 211
    :cond_5
    iget v0, v2, Landroid/media/MediaCodec$BufferInfo;->flags:I

    .line 212
    .line 213
    const/4 v5, 0x2

    .line 214
    and-int/2addr v0, v5

    .line 215
    if-eqz v0, :cond_6

    .line 216
    .line 217
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 218
    .line 219
    iget-object v0, v0, Lbm0;->a:Ljava/lang/String;

    .line 220
    .line 221
    const-string v3, "Drop buffer by codec config."

    .line 222
    .line 223
    invoke-static {v0, v3}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 224
    .line 225
    .line 226
    goto/16 :goto_f

    .line 227
    .line 228
    :cond_6
    iget-object v0, v1, Lzl0;->a:Lg63;

    .line 229
    .line 230
    if-eqz v0, :cond_13

    .line 231
    .line 232
    iget-wide v11, v2, Landroid/media/MediaCodec$BufferInfo;->presentationTimeUs:J

    .line 233
    .line 234
    const-string v13, "VideoTimebaseConverter"

    .line 235
    .line 236
    iget-object v14, v0, Lg63;->a:Ltl0;

    .line 237
    .line 238
    iget-object v15, v0, Lg63;->e:Ljx2;

    .line 239
    .line 240
    if-nez v15, :cond_c

    .line 241
    .line 242
    iget-object v15, v0, Lg63;->b:Ljx2;

    .line 243
    .line 244
    iget-object v5, v0, Lg63;->c:Landroidx/camera/video/internal/compat/quirk/CameraUseInconsistentTimebaseQuirk;

    .line 245
    .line 246
    if-eqz v5, :cond_7

    .line 247
    .line 248
    const-string v5, "CameraUseInconsistentTimebaseQuirk is enabled"

    .line 249
    .line 250
    invoke-static {v13, v5}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 251
    .line 252
    .line 253
    const/4 v5, 0x0

    .line 254
    goto :goto_2

    .line 255
    :cond_7
    invoke-virtual {v14}, Ltl0;->Q()J

    .line 256
    .line 257
    .line 258
    move-result-wide v16

    .line 259
    invoke-virtual {v14}, Ltl0;->P()J

    .line 260
    .line 261
    .line 262
    move-result-wide v18

    .line 263
    sub-long v18, v18, v16

    .line 264
    .line 265
    const-wide/32 v16, 0x2dc6c0

    .line 266
    .line 267
    .line 268
    cmp-long v5, v18, v16

    .line 269
    .line 270
    if-lez v5, :cond_b

    .line 271
    .line 272
    move v5, v9

    .line 273
    :goto_2
    invoke-virtual {v14}, Ltl0;->Q()J

    .line 274
    .line 275
    .line 276
    move-result-wide v16

    .line 277
    invoke-virtual {v14}, Ltl0;->P()J

    .line 278
    .line 279
    .line 280
    move-result-wide v18

    .line 281
    sub-long v18, v11, v18

    .line 282
    .line 283
    invoke-static/range {v18 .. v19}, Ljava/lang/Math;->abs(J)J

    .line 284
    .line 285
    .line 286
    move-result-wide v18

    .line 287
    sub-long v16, v11, v16

    .line 288
    .line 289
    invoke-static/range {v16 .. v17}, Ljava/lang/Math;->abs(J)J

    .line 290
    .line 291
    .line 292
    move-result-wide v16

    .line 293
    cmp-long v16, v18, v16

    .line 294
    .line 295
    if-gez v16, :cond_8

    .line 296
    .line 297
    sget-object v16, Ljx2;->X:Ljx2;

    .line 298
    .line 299
    :goto_3
    move-object/from16 v10, v16

    .line 300
    .line 301
    goto :goto_4

    .line 302
    :cond_8
    sget-object v16, Ljx2;->W:Ljx2;

    .line 303
    .line 304
    goto :goto_3

    .line 305
    :goto_4
    if-eqz v5, :cond_a

    .line 306
    .line 307
    if-eq v10, v15, :cond_a

    .line 308
    .line 309
    const-string v5, ""

    .line 310
    .line 311
    sget v15, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 312
    .line 313
    const/16 v8, 0x1f

    .line 314
    .line 315
    if-lt v15, v8, :cond_9

    .line 316
    .line 317
    new-instance v5, Ljava/lang/StringBuilder;

    .line 318
    .line 319
    const-string v8, ", SOC: "

    .line 320
    .line 321
    invoke-direct {v5, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 322
    .line 323
    .line 324
    invoke-static {}, Lw4;->o()Ljava/lang/String;

    .line 325
    .line 326
    .line 327
    move-result-object v8

    .line 328
    invoke-virtual {v5, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 329
    .line 330
    .line 331
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 332
    .line 333
    .line 334
    move-result-object v5

    .line 335
    :cond_9
    move-object/from16 v21, v5

    .line 336
    .line 337
    const-string v5, "Detected camera timebase inconsistent. Please file an issue at https://issuetracker.google.com/issues/new?component=618491&template=1257717 with this error message [Manufacturer: %s, Model: %s, Hardware: %s, API Level: %d%s].\nCamera timebase is inconsistent. The timebase reported by the camera is %s, but the actual timebase contained in the frame is detected as %s."

    .line 338
    .line 339
    sget-object v17, Landroid/os/Build;->MANUFACTURER:Ljava/lang/String;

    .line 340
    .line 341
    sget-object v18, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 342
    .line 343
    sget-object v19, Landroid/os/Build;->HARDWARE:Ljava/lang/String;

    .line 344
    .line 345
    invoke-static {v15}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 346
    .line 347
    .line 348
    move-result-object v20

    .line 349
    iget-object v8, v0, Lg63;->b:Ljx2;

    .line 350
    .line 351
    move-object/from16 v22, v8

    .line 352
    .line 353
    move-object/from16 v23, v10

    .line 354
    .line 355
    filled-new-array/range {v17 .. v23}, [Ljava/lang/Object;

    .line 356
    .line 357
    .line 358
    move-result-object v8

    .line 359
    invoke-static {v5, v8}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 360
    .line 361
    .line 362
    move-result-object v5

    .line 363
    invoke-static {v13, v5}, Lzi3;->c(Ljava/lang/String;Ljava/lang/String;)V

    .line 364
    .line 365
    .line 366
    :goto_5
    move-object v15, v10

    .line 367
    goto :goto_6

    .line 368
    :cond_a
    new-instance v5, Ljava/lang/StringBuilder;

    .line 369
    .line 370
    const-string v8, "Detect input timebase = "

    .line 371
    .line 372
    invoke-direct {v5, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 373
    .line 374
    .line 375
    invoke-virtual {v5, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 376
    .line 377
    .line 378
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 379
    .line 380
    .line 381
    move-result-object v5

    .line 382
    invoke-static {v13, v5}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 383
    .line 384
    .line 385
    goto :goto_5

    .line 386
    :cond_b
    :goto_6
    iput-object v15, v0, Lg63;->e:Ljx2;

    .line 387
    .line 388
    :cond_c
    invoke-virtual {v15}, Ljava/lang/Enum;->ordinal()I

    .line 389
    .line 390
    .line 391
    move-result v5

    .line 392
    if-eqz v5, :cond_12

    .line 393
    .line 394
    if-ne v5, v9, :cond_11

    .line 395
    .line 396
    move v5, v9

    .line 397
    iget-wide v9, v0, Lg63;->d:J

    .line 398
    .line 399
    const-wide/16 v17, -0x1

    .line 400
    .line 401
    cmp-long v8, v9, v17

    .line 402
    .line 403
    move/from16 v19, v5

    .line 404
    .line 405
    move-object v15, v6

    .line 406
    if-nez v8, :cond_10

    .line 407
    .line 408
    const-wide/16 v5, 0x0

    .line 409
    .line 410
    const/4 v10, 0x0

    .line 411
    const-wide v17, 0x7fffffffffffffffL

    .line 412
    .line 413
    .line 414
    .line 415
    .line 416
    :goto_7
    const/4 v8, 0x3

    .line 417
    if-ge v10, v8, :cond_f

    .line 418
    .line 419
    invoke-virtual {v14}, Ltl0;->Q()J

    .line 420
    .line 421
    .line 422
    move-result-wide v8

    .line 423
    invoke-virtual {v14}, Ltl0;->P()J

    .line 424
    .line 425
    .line 426
    move-result-wide v22

    .line 427
    invoke-virtual {v14}, Ltl0;->Q()J

    .line 428
    .line 429
    .line 430
    move-result-wide v24

    .line 431
    sub-long v26, v24, v8

    .line 432
    .line 433
    if-eqz v10, :cond_d

    .line 434
    .line 435
    cmp-long v28, v26, v17

    .line 436
    .line 437
    if-gez v28, :cond_e

    .line 438
    .line 439
    :cond_d
    add-long v8, v8, v24

    .line 440
    .line 441
    shr-long v8, v8, v19

    .line 442
    .line 443
    sub-long v5, v22, v8

    .line 444
    .line 445
    move-wide/from16 v17, v26

    .line 446
    .line 447
    :cond_e
    add-int/lit8 v10, v10, 0x1

    .line 448
    .line 449
    goto :goto_7

    .line 450
    :cond_f
    const-wide/16 v8, 0x0

    .line 451
    .line 452
    invoke-static {v8, v9, v5, v6}, Ljava/lang/Math;->max(JJ)J

    .line 453
    .line 454
    .line 455
    move-result-wide v5

    .line 456
    iput-wide v5, v0, Lg63;->d:J

    .line 457
    .line 458
    new-instance v5, Ljava/lang/StringBuilder;

    .line 459
    .line 460
    const-string v6, "mUptimeToRealtimeOffsetUs = "

    .line 461
    .line 462
    invoke-direct {v5, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 463
    .line 464
    .line 465
    iget-wide v8, v0, Lg63;->d:J

    .line 466
    .line 467
    invoke-virtual {v5, v8, v9}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 468
    .line 469
    .line 470
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 471
    .line 472
    .line 473
    move-result-object v5

    .line 474
    invoke-static {v13, v5}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 475
    .line 476
    .line 477
    :cond_10
    iget-wide v5, v0, Lg63;->d:J

    .line 478
    .line 479
    sub-long/2addr v11, v5

    .line 480
    goto :goto_8

    .line 481
    :cond_11
    new-instance v1, Ljava/lang/AssertionError;

    .line 482
    .line 483
    const-string v2, "Unknown timebase: "

    .line 484
    .line 485
    iget-object v0, v0, Lg63;->e:Ljx2;

    .line 486
    .line 487
    new-instance v3, Ljava/lang/StringBuilder;

    .line 488
    .line 489
    invoke-direct {v3, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 490
    .line 491
    .line 492
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 493
    .line 494
    .line 495
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 496
    .line 497
    .line 498
    move-result-object v0

    .line 499
    invoke-direct {v1, v0}, Ljava/lang/AssertionError;-><init>(Ljava/lang/Object;)V

    .line 500
    .line 501
    .line 502
    throw v1

    .line 503
    :cond_12
    move-object v15, v6

    .line 504
    move/from16 v19, v9

    .line 505
    .line 506
    :goto_8
    iput-wide v11, v2, Landroid/media/MediaCodec$BufferInfo;->presentationTimeUs:J

    .line 507
    .line 508
    goto :goto_9

    .line 509
    :cond_13
    move-object v15, v6

    .line 510
    move/from16 v19, v9

    .line 511
    .line 512
    :goto_9
    iget-wide v5, v2, Landroid/media/MediaCodec$BufferInfo;->presentationTimeUs:J

    .line 513
    .line 514
    iget-wide v8, v1, Lzl0;->f:J

    .line 515
    .line 516
    cmp-long v0, v5, v8

    .line 517
    .line 518
    if-gtz v0, :cond_14

    .line 519
    .line 520
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 521
    .line 522
    iget-object v0, v0, Lbm0;->a:Ljava/lang/String;

    .line 523
    .line 524
    const-string v3, "Drop buffer by out of order buffer from MediaCodec."

    .line 525
    .line 526
    invoke-static {v0, v3}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 527
    .line 528
    .line 529
    goto/16 :goto_f

    .line 530
    .line 531
    :cond_14
    iput-wide v5, v1, Lzl0;->f:J

    .line 532
    .line 533
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 534
    .line 535
    iget-object v0, v0, Lbm0;->v:Landroid/util/Range;

    .line 536
    .line 537
    invoke-static {v5, v6}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 538
    .line 539
    .line 540
    move-result-object v5

    .line 541
    invoke-virtual {v0, v5}, Landroid/util/Range;->contains(Ljava/lang/Comparable;)Z

    .line 542
    .line 543
    .line 544
    move-result v0

    .line 545
    iget-object v6, v1, Lzl0;->l:Lbm0;

    .line 546
    .line 547
    if-nez v0, :cond_16

    .line 548
    .line 549
    iget-object v0, v6, Lbm0;->a:Ljava/lang/String;

    .line 550
    .line 551
    const-string v3, "Drop buffer by not in start-stop range."

    .line 552
    .line 553
    invoke-static {v0, v3}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 554
    .line 555
    .line 556
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 557
    .line 558
    iget-boolean v3, v0, Lbm0;->w:Z

    .line 559
    .line 560
    if-eqz v3, :cond_26

    .line 561
    .line 562
    iget-wide v5, v2, Landroid/media/MediaCodec$BufferInfo;->presentationTimeUs:J

    .line 563
    .line 564
    iget-object v0, v0, Lbm0;->v:Landroid/util/Range;

    .line 565
    .line 566
    invoke-virtual {v0}, Landroid/util/Range;->getUpper()Ljava/lang/Comparable;

    .line 567
    .line 568
    .line 569
    move-result-object v0

    .line 570
    check-cast v0, Ljava/lang/Long;

    .line 571
    .line 572
    invoke-virtual {v0}, Ljava/lang/Long;->longValue()J

    .line 573
    .line 574
    .line 575
    move-result-wide v7

    .line 576
    cmp-long v0, v5, v7

    .line 577
    .line 578
    if-ltz v0, :cond_26

    .line 579
    .line 580
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 581
    .line 582
    iget-object v0, v0, Lbm0;->y:Ljava/util/concurrent/ScheduledFuture;

    .line 583
    .line 584
    if-eqz v0, :cond_15

    .line 585
    .line 586
    move/from16 v5, v19

    .line 587
    .line 588
    invoke-interface {v0, v5}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 589
    .line 590
    .line 591
    :cond_15
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 592
    .line 593
    iget-wide v6, v2, Landroid/media/MediaCodec$BufferInfo;->presentationTimeUs:J

    .line 594
    .line 595
    invoke-static {v6, v7}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 596
    .line 597
    .line 598
    move-result-object v3

    .line 599
    iput-object v3, v0, Lbm0;->x:Ljava/lang/Long;

    .line 600
    .line 601
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 602
    .line 603
    invoke-virtual {v0}, Lbm0;->m()V

    .line 604
    .line 605
    .line 606
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 607
    .line 608
    const/4 v3, 0x0

    .line 609
    iput-boolean v3, v0, Lbm0;->w:Z

    .line 610
    .line 611
    goto/16 :goto_f

    .line 612
    .line 613
    :cond_16
    iget-wide v8, v2, Landroid/media/MediaCodec$BufferInfo;->presentationTimeUs:J

    .line 614
    .line 615
    iget-object v0, v6, Lbm0;->o:Ljava/util/ArrayDeque;

    .line 616
    .line 617
    :goto_a
    invoke-virtual {v0}, Ljava/util/ArrayDeque;->isEmpty()Z

    .line 618
    .line 619
    .line 620
    move-result v6

    .line 621
    if-nez v6, :cond_17

    .line 622
    .line 623
    invoke-virtual {v0}, Ljava/util/ArrayDeque;->getFirst()Ljava/lang/Object;

    .line 624
    .line 625
    .line 626
    move-result-object v6

    .line 627
    check-cast v6, Landroid/util/Range;

    .line 628
    .line 629
    invoke-virtual {v6}, Landroid/util/Range;->getUpper()Ljava/lang/Comparable;

    .line 630
    .line 631
    .line 632
    move-result-object v6

    .line 633
    check-cast v6, Ljava/lang/Long;

    .line 634
    .line 635
    invoke-virtual {v6}, Ljava/lang/Long;->longValue()J

    .line 636
    .line 637
    .line 638
    move-result-wide v10

    .line 639
    cmp-long v6, v8, v10

    .line 640
    .line 641
    if-lez v6, :cond_17

    .line 642
    .line 643
    invoke-virtual {v0}, Ljava/util/ArrayDeque;->removeFirst()Ljava/lang/Object;

    .line 644
    .line 645
    .line 646
    goto :goto_a

    .line 647
    :cond_17
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 648
    .line 649
    iget-wide v8, v2, Landroid/media/MediaCodec$BufferInfo;->presentationTimeUs:J

    .line 650
    .line 651
    iget-object v0, v0, Lbm0;->o:Ljava/util/ArrayDeque;

    .line 652
    .line 653
    invoke-virtual {v0}, Ljava/util/ArrayDeque;->iterator()Ljava/util/Iterator;

    .line 654
    .line 655
    .line 656
    move-result-object v0

    .line 657
    :cond_18
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 658
    .line 659
    .line 660
    move-result v6

    .line 661
    if-eqz v6, :cond_1a

    .line 662
    .line 663
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 664
    .line 665
    .line 666
    move-result-object v6

    .line 667
    check-cast v6, Landroid/util/Range;

    .line 668
    .line 669
    invoke-static {v8, v9}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 670
    .line 671
    .line 672
    move-result-object v10

    .line 673
    invoke-virtual {v6, v10}, Landroid/util/Range;->contains(Ljava/lang/Comparable;)Z

    .line 674
    .line 675
    .line 676
    move-result v10

    .line 677
    if-eqz v10, :cond_19

    .line 678
    .line 679
    const/4 v0, 0x1

    .line 680
    goto :goto_b

    .line 681
    :cond_19
    invoke-virtual {v6}, Landroid/util/Range;->getLower()Ljava/lang/Comparable;

    .line 682
    .line 683
    .line 684
    move-result-object v6

    .line 685
    check-cast v6, Ljava/lang/Long;

    .line 686
    .line 687
    invoke-virtual {v6}, Ljava/lang/Long;->longValue()J

    .line 688
    .line 689
    .line 690
    move-result-wide v10

    .line 691
    cmp-long v6, v8, v10

    .line 692
    .line 693
    if-gez v6, :cond_18

    .line 694
    .line 695
    :cond_1a
    const/4 v0, 0x0

    .line 696
    :goto_b
    iget-boolean v6, v1, Lzl0;->h:Z

    .line 697
    .line 698
    if-nez v6, :cond_20

    .line 699
    .line 700
    if-eqz v0, :cond_21

    .line 701
    .line 702
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 703
    .line 704
    iget-object v0, v0, Lbm0;->a:Ljava/lang/String;

    .line 705
    .line 706
    const-string v6, "Switch to pause state"

    .line 707
    .line 708
    invoke-static {v0, v6}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 709
    .line 710
    .line 711
    const/4 v5, 0x1

    .line 712
    iput-boolean v5, v1, Lzl0;->h:Z

    .line 713
    .line 714
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 715
    .line 716
    iget-object v6, v0, Lbm0;->b:Ljava/lang/Object;

    .line 717
    .line 718
    monitor-enter v6

    .line 719
    :try_start_2
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 720
    .line 721
    iget-object v8, v0, Lbm0;->u:Ljava/util/concurrent/Executor;

    .line 722
    .line 723
    iget-object v0, v0, Lbm0;->t:Lkl0;

    .line 724
    .line 725
    monitor-exit v6
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 726
    invoke-static {v0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 727
    .line 728
    .line 729
    new-instance v6, Lxl0;

    .line 730
    .line 731
    const/4 v9, 0x2

    .line 732
    invoke-direct {v6, v0, v9}, Lxl0;-><init>(Lkl0;B)V

    .line 733
    .line 734
    .line 735
    invoke-interface {v8, v6}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 736
    .line 737
    .line 738
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 739
    .line 740
    iget v6, v0, Lbm0;->E:I

    .line 741
    .line 742
    const/4 v8, 0x3

    .line 743
    if-ne v6, v8, :cond_1e

    .line 744
    .line 745
    iget-boolean v0, v0, Lbm0;->c:Z

    .line 746
    .line 747
    if-nez v0, :cond_1b

    .line 748
    .line 749
    const-class v0, Landroidx/camera/video/internal/compat/quirk/AudioEncoderIgnoresInputTimestampQuirk;

    .line 750
    .line 751
    sget-object v6, Lve0;->a:Lf82;

    .line 752
    .line 753
    invoke-virtual {v6, v0}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 754
    .line 755
    .line 756
    move-result-object v0

    .line 757
    if-nez v0, :cond_1e

    .line 758
    .line 759
    :cond_1b
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 760
    .line 761
    iget-boolean v0, v0, Lbm0;->c:Z

    .line 762
    .line 763
    if-eqz v0, :cond_1c

    .line 764
    .line 765
    const-class v0, Landroidx/camera/video/internal/compat/quirk/VideoEncoderSuspendDoesNotIncludeSuspendTimeQuirk;

    .line 766
    .line 767
    sget-object v6, Lve0;->a:Lf82;

    .line 768
    .line 769
    invoke-virtual {v6, v0}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 770
    .line 771
    .line 772
    move-result-object v0

    .line 773
    if-nez v0, :cond_1e

    .line 774
    .line 775
    :cond_1c
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 776
    .line 777
    iget-object v0, v0, Lbm0;->f:Lgl0;

    .line 778
    .line 779
    instance-of v6, v0, Lwl0;

    .line 780
    .line 781
    if-eqz v6, :cond_1d

    .line 782
    .line 783
    check-cast v0, Lwl0;

    .line 784
    .line 785
    const/4 v6, 0x0

    .line 786
    invoke-virtual {v0, v6}, Lwl0;->a(Z)V

    .line 787
    .line 788
    .line 789
    :cond_1d
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 790
    .line 791
    const/4 v5, 0x1

    .line 792
    invoke-virtual {v0, v5}, Lbm0;->k(Z)V

    .line 793
    .line 794
    .line 795
    :cond_1e
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 796
    .line 797
    iget-wide v8, v2, Landroid/media/MediaCodec$BufferInfo;->presentationTimeUs:J

    .line 798
    .line 799
    invoke-static {v8, v9}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 800
    .line 801
    .line 802
    move-result-object v6

    .line 803
    iput-object v6, v0, Lbm0;->x:Ljava/lang/Long;

    .line 804
    .line 805
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 806
    .line 807
    iget-boolean v6, v0, Lbm0;->w:Z

    .line 808
    .line 809
    if-eqz v6, :cond_21

    .line 810
    .line 811
    iget-object v0, v0, Lbm0;->y:Ljava/util/concurrent/ScheduledFuture;

    .line 812
    .line 813
    if-eqz v0, :cond_1f

    .line 814
    .line 815
    const/4 v5, 0x1

    .line 816
    invoke-interface {v0, v5}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 817
    .line 818
    .line 819
    :cond_1f
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 820
    .line 821
    invoke-virtual {v0}, Lbm0;->m()V

    .line 822
    .line 823
    .line 824
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 825
    .line 826
    const/4 v6, 0x0

    .line 827
    iput-boolean v6, v0, Lbm0;->w:Z

    .line 828
    .line 829
    goto :goto_d

    .line 830
    :goto_c
    :try_start_3
    monitor-exit v6
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 831
    throw v0

    .line 832
    :catchall_0
    move-exception v0

    .line 833
    goto :goto_c

    .line 834
    :cond_20
    if-nez v0, :cond_21

    .line 835
    .line 836
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 837
    .line 838
    iget-object v0, v0, Lbm0;->a:Ljava/lang/String;

    .line 839
    .line 840
    const-string v6, "Switch to resume state"

    .line 841
    .line 842
    invoke-static {v0, v6}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 843
    .line 844
    .line 845
    const/4 v6, 0x0

    .line 846
    iput-boolean v6, v1, Lzl0;->h:Z

    .line 847
    .line 848
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 849
    .line 850
    iget-boolean v0, v0, Lbm0;->c:Z

    .line 851
    .line 852
    if-eqz v0, :cond_21

    .line 853
    .line 854
    iget v0, v2, Landroid/media/MediaCodec$BufferInfo;->flags:I

    .line 855
    .line 856
    const/4 v5, 0x1

    .line 857
    and-int/2addr v0, v5

    .line 858
    if-nez v0, :cond_21

    .line 859
    .line 860
    iput-boolean v5, v1, Lzl0;->i:Z

    .line 861
    .line 862
    :cond_21
    :goto_d
    iget-boolean v0, v1, Lzl0;->h:Z

    .line 863
    .line 864
    if-eqz v0, :cond_22

    .line 865
    .line 866
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 867
    .line 868
    iget-object v0, v0, Lbm0;->a:Ljava/lang/String;

    .line 869
    .line 870
    const-string v3, "Drop buffer by pause."

    .line 871
    .line 872
    invoke-static {v0, v3}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 873
    .line 874
    .line 875
    goto :goto_f

    .line 876
    :cond_22
    iget-wide v8, v2, Landroid/media/MediaCodec$BufferInfo;->presentationTimeUs:J

    .line 877
    .line 878
    iget-wide v10, v1, Lzl0;->g:J

    .line 879
    .line 880
    cmp-long v0, v8, v10

    .line 881
    .line 882
    if-gtz v0, :cond_23

    .line 883
    .line 884
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 885
    .line 886
    iget-object v0, v0, Lbm0;->a:Ljava/lang/String;

    .line 887
    .line 888
    const-string v3, "Drop buffer because presentation time is less than or equal to the last sent time."

    .line 889
    .line 890
    invoke-static {v0, v3}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 891
    .line 892
    .line 893
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 894
    .line 895
    iget-boolean v0, v0, Lbm0;->c:Z

    .line 896
    .line 897
    if-eqz v0, :cond_26

    .line 898
    .line 899
    iget v0, v2, Landroid/media/MediaCodec$BufferInfo;->flags:I

    .line 900
    .line 901
    const/4 v5, 0x1

    .line 902
    and-int/2addr v0, v5

    .line 903
    if-eqz v0, :cond_26

    .line 904
    .line 905
    iput-boolean v5, v1, Lzl0;->i:Z

    .line 906
    .line 907
    goto :goto_f

    .line 908
    :cond_23
    iget-boolean v0, v1, Lzl0;->d:Z

    .line 909
    .line 910
    if-nez v0, :cond_24

    .line 911
    .line 912
    iget-boolean v6, v1, Lzl0;->i:Z

    .line 913
    .line 914
    if-nez v6, :cond_24

    .line 915
    .line 916
    iget-object v6, v1, Lzl0;->l:Lbm0;

    .line 917
    .line 918
    iget-boolean v6, v6, Lbm0;->c:Z

    .line 919
    .line 920
    if-eqz v6, :cond_24

    .line 921
    .line 922
    const/4 v5, 0x1

    .line 923
    iput-boolean v5, v1, Lzl0;->i:Z

    .line 924
    .line 925
    goto :goto_e

    .line 926
    :cond_24
    const/4 v5, 0x1

    .line 927
    :goto_e
    iget-boolean v6, v1, Lzl0;->i:Z

    .line 928
    .line 929
    if-eqz v6, :cond_27

    .line 930
    .line 931
    iget v6, v2, Landroid/media/MediaCodec$BufferInfo;->flags:I

    .line 932
    .line 933
    and-int/2addr v6, v5

    .line 934
    if-eqz v6, :cond_25

    .line 935
    .line 936
    const/4 v6, 0x0

    .line 937
    iput-boolean v6, v1, Lzl0;->i:Z

    .line 938
    .line 939
    const/4 v5, 0x1

    .line 940
    goto :goto_10

    .line 941
    :cond_25
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 942
    .line 943
    iget-object v0, v0, Lbm0;->a:Ljava/lang/String;

    .line 944
    .line 945
    const-string v3, "Drop buffer by not a key frame."

    .line 946
    .line 947
    invoke-static {v0, v3}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 948
    .line 949
    .line 950
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 951
    .line 952
    invoke-virtual {v0}, Lbm0;->h()V

    .line 953
    .line 954
    .line 955
    :cond_26
    :goto_f
    :try_start_4
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 956
    .line 957
    iget-object v0, v0, Lbm0;->e:Landroid/media/MediaCodec;

    .line 958
    .line 959
    const/4 v6, 0x0

    .line 960
    invoke-virtual {v0, v4, v6}, Landroid/media/MediaCodec;->releaseOutputBuffer(IZ)V
    :try_end_4
    .catch Landroid/media/MediaCodec$CodecException; {:try_start_4 .. :try_end_4} :catch_1

    .line 961
    .line 962
    .line 963
    goto :goto_11

    .line 964
    :catch_1
    move-exception v0

    .line 965
    iget-object v1, v1, Lzl0;->l:Lbm0;

    .line 966
    .line 967
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 968
    .line 969
    .line 970
    move-result-object v2

    .line 971
    const/4 v5, 0x1

    .line 972
    invoke-virtual {v1, v2, v5, v0}, Lbm0;->c(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 973
    .line 974
    .line 975
    goto/16 :goto_13

    .line 976
    .line 977
    :cond_27
    :goto_10
    if-nez v0, :cond_28

    .line 978
    .line 979
    iput-boolean v5, v1, Lzl0;->d:Z

    .line 980
    .line 981
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 982
    .line 983
    iget-object v0, v0, Lbm0;->a:Ljava/lang/String;

    .line 984
    .line 985
    new-instance v6, Ljava/lang/StringBuilder;

    .line 986
    .line 987
    const-string v8, "data timestampUs = "

    .line 988
    .line 989
    invoke-direct {v6, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 990
    .line 991
    .line 992
    iget-wide v8, v2, Landroid/media/MediaCodec$BufferInfo;->presentationTimeUs:J

    .line 993
    .line 994
    invoke-virtual {v6, v8, v9}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 995
    .line 996
    .line 997
    const-string v8, ", data timebase = "

    .line 998
    .line 999
    invoke-virtual {v6, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1000
    .line 1001
    .line 1002
    iget-object v8, v1, Lzl0;->l:Lbm0;

    .line 1003
    .line 1004
    iget-object v8, v8, Lbm0;->p:Ljx2;

    .line 1005
    .line 1006
    invoke-virtual {v6, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 1007
    .line 1008
    .line 1009
    const-string v8, ", current system uptimeMs = "

    .line 1010
    .line 1011
    invoke-virtual {v6, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1012
    .line 1013
    .line 1014
    invoke-static {}, Landroid/os/SystemClock;->uptimeMillis()J

    .line 1015
    .line 1016
    .line 1017
    move-result-wide v8

    .line 1018
    invoke-virtual {v6, v8, v9}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 1019
    .line 1020
    .line 1021
    const-string v8, ", current system realtimeMs = "

    .line 1022
    .line 1023
    invoke-virtual {v6, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1024
    .line 1025
    .line 1026
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtime()J

    .line 1027
    .line 1028
    .line 1029
    move-result-wide v8

    .line 1030
    invoke-virtual {v6, v8, v9}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 1031
    .line 1032
    .line 1033
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 1034
    .line 1035
    .line 1036
    move-result-object v6

    .line 1037
    invoke-static {v0, v6}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 1038
    .line 1039
    .line 1040
    :cond_28
    iget-wide v8, v2, Landroid/media/MediaCodec$BufferInfo;->presentationTimeUs:J

    .line 1041
    .line 1042
    iput-wide v8, v1, Lzl0;->g:J

    .line 1043
    .line 1044
    :try_start_5
    new-instance v0, Lcl0;

    .line 1045
    .line 1046
    invoke-direct {v0, v3, v4, v2}, Lcl0;-><init>(Landroid/media/MediaCodec;ILandroid/media/MediaCodec$BufferInfo;)V

    .line 1047
    .line 1048
    .line 1049
    invoke-virtual {v1, v0, v15, v7}, Lzl0;->b(Lcl0;Lkl0;Ljava/util/concurrent/Executor;)V
    :try_end_5
    .catch Landroid/media/MediaCodec$CodecException; {:try_start_5 .. :try_end_5} :catch_2

    .line 1050
    .line 1051
    .line 1052
    :goto_11
    iget-boolean v0, v1, Lzl0;->e:Z

    .line 1053
    .line 1054
    if-nez v0, :cond_2b

    .line 1055
    .line 1056
    iget v0, v2, Landroid/media/MediaCodec$BufferInfo;->flags:I

    .line 1057
    .line 1058
    and-int/lit8 v0, v0, 0x4

    .line 1059
    .line 1060
    if-eqz v0, :cond_29

    .line 1061
    .line 1062
    iget-boolean v0, v1, Lzl0;->k:Z

    .line 1063
    .line 1064
    if-eqz v0, :cond_2a

    .line 1065
    .line 1066
    const-class v0, Landroidx/camera/video/internal/compat/quirk/PrematureEndOfStreamVideoQuirk;

    .line 1067
    .line 1068
    sget-object v3, Lve0;->a:Lf82;

    .line 1069
    .line 1070
    invoke-virtual {v3, v0}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 1071
    .line 1072
    .line 1073
    move-result-object v0

    .line 1074
    if-eqz v0, :cond_2a

    .line 1075
    .line 1076
    :cond_29
    iget-boolean v0, v1, Lzl0;->b:Z

    .line 1077
    .line 1078
    if-eqz v0, :cond_2b

    .line 1079
    .line 1080
    iget-object v0, v1, Lzl0;->l:Lbm0;

    .line 1081
    .line 1082
    iget-boolean v3, v0, Lbm0;->C:Z

    .line 1083
    .line 1084
    if-eqz v3, :cond_2b

    .line 1085
    .line 1086
    iget-wide v2, v2, Landroid/media/MediaCodec$BufferInfo;->presentationTimeUs:J

    .line 1087
    .line 1088
    iget-object v0, v0, Lbm0;->v:Landroid/util/Range;

    .line 1089
    .line 1090
    invoke-virtual {v0}, Landroid/util/Range;->getUpper()Ljava/lang/Comparable;

    .line 1091
    .line 1092
    .line 1093
    move-result-object v0

    .line 1094
    check-cast v0, Ljava/lang/Long;

    .line 1095
    .line 1096
    invoke-virtual {v0}, Ljava/lang/Long;->longValue()J

    .line 1097
    .line 1098
    .line 1099
    move-result-wide v4

    .line 1100
    cmp-long v0, v2, v4

    .line 1101
    .line 1102
    if-lez v0, :cond_2b

    .line 1103
    .line 1104
    :cond_2a
    invoke-virtual {v1}, Lzl0;->a()V

    .line 1105
    .line 1106
    .line 1107
    :cond_2b
    iget-boolean v0, v1, Lzl0;->k:Z

    .line 1108
    .line 1109
    if-eqz v0, :cond_2c

    .line 1110
    .line 1111
    const/4 v6, 0x0

    .line 1112
    iput-boolean v6, v1, Lzl0;->k:Z

    .line 1113
    .line 1114
    goto :goto_13

    .line 1115
    :catch_2
    move-exception v0

    .line 1116
    iget-object v1, v1, Lzl0;->l:Lbm0;

    .line 1117
    .line 1118
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 1119
    .line 1120
    .line 1121
    move-result-object v2

    .line 1122
    const/4 v5, 0x1

    .line 1123
    invoke-virtual {v1, v2, v5, v0}, Lbm0;->c(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 1124
    .line 1125
    .line 1126
    goto :goto_13

    .line 1127
    :goto_12
    :try_start_6
    monitor-exit v5
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_1

    .line 1128
    throw v0

    .line 1129
    :catchall_1
    move-exception v0

    .line 1130
    goto :goto_12

    .line 1131
    :cond_2c
    :goto_13
    :pswitch_3
    return-void

    .line 1132
    nop

    .line 1133
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch

    .line 1134
    .line 1135
    .line 1136
    .line 1137
    .line 1138
    .line 1139
    .line 1140
    .line 1141
    :pswitch_data_1
    .packed-switch 0x0
        :pswitch_3
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_3
        :pswitch_3
    .end packed-switch
.end method
