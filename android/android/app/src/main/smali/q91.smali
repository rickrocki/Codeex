.class public final synthetic Lq91;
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

.field public final synthetic b0:Ljava/lang/Object;

.field public final synthetic c0:Ljava/lang/Object;

.field public final synthetic d0:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p8, p0, Lq91;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lq91;->X:Ljava/lang/Object;

    .line 4
    .line 5
    iput-object p2, p0, Lq91;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    iput-object p3, p0, Lq91;->Z:Ljava/lang/Object;

    .line 8
    .line 9
    iput-object p4, p0, Lq91;->a0:Ljava/lang/Object;

    .line 10
    .line 11
    iput-object p5, p0, Lq91;->b0:Ljava/lang/Object;

    .line 12
    .line 13
    iput-object p6, p0, Lq91;->c0:Ljava/lang/Object;

    .line 14
    .line 15
    iput-object p7, p0, Lq91;->d0:Ljava/lang/Object;

    .line 16
    .line 17
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 18
    .line 19
    .line 20
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 20

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-byte v1, v0, Lq91;->W:B

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    const/4 v3, 0x0

    .line 7
    packed-switch v1, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    iget-object v1, v0, Lq91;->X:Ljava/lang/Object;

    .line 11
    .line 12
    check-cast v1, Llb1;

    .line 13
    .line 14
    iget-object v4, v0, Lq91;->Y:Ljava/lang/Object;

    .line 15
    .line 16
    check-cast v4, Lcd1;

    .line 17
    .line 18
    iget-object v5, v0, Lq91;->Z:Ljava/lang/Object;

    .line 19
    .line 20
    move-object v11, v5

    .line 21
    check-cast v11, Landroid/graphics/Matrix;

    .line 22
    .line 23
    iget-object v5, v0, Lq91;->a0:Ljava/lang/Object;

    .line 24
    .line 25
    check-cast v5, Lcd1;

    .line 26
    .line 27
    iget-object v6, v0, Lq91;->b0:Ljava/lang/Object;

    .line 28
    .line 29
    move-object v13, v6

    .line 30
    check-cast v13, Landroid/graphics/Rect;

    .line 31
    .line 32
    iget-object v6, v0, Lq91;->c0:Ljava/lang/Object;

    .line 33
    .line 34
    move-object v14, v6

    .line 35
    check-cast v14, Leb1;

    .line 36
    .line 37
    iget-object v0, v0, Lq91;->d0:Ljava/lang/Object;

    .line 38
    .line 39
    move-object v15, v0

    .line 40
    check-cast v15, Lcn;

    .line 41
    .line 42
    iget-boolean v0, v1, Llb1;->q0:Z

    .line 43
    .line 44
    if-eqz v0, :cond_3

    .line 45
    .line 46
    invoke-interface {v4}, Lcd1;->a0()Lnc1;

    .line 47
    .line 48
    .line 49
    move-result-object v0

    .line 50
    invoke-interface {v0}, Lnc1;->e()Lmu2;

    .line 51
    .line 52
    .line 53
    move-result-object v7

    .line 54
    invoke-interface {v4}, Lcd1;->a0()Lnc1;

    .line 55
    .line 56
    .line 57
    move-result-object v0

    .line 58
    invoke-interface {v0}, Lnc1;->h()J

    .line 59
    .line 60
    .line 61
    move-result-wide v8

    .line 62
    iget-boolean v0, v1, Llb1;->a0:Z

    .line 63
    .line 64
    if-eqz v0, :cond_0

    .line 65
    .line 66
    :goto_0
    move v10, v3

    .line 67
    goto :goto_1

    .line 68
    :cond_0
    iget v3, v1, Llb1;->X:I

    .line 69
    .line 70
    goto :goto_0

    .line 71
    :goto_1
    invoke-interface {v4}, Lcd1;->a0()Lnc1;

    .line 72
    .line 73
    .line 74
    move-result-object v0

    .line 75
    invoke-interface {v0}, Lnc1;->g()I

    .line 76
    .line 77
    .line 78
    move-result v12

    .line 79
    new-instance v6, Lte;

    .line 80
    .line 81
    invoke-direct/range {v6 .. v12}, Lte;-><init>(Lmu2;JILandroid/graphics/Matrix;I)V

    .line 82
    .line 83
    .line 84
    new-instance v0, Lad1;

    .line 85
    .line 86
    invoke-direct {v0, v5, v2, v6}, Lad1;-><init>(Lcd1;Landroid/util/Size;Lnc1;)V

    .line 87
    .line 88
    .line 89
    invoke-virtual {v13}, Landroid/graphics/Rect;->isEmpty()Z

    .line 90
    .line 91
    .line 92
    move-result v1

    .line 93
    if-nez v1, :cond_1

    .line 94
    .line 95
    invoke-virtual {v0, v13}, Lad1;->e(Landroid/graphics/Rect;)V

    .line 96
    .line 97
    .line 98
    :cond_1
    :try_start_0
    invoke-interface {v14, v0}, Leb1;->g(Lad1;)V

    .line 99
    .line 100
    .line 101
    invoke-virtual {v15, v2}, Lcn;->b(Ljava/lang/Object;)Z
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 102
    .line 103
    .line 104
    goto :goto_2

    .line 105
    :catch_0
    move-exception v0

    .line 106
    if-eq v5, v4, :cond_2

    .line 107
    .line 108
    invoke-interface {v5}, Lqd1;->close()V

    .line 109
    .line 110
    .line 111
    :cond_2
    invoke-virtual {v15, v0}, Lcn;->d(Ljava/lang/Throwable;)Z

    .line 112
    .line 113
    .line 114
    goto :goto_2

    .line 115
    :cond_3
    if-eq v5, v4, :cond_4

    .line 116
    .line 117
    invoke-interface {v5}, Lqd1;->close()V

    .line 118
    .line 119
    .line 120
    :cond_4
    new-instance v0, Lb02;

    .line 121
    .line 122
    const-string v1, "ImageAnalysis is detached"

    .line 123
    .line 124
    invoke-direct {v0, v1}, Lb02;-><init>(Ljava/lang/String;)V

    .line 125
    .line 126
    .line 127
    invoke-virtual {v15, v0}, Lcn;->d(Ljava/lang/Throwable;)Z

    .line 128
    .line 129
    .line 130
    :goto_2
    return-void

    .line 131
    :pswitch_0
    iget-object v1, v0, Lq91;->X:Ljava/lang/Object;

    .line 132
    .line 133
    move-object v9, v1

    .line 134
    check-cast v9, Ls91;

    .line 135
    .line 136
    iget-object v1, v0, Lq91;->Y:Ljava/lang/Object;

    .line 137
    .line 138
    move-object v5, v1

    .line 139
    check-cast v5, Lcom/margelo/nitro/core/Promise;

    .line 140
    .line 141
    iget-object v1, v0, Lq91;->Z:Ljava/lang/Object;

    .line 142
    .line 143
    move-object v6, v1

    .line 144
    check-cast v6, Lmc2;

    .line 145
    .line 146
    iget-object v1, v0, Lq91;->a0:Ljava/lang/Object;

    .line 147
    .line 148
    move-object v7, v1

    .line 149
    check-cast v7, Lsy0;

    .line 150
    .line 151
    iget-object v1, v0, Lq91;->b0:Ljava/lang/Object;

    .line 152
    .line 153
    move-object v8, v1

    .line 154
    check-cast v8, Lsy0;

    .line 155
    .line 156
    iget-object v1, v0, Lq91;->c0:Ljava/lang/Object;

    .line 157
    .line 158
    move-object v10, v1

    .line 159
    check-cast v10, Lkotlin/jvm/functions/Function2;

    .line 160
    .line 161
    iget-object v0, v0, Lq91;->d0:Ljava/lang/Object;

    .line 162
    .line 163
    move-object v11, v0

    .line 164
    check-cast v11, Lkotlin/jvm/functions/Function1;

    .line 165
    .line 166
    iget-object v0, v9, Ls91;->Z:Lgc2;

    .line 167
    .line 168
    if-eqz v0, :cond_5

    .line 169
    .line 170
    new-instance v0, Ljava/lang/Error;

    .line 171
    .line 172
    const-string v1, "Active recording already in progress!"

    .line 173
    .line 174
    invoke-direct {v0, v1}, Ljava/lang/Error;-><init>(Ljava/lang/String;)V

    .line 175
    .line 176
    .line 177
    invoke-virtual {v5, v0}, Lcom/margelo/nitro/core/Promise;->reject(Ljava/lang/Throwable;)V

    .line 178
    .line 179
    .line 180
    goto/16 :goto_9

    .line 181
    .line 182
    :cond_5
    iput-boolean v3, v9, Ls91;->b0:Z

    .line 183
    .line 184
    const-wide/16 v0, 0x0

    .line 185
    .line 186
    iput-wide v0, v9, Ls91;->c0:D

    .line 187
    .line 188
    iput-wide v0, v9, Ls91;->d0:D

    .line 189
    .line 190
    iget-object v1, v9, Ls91;->W:Lw12;

    .line 191
    .line 192
    iget-object v0, v9, Ls91;->Y:Lcb1;

    .line 193
    .line 194
    new-instance v4, Lr91;

    .line 195
    .line 196
    invoke-direct/range {v4 .. v11}, Lr91;-><init>(Lcom/margelo/nitro/core/Promise;Lmc2;Lsy0;Lsy0;Ls91;Lkotlin/jvm/functions/Function2;Lkotlin/jvm/functions/Function1;)V

    .line 197
    .line 198
    .line 199
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 200
    .line 201
    .line 202
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 203
    .line 204
    .line 205
    iput-object v0, v1, Lw12;->e:Ljava/util/concurrent/Executor;

    .line 206
    .line 207
    iput-object v4, v1, Lw12;->d:Lr91;

    .line 208
    .line 209
    iget-object v4, v1, Lw12;->a:Ldc2;

    .line 210
    .line 211
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 212
    .line 213
    .line 214
    iget-object v5, v4, Ldc2;->j:Ljava/lang/Object;

    .line 215
    .line 216
    monitor-enter v5

    .line 217
    :try_start_1
    iget-wide v6, v4, Ldc2;->t:J

    .line 218
    .line 219
    const-wide/16 v10, 0x1

    .line 220
    .line 221
    add-long v14, v6, v10

    .line 222
    .line 223
    iput-wide v14, v4, Ldc2;->t:J

    .line 224
    .line 225
    iget-object v0, v4, Ldc2;->o:Lcc2;

    .line 226
    .line 227
    invoke-virtual {v0}, Ljava/lang/Enum;->ordinal()I

    .line 228
    .line 229
    .line 230
    move-result v0

    .line 231
    packed-switch v0, :pswitch_data_1

    .line 232
    .line 233
    .line 234
    move-wide/from16 v18, v14

    .line 235
    .line 236
    goto/16 :goto_5

    .line 237
    .line 238
    :pswitch_1
    iget-object v0, v4, Ldc2;->r:Lhf;

    .line 239
    .line 240
    goto :goto_3

    .line 241
    :pswitch_2
    iget-object v0, v4, Ldc2;->s:Lhf;

    .line 242
    .line 243
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 244
    .line 245
    .line 246
    :goto_3
    move-object v6, v2

    .line 247
    move-object v2, v0

    .line 248
    move-object v0, v6

    .line 249
    move v6, v3

    .line 250
    move-wide/from16 v18, v14

    .line 251
    .line 252
    goto/16 :goto_7

    .line 253
    .line 254
    :pswitch_3
    iget-object v0, v4, Ldc2;->o:Lcc2;

    .line 255
    .line 256
    sget-object v6, Lcc2;->Z:Lcc2;

    .line 257
    .line 258
    const/4 v7, 0x1

    .line 259
    if-ne v0, v6, :cond_7

    .line 260
    .line 261
    iget-object v0, v4, Ldc2;->r:Lhf;

    .line 262
    .line 263
    if-nez v0, :cond_6

    .line 264
    .line 265
    iget-object v0, v4, Ldc2;->s:Lhf;

    .line 266
    .line 267
    if-nez v0, :cond_6

    .line 268
    .line 269
    move v0, v7

    .line 270
    goto :goto_4

    .line 271
    :cond_6
    move v0, v3

    .line 272
    :goto_4
    const-string v8, "Expected recorder to be idle but a recording is either pending or in progress."

    .line 273
    .line 274
    invoke-static {v8, v0}, Lsv3;->e(Ljava/lang/String;Z)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 275
    .line 276
    .line 277
    :cond_7
    :try_start_2
    new-instance v12, Lhf;

    .line 278
    .line 279
    iget-object v13, v1, Lw12;->b:Lir0;
    :try_end_2
    .catch Ljava/io/IOException; {:try_start_2 .. :try_end_2} :catch_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 280
    .line 281
    move-wide/from16 v18, v14

    .line 282
    .line 283
    :try_start_3
    iget-object v14, v1, Lw12;->e:Ljava/util/concurrent/Executor;

    .line 284
    .line 285
    iget-object v15, v1, Lw12;->d:Lr91;

    .line 286
    .line 287
    iget-boolean v0, v1, Lw12;->f:Z

    .line 288
    .line 289
    iget-boolean v8, v1, Lw12;->g:Z

    .line 290
    .line 291
    move/from16 v16, v0

    .line 292
    .line 293
    move/from16 v17, v8

    .line 294
    .line 295
    invoke-direct/range {v12 .. v19}, Lhf;-><init>(Lir0;Ljava/util/concurrent/Executor;Lr91;ZZJ)V

    .line 296
    .line 297
    .line 298
    iget-object v0, v12, Lhf;->c0:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 299
    .line 300
    invoke-virtual {v0, v3}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 301
    .line 302
    .line 303
    iget-object v0, v1, Lw12;->c:Landroid/content/Context;

    .line 304
    .line 305
    iget-object v8, v4, Ldc2;->g:Lp42;

    .line 306
    .line 307
    iget-object v10, v4, Ldc2;->i:Lp42;

    .line 308
    .line 309
    invoke-virtual {v12, v0, v8, v10}, Lhf;->h(Landroid/content/Context;Lp42;Lp42;)V

    .line 310
    .line 311
    .line 312
    iput-object v12, v4, Ldc2;->s:Lhf;

    .line 313
    .line 314
    iget-object v0, v4, Ldc2;->o:Lcc2;

    .line 315
    .line 316
    if-ne v0, v6, :cond_8

    .line 317
    .line 318
    sget-object v0, Lcc2;->X:Lcc2;

    .line 319
    .line 320
    invoke-virtual {v4, v0}, Ldc2;->I(Lcc2;)V

    .line 321
    .line 322
    .line 323
    iget-object v0, v4, Ldc2;->d:Lzj2;

    .line 324
    .line 325
    new-instance v6, Lxb2;

    .line 326
    .line 327
    invoke-direct {v6, v4, v3}, Lxb2;-><init>(Ldc2;B)V

    .line 328
    .line 329
    .line 330
    invoke-virtual {v0, v6}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 331
    .line 332
    .line 333
    goto :goto_5

    .line 334
    :cond_8
    sget-object v6, Lcc2;->e0:Lcc2;

    .line 335
    .line 336
    sget-object v8, Lcc2;->X:Lcc2;

    .line 337
    .line 338
    if-ne v0, v6, :cond_9

    .line 339
    .line 340
    invoke-virtual {v4, v8}, Ldc2;->I(Lcc2;)V

    .line 341
    .line 342
    .line 343
    iget-object v0, v4, Ldc2;->d:Lzj2;

    .line 344
    .line 345
    new-instance v6, Lxb2;

    .line 346
    .line 347
    invoke-direct {v6, v4, v7}, Lxb2;-><init>(Ldc2;B)V

    .line 348
    .line 349
    .line 350
    invoke-virtual {v0, v6}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 351
    .line 352
    .line 353
    goto :goto_5

    .line 354
    :cond_9
    invoke-virtual {v4, v8}, Ldc2;->I(Lcc2;)V
    :try_end_3
    .catch Ljava/io/IOException; {:try_start_3 .. :try_end_3} :catch_1
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 355
    .line 356
    .line 357
    :goto_5
    move-object v0, v2

    .line 358
    move v6, v3

    .line 359
    goto :goto_7

    .line 360
    :catch_1
    move-exception v0

    .line 361
    goto :goto_6

    .line 362
    :catch_2
    move-exception v0

    .line 363
    move-wide/from16 v18, v14

    .line 364
    .line 365
    :goto_6
    const/4 v6, 0x5

    .line 366
    :goto_7
    :try_start_4
    monitor-exit v5
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 367
    if-nez v2, :cond_b

    .line 368
    .line 369
    if-eqz v6, :cond_a

    .line 370
    .line 371
    const-string v2, "Recorder"

    .line 372
    .line 373
    new-instance v5, Ljava/lang/StringBuilder;

    .line 374
    .line 375
    const-string v7, "Recording was started when the Recorder had encountered error "

    .line 376
    .line 377
    invoke-direct {v5, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 378
    .line 379
    .line 380
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 381
    .line 382
    .line 383
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 384
    .line 385
    .line 386
    move-result-object v5

    .line 387
    invoke-static {v2, v5}, Lzi3;->c(Ljava/lang/String;Ljava/lang/String;)V

    .line 388
    .line 389
    .line 390
    new-instance v12, Lhf;

    .line 391
    .line 392
    iget-object v13, v1, Lw12;->b:Lir0;

    .line 393
    .line 394
    iget-object v14, v1, Lw12;->e:Ljava/util/concurrent/Executor;

    .line 395
    .line 396
    iget-object v15, v1, Lw12;->d:Lr91;

    .line 397
    .line 398
    iget-boolean v2, v1, Lw12;->f:Z

    .line 399
    .line 400
    iget-boolean v5, v1, Lw12;->g:Z

    .line 401
    .line 402
    move/from16 v16, v2

    .line 403
    .line 404
    move/from16 v17, v5

    .line 405
    .line 406
    invoke-direct/range {v12 .. v19}, Lhf;-><init>(Lir0;Ljava/util/concurrent/Executor;Lr91;ZZJ)V

    .line 407
    .line 408
    .line 409
    iget-object v2, v12, Lhf;->c0:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 410
    .line 411
    invoke-virtual {v2, v3}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 412
    .line 413
    .line 414
    invoke-virtual {v4, v12, v6, v0}, Ldc2;->m(Lhf;ILjava/lang/Throwable;)V

    .line 415
    .line 416
    .line 417
    new-instance v12, Lgc2;

    .line 418
    .line 419
    iget-object v13, v1, Lw12;->a:Ldc2;

    .line 420
    .line 421
    iget-object v0, v1, Lw12;->b:Lir0;

    .line 422
    .line 423
    const/16 v17, 0x1

    .line 424
    .line 425
    move-object/from16 v16, v0

    .line 426
    .line 427
    move-wide/from16 v14, v18

    .line 428
    .line 429
    invoke-direct/range {v12 .. v17}, Lgc2;-><init>(Ldc2;JLir0;Z)V

    .line 430
    .line 431
    .line 432
    goto :goto_8

    .line 433
    :cond_a
    new-instance v12, Lgc2;

    .line 434
    .line 435
    iget-object v13, v1, Lw12;->a:Ldc2;

    .line 436
    .line 437
    iget-object v0, v1, Lw12;->b:Lir0;

    .line 438
    .line 439
    const/16 v17, 0x0

    .line 440
    .line 441
    move-object/from16 v16, v0

    .line 442
    .line 443
    move-wide/from16 v14, v18

    .line 444
    .line 445
    invoke-direct/range {v12 .. v17}, Lgc2;-><init>(Ldc2;JLir0;Z)V

    .line 446
    .line 447
    .line 448
    :goto_8
    iput-object v12, v9, Ls91;->Z:Lgc2;

    .line 449
    .line 450
    goto :goto_9

    .line 451
    :cond_b
    const-string v0, "A recording is already in progress. Previous recordings must be stopped before a new recording can be started."

    .line 452
    .line 453
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 454
    .line 455
    .line 456
    :goto_9
    return-void

    .line 457
    :goto_a
    :try_start_5
    monitor-exit v5
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_0

    .line 458
    throw v0

    .line 459
    :catchall_0
    move-exception v0

    .line 460
    goto :goto_a

    .line 461
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch

    .line 462
    .line 463
    .line 464
    .line 465
    .line 466
    .line 467
    :pswitch_data_1
    .packed-switch 0x0
        :pswitch_3
        :pswitch_2
        :pswitch_2
        :pswitch_3
        :pswitch_1
        :pswitch_1
        :pswitch_3
        :pswitch_3
        :pswitch_3
    .end packed-switch
.end method
