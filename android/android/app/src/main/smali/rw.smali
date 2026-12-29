.class public final synthetic Lrw;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lsw;

.field public final synthetic Y:Ljava/util/concurrent/Executor;

.field public final synthetic Z:J

.field public final synthetic a0:I

.field public final synthetic b0:Landroid/content/Context;

.field public final synthetic c0:Lcn;


# direct methods
.method public synthetic constructor <init>(Lsw;Landroid/content/Context;Ljava/util/concurrent/Executor;ILcn;J)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-byte v0, p0, Lrw;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lrw;->X:Lsw;

    .line 8
    .line 9
    iput-object p2, p0, Lrw;->b0:Landroid/content/Context;

    .line 10
    .line 11
    iput-object p3, p0, Lrw;->Y:Ljava/util/concurrent/Executor;

    .line 12
    .line 13
    iput p4, p0, Lrw;->a0:I

    .line 14
    .line 15
    iput-object p5, p0, Lrw;->c0:Lcn;

    .line 16
    .line 17
    iput-wide p6, p0, Lrw;->Z:J

    .line 18
    .line 19
    return-void
.end method

.method public synthetic constructor <init>(Lsw;Ljava/util/concurrent/Executor;JILandroid/content/Context;Lcn;)V
    .locals 1

    .line 20
    const/4 v0, 0x1

    iput-byte v0, p0, Lrw;->W:B

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lrw;->X:Lsw;

    iput-object p2, p0, Lrw;->Y:Ljava/util/concurrent/Executor;

    iput-wide p3, p0, Lrw;->Z:J

    iput p5, p0, Lrw;->a0:I

    iput-object p6, p0, Lrw;->b0:Landroid/content/Context;

    iput-object p7, p0, Lrw;->c0:Lcn;

    return-void
.end method


# virtual methods
.method public final run()V
    .locals 17

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-byte v1, v0, Lrw;->W:B

    .line 4
    .line 5
    const/4 v2, 0x1

    .line 6
    packed-switch v1, :pswitch_data_0

    .line 7
    .line 8
    .line 9
    iget-object v4, v0, Lrw;->X:Lsw;

    .line 10
    .line 11
    iget-object v6, v0, Lrw;->Y:Ljava/util/concurrent/Executor;

    .line 12
    .line 13
    iget-wide v9, v0, Lrw;->Z:J

    .line 14
    .line 15
    iget v1, v0, Lrw;->a0:I

    .line 16
    .line 17
    iget-object v5, v0, Lrw;->b0:Landroid/content/Context;

    .line 18
    .line 19
    iget-object v8, v0, Lrw;->c0:Lcn;

    .line 20
    .line 21
    add-int/lit8 v7, v1, 0x1

    .line 22
    .line 23
    new-instance v3, Lrw;

    .line 24
    .line 25
    invoke-direct/range {v3 .. v10}, Lrw;-><init>(Lsw;Landroid/content/Context;Ljava/util/concurrent/Executor;ILcn;J)V

    .line 26
    .line 27
    .line 28
    invoke-interface {v6, v3}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 29
    .line 30
    .line 31
    return-void

    .line 32
    :pswitch_0
    iget-object v8, v0, Lrw;->X:Lsw;

    .line 33
    .line 34
    iget-object v10, v0, Lrw;->b0:Landroid/content/Context;

    .line 35
    .line 36
    iget-object v1, v0, Lrw;->Y:Ljava/util/concurrent/Executor;

    .line 37
    .line 38
    iget v3, v0, Lrw;->a0:I

    .line 39
    .line 40
    iget-object v4, v0, Lrw;->c0:Lcn;

    .line 41
    .line 42
    iget-wide v5, v0, Lrw;->Z:J

    .line 43
    .line 44
    const-string v0, "CX:initAndRetryRecursively"

    .line 45
    .line 46
    invoke-static {v0}, Lyy3;->g(Ljava/lang/String;)Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object v0

    .line 50
    invoke-static {v0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 51
    .line 52
    .line 53
    :try_start_0
    iget-object v0, v8, Lsw;->c:Luw;

    .line 54
    .line 55
    invoke-virtual {v0}, Luw;->j()Lhs;

    .line 56
    .line 57
    .line 58
    move-result-object v0

    .line 59
    if-eqz v0, :cond_5

    .line 60
    .line 61
    iget-object v11, v8, Lsw;->d:Ljava/util/concurrent/Executor;

    .line 62
    .line 63
    iget-object v12, v8, Lsw;->e:Landroid/os/Handler;

    .line 64
    .line 65
    new-instance v13, Lzd;

    .line 66
    .line 67
    invoke-direct {v13, v11, v12}, Lzd;-><init>(Ljava/util/concurrent/Executor;Landroid/os/Handler;)V

    .line 68
    .line 69
    .line 70
    iget-object v11, v8, Lsw;->c:Luw;

    .line 71
    .line 72
    invoke-virtual {v11}, Luw;->d()Lyu;

    .line 73
    .line 74
    .line 75
    move-result-object v12

    .line 76
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 77
    .line 78
    .line 79
    new-instance v11, Lpw;

    .line 80
    .line 81
    invoke-direct {v11, v10, v12}, Lpw;-><init>(Landroid/content/Context;Lyu;)V

    .line 82
    .line 83
    .line 84
    iget-object v14, v8, Lsw;->c:Luw;

    .line 85
    .line 86
    invoke-virtual {v14}, Luw;->k()J

    .line 87
    .line 88
    .line 89
    move-result-wide v14

    .line 90
    iget-object v9, v8, Lsw;->c:Luw;

    .line 91
    .line 92
    invoke-virtual {v9}, Luw;->n()Lto;

    .line 93
    .line 94
    .line 95
    move-result-object v9

    .line 96
    if-eqz v9, :cond_4

    .line 97
    .line 98
    iget-object v9, v8, Lsw;->c:Luw;

    .line 99
    .line 100
    invoke-virtual {v9}, Luw;->p()Z

    .line 101
    .line 102
    .line 103
    move-result v9

    .line 104
    new-instance v7, Lmw;

    .line 105
    .line 106
    invoke-direct {v7, v10, v9}, Lmw;-><init>(Landroid/content/Context;Z)V

    .line 107
    .line 108
    .line 109
    iput-object v7, v8, Lsw;->i:Lmw;

    .line 110
    .line 111
    new-instance v9, Ltk2;

    .line 112
    .line 113
    invoke-direct {v9, v7}, Ltk2;-><init>(Lmw;)V

    .line 114
    .line 115
    .line 116
    iput-object v9, v8, Lsw;->j:Ltk2;

    .line 117
    .line 118
    move-object v7, v11

    .line 119
    move-object v11, v13

    .line 120
    move-wide v13, v14

    .line 121
    iget-object v15, v8, Lsw;->c:Luw;
    :try_end_0
    .catch Lnw; {:try_start_0 .. :try_end_0} :catch_5
    .catch Lre1; {:try_start_0 .. :try_end_0} :catch_4
    .catch Ljava/lang/RuntimeException; {:try_start_0 .. :try_end_0} :catch_3
    .catchall {:try_start_0 .. :try_end_0} :catchall_3

    .line 122
    .line 123
    move-object/from16 v16, v9

    .line 124
    .line 125
    const/4 v2, 0x0

    .line 126
    move-object v9, v0

    .line 127
    :try_start_1
    invoke-virtual/range {v9 .. v16}, Lhs;->a(Landroid/content/Context;Lzd;Lyu;JLuw;Ltk2;)Lag;

    .line 128
    .line 129
    .line 130
    move-result-object v9

    .line 131
    iput-object v9, v8, Lsw;->g:Lag;

    .line 132
    .line 133
    iget-object v9, v8, Lsw;->c:Luw;

    .line 134
    .line 135
    invoke-virtual {v9}, Luw;->m()Lso;

    .line 136
    .line 137
    .line 138
    move-result-object v9

    .line 139
    if-eqz v9, :cond_3

    .line 140
    .line 141
    iget-object v9, v8, Lsw;->g:Lag;

    .line 142
    .line 143
    iget-object v9, v9, Lag;->g:Ljava/lang/Object;

    .line 144
    .line 145
    check-cast v9, Lxt2;

    .line 146
    .line 147
    invoke-virtual {v9}, Lxt2;->getValue()Ljava/lang/Object;

    .line 148
    .line 149
    .line 150
    move-result-object v9

    .line 151
    check-cast v9, La90;

    .line 152
    .line 153
    iget-object v11, v8, Lsw;->g:Lag;

    .line 154
    .line 155
    invoke-virtual {v11}, Lag;->c()Ljava/util/Set;

    .line 156
    .line 157
    .line 158
    move-result-object v11

    .line 159
    iget-object v12, v8, Lsw;->c:Luw;

    .line 160
    .line 161
    iget-object v12, v12, Luw;->W:Li02;

    .line 162
    .line 163
    sget-object v13, Luw;->j0:Lce;

    .line 164
    .line 165
    invoke-virtual {v12, v13, v2}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 166
    .line 167
    .line 168
    move-result-object v12

    .line 169
    check-cast v12, Ljava/lang/String;

    .line 170
    .line 171
    new-instance v13, Lzv;

    .line 172
    .line 173
    invoke-direct {v13, v10, v9, v11, v12}, Lzv;-><init>(Landroid/content/Context;La90;Ljava/util/Set;Ljava/lang/String;)V

    .line 174
    .line 175
    .line 176
    iput-object v13, v8, Lsw;->h:Lzv;

    .line 177
    .line 178
    iget-object v9, v8, Lsw;->j:Ltk2;

    .line 179
    .line 180
    iput-object v13, v9, Ltk2;->Y:Ljava/lang/Object;

    .line 181
    .line 182
    instance-of v9, v1, Lds;

    .line 183
    .line 184
    if-eqz v9, :cond_0

    .line 185
    .line 186
    move-object v9, v1

    .line 187
    check-cast v9, Lds;

    .line 188
    .line 189
    iget-object v11, v8, Lsw;->g:Lag;

    .line 190
    .line 191
    invoke-virtual {v9, v11}, Lds;->d(Lag;)V

    .line 192
    .line 193
    .line 194
    :cond_0
    iget-object v9, v8, Lsw;->a:Lwu;

    .line 195
    .line 196
    iget-object v11, v8, Lsw;->g:Lag;

    .line 197
    .line 198
    invoke-virtual {v9, v11}, Lwu;->d(Lag;)V

    .line 199
    .line 200
    .line 201
    iget-object v9, v8, Lsw;->g:Lag;

    .line 202
    .line 203
    iget-object v9, v9, Lag;->e:Ljava/lang/Object;

    .line 204
    .line 205
    check-cast v9, Lvr;

    .line 206
    .line 207
    iget-object v11, v8, Lsw;->a:Lwu;

    .line 208
    .line 209
    invoke-virtual {v9, v11}, Lvr;->c(Lwu;)V

    .line 210
    .line 211
    .line 212
    new-instance v11, Lpe;

    .line 213
    .line 214
    iget-object v12, v8, Lsw;->a:Lwu;

    .line 215
    .line 216
    iget-object v13, v8, Lsw;->i:Lmw;

    .line 217
    .line 218
    iget-object v14, v8, Lsw;->j:Ltk2;

    .line 219
    .line 220
    invoke-direct {v11, v12, v9, v13, v14}, Lpe;-><init>(Lwu;Lvr;Lmw;Ltk2;)V

    .line 221
    .line 222
    .line 223
    iput-object v11, v8, Lsw;->k:Lpe;

    .line 224
    .line 225
    iget-object v9, v8, Lsw;->a:Lwu;

    .line 226
    .line 227
    invoke-virtual {v9}, Lwu;->c()Ljava/util/LinkedHashSet;

    .line 228
    .line 229
    .line 230
    move-result-object v9

    .line 231
    invoke-virtual {v9}, Ljava/util/AbstractCollection;->iterator()Ljava/util/Iterator;

    .line 232
    .line 233
    .line 234
    move-result-object v9

    .line 235
    :goto_0
    invoke-interface {v9}, Ljava/util/Iterator;->hasNext()Z

    .line 236
    .line 237
    .line 238
    move-result v11

    .line 239
    if-eqz v11, :cond_1

    .line 240
    .line 241
    invoke-interface {v9}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 242
    .line 243
    .line 244
    move-result-object v11

    .line 245
    check-cast v11, Lgt;

    .line 246
    .line 247
    invoke-interface {v11}, Lgt;->s()Ldt;

    .line 248
    .line 249
    .line 250
    move-result-object v11

    .line 251
    iget-object v12, v8, Lsw;->k:Lpe;

    .line 252
    .line 253
    invoke-interface {v11, v12}, Ldt;->m0(Lpe;)V

    .line 254
    .line 255
    .line 256
    goto :goto_0

    .line 257
    :cond_1
    iget-object v9, v8, Lsw;->n:Lqu;

    .line 258
    .line 259
    iget-object v11, v8, Lsw;->g:Lag;

    .line 260
    .line 261
    iget-object v12, v8, Lsw;->a:Lwu;

    .line 262
    .line 263
    invoke-virtual {v9, v7, v11, v12}, Lqu;->g(Lpw;Lag;Lwu;)V

    .line 264
    .line 265
    .line 266
    iget-object v9, v8, Lsw;->n:Lqu;

    .line 267
    .line 268
    iget-object v11, v8, Lsw;->h:Lzv;

    .line 269
    .line 270
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 271
    .line 272
    .line 273
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 274
    .line 275
    .line 276
    iget-object v9, v9, Lqu;->m:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 277
    .line 278
    invoke-virtual {v9, v11}, Ljava/util/concurrent/CopyOnWriteArrayList;->add(Ljava/lang/Object;)Z

    .line 279
    .line 280
    .line 281
    iget-object v9, v8, Lsw;->n:Lqu;

    .line 282
    .line 283
    iget-object v11, v8, Lsw;->g:Lag;

    .line 284
    .line 285
    iget-object v11, v11, Lag;->e:Ljava/lang/Object;

    .line 286
    .line 287
    check-cast v11, Lvr;

    .line 288
    .line 289
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 290
    .line 291
    .line 292
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 293
    .line 294
    .line 295
    iget-object v9, v9, Lqu;->m:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 296
    .line 297
    invoke-virtual {v9, v11}, Ljava/util/concurrent/CopyOnWriteArrayList;->add(Ljava/lang/Object;)Z

    .line 298
    .line 299
    .line 300
    iget-object v9, v8, Lsw;->a:Lwu;

    .line 301
    .line 302
    invoke-virtual {v7, v9}, Lpw;->e(Lwu;)V

    .line 303
    .line 304
    .line 305
    const/4 v0, 0x1

    .line 306
    if-le v3, v0, :cond_2

    .line 307
    .line 308
    invoke-static {v2}, Lsw;->c(Lsu;)V

    .line 309
    .line 310
    .line 311
    :cond_2
    iget-object v7, v8, Lsw;->b:Ljava/lang/Object;

    .line 312
    .line 313
    monitor-enter v7
    :try_end_1
    .catch Lnw; {:try_start_1 .. :try_end_1} :catch_2
    .catch Lre1; {:try_start_1 .. :try_end_1} :catch_1
    .catch Ljava/lang/RuntimeException; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_3

    .line 314
    const/4 v9, 0x4

    .line 315
    :try_start_2
    iput v9, v8, Lsw;->p:I

    .line 316
    .line 317
    monitor-exit v7
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 318
    :try_start_3
    invoke-virtual {v4, v2}, Lcn;->b(Ljava/lang/Object;)Z
    :try_end_3
    .catch Lnw; {:try_start_3 .. :try_end_3} :catch_2
    .catch Lre1; {:try_start_3 .. :try_end_3} :catch_1
    .catch Ljava/lang/RuntimeException; {:try_start_3 .. :try_end_3} :catch_0
    .catchall {:try_start_3 .. :try_end_3} :catchall_3

    .line 319
    .line 320
    .line 321
    goto/16 :goto_6

    .line 322
    .line 323
    :goto_1
    :try_start_4
    monitor-exit v7
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 324
    :try_start_5
    throw v0

    .line 325
    :catchall_0
    move-exception v0

    .line 326
    goto :goto_1

    .line 327
    :cond_3
    new-instance v0, Lre1;

    .line 328
    .line 329
    new-instance v7, Ljava/lang/IllegalArgumentException;

    .line 330
    .line 331
    const-string v9, "Invalid app configuration provided. Missing CameraDeviceSurfaceManager."

    .line 332
    .line 333
    invoke-direct {v7, v9}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 334
    .line 335
    .line 336
    invoke-direct {v0, v7}, Ljava/lang/Exception;-><init>(Ljava/lang/Throwable;)V

    .line 337
    .line 338
    .line 339
    throw v0

    .line 340
    :cond_4
    const/4 v2, 0x0

    .line 341
    new-instance v0, Lre1;

    .line 342
    .line 343
    new-instance v7, Ljava/lang/IllegalArgumentException;

    .line 344
    .line 345
    const-string v9, "Invalid app configuration provided. Missing UseCaseConfigFactory."

    .line 346
    .line 347
    invoke-direct {v7, v9}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 348
    .line 349
    .line 350
    invoke-direct {v0, v7}, Ljava/lang/Exception;-><init>(Ljava/lang/Throwable;)V

    .line 351
    .line 352
    .line 353
    throw v0

    .line 354
    :cond_5
    const/4 v2, 0x0

    .line 355
    new-instance v0, Lre1;

    .line 356
    .line 357
    new-instance v7, Ljava/lang/IllegalArgumentException;

    .line 358
    .line 359
    const-string v9, "Invalid app configuration provided. Missing CameraFactory."

    .line 360
    .line 361
    invoke-direct {v7, v9}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 362
    .line 363
    .line 364
    invoke-direct {v0, v7}, Ljava/lang/Exception;-><init>(Ljava/lang/Throwable;)V

    .line 365
    .line 366
    .line 367
    throw v0
    :try_end_5
    .catch Lnw; {:try_start_5 .. :try_end_5} :catch_2
    .catch Lre1; {:try_start_5 .. :try_end_5} :catch_1
    .catch Ljava/lang/RuntimeException; {:try_start_5 .. :try_end_5} :catch_0
    .catchall {:try_start_5 .. :try_end_5} :catchall_3

    .line 368
    :catch_0
    move-exception v0

    .line 369
    goto :goto_3

    .line 370
    :catch_1
    move-exception v0

    .line 371
    goto :goto_3

    .line 372
    :catch_2
    move-exception v0

    .line 373
    goto :goto_3

    .line 374
    :catch_3
    move-exception v0

    .line 375
    :goto_2
    const/4 v2, 0x0

    .line 376
    goto :goto_3

    .line 377
    :catch_4
    move-exception v0

    .line 378
    goto :goto_2

    .line 379
    :catch_5
    move-exception v0

    .line 380
    goto :goto_2

    .line 381
    :goto_3
    :try_start_6
    new-instance v7, Lsu;

    .line 382
    .line 383
    invoke-direct {v7, v5, v6, v0}, Lsu;-><init>(JLjava/lang/Exception;)V

    .line 384
    .line 385
    .line 386
    iget-object v9, v8, Lsw;->l:Llf2;

    .line 387
    .line 388
    invoke-interface {v9, v7}, Llf2;->b(Lsu;)Lkf2;

    .line 389
    .line 390
    .line 391
    move-result-object v15

    .line 392
    invoke-static {v7}, Lsw;->c(Lsu;)V

    .line 393
    .line 394
    .line 395
    iget-boolean v7, v15, Lkf2;->b:Z

    .line 396
    .line 397
    if-eqz v7, :cond_7

    .line 398
    .line 399
    const v7, 0x7fffffff

    .line 400
    .line 401
    .line 402
    if-ge v3, v7, :cond_7

    .line 403
    .line 404
    const-string v2, "CameraX"

    .line 405
    .line 406
    new-instance v7, Ljava/lang/StringBuilder;

    .line 407
    .line 408
    invoke-direct {v7}, Ljava/lang/StringBuilder;-><init>()V

    .line 409
    .line 410
    .line 411
    const-string v9, "Retry init. Start time "

    .line 412
    .line 413
    invoke-virtual {v7, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 414
    .line 415
    .line 416
    invoke-virtual {v7, v5, v6}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 417
    .line 418
    .line 419
    const-string v9, " current time "

    .line 420
    .line 421
    invoke-virtual {v7, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 422
    .line 423
    .line 424
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtime()J

    .line 425
    .line 426
    .line 427
    move-result-wide v11

    .line 428
    invoke-virtual {v7, v11, v12}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 429
    .line 430
    .line 431
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 432
    .line 433
    .line 434
    move-result-object v7

    .line 435
    invoke-static {v2, v7, v0}, Lzi3;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 436
    .line 437
    .line 438
    iget-object v0, v8, Lsw;->e:Landroid/os/Handler;

    .line 439
    .line 440
    new-instance v7, Lrw;

    .line 441
    .line 442
    move-object v9, v1

    .line 443
    move v12, v3

    .line 444
    move-object v14, v4

    .line 445
    move-object v13, v10

    .line 446
    move-wide v10, v5

    .line 447
    invoke-direct/range {v7 .. v14}, Lrw;-><init>(Lsw;Ljava/util/concurrent/Executor;JILandroid/content/Context;Lcn;)V

    .line 448
    .line 449
    .line 450
    const-string v1, "retry_token"

    .line 451
    .line 452
    iget-short v2, v15, Lkf2;->a:S

    .line 453
    .line 454
    int-to-long v2, v2

    .line 455
    sget v4, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 456
    .line 457
    const/16 v5, 0x1c

    .line 458
    .line 459
    if-lt v4, v5, :cond_6

    .line 460
    .line 461
    invoke-static {v0, v7, v2, v3}, Ll60;->q(Landroid/os/Handler;Lrw;J)Z

    .line 462
    .line 463
    .line 464
    goto :goto_5

    .line 465
    :cond_6
    invoke-static {v0, v7}, Landroid/os/Message;->obtain(Landroid/os/Handler;Ljava/lang/Runnable;)Landroid/os/Message;

    .line 466
    .line 467
    .line 468
    move-result-object v4

    .line 469
    iput-object v1, v4, Landroid/os/Message;->obj:Ljava/lang/Object;

    .line 470
    .line 471
    invoke-virtual {v0, v4, v2, v3}, Landroid/os/Handler;->sendMessageDelayed(Landroid/os/Message;J)Z

    .line 472
    .line 473
    .line 474
    goto :goto_5

    .line 475
    :cond_7
    move-object v14, v4

    .line 476
    iget-object v1, v8, Lsw;->b:Ljava/lang/Object;

    .line 477
    .line 478
    monitor-enter v1
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_3

    .line 479
    const/4 v3, 0x3

    .line 480
    :try_start_7
    iput v3, v8, Lsw;->p:I

    .line 481
    .line 482
    monitor-exit v1
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_2

    .line 483
    :try_start_8
    iget-boolean v1, v15, Lkf2;->c:Z

    .line 484
    .line 485
    if-eqz v1, :cond_8

    .line 486
    .line 487
    iget-object v1, v8, Lsw;->b:Ljava/lang/Object;

    .line 488
    .line 489
    monitor-enter v1
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_3

    .line 490
    const/4 v9, 0x4

    .line 491
    :try_start_9
    iput v9, v8, Lsw;->p:I

    .line 492
    .line 493
    monitor-exit v1
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_1

    .line 494
    :try_start_a
    invoke-virtual {v14, v2}, Lcn;->b(Ljava/lang/Object;)Z
    :try_end_a
    .catchall {:try_start_a .. :try_end_a} :catchall_3

    .line 495
    .line 496
    .line 497
    goto :goto_6

    .line 498
    :goto_4
    :try_start_b
    monitor-exit v1
    :try_end_b
    .catchall {:try_start_b .. :try_end_b} :catchall_1

    .line 499
    :try_start_c
    throw v0

    .line 500
    :catchall_1
    move-exception v0

    .line 501
    goto :goto_4

    .line 502
    :cond_8
    instance-of v1, v0, Lnw;

    .line 503
    .line 504
    if-eqz v1, :cond_9

    .line 505
    .line 506
    new-instance v1, Ljava/lang/StringBuilder;

    .line 507
    .line 508
    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    .line 509
    .line 510
    .line 511
    const-string v2, "Device reporting less cameras than anticipated. On real devices: Retrying initialization might resolve temporary camera errors. On emulators: Ensure virtual camera configuration matches supported camera features as reported by PackageManager#hasSystemFeature. Available cameras: "

    .line 512
    .line 513
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 514
    .line 515
    .line 516
    move-object v2, v0

    .line 517
    check-cast v2, Lnw;

    .line 518
    .line 519
    iget v2, v2, Lnw;->W:I

    .line 520
    .line 521
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 522
    .line 523
    .line 524
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 525
    .line 526
    .line 527
    move-result-object v1

    .line 528
    const-string v2, "CameraX"

    .line 529
    .line 530
    invoke-static {v2, v1, v0}, Lzi3;->d(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 531
    .line 532
    .line 533
    new-instance v0, Lre1;

    .line 534
    .line 535
    new-instance v2, Lcw;

    .line 536
    .line 537
    invoke-direct {v2, v1}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    .line 538
    .line 539
    .line 540
    invoke-direct {v0, v2}, Ljava/lang/Exception;-><init>(Ljava/lang/Throwable;)V

    .line 541
    .line 542
    .line 543
    invoke-virtual {v14, v0}, Lcn;->d(Ljava/lang/Throwable;)Z

    .line 544
    .line 545
    .line 546
    goto :goto_5

    .line 547
    :cond_9
    instance-of v1, v0, Lre1;

    .line 548
    .line 549
    if-eqz v1, :cond_a

    .line 550
    .line 551
    invoke-virtual {v14, v0}, Lcn;->d(Ljava/lang/Throwable;)Z

    .line 552
    .line 553
    .line 554
    goto :goto_5

    .line 555
    :cond_a
    new-instance v1, Lre1;

    .line 556
    .line 557
    invoke-direct {v1, v0}, Ljava/lang/Exception;-><init>(Ljava/lang/Throwable;)V

    .line 558
    .line 559
    .line 560
    invoke-virtual {v14, v1}, Lcn;->d(Ljava/lang/Throwable;)Z

    .line 561
    .line 562
    .line 563
    :goto_5
    iget-object v0, v8, Lsw;->n:Lqu;

    .line 564
    .line 565
    invoke-virtual {v0}, Lqu;->f()V
    :try_end_c
    .catchall {:try_start_c .. :try_end_c} :catchall_3

    .line 566
    .line 567
    .line 568
    :goto_6
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 569
    .line 570
    .line 571
    return-void

    .line 572
    :goto_7
    :try_start_d
    monitor-exit v1
    :try_end_d
    .catchall {:try_start_d .. :try_end_d} :catchall_2

    .line 573
    :try_start_e
    throw v0
    :try_end_e
    .catchall {:try_start_e .. :try_end_e} :catchall_3

    .line 574
    :catchall_2
    move-exception v0

    .line 575
    goto :goto_7

    .line 576
    :catchall_3
    move-exception v0

    .line 577
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 578
    .line 579
    .line 580
    throw v0

    .line 581
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
