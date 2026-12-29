.class public final Ld33;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public W:Z

.field public final synthetic X:Ljava/util/LinkedHashSet;

.field public final synthetic Y:Z

.field public final synthetic Z:Le33;


# direct methods
.method public constructor <init>(Ljava/util/LinkedHashSet;ZLe33;Lq60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Ld33;->X:Ljava/util/LinkedHashSet;

    .line 2
    .line 3
    iput-boolean p2, p0, Ld33;->Y:Z

    .line 4
    .line 5
    iput-object p3, p0, Ld33;->Z:Le33;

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
    new-instance v0, Ld33;

    .line 2
    .line 3
    iget-boolean v1, p0, Ld33;->Y:Z

    .line 4
    .line 5
    iget-object v2, p0, Ld33;->Z:Le33;

    .line 6
    .line 7
    iget-object p0, p0, Ld33;->X:Ljava/util/LinkedHashSet;

    .line 8
    .line 9
    invoke-direct {v0, p0, v1, v2, p1}, Ld33;-><init>(Ljava/util/LinkedHashSet;ZLe33;Lq60;)V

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
    invoke-virtual {p0, p1}, Ld33;->create(Lq60;)Lq60;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Ld33;

    .line 8
    .line 9
    sget-object p1, Ln13;->a:Ln13;

    .line 10
    .line 11
    invoke-virtual {p0, p1}, Ld33;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 23

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-object v1, v0, Ld33;->Z:Le33;

    .line 4
    .line 5
    iget-object v2, v1, Le33;->k:Ljava/util/LinkedHashMap;

    .line 6
    .line 7
    iget-boolean v3, v0, Ld33;->W:Z

    .line 8
    .line 9
    const/4 v4, 0x0

    .line 10
    const/4 v8, 0x1

    .line 11
    if-eqz v3, :cond_1

    .line 12
    .line 13
    if-ne v3, v8, :cond_0

    .line 14
    .line 15
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 16
    .line 17
    .line 18
    return-object p1

    .line 19
    :cond_0
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 20
    .line 21
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    return-object v4

    .line 25
    :cond_1
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 26
    .line 27
    .line 28
    const-string v3, "CXCP"

    .line 29
    .line 30
    invoke-static {v3}, Lzi3;->f(Ljava/lang/String;)Z

    .line 31
    .line 32
    .line 33
    move-result v5

    .line 34
    if-eqz v5, :cond_2

    .line 35
    .line 36
    const-string v5, "UseCaseCameraRequestControlImpl: Building SessionConfig..."

    .line 37
    .line 38
    invoke-static {v3, v5}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 39
    .line 40
    .line 41
    :cond_2
    new-instance v5, Lok2;

    .line 42
    .line 43
    iget-object v6, v0, Ld33;->X:Ljava/util/LinkedHashSet;

    .line 44
    .line 45
    iget-boolean v7, v0, Ld33;->Y:Z

    .line 46
    .line 47
    invoke-direct {v5, v6, v7}, Lok2;-><init>(Ljava/util/Collection;Z)V

    .line 48
    .line 49
    .line 50
    iget-object v6, v5, Lok2;->d:Lxt2;

    .line 51
    .line 52
    invoke-virtual {v6}, Lxt2;->getValue()Ljava/lang/Object;

    .line 53
    .line 54
    .line 55
    move-result-object v6

    .line 56
    check-cast v6, Lkk2;

    .line 57
    .line 58
    invoke-virtual {v6}, Lkk2;->c()Z

    .line 59
    .line 60
    .line 61
    move-result v6

    .line 62
    if-eqz v6, :cond_3

    .line 63
    .line 64
    invoke-virtual {v5}, Lok2;->a()Llk2;

    .line 65
    .line 66
    .line 67
    move-result-object v4

    .line 68
    :cond_3
    if-nez v4, :cond_6

    .line 69
    .line 70
    invoke-static {v3}, Lzi3;->f(Ljava/lang/String;)Z

    .line 71
    .line 72
    .line 73
    move-result v4

    .line 74
    if-eqz v4, :cond_4

    .line 75
    .line 76
    const-string v4, "Using default SessionConfig"

    .line 77
    .line 78
    invoke-static {v3, v4}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 79
    .line 80
    .line 81
    :cond_4
    new-instance v4, Ljava/util/LinkedHashSet;

    .line 82
    .line 83
    invoke-direct {v4}, Ljava/util/LinkedHashSet;-><init>()V

    .line 84
    .line 85
    .line 86
    new-instance v5, Ljava/util/HashSet;

    .line 87
    .line 88
    invoke-direct {v5}, Ljava/util/HashSet;-><init>()V

    .line 89
    .line 90
    .line 91
    invoke-static {}, Lcu1;->j()Lcu1;

    .line 92
    .line 93
    .line 94
    move-result-object v6

    .line 95
    new-instance v7, Ljava/util/ArrayList;

    .line 96
    .line 97
    invoke-direct {v7}, Ljava/util/ArrayList;-><init>()V

    .line 98
    .line 99
    .line 100
    invoke-static {}, Lgu1;->a()Lgu1;

    .line 101
    .line 102
    .line 103
    move-result-object v9

    .line 104
    new-instance v10, Ljava/util/ArrayList;

    .line 105
    .line 106
    invoke-direct {v10}, Ljava/util/ArrayList;-><init>()V

    .line 107
    .line 108
    .line 109
    new-instance v11, Ljava/util/ArrayList;

    .line 110
    .line 111
    invoke-direct {v11}, Ljava/util/ArrayList;-><init>()V

    .line 112
    .line 113
    .line 114
    new-instance v12, Ljava/util/ArrayList;

    .line 115
    .line 116
    invoke-direct {v12}, Ljava/util/ArrayList;-><init>()V

    .line 117
    .line 118
    .line 119
    new-instance v13, Llk2;

    .line 120
    .line 121
    new-instance v14, Ljava/util/ArrayList;

    .line 122
    .line 123
    invoke-direct {v14, v4}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 124
    .line 125
    .line 126
    new-instance v15, Ljava/util/ArrayList;

    .line 127
    .line 128
    invoke-direct {v15, v10}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 129
    .line 130
    .line 131
    new-instance v4, Ljava/util/ArrayList;

    .line 132
    .line 133
    invoke-direct {v4, v11}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 134
    .line 135
    .line 136
    new-instance v11, Ljava/util/ArrayList;

    .line 137
    .line 138
    invoke-direct {v11, v12}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 139
    .line 140
    .line 141
    new-instance v18, Lix;

    .line 142
    .line 143
    move-object v10, v6

    .line 144
    new-instance v6, Ljava/util/ArrayList;

    .line 145
    .line 146
    invoke-direct {v6, v5}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 147
    .line 148
    .line 149
    invoke-static {v10}, Li02;->d(Lb50;)Li02;

    .line 150
    .line 151
    .line 152
    move-result-object v5

    .line 153
    new-instance v10, Ljava/util/ArrayList;

    .line 154
    .line 155
    invoke-direct {v10, v7}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 156
    .line 157
    .line 158
    sget-object v7, Lmu2;->b:Lmu2;

    .line 159
    .line 160
    new-instance v7, Landroid/util/ArrayMap;

    .line 161
    .line 162
    invoke-direct {v7}, Landroid/util/ArrayMap;-><init>()V

    .line 163
    .line 164
    .line 165
    iget-object v9, v9, Lmu2;->a:Landroid/util/ArrayMap;

    .line 166
    .line 167
    invoke-virtual {v9}, Landroid/util/ArrayMap;->keySet()Ljava/util/Set;

    .line 168
    .line 169
    .line 170
    move-result-object v12

    .line 171
    invoke-interface {v12}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 172
    .line 173
    .line 174
    move-result-object v12

    .line 175
    :goto_0
    invoke-interface {v12}, Ljava/util/Iterator;->hasNext()Z

    .line 176
    .line 177
    .line 178
    move-result v16

    .line 179
    if-eqz v16, :cond_5

    .line 180
    .line 181
    invoke-interface {v12}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 182
    .line 183
    .line 184
    move-result-object v16

    .line 185
    move-object/from16 v8, v16

    .line 186
    .line 187
    check-cast v8, Ljava/lang/String;

    .line 188
    .line 189
    move-object/from16 v16, v4

    .line 190
    .line 191
    invoke-virtual {v9, v8}, Landroid/util/ArrayMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 192
    .line 193
    .line 194
    move-result-object v4

    .line 195
    invoke-virtual {v7, v8, v4}, Landroid/util/ArrayMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 196
    .line 197
    .line 198
    move-object/from16 v4, v16

    .line 199
    .line 200
    goto :goto_0

    .line 201
    :cond_5
    move-object/from16 v16, v4

    .line 202
    .line 203
    new-instance v4, Lmu2;

    .line 204
    .line 205
    invoke-direct {v4, v7}, Lmu2;-><init>(Landroid/util/ArrayMap;)V

    .line 206
    .line 207
    .line 208
    move-object v7, v5

    .line 209
    move-object v9, v10

    .line 210
    move-object/from16 v5, v18

    .line 211
    .line 212
    const/4 v8, 0x1

    .line 213
    move-object v10, v4

    .line 214
    invoke-direct/range {v5 .. v10}, Lix;-><init>(Ljava/util/ArrayList;Li02;ILjava/util/ArrayList;Lmu2;)V

    .line 215
    .line 216
    .line 217
    const/16 v19, 0x0

    .line 218
    .line 219
    const/16 v20, 0x0

    .line 220
    .line 221
    const/16 v21, 0x0

    .line 222
    .line 223
    const/16 v22, 0x0

    .line 224
    .line 225
    move-object/from16 v17, v11

    .line 226
    .line 227
    invoke-direct/range {v13 .. v22}, Llk2;-><init>(Ljava/util/ArrayList;Ljava/util/ArrayList;Ljava/util/ArrayList;Ljava/util/ArrayList;Lix;Ljk2;Landroid/hardware/camera2/params/InputConfiguration;ILnf;)V

    .line 228
    .line 229
    .line 230
    move-object v4, v13

    .line 231
    :cond_6
    iget-object v4, v4, Llk2;->g:Lix;

    .line 232
    .line 233
    invoke-static {v3}, Lzi3;->f(Ljava/lang/String;)Z

    .line 234
    .line 235
    .line 236
    move-result v5

    .line 237
    if-eqz v5, :cond_7

    .line 238
    .line 239
    const-string v5, "UseCaseCameraRequestControlImpl: SessionConfig built. Updating state..."

    .line 240
    .line 241
    invoke-static {v3, v5}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 242
    .line 243
    .line 244
    :cond_7
    sget-object v5, Le33;->l:Lp30;

    .line 245
    .line 246
    iget-object v5, v1, Le33;->e:Ly33;

    .line 247
    .line 248
    iget-object v5, v5, Ly33;->d:Lx33;

    .line 249
    .line 250
    new-instance v6, Lx23;

    .line 251
    .line 252
    new-instance v7, Lxp;

    .line 253
    .line 254
    const/4 v9, 0x0

    .line 255
    invoke-direct {v7, v9}, Lxp;-><init>(B)V

    .line 256
    .line 257
    .line 258
    invoke-virtual {v4}, Lix;->a()Landroid/util/Range;

    .line 259
    .line 260
    .line 261
    move-result-object v10

    .line 262
    sget-object v11, Lqf;->h:Landroid/util/Range;

    .line 263
    .line 264
    invoke-virtual {v10, v11}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 265
    .line 266
    .line 267
    move-result v10

    .line 268
    if-nez v10, :cond_8

    .line 269
    .line 270
    sget-object v10, Landroid/hardware/camera2/CaptureRequest;->CONTROL_AE_TARGET_FPS_RANGE:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 271
    .line 272
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 273
    .line 274
    .line 275
    invoke-virtual {v4}, Lix;->a()Landroid/util/Range;

    .line 276
    .line 277
    .line 278
    move-result-object v11

    .line 279
    invoke-static {v10}, Llw3;->a(Landroid/hardware/camera2/CaptureRequest$Key;)Lce;

    .line 280
    .line 281
    .line 282
    move-result-object v10

    .line 283
    iget-object v12, v7, Lxp;->X:Lcu1;

    .line 284
    .line 285
    invoke-virtual {v12, v10, v11}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 286
    .line 287
    .line 288
    :cond_8
    iget-object v10, v4, Lix;->b:Li02;

    .line 289
    .line 290
    invoke-virtual {v7, v10}, Lxp;->c(Lb50;)V

    .line 291
    .line 292
    .line 293
    iget-object v10, v4, Lix;->e:Lmu2;

    .line 294
    .line 295
    new-instance v11, Ljava/util/LinkedHashMap;

    .line 296
    .line 297
    invoke-direct {v11}, Ljava/util/LinkedHashMap;-><init>()V

    .line 298
    .line 299
    .line 300
    iget-object v10, v10, Lmu2;->a:Landroid/util/ArrayMap;

    .line 301
    .line 302
    invoke-virtual {v10}, Landroid/util/ArrayMap;->keySet()Ljava/util/Set;

    .line 303
    .line 304
    .line 305
    move-result-object v12

    .line 306
    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 307
    .line 308
    .line 309
    invoke-interface {v12}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 310
    .line 311
    .line 312
    move-result-object v12

    .line 313
    :goto_1
    invoke-interface {v12}, Ljava/util/Iterator;->hasNext()Z

    .line 314
    .line 315
    .line 316
    move-result v13

    .line 317
    if-eqz v13, :cond_9

    .line 318
    .line 319
    invoke-interface {v12}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 320
    .line 321
    .line 322
    move-result-object v13

    .line 323
    check-cast v13, Ljava/lang/String;

    .line 324
    .line 325
    invoke-virtual {v10, v13}, Landroid/util/ArrayMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 326
    .line 327
    .line 328
    move-result-object v14

    .line 329
    invoke-virtual {v14}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 330
    .line 331
    .line 332
    invoke-interface {v11, v13, v14}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 333
    .line 334
    .line 335
    goto :goto_1

    .line 336
    :cond_9
    new-instance v10, Ljava/util/LinkedHashMap;

    .line 337
    .line 338
    invoke-direct {v10, v11}, Ljava/util/LinkedHashMap;-><init>(Ljava/util/Map;)V

    .line 339
    .line 340
    .line 341
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 342
    .line 343
    .line 344
    iget-object v11, v4, Lix;->d:Ljava/util/List;

    .line 345
    .line 346
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 347
    .line 348
    .line 349
    new-instance v12, Lpq;

    .line 350
    .line 351
    invoke-direct {v12}, Lpq;-><init>()V

    .line 352
    .line 353
    .line 354
    invoke-interface {v11}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 355
    .line 356
    .line 357
    move-result-object v11

    .line 358
    :goto_2
    invoke-interface {v11}, Ljava/util/Iterator;->hasNext()Z

    .line 359
    .line 360
    .line 361
    move-result v13

    .line 362
    if-eqz v13, :cond_a

    .line 363
    .line 364
    invoke-interface {v11}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 365
    .line 366
    .line 367
    move-result-object v13

    .line 368
    check-cast v13, Lqq;

    .line 369
    .line 370
    invoke-virtual {v12, v13, v5}, Lpq;->a(Lqq;Ljava/util/concurrent/Executor;)V

    .line 371
    .line 372
    .line 373
    goto :goto_2

    .line 374
    :cond_a
    const/4 v5, 0x1

    .line 375
    new-array v11, v5, [Lfd2;

    .line 376
    .line 377
    aput-object v12, v11, v9

    .line 378
    .line 379
    new-instance v12, Ljava/util/LinkedHashSet;

    .line 380
    .line 381
    invoke-static {v5}, Lfp1;->d(I)I

    .line 382
    .line 383
    .line 384
    move-result v5

    .line 385
    invoke-direct {v12, v5}, Ljava/util/LinkedHashSet;-><init>(I)V

    .line 386
    .line 387
    .line 388
    aget-object v5, v11, v9

    .line 389
    .line 390
    invoke-interface {v12, v5}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 391
    .line 392
    .line 393
    iget v5, v4, Lix;->c:I

    .line 394
    .line 395
    new-instance v9, Lwd2;

    .line 396
    .line 397
    invoke-direct {v9, v5}, Lwd2;-><init>(I)V

    .line 398
    .line 399
    .line 400
    invoke-direct {v6, v7, v10, v12, v9}, Lx23;-><init>(Lxp;Ljava/util/Map;Ljava/util/Set;Lwd2;)V

    .line 401
    .line 402
    .line 403
    sget-object v5, Lu23;->W:Lu23;

    .line 404
    .line 405
    invoke-interface {v2, v5, v6}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 406
    .line 407
    .line 408
    iget-object v5, v1, Le33;->c:Lo23;

    .line 409
    .line 410
    iget-object v4, v4, Lix;->a:Ljava/util/ArrayList;

    .line 411
    .line 412
    invoke-static {v4}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    .line 413
    .line 414
    .line 415
    move-result-object v4

    .line 416
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 417
    .line 418
    .line 419
    invoke-virtual {v5, v4}, Lo23;->b(Ljava/util/List;)Ljava/util/LinkedHashSet;

    .line 420
    .line 421
    .line 422
    move-result-object v4

    .line 423
    invoke-static {v3}, Lzi3;->f(Ljava/lang/String;)Z

    .line 424
    .line 425
    .line 426
    move-result v5

    .line 427
    if-eqz v5, :cond_b

    .line 428
    .line 429
    const-string v5, "UseCaseCameraRequestControlImpl: State update processing."

    .line 430
    .line 431
    invoke-static {v3, v5}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 432
    .line 433
    .line 434
    :cond_b
    invoke-static {v2}, Le33;->n(Ljava/util/LinkedHashMap;)Lx23;

    .line 435
    .line 436
    .line 437
    move-result-object v2

    .line 438
    iput-boolean v8, v0, Ld33;->W:Z

    .line 439
    .line 440
    invoke-virtual {v1, v2, v4, v0}, Le33;->q(Lx23;Ljava/util/LinkedHashSet;Ls60;)Ljava/lang/Object;

    .line 441
    .line 442
    .line 443
    move-result-object v0

    .line 444
    sget-object v1, Lq70;->W:Lq70;

    .line 445
    .line 446
    if-ne v0, v1, :cond_c

    .line 447
    .line 448
    return-object v1

    .line 449
    :cond_c
    return-object v0
.end method
