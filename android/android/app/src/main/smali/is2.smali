.class public final Lis2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final A:Lfw1;

.field public final B:Lw5;

.field public final C:Lp31;

.field public final D:Ljava/util/List;

.field public final a:Lot;

.field public final b:Ldm0;

.field public final c:Ltq0;

.field public final d:Ljava/lang/String;

.field public final e:I

.field public final f:Ljava/util/ArrayList;

.field public final g:Ljava/util/ArrayList;

.field public final h:Ljava/util/ArrayList;

.field public final i:Ljava/util/ArrayList;

.field public final j:Ljava/util/ArrayList;

.field public final k:Ljava/util/ArrayList;

.field public final l:Ljava/util/LinkedHashMap;

.field public final m:Ljava/util/ArrayList;

.field public final n:Ljava/util/ArrayList;

.field public final o:Z

.field public final p:Z

.field public final q:Z

.field public final r:Z

.field public final s:Z

.field public final t:Z

.field public final u:Z

.field public v:Lwf;

.field public final w:Ljava/util/ArrayList;

.field public final x:Lup2;

.field public final y:Lkg0;

.field public final z:Lcg2;


# direct methods
.method public constructor <init>(Landroid/content/Context;Lot;Ldm0;Ltq0;Lcq0;)V
    .locals 30

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p2

    .line 4
    .line 5
    move-object/from16 v2, p5

    .line 6
    .line 7
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 17
    .line 18
    .line 19
    iput-object v1, v0, Lis2;->a:Lot;

    .line 20
    .line 21
    move-object/from16 v3, p3

    .line 22
    .line 23
    iput-object v3, v0, Lis2;->b:Ldm0;

    .line 24
    .line 25
    move-object/from16 v3, p4

    .line 26
    .line 27
    iput-object v3, v0, Lis2;->c:Ltq0;

    .line 28
    .line 29
    move-object v3, v1

    .line 30
    check-cast v3, Lio;

    .line 31
    .line 32
    iget-object v4, v3, Lio;->W:Ljava/lang/String;

    .line 33
    .line 34
    iput-object v4, v0, Lis2;->d:Ljava/lang/String;

    .line 35
    .line 36
    sget-object v5, Landroid/hardware/camera2/CameraCharacteristics;->INFO_SUPPORTED_HARDWARE_LEVEL:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 37
    .line 38
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 39
    .line 40
    .line 41
    invoke-virtual {v3, v5}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 42
    .line 43
    .line 44
    move-result-object v5

    .line 45
    check-cast v5, Ljava/lang/Integer;

    .line 46
    .line 47
    if-eqz v5, :cond_0

    .line 48
    .line 49
    invoke-virtual {v5}, Ljava/lang/Integer;->intValue()I

    .line 50
    .line 51
    .line 52
    move-result v5

    .line 53
    goto :goto_0

    .line 54
    :cond_0
    const/4 v5, 0x2

    .line 55
    :goto_0
    iput v5, v0, Lis2;->e:I

    .line 56
    .line 57
    new-instance v6, Ljava/util/ArrayList;

    .line 58
    .line 59
    invoke-direct {v6}, Ljava/util/ArrayList;-><init>()V

    .line 60
    .line 61
    .line 62
    iput-object v6, v0, Lis2;->f:Ljava/util/ArrayList;

    .line 63
    .line 64
    new-instance v6, Ljava/util/ArrayList;

    .line 65
    .line 66
    invoke-direct {v6}, Ljava/util/ArrayList;-><init>()V

    .line 67
    .line 68
    .line 69
    iput-object v6, v0, Lis2;->g:Ljava/util/ArrayList;

    .line 70
    .line 71
    new-instance v7, Ljava/util/ArrayList;

    .line 72
    .line 73
    invoke-direct {v7}, Ljava/util/ArrayList;-><init>()V

    .line 74
    .line 75
    .line 76
    iput-object v7, v0, Lis2;->h:Ljava/util/ArrayList;

    .line 77
    .line 78
    new-instance v7, Ljava/util/ArrayList;

    .line 79
    .line 80
    invoke-direct {v7}, Ljava/util/ArrayList;-><init>()V

    .line 81
    .line 82
    .line 83
    iput-object v7, v0, Lis2;->i:Ljava/util/ArrayList;

    .line 84
    .line 85
    new-instance v7, Ljava/util/ArrayList;

    .line 86
    .line 87
    invoke-direct {v7}, Ljava/util/ArrayList;-><init>()V

    .line 88
    .line 89
    .line 90
    iput-object v7, v0, Lis2;->j:Ljava/util/ArrayList;

    .line 91
    .line 92
    new-instance v7, Ljava/util/ArrayList;

    .line 93
    .line 94
    invoke-direct {v7}, Ljava/util/ArrayList;-><init>()V

    .line 95
    .line 96
    .line 97
    iput-object v7, v0, Lis2;->k:Ljava/util/ArrayList;

    .line 98
    .line 99
    new-instance v7, Ljava/util/LinkedHashMap;

    .line 100
    .line 101
    invoke-direct {v7}, Ljava/util/LinkedHashMap;-><init>()V

    .line 102
    .line 103
    .line 104
    iput-object v7, v0, Lis2;->l:Ljava/util/LinkedHashMap;

    .line 105
    .line 106
    new-instance v7, Ljava/util/ArrayList;

    .line 107
    .line 108
    invoke-direct {v7}, Ljava/util/ArrayList;-><init>()V

    .line 109
    .line 110
    .line 111
    iput-object v7, v0, Lis2;->m:Ljava/util/ArrayList;

    .line 112
    .line 113
    new-instance v7, Ljava/util/ArrayList;

    .line 114
    .line 115
    invoke-direct {v7}, Ljava/util/ArrayList;-><init>()V

    .line 116
    .line 117
    .line 118
    iput-object v7, v0, Lis2;->n:Ljava/util/ArrayList;

    .line 119
    .line 120
    sget-object v7, Lot;->i:Lnt;

    .line 121
    .line 122
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 123
    .line 124
    .line 125
    invoke-static {v1}, Lnt;->e(Lot;)Z

    .line 126
    .line 127
    .line 128
    move-result v7

    .line 129
    iput-boolean v7, v0, Lis2;->t:Z

    .line 130
    .line 131
    new-instance v7, Ljava/util/ArrayList;

    .line 132
    .line 133
    invoke-direct {v7}, Ljava/util/ArrayList;-><init>()V

    .line 134
    .line 135
    .line 136
    iput-object v7, v0, Lis2;->w:Ljava/util/ArrayList;

    .line 137
    .line 138
    invoke-virtual {v0}, Lis2;->j()Lup2;

    .line 139
    .line 140
    .line 141
    move-result-object v7

    .line 142
    iput-object v7, v0, Lis2;->x:Lup2;

    .line 143
    .line 144
    sget-object v7, Lkg0;->h:Lhw1;

    .line 145
    .line 146
    move-object/from16 v8, p1

    .line 147
    .line 148
    invoke-virtual {v7, v8}, Lhw1;->e(Landroid/content/Context;)Lkg0;

    .line 149
    .line 150
    .line 151
    move-result-object v7

    .line 152
    iput-object v7, v0, Lis2;->y:Lkg0;

    .line 153
    .line 154
    new-instance v7, Lcg2;

    .line 155
    .line 156
    const/16 v9, 0x19

    .line 157
    .line 158
    invoke-direct {v7, v9}, Lcg2;-><init>(B)V

    .line 159
    .line 160
    .line 161
    iput-object v7, v0, Lis2;->z:Lcg2;

    .line 162
    .line 163
    new-instance v7, Lfw1;

    .line 164
    .line 165
    invoke-direct {v7}, Ljava/lang/Object;-><init>()V

    .line 166
    .line 167
    .line 168
    iput-object v7, v0, Lis2;->A:Lfw1;

    .line 169
    .line 170
    new-instance v7, Lw5;

    .line 171
    .line 172
    invoke-direct {v7, v1}, Lw5;-><init>(Lot;)V

    .line 173
    .line 174
    .line 175
    iput-object v7, v0, Lis2;->B:Lw5;

    .line 176
    .line 177
    new-instance v7, Lp31;

    .line 178
    .line 179
    invoke-direct {v7, v1}, Lp31;-><init>(Lot;)V

    .line 180
    .line 181
    .line 182
    iput-object v7, v0, Lis2;->C:Lp31;

    .line 183
    .line 184
    invoke-static {v1}, Lej3;->a(Lot;)Ljava/util/List;

    .line 185
    .line 186
    .line 187
    move-result-object v1

    .line 188
    iput-object v1, v0, Lis2;->D:Ljava/util/List;

    .line 189
    .line 190
    sget-object v1, Landroid/hardware/camera2/CameraCharacteristics;->REQUEST_AVAILABLE_CAPABILITIES:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 191
    .line 192
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 193
    .line 194
    .line 195
    invoke-virtual {v3, v1}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 196
    .line 197
    .line 198
    move-result-object v1

    .line 199
    check-cast v1, [I

    .line 200
    .line 201
    const/4 v3, 0x3

    .line 202
    const/4 v7, 0x1

    .line 203
    if-eqz v1, :cond_1

    .line 204
    .line 205
    invoke-static {v1, v3}, Lbb;->e([II)Z

    .line 206
    .line 207
    .line 208
    move-result v9

    .line 209
    iput-boolean v9, v0, Lis2;->o:Z

    .line 210
    .line 211
    const/4 v9, 0x6

    .line 212
    invoke-static {v1, v9}, Lbb;->e([II)Z

    .line 213
    .line 214
    .line 215
    move-result v9

    .line 216
    iput-boolean v9, v0, Lis2;->p:Z

    .line 217
    .line 218
    const/16 v9, 0x10

    .line 219
    .line 220
    invoke-static {v1, v9}, Lbb;->e([II)Z

    .line 221
    .line 222
    .line 223
    move-result v9

    .line 224
    iput-boolean v9, v0, Lis2;->s:Z

    .line 225
    .line 226
    invoke-static {v1, v7}, Lbb;->e([II)Z

    .line 227
    .line 228
    .line 229
    move-result v1

    .line 230
    iput-boolean v1, v0, Lis2;->u:Z

    .line 231
    .line 232
    :cond_1
    iget-boolean v1, v0, Lis2;->o:Z

    .line 233
    .line 234
    iget-boolean v9, v0, Lis2;->p:Z

    .line 235
    .line 236
    sget-object v10, Lr21;->a:Lxt2;

    .line 237
    .line 238
    new-instance v10, Ljava/util/ArrayList;

    .line 239
    .line 240
    invoke-direct {v10}, Ljava/util/ArrayList;-><init>()V

    .line 241
    .line 242
    .line 243
    new-instance v11, Ljava/util/ArrayList;

    .line 244
    .line 245
    invoke-direct {v11}, Ljava/util/ArrayList;-><init>()V

    .line 246
    .line 247
    .line 248
    new-instance v12, Ljs2;

    .line 249
    .line 250
    invoke-direct {v12}, Ljs2;-><init>()V

    .line 251
    .line 252
    .line 253
    sget-object v13, Lns2;->e:Ljq2;

    .line 254
    .line 255
    sget-object v13, Lks2;->i0:Lks2;

    .line 256
    .line 257
    sget-object v14, Lns2;->e:Ljq2;

    .line 258
    .line 259
    sget-object v15, Lms2;->W:Lms2;

    .line 260
    .line 261
    invoke-static {v15, v13, v14}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 262
    .line 263
    .line 264
    move-result-object v3

    .line 265
    invoke-virtual {v12, v3}, Ljs2;->a(Lns2;)V

    .line 266
    .line 267
    .line 268
    invoke-virtual {v11, v12}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 269
    .line 270
    .line 271
    new-instance v3, Ljs2;

    .line 272
    .line 273
    invoke-direct {v3}, Ljs2;-><init>()V

    .line 274
    .line 275
    .line 276
    sget-object v12, Lms2;->Y:Lms2;

    .line 277
    .line 278
    invoke-static {v12, v13, v14}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 279
    .line 280
    .line 281
    move-result-object v7

    .line 282
    invoke-virtual {v3, v7}, Ljs2;->a(Lns2;)V

    .line 283
    .line 284
    .line 285
    invoke-virtual {v11, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 286
    .line 287
    .line 288
    new-instance v3, Ljs2;

    .line 289
    .line 290
    invoke-direct {v3}, Ljs2;-><init>()V

    .line 291
    .line 292
    .line 293
    sget-object v7, Lms2;->X:Lms2;

    .line 294
    .line 295
    move/from16 p4, v1

    .line 296
    .line 297
    invoke-static {v7, v13, v14}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 298
    .line 299
    .line 300
    move-result-object v1

    .line 301
    invoke-virtual {v3, v1}, Ljs2;->a(Lns2;)V

    .line 302
    .line 303
    .line 304
    invoke-virtual {v11, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 305
    .line 306
    .line 307
    new-instance v1, Ljs2;

    .line 308
    .line 309
    invoke-direct {v1}, Ljs2;-><init>()V

    .line 310
    .line 311
    .line 312
    sget-object v3, Lks2;->b0:Lks2;

    .line 313
    .line 314
    invoke-static {v15, v3, v14}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 315
    .line 316
    .line 317
    move-result-object v8

    .line 318
    invoke-virtual {v1, v8}, Ljs2;->a(Lns2;)V

    .line 319
    .line 320
    .line 321
    invoke-static {v12, v13, v14}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 322
    .line 323
    .line 324
    move-result-object v8

    .line 325
    invoke-virtual {v1, v8}, Ljs2;->a(Lns2;)V

    .line 326
    .line 327
    .line 328
    invoke-static {v11, v1}, Lo50;->j(Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 329
    .line 330
    .line 331
    move-result-object v1

    .line 332
    invoke-static {v7, v3, v14}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 333
    .line 334
    .line 335
    move-result-object v8

    .line 336
    invoke-virtual {v1, v8}, Ljs2;->a(Lns2;)V

    .line 337
    .line 338
    .line 339
    invoke-static {v12, v13, v14}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 340
    .line 341
    .line 342
    move-result-object v8

    .line 343
    invoke-virtual {v1, v8}, Ljs2;->a(Lns2;)V

    .line 344
    .line 345
    .line 346
    invoke-static {v11, v1}, Lo50;->j(Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 347
    .line 348
    .line 349
    move-result-object v1

    .line 350
    invoke-static {v15, v3, v14}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 351
    .line 352
    .line 353
    move-result-object v8

    .line 354
    invoke-virtual {v1, v8}, Ljs2;->a(Lns2;)V

    .line 355
    .line 356
    .line 357
    invoke-static {v15, v3, v14}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 358
    .line 359
    .line 360
    move-result-object v8

    .line 361
    invoke-virtual {v1, v8}, Ljs2;->a(Lns2;)V

    .line 362
    .line 363
    .line 364
    invoke-static {v11, v1}, Lo50;->j(Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 365
    .line 366
    .line 367
    move-result-object v1

    .line 368
    invoke-static {v15, v3, v14}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 369
    .line 370
    .line 371
    move-result-object v8

    .line 372
    invoke-virtual {v1, v8}, Ljs2;->a(Lns2;)V

    .line 373
    .line 374
    .line 375
    invoke-static {v7, v3, v14}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 376
    .line 377
    .line 378
    move-result-object v8

    .line 379
    invoke-virtual {v1, v8}, Ljs2;->a(Lns2;)V

    .line 380
    .line 381
    .line 382
    invoke-static {v11, v1}, Lo50;->j(Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 383
    .line 384
    .line 385
    move-result-object v1

    .line 386
    invoke-static {v15, v3, v14}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 387
    .line 388
    .line 389
    move-result-object v8

    .line 390
    invoke-virtual {v1, v8}, Ljs2;->a(Lns2;)V

    .line 391
    .line 392
    .line 393
    invoke-static {v7, v3, v14}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 394
    .line 395
    .line 396
    move-result-object v8

    .line 397
    invoke-virtual {v1, v8}, Ljs2;->a(Lns2;)V

    .line 398
    .line 399
    .line 400
    invoke-static {v12, v13, v14}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 401
    .line 402
    .line 403
    move-result-object v8

    .line 404
    invoke-virtual {v1, v8}, Ljs2;->a(Lns2;)V

    .line 405
    .line 406
    .line 407
    invoke-virtual {v11, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 408
    .line 409
    .line 410
    invoke-virtual {v10, v11}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 411
    .line 412
    .line 413
    if-eqz v5, :cond_2

    .line 414
    .line 415
    const/4 v1, 0x1

    .line 416
    if-eq v5, v1, :cond_2

    .line 417
    .line 418
    const/4 v1, 0x3

    .line 419
    if-eq v5, v1, :cond_2

    .line 420
    .line 421
    const/4 v1, 0x4

    .line 422
    if-eq v5, v1, :cond_2

    .line 423
    .line 424
    move/from16 v16, v9

    .line 425
    .line 426
    :goto_1
    const/4 v1, 0x1

    .line 427
    goto :goto_2

    .line 428
    :cond_2
    new-instance v1, Ljava/util/ArrayList;

    .line 429
    .line 430
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 431
    .line 432
    .line 433
    new-instance v8, Ljs2;

    .line 434
    .line 435
    invoke-direct {v8}, Ljs2;-><init>()V

    .line 436
    .line 437
    .line 438
    invoke-static {v15, v3, v14}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 439
    .line 440
    .line 441
    move-result-object v11

    .line 442
    invoke-virtual {v8, v11}, Ljs2;->a(Lns2;)V

    .line 443
    .line 444
    .line 445
    sget-object v11, Lks2;->h0:Lks2;

    .line 446
    .line 447
    move/from16 v16, v9

    .line 448
    .line 449
    invoke-static {v15, v11, v14}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 450
    .line 451
    .line 452
    move-result-object v9

    .line 453
    invoke-virtual {v8, v9}, Ljs2;->a(Lns2;)V

    .line 454
    .line 455
    .line 456
    invoke-virtual {v1, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 457
    .line 458
    .line 459
    new-instance v8, Ljs2;

    .line 460
    .line 461
    invoke-direct {v8}, Ljs2;-><init>()V

    .line 462
    .line 463
    .line 464
    invoke-static {v15, v3, v14}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 465
    .line 466
    .line 467
    move-result-object v9

    .line 468
    invoke-virtual {v8, v9}, Ljs2;->a(Lns2;)V

    .line 469
    .line 470
    .line 471
    invoke-static {v7, v11, v14}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 472
    .line 473
    .line 474
    move-result-object v9

    .line 475
    invoke-virtual {v8, v9}, Ljs2;->a(Lns2;)V

    .line 476
    .line 477
    .line 478
    invoke-static {v1, v8}, Lo50;->j(Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 479
    .line 480
    .line 481
    move-result-object v8

    .line 482
    invoke-static {v7, v3, v14}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 483
    .line 484
    .line 485
    move-result-object v9

    .line 486
    invoke-virtual {v8, v9}, Ljs2;->a(Lns2;)V

    .line 487
    .line 488
    .line 489
    invoke-static {v7, v11}, La24;->g(Lms2;Lks2;)Lns2;

    .line 490
    .line 491
    .line 492
    move-result-object v9

    .line 493
    invoke-virtual {v8, v9}, Ljs2;->a(Lns2;)V

    .line 494
    .line 495
    .line 496
    invoke-static {v1, v8}, Lo50;->j(Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 497
    .line 498
    .line 499
    move-result-object v8

    .line 500
    invoke-static {v15, v3, v8, v15, v11}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 501
    .line 502
    .line 503
    invoke-static {v12, v11, v8, v1, v8}, Lo50;->i(Lms2;Lks2;Ljs2;Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 504
    .line 505
    .line 506
    move-result-object v8

    .line 507
    invoke-static {v15, v3, v8, v7, v11}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 508
    .line 509
    .line 510
    invoke-static {v12, v11, v8, v1, v8}, Lo50;->i(Lms2;Lks2;Ljs2;Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 511
    .line 512
    .line 513
    move-result-object v8

    .line 514
    invoke-static {v7, v3, v8, v7, v3}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 515
    .line 516
    .line 517
    invoke-static {v12, v13}, La24;->g(Lms2;Lks2;)Lns2;

    .line 518
    .line 519
    .line 520
    move-result-object v9

    .line 521
    invoke-virtual {v8, v9}, Ljs2;->a(Lns2;)V

    .line 522
    .line 523
    .line 524
    invoke-virtual {v1, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 525
    .line 526
    .line 527
    invoke-virtual {v10, v1}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 528
    .line 529
    .line 530
    goto :goto_1

    .line 531
    :goto_2
    if-eq v5, v1, :cond_3

    .line 532
    .line 533
    const/4 v8, 0x3

    .line 534
    if-ne v5, v8, :cond_4

    .line 535
    .line 536
    :cond_3
    new-instance v8, Ljava/util/ArrayList;

    .line 537
    .line 538
    invoke-direct {v8}, Ljava/util/ArrayList;-><init>()V

    .line 539
    .line 540
    .line 541
    new-instance v9, Ljs2;

    .line 542
    .line 543
    invoke-direct {v9}, Ljs2;-><init>()V

    .line 544
    .line 545
    .line 546
    invoke-static {v15, v3, v9, v15, v13}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 547
    .line 548
    .line 549
    invoke-static {v8, v9}, Lo50;->j(Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 550
    .line 551
    .line 552
    move-result-object v9

    .line 553
    invoke-static {v15, v3, v9, v7, v13}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 554
    .line 555
    .line 556
    invoke-static {v8, v9}, Lo50;->j(Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 557
    .line 558
    .line 559
    move-result-object v9

    .line 560
    invoke-static {v7, v3, v9, v7, v13}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 561
    .line 562
    .line 563
    invoke-static {v8, v9}, Lo50;->j(Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 564
    .line 565
    .line 566
    move-result-object v9

    .line 567
    invoke-static {v15, v3, v9, v15, v3}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 568
    .line 569
    .line 570
    invoke-static {v12, v13, v9, v8, v9}, Lo50;->i(Lms2;Lks2;Ljs2;Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 571
    .line 572
    .line 573
    move-result-object v9

    .line 574
    sget-object v11, Lks2;->Y:Lks2;

    .line 575
    .line 576
    invoke-static {v7, v11, v9, v15, v3}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 577
    .line 578
    .line 579
    invoke-static {v7, v13, v9, v8, v9}, Lo50;->i(Lms2;Lks2;Ljs2;Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 580
    .line 581
    .line 582
    move-result-object v9

    .line 583
    invoke-static {v7, v11, v9, v7, v3}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 584
    .line 585
    .line 586
    invoke-static {v7, v13}, La24;->g(Lms2;Lks2;)Lns2;

    .line 587
    .line 588
    .line 589
    move-result-object v11

    .line 590
    invoke-virtual {v9, v11}, Ljs2;->a(Lns2;)V

    .line 591
    .line 592
    .line 593
    invoke-virtual {v8, v9}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 594
    .line 595
    .line 596
    invoke-virtual {v10, v8}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 597
    .line 598
    .line 599
    :cond_4
    sget-object v8, Lms2;->a0:Lms2;

    .line 600
    .line 601
    if-eqz p4, :cond_5

    .line 602
    .line 603
    new-instance v9, Ljava/util/ArrayList;

    .line 604
    .line 605
    invoke-direct {v9}, Ljava/util/ArrayList;-><init>()V

    .line 606
    .line 607
    .line 608
    new-instance v11, Ljs2;

    .line 609
    .line 610
    invoke-direct {v11}, Ljs2;-><init>()V

    .line 611
    .line 612
    .line 613
    invoke-static {v8, v13, v11, v9, v11}, Lo50;->i(Lms2;Lks2;Ljs2;Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 614
    .line 615
    .line 616
    move-result-object v11

    .line 617
    invoke-static {v15, v3, v11, v8, v13}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 618
    .line 619
    .line 620
    invoke-static {v9, v11}, Lo50;->j(Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 621
    .line 622
    .line 623
    move-result-object v11

    .line 624
    invoke-static {v7, v3, v11, v8, v13}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 625
    .line 626
    .line 627
    invoke-static {v9, v11}, Lo50;->j(Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 628
    .line 629
    .line 630
    move-result-object v11

    .line 631
    invoke-static {v15, v3, v11, v15, v3}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 632
    .line 633
    .line 634
    invoke-static {v8, v13, v11, v9, v11}, Lo50;->i(Lms2;Lks2;Ljs2;Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 635
    .line 636
    .line 637
    move-result-object v11

    .line 638
    invoke-static {v15, v3, v11, v7, v3}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 639
    .line 640
    .line 641
    invoke-static {v8, v13, v11, v9, v11}, Lo50;->i(Lms2;Lks2;Ljs2;Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 642
    .line 643
    .line 644
    move-result-object v11

    .line 645
    invoke-static {v7, v3, v11, v7, v3}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 646
    .line 647
    .line 648
    invoke-static {v8, v13, v11, v9, v11}, Lo50;->i(Lms2;Lks2;Ljs2;Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 649
    .line 650
    .line 651
    move-result-object v11

    .line 652
    invoke-static {v15, v3, v11, v12, v13}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 653
    .line 654
    .line 655
    invoke-static {v8, v13, v11, v9, v11}, Lo50;->i(Lms2;Lks2;Ljs2;Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 656
    .line 657
    .line 658
    move-result-object v11

    .line 659
    invoke-static {v7, v3, v11, v12, v13}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 660
    .line 661
    .line 662
    invoke-static {v8, v13}, La24;->g(Lms2;Lks2;)Lns2;

    .line 663
    .line 664
    .line 665
    move-result-object v14

    .line 666
    invoke-virtual {v11, v14}, Ljs2;->a(Lns2;)V

    .line 667
    .line 668
    .line 669
    invoke-virtual {v9, v11}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 670
    .line 671
    .line 672
    invoke-virtual {v10, v9}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 673
    .line 674
    .line 675
    :cond_5
    if-eqz v16, :cond_6

    .line 676
    .line 677
    if-nez v5, :cond_6

    .line 678
    .line 679
    new-instance v9, Ljava/util/ArrayList;

    .line 680
    .line 681
    invoke-direct {v9}, Ljava/util/ArrayList;-><init>()V

    .line 682
    .line 683
    .line 684
    new-instance v11, Ljs2;

    .line 685
    .line 686
    invoke-direct {v11}, Ljs2;-><init>()V

    .line 687
    .line 688
    .line 689
    invoke-static {v15, v3, v11, v15, v13}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 690
    .line 691
    .line 692
    invoke-static {v9, v11}, Lo50;->j(Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 693
    .line 694
    .line 695
    move-result-object v11

    .line 696
    invoke-static {v15, v3, v11, v7, v13}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 697
    .line 698
    .line 699
    invoke-static {v9, v11}, Lo50;->j(Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 700
    .line 701
    .line 702
    move-result-object v11

    .line 703
    invoke-static {v7, v3, v11, v7, v13}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 704
    .line 705
    .line 706
    invoke-virtual {v9, v11}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 707
    .line 708
    .line 709
    invoke-virtual {v10, v9}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 710
    .line 711
    .line 712
    :cond_6
    const/4 v9, 0x3

    .line 713
    if-ne v5, v9, :cond_7

    .line 714
    .line 715
    new-instance v5, Ljava/util/ArrayList;

    .line 716
    .line 717
    invoke-direct {v5}, Ljava/util/ArrayList;-><init>()V

    .line 718
    .line 719
    .line 720
    new-instance v9, Ljs2;

    .line 721
    .line 722
    invoke-direct {v9}, Ljs2;-><init>()V

    .line 723
    .line 724
    .line 725
    invoke-static {v15, v3}, La24;->g(Lms2;Lks2;)Lns2;

    .line 726
    .line 727
    .line 728
    move-result-object v11

    .line 729
    invoke-virtual {v9, v11}, Ljs2;->a(Lns2;)V

    .line 730
    .line 731
    .line 732
    sget-object v11, Lks2;->Y:Lks2;

    .line 733
    .line 734
    invoke-static {v15, v11, v9, v7, v13}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 735
    .line 736
    .line 737
    invoke-static {v8, v13, v9, v5, v9}, Lo50;->i(Lms2;Lks2;Ljs2;Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 738
    .line 739
    .line 740
    move-result-object v9

    .line 741
    invoke-static {v15, v3, v9, v15, v11}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 742
    .line 743
    .line 744
    invoke-static {v12, v13, v9, v8, v13}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 745
    .line 746
    .line 747
    invoke-virtual {v5, v9}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 748
    .line 749
    .line 750
    invoke-virtual {v10, v5}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 751
    .line 752
    .line 753
    :cond_7
    invoke-virtual {v6, v10}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 754
    .line 755
    .line 756
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 757
    .line 758
    .line 759
    new-instance v3, Ljava/util/ArrayList;

    .line 760
    .line 761
    invoke-direct {v3}, Ljava/util/ArrayList;-><init>()V

    .line 762
    .line 763
    .line 764
    iget-object v5, v2, Lcq0;->a:Landroidx/camera/camera2/compat/quirk/ExtraSupportedSurfaceCombinationsQuirk;

    .line 765
    .line 766
    if-eqz v5, :cond_b

    .line 767
    .line 768
    sget-object v5, Landroidx/camera/camera2/compat/quirk/ExtraSupportedSurfaceCombinationsQuirk;->a:Ljs2;

    .line 769
    .line 770
    sget-object v5, Landroid/os/Build;->DEVICE:Ljava/lang/String;

    .line 771
    .line 772
    const-string v9, "heroqltevzw"

    .line 773
    .line 774
    invoke-virtual {v9, v5}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 775
    .line 776
    .line 777
    move-result v9

    .line 778
    if-nez v9, :cond_9

    .line 779
    .line 780
    const-string v9, "heroqltetmo"

    .line 781
    .line 782
    invoke-virtual {v9, v5}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 783
    .line 784
    .line 785
    move-result v5

    .line 786
    if-nez v5, :cond_9

    .line 787
    .line 788
    invoke-static {}, Lo04;->a()Z

    .line 789
    .line 790
    .line 791
    move-result v5

    .line 792
    if-nez v5, :cond_8

    .line 793
    .line 794
    invoke-static {}, Lo04;->b()Z

    .line 795
    .line 796
    .line 797
    move-result v5

    .line 798
    if-nez v5, :cond_8

    .line 799
    .line 800
    sget-object v5, Lvk0;->W:Lvk0;

    .line 801
    .line 802
    goto :goto_3

    .line 803
    :cond_8
    sget-object v5, Landroidx/camera/camera2/compat/quirk/ExtraSupportedSurfaceCombinationsQuirk;->b:Ljs2;

    .line 804
    .line 805
    invoke-static {v5}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 806
    .line 807
    .line 808
    move-result-object v5

    .line 809
    goto :goto_3

    .line 810
    :cond_9
    new-instance v5, Ljava/util/ArrayList;

    .line 811
    .line 812
    invoke-direct {v5}, Ljava/util/ArrayList;-><init>()V

    .line 813
    .line 814
    .line 815
    const-string v9, "1"

    .line 816
    .line 817
    invoke-static {v4, v9}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 818
    .line 819
    .line 820
    move-result v9

    .line 821
    if-eqz v9, :cond_a

    .line 822
    .line 823
    sget-object v9, Landroidx/camera/camera2/compat/quirk/ExtraSupportedSurfaceCombinationsQuirk;->a:Ljs2;

    .line 824
    .line 825
    invoke-virtual {v5, v9}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 826
    .line 827
    .line 828
    :cond_a
    :goto_3
    invoke-virtual {v3, v5}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 829
    .line 830
    .line 831
    :cond_b
    iget-object v2, v2, Lcq0;->b:Ljava/util/List;

    .line 832
    .line 833
    new-instance v5, Ljava/util/ArrayList;

    .line 834
    .line 835
    invoke-direct {v5}, Ljava/util/ArrayList;-><init>()V

    .line 836
    .line 837
    .line 838
    invoke-interface {v2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 839
    .line 840
    .line 841
    move-result-object v2

    .line 842
    :cond_c
    :goto_4
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 843
    .line 844
    .line 845
    move-result v9

    .line 846
    if-eqz v9, :cond_e

    .line 847
    .line 848
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 849
    .line 850
    .line 851
    move-result-object v9

    .line 852
    move-object v10, v9

    .line 853
    check-cast v10, Lbq0;

    .line 854
    .line 855
    iget-object v10, v10, Lbq0;->a:Ljava/lang/String;

    .line 856
    .line 857
    if-eqz v10, :cond_d

    .line 858
    .line 859
    invoke-static {v10, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 860
    .line 861
    .line 862
    move-result v10

    .line 863
    if-eqz v10, :cond_c

    .line 864
    .line 865
    :cond_d
    invoke-virtual {v5, v9}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 866
    .line 867
    .line 868
    goto :goto_4

    .line 869
    :cond_e
    invoke-virtual {v5}, Ljava/util/ArrayList;->size()I

    .line 870
    .line 871
    .line 872
    move-result v2

    .line 873
    const/4 v9, 0x0

    .line 874
    move v10, v9

    .line 875
    :cond_f
    :goto_5
    if-ge v10, v2, :cond_10

    .line 876
    .line 877
    invoke-virtual {v5, v10}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 878
    .line 879
    .line 880
    move-result-object v11

    .line 881
    add-int/lit8 v10, v10, 0x1

    .line 882
    .line 883
    check-cast v11, Lbq0;

    .line 884
    .line 885
    iget-object v13, v11, Lbq0;->b:Ljs2;

    .line 886
    .line 887
    invoke-virtual {v3, v13}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 888
    .line 889
    .line 890
    const-string v13, "CXCP"

    .line 891
    .line 892
    invoke-static {v13}, Lzi3;->f(Ljava/lang/String;)Z

    .line 893
    .line 894
    .line 895
    move-result v14

    .line 896
    if-eqz v14, :cond_f

    .line 897
    .line 898
    iget-object v11, v11, Lbq0;->b:Ljs2;

    .line 899
    .line 900
    new-instance v14, Ljava/lang/StringBuilder;

    .line 901
    .line 902
    const-string v1, "Added extra surface combination for camera "

    .line 903
    .line 904
    invoke-direct {v14, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 905
    .line 906
    .line 907
    invoke-virtual {v14, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 908
    .line 909
    .line 910
    const-string v1, ": "

    .line 911
    .line 912
    invoke-virtual {v14, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 913
    .line 914
    .line 915
    invoke-virtual {v14, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 916
    .line 917
    .line 918
    invoke-virtual {v14}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 919
    .line 920
    .line 921
    move-result-object v1

    .line 922
    invoke-static {v13, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 923
    .line 924
    .line 925
    goto :goto_5

    .line 926
    :cond_10
    invoke-virtual {v6, v3}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 927
    .line 928
    .line 929
    iget-boolean v1, v0, Lis2;->s:Z

    .line 930
    .line 931
    if-eqz v1, :cond_11

    .line 932
    .line 933
    iget-object v1, v0, Lis2;->i:Ljava/util/ArrayList;

    .line 934
    .line 935
    sget-object v2, Lr21;->a:Lxt2;

    .line 936
    .line 937
    new-instance v2, Ljava/util/ArrayList;

    .line 938
    .line 939
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 940
    .line 941
    .line 942
    new-instance v3, Ljs2;

    .line 943
    .line 944
    invoke-direct {v3}, Ljs2;-><init>()V

    .line 945
    .line 946
    .line 947
    sget-object v4, Lns2;->e:Ljq2;

    .line 948
    .line 949
    sget-object v4, Lks2;->l0:Lks2;

    .line 950
    .line 951
    invoke-static {v7, v4}, La24;->g(Lms2;Lks2;)Lns2;

    .line 952
    .line 953
    .line 954
    move-result-object v5

    .line 955
    invoke-virtual {v3, v5}, Ljs2;->a(Lns2;)V

    .line 956
    .line 957
    .line 958
    sget-object v5, Lks2;->b0:Lks2;

    .line 959
    .line 960
    invoke-static {v15, v5}, La24;->g(Lms2;Lks2;)Lns2;

    .line 961
    .line 962
    .line 963
    move-result-object v6

    .line 964
    invoke-virtual {v3, v6}, Ljs2;->a(Lns2;)V

    .line 965
    .line 966
    .line 967
    sget-object v6, Lks2;->h0:Lks2;

    .line 968
    .line 969
    invoke-static {v15, v6, v3, v2, v3}, Lo50;->i(Lms2;Lks2;Ljs2;Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 970
    .line 971
    .line 972
    move-result-object v3

    .line 973
    invoke-static {v12, v4, v3, v15, v5}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 974
    .line 975
    .line 976
    invoke-static {v15, v6, v3, v2, v3}, Lo50;->i(Lms2;Lks2;Ljs2;Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 977
    .line 978
    .line 979
    move-result-object v3

    .line 980
    invoke-static {v8, v4, v3, v15, v5}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 981
    .line 982
    .line 983
    invoke-static {v15, v6, v3, v2, v3}, Lo50;->i(Lms2;Lks2;Ljs2;Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 984
    .line 985
    .line 986
    move-result-object v3

    .line 987
    invoke-static {v7, v4, v3, v15, v5}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 988
    .line 989
    .line 990
    sget-object v6, Lks2;->i0:Lks2;

    .line 991
    .line 992
    invoke-static {v12, v6, v3, v2, v3}, Lo50;->i(Lms2;Lks2;Ljs2;Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 993
    .line 994
    .line 995
    move-result-object v3

    .line 996
    invoke-static {v12, v4, v3, v15, v5}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 997
    .line 998
    .line 999
    invoke-static {v12, v6, v3, v2, v3}, Lo50;->i(Lms2;Lks2;Ljs2;Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 1000
    .line 1001
    .line 1002
    move-result-object v3

    .line 1003
    invoke-static {v8, v4, v3, v15, v5}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 1004
    .line 1005
    .line 1006
    invoke-static {v12, v6, v3, v2, v3}, Lo50;->i(Lms2;Lks2;Ljs2;Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 1007
    .line 1008
    .line 1009
    move-result-object v3

    .line 1010
    invoke-static {v7, v4, v3, v15, v5}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 1011
    .line 1012
    .line 1013
    invoke-static {v7, v6, v3, v2, v3}, Lo50;->i(Lms2;Lks2;Ljs2;Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 1014
    .line 1015
    .line 1016
    move-result-object v3

    .line 1017
    invoke-static {v12, v4, v3, v15, v5}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 1018
    .line 1019
    .line 1020
    invoke-static {v7, v6, v3, v2, v3}, Lo50;->i(Lms2;Lks2;Ljs2;Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 1021
    .line 1022
    .line 1023
    move-result-object v3

    .line 1024
    invoke-static {v8, v4, v3, v15, v5}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 1025
    .line 1026
    .line 1027
    invoke-static {v7, v6, v3, v2, v3}, Lo50;->i(Lms2;Lks2;Ljs2;Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 1028
    .line 1029
    .line 1030
    move-result-object v3

    .line 1031
    invoke-static {v7, v4, v3, v15, v5}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 1032
    .line 1033
    .line 1034
    invoke-static {v8, v6, v3, v2, v3}, Lo50;->i(Lms2;Lks2;Ljs2;Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 1035
    .line 1036
    .line 1037
    move-result-object v3

    .line 1038
    invoke-static {v12, v4, v3, v15, v5}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 1039
    .line 1040
    .line 1041
    invoke-static {v8, v6, v3, v2, v3}, Lo50;->i(Lms2;Lks2;Ljs2;Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 1042
    .line 1043
    .line 1044
    move-result-object v3

    .line 1045
    invoke-static {v8, v4, v3, v15, v5}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 1046
    .line 1047
    .line 1048
    invoke-static {v8, v6}, La24;->g(Lms2;Lks2;)Lns2;

    .line 1049
    .line 1050
    .line 1051
    move-result-object v4

    .line 1052
    invoke-virtual {v3, v4}, Ljs2;->a(Lns2;)V

    .line 1053
    .line 1054
    .line 1055
    invoke-virtual {v2, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1056
    .line 1057
    .line 1058
    invoke-virtual {v1, v2}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 1059
    .line 1060
    .line 1061
    :cond_11
    invoke-virtual/range {p1 .. p1}, Landroid/content/Context;->getPackageManager()Landroid/content/pm/PackageManager;

    .line 1062
    .line 1063
    .line 1064
    move-result-object v1

    .line 1065
    const-string v2, "android.hardware.camera.concurrent"

    .line 1066
    .line 1067
    invoke-virtual {v1, v2}, Landroid/content/pm/PackageManager;->hasSystemFeature(Ljava/lang/String;)Z

    .line 1068
    .line 1069
    .line 1070
    move-result v1

    .line 1071
    iput-boolean v1, v0, Lis2;->q:Z

    .line 1072
    .line 1073
    if-eqz v1, :cond_12

    .line 1074
    .line 1075
    iget-object v1, v0, Lis2;->f:Ljava/util/ArrayList;

    .line 1076
    .line 1077
    sget-object v2, Lr21;->a:Lxt2;

    .line 1078
    .line 1079
    new-instance v2, Ljava/util/ArrayList;

    .line 1080
    .line 1081
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 1082
    .line 1083
    .line 1084
    new-instance v3, Ljs2;

    .line 1085
    .line 1086
    invoke-direct {v3}, Ljs2;-><init>()V

    .line 1087
    .line 1088
    .line 1089
    sget-object v4, Lns2;->e:Ljq2;

    .line 1090
    .line 1091
    sget-object v4, Lks2;->e0:Lks2;

    .line 1092
    .line 1093
    invoke-static {v7, v4, v3, v2, v3}, Lo50;->i(Lms2;Lks2;Ljs2;Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 1094
    .line 1095
    .line 1096
    move-result-object v3

    .line 1097
    invoke-static {v15, v4, v3, v2, v3}, Lo50;->i(Lms2;Lks2;Ljs2;Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 1098
    .line 1099
    .line 1100
    move-result-object v3

    .line 1101
    invoke-static {v12, v4, v3, v2, v3}, Lo50;->i(Lms2;Lks2;Ljs2;Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 1102
    .line 1103
    .line 1104
    move-result-object v3

    .line 1105
    sget-object v5, Lks2;->a0:Lks2;

    .line 1106
    .line 1107
    invoke-static {v7, v5, v3, v12, v4}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 1108
    .line 1109
    .line 1110
    invoke-static {v2, v3}, Lo50;->j(Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 1111
    .line 1112
    .line 1113
    move-result-object v3

    .line 1114
    invoke-static {v15, v5, v3, v12, v4}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 1115
    .line 1116
    .line 1117
    invoke-static {v2, v3}, Lo50;->j(Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 1118
    .line 1119
    .line 1120
    move-result-object v3

    .line 1121
    invoke-static {v7, v5, v3, v7, v4}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 1122
    .line 1123
    .line 1124
    invoke-static {v2, v3}, Lo50;->j(Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 1125
    .line 1126
    .line 1127
    move-result-object v3

    .line 1128
    invoke-static {v7, v5, v3, v15, v4}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 1129
    .line 1130
    .line 1131
    invoke-static {v2, v3}, Lo50;->j(Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 1132
    .line 1133
    .line 1134
    move-result-object v3

    .line 1135
    invoke-static {v15, v5, v3, v7, v4}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 1136
    .line 1137
    .line 1138
    invoke-static {v2, v3}, Lo50;->j(Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 1139
    .line 1140
    .line 1141
    move-result-object v3

    .line 1142
    invoke-static {v15, v5, v3, v15, v4}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 1143
    .line 1144
    .line 1145
    invoke-virtual {v2, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1146
    .line 1147
    .line 1148
    invoke-virtual {v1, v2}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 1149
    .line 1150
    .line 1151
    :cond_12
    iget-object v1, v0, Lis2;->B:Lw5;

    .line 1152
    .line 1153
    iget-boolean v1, v1, Lw5;->W:Z

    .line 1154
    .line 1155
    if-eqz v1, :cond_13

    .line 1156
    .line 1157
    iget-object v1, v0, Lis2;->m:Ljava/util/ArrayList;

    .line 1158
    .line 1159
    sget-object v2, Lr21;->a:Lxt2;

    .line 1160
    .line 1161
    new-instance v2, Ljs2;

    .line 1162
    .line 1163
    invoke-direct {v2}, Ljs2;-><init>()V

    .line 1164
    .line 1165
    .line 1166
    sget-object v3, Lns2;->e:Ljq2;

    .line 1167
    .line 1168
    sget-object v3, Lks2;->i0:Lks2;

    .line 1169
    .line 1170
    invoke-static {v15, v3}, La24;->g(Lms2;Lks2;)Lns2;

    .line 1171
    .line 1172
    .line 1173
    move-result-object v4

    .line 1174
    invoke-virtual {v2, v4}, Ljs2;->a(Lns2;)V

    .line 1175
    .line 1176
    .line 1177
    new-instance v4, Ljs2;

    .line 1178
    .line 1179
    invoke-direct {v4}, Ljs2;-><init>()V

    .line 1180
    .line 1181
    .line 1182
    invoke-static {v7, v3}, La24;->g(Lms2;Lks2;)Lns2;

    .line 1183
    .line 1184
    .line 1185
    move-result-object v5

    .line 1186
    invoke-virtual {v4, v5}, Ljs2;->a(Lns2;)V

    .line 1187
    .line 1188
    .line 1189
    new-instance v5, Ljs2;

    .line 1190
    .line 1191
    invoke-direct {v5}, Ljs2;-><init>()V

    .line 1192
    .line 1193
    .line 1194
    sget-object v6, Lks2;->b0:Lks2;

    .line 1195
    .line 1196
    invoke-static {v15, v6}, La24;->g(Lms2;Lks2;)Lns2;

    .line 1197
    .line 1198
    .line 1199
    move-result-object v8

    .line 1200
    invoke-virtual {v5, v8}, Ljs2;->a(Lns2;)V

    .line 1201
    .line 1202
    .line 1203
    invoke-static {v12, v3}, La24;->g(Lms2;Lks2;)Lns2;

    .line 1204
    .line 1205
    .line 1206
    move-result-object v8

    .line 1207
    invoke-virtual {v5, v8}, Ljs2;->a(Lns2;)V

    .line 1208
    .line 1209
    .line 1210
    new-instance v8, Ljs2;

    .line 1211
    .line 1212
    invoke-direct {v8}, Ljs2;-><init>()V

    .line 1213
    .line 1214
    .line 1215
    invoke-static {v15, v6}, La24;->g(Lms2;Lks2;)Lns2;

    .line 1216
    .line 1217
    .line 1218
    move-result-object v10

    .line 1219
    invoke-virtual {v8, v10}, Ljs2;->a(Lns2;)V

    .line 1220
    .line 1221
    .line 1222
    invoke-static {v7, v3}, La24;->g(Lms2;Lks2;)Lns2;

    .line 1223
    .line 1224
    .line 1225
    move-result-object v10

    .line 1226
    invoke-virtual {v8, v10}, Ljs2;->a(Lns2;)V

    .line 1227
    .line 1228
    .line 1229
    new-instance v10, Ljs2;

    .line 1230
    .line 1231
    invoke-direct {v10}, Ljs2;-><init>()V

    .line 1232
    .line 1233
    .line 1234
    invoke-static {v7, v6}, La24;->g(Lms2;Lks2;)Lns2;

    .line 1235
    .line 1236
    .line 1237
    move-result-object v11

    .line 1238
    invoke-virtual {v10, v11}, Ljs2;->a(Lns2;)V

    .line 1239
    .line 1240
    .line 1241
    invoke-static {v7, v3}, La24;->g(Lms2;Lks2;)Lns2;

    .line 1242
    .line 1243
    .line 1244
    move-result-object v3

    .line 1245
    invoke-virtual {v10, v3}, Ljs2;->a(Lns2;)V

    .line 1246
    .line 1247
    .line 1248
    new-instance v3, Ljs2;

    .line 1249
    .line 1250
    invoke-direct {v3}, Ljs2;-><init>()V

    .line 1251
    .line 1252
    .line 1253
    invoke-static {v15, v6}, La24;->g(Lms2;Lks2;)Lns2;

    .line 1254
    .line 1255
    .line 1256
    move-result-object v11

    .line 1257
    invoke-virtual {v3, v11}, Ljs2;->a(Lns2;)V

    .line 1258
    .line 1259
    .line 1260
    sget-object v11, Lks2;->h0:Lks2;

    .line 1261
    .line 1262
    invoke-static {v15, v11}, La24;->g(Lms2;Lks2;)Lns2;

    .line 1263
    .line 1264
    .line 1265
    move-result-object v13

    .line 1266
    invoke-virtual {v3, v13}, Ljs2;->a(Lns2;)V

    .line 1267
    .line 1268
    .line 1269
    new-instance v13, Ljs2;

    .line 1270
    .line 1271
    invoke-direct {v13}, Ljs2;-><init>()V

    .line 1272
    .line 1273
    .line 1274
    invoke-static {v15, v6, v13, v15, v11}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 1275
    .line 1276
    .line 1277
    invoke-static {v7, v11}, La24;->g(Lms2;Lks2;)Lns2;

    .line 1278
    .line 1279
    .line 1280
    move-result-object v14

    .line 1281
    invoke-virtual {v13, v14}, Ljs2;->a(Lns2;)V

    .line 1282
    .line 1283
    .line 1284
    new-instance v14, Ljs2;

    .line 1285
    .line 1286
    invoke-direct {v14}, Ljs2;-><init>()V

    .line 1287
    .line 1288
    .line 1289
    invoke-static {v15, v6, v14, v15, v11}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 1290
    .line 1291
    .line 1292
    invoke-static {v12, v11}, La24;->g(Lms2;Lks2;)Lns2;

    .line 1293
    .line 1294
    .line 1295
    move-result-object v6

    .line 1296
    invoke-virtual {v14, v6}, Ljs2;->a(Lns2;)V

    .line 1297
    .line 1298
    .line 1299
    move-object/from16 v16, v2

    .line 1300
    .line 1301
    move-object/from16 v21, v3

    .line 1302
    .line 1303
    move-object/from16 v17, v4

    .line 1304
    .line 1305
    move-object/from16 v18, v5

    .line 1306
    .line 1307
    move-object/from16 v19, v8

    .line 1308
    .line 1309
    move-object/from16 v20, v10

    .line 1310
    .line 1311
    move-object/from16 v22, v13

    .line 1312
    .line 1313
    move-object/from16 v23, v14

    .line 1314
    .line 1315
    filled-new-array/range {v16 .. v23}, [Ljs2;

    .line 1316
    .line 1317
    .line 1318
    move-result-object v2

    .line 1319
    invoke-static {v2}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 1320
    .line 1321
    .line 1322
    move-result-object v2

    .line 1323
    invoke-virtual {v1, v2}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 1324
    .line 1325
    .line 1326
    :cond_13
    iget-boolean v1, v0, Lis2;->t:Z

    .line 1327
    .line 1328
    if-eqz v1, :cond_14

    .line 1329
    .line 1330
    iget-object v1, v0, Lis2;->j:Ljava/util/ArrayList;

    .line 1331
    .line 1332
    sget-object v2, Lr21;->a:Lxt2;

    .line 1333
    .line 1334
    new-instance v2, Ljava/util/ArrayList;

    .line 1335
    .line 1336
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 1337
    .line 1338
    .line 1339
    new-instance v3, Ljs2;

    .line 1340
    .line 1341
    invoke-direct {v3}, Ljs2;-><init>()V

    .line 1342
    .line 1343
    .line 1344
    sget-object v4, Lns2;->e:Ljq2;

    .line 1345
    .line 1346
    sget-object v4, Lks2;->e0:Lks2;

    .line 1347
    .line 1348
    invoke-static {v15, v4, v3, v2, v3}, Lo50;->i(Lms2;Lks2;Ljs2;Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 1349
    .line 1350
    .line 1351
    move-result-object v3

    .line 1352
    invoke-static {v7, v4, v3, v2, v3}, Lo50;->i(Lms2;Lks2;Ljs2;Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 1353
    .line 1354
    .line 1355
    move-result-object v3

    .line 1356
    invoke-static {v15, v4}, La24;->g(Lms2;Lks2;)Lns2;

    .line 1357
    .line 1358
    .line 1359
    move-result-object v5

    .line 1360
    invoke-virtual {v3, v5}, Ljs2;->a(Lns2;)V

    .line 1361
    .line 1362
    .line 1363
    sget-object v5, Lks2;->i0:Lks2;

    .line 1364
    .line 1365
    invoke-static {v12, v5, v3, v2, v3}, Lo50;->i(Lms2;Lks2;Ljs2;Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 1366
    .line 1367
    .line 1368
    move-result-object v3

    .line 1369
    invoke-static {v7, v4, v3, v12, v5}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 1370
    .line 1371
    .line 1372
    invoke-static {v2, v3}, Lo50;->j(Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 1373
    .line 1374
    .line 1375
    move-result-object v3

    .line 1376
    invoke-static {v15, v4, v3, v7, v5}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 1377
    .line 1378
    .line 1379
    invoke-static {v2, v3}, Lo50;->j(Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 1380
    .line 1381
    .line 1382
    move-result-object v3

    .line 1383
    invoke-static {v7, v4, v3, v7, v5}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 1384
    .line 1385
    .line 1386
    invoke-static {v2, v3}, Lo50;->j(Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 1387
    .line 1388
    .line 1389
    move-result-object v3

    .line 1390
    sget-object v5, Lks2;->b0:Lks2;

    .line 1391
    .line 1392
    invoke-static {v15, v5, v3, v15, v4}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 1393
    .line 1394
    .line 1395
    invoke-static {v2, v3}, Lo50;->j(Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 1396
    .line 1397
    .line 1398
    move-result-object v3

    .line 1399
    invoke-static {v7, v5, v3, v15, v4}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 1400
    .line 1401
    .line 1402
    invoke-static {v2, v3}, Lo50;->j(Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 1403
    .line 1404
    .line 1405
    move-result-object v3

    .line 1406
    invoke-static {v15, v5, v3, v7, v4}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 1407
    .line 1408
    .line 1409
    invoke-static {v2, v3}, Lo50;->j(Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 1410
    .line 1411
    .line 1412
    move-result-object v3

    .line 1413
    invoke-static {v7, v5, v3, v7, v4}, Les2;->r(Lms2;Lks2;Ljs2;Lms2;Lks2;)V

    .line 1414
    .line 1415
    .line 1416
    invoke-virtual {v2, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1417
    .line 1418
    .line 1419
    invoke-virtual {v1, v2}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 1420
    .line 1421
    .line 1422
    :cond_14
    sget-object v1, Lkq2;->a:Lce;

    .line 1423
    .line 1424
    iget-object v1, v0, Lis2;->a:Lot;

    .line 1425
    .line 1426
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1427
    .line 1428
    .line 1429
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 1430
    .line 1431
    const/16 v3, 0x21

    .line 1432
    .line 1433
    if-lt v2, v3, :cond_15

    .line 1434
    .line 1435
    invoke-static {}, Lz0;->g()Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 1436
    .line 1437
    .line 1438
    move-result-object v4

    .line 1439
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1440
    .line 1441
    .line 1442
    check-cast v1, Lio;

    .line 1443
    .line 1444
    invoke-virtual {v1, v4}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 1445
    .line 1446
    .line 1447
    move-result-object v1

    .line 1448
    check-cast v1, [J

    .line 1449
    .line 1450
    if-eqz v1, :cond_15

    .line 1451
    .line 1452
    array-length v1, v1

    .line 1453
    if-eqz v1, :cond_15

    .line 1454
    .line 1455
    const/4 v9, 0x1

    .line 1456
    :cond_15
    iput-boolean v9, v0, Lis2;->r:Z

    .line 1457
    .line 1458
    if-eqz v9, :cond_16

    .line 1459
    .line 1460
    if-lt v2, v3, :cond_16

    .line 1461
    .line 1462
    iget-object v1, v0, Lis2;->h:Ljava/util/ArrayList;

    .line 1463
    .line 1464
    sget-object v2, Lr21;->a:Lxt2;

    .line 1465
    .line 1466
    new-instance v2, Ljs2;

    .line 1467
    .line 1468
    invoke-direct {v2}, Ljs2;-><init>()V

    .line 1469
    .line 1470
    .line 1471
    sget-object v3, Lns2;->e:Ljq2;

    .line 1472
    .line 1473
    sget-object v3, Lks2;->e0:Lks2;

    .line 1474
    .line 1475
    sget-object v4, Ljq2;->b0:Ljq2;

    .line 1476
    .line 1477
    invoke-static {v15, v3, v4}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 1478
    .line 1479
    .line 1480
    move-result-object v5

    .line 1481
    invoke-virtual {v2, v5}, Ljs2;->a(Lns2;)V

    .line 1482
    .line 1483
    .line 1484
    new-instance v5, Ljs2;

    .line 1485
    .line 1486
    invoke-direct {v5}, Ljs2;-><init>()V

    .line 1487
    .line 1488
    .line 1489
    invoke-static {v7, v3, v4}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 1490
    .line 1491
    .line 1492
    move-result-object v3

    .line 1493
    invoke-virtual {v5, v3}, Ljs2;->a(Lns2;)V

    .line 1494
    .line 1495
    .line 1496
    new-instance v3, Ljs2;

    .line 1497
    .line 1498
    invoke-direct {v3}, Ljs2;-><init>()V

    .line 1499
    .line 1500
    .line 1501
    sget-object v4, Lks2;->h0:Lks2;

    .line 1502
    .line 1503
    sget-object v6, Ljq2;->Z:Ljq2;

    .line 1504
    .line 1505
    invoke-static {v15, v4, v6}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 1506
    .line 1507
    .line 1508
    move-result-object v8

    .line 1509
    invoke-virtual {v3, v8}, Ljs2;->a(Lns2;)V

    .line 1510
    .line 1511
    .line 1512
    new-instance v8, Ljs2;

    .line 1513
    .line 1514
    invoke-direct {v8}, Ljs2;-><init>()V

    .line 1515
    .line 1516
    .line 1517
    invoke-static {v7, v4, v6}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 1518
    .line 1519
    .line 1520
    move-result-object v9

    .line 1521
    invoke-virtual {v8, v9}, Ljs2;->a(Lns2;)V

    .line 1522
    .line 1523
    .line 1524
    new-instance v9, Ljs2;

    .line 1525
    .line 1526
    invoke-direct {v9}, Ljs2;-><init>()V

    .line 1527
    .line 1528
    .line 1529
    sget-object v10, Lks2;->i0:Lks2;

    .line 1530
    .line 1531
    sget-object v11, Ljq2;->a0:Ljq2;

    .line 1532
    .line 1533
    invoke-static {v12, v10, v11}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 1534
    .line 1535
    .line 1536
    move-result-object v13

    .line 1537
    invoke-virtual {v9, v13}, Ljs2;->a(Lns2;)V

    .line 1538
    .line 1539
    .line 1540
    new-instance v13, Ljs2;

    .line 1541
    .line 1542
    invoke-direct {v13}, Ljs2;-><init>()V

    .line 1543
    .line 1544
    .line 1545
    invoke-static {v7, v10, v11}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 1546
    .line 1547
    .line 1548
    move-result-object v14

    .line 1549
    invoke-virtual {v13, v14}, Ljs2;->a(Lns2;)V

    .line 1550
    .line 1551
    .line 1552
    new-instance v14, Ljs2;

    .line 1553
    .line 1554
    invoke-direct {v14}, Ljs2;-><init>()V

    .line 1555
    .line 1556
    .line 1557
    sget-object v0, Lks2;->b0:Lks2;

    .line 1558
    .line 1559
    move-object/from16 v16, v2

    .line 1560
    .line 1561
    sget-object v2, Ljq2;->Y:Ljq2;

    .line 1562
    .line 1563
    move-object/from16 v18, v3

    .line 1564
    .line 1565
    invoke-static {v15, v0, v2}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 1566
    .line 1567
    .line 1568
    move-result-object v3

    .line 1569
    invoke-virtual {v14, v3}, Ljs2;->a(Lns2;)V

    .line 1570
    .line 1571
    .line 1572
    invoke-static {v12, v10, v11}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 1573
    .line 1574
    .line 1575
    move-result-object v3

    .line 1576
    invoke-virtual {v14, v3}, Ljs2;->a(Lns2;)V

    .line 1577
    .line 1578
    .line 1579
    new-instance v3, Ljs2;

    .line 1580
    .line 1581
    invoke-direct {v3}, Ljs2;-><init>()V

    .line 1582
    .line 1583
    .line 1584
    move-object/from16 v17, v5

    .line 1585
    .line 1586
    invoke-static {v15, v0, v2}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 1587
    .line 1588
    .line 1589
    move-result-object v5

    .line 1590
    invoke-virtual {v3, v5}, Ljs2;->a(Lns2;)V

    .line 1591
    .line 1592
    .line 1593
    invoke-static {v7, v10, v11}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 1594
    .line 1595
    .line 1596
    move-result-object v5

    .line 1597
    invoke-virtual {v3, v5}, Ljs2;->a(Lns2;)V

    .line 1598
    .line 1599
    .line 1600
    new-instance v5, Ljs2;

    .line 1601
    .line 1602
    invoke-direct {v5}, Ljs2;-><init>()V

    .line 1603
    .line 1604
    .line 1605
    move-object/from16 v23, v3

    .line 1606
    .line 1607
    invoke-static {v15, v0, v2}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 1608
    .line 1609
    .line 1610
    move-result-object v3

    .line 1611
    invoke-virtual {v5, v3}, Ljs2;->a(Lns2;)V

    .line 1612
    .line 1613
    .line 1614
    invoke-static {v15, v4, v6}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 1615
    .line 1616
    .line 1617
    move-result-object v3

    .line 1618
    invoke-virtual {v5, v3}, Ljs2;->a(Lns2;)V

    .line 1619
    .line 1620
    .line 1621
    new-instance v3, Ljs2;

    .line 1622
    .line 1623
    invoke-direct {v3}, Ljs2;-><init>()V

    .line 1624
    .line 1625
    .line 1626
    move-object/from16 v24, v5

    .line 1627
    .line 1628
    invoke-static {v15, v0, v2}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 1629
    .line 1630
    .line 1631
    move-result-object v5

    .line 1632
    invoke-virtual {v3, v5}, Ljs2;->a(Lns2;)V

    .line 1633
    .line 1634
    .line 1635
    invoke-static {v7, v4, v6}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 1636
    .line 1637
    .line 1638
    move-result-object v5

    .line 1639
    invoke-virtual {v3, v5}, Ljs2;->a(Lns2;)V

    .line 1640
    .line 1641
    .line 1642
    new-instance v5, Ljs2;

    .line 1643
    .line 1644
    invoke-direct {v5}, Ljs2;-><init>()V

    .line 1645
    .line 1646
    .line 1647
    move-object/from16 v25, v3

    .line 1648
    .line 1649
    invoke-static {v15, v0, v2}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 1650
    .line 1651
    .line 1652
    move-result-object v3

    .line 1653
    invoke-virtual {v5, v3}, Ljs2;->a(Lns2;)V

    .line 1654
    .line 1655
    .line 1656
    invoke-static {v7, v0, v2}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 1657
    .line 1658
    .line 1659
    move-result-object v3

    .line 1660
    invoke-virtual {v5, v3}, Ljs2;->a(Lns2;)V

    .line 1661
    .line 1662
    .line 1663
    new-instance v3, Ljs2;

    .line 1664
    .line 1665
    invoke-direct {v3}, Ljs2;-><init>()V

    .line 1666
    .line 1667
    .line 1668
    move-object/from16 v26, v5

    .line 1669
    .line 1670
    invoke-static {v15, v0, v2}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 1671
    .line 1672
    .line 1673
    move-result-object v5

    .line 1674
    invoke-virtual {v3, v5}, Ljs2;->a(Lns2;)V

    .line 1675
    .line 1676
    .line 1677
    invoke-static {v15, v4, v6}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 1678
    .line 1679
    .line 1680
    move-result-object v5

    .line 1681
    invoke-virtual {v3, v5}, Ljs2;->a(Lns2;)V

    .line 1682
    .line 1683
    .line 1684
    invoke-static {v12, v4, v11}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 1685
    .line 1686
    .line 1687
    move-result-object v5

    .line 1688
    invoke-virtual {v3, v5}, Ljs2;->a(Lns2;)V

    .line 1689
    .line 1690
    .line 1691
    new-instance v5, Ljs2;

    .line 1692
    .line 1693
    invoke-direct {v5}, Ljs2;-><init>()V

    .line 1694
    .line 1695
    .line 1696
    move-object/from16 v27, v3

    .line 1697
    .line 1698
    invoke-static {v15, v0, v2}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 1699
    .line 1700
    .line 1701
    move-result-object v3

    .line 1702
    invoke-virtual {v5, v3}, Ljs2;->a(Lns2;)V

    .line 1703
    .line 1704
    .line 1705
    invoke-static {v7, v4, v6}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 1706
    .line 1707
    .line 1708
    move-result-object v3

    .line 1709
    invoke-virtual {v5, v3}, Ljs2;->a(Lns2;)V

    .line 1710
    .line 1711
    .line 1712
    invoke-static {v12, v4, v11}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 1713
    .line 1714
    .line 1715
    move-result-object v3

    .line 1716
    invoke-virtual {v5, v3}, Ljs2;->a(Lns2;)V

    .line 1717
    .line 1718
    .line 1719
    new-instance v3, Ljs2;

    .line 1720
    .line 1721
    invoke-direct {v3}, Ljs2;-><init>()V

    .line 1722
    .line 1723
    .line 1724
    invoke-static {v15, v0, v2}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 1725
    .line 1726
    .line 1727
    move-result-object v4

    .line 1728
    invoke-virtual {v3, v4}, Ljs2;->a(Lns2;)V

    .line 1729
    .line 1730
    .line 1731
    invoke-static {v7, v0, v2}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 1732
    .line 1733
    .line 1734
    move-result-object v0

    .line 1735
    invoke-virtual {v3, v0}, Ljs2;->a(Lns2;)V

    .line 1736
    .line 1737
    .line 1738
    invoke-static {v12, v10, v11}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 1739
    .line 1740
    .line 1741
    move-result-object v0

    .line 1742
    invoke-virtual {v3, v0}, Ljs2;->a(Lns2;)V

    .line 1743
    .line 1744
    .line 1745
    move-object/from16 v29, v3

    .line 1746
    .line 1747
    move-object/from16 v28, v5

    .line 1748
    .line 1749
    move-object/from16 v19, v8

    .line 1750
    .line 1751
    move-object/from16 v20, v9

    .line 1752
    .line 1753
    move-object/from16 v21, v13

    .line 1754
    .line 1755
    move-object/from16 v22, v14

    .line 1756
    .line 1757
    filled-new-array/range {v16 .. v29}, [Ljs2;

    .line 1758
    .line 1759
    .line 1760
    move-result-object v0

    .line 1761
    invoke-static {v0}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 1762
    .line 1763
    .line 1764
    move-result-object v0

    .line 1765
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 1766
    .line 1767
    .line 1768
    :cond_16
    invoke-virtual/range {p0 .. p0}, Lis2;->b()V

    .line 1769
    .line 1770
    .line 1771
    return-void
.end method

.method public static c(Landroid/util/Range;I[Landroid/util/Range;)Landroid/util/Range;
    .locals 19

    .line 1
    move/from16 v0, p1

    .line 2
    .line 3
    move-object/from16 v1, p2

    .line 4
    .line 5
    sget-object v2, Lqf;->h:Landroid/util/Range;

    .line 6
    .line 7
    move-object/from16 v3, p0

    .line 8
    .line 9
    invoke-static {v3, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 10
    .line 11
    .line 12
    move-result v4

    .line 13
    if-eqz v4, :cond_0

    .line 14
    .line 15
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    return-object v2

    .line 19
    :cond_0
    if-nez v1, :cond_1

    .line 20
    .line 21
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    return-object v2

    .line 25
    :cond_1
    new-instance v4, Landroid/util/Range;

    .line 26
    .line 27
    invoke-virtual {v3}, Landroid/util/Range;->getLower()Ljava/lang/Comparable;

    .line 28
    .line 29
    .line 30
    move-result-object v5

    .line 31
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 32
    .line 33
    .line 34
    check-cast v5, Ljava/lang/Number;

    .line 35
    .line 36
    invoke-virtual {v5}, Ljava/lang/Number;->intValue()I

    .line 37
    .line 38
    .line 39
    move-result v5

    .line 40
    invoke-static {v5, v0}, Ljava/lang/Math;->min(II)I

    .line 41
    .line 42
    .line 43
    move-result v5

    .line 44
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 45
    .line 46
    .line 47
    move-result-object v5

    .line 48
    invoke-virtual {v3}, Landroid/util/Range;->getUpper()Ljava/lang/Comparable;

    .line 49
    .line 50
    .line 51
    move-result-object v3

    .line 52
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 53
    .line 54
    .line 55
    check-cast v3, Ljava/lang/Number;

    .line 56
    .line 57
    invoke-virtual {v3}, Ljava/lang/Number;->intValue()I

    .line 58
    .line 59
    .line 60
    move-result v3

    .line 61
    invoke-static {v3, v0}, Ljava/lang/Math;->min(II)I

    .line 62
    .line 63
    .line 64
    move-result v3

    .line 65
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 66
    .line 67
    .line 68
    move-result-object v3

    .line 69
    invoke-direct {v4, v5, v3}, Landroid/util/Range;-><init>(Ljava/lang/Comparable;Ljava/lang/Comparable;)V

    .line 70
    .line 71
    .line 72
    array-length v3, v1

    .line 73
    const/4 v5, 0x0

    .line 74
    move v6, v5

    .line 75
    :goto_0
    if-ge v5, v3, :cond_b

    .line 76
    .line 77
    aget-object v7, v1, v5

    .line 78
    .line 79
    invoke-virtual {v7}, Landroid/util/Range;->getLower()Ljava/lang/Comparable;

    .line 80
    .line 81
    .line 82
    move-result-object v8

    .line 83
    check-cast v8, Ljava/lang/Number;

    .line 84
    .line 85
    invoke-virtual {v8}, Ljava/lang/Number;->intValue()I

    .line 86
    .line 87
    .line 88
    move-result v8

    .line 89
    if-lt v0, v8, :cond_a

    .line 90
    .line 91
    sget-object v8, Lqf;->h:Landroid/util/Range;

    .line 92
    .line 93
    invoke-static {v2, v8}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 94
    .line 95
    .line 96
    move-result v8

    .line 97
    if-eqz v8, :cond_2

    .line 98
    .line 99
    move-object v2, v7

    .line 100
    :cond_2
    invoke-virtual {v7, v4}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 101
    .line 102
    .line 103
    move-result v8

    .line 104
    if-eqz v8, :cond_3

    .line 105
    .line 106
    move-object v2, v7

    .line 107
    goto/16 :goto_3

    .line 108
    .line 109
    :cond_3
    :try_start_0
    invoke-virtual {v7, v4}, Landroid/util/Range;->intersect(Landroid/util/Range;)Landroid/util/Range;

    .line 110
    .line 111
    .line 112
    move-result-object v8

    .line 113
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 114
    .line 115
    .line 116
    invoke-static {v8}, Lis2;->h(Landroid/util/Range;)I

    .line 117
    .line 118
    .line 119
    move-result v8

    .line 120
    if-nez v6, :cond_4

    .line 121
    .line 122
    move-object v2, v7

    .line 123
    move v6, v8

    .line 124
    goto/16 :goto_2

    .line 125
    .line 126
    :cond_4
    if-lt v8, v6, :cond_a

    .line 127
    .line 128
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 129
    .line 130
    .line 131
    invoke-virtual {v2, v4}, Landroid/util/Range;->intersect(Landroid/util/Range;)Landroid/util/Range;

    .line 132
    .line 133
    .line 134
    move-result-object v8

    .line 135
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 136
    .line 137
    .line 138
    invoke-static {v8}, Lis2;->h(Landroid/util/Range;)I

    .line 139
    .line 140
    .line 141
    move-result v8

    .line 142
    int-to-double v8, v8

    .line 143
    invoke-virtual {v7, v4}, Landroid/util/Range;->intersect(Landroid/util/Range;)Landroid/util/Range;

    .line 144
    .line 145
    .line 146
    move-result-object v10

    .line 147
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 148
    .line 149
    .line 150
    invoke-static {v10}, Lis2;->h(Landroid/util/Range;)I

    .line 151
    .line 152
    .line 153
    move-result v10

    .line 154
    int-to-double v10, v10

    .line 155
    invoke-static {v7}, Lis2;->h(Landroid/util/Range;)I

    .line 156
    .line 157
    .line 158
    move-result v12

    .line 159
    int-to-double v12, v12

    .line 160
    div-double v12, v10, v12

    .line 161
    .line 162
    invoke-static {v2}, Lis2;->h(Landroid/util/Range;)I

    .line 163
    .line 164
    .line 165
    move-result v14

    .line 166
    int-to-double v14, v14

    .line 167
    div-double v14, v8, v14

    .line 168
    .line 169
    cmpl-double v16, v10, v8

    .line 170
    .line 171
    const-wide/high16 v17, 0x3fe0000000000000L    # 0.5

    .line 172
    .line 173
    if-lez v16, :cond_5

    .line 174
    .line 175
    cmpl-double v8, v12, v17

    .line 176
    .line 177
    if-gez v8, :cond_7

    .line 178
    .line 179
    cmpl-double v8, v12, v14

    .line 180
    .line 181
    if-ltz v8, :cond_8

    .line 182
    .line 183
    goto :goto_1

    .line 184
    :cond_5
    cmpg-double v8, v10, v8

    .line 185
    .line 186
    if-nez v8, :cond_6

    .line 187
    .line 188
    cmpl-double v8, v12, v14

    .line 189
    .line 190
    if-gtz v8, :cond_7

    .line 191
    .line 192
    cmpg-double v8, v12, v14

    .line 193
    .line 194
    if-nez v8, :cond_8

    .line 195
    .line 196
    invoke-virtual {v7}, Landroid/util/Range;->getLower()Ljava/lang/Comparable;

    .line 197
    .line 198
    .line 199
    move-result-object v8

    .line 200
    check-cast v8, Ljava/lang/Number;

    .line 201
    .line 202
    invoke-virtual {v8}, Ljava/lang/Number;->intValue()I

    .line 203
    .line 204
    .line 205
    move-result v8

    .line 206
    invoke-virtual {v2}, Landroid/util/Range;->getLower()Ljava/lang/Comparable;

    .line 207
    .line 208
    .line 209
    move-result-object v9

    .line 210
    check-cast v9, Ljava/lang/Number;

    .line 211
    .line 212
    invoke-virtual {v9}, Ljava/lang/Number;->intValue()I

    .line 213
    .line 214
    .line 215
    move-result v9

    .line 216
    if-le v8, v9, :cond_8

    .line 217
    .line 218
    goto :goto_1

    .line 219
    :cond_6
    cmpg-double v8, v14, v17

    .line 220
    .line 221
    if-gez v8, :cond_8

    .line 222
    .line 223
    cmpl-double v8, v12, v14

    .line 224
    .line 225
    if-lez v8, :cond_8

    .line 226
    .line 227
    :cond_7
    :goto_1
    move-object v2, v7

    .line 228
    :cond_8
    invoke-virtual {v4, v2}, Landroid/util/Range;->intersect(Landroid/util/Range;)Landroid/util/Range;

    .line 229
    .line 230
    .line 231
    move-result-object v8

    .line 232
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 233
    .line 234
    .line 235
    invoke-static {v8}, Lis2;->h(Landroid/util/Range;)I

    .line 236
    .line 237
    .line 238
    move-result v6
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 239
    goto :goto_2

    .line 240
    :catch_0
    if-nez v6, :cond_a

    .line 241
    .line 242
    invoke-static {v7, v4}, Lis2;->g(Landroid/util/Range;Landroid/util/Range;)I

    .line 243
    .line 244
    .line 245
    move-result v8

    .line 246
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 247
    .line 248
    .line 249
    invoke-static {v2, v4}, Lis2;->g(Landroid/util/Range;Landroid/util/Range;)I

    .line 250
    .line 251
    .line 252
    move-result v9

    .line 253
    if-lt v8, v9, :cond_9

    .line 254
    .line 255
    invoke-static {v7, v4}, Lis2;->g(Landroid/util/Range;Landroid/util/Range;)I

    .line 256
    .line 257
    .line 258
    move-result v8

    .line 259
    invoke-static {v2, v4}, Lis2;->g(Landroid/util/Range;Landroid/util/Range;)I

    .line 260
    .line 261
    .line 262
    move-result v9

    .line 263
    if-ne v8, v9, :cond_a

    .line 264
    .line 265
    invoke-virtual {v7}, Landroid/util/Range;->getLower()Ljava/lang/Comparable;

    .line 266
    .line 267
    .line 268
    move-result-object v8

    .line 269
    check-cast v8, Ljava/lang/Number;

    .line 270
    .line 271
    invoke-virtual {v8}, Ljava/lang/Number;->intValue()I

    .line 272
    .line 273
    .line 274
    move-result v8

    .line 275
    invoke-virtual {v2}, Landroid/util/Range;->getUpper()Ljava/lang/Comparable;

    .line 276
    .line 277
    .line 278
    move-result-object v9

    .line 279
    check-cast v9, Ljava/lang/Number;

    .line 280
    .line 281
    invoke-virtual {v9}, Ljava/lang/Number;->intValue()I

    .line 282
    .line 283
    .line 284
    move-result v9

    .line 285
    if-gt v8, v9, :cond_9

    .line 286
    .line 287
    invoke-static {v7}, Lis2;->h(Landroid/util/Range;)I

    .line 288
    .line 289
    .line 290
    move-result v8

    .line 291
    invoke-static {v2}, Lis2;->h(Landroid/util/Range;)I

    .line 292
    .line 293
    .line 294
    move-result v9

    .line 295
    if-ge v8, v9, :cond_a

    .line 296
    .line 297
    :cond_9
    move-object v2, v7

    .line 298
    :cond_a
    :goto_2
    add-int/lit8 v5, v5, 0x1

    .line 299
    .line 300
    goto/16 :goto_0

    .line 301
    .line 302
    :cond_b
    :goto_3
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 303
    .line 304
    .line 305
    return-object v2
.end method

.method public static e(Landroid/hardware/camera2/params/StreamConfigurationMap;IZLandroid/util/Rational;)Landroid/util/Size;
    .locals 8

    .line 1
    const/16 v0, 0x22

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-ne p1, v0, :cond_0

    .line 5
    .line 6
    if-eqz p0, :cond_1

    .line 7
    .line 8
    :try_start_0
    const-class v0, Landroid/graphics/SurfaceTexture;

    .line 9
    .line 10
    invoke-virtual {p0, v0}, Landroid/hardware/camera2/params/StreamConfigurationMap;->getOutputSizes(Ljava/lang/Class;)[Landroid/util/Size;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    goto :goto_0

    .line 15
    :cond_0
    if-eqz p0, :cond_1

    .line 16
    .line 17
    invoke-virtual {p0, p1}, Landroid/hardware/camera2/params/StreamConfigurationMap;->getOutputSizes(I)[Landroid/util/Size;

    .line 18
    .line 19
    .line 20
    move-result-object v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 21
    goto :goto_0

    .line 22
    :catchall_0
    move-exception v0

    .line 23
    new-instance v2, Lye2;

    .line 24
    .line 25
    invoke-direct {v2, v0}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 26
    .line 27
    .line 28
    goto :goto_1

    .line 29
    :cond_1
    move-object v0, v1

    .line 30
    :goto_0
    move-object v2, v0

    .line 31
    :goto_1
    nop

    .line 32
    instance-of v0, v2, Lye2;

    .line 33
    .line 34
    if-eqz v0, :cond_2

    .line 35
    .line 36
    move-object v2, v1

    .line 37
    :cond_2
    check-cast v2, [Landroid/util/Size;

    .line 38
    .line 39
    const/4 v0, 0x0

    .line 40
    if-eqz v2, :cond_5

    .line 41
    .line 42
    if-eqz p3, :cond_6

    .line 43
    .line 44
    new-instance v3, Ljava/util/ArrayList;

    .line 45
    .line 46
    invoke-direct {v3}, Ljava/util/ArrayList;-><init>()V

    .line 47
    .line 48
    .line 49
    array-length v4, v2

    .line 50
    move v5, v0

    .line 51
    :goto_2
    if-ge v5, v4, :cond_4

    .line 52
    .line 53
    aget-object v6, v2, v5

    .line 54
    .line 55
    sget-object v7, Llb;->a:Landroid/util/Rational;

    .line 56
    .line 57
    sget-object v7, Ldn2;->c:Landroid/util/Size;

    .line 58
    .line 59
    invoke-static {v6, p3, v7}, Llb;->a(Landroid/util/Size;Landroid/util/Rational;Landroid/util/Size;)Z

    .line 60
    .line 61
    .line 62
    move-result v7

    .line 63
    if-eqz v7, :cond_3

    .line 64
    .line 65
    invoke-virtual {v3, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 66
    .line 67
    .line 68
    :cond_3
    add-int/lit8 v5, v5, 0x1

    .line 69
    .line 70
    goto :goto_2

    .line 71
    :cond_4
    new-array p3, v0, [Landroid/util/Size;

    .line 72
    .line 73
    invoke-virtual {v3, p3}, Ljava/util/ArrayList;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 74
    .line 75
    .line 76
    move-result-object p3

    .line 77
    move-object v2, p3

    .line 78
    check-cast v2, [Landroid/util/Size;

    .line 79
    .line 80
    goto :goto_3

    .line 81
    :cond_5
    move-object v2, v1

    .line 82
    :cond_6
    :goto_3
    if-eqz v2, :cond_9

    .line 83
    .line 84
    array-length p3, v2

    .line 85
    if-eqz p3, :cond_9

    .line 86
    .line 87
    new-instance p3, Lo30;

    .line 88
    .line 89
    invoke-direct {p3, v0}, Lo30;-><init>(Z)V

    .line 90
    .line 91
    .line 92
    invoke-static {v2}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    .line 93
    .line 94
    .line 95
    move-result-object v0

    .line 96
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 97
    .line 98
    .line 99
    invoke-static {v0, p3}, Ljava/util/Collections;->max(Ljava/util/Collection;Ljava/util/Comparator;)Ljava/lang/Object;

    .line 100
    .line 101
    .line 102
    move-result-object v0

    .line 103
    check-cast v0, Landroid/util/Size;

    .line 104
    .line 105
    sget-object v2, Ldn2;->a:Landroid/util/Size;

    .line 106
    .line 107
    if-eqz p2, :cond_8

    .line 108
    .line 109
    if-eqz p0, :cond_7

    .line 110
    .line 111
    invoke-virtual {p0, p1}, Landroid/hardware/camera2/params/StreamConfigurationMap;->getHighResolutionOutputSizes(I)[Landroid/util/Size;

    .line 112
    .line 113
    .line 114
    move-result-object v1

    .line 115
    :cond_7
    if-eqz v1, :cond_8

    .line 116
    .line 117
    array-length p0, v1

    .line 118
    if-eqz p0, :cond_8

    .line 119
    .line 120
    invoke-static {v1}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    .line 121
    .line 122
    .line 123
    move-result-object p0

    .line 124
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 125
    .line 126
    .line 127
    invoke-static {p0, p3}, Ljava/util/Collections;->max(Ljava/util/Collection;Ljava/util/Comparator;)Ljava/lang/Object;

    .line 128
    .line 129
    .line 130
    move-result-object p0

    .line 131
    move-object v2, p0

    .line 132
    check-cast v2, Landroid/util/Size;

    .line 133
    .line 134
    :cond_8
    filled-new-array {v0, v2}, [Landroid/util/Size;

    .line 135
    .line 136
    .line 137
    move-result-object p0

    .line 138
    invoke-static {p0}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 139
    .line 140
    .line 141
    move-result-object p0

    .line 142
    invoke-static {p0, p3}, Ljava/util/Collections;->max(Ljava/util/Collection;Ljava/util/Comparator;)Ljava/lang/Object;

    .line 143
    .line 144
    .line 145
    move-result-object p0

    .line 146
    check-cast p0, Landroid/util/Size;

    .line 147
    .line 148
    return-object p0

    .line 149
    :cond_9
    return-object v1
.end method

.method public static g(Landroid/util/Range;Landroid/util/Range;)I
    .locals 2

    .line 1
    invoke-virtual {p1}, Landroid/util/Range;->getUpper()Ljava/lang/Comparable;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {p0, v0}, Landroid/util/Range;->contains(Ljava/lang/Comparable;)Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-nez v0, :cond_1

    .line 10
    .line 11
    invoke-virtual {p1}, Landroid/util/Range;->getLower()Ljava/lang/Comparable;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    invoke-virtual {p0, v0}, Landroid/util/Range;->contains(Ljava/lang/Comparable;)Z

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    if-nez v0, :cond_1

    .line 20
    .line 21
    invoke-virtual {p0}, Landroid/util/Range;->getLower()Ljava/lang/Comparable;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    check-cast v0, Ljava/lang/Number;

    .line 26
    .line 27
    invoke-virtual {v0}, Ljava/lang/Number;->intValue()I

    .line 28
    .line 29
    .line 30
    move-result v0

    .line 31
    invoke-virtual {p1}, Landroid/util/Range;->getUpper()Ljava/lang/Comparable;

    .line 32
    .line 33
    .line 34
    move-result-object v1

    .line 35
    check-cast v1, Ljava/lang/Number;

    .line 36
    .line 37
    invoke-virtual {v1}, Ljava/lang/Number;->intValue()I

    .line 38
    .line 39
    .line 40
    move-result v1

    .line 41
    if-le v0, v1, :cond_0

    .line 42
    .line 43
    invoke-virtual {p0}, Landroid/util/Range;->getLower()Ljava/lang/Comparable;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    check-cast p0, Ljava/lang/Number;

    .line 48
    .line 49
    invoke-virtual {p0}, Ljava/lang/Number;->intValue()I

    .line 50
    .line 51
    .line 52
    move-result p0

    .line 53
    invoke-virtual {p1}, Landroid/util/Range;->getUpper()Ljava/lang/Comparable;

    .line 54
    .line 55
    .line 56
    move-result-object p1

    .line 57
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 58
    .line 59
    .line 60
    check-cast p1, Ljava/lang/Number;

    .line 61
    .line 62
    invoke-virtual {p1}, Ljava/lang/Number;->intValue()I

    .line 63
    .line 64
    .line 65
    move-result p1

    .line 66
    sub-int/2addr p0, p1

    .line 67
    return p0

    .line 68
    :cond_0
    invoke-virtual {p1}, Landroid/util/Range;->getLower()Ljava/lang/Comparable;

    .line 69
    .line 70
    .line 71
    move-result-object p1

    .line 72
    check-cast p1, Ljava/lang/Number;

    .line 73
    .line 74
    invoke-virtual {p1}, Ljava/lang/Number;->intValue()I

    .line 75
    .line 76
    .line 77
    move-result p1

    .line 78
    invoke-virtual {p0}, Landroid/util/Range;->getUpper()Ljava/lang/Comparable;

    .line 79
    .line 80
    .line 81
    move-result-object p0

    .line 82
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 83
    .line 84
    .line 85
    check-cast p0, Ljava/lang/Number;

    .line 86
    .line 87
    invoke-virtual {p0}, Ljava/lang/Number;->intValue()I

    .line 88
    .line 89
    .line 90
    move-result p0

    .line 91
    sub-int/2addr p1, p0

    .line 92
    return p1

    .line 93
    :cond_1
    const-string p0, "Ranges must not intersect"

    .line 94
    .line 95
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 96
    .line 97
    .line 98
    const/4 p0, 0x0

    .line 99
    return p0
.end method

.method public static h(Landroid/util/Range;)I
    .locals 1

    .line 1
    invoke-virtual {p0}, Landroid/util/Range;->getUpper()Ljava/lang/Comparable;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    check-cast v0, Ljava/lang/Number;

    .line 6
    .line 7
    invoke-virtual {v0}, Ljava/lang/Number;->intValue()I

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    invoke-virtual {p0}, Landroid/util/Range;->getLower()Ljava/lang/Comparable;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    check-cast p0, Ljava/lang/Number;

    .line 19
    .line 20
    invoke-virtual {p0}, Ljava/lang/Number;->intValue()I

    .line 21
    .line 22
    .line 23
    move-result p0

    .line 24
    sub-int/2addr v0, p0

    .line 25
    add-int/lit8 v0, v0, 0x1

    .line 26
    .line 27
    return v0
.end method

.method public static n(Landroid/util/Range;Landroid/util/Range;Z)Landroid/util/Range;
    .locals 2

    .line 1
    sget-object v0, Lqf;->h:Landroid/util/Range;

    .line 2
    .line 3
    invoke-static {p1, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    invoke-static {p0, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    if-eqz v1, :cond_0

    .line 14
    .line 15
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    return-object v0

    .line 19
    :cond_0
    invoke-static {p1, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 20
    .line 21
    .line 22
    move-result v1

    .line 23
    if-eqz v1, :cond_1

    .line 24
    .line 25
    return-object p0

    .line 26
    :cond_1
    invoke-static {p0, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 27
    .line 28
    .line 29
    move-result v0

    .line 30
    if-nez v0, :cond_3

    .line 31
    .line 32
    if-eqz p2, :cond_2

    .line 33
    .line 34
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 35
    .line 36
    .line 37
    move-result p1

    .line 38
    const-string p2, "All targetFrameRate should be the same if strict fps is required"

    .line 39
    .line 40
    invoke-static {p2, p1}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 41
    .line 42
    .line 43
    return-object p0

    .line 44
    :cond_2
    :try_start_0
    invoke-virtual {p1, p0}, Landroid/util/Range;->intersect(Landroid/util/Range;)Landroid/util/Range;

    .line 45
    .line 46
    .line 47
    move-result-object p0

    .line 48
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 49
    .line 50
    .line 51
    return-object p0

    .line 52
    :catch_0
    :cond_3
    return-object p1
.end method


# virtual methods
.method public final a(Lhs2;Ljava/util/ArrayList;Ljava/util/Map;Ljava/util/List;Ljava/util/List;)Z
    .locals 27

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
    const/4 v4, 0x2

    .line 8
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 9
    .line 10
    .line 11
    move-result-object v5

    .line 12
    iget-object v6, v1, Lhs2;->d:Le63;

    .line 13
    .line 14
    iget-boolean v7, v1, Lhs2;->h:Z

    .line 15
    .line 16
    iget-object v8, v0, Lis2;->l:Ljava/util/LinkedHashMap;

    .line 17
    .line 18
    invoke-interface {v8, v1}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 19
    .line 20
    .line 21
    move-result v9

    .line 22
    sget-object v10, Le63;->Z:Le63;

    .line 23
    .line 24
    sget-object v11, Le63;->a0:Le63;

    .line 25
    .line 26
    const-string v12, "Required value was null."

    .line 27
    .line 28
    if-eqz v9, :cond_0

    .line 29
    .line 30
    invoke-virtual {v8, v1}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object v8

    .line 34
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 35
    .line 36
    .line 37
    check-cast v8, Ljava/util/List;

    .line 38
    .line 39
    move-object/from16 v20, v5

    .line 40
    .line 41
    move/from16 v17, v7

    .line 42
    .line 43
    move-object/from16 v19, v10

    .line 44
    .line 45
    move-object/from16 v18, v12

    .line 46
    .line 47
    const/16 v16, 0x0

    .line 48
    .line 49
    goto/16 :goto_4

    .line 50
    .line 51
    :cond_0
    new-instance v9, Ljava/util/ArrayList;

    .line 52
    .line 53
    invoke-direct {v9}, Ljava/util/ArrayList;-><init>()V

    .line 54
    .line 55
    .line 56
    iget v15, v1, Lhs2;->a:I

    .line 57
    .line 58
    if-eqz v7, :cond_4

    .line 59
    .line 60
    sget-object v15, Lr21;->a:Lxt2;

    .line 61
    .line 62
    iget-object v15, v0, Lis2;->a:Lot;

    .line 63
    .line 64
    invoke-virtual {v15}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 65
    .line 66
    .line 67
    const/16 v16, 0x0

    .line 68
    .line 69
    new-instance v13, Ljava/util/ArrayList;

    .line 70
    .line 71
    invoke-direct {v13}, Ljava/util/ArrayList;-><init>()V

    .line 72
    .line 73
    .line 74
    sget v4, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 75
    .line 76
    const/16 v14, 0x23

    .line 77
    .line 78
    if-lt v4, v14, :cond_3

    .line 79
    .line 80
    invoke-static {}, Lb7;->u()Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 81
    .line 82
    .line 83
    move-result-object v4

    .line 84
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 85
    .line 86
    .line 87
    check-cast v15, Lio;

    .line 88
    .line 89
    invoke-virtual {v15, v4}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 90
    .line 91
    .line 92
    move-result-object v4

    .line 93
    if-eqz v4, :cond_2

    .line 94
    .line 95
    check-cast v4, Ljava/lang/Number;

    .line 96
    .line 97
    invoke-virtual {v4}, Ljava/lang/Number;->intValue()I

    .line 98
    .line 99
    .line 100
    move-result v4

    .line 101
    if-lt v4, v14, :cond_1

    .line 102
    .line 103
    if-eq v6, v10, :cond_1

    .line 104
    .line 105
    sget-object v14, Lr21;->a:Lxt2;

    .line 106
    .line 107
    invoke-virtual {v14}, Lxt2;->getValue()Ljava/lang/Object;

    .line 108
    .line 109
    .line 110
    move-result-object v14

    .line 111
    check-cast v14, Ljava/util/List;

    .line 112
    .line 113
    invoke-virtual {v13, v14}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 114
    .line 115
    .line 116
    :cond_1
    const/16 v14, 0x24

    .line 117
    .line 118
    if-lt v4, v14, :cond_3

    .line 119
    .line 120
    if-eq v6, v11, :cond_3

    .line 121
    .line 122
    sget-object v4, Lr21;->b:Lxt2;

    .line 123
    .line 124
    invoke-virtual {v4}, Lxt2;->getValue()Ljava/lang/Object;

    .line 125
    .line 126
    .line 127
    move-result-object v4

    .line 128
    check-cast v4, Ljava/util/List;

    .line 129
    .line 130
    invoke-virtual {v13, v4}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 131
    .line 132
    .line 133
    goto :goto_0

    .line 134
    :cond_2
    invoke-static {v12}, Lkk;->h(Ljava/lang/String;)V

    .line 135
    .line 136
    .line 137
    return v16

    .line 138
    :cond_3
    :goto_0
    invoke-virtual {v9, v13}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 139
    .line 140
    .line 141
    move-object/from16 v20, v5

    .line 142
    .line 143
    move/from16 v17, v7

    .line 144
    .line 145
    move-object/from16 v19, v10

    .line 146
    .line 147
    move-object/from16 v18, v12

    .line 148
    .line 149
    goto/16 :goto_2

    .line 150
    .line 151
    :cond_4
    const/16 v16, 0x0

    .line 152
    .line 153
    iget-boolean v4, v1, Lhs2;->e:Z

    .line 154
    .line 155
    if-eqz v4, :cond_6

    .line 156
    .line 157
    iget-object v4, v0, Lis2;->n:Ljava/util/ArrayList;

    .line 158
    .line 159
    invoke-virtual {v4}, Ljava/util/ArrayList;->isEmpty()Z

    .line 160
    .line 161
    .line 162
    move-result v13

    .line 163
    if-eqz v13, :cond_5

    .line 164
    .line 165
    sget-object v13, Lr21;->a:Lxt2;

    .line 166
    .line 167
    new-instance v13, Ljava/util/ArrayList;

    .line 168
    .line 169
    invoke-direct {v13}, Ljava/util/ArrayList;-><init>()V

    .line 170
    .line 171
    .line 172
    new-instance v14, Ljs2;

    .line 173
    .line 174
    invoke-direct {v14}, Ljs2;-><init>()V

    .line 175
    .line 176
    .line 177
    sget-object v17, Lns2;->e:Ljq2;

    .line 178
    .line 179
    move/from16 v17, v7

    .line 180
    .line 181
    sget-object v7, Lks2;->i0:Lks2;

    .line 182
    .line 183
    move-object/from16 v18, v12

    .line 184
    .line 185
    sget-object v12, Lns2;->e:Ljq2;

    .line 186
    .line 187
    move-object/from16 v19, v10

    .line 188
    .line 189
    sget-object v10, Lms2;->Z:Lms2;

    .line 190
    .line 191
    move-object/from16 v20, v5

    .line 192
    .line 193
    invoke-static {v10, v7, v12}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 194
    .line 195
    .line 196
    move-result-object v5

    .line 197
    invoke-virtual {v14, v5}, Ljs2;->a(Lns2;)V

    .line 198
    .line 199
    .line 200
    invoke-virtual {v13, v14}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 201
    .line 202
    .line 203
    new-instance v5, Ljs2;

    .line 204
    .line 205
    invoke-direct {v5}, Ljs2;-><init>()V

    .line 206
    .line 207
    .line 208
    sget-object v14, Lms2;->W:Lms2;

    .line 209
    .line 210
    sget-object v3, Lks2;->b0:Lks2;

    .line 211
    .line 212
    invoke-static {v14, v3, v12}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 213
    .line 214
    .line 215
    move-result-object v3

    .line 216
    invoke-virtual {v5, v3}, Ljs2;->a(Lns2;)V

    .line 217
    .line 218
    .line 219
    invoke-static {v10, v7, v12}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 220
    .line 221
    .line 222
    move-result-object v3

    .line 223
    invoke-virtual {v5, v3}, Ljs2;->a(Lns2;)V

    .line 224
    .line 225
    .line 226
    invoke-virtual {v13, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 227
    .line 228
    .line 229
    invoke-virtual {v4, v13}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 230
    .line 231
    .line 232
    goto :goto_1

    .line 233
    :cond_5
    move-object/from16 v20, v5

    .line 234
    .line 235
    move/from16 v17, v7

    .line 236
    .line 237
    move-object/from16 v19, v10

    .line 238
    .line 239
    move-object/from16 v18, v12

    .line 240
    .line 241
    :goto_1
    if-nez v15, :cond_d

    .line 242
    .line 243
    invoke-virtual {v9, v4}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 244
    .line 245
    .line 246
    goto/16 :goto_2

    .line 247
    .line 248
    :cond_6
    move-object/from16 v20, v5

    .line 249
    .line 250
    move/from16 v17, v7

    .line 251
    .line 252
    move-object/from16 v19, v10

    .line 253
    .line 254
    move-object/from16 v18, v12

    .line 255
    .line 256
    iget-boolean v3, v1, Lhs2;->f:Z

    .line 257
    .line 258
    if-eqz v3, :cond_8

    .line 259
    .line 260
    iget-object v3, v0, Lis2;->k:Ljava/util/ArrayList;

    .line 261
    .line 262
    invoke-virtual {v3}, Ljava/util/ArrayList;->isEmpty()Z

    .line 263
    .line 264
    .line 265
    move-result v4

    .line 266
    if-eqz v4, :cond_7

    .line 267
    .line 268
    iget-object v4, v0, Lis2;->C:Lp31;

    .line 269
    .line 270
    iget-object v5, v4, Lp31;->b:Lxt2;

    .line 271
    .line 272
    invoke-virtual {v5}, Lxt2;->getValue()Ljava/lang/Object;

    .line 273
    .line 274
    .line 275
    move-result-object v5

    .line 276
    check-cast v5, Ljava/lang/Boolean;

    .line 277
    .line 278
    invoke-virtual {v5}, Ljava/lang/Boolean;->booleanValue()Z

    .line 279
    .line 280
    .line 281
    move-result v5

    .line 282
    if-eqz v5, :cond_7

    .line 283
    .line 284
    invoke-virtual {v3}, Ljava/util/ArrayList;->clear()V

    .line 285
    .line 286
    .line 287
    iget-object v4, v4, Lp31;->c:Lxt2;

    .line 288
    .line 289
    invoke-virtual {v4}, Lxt2;->getValue()Ljava/lang/Object;

    .line 290
    .line 291
    .line 292
    move-result-object v4

    .line 293
    move-object/from16 v22, v4

    .line 294
    .line 295
    check-cast v22, Landroid/util/Size;

    .line 296
    .line 297
    if-eqz v22, :cond_7

    .line 298
    .line 299
    const/16 v4, 0x22

    .line 300
    .line 301
    invoke-virtual {v0, v4}, Lis2;->m(I)Lwf;

    .line 302
    .line 303
    .line 304
    move-result-object v23

    .line 305
    sget-object v4, Lr21;->a:Lxt2;

    .line 306
    .line 307
    new-instance v4, Ljava/util/ArrayList;

    .line 308
    .line 309
    invoke-direct {v4}, Ljava/util/ArrayList;-><init>()V

    .line 310
    .line 311
    .line 312
    sget-object v5, Lns2;->e:Ljq2;

    .line 313
    .line 314
    sget-object v25, Lls2;->X:Lls2;

    .line 315
    .line 316
    sget-object v26, Lns2;->e:Ljq2;

    .line 317
    .line 318
    const/16 v21, 0x22

    .line 319
    .line 320
    const/16 v24, 0x0

    .line 321
    .line 322
    invoke-static/range {v21 .. v26}, La24;->j(ILandroid/util/Size;Lwf;ILls2;Ljq2;)Lns2;

    .line 323
    .line 324
    .line 325
    move-result-object v5

    .line 326
    new-instance v7, Ljs2;

    .line 327
    .line 328
    invoke-direct {v7}, Ljs2;-><init>()V

    .line 329
    .line 330
    .line 331
    invoke-virtual {v7, v5}, Ljs2;->a(Lns2;)V

    .line 332
    .line 333
    .line 334
    invoke-virtual {v4, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 335
    .line 336
    .line 337
    new-instance v7, Ljs2;

    .line 338
    .line 339
    invoke-direct {v7}, Ljs2;-><init>()V

    .line 340
    .line 341
    .line 342
    invoke-virtual {v7, v5}, Ljs2;->a(Lns2;)V

    .line 343
    .line 344
    .line 345
    invoke-virtual {v7, v5}, Ljs2;->a(Lns2;)V

    .line 346
    .line 347
    .line 348
    invoke-virtual {v4, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 349
    .line 350
    .line 351
    invoke-virtual {v3, v4}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 352
    .line 353
    .line 354
    :cond_7
    invoke-virtual {v9, v3}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 355
    .line 356
    .line 357
    goto :goto_2

    .line 358
    :cond_8
    iget-byte v3, v1, Lhs2;->b:B

    .line 359
    .line 360
    const/16 v4, 0x8

    .line 361
    .line 362
    if-ne v3, v4, :cond_c

    .line 363
    .line 364
    const/4 v4, 0x1

    .line 365
    if-eq v15, v4, :cond_b

    .line 366
    .line 367
    iget-object v3, v0, Lis2;->g:Ljava/util/ArrayList;

    .line 368
    .line 369
    const/4 v4, 0x2

    .line 370
    if-eq v15, v4, :cond_a

    .line 371
    .line 372
    if-ne v6, v11, :cond_9

    .line 373
    .line 374
    iget-object v3, v0, Lis2;->j:Ljava/util/ArrayList;

    .line 375
    .line 376
    :cond_9
    invoke-virtual {v9, v3}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 377
    .line 378
    .line 379
    goto :goto_2

    .line 380
    :cond_a
    iget-object v4, v0, Lis2;->i:Ljava/util/ArrayList;

    .line 381
    .line 382
    invoke-virtual {v9, v4}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 383
    .line 384
    .line 385
    invoke-virtual {v9, v3}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 386
    .line 387
    .line 388
    goto :goto_2

    .line 389
    :cond_b
    iget-object v3, v0, Lis2;->f:Ljava/util/ArrayList;

    .line 390
    .line 391
    goto :goto_3

    .line 392
    :cond_c
    const/16 v4, 0xa

    .line 393
    .line 394
    if-ne v3, v4, :cond_d

    .line 395
    .line 396
    if-nez v15, :cond_d

    .line 397
    .line 398
    iget-object v3, v0, Lis2;->m:Ljava/util/ArrayList;

    .line 399
    .line 400
    invoke-virtual {v9, v3}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 401
    .line 402
    .line 403
    :cond_d
    :goto_2
    move-object v3, v9

    .line 404
    :goto_3
    invoke-interface {v8, v1, v3}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 405
    .line 406
    .line 407
    move-object v8, v3

    .line 408
    :goto_4
    if-eqz v8, :cond_e

    .line 409
    .line 410
    invoke-interface {v8}, Ljava/util/Collection;->isEmpty()Z

    .line 411
    .line 412
    .line 413
    move-result v3

    .line 414
    if-nez v3, :cond_10

    .line 415
    .line 416
    :cond_e
    invoke-interface {v8}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 417
    .line 418
    .line 419
    move-result-object v3

    .line 420
    :cond_f
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 421
    .line 422
    .line 423
    move-result v4

    .line 424
    if-eqz v4, :cond_10

    .line 425
    .line 426
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 427
    .line 428
    .line 429
    move-result-object v4

    .line 430
    check-cast v4, Ljs2;

    .line 431
    .line 432
    invoke-virtual {v4, v2}, Ljs2;->c(Ljava/util/ArrayList;)Ljava/util/List;

    .line 433
    .line 434
    .line 435
    move-result-object v4

    .line 436
    if-eqz v4, :cond_f

    .line 437
    .line 438
    const/4 v4, 0x1

    .line 439
    goto :goto_5

    .line 440
    :cond_10
    move/from16 v4, v16

    .line 441
    .line 442
    :goto_5
    if-eqz v4, :cond_21

    .line 443
    .line 444
    if-eqz v17, :cond_21

    .line 445
    .line 446
    new-instance v3, Lkk2;

    .line 447
    .line 448
    invoke-direct {v3}, Lkk2;-><init>()V

    .line 449
    .line 450
    .line 451
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    .line 452
    .line 453
    .line 454
    move-result v4

    .line 455
    move/from16 v5, v16

    .line 456
    .line 457
    move v7, v5

    .line 458
    :goto_6
    if-ge v7, v4, :cond_1f

    .line 459
    .line 460
    invoke-virtual {v2, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 461
    .line 462
    .line 463
    move-result-object v8

    .line 464
    add-int/lit8 v7, v7, 0x1

    .line 465
    .line 466
    add-int/lit8 v9, v5, 0x1

    .line 467
    .line 468
    if-ltz v5, :cond_1e

    .line 469
    .line 470
    check-cast v8, Lns2;

    .line 471
    .line 472
    iget v12, v8, Lns2;->d:I

    .line 473
    .line 474
    invoke-virtual {v0, v12}, Lis2;->m(I)Lwf;

    .line 475
    .line 476
    .line 477
    move-result-object v12

    .line 478
    iget-object v13, v12, Lwf;->f:Ljava/util/LinkedHashMap;

    .line 479
    .line 480
    iget v14, v8, Lns2;->d:I

    .line 481
    .line 482
    iget-object v15, v8, Lns2;->b:Lks2;

    .line 483
    .line 484
    invoke-virtual {v15}, Ljava/lang/Enum;->ordinal()I

    .line 485
    .line 486
    .line 487
    move-result v10

    .line 488
    move/from16 v21, v4

    .line 489
    .line 490
    const/4 v4, 0x3

    .line 491
    if-eq v10, v4, :cond_11

    .line 492
    .line 493
    packed-switch v10, :pswitch_data_0

    .line 494
    .line 495
    .line 496
    iget-object v10, v15, Lks2;->X:Landroid/util/Size;

    .line 497
    .line 498
    goto :goto_7

    .line 499
    :pswitch_0
    const-string v0, "Not supported config size"

    .line 500
    .line 501
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 502
    .line 503
    .line 504
    return v16

    .line 505
    :pswitch_1
    iget-object v10, v12, Lwf;->i:Ljava/util/LinkedHashMap;

    .line 506
    .line 507
    invoke-static {v14}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 508
    .line 509
    .line 510
    move-result-object v12

    .line 511
    invoke-virtual {v10, v12}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 512
    .line 513
    .line 514
    move-result-object v10

    .line 515
    check-cast v10, Landroid/util/Size;

    .line 516
    .line 517
    goto :goto_7

    .line 518
    :pswitch_2
    invoke-static {v14}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 519
    .line 520
    .line 521
    move-result-object v10

    .line 522
    invoke-virtual {v13, v10}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 523
    .line 524
    .line 525
    move-result-object v10

    .line 526
    check-cast v10, Landroid/util/Size;

    .line 527
    .line 528
    goto :goto_7

    .line 529
    :pswitch_3
    invoke-static {v14}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 530
    .line 531
    .line 532
    move-result-object v10

    .line 533
    invoke-virtual {v13, v10}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 534
    .line 535
    .line 536
    move-result-object v10

    .line 537
    check-cast v10, Landroid/util/Size;

    .line 538
    .line 539
    goto :goto_7

    .line 540
    :pswitch_4
    invoke-static {v14}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 541
    .line 542
    .line 543
    move-result-object v10

    .line 544
    invoke-virtual {v13, v10}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 545
    .line 546
    .line 547
    move-result-object v10

    .line 548
    check-cast v10, Landroid/util/Size;

    .line 549
    .line 550
    goto :goto_7

    .line 551
    :pswitch_5
    iget-object v10, v12, Lwf;->e:Landroid/util/Size;

    .line 552
    .line 553
    goto :goto_7

    .line 554
    :cond_11
    iget-object v10, v12, Lwf;->c:Landroid/util/Size;

    .line 555
    .line 556
    :goto_7
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 557
    .line 558
    .line 559
    move-object/from16 v12, p5

    .line 560
    .line 561
    invoke-interface {v12, v5}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 562
    .line 563
    .line 564
    move-result-object v5

    .line 565
    check-cast v5, Ljava/lang/Number;

    .line 566
    .line 567
    invoke-virtual {v5}, Ljava/lang/Number;->intValue()I

    .line 568
    .line 569
    .line 570
    move-result v5

    .line 571
    move-object/from16 v13, p4

    .line 572
    .line 573
    invoke-interface {v13, v5}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 574
    .line 575
    .line 576
    move-result-object v5

    .line 577
    check-cast v5, Lm33;

    .line 578
    .line 579
    move-object/from16 v14, p3

    .line 580
    .line 581
    invoke-interface {v14, v8}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 582
    .line 583
    .line 584
    move-result-object v15

    .line 585
    if-eqz v15, :cond_1d

    .line 586
    .line 587
    check-cast v15, Lzi0;

    .line 588
    .line 589
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 590
    .line 591
    .line 592
    invoke-interface {v5}, Lpc1;->q()I

    .line 593
    .line 594
    .line 595
    move-result v4

    .line 596
    move/from16 v23, v7

    .line 597
    .line 598
    new-instance v7, Lsq0;

    .line 599
    .line 600
    invoke-direct {v7, v4, v10}, Lzc0;-><init>(ILandroid/util/Size;)V

    .line 601
    .line 602
    .line 603
    sget-object v4, Lz33;->X:Ljb0;

    .line 604
    .line 605
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 606
    .line 607
    .line 608
    invoke-interface {v5}, Lm33;->w()Lo33;

    .line 609
    .line 610
    .line 611
    move-result-object v4

    .line 612
    invoke-virtual {v4}, Ljava/lang/Enum;->ordinal()I

    .line 613
    .line 614
    .line 615
    move-result v4

    .line 616
    move/from16 v24, v9

    .line 617
    .line 618
    if-eqz v4, :cond_16

    .line 619
    .line 620
    const/4 v9, 0x1

    .line 621
    if-eq v4, v9, :cond_15

    .line 622
    .line 623
    const/4 v9, 0x2

    .line 624
    if-eq v4, v9, :cond_14

    .line 625
    .line 626
    const/4 v9, 0x3

    .line 627
    if-eq v4, v9, :cond_13

    .line 628
    .line 629
    const/4 v9, 0x4

    .line 630
    if-eq v4, v9, :cond_12

    .line 631
    .line 632
    sget-object v4, Lz33;->d0:Lz33;

    .line 633
    .line 634
    goto :goto_8

    .line 635
    :cond_12
    sget-object v4, Lz33;->c0:Lz33;

    .line 636
    .line 637
    goto :goto_8

    .line 638
    :cond_13
    sget-object v4, Lz33;->b0:Lz33;

    .line 639
    .line 640
    goto :goto_8

    .line 641
    :cond_14
    sget-object v4, Lz33;->a0:Lz33;

    .line 642
    .line 643
    goto :goto_8

    .line 644
    :cond_15
    sget-object v4, Lz33;->Y:Lz33;

    .line 645
    .line 646
    goto :goto_8

    .line 647
    :cond_16
    sget-object v4, Lz33;->Z:Lz33;

    .line 648
    .line 649
    :goto_8
    iget-object v4, v4, Lz33;->W:Ljava/lang/Class;

    .line 650
    .line 651
    if-eqz v4, :cond_17

    .line 652
    .line 653
    iput-object v4, v7, Lzc0;->j:Ljava/lang/Class;

    .line 654
    .line 655
    :cond_17
    invoke-static {v5, v10}, Lhk2;->c(Lm33;Landroid/util/Size;)Lhk2;

    .line 656
    .line 657
    .line 658
    move-result-object v4

    .line 659
    iget-object v9, v4, Lgk2;->b:Lhx;

    .line 660
    .line 661
    const/4 v10, -0x1

    .line 662
    const/4 v12, 0x0

    .line 663
    invoke-virtual {v4, v7, v15, v12, v10}, Lhk2;->a(Lzc0;Lzi0;Ljava/lang/String;I)V

    .line 664
    .line 665
    .line 666
    iget-object v7, v1, Lhs2;->i:Landroid/util/Range;

    .line 667
    .line 668
    sget-object v10, Lqf;->h:Landroid/util/Range;

    .line 669
    .line 670
    invoke-virtual {v7, v10}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 671
    .line 672
    .line 673
    move-result v10

    .line 674
    if-nez v10, :cond_18

    .line 675
    .line 676
    move-object v10, v7

    .line 677
    goto :goto_9

    .line 678
    :cond_18
    const/4 v10, 0x0

    .line 679
    :goto_9
    if-nez v10, :cond_19

    .line 680
    .line 681
    sget-object v10, Lxv0;->d:Landroid/util/Range;

    .line 682
    .line 683
    :cond_19
    sget-object v7, Lix;->h:Lce;

    .line 684
    .line 685
    invoke-virtual {v9, v7, v10}, Lhx;->d(Lce;Ljava/lang/Object;)V

    .line 686
    .line 687
    .line 688
    if-ne v6, v11, :cond_1a

    .line 689
    .line 690
    sget-object v7, Lm33;->Q:Lce;

    .line 691
    .line 692
    move-object/from16 v10, v20

    .line 693
    .line 694
    invoke-virtual {v9, v7, v10}, Lhx;->d(Lce;Ljava/lang/Object;)V

    .line 695
    .line 696
    .line 697
    move-object/from16 v7, v19

    .line 698
    .line 699
    goto :goto_a

    .line 700
    :cond_1a
    move-object/from16 v7, v19

    .line 701
    .line 702
    move-object/from16 v10, v20

    .line 703
    .line 704
    if-ne v6, v7, :cond_1b

    .line 705
    .line 706
    sget-object v12, Lm33;->R:Lce;

    .line 707
    .line 708
    invoke-virtual {v9, v12, v10}, Lhx;->d(Lce;Ljava/lang/Object;)V

    .line 709
    .line 710
    .line 711
    :cond_1b
    :goto_a
    invoke-virtual {v4}, Lhk2;->b()Llk2;

    .line 712
    .line 713
    .line 714
    move-result-object v4

    .line 715
    invoke-virtual {v3, v4}, Lkk2;->a(Llk2;)V

    .line 716
    .line 717
    .line 718
    invoke-virtual {v3}, Lkk2;->c()Z

    .line 719
    .line 720
    .line 721
    move-result v4

    .line 722
    iget-boolean v9, v3, Lkk2;->m:Z

    .line 723
    .line 724
    if-nez v9, :cond_1c

    .line 725
    .line 726
    const-string v9, "Template is not set"

    .line 727
    .line 728
    goto :goto_b

    .line 729
    :cond_1c
    iget-object v9, v3, Lkk2;->l:Ljava/lang/StringBuilder;

    .line 730
    .line 731
    invoke-virtual {v9}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 732
    .line 733
    .line 734
    move-result-object v9

    .line 735
    :goto_b
    new-instance v12, Ljava/lang/StringBuilder;

    .line 736
    .line 737
    const-string v15, "Cannot create a combined SessionConfig for feature combo after adding "

    .line 738
    .line 739
    invoke-direct {v12, v15}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 740
    .line 741
    .line 742
    invoke-virtual {v12, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 743
    .line 744
    .line 745
    const-string v5, " with "

    .line 746
    .line 747
    invoke-virtual {v12, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 748
    .line 749
    .line 750
    invoke-virtual {v12, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 751
    .line 752
    .line 753
    const-string v5, " due to ["

    .line 754
    .line 755
    invoke-virtual {v12, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 756
    .line 757
    .line 758
    invoke-virtual {v12, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 759
    .line 760
    .line 761
    const-string v5, "]; surfaceConfigList = "

    .line 762
    .line 763
    invoke-virtual {v12, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 764
    .line 765
    .line 766
    invoke-virtual {v12, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 767
    .line 768
    .line 769
    const-string v5, ", featureSettings = "

    .line 770
    .line 771
    invoke-virtual {v12, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 772
    .line 773
    .line 774
    invoke-virtual {v12, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 775
    .line 776
    .line 777
    const-string v5, ", newUseCaseConfigs = "

    .line 778
    .line 779
    invoke-virtual {v12, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 780
    .line 781
    .line 782
    invoke-virtual {v12, v13}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 783
    .line 784
    .line 785
    invoke-virtual {v12}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 786
    .line 787
    .line 788
    move-result-object v5

    .line 789
    invoke-static {v5, v4}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 790
    .line 791
    .line 792
    move-object/from16 v19, v7

    .line 793
    .line 794
    move-object/from16 v20, v10

    .line 795
    .line 796
    move/from16 v4, v21

    .line 797
    .line 798
    move/from16 v7, v23

    .line 799
    .line 800
    move/from16 v5, v24

    .line 801
    .line 802
    goto/16 :goto_6

    .line 803
    .line 804
    :cond_1d
    invoke-static/range {v18 .. v18}, Lkk;->h(Ljava/lang/String;)V

    .line 805
    .line 806
    .line 807
    return v16

    .line 808
    :cond_1e
    invoke-static {}, Lq20;->l()V

    .line 809
    .line 810
    .line 811
    const/16 v17, 0x0

    .line 812
    .line 813
    throw v17

    .line 814
    :cond_1f
    invoke-virtual {v3}, Lkk2;->b()Llk2;

    .line 815
    .line 816
    .line 817
    move-result-object v1

    .line 818
    iget-object v0, v0, Lis2;->c:Ltq0;

    .line 819
    .line 820
    invoke-interface {v0, v1}, Ltq0;->B(Llk2;)Z

    .line 821
    .line 822
    .line 823
    move-result v0

    .line 824
    invoke-virtual {v1}, Llk2;->b()Ljava/util/List;

    .line 825
    .line 826
    .line 827
    move-result-object v1

    .line 828
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 829
    .line 830
    .line 831
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 832
    .line 833
    .line 834
    move-result-object v1

    .line 835
    :goto_c
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 836
    .line 837
    .line 838
    move-result v2

    .line 839
    if-eqz v2, :cond_20

    .line 840
    .line 841
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 842
    .line 843
    .line 844
    move-result-object v2

    .line 845
    check-cast v2, Lzc0;

    .line 846
    .line 847
    invoke-virtual {v2}, Lzc0;->a()V

    .line 848
    .line 849
    .line 850
    goto :goto_c

    .line 851
    :cond_20
    return v0

    .line 852
    :cond_21
    return v4

    .line 853
    :pswitch_data_0
    .packed-switch 0x9
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final b()V
    .locals 11

    .line 1
    iget-object v0, p0, Lis2;->y:Lkg0;

    .line 2
    .line 3
    invoke-virtual {v0}, Lkg0;->c()Landroid/util/Size;

    .line 4
    .line 5
    .line 6
    move-result-object v4

    .line 7
    :try_start_0
    iget-object v0, p0, Lis2;->d:Ljava/lang/String;

    .line 8
    .line 9
    invoke-static {v0}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I

    .line 10
    .line 11
    .line 12
    invoke-virtual {p0}, Lis2;->i()Landroid/util/Size;

    .line 13
    .line 14
    .line 15
    move-result-object v0
    :try_end_0
    .catch Ljava/lang/NumberFormatException; {:try_start_0 .. :try_end_0} :catch_0

    .line 16
    if-nez v0, :cond_4

    .line 17
    .line 18
    :catch_0
    iget-object v0, p0, Lis2;->x:Lup2;

    .line 19
    .line 20
    iget-object v0, v0, Lup2;->g:Lcg2;

    .line 21
    .line 22
    iget-object v0, v0, Lcg2;->X:Ljava/lang/Object;

    .line 23
    .line 24
    check-cast v0, Landroid/hardware/camera2/params/StreamConfigurationMap;

    .line 25
    .line 26
    const/4 v1, 0x0

    .line 27
    if-eqz v0, :cond_0

    .line 28
    .line 29
    :try_start_1
    const-class v2, Landroid/media/MediaRecorder;

    .line 30
    .line 31
    invoke-virtual {v0, v2}, Landroid/hardware/camera2/params/StreamConfigurationMap;->getOutputSizes(Ljava/lang/Class;)[Landroid/util/Size;

    .line 32
    .line 33
    .line 34
    move-result-object v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 35
    goto :goto_0

    .line 36
    :catchall_0
    move-exception v0

    .line 37
    new-instance v2, Lye2;

    .line 38
    .line 39
    invoke-direct {v2, v0}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 40
    .line 41
    .line 42
    goto :goto_1

    .line 43
    :cond_0
    move-object v0, v1

    .line 44
    :goto_0
    move-object v2, v0

    .line 45
    :goto_1
    nop

    .line 46
    instance-of v0, v2, Lye2;

    .line 47
    .line 48
    if-eqz v0, :cond_1

    .line 49
    .line 50
    move-object v2, v1

    .line 51
    :cond_1
    check-cast v2, [Landroid/util/Size;

    .line 52
    .line 53
    if-eqz v2, :cond_3

    .line 54
    .line 55
    new-instance v0, Lo30;

    .line 56
    .line 57
    const/4 v3, 0x1

    .line 58
    invoke-direct {v0, v3}, Lo30;-><init>(Z)V

    .line 59
    .line 60
    .line 61
    invoke-static {v2, v0}, Ljava/util/Arrays;->sort([Ljava/lang/Object;Ljava/util/Comparator;)V

    .line 62
    .line 63
    .line 64
    array-length v0, v2

    .line 65
    const/4 v3, 0x0

    .line 66
    :goto_2
    if-ge v3, v0, :cond_3

    .line 67
    .line 68
    aget-object v5, v2, v3

    .line 69
    .line 70
    invoke-virtual {v5}, Landroid/util/Size;->getWidth()I

    .line 71
    .line 72
    .line 73
    move-result v6

    .line 74
    sget-object v7, Ldn2;->f:Landroid/util/Size;

    .line 75
    .line 76
    invoke-virtual {v7}, Landroid/util/Size;->getWidth()I

    .line 77
    .line 78
    .line 79
    move-result v8

    .line 80
    if-gt v6, v8, :cond_2

    .line 81
    .line 82
    invoke-virtual {v5}, Landroid/util/Size;->getHeight()I

    .line 83
    .line 84
    .line 85
    move-result v6

    .line 86
    invoke-virtual {v7}, Landroid/util/Size;->getHeight()I

    .line 87
    .line 88
    .line 89
    move-result v7

    .line 90
    if-gt v6, v7, :cond_2

    .line 91
    .line 92
    move-object v0, v5

    .line 93
    goto :goto_3

    .line 94
    :cond_2
    add-int/lit8 v3, v3, 0x1

    .line 95
    .line 96
    goto :goto_2

    .line 97
    :cond_3
    move-object v0, v1

    .line 98
    :goto_3
    if-eqz v0, :cond_5

    .line 99
    .line 100
    :cond_4
    :goto_4
    move-object v6, v0

    .line 101
    goto :goto_5

    .line 102
    :cond_5
    sget-object v0, Ldn2;->d:Landroid/util/Size;

    .line 103
    .line 104
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 105
    .line 106
    .line 107
    goto :goto_4

    .line 108
    :goto_5
    sget-object v2, Ldn2;->c:Landroid/util/Size;

    .line 109
    .line 110
    new-instance v3, Ljava/util/LinkedHashMap;

    .line 111
    .line 112
    invoke-direct {v3}, Ljava/util/LinkedHashMap;-><init>()V

    .line 113
    .line 114
    .line 115
    new-instance v5, Ljava/util/LinkedHashMap;

    .line 116
    .line 117
    invoke-direct {v5}, Ljava/util/LinkedHashMap;-><init>()V

    .line 118
    .line 119
    .line 120
    new-instance v7, Ljava/util/LinkedHashMap;

    .line 121
    .line 122
    invoke-direct {v7}, Ljava/util/LinkedHashMap;-><init>()V

    .line 123
    .line 124
    .line 125
    new-instance v8, Ljava/util/LinkedHashMap;

    .line 126
    .line 127
    invoke-direct {v8}, Ljava/util/LinkedHashMap;-><init>()V

    .line 128
    .line 129
    .line 130
    new-instance v9, Ljava/util/LinkedHashMap;

    .line 131
    .line 132
    invoke-direct {v9}, Ljava/util/LinkedHashMap;-><init>()V

    .line 133
    .line 134
    .line 135
    new-instance v10, Ljava/util/LinkedHashMap;

    .line 136
    .line 137
    invoke-direct {v10}, Ljava/util/LinkedHashMap;-><init>()V

    .line 138
    .line 139
    .line 140
    new-instance v1, Lwf;

    .line 141
    .line 142
    invoke-direct/range {v1 .. v10}, Lwf;-><init>(Landroid/util/Size;Ljava/util/LinkedHashMap;Landroid/util/Size;Ljava/util/LinkedHashMap;Landroid/util/Size;Ljava/util/LinkedHashMap;Ljava/util/LinkedHashMap;Ljava/util/LinkedHashMap;Ljava/util/LinkedHashMap;)V

    .line 143
    .line 144
    .line 145
    iput-object v1, p0, Lis2;->v:Lwf;

    .line 146
    .line 147
    return-void
.end method

.method public final d(ILandroid/util/Size;ZI)I
    .locals 6

    .line 1
    const/4 v0, 0x0

    .line 2
    if-eqz p3, :cond_6

    .line 3
    .line 4
    const/16 p3, 0x22

    .line 5
    .line 6
    if-ne p1, p3, :cond_5

    .line 7
    .line 8
    iget-object p0, p0, Lis2;->C:Lp31;

    .line 9
    .line 10
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual {p0, p2}, Lp31;->c(Landroid/util/Size;)Ljava/util/List;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    invoke-interface {p0}, Ljava/util/Collection;->isEmpty()Z

    .line 21
    .line 22
    .line 23
    move-result p1

    .line 24
    if-eqz p1, :cond_0

    .line 25
    .line 26
    const/4 p0, 0x0

    .line 27
    :cond_0
    if-nez p0, :cond_1

    .line 28
    .line 29
    new-instance p0, Ljava/lang/StringBuilder;

    .line 30
    .line 31
    const-string p1, "No supported high speed  fps for "

    .line 32
    .line 33
    invoke-direct {p0, p1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    invoke-virtual {p0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    const-string p1, "HighSpeedResolver"

    .line 44
    .line 45
    invoke-static {p1, p0}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 46
    .line 47
    .line 48
    goto/16 :goto_2

    .line 49
    .line 50
    :cond_1
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 51
    .line 52
    .line 53
    move-result-object p0

    .line 54
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 55
    .line 56
    .line 57
    move-result p1

    .line 58
    if-eqz p1, :cond_4

    .line 59
    .line 60
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 61
    .line 62
    .line 63
    move-result-object p1

    .line 64
    check-cast p1, Landroid/util/Range;

    .line 65
    .line 66
    invoke-virtual {p1}, Landroid/util/Range;->getUpper()Ljava/lang/Comparable;

    .line 67
    .line 68
    .line 69
    move-result-object p1

    .line 70
    check-cast p1, Ljava/lang/Integer;

    .line 71
    .line 72
    :cond_2
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 73
    .line 74
    .line 75
    move-result p2

    .line 76
    if-eqz p2, :cond_3

    .line 77
    .line 78
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 79
    .line 80
    .line 81
    move-result-object p2

    .line 82
    check-cast p2, Landroid/util/Range;

    .line 83
    .line 84
    invoke-virtual {p2}, Landroid/util/Range;->getUpper()Ljava/lang/Comparable;

    .line 85
    .line 86
    .line 87
    move-result-object p2

    .line 88
    check-cast p2, Ljava/lang/Integer;

    .line 89
    .line 90
    invoke-virtual {p1, p2}, Ljava/lang/Integer;->compareTo(Ljava/lang/Object;)I

    .line 91
    .line 92
    .line 93
    move-result p3

    .line 94
    if-gez p3, :cond_2

    .line 95
    .line 96
    move-object p1, p2

    .line 97
    goto :goto_0

    .line 98
    :cond_3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 99
    .line 100
    .line 101
    invoke-virtual {p1}, Ljava/lang/Number;->intValue()I

    .line 102
    .line 103
    .line 104
    move-result v0

    .line 105
    goto/16 :goto_2

    .line 106
    .line 107
    :cond_4
    invoke-static {}, Lw41;->i()V

    .line 108
    .line 109
    .line 110
    return v0

    .line 111
    :cond_5
    const-string p0, "Check failed."

    .line 112
    .line 113
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 114
    .line 115
    .line 116
    return v0

    .line 117
    :cond_6
    invoke-virtual {p0}, Lis2;->j()Lup2;

    .line 118
    .line 119
    .line 120
    move-result-object p3

    .line 121
    const-string v1, "CXCP"

    .line 122
    .line 123
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 124
    .line 125
    .line 126
    const-wide/16 v2, 0x0

    .line 127
    .line 128
    :try_start_0
    iget-object p3, p3, Lup2;->g:Lcg2;

    .line 129
    .line 130
    invoke-virtual {p3, p1, p2}, Lcg2;->J(ILandroid/util/Size;)J

    .line 131
    .line 132
    .line 133
    move-result-wide v4
    :try_end_0
    .catch Ljava/lang/RuntimeException; {:try_start_0 .. :try_end_0} :catch_0

    .line 134
    goto :goto_1

    .line 135
    :catch_0
    move-exception p3

    .line 136
    invoke-static {}, Lzi3;->j()Z

    .line 137
    .line 138
    .line 139
    move-result v4

    .line 140
    if-eqz v4, :cond_7

    .line 141
    .line 142
    new-instance v4, Ljava/lang/StringBuilder;

    .line 143
    .line 144
    const-string v5, "Unable to get min frame duration for format = "

    .line 145
    .line 146
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 147
    .line 148
    .line 149
    invoke-virtual {v4, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 150
    .line 151
    .line 152
    const-string v5, " and size = "

    .line 153
    .line 154
    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 155
    .line 156
    .line 157
    invoke-virtual {v4, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 158
    .line 159
    .line 160
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 161
    .line 162
    .line 163
    move-result-object v4

    .line 164
    invoke-static {v1, v4, p3}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 165
    .line 166
    .line 167
    :cond_7
    move-wide v4, v2

    .line 168
    :goto_1
    cmp-long p3, v4, v2

    .line 169
    .line 170
    if-gtz p3, :cond_9

    .line 171
    .line 172
    iget-boolean p0, p0, Lis2;->u:Z

    .line 173
    .line 174
    if-eqz p0, :cond_8

    .line 175
    .line 176
    invoke-static {}, Lzi3;->j()Z

    .line 177
    .line 178
    .line 179
    move-result p0

    .line 180
    if-eqz p0, :cond_a

    .line 181
    .line 182
    new-instance p0, Ljava/lang/StringBuilder;

    .line 183
    .line 184
    const-string p3, "minFrameDuration: "

    .line 185
    .line 186
    invoke-direct {p0, p3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 187
    .line 188
    .line 189
    invoke-virtual {p0, v4, v5}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 190
    .line 191
    .line 192
    const-string p3, " is invalid for imageFormat = "

    .line 193
    .line 194
    invoke-virtual {p0, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 195
    .line 196
    .line 197
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 198
    .line 199
    .line 200
    const-string p1, ", size = "

    .line 201
    .line 202
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 203
    .line 204
    .line 205
    invoke-virtual {p0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 206
    .line 207
    .line 208
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 209
    .line 210
    .line 211
    move-result-object p0

    .line 212
    invoke-static {v1, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 213
    .line 214
    .line 215
    goto :goto_2

    .line 216
    :cond_8
    const v0, 0x7fffffff

    .line 217
    .line 218
    .line 219
    goto :goto_2

    .line 220
    :cond_9
    const-wide p0, 0x41cdcd6500000000L    # 1.0E9

    .line 221
    .line 222
    .line 223
    .line 224
    .line 225
    long-to-double p2, v4

    .line 226
    div-double/2addr p0, p2

    .line 227
    const-wide/high16 p2, 0x3fe0000000000000L    # 0.5

    .line 228
    .line 229
    add-double/2addr p0, p2

    .line 230
    double-to-int v0, p0

    .line 231
    :cond_a
    :goto_2
    invoke-static {p4, v0}, Ljava/lang/Math;->min(II)I

    .line 232
    .line 233
    .line 234
    move-result p0

    .line 235
    return p0
.end method

.method public final f(Lhs2;Ljava/util/ArrayList;Ljava/util/LinkedHashMap;Ljava/util/LinkedHashMap;)Ljava/util/List;
    .locals 17

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    move-object/from16 v2, p3

    .line 6
    .line 7
    move-object/from16 v3, p4

    .line 8
    .line 9
    sget-object v4, Lkq2;->a:Lce;

    .line 10
    .line 11
    iget v4, v1, Lhs2;->a:I

    .line 12
    .line 13
    if-nez v4, :cond_8

    .line 14
    .line 15
    iget-byte v4, v1, Lhs2;->b:B

    .line 16
    .line 17
    const/16 v6, 0x8

    .line 18
    .line 19
    if-ne v4, v6, :cond_8

    .line 20
    .line 21
    iget-boolean v1, v1, Lhs2;->f:Z

    .line 22
    .line 23
    if-nez v1, :cond_8

    .line 24
    .line 25
    iget-object v1, v0, Lis2;->h:Ljava/util/ArrayList;

    .line 26
    .line 27
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 28
    .line 29
    .line 30
    move-result v4

    .line 31
    const/4 v6, 0x0

    .line 32
    move v7, v6

    .line 33
    :cond_0
    :goto_0
    if-ge v7, v4, :cond_8

    .line 34
    .line 35
    invoke-virtual {v1, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-result-object v8

    .line 39
    add-int/lit8 v7, v7, 0x1

    .line 40
    .line 41
    check-cast v8, Ljs2;

    .line 42
    .line 43
    move-object/from16 v9, p2

    .line 44
    .line 45
    invoke-virtual {v8, v9}, Ljs2;->c(Ljava/util/ArrayList;)Ljava/util/List;

    .line 46
    .line 47
    .line 48
    move-result-object v8

    .line 49
    if-eqz v8, :cond_0

    .line 50
    .line 51
    sget-object v10, Lkq2;->a:Lce;

    .line 52
    .line 53
    invoke-interface {v8}, Ljava/util/Collection;->size()I

    .line 54
    .line 55
    .line 56
    move-result v10

    .line 57
    move v11, v6

    .line 58
    :goto_1
    const/4 v12, 0x1

    .line 59
    if-ge v11, v10, :cond_6

    .line 60
    .line 61
    invoke-interface {v8, v11}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 62
    .line 63
    .line 64
    move-result-object v13

    .line 65
    check-cast v13, Lns2;

    .line 66
    .line 67
    iget-object v13, v13, Lns2;->c:Ljq2;

    .line 68
    .line 69
    iget-wide v13, v13, Ljq2;->W:J

    .line 70
    .line 71
    invoke-static {v11}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 72
    .line 73
    .line 74
    move-result-object v15

    .line 75
    invoke-interface {v2, v15}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 76
    .line 77
    .line 78
    move-result v15

    .line 79
    const/16 v16, 0x0

    .line 80
    .line 81
    sget-object v5, Lo33;->a0:Lo33;

    .line 82
    .line 83
    if-eqz v15, :cond_2

    .line 84
    .line 85
    invoke-static {v11}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 86
    .line 87
    .line 88
    move-result-object v15

    .line 89
    invoke-virtual {v2, v15}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 90
    .line 91
    .line 92
    move-result-object v15

    .line 93
    check-cast v15, Lqd;

    .line 94
    .line 95
    invoke-virtual {v15}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 96
    .line 97
    .line 98
    iget-object v15, v15, Lqd;->e:Ljava/util/List;

    .line 99
    .line 100
    move-object/from16 p1, v1

    .line 101
    .line 102
    invoke-interface {v15}, Ljava/util/List;->size()I

    .line 103
    .line 104
    .line 105
    move-result v1

    .line 106
    if-ne v1, v12, :cond_1

    .line 107
    .line 108
    invoke-interface {v15, v6}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 109
    .line 110
    .line 111
    move-result-object v1

    .line 112
    move-object v5, v1

    .line 113
    check-cast v5, Lo33;

    .line 114
    .line 115
    :cond_1
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 116
    .line 117
    .line 118
    invoke-static {v5, v13, v14, v15}, Lkq2;->c(Lo33;JLjava/util/List;)Z

    .line 119
    .line 120
    .line 121
    move-result v1

    .line 122
    if-nez v1, :cond_4

    .line 123
    .line 124
    goto :goto_3

    .line 125
    :cond_2
    move-object/from16 p1, v1

    .line 126
    .line 127
    invoke-static {v11}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 128
    .line 129
    .line 130
    move-result-object v1

    .line 131
    invoke-interface {v3, v1}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 132
    .line 133
    .line 134
    move-result v1

    .line 135
    if-eqz v1, :cond_5

    .line 136
    .line 137
    invoke-static {v11}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 138
    .line 139
    .line 140
    move-result-object v1

    .line 141
    invoke-virtual {v3, v1}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 142
    .line 143
    .line 144
    move-result-object v1

    .line 145
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 146
    .line 147
    .line 148
    check-cast v1, Lm33;

    .line 149
    .line 150
    invoke-interface {v1}, Lm33;->w()Lo33;

    .line 151
    .line 152
    .line 153
    move-result-object v12

    .line 154
    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 155
    .line 156
    .line 157
    invoke-interface {v1}, Lm33;->w()Lo33;

    .line 158
    .line 159
    .line 160
    move-result-object v15

    .line 161
    if-ne v15, v5, :cond_3

    .line 162
    .line 163
    check-cast v1, Lhq2;

    .line 164
    .line 165
    sget-object v5, Lhq2;->X:Lce;

    .line 166
    .line 167
    invoke-interface {v1, v5}, Lab2;->e(Lce;)Ljava/lang/Object;

    .line 168
    .line 169
    .line 170
    move-result-object v1

    .line 171
    check-cast v1, Ljava/util/List;

    .line 172
    .line 173
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 174
    .line 175
    .line 176
    goto :goto_2

    .line 177
    :cond_3
    sget-object v1, Lvk0;->W:Lvk0;

    .line 178
    .line 179
    :goto_2
    invoke-static {v12, v13, v14, v1}, Lkq2;->c(Lo33;JLjava/util/List;)Z

    .line 180
    .line 181
    .line 182
    move-result v1

    .line 183
    if-nez v1, :cond_4

    .line 184
    .line 185
    :goto_3
    move v12, v6

    .line 186
    goto :goto_4

    .line 187
    :cond_4
    add-int/lit8 v11, v11, 0x1

    .line 188
    .line 189
    move-object/from16 v1, p1

    .line 190
    .line 191
    goto/16 :goto_1

    .line 192
    .line 193
    :cond_5
    const-string v0, "SurfaceConfig does not map to any use case"

    .line 194
    .line 195
    invoke-static {v0}, Lkk;->l(Ljava/lang/Object;)V

    .line 196
    .line 197
    .line 198
    return-object v16

    .line 199
    :cond_6
    move-object/from16 p1, v1

    .line 200
    .line 201
    :goto_4
    new-instance v1, Lr2;

    .line 202
    .line 203
    const/16 v5, 0x1b

    .line 204
    .line 205
    invoke-direct {v1, v0, v8, v5}, Lr2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 206
    .line 207
    .line 208
    new-instance v5, Lxt2;

    .line 209
    .line 210
    invoke-direct {v5, v1}, Lxt2;-><init>(Lsy0;)V

    .line 211
    .line 212
    .line 213
    if-eqz v12, :cond_7

    .line 214
    .line 215
    invoke-virtual {v5}, Lxt2;->getValue()Ljava/lang/Object;

    .line 216
    .line 217
    .line 218
    move-result-object v1

    .line 219
    check-cast v1, Ljava/lang/Boolean;

    .line 220
    .line 221
    invoke-virtual {v1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 222
    .line 223
    .line 224
    move-result v1

    .line 225
    if-eqz v1, :cond_7

    .line 226
    .line 227
    return-object v8

    .line 228
    :cond_7
    move-object/from16 v1, p1

    .line 229
    .line 230
    goto/16 :goto_0

    .line 231
    .line 232
    :cond_8
    const/16 v16, 0x0

    .line 233
    .line 234
    return-object v16
.end method

.method public final i()Landroid/util/Size;
    .locals 9

    .line 1
    const/4 v0, 0x1

    .line 2
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 3
    .line 4
    .line 5
    move-result-object v1

    .line 6
    const/16 v0, 0xd

    .line 7
    .line 8
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 9
    .line 10
    .line 11
    move-result-object v2

    .line 12
    const/16 v0, 0xa

    .line 13
    .line 14
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 15
    .line 16
    .line 17
    move-result-object v3

    .line 18
    const/16 v0, 0x8

    .line 19
    .line 20
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 21
    .line 22
    .line 23
    move-result-object v4

    .line 24
    const/16 v0, 0xc

    .line 25
    .line 26
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 27
    .line 28
    .line 29
    move-result-object v5

    .line 30
    const/4 v0, 0x6

    .line 31
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 32
    .line 33
    .line 34
    move-result-object v6

    .line 35
    const/4 v0, 0x5

    .line 36
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 37
    .line 38
    .line 39
    move-result-object v7

    .line 40
    const/4 v0, 0x4

    .line 41
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 42
    .line 43
    .line 44
    move-result-object v8

    .line 45
    filled-new-array/range {v1 .. v8}, [Ljava/lang/Integer;

    .line 46
    .line 47
    .line 48
    move-result-object v0

    .line 49
    invoke-static {v0}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 50
    .line 51
    .line 52
    move-result-object v0

    .line 53
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 54
    .line 55
    .line 56
    move-result-object v0

    .line 57
    :cond_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 58
    .line 59
    .line 60
    move-result v1

    .line 61
    if-eqz v1, :cond_1

    .line 62
    .line 63
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 64
    .line 65
    .line 66
    move-result-object v1

    .line 67
    check-cast v1, Ljava/lang/Number;

    .line 68
    .line 69
    invoke-virtual {v1}, Ljava/lang/Number;->intValue()I

    .line 70
    .line 71
    .line 72
    move-result v1

    .line 73
    iget-object v2, p0, Lis2;->b:Ldm0;

    .line 74
    .line 75
    invoke-interface {v2, v1}, Ldm0;->a(I)Z

    .line 76
    .line 77
    .line 78
    move-result v3

    .line 79
    if-eqz v3, :cond_0

    .line 80
    .line 81
    invoke-interface {v2, v1}, Ldm0;->b(I)Lfm0;

    .line 82
    .line 83
    .line 84
    move-result-object v1

    .line 85
    if-eqz v1, :cond_0

    .line 86
    .line 87
    invoke-interface {v1}, Lfm0;->d()Ljava/util/List;

    .line 88
    .line 89
    .line 90
    move-result-object v2

    .line 91
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 92
    .line 93
    .line 94
    invoke-interface {v2}, Ljava/util/Collection;->isEmpty()Z

    .line 95
    .line 96
    .line 97
    move-result v2

    .line 98
    if-nez v2, :cond_0

    .line 99
    .line 100
    invoke-interface {v1}, Lfm0;->d()Ljava/util/List;

    .line 101
    .line 102
    .line 103
    move-result-object p0

    .line 104
    const/4 v0, 0x0

    .line 105
    invoke-interface {p0, v0}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 106
    .line 107
    .line 108
    move-result-object p0

    .line 109
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 110
    .line 111
    .line 112
    check-cast p0, Lje;

    .line 113
    .line 114
    invoke-virtual {p0}, Lje;->a()Landroid/util/Size;

    .line 115
    .line 116
    .line 117
    move-result-object p0

    .line 118
    return-object p0

    .line 119
    :cond_1
    const/4 p0, 0x0

    .line 120
    return-object p0
.end method

.method public final j()Lup2;
    .locals 2

    .line 1
    sget-object v0, Landroid/hardware/camera2/CameraCharacteristics;->SCALER_STREAM_CONFIGURATION_MAP:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lis2;->a:Lot;

    .line 7
    .line 8
    move-object v1, p0

    .line 9
    check-cast v1, Lio;

    .line 10
    .line 11
    invoke-virtual {v1, v0}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    check-cast v0, Landroid/hardware/camera2/params/StreamConfigurationMap;

    .line 16
    .line 17
    if-eqz v0, :cond_0

    .line 18
    .line 19
    new-instance v1, Lup2;

    .line 20
    .line 21
    invoke-direct {v1, v0, p0}, Lup2;-><init>(Landroid/hardware/camera2/params/StreamConfigurationMap;Lot;)V

    .line 22
    .line 23
    .line 24
    return-object v1

    .line 25
    :cond_0
    const-string p0, "Cannot retrieve SCALER_STREAM_CONFIGURATION_MAP"

    .line 26
    .line 27
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 28
    .line 29
    .line 30
    const/4 p0, 0x0

    .line 31
    return-object p0
.end method

.method public final k(ILjava/util/ArrayList;Ljava/util/List;Ljava/util/List;Ljava/util/ArrayList;Ljava/util/LinkedHashMap;Ljava/util/LinkedHashMap;Z)Ljava/util/ArrayList;
    .locals 9

    .line 1
    new-instance v0, Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 4
    .line 5
    .line 6
    invoke-virtual {p2}, Ljava/util/ArrayList;->size()I

    .line 7
    .line 8
    .line 9
    move-result v1

    .line 10
    const/4 v2, 0x0

    .line 11
    move v3, v2

    .line 12
    :goto_0
    if-ge v3, v1, :cond_0

    .line 13
    .line 14
    invoke-virtual {p2, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object v4

    .line 18
    add-int/lit8 v3, v3, 0x1

    .line 19
    .line 20
    check-cast v4, Lqd;

    .line 21
    .line 22
    iget-object v5, v4, Lqd;->a:Lns2;

    .line 23
    .line 24
    invoke-virtual {v0, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 25
    .line 26
    .line 27
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 28
    .line 29
    .line 30
    move-result v5

    .line 31
    add-int/lit8 v5, v5, -0x1

    .line 32
    .line 33
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 34
    .line 35
    .line 36
    move-result-object v5

    .line 37
    move-object v6, p6

    .line 38
    invoke-interface {p6, v5, v4}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    goto :goto_0

    .line 42
    :cond_0
    invoke-interface {p3}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 43
    .line 44
    .line 45
    move-result-object p2

    .line 46
    :goto_1
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 47
    .line 48
    .line 49
    move-result p3

    .line 50
    if-eqz p3, :cond_2

    .line 51
    .line 52
    add-int/lit8 p3, v2, 0x1

    .line 53
    .line 54
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 55
    .line 56
    .line 57
    move-result-object v1

    .line 58
    move-object v4, v1

    .line 59
    check-cast v4, Landroid/util/Size;

    .line 60
    .line 61
    invoke-virtual {p5, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 62
    .line 63
    .line 64
    move-result-object v2

    .line 65
    check-cast v2, Ljava/lang/Number;

    .line 66
    .line 67
    invoke-virtual {v2}, Ljava/lang/Number;->intValue()I

    .line 68
    .line 69
    .line 70
    move-result v2

    .line 71
    invoke-interface {p4, v2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 72
    .line 73
    .line 74
    move-result-object v2

    .line 75
    check-cast v2, Lm33;

    .line 76
    .line 77
    invoke-interface {v2}, Lpc1;->q()I

    .line 78
    .line 79
    .line 80
    move-result v3

    .line 81
    invoke-interface {v2}, Lm33;->u()Ljq2;

    .line 82
    .line 83
    .line 84
    move-result-object v8

    .line 85
    sget-object v5, Lns2;->e:Ljq2;

    .line 86
    .line 87
    invoke-virtual {p0, v3}, Lis2;->m(I)Lwf;

    .line 88
    .line 89
    .line 90
    move-result-object v5

    .line 91
    if-eqz p8, :cond_1

    .line 92
    .line 93
    sget-object v6, Lls2;->W:Lls2;

    .line 94
    .line 95
    :goto_2
    move-object v7, v6

    .line 96
    move v6, p1

    .line 97
    goto :goto_3

    .line 98
    :cond_1
    sget-object v6, Lls2;->X:Lls2;

    .line 99
    .line 100
    goto :goto_2

    .line 101
    :goto_3
    invoke-static/range {v3 .. v8}, La24;->j(ILandroid/util/Size;Lwf;ILls2;Ljq2;)Lns2;

    .line 102
    .line 103
    .line 104
    move-result-object v3

    .line 105
    invoke-virtual {v0, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 106
    .line 107
    .line 108
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 109
    .line 110
    .line 111
    move-result v3

    .line 112
    add-int/lit8 v3, v3, -0x1

    .line 113
    .line 114
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 115
    .line 116
    .line 117
    move-result-object v3

    .line 118
    move-object/from16 v4, p7

    .line 119
    .line 120
    invoke-interface {v4, v3, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 121
    .line 122
    .line 123
    move v2, p3

    .line 124
    goto :goto_1

    .line 125
    :cond_2
    return-object v0
.end method

.method public final l()Lwf;
    .locals 0

    .line 1
    iget-object p0, p0, Lis2;->v:Lwf;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    return-object p0

    .line 6
    :cond_0
    const-string p0, "surfaceSizeDefinition"

    .line 7
    .line 8
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 9
    .line 10
    .line 11
    const/4 p0, 0x0

    .line 12
    throw p0
.end method

.method public final m(I)Lwf;
    .locals 5

    .line 1
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    iget-object v1, p0, Lis2;->w:Ljava/util/ArrayList;

    .line 6
    .line 7
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-nez v0, :cond_1

    .line 12
    .line 13
    invoke-virtual {p0}, Lis2;->l()Lwf;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    iget-object v0, v0, Lwf;->b:Ljava/util/LinkedHashMap;

    .line 18
    .line 19
    sget-object v2, Ldn2;->e:Landroid/util/Size;

    .line 20
    .line 21
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    invoke-virtual {p0, v0, v2, p1}, Lis2;->r(Ljava/util/LinkedHashMap;Landroid/util/Size;I)V

    .line 25
    .line 26
    .line 27
    invoke-virtual {p0}, Lis2;->l()Lwf;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    iget-object v0, v0, Lwf;->d:Ljava/util/LinkedHashMap;

    .line 32
    .line 33
    sget-object v2, Ldn2;->g:Landroid/util/Size;

    .line 34
    .line 35
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 36
    .line 37
    .line 38
    invoke-virtual {p0, v0, v2, p1}, Lis2;->r(Ljava/util/LinkedHashMap;Landroid/util/Size;I)V

    .line 39
    .line 40
    .line 41
    invoke-virtual {p0}, Lis2;->l()Lwf;

    .line 42
    .line 43
    .line 44
    move-result-object v0

    .line 45
    iget-object v0, v0, Lwf;->f:Ljava/util/LinkedHashMap;

    .line 46
    .line 47
    const/4 v2, 0x0

    .line 48
    invoke-virtual {p0, v0, p1, v2}, Lis2;->q(Ljava/util/LinkedHashMap;ILandroid/util/Rational;)V

    .line 49
    .line 50
    .line 51
    invoke-virtual {p0}, Lis2;->l()Lwf;

    .line 52
    .line 53
    .line 54
    move-result-object v0

    .line 55
    iget-object v0, v0, Lwf;->g:Ljava/util/LinkedHashMap;

    .line 56
    .line 57
    sget-object v3, Llb;->a:Landroid/util/Rational;

    .line 58
    .line 59
    invoke-virtual {p0, v0, p1, v3}, Lis2;->q(Ljava/util/LinkedHashMap;ILandroid/util/Rational;)V

    .line 60
    .line 61
    .line 62
    invoke-virtual {p0}, Lis2;->l()Lwf;

    .line 63
    .line 64
    .line 65
    move-result-object v0

    .line 66
    iget-object v0, v0, Lwf;->h:Ljava/util/LinkedHashMap;

    .line 67
    .line 68
    sget-object v3, Llb;->c:Landroid/util/Rational;

    .line 69
    .line 70
    invoke-virtual {p0, v0, p1, v3}, Lis2;->q(Ljava/util/LinkedHashMap;ILandroid/util/Rational;)V

    .line 71
    .line 72
    .line 73
    invoke-virtual {p0}, Lis2;->l()Lwf;

    .line 74
    .line 75
    .line 76
    move-result-object v0

    .line 77
    iget-object v0, v0, Lwf;->i:Ljava/util/LinkedHashMap;

    .line 78
    .line 79
    sget v3, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 80
    .line 81
    const/16 v4, 0x1f

    .line 82
    .line 83
    if-lt v3, v4, :cond_0

    .line 84
    .line 85
    iget-boolean v3, p0, Lis2;->s:Z

    .line 86
    .line 87
    if-eqz v3, :cond_0

    .line 88
    .line 89
    invoke-static {}, Lmg2;->f()Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 90
    .line 91
    .line 92
    move-result-object v3

    .line 93
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 94
    .line 95
    .line 96
    iget-object v4, p0, Lis2;->a:Lot;

    .line 97
    .line 98
    check-cast v4, Lio;

    .line 99
    .line 100
    invoke-virtual {v4, v3}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 101
    .line 102
    .line 103
    move-result-object v3

    .line 104
    check-cast v3, Landroid/hardware/camera2/params/StreamConfigurationMap;

    .line 105
    .line 106
    if-eqz v3, :cond_0

    .line 107
    .line 108
    const/4 v4, 0x1

    .line 109
    invoke-static {v3, p1, v4, v2}, Lis2;->e(Landroid/hardware/camera2/params/StreamConfigurationMap;IZLandroid/util/Rational;)Landroid/util/Size;

    .line 110
    .line 111
    .line 112
    move-result-object v2

    .line 113
    if-eqz v2, :cond_0

    .line 114
    .line 115
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 116
    .line 117
    .line 118
    move-result-object v3

    .line 119
    invoke-interface {v0, v3, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 120
    .line 121
    .line 122
    :cond_0
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 123
    .line 124
    .line 125
    move-result-object p1

    .line 126
    invoke-virtual {v1, p1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 127
    .line 128
    .line 129
    :cond_1
    invoke-virtual {p0}, Lis2;->l()Lwf;

    .line 130
    .line 131
    .line 132
    move-result-object p0

    .line 133
    return-object p0
.end method

.method public final o(Lhs2;Ljava/util/ArrayList;Ljava/util/LinkedHashMap;Ljava/util/List;Ljava/util/ArrayList;Ljava/util/LinkedHashMap;Z)Ldt2;
    .locals 44

    move-object/from16 v0, p0

    move-object/from16 v1, p1

    move-object/from16 v6, p2

    move-object/from16 v7, p3

    move-object/from16 v8, p4

    move-object/from16 v9, p5

    .line 1
    iget-boolean v11, v1, Lhs2;->f:Z

    .line 2
    const-string v12, "CXCP"

    invoke-static {v12}, Lzi3;->f(Ljava/lang/String;)Z

    move-result v2

    if-eqz v2, :cond_0

    .line 3
    new-instance v2, Ljava/lang/StringBuilder;

    const-string v3, "resolveSpecsBySettings: featureSettings = "

    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v2

    .line 4
    invoke-static {v12, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 5
    :cond_0
    iget-boolean v13, v1, Lhs2;->g:Z

    iget-object v14, v1, Lhs2;->i:Landroid/util/Range;

    .line 6
    sget-object v4, Lvk0;->W:Lvk0;

    sget-object v19, Lls2;->X:Lls2;

    const-string v2, ". New configs: "

    const-string v3, "No supported surface combination is found for camera device - Id : "

    iget-object v5, v0, Lis2;->d:Ljava/lang/String;

    const-string v15, "."

    const/16 v21, 0x0

    move/from16 v22, v13

    if-nez v22, :cond_4

    move-object/from16 v23, v2

    .line 7
    new-instance v2, Ljava/util/ArrayList;

    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 8
    invoke-virtual {v6}, Ljava/util/ArrayList;->size()I

    move-result v13

    move-object/from16 v24, v3

    const/4 v3, 0x0

    :goto_0
    if-ge v3, v13, :cond_1

    invoke-virtual {v6, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v16

    add-int/lit8 v3, v3, 0x1

    move/from16 v17, v3

    move-object/from16 v3, v16

    check-cast v3, Lqd;

    .line 9
    iget-object v3, v3, Lqd;->a:Lns2;

    .line 10
    invoke-virtual {v2, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    move/from16 v3, v17

    goto :goto_0

    .line 11
    :cond_1
    new-instance v3, Lo30;

    const/4 v13, 0x0

    .line 12
    invoke-direct {v3, v13}, Lo30;-><init>(Z)V

    .line 13
    invoke-virtual {v7}, Ljava/util/LinkedHashMap;->keySet()Ljava/util/Set;

    move-result-object v13

    invoke-interface {v13}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    move-result-object v13

    :goto_1
    invoke-interface {v13}, Ljava/util/Iterator;->hasNext()Z

    move-result v16

    if-eqz v16, :cond_3

    invoke-interface {v13}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v16

    move-object/from16 v25, v4

    move-object/from16 v4, v16

    check-cast v4, Lm33;

    .line 14
    invoke-virtual {v7, v4}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v16

    move-object/from16 v26, v5

    move-object/from16 v5, v16

    check-cast v5, Ljava/util/List;

    if-eqz v5, :cond_2

    .line 15
    invoke-interface {v5}, Ljava/util/Collection;->isEmpty()Z

    move-result v16

    if-nez v16, :cond_2

    .line 16
    invoke-static {v5, v3}, Ljava/util/Collections;->min(Ljava/util/Collection;Ljava/util/Comparator;)Ljava/lang/Object;

    move-result-object v5

    move-object/from16 v16, v5

    check-cast v16, Landroid/util/Size;

    move-object v5, v15

    .line 17
    invoke-interface {v4}, Lpc1;->q()I

    move-result v15

    .line 18
    invoke-interface {v4}, Lm33;->u()Ljq2;

    move-result-object v20

    .line 19
    sget-object v4, Lns2;->e:Ljq2;

    .line 20
    invoke-virtual/range {v16 .. v16}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    invoke-virtual {v0, v15}, Lis2;->m(I)Lwf;

    move-result-object v17

    .line 22
    iget v4, v1, Lhs2;->a:I

    move/from16 v18, v4

    .line 23
    invoke-static/range {v15 .. v20}, La24;->j(ILandroid/util/Size;Lwf;ILls2;Ljq2;)Lns2;

    move-result-object v4

    .line 24
    invoke-virtual {v2, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    move-object v15, v5

    move-object/from16 v4, v25

    move-object/from16 v5, v26

    goto :goto_1

    :cond_2
    move-object v5, v15

    .line 25
    const-string v0, "No available output size is found for "

    .line 26
    invoke-static {v4, v5, v0}, Lp42;->p(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    return-object v21

    :cond_3
    move-object/from16 v25, v4

    move-object/from16 v26, v5

    move-object v5, v15

    .line 27
    sget-object v3, Lwk0;->W:Lwk0;

    move-object v4, v5

    move-object/from16 v5, v25

    move-object/from16 v16, v12

    move-object/from16 v13, v23

    move-object/from16 v15, v24

    move-object/from16 v10, v26

    move-object v12, v4

    move-object/from16 v4, v25

    .line 28
    invoke-virtual/range {v0 .. v5}, Lis2;->a(Lhs2;Ljava/util/ArrayList;Ljava/util/Map;Ljava/util/List;Ljava/util/List;)Z

    move-result v2

    if-nez v2, :cond_5

    .line 29
    new-instance v0, Ljava/lang/StringBuilder;

    invoke-direct {v0, v15}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v0, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v2, ". May be attempting to bind too many use cases. Existing surfaces: "

    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v0, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    invoke-virtual {v0, v13}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v0, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    const-string v2, ". GroupableFeature settings: "

    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    invoke-virtual {v0, v12}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    .line 30
    new-instance v1, Ljava/lang/IllegalArgumentException;

    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    move-result-object v0

    invoke-direct {v1, v0}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    throw v1

    :cond_4
    move-object v13, v2

    move-object/from16 v25, v4

    move-object v10, v5

    move-object/from16 v16, v12

    move-object v12, v15

    move-object v15, v3

    :cond_5
    if-eqz v11, :cond_7

    move-object v3, v7

    :cond_6
    move-object/from16 v24, v10

    move-object/from16 v27, v12

    move-object/from16 v23, v13

    move-object/from16 v26, v15

    goto/16 :goto_7

    .line 31
    :cond_7
    new-instance v3, Ljava/util/LinkedHashMap;

    invoke-direct {v3}, Ljava/util/LinkedHashMap;-><init>()V

    .line 32
    invoke-virtual {v7}, Ljava/util/LinkedHashMap;->keySet()Ljava/util/Set;

    move-result-object v4

    invoke-interface {v4}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    move-result-object v4

    :goto_2
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    move-result v5

    if-eqz v5, :cond_6

    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v5

    check-cast v5, Lm33;

    .line 33
    new-instance v2, Ljava/util/ArrayList;

    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    move-object/from16 v18, v4

    .line 34
    new-instance v4, Ljava/util/LinkedHashMap;

    invoke-direct {v4}, Ljava/util/LinkedHashMap;-><init>()V

    .line 35
    invoke-virtual {v7, v5}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v20

    invoke-virtual/range {v20 .. v20}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    check-cast v20, Ljava/util/List;

    invoke-interface/range {v20 .. v20}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    move-result-object v20

    :goto_3
    invoke-interface/range {v20 .. v20}, Ljava/util/Iterator;->hasNext()Z

    move-result v23

    if-eqz v23, :cond_d

    invoke-interface/range {v20 .. v20}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v23

    move-object/from16 v7, v23

    check-cast v7, Landroid/util/Size;

    move-object/from16 v23, v13

    .line 36
    invoke-interface {v5}, Lpc1;->q()I

    move-result v13

    move-object/from16 v24, v10

    .line 37
    invoke-interface {v5, v7}, Lm33;->z(Landroid/util/Size;)I

    move-result v10

    .line 38
    invoke-interface {v5}, Lm33;->u()Ljq2;

    move-result-object v31

    .line 39
    sget-object v26, Lns2;->e:Ljq2;

    .line 40
    invoke-virtual {v0, v13}, Lis2;->m(I)Lwf;

    move-result-object v28

    move-object/from16 v27, v7

    .line 41
    iget v7, v1, Lhs2;->a:I

    move/from16 v29, v7

    .line 42
    iget-boolean v7, v1, Lhs2;->h:Z

    if-eqz v7, :cond_8

    .line 43
    sget-object v7, Lls2;->W:Lls2;

    move-object/from16 v30, v7

    :goto_4
    move/from16 v26, v13

    goto :goto_5

    :cond_8
    move-object/from16 v30, v19

    goto :goto_4

    .line 44
    :goto_5
    invoke-static/range {v26 .. v31}, La24;->j(ILandroid/util/Size;Lwf;ILls2;Ljq2;)Lns2;

    move-result-object v7

    move/from16 v13, v26

    move-object/from16 v26, v15

    move v15, v13

    move-object/from16 v13, v27

    .line 45
    iget-object v7, v7, Lns2;->b:Lks2;

    move-object/from16 v27, v12

    .line 46
    sget-object v12, Lqf;->h:Landroid/util/Range;

    .line 47
    invoke-virtual {v14, v12}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    move-result v28

    if-eqz v28, :cond_9

    if-nez p7, :cond_9

    const v10, 0x7fffffff

    goto :goto_6

    .line 48
    :cond_9
    invoke-virtual {v0, v15, v13, v11, v10}, Lis2;->d(ILandroid/util/Size;ZI)I

    move-result v10

    :goto_6
    if-eqz v22, :cond_a

    .line 49
    sget-object v15, Lks2;->m0:Lks2;

    if-eq v7, v15, :cond_c

    .line 50
    invoke-virtual {v14, v12}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    move-result v12

    if-nez v12, :cond_a

    .line 51
    invoke-virtual {v14}, Landroid/util/Range;->getUpper()Ljava/lang/Comparable;

    move-result-object v12

    check-cast v12, Ljava/lang/Number;

    invoke-virtual {v12}, Ljava/lang/Number;->intValue()I

    move-result v12

    if-lt v10, v12, :cond_c

    .line 52
    :cond_a
    invoke-virtual {v4, v7}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v12

    check-cast v12, Ljava/util/Set;

    if-nez v12, :cond_b

    .line 53
    new-instance v12, Ljava/util/LinkedHashSet;

    invoke-direct {v12}, Ljava/util/LinkedHashSet;-><init>()V

    .line 54
    invoke-interface {v4, v7, v12}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 55
    :cond_b
    invoke-static {v10}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v7

    invoke-interface {v12, v7}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    move-result v7

    if-nez v7, :cond_c

    .line 56
    invoke-virtual {v2, v13}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 57
    invoke-static {v10}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v7

    invoke-interface {v12, v7}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    :cond_c
    move-object/from16 v13, v23

    move-object/from16 v10, v24

    move-object/from16 v15, v26

    move-object/from16 v12, v27

    goto/16 :goto_3

    .line 58
    :cond_d
    invoke-interface {v3, v5, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    move-object/from16 v7, p3

    move-object/from16 v4, v18

    goto/16 :goto_2

    .line 59
    :goto_7
    new-instance v2, Ljava/util/ArrayList;

    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 60
    invoke-virtual {v9}, Ljava/util/ArrayList;->size()I

    move-result v4

    const/4 v5, 0x0

    :goto_8
    iget-object v10, v0, Lis2;->a:Lot;

    if-ge v5, v4, :cond_17

    invoke-virtual {v9, v5}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v7

    add-int/lit8 v5, v5, 0x1

    check-cast v7, Ljava/lang/Number;

    invoke-virtual {v7}, Ljava/lang/Number;->intValue()I

    move-result v7

    .line 61
    invoke-interface {v8, v7}, Ljava/util/List;->get(I)Ljava/lang/Object;

    move-result-object v12

    invoke-interface {v3, v12}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v12

    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    check-cast v12, Ljava/util/List;

    .line 62
    invoke-interface {v8, v7}, Ljava/util/List;->get(I)Ljava/lang/Object;

    move-result-object v7

    check-cast v7, Lm33;

    invoke-interface {v7}, Lpc1;->q()I

    move-result v7

    .line 63
    iget-object v13, v0, Lis2;->A:Lfw1;

    invoke-virtual {v13}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 64
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    iget-object v13, v0, Lis2;->x:Lup2;

    invoke-virtual {v13}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 65
    new-instance v15, Lvu;

    invoke-direct {v15, v10, v13}, Lvu;-><init>(Lot;Lup2;)V

    .line 66
    const-class v10, Landroidx/camera/camera2/compat/quirk/Nexus4AndroidLTargetAspectRatioQuirk;

    .line 67
    invoke-static {}, Lxe0;->a()Lf82;

    move-result-object v13

    invoke-virtual {v13, v10}, Lf82;->b(Ljava/lang/Class;)Lb82;

    move-result-object v10

    .line 68
    check-cast v10, Landroidx/camera/camera2/compat/quirk/Nexus4AndroidLTargetAspectRatioQuirk;

    if-nez v10, :cond_e

    .line 69
    invoke-virtual {v15}, Lvu;->a()Lf82;

    move-result-object v10

    const-class v13, Landroidx/camera/camera2/compat/quirk/AspectRatioLegacyApi21Quirk;

    invoke-virtual {v10, v13}, Lf82;->b(Ljava/lang/Class;)Lb82;

    move-result-object v10

    check-cast v10, Landroidx/camera/camera2/compat/quirk/AspectRatioLegacyApi21Quirk;

    if-eqz v10, :cond_f

    :cond_e
    const/16 v10, 0x100

    .line 70
    invoke-virtual {v0, v10}, Lis2;->m(I)Lwf;

    move-result-object v13

    .line 71
    iget-object v13, v13, Lwf;->f:Ljava/util/LinkedHashMap;

    .line 72
    invoke-static {v10}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v10

    invoke-virtual {v13, v10}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v10

    check-cast v10, Landroid/util/Size;

    if-eqz v10, :cond_f

    .line 73
    new-instance v13, Landroid/util/Rational;

    invoke-virtual {v10}, Landroid/util/Size;->getWidth()I

    move-result v15

    invoke-virtual {v10}, Landroid/util/Size;->getHeight()I

    move-result v10

    invoke-direct {v13, v15, v10}, Landroid/util/Rational;-><init>(II)V

    goto :goto_9

    :cond_f
    move-object/from16 v13, v21

    :goto_9
    if-nez v13, :cond_10

    .line 74
    new-instance v10, Ljava/util/ArrayList;

    invoke-direct {v10, v12}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    move-object/from16 v19, v3

    move/from16 p3, v4

    goto :goto_c

    .line 75
    :cond_10
    new-instance v10, Ljava/util/ArrayList;

    invoke-direct {v10}, Ljava/util/ArrayList;-><init>()V

    .line 76
    new-instance v15, Ljava/util/ArrayList;

    invoke-direct {v15}, Ljava/util/ArrayList;-><init>()V

    .line 77
    invoke-interface {v12}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    move-result-object v12

    :goto_a
    invoke-interface {v12}, Ljava/util/Iterator;->hasNext()Z

    move-result v18

    if-eqz v18, :cond_12

    invoke-interface {v12}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v18

    move-object/from16 v19, v3

    move-object/from16 v3, v18

    check-cast v3, Landroid/util/Size;

    .line 78
    sget-object v18, Llb;->a:Landroid/util/Rational;

    move/from16 p3, v4

    .line 79
    sget-object v4, Ldn2;->c:Landroid/util/Size;

    invoke-static {v3, v13, v4}, Llb;->a(Landroid/util/Size;Landroid/util/Rational;Landroid/util/Size;)Z

    move-result v4

    if-eqz v4, :cond_11

    .line 80
    invoke-virtual {v10, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    goto :goto_b

    .line 81
    :cond_11
    invoke-virtual {v15, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    :goto_b
    move/from16 v4, p3

    move-object/from16 v3, v19

    goto :goto_a

    :cond_12
    move-object/from16 v19, v3

    move/from16 p3, v4

    const/4 v3, 0x0

    .line 82
    invoke-virtual {v15, v3, v10}, Ljava/util/ArrayList;->addAll(ILjava/util/Collection;)Z

    move-object v10, v15

    .line 83
    :goto_c
    sget-object v3, Lns2;->e:Ljq2;

    .line 84
    sget-object v3, Lns2;->h:Ljava/util/LinkedHashMap;

    .line 85
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v4

    invoke-virtual {v3, v4}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v3

    check-cast v3, Lms2;

    if-nez v3, :cond_13

    sget-object v3, Lms2;->W:Lms2;

    .line 86
    :cond_13
    iget-object v4, v0, Lis2;->z:Lcg2;

    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 87
    iget-object v4, v4, Lcg2;->X:Ljava/lang/Object;

    check-cast v4, Landroidx/camera/camera2/compat/quirk/ExtraCroppingQuirk;

    if-eqz v4, :cond_16

    .line 88
    invoke-static {v3}, Landroidx/camera/camera2/compat/quirk/ExtraCroppingQuirk;->e(Lms2;)Landroid/util/Size;

    move-result-object v3

    if-eqz v3, :cond_16

    .line 89
    new-instance v4, Ljava/util/ArrayList;

    invoke-direct {v4}, Ljava/util/ArrayList;-><init>()V

    .line 90
    invoke-virtual {v4, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 91
    invoke-virtual {v10}, Ljava/util/ArrayList;->size()I

    move-result v7

    const/4 v13, 0x0

    :cond_14
    :goto_d
    if-ge v13, v7, :cond_15

    invoke-virtual {v10, v13}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v12

    add-int/lit8 v13, v13, 0x1

    check-cast v12, Landroid/util/Size;

    .line 92
    invoke-static {v12, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    move-result v15

    if-nez v15, :cond_14

    .line 93
    invoke-virtual {v4, v12}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    goto :goto_d

    :cond_15
    move-object v10, v4

    .line 94
    :cond_16
    invoke-virtual {v2, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    move/from16 v4, p3

    move-object/from16 v3, v19

    goto/16 :goto_8

    .line 95
    :cond_17
    new-instance v3, Ljava/util/LinkedHashMap;

    invoke-direct {v3}, Ljava/util/LinkedHashMap;-><init>()V

    .line 96
    new-instance v7, Ljava/util/LinkedHashMap;

    invoke-direct {v7}, Ljava/util/LinkedHashMap;-><init>()V

    .line 97
    iget-object v12, v0, Lis2;->C:Lp31;

    if-eqz v11, :cond_1b

    .line 98
    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 99
    invoke-virtual {v2}, Ljava/util/ArrayList;->isEmpty()Z

    move-result v4

    if-eqz v4, :cond_18

    move-object/from16 v4, v25

    :goto_e
    move-object/from16 v18, v3

    const/16 p3, 0x1

    goto :goto_11

    .line 100
    :cond_18
    invoke-static {v2}, Lp31;->a(Ljava/util/List;)Ljava/util/List;

    move-result-object v4

    .line 101
    new-instance v5, Ljava/util/ArrayList;

    const/16 v15, 0xa

    invoke-static {v4, v15}, Lr20;->m(Ljava/lang/Iterable;I)I

    move-result v15

    invoke-direct {v5, v15}, Ljava/util/ArrayList;-><init>(I)V

    .line 102
    invoke-interface {v4}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    move-result-object v4

    :goto_f
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    move-result v15

    if-eqz v15, :cond_1a

    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v15

    .line 103
    check-cast v15, Landroid/util/Size;

    .line 104
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    move-result v13

    move-object/from16 v18, v3

    new-instance v3, Ljava/util/ArrayList;

    invoke-direct {v3, v13}, Ljava/util/ArrayList;-><init>(I)V

    move-object/from16 v19, v4

    const/4 v4, 0x0

    :goto_10
    if-ge v4, v13, :cond_19

    invoke-virtual {v3, v15}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    add-int/lit8 v4, v4, 0x1

    goto :goto_10

    .line 105
    :cond_19
    invoke-virtual {v5, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    move-object/from16 v3, v18

    move-object/from16 v4, v19

    goto :goto_f

    :cond_1a
    move-object v4, v5

    goto :goto_e

    :goto_11
    move-object/from16 v29, v4

    :goto_12
    move-object/from16 v20, v7

    goto/16 :goto_18

    :cond_1b
    move-object/from16 v18, v3

    const/16 p3, 0x1

    .line 106
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    move-result v3

    move/from16 v4, p3

    const/4 v13, 0x0

    :goto_13
    if-ge v13, v3, :cond_1c

    invoke-virtual {v2, v13}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v5

    add-int/lit8 v13, v13, 0x1

    check-cast v5, Ljava/util/List;

    .line 107
    invoke-interface {v5}, Ljava/util/List;->size()I

    move-result v5

    mul-int/2addr v4, v5

    goto :goto_13

    :cond_1c
    if-eqz v4, :cond_69

    .line 108
    new-instance v3, Ljava/util/ArrayList;

    invoke-direct {v3}, Ljava/util/ArrayList;-><init>()V

    const/4 v13, 0x0

    :goto_14
    if-ge v13, v4, :cond_1d

    .line 109
    new-instance v5, Ljava/util/ArrayList;

    invoke-direct {v5}, Ljava/util/ArrayList;-><init>()V

    .line 110
    invoke-virtual {v3, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    add-int/lit8 v13, v13, 0x1

    goto :goto_14

    :cond_1d
    const/4 v13, 0x0

    .line 111
    invoke-virtual {v2, v13}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v5

    check-cast v5, Ljava/util/List;

    invoke-interface {v5}, Ljava/util/List;->size()I

    move-result v5

    div-int v5, v4, v5

    .line 112
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    move-result v15

    move/from16 v19, v4

    :goto_15
    if-ge v13, v15, :cond_20

    .line 113
    invoke-virtual {v2, v13}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v20

    move/from16 v25, v5

    move-object/from16 v5, v20

    check-cast v5, Ljava/util/List;

    move-object/from16 v20, v7

    const/4 v7, 0x0

    :goto_16
    if-ge v7, v4, :cond_1e

    .line 114
    invoke-virtual {v3, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v28

    move-object/from16 v29, v3

    move-object/from16 v3, v28

    check-cast v3, Ljava/util/List;

    .line 115
    rem-int v28, v7, v19

    move/from16 v30, v4

    div-int v4, v28, v25

    invoke-interface {v5, v4}, Ljava/util/List;->get(I)Ljava/lang/Object;

    move-result-object v4

    invoke-interface {v3, v4}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    add-int/lit8 v7, v7, 0x1

    move-object/from16 v3, v29

    move/from16 v4, v30

    goto :goto_16

    :cond_1e
    move-object/from16 v29, v3

    move/from16 v30, v4

    .line 116
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    move-result v3

    add-int/lit8 v3, v3, -0x1

    if-ge v13, v3, :cond_1f

    add-int/lit8 v3, v13, 0x1

    .line 117
    invoke-virtual {v2, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v3

    check-cast v3, Ljava/util/List;

    invoke-interface {v3}, Ljava/util/List;->size()I

    move-result v3

    div-int v5, v25, v3

    move/from16 v19, v25

    goto :goto_17

    :cond_1f
    move/from16 v5, v25

    :goto_17
    add-int/lit8 v13, v13, 0x1

    move-object/from16 v7, v20

    move-object/from16 v3, v29

    move/from16 v4, v30

    goto :goto_15

    :cond_20
    move-object/from16 v29, v3

    goto/16 :goto_12

    .line 118
    :goto_18
    invoke-static {v6, v8}, Lkq2;->a(Ljava/util/ArrayList;Ljava/util/List;)Z

    move-result v2

    .line 119
    iget-boolean v3, v0, Lis2;->r:Z

    if-eqz v3, :cond_24

    if-nez v2, :cond_24

    .line 120
    invoke-interface/range {v29 .. v29}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    move-result-object v13

    move-object/from16 v2, v21

    :goto_19
    invoke-interface {v13}, Ljava/util/Iterator;->hasNext()Z

    move-result v3

    if-eqz v3, :cond_21

    invoke-interface {v13}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v2

    move-object v3, v2

    check-cast v3, Ljava/util/List;

    move-object v2, v1

    .line 121
    iget v1, v2, Lhs2;->a:I

    const/4 v8, 0x0

    move-object/from16 v4, p4

    move-object v15, v2

    move-object v2, v6

    move-object v5, v9

    move-object/from16 v6, v18

    move-object/from16 v7, v20

    const v9, 0x7fffffff

    .line 122
    invoke-virtual/range {v0 .. v8}, Lis2;->k(ILjava/util/ArrayList;Ljava/util/List;Ljava/util/List;Ljava/util/ArrayList;Ljava/util/LinkedHashMap;Ljava/util/LinkedHashMap;Z)Ljava/util/ArrayList;

    move-result-object v1

    move-object v3, v6

    move-object v4, v7

    move-object v6, v2

    .line 123
    invoke-virtual {v0, v15, v1, v3, v4}, Lis2;->f(Lhs2;Ljava/util/ArrayList;Ljava/util/LinkedHashMap;Ljava/util/LinkedHashMap;)Ljava/util/List;

    move-result-object v2

    if-nez v2, :cond_22

    .line 124
    invoke-virtual {v3}, Ljava/util/LinkedHashMap;->clear()V

    .line 125
    invoke-virtual {v4}, Ljava/util/LinkedHashMap;->clear()V

    move-object/from16 v9, p5

    move-object/from16 v18, v3

    move-object/from16 v20, v4

    move-object v1, v15

    goto :goto_19

    :cond_21
    move-object v15, v1

    move-object/from16 v3, v18

    move-object/from16 v4, v20

    const v9, 0x7fffffff

    .line 126
    :cond_22
    invoke-static/range {v16 .. v16}, Lzi3;->f(Ljava/lang/String;)Z

    move-result v1

    if-eqz v1, :cond_23

    .line 127
    new-instance v1, Ljava/lang/StringBuilder;

    const-string v5, "orderedSurfaceConfigListForStreamUseCase = "

    invoke-direct {v1, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v13, v16

    .line 128
    invoke-static {v13, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    goto :goto_1a

    :cond_23
    move-object/from16 v13, v16

    goto :goto_1a

    :cond_24
    move-object v15, v1

    move-object/from16 v13, v16

    move-object/from16 v3, v18

    move-object/from16 v4, v20

    const v9, 0x7fffffff

    move-object/from16 v2, v21

    .line 129
    :goto_1a
    invoke-virtual {v6}, Ljava/util/ArrayList;->size()I

    move-result v1

    move v5, v9

    const/4 v7, 0x0

    :goto_1b
    if-ge v7, v1, :cond_25

    invoke-virtual {v6, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v8

    add-int/lit8 v7, v7, 0x1

    check-cast v8, Lqd;

    .line 130
    iget v9, v8, Lqd;->b:I

    move/from16 v16, v1

    .line 131
    iget-object v1, v8, Lqd;->c:Landroid/util/Size;

    .line 132
    iget v8, v8, Lqd;->j:I

    .line 133
    invoke-virtual {v0, v9, v1, v11, v8}, Lis2;->d(ILandroid/util/Size;ZI)I

    move-result v1

    .line 134
    invoke-static {v5, v1}, Ljava/lang/Math;->min(II)I

    move-result v5

    move/from16 v1, v16

    goto :goto_1b

    .line 135
    :cond_25
    invoke-interface/range {v29 .. v29}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    move-result-object v9

    move-object/from16 v19, v21

    move-object/from16 v20, v19

    const v1, 0x7fffffff

    const v7, 0x7fffffff

    const v8, 0x7fffffff

    const/16 v16, 0x0

    const/16 v18, 0x0

    :goto_1c
    invoke-interface {v9}, Ljava/util/Iterator;->hasNext()Z

    move-result v25

    const-string v28, "Required value was null."

    if-eqz v25, :cond_36

    invoke-interface {v9}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v25

    check-cast v25, Ljava/util/List;

    .line 136
    new-instance v6, Ljava/util/LinkedHashMap;

    invoke-direct {v6}, Ljava/util/LinkedHashMap;-><init>()V

    move/from16 v29, v7

    .line 137
    new-instance v7, Ljava/util/LinkedHashMap;

    invoke-direct {v7}, Ljava/util/LinkedHashMap;-><init>()V

    move/from16 v30, v1

    .line 138
    iget v1, v15, Lhs2;->a:I

    move/from16 v31, v8

    .line 139
    iget-boolean v8, v15, Lhs2;->h:Z

    move-object/from16 v33, v3

    move-object/from16 v34, v4

    move-object/from16 v32, v9

    move-object/from16 v3, v25

    move/from16 v9, v30

    move/from16 v15, v31

    move-object/from16 v4, p4

    move-object/from16 v30, v2

    move-object/from16 v25, v10

    move/from16 v10, v29

    move-object/from16 v2, p2

    move-object/from16 v29, v12

    move v12, v5

    move-object/from16 v5, p5

    .line 140
    invoke-virtual/range {v0 .. v8}, Lis2;->k(ILjava/util/ArrayList;Ljava/util/List;Ljava/util/List;Ljava/util/ArrayList;Ljava/util/LinkedHashMap;Ljava/util/LinkedHashMap;Z)Ljava/util/ArrayList;

    move-result-object v1

    move-object v2, v7

    move-object v7, v3

    move-object v3, v2

    move-object v2, v6

    .line 141
    invoke-interface {v7}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    move-result-object v6

    move-object/from16 v35, v6

    move-object/from16 v31, v7

    move v7, v12

    const/4 v6, 0x0

    :goto_1d
    invoke-interface/range {v35 .. v35}, Ljava/util/Iterator;->hasNext()Z

    move-result v36

    if-eqz v36, :cond_26

    add-int/lit8 v36, v6, 0x1

    invoke-interface/range {v35 .. v35}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v37

    move-object/from16 v8, v37

    check-cast v8, Landroid/util/Size;

    .line 142
    invoke-virtual {v5, v6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v6

    check-cast v6, Ljava/lang/Number;

    invoke-virtual {v6}, Ljava/lang/Number;->intValue()I

    move-result v6

    invoke-interface {v4, v6}, Ljava/util/List;->get(I)Ljava/lang/Object;

    move-result-object v6

    check-cast v6, Lm33;

    .line 143
    invoke-interface {v6}, Lpc1;->q()I

    move-result v4

    .line 144
    invoke-interface {v6, v8}, Lm33;->z(Landroid/util/Size;)I

    move-result v6

    .line 145
    invoke-virtual {v0, v4, v8, v11, v6}, Lis2;->d(ILandroid/util/Size;ZI)I

    move-result v4

    .line 146
    invoke-static {v7, v4}, Ljava/lang/Math;->min(II)I

    move-result v7

    move-object/from16 v4, p4

    move/from16 v6, v36

    goto :goto_1d

    .line 147
    :cond_26
    sget-object v4, Lqf;->h:Landroid/util/Range;

    .line 148
    invoke-virtual {v14, v4}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    move-result v4

    if-nez v4, :cond_27

    if-ge v7, v12, :cond_27

    .line 149
    invoke-virtual {v14}, Landroid/util/Range;->getUpper()Ljava/lang/Comparable;

    move-result-object v4

    check-cast v4, Ljava/lang/Number;

    invoke-virtual {v4}, Ljava/lang/Number;->intValue()I

    move-result v4

    if-ge v7, v4, :cond_27

    const/4 v8, 0x0

    goto :goto_1e

    :cond_27
    move/from16 v8, p3

    .line 150
    :goto_1e
    new-instance v4, Ljava/util/LinkedHashMap;

    invoke-direct {v4}, Ljava/util/LinkedHashMap;-><init>()V

    .line 151
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    move-result v6

    const/4 v0, 0x0

    const/16 v35, 0x0

    :goto_1f
    if-ge v0, v6, :cond_2b

    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v36

    add-int/lit8 v0, v0, 0x1

    add-int/lit8 v37, v35, 0x1

    if-ltz v35, :cond_2a

    move/from16 v38, v0

    move-object/from16 v0, v36

    check-cast v0, Lns2;

    move-object/from16 v36, v1

    .line 152
    invoke-static/range {v35 .. v35}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v1

    invoke-virtual {v2, v1}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v1

    check-cast v1, Lqd;

    if-eqz v1, :cond_28

    .line 153
    iget-object v1, v1, Lqd;->d:Lzi0;

    if-eqz v1, :cond_28

    move/from16 v35, v8

    goto :goto_20

    .line 154
    :cond_28
    invoke-static/range {v35 .. v35}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v1

    invoke-virtual {v3, v1}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v1

    move/from16 v35, v8

    move-object/from16 v8, p6

    invoke-virtual {v8, v1}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v1

    if-eqz v1, :cond_29

    check-cast v1, Lzi0;

    .line 155
    :goto_20
    invoke-interface {v4, v0, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    move/from16 v8, v35

    move-object/from16 v1, v36

    move/from16 v35, v37

    move/from16 v0, v38

    goto :goto_1f

    .line 156
    :cond_29
    invoke-static/range {v28 .. v28}, Lkk;->h(Ljava/lang/String;)V

    return-object v21

    .line 157
    :cond_2a
    invoke-static {}, Lq20;->l()V

    throw v21

    :cond_2b
    move-object/from16 v36, v1

    move/from16 v35, v8

    move-object/from16 v8, p6

    .line 158
    new-instance v0, Lds2;

    move v1, v12

    move-object v12, v3

    move-object/from16 v3, v36

    move/from16 v36, v1

    move-object/from16 v1, p0

    move-object v6, v5

    move/from16 v37, v11

    move-object/from16 v5, p4

    move-object v11, v2

    move-object/from16 v2, p1

    invoke-direct/range {v0 .. v6}, Lds2;-><init>(Lis2;Lhs2;Ljava/util/ArrayList;Ljava/util/LinkedHashMap;Ljava/util/List;Ljava/util/ArrayList;)V

    move-object v4, v2

    move-object v2, v0

    move-object v0, v1

    move-object v1, v4

    move-object v4, v5

    move-object v5, v6

    sget-object v6, Llk1;->Y:Llk1;

    invoke-static {v6, v2}, Lhi3;->a(Llk1;Lsy0;)Lkotlin/Lazy;

    move-result-object v2

    if-eqz p7, :cond_2d

    .line 159
    invoke-interface {v2}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    move-result-object v6

    check-cast v6, Ljava/lang/Boolean;

    invoke-virtual {v6}, Ljava/lang/Boolean;->booleanValue()Z

    move-result v6

    if-eqz v6, :cond_2d

    const v6, 0x7fffffff

    if-eq v9, v6, :cond_2c

    if-ge v9, v7, :cond_2d

    :cond_2c
    move v9, v7

    :cond_2d
    if-nez v16, :cond_31

    .line 160
    invoke-interface {v2}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    move-result-object v2

    check-cast v2, Ljava/lang/Boolean;

    invoke-virtual {v2}, Ljava/lang/Boolean;->booleanValue()Z

    move-result v2

    if-eqz v2, :cond_31

    const v6, 0x7fffffff

    if-eq v10, v6, :cond_2e

    if-ge v10, v7, :cond_2f

    :cond_2e
    move v10, v7

    move-object/from16 v19, v31

    :cond_2f
    if-eqz v35, :cond_31

    if-eqz v18, :cond_30

    if-nez p7, :cond_30

    move/from16 v43, v9

    move/from16 v42, v15

    move-object/from16 v40, v20

    move-object/from16 v39, v31

    goto/16 :goto_21

    :cond_30
    move/from16 v16, p3

    move v10, v7

    move-object/from16 v19, v31

    :cond_31
    if-eqz v30, :cond_35

    if-nez v18, :cond_35

    .line 161
    invoke-virtual {v0, v1, v3, v11, v12}, Lis2;->f(Lhs2;Ljava/util/ArrayList;Ljava/util/LinkedHashMap;Ljava/util/LinkedHashMap;)Ljava/util/List;

    move-result-object v2

    if-eqz v2, :cond_35

    const v6, 0x7fffffff

    if-eq v15, v6, :cond_32

    if-ge v15, v7, :cond_33

    :cond_32
    move v15, v7

    move-object/from16 v20, v31

    :cond_33
    if-eqz v35, :cond_35

    if-eqz v16, :cond_34

    if-nez p7, :cond_34

    move/from16 v42, v7

    move/from16 v43, v9

    move v7, v10

    move-object/from16 v39, v19

    move-object/from16 v40, v31

    goto/16 :goto_21

    :cond_34
    move/from16 v18, p3

    move-object v15, v1

    move v8, v7

    move v1, v9

    move v7, v10

    move-object/from16 v10, v25

    move-object/from16 v12, v29

    move-object/from16 v2, v30

    move-object/from16 v20, v31

    move-object/from16 v9, v32

    move-object/from16 v3, v33

    move-object/from16 v4, v34

    move/from16 v5, v36

    move/from16 v11, v37

    goto/16 :goto_1c

    :cond_35
    move v7, v10

    move v8, v15

    move-object/from16 v10, v25

    move-object/from16 v12, v29

    move-object/from16 v2, v30

    move-object/from16 v3, v33

    move-object/from16 v4, v34

    move/from16 v5, v36

    move/from16 v11, v37

    move-object v15, v1

    move v1, v9

    move-object/from16 v9, v32

    goto/16 :goto_1c

    :cond_36
    move-object/from16 v5, p5

    move v9, v1

    move-object/from16 v30, v2

    move-object/from16 v33, v3

    move-object/from16 v34, v4

    move-object/from16 v25, v10

    move/from16 v37, v11

    move-object/from16 v29, v12

    move-object v1, v15

    move-object/from16 v4, p4

    move v15, v8

    move-object/from16 v8, p6

    move/from16 v43, v9

    move/from16 v42, v15

    move-object/from16 v39, v19

    move-object/from16 v40, v20

    :goto_21
    if-eqz v39, :cond_37

    if-eqz v22, :cond_38

    .line 162
    sget-object v2, Lqf;->h:Landroid/util/Range;

    .line 163
    invoke-virtual {v14, v2}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    move-result v2

    if-nez v2, :cond_38

    const v6, 0x7fffffff

    if-eq v7, v6, :cond_37

    .line 164
    invoke-virtual {v14}, Landroid/util/Range;->getUpper()Ljava/lang/Comparable;

    move-result-object v2

    check-cast v2, Ljava/lang/Number;

    invoke-virtual {v2}, Ljava/lang/Number;->intValue()I

    move-result v2

    if-ge v7, v2, :cond_38

    :cond_37
    move-object/from16 v2, v21

    goto :goto_22

    .line 165
    :cond_38
    new-instance v38, Lfs2;

    move/from16 v41, v7

    invoke-direct/range {v38 .. v43}, Lfs2;-><init>(Ljava/util/List;Ljava/util/List;III)V

    move-object/from16 v2, v38

    :goto_22
    if-eqz v2, :cond_68

    .line 166
    iget v0, v2, Lfs2;->c:I

    iget-object v3, v2, Lfs2;->a:Ljava/util/List;

    .line 167
    invoke-static {v13}, Lzi3;->f(Ljava/lang/String;)Z

    move-result v6

    if-eqz v6, :cond_39

    .line 168
    new-instance v6, Ljava/lang/StringBuilder;

    const-string v7, "resolveSpecsBySettings: bestSizesAndFps = "

    invoke-direct {v6, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v6, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v6

    .line 169
    invoke-static {v13, v6}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 170
    :cond_39
    new-instance v6, Ljava/util/LinkedHashMap;

    invoke-direct {v6}, Ljava/util/LinkedHashMap;-><init>()V

    .line 171
    sget-object v7, Lqf;->h:Landroid/util/Range;

    .line 172
    invoke-virtual {v14, v7}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    move-result v9

    if-nez v9, :cond_3e

    if-eqz v37, :cond_3a

    move-object/from16 v9, v29

    .line 173
    invoke-virtual {v9, v3}, Lp31;->b(Ljava/util/List;)[Landroid/util/Range;

    move-result-object v7

    goto :goto_23

    .line 174
    :cond_3a
    sget-object v7, Landroid/hardware/camera2/CameraCharacteristics;->CONTROL_AE_AVAILABLE_TARGET_FPS_RANGES:Landroid/hardware/camera2/CameraCharacteristics$Key;

    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    move-object/from16 v10, v25

    check-cast v10, Lio;

    invoke-virtual {v10, v7}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    move-result-object v7

    check-cast v7, [Landroid/util/Range;

    .line 175
    :goto_23
    invoke-static {v14, v0, v7}, Lis2;->c(Landroid/util/Range;I[Landroid/util/Range;)Landroid/util/Range;

    move-result-object v9

    if-nez v22, :cond_3b

    .line 176
    iget-boolean v10, v1, Lhs2;->j:Z

    if-eqz v10, :cond_3c

    .line 177
    :cond_3b
    invoke-virtual {v9, v14}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    move-result v10

    if-eqz v10, :cond_3d

    :cond_3c
    move-object v7, v9

    goto :goto_24

    .line 178
    :cond_3d
    invoke-static {v7}, Ljava/util/Arrays;->toString([Ljava/lang/Object;)Ljava/lang/String;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    new-instance v2, Ljava/lang/StringBuilder;

    const-string v3, "Target FPS range "

    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v2, v14}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    const-string v3, " is not supported. Max FPS supported by the calculated best combination: "

    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    const-string v0, ". Calculated best FPS range for device: "

    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v2, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    const-string v0, ". Device supported FPS ranges: "

    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-object/from16 v5, v27

    invoke-virtual {v2, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    .line 179
    new-instance v1, Ljava/lang/IllegalArgumentException;

    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    move-result-object v0

    invoke-direct {v1, v0}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    throw v1

    :cond_3e
    move-object/from16 v9, v29

    if-eqz v37, :cond_3f

    .line 180
    invoke-virtual {v9, v3}, Lp31;->b(Ljava/util/List;)[Landroid/util/Range;

    move-result-object v7

    .line 181
    sget-object v9, Lp31;->f:Landroid/util/Range;

    .line 182
    invoke-static {v9, v0, v7}, Lis2;->c(Landroid/util/Range;I[Landroid/util/Range;)Landroid/util/Range;

    move-result-object v7

    .line 183
    :cond_3f
    :goto_24
    invoke-interface {v4}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    move-result-object v4

    const/4 v13, 0x0

    :goto_25
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    move-result v9

    const-string v10, "Null expectedFrameRateRange"

    if-eqz v9, :cond_47

    add-int/lit8 v9, v13, 0x1

    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v11

    check-cast v11, Lm33;

    .line 184
    invoke-static {v13}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v12

    invoke-virtual {v5, v12}, Ljava/util/ArrayList;->indexOf(Ljava/lang/Object;)I

    move-result v12

    invoke-interface {v3, v12}, Ljava/util/List;->get(I)Ljava/lang/Object;

    move-result-object v12

    check-cast v12, Landroid/util/Size;

    .line 185
    invoke-static {v12}, Lqf;->a(Landroid/util/Size;)Ljy2;

    move-result-object v12

    .line 186
    invoke-static/range {v37 .. v37}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v13

    iput-object v13, v12, Ljy2;->Z:Ljava/lang/Object;

    .line 187
    invoke-virtual {v8, v11}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v13

    if-eqz v13, :cond_46

    check-cast v13, Lzi0;

    .line 188
    iput-object v13, v12, Ljy2;->Y:Ljava/lang/Object;

    .line 189
    sget-object v13, Lkq2;->a:Lce;

    .line 190
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 191
    invoke-static {}, Lcu1;->j()Lcu1;

    move-result-object v13

    .line 192
    sget-object v14, Lyp;->k0:Lce;

    invoke-interface {v11, v14}, Lab2;->h(Lce;)Z

    move-result v15

    if-eqz v15, :cond_40

    .line 193
    invoke-interface {v11, v14}, Lab2;->e(Lce;)Ljava/lang/Object;

    move-result-object v15

    .line 194
    invoke-virtual {v13, v14, v15}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 195
    :cond_40
    sget-object v14, Lm33;->N:Lce;

    invoke-interface {v11, v14}, Lab2;->h(Lce;)Z

    move-result v15

    if-eqz v15, :cond_41

    .line 196
    invoke-interface {v11, v14}, Lab2;->e(Lce;)Ljava/lang/Object;

    move-result-object v15

    .line 197
    invoke-virtual {v13, v14, v15}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 198
    :cond_41
    sget-object v14, Lbc1;->X:Lce;

    invoke-interface {v11, v14}, Lab2;->h(Lce;)Z

    move-result v15

    if-eqz v15, :cond_42

    .line 199
    invoke-interface {v11, v14}, Lab2;->e(Lce;)Ljava/lang/Object;

    move-result-object v15

    .line 200
    invoke-virtual {v13, v14, v15}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 201
    :cond_42
    sget-object v14, Lpc1;->n:Lce;

    invoke-interface {v11, v14}, Lab2;->h(Lce;)Z

    move-result v15

    if-eqz v15, :cond_43

    .line 202
    invoke-interface {v11, v14}, Lab2;->e(Lce;)Ljava/lang/Object;

    move-result-object v15

    .line 203
    invoke-virtual {v13, v14, v15}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 204
    :cond_43
    new-instance v14, Lyp;

    const/16 v15, 0x8

    .line 205
    invoke-direct {v14, v13, v15}, Lcg2;-><init>(Ljava/lang/Object;B)V

    .line 206
    iput-object v14, v12, Ljy2;->b0:Ljava/lang/Object;

    .line 207
    iget-boolean v13, v1, Lhs2;->c:Z

    .line 208
    invoke-static {v13}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    move-result-object v13

    iput-object v13, v12, Ljy2;->c0:Ljava/lang/Object;

    .line 209
    sget-object v13, Lqf;->h:Landroid/util/Range;

    invoke-static {v7, v13}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    move-result v13

    if-nez v13, :cond_45

    if-eqz v7, :cond_44

    .line 210
    iput-object v7, v12, Ljy2;->a0:Ljava/lang/Object;

    goto :goto_26

    .line 211
    :cond_44
    invoke-static {v10}, Lkk;->n(Ljava/lang/String;)V

    return-object v21

    .line 212
    :cond_45
    :goto_26
    invoke-virtual {v12}, Ljy2;->b()Lqf;

    move-result-object v10

    invoke-interface {v6, v11, v10}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    move v13, v9

    goto/16 :goto_25

    .line 213
    :cond_46
    invoke-static/range {v28 .. v28}, Lyt2;->d(Ljava/lang/String;)V

    return-object v21

    .line 214
    :cond_47
    new-instance v1, Ljava/util/LinkedHashMap;

    invoke-direct {v1}, Ljava/util/LinkedHashMap;-><init>()V

    if-eqz v30, :cond_67

    .line 215
    iget-object v4, v2, Lfs2;->b:Ljava/util/List;

    .line 216
    iget v5, v2, Lfs2;->d:I

    if-ne v0, v5, :cond_67

    .line 217
    invoke-interface {v3}, Ljava/util/List;->size()I

    move-result v0

    .line 218
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-interface {v4}, Ljava/util/List;->size()I

    move-result v5

    if-ne v0, v5, :cond_67

    .line 219
    invoke-static {v3, v4}, Lp20;->b0(Ljava/lang/Iterable;Ljava/util/List;)Ljava/util/ArrayList;

    move-result-object v0

    .line 220
    invoke-virtual {v0}, Ljava/util/ArrayList;->isEmpty()Z

    move-result v3

    if-nez v3, :cond_49

    .line 221
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    move-result v3

    const/4 v13, 0x0

    :cond_48
    if-ge v13, v3, :cond_49

    invoke-virtual {v0, v13}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v4

    add-int/lit8 v13, v13, 0x1

    check-cast v4, Li12;

    .line 222
    iget-object v5, v4, Li12;->W:Ljava/lang/Object;

    .line 223
    iget-object v4, v4, Li12;->X:Ljava/lang/Object;

    .line 224
    invoke-static {v5, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    move-result v4

    if-nez v4, :cond_48

    goto/16 :goto_30

    .line 225
    :cond_49
    sget-object v0, Lkq2;->a:Lce;

    .line 226
    invoke-virtual/range {v25 .. v25}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 227
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v3, 0x21

    const-string v4, "Null dynamicRange"

    if-lt v0, v3, :cond_60

    .line 228
    new-instance v0, Ljava/util/ArrayList;

    invoke-virtual {v6}, Ljava/util/LinkedHashMap;->keySet()Ljava/util/Set;

    move-result-object v3

    invoke-direct {v0, v3}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 229
    invoke-virtual/range {p2 .. p2}, Ljava/util/ArrayList;->size()I

    move-result v3

    const/4 v13, 0x0

    :cond_4a
    move-object/from16 v8, p2

    if-ge v13, v3, :cond_4b

    invoke-virtual {v8, v13}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v5

    add-int/lit8 v13, v13, 0x1

    check-cast v5, Lqd;

    .line 230
    iget-object v5, v5, Lqd;->f:Lb50;

    if-nez v5, :cond_4a

    .line 231
    invoke-static/range {v28 .. v28}, Lyt2;->d(Ljava/lang/String;)V

    return-object v21

    .line 232
    :cond_4b
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    move-result v3

    const/4 v13, 0x0

    :cond_4c
    if-ge v13, v3, :cond_4e

    invoke-virtual {v0, v13}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v5

    add-int/lit8 v13, v13, 0x1

    check-cast v5, Lm33;

    .line 233
    invoke-virtual {v6, v5}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v5

    if-eqz v5, :cond_4d

    check-cast v5, Lqf;

    .line 234
    iget-object v5, v5, Lqf;->f:Lyp;

    if-nez v5, :cond_4c

    .line 235
    :cond_4d
    invoke-static/range {v28 .. v28}, Lyt2;->d(Ljava/lang/String;)V

    return-object v21

    .line 236
    :cond_4e
    invoke-static {}, Lz0;->g()Landroid/hardware/camera2/CameraCharacteristics$Key;

    move-result-object v3

    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    move-object/from16 v5, v25

    check-cast v5, Lio;

    invoke-virtual {v5, v3}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    move-result-object v3

    check-cast v3, [J

    if-eqz v3, :cond_60

    .line 237
    array-length v5, v3

    if-eqz v5, :cond_60

    .line 238
    new-instance v5, Ljava/util/HashSet;

    invoke-direct {v5}, Ljava/util/HashSet;-><init>()V

    .line 239
    array-length v7, v3

    const/4 v13, 0x0

    :goto_27
    if-ge v13, v7, :cond_4f

    aget-wide v11, v3, v13

    .line 240
    invoke-static {v11, v12}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    move-result-object v9

    invoke-virtual {v5, v9}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    add-int/lit8 v13, v13, 0x1

    goto :goto_27

    .line 241
    :cond_4f
    new-instance v3, Ljava/util/LinkedHashSet;

    invoke-direct {v3}, Ljava/util/LinkedHashSet;-><init>()V

    .line 242
    invoke-virtual {v8}, Ljava/util/ArrayList;->iterator()Ljava/util/Iterator;

    move-result-object v7

    invoke-interface {v7}, Ljava/util/Iterator;->hasNext()Z

    move-result v9

    const-wide/16 v11, 0x0

    if-eqz v9, :cond_52

    invoke-interface {v7}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v7

    check-cast v7, Lqd;

    .line 243
    iget-object v9, v7, Lqd;->f:Lb50;

    .line 244
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 245
    sget-object v13, Lyp;->k0:Lce;

    .line 246
    invoke-interface {v9, v13}, Lb50;->h(Lce;)Z

    move-result v9

    if-eqz v9, :cond_50

    .line 247
    iget-object v7, v7, Lqd;->f:Lb50;

    .line 248
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-interface {v7, v13}, Lb50;->e(Lce;)Ljava/lang/Object;

    move-result-object v7

    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    check-cast v7, Ljava/lang/Number;

    invoke-virtual {v7}, Ljava/lang/Number;->longValue()J

    move-result-wide v13

    cmp-long v7, v13, v11

    if-nez v7, :cond_51

    :cond_50
    move/from16 v7, p3

    :goto_28
    const/4 v13, 0x0

    goto :goto_29

    :cond_51
    move/from16 v13, p3

    const/4 v7, 0x0

    goto :goto_29

    :cond_52
    const/4 v7, 0x0

    goto :goto_28

    .line 249
    :goto_29
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    move-result v9

    const/4 v14, 0x0

    :goto_2a
    if-ge v14, v9, :cond_58

    invoke-virtual {v0, v14}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v15

    add-int/lit8 v14, v14, 0x1

    check-cast v15, Lm33;

    move-wide/from16 p0, v11

    .line 250
    sget-object v11, Lyp;->k0:Lce;

    invoke-interface {v15, v11}, Lab2;->h(Lce;)Z

    move-result v12

    const-string v16, "Either all use cases must have non-default stream use case assigned or none should have it"

    if-nez v12, :cond_53

    if-eqz v13, :cond_54

    .line 251
    invoke-static/range {v16 .. v16}, Lkk;->h(Ljava/lang/String;)V

    return-object v21

    .line 252
    :cond_53
    invoke-interface {v15, v11}, Lab2;->e(Lce;)Ljava/lang/Object;

    move-result-object v11

    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    check-cast v11, Ljava/lang/Number;

    invoke-virtual {v11}, Ljava/lang/Number;->longValue()J

    move-result-wide v11

    cmp-long v15, v11, p0

    if-nez v15, :cond_56

    if-nez v13, :cond_55

    :cond_54
    move-wide/from16 v11, p0

    move/from16 v7, p3

    goto :goto_2a

    .line 253
    :cond_55
    invoke-static/range {v16 .. v16}, Lkk;->h(Ljava/lang/String;)V

    return-object v21

    :cond_56
    if-nez v7, :cond_57

    .line 254
    invoke-static {v11, v12}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    move-result-object v11

    invoke-interface {v3, v11}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    move-wide/from16 v11, p0

    move/from16 v13, p3

    goto :goto_2a

    .line 255
    :cond_57
    invoke-static/range {v16 .. v16}, Lkk;->h(Ljava/lang/String;)V

    return-object v21

    :cond_58
    if-nez v7, :cond_60

    .line 256
    invoke-interface {v3}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    move-result-object v3

    :cond_59
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    move-result v7

    if-eqz v7, :cond_5a

    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v7

    check-cast v7, Ljava/lang/Number;

    invoke-virtual {v7}, Ljava/lang/Number;->longValue()J

    move-result-wide v11

    .line 257
    invoke-static {v11, v12}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    move-result-object v7

    invoke-virtual {v5, v7}, Ljava/util/HashSet;->contains(Ljava/lang/Object;)Z

    move-result v7

    if-nez v7, :cond_59

    goto/16 :goto_2d

    .line 258
    :cond_5a
    invoke-virtual {v8}, Ljava/util/ArrayList;->size()I

    move-result v3

    const/4 v13, 0x0

    :cond_5b
    :goto_2b
    if-ge v13, v3, :cond_5e

    invoke-virtual {v8, v13}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v5

    add-int/lit8 v13, v13, 0x1

    check-cast v5, Lqd;

    .line 259
    iget-object v7, v5, Lqd;->f:Lb50;

    .line 260
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 261
    sget-object v9, Lyp;->k0:Lce;

    .line 262
    invoke-interface {v7, v9}, Lb50;->e(Lce;)Ljava/lang/Object;

    move-result-object v9

    check-cast v9, Ljava/lang/Long;

    .line 263
    invoke-static {v7, v9}, Lkq2;->b(Lb50;Ljava/lang/Long;)Lyp;

    move-result-object v7

    if-eqz v7, :cond_5b

    .line 264
    iget-object v9, v5, Lqd;->c:Landroid/util/Size;

    .line 265
    invoke-static {v9}, Lqf;->a(Landroid/util/Size;)Ljy2;

    move-result-object v9

    .line 266
    iget v11, v5, Lqd;->g:I

    .line 267
    invoke-static {v11}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v11

    iput-object v11, v9, Ljy2;->Z:Ljava/lang/Object;

    .line 268
    iget-object v11, v5, Lqd;->h:Landroid/util/Range;

    if-eqz v11, :cond_5d

    .line 269
    iput-object v11, v9, Ljy2;->a0:Ljava/lang/Object;

    .line 270
    iget-object v11, v5, Lqd;->d:Lzi0;

    if-eqz v11, :cond_5c

    .line 271
    iput-object v11, v9, Ljy2;->Y:Ljava/lang/Object;

    .line 272
    iput-object v7, v9, Ljy2;->b0:Ljava/lang/Object;

    .line 273
    invoke-virtual {v9}, Ljy2;->b()Lqf;

    move-result-object v7

    .line 274
    invoke-interface {v1, v5, v7}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    goto :goto_2b

    .line 275
    :cond_5c
    invoke-static {v4}, Lkk;->n(Ljava/lang/String;)V

    return-object v21

    .line 276
    :cond_5d
    invoke-static {v10}, Lkk;->n(Ljava/lang/String;)V

    return-object v21

    .line 277
    :cond_5e
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    move-result v3

    const/4 v13, 0x0

    :cond_5f
    :goto_2c
    if-ge v13, v3, :cond_67

    invoke-virtual {v0, v13}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v4

    add-int/lit8 v13, v13, 0x1

    check-cast v4, Lm33;

    .line 278
    invoke-virtual {v6, v4}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v5

    check-cast v5, Lqf;

    .line 279
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 280
    iget-object v7, v5, Lqf;->f:Lyp;

    .line 281
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 282
    sget-object v8, Lyp;->k0:Lce;

    .line 283
    invoke-interface {v7, v8}, Lb50;->e(Lce;)Ljava/lang/Object;

    move-result-object v8

    check-cast v8, Ljava/lang/Long;

    .line 284
    invoke-static {v7, v8}, Lkq2;->b(Lb50;Ljava/lang/Long;)Lyp;

    move-result-object v7

    if-eqz v7, :cond_5f

    .line 285
    invoke-virtual {v5}, Lqf;->b()Ljy2;

    move-result-object v5

    .line 286
    iput-object v7, v5, Ljy2;->b0:Ljava/lang/Object;

    .line 287
    invoke-virtual {v5}, Ljy2;->b()Lqf;

    move-result-object v5

    invoke-interface {v6, v4, v5}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    goto :goto_2c

    .line 288
    :cond_60
    :goto_2d
    sget-object v0, Lkq2;->a:Lce;

    .line 289
    invoke-interface/range {v30 .. v30}, Ljava/util/Collection;->size()I

    move-result v0

    const/4 v13, 0x0

    :goto_2e
    if-ge v13, v0, :cond_67

    move-object/from16 v3, v30

    .line 290
    invoke-interface {v3, v13}, Ljava/util/List;->get(I)Ljava/lang/Object;

    move-result-object v5

    check-cast v5, Lns2;

    .line 291
    iget-object v5, v5, Lns2;->c:Ljq2;

    .line 292
    iget-wide v7, v5, Ljq2;->W:J

    .line 293
    invoke-static {v13}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v5

    move-object/from16 v9, v33

    invoke-interface {v9, v5}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    move-result v5

    if-eqz v5, :cond_64

    .line 294
    invoke-static {v13}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v5

    invoke-virtual {v9, v5}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v5

    check-cast v5, Lqd;

    .line 295
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 296
    iget-object v11, v5, Lqd;->f:Lb50;

    .line 297
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 298
    invoke-static {v7, v8}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    move-result-object v7

    .line 299
    invoke-static {v11, v7}, Lkq2;->b(Lb50;Ljava/lang/Long;)Lyp;

    move-result-object v7

    if-eqz v7, :cond_61

    .line 300
    iget-object v8, v5, Lqd;->c:Landroid/util/Size;

    .line 301
    invoke-static {v8}, Lqf;->a(Landroid/util/Size;)Ljy2;

    move-result-object v8

    .line 302
    iget v11, v5, Lqd;->g:I

    .line 303
    invoke-static {v11}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v11

    iput-object v11, v8, Ljy2;->Z:Ljava/lang/Object;

    .line 304
    iget-object v11, v5, Lqd;->h:Landroid/util/Range;

    if-eqz v11, :cond_63

    .line 305
    iput-object v11, v8, Ljy2;->a0:Ljava/lang/Object;

    .line 306
    iget-object v11, v5, Lqd;->d:Lzi0;

    if-eqz v11, :cond_62

    .line 307
    iput-object v11, v8, Ljy2;->Y:Ljava/lang/Object;

    .line 308
    iput-object v7, v8, Ljy2;->b0:Ljava/lang/Object;

    .line 309
    invoke-virtual {v8}, Ljy2;->b()Lqf;

    move-result-object v7

    .line 310
    invoke-interface {v1, v5, v7}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    :cond_61
    move-object/from16 v11, v34

    goto :goto_2f

    .line 311
    :cond_62
    invoke-static {v4}, Lkk;->n(Ljava/lang/String;)V

    return-object v21

    .line 312
    :cond_63
    invoke-static {v10}, Lkk;->n(Ljava/lang/String;)V

    return-object v21

    .line 313
    :cond_64
    invoke-static {v13}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v5

    move-object/from16 v11, v34

    invoke-interface {v11, v5}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    move-result v5

    if-eqz v5, :cond_66

    .line 314
    invoke-static {v13}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v5

    invoke-virtual {v11, v5}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v5

    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    check-cast v5, Lm33;

    .line 315
    invoke-virtual {v6, v5}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v12

    check-cast v12, Lqf;

    .line 316
    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 317
    iget-object v14, v12, Lqf;->f:Lyp;

    .line 318
    invoke-virtual {v14}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 319
    invoke-static {v7, v8}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    move-result-object v7

    .line 320
    invoke-static {v14, v7}, Lkq2;->b(Lb50;Ljava/lang/Long;)Lyp;

    move-result-object v7

    if-eqz v7, :cond_65

    .line 321
    invoke-virtual {v12}, Lqf;->b()Ljy2;

    move-result-object v8

    .line 322
    iput-object v7, v8, Ljy2;->b0:Ljava/lang/Object;

    .line 323
    invoke-virtual {v8}, Ljy2;->b()Lqf;

    move-result-object v7

    .line 324
    invoke-interface {v6, v5, v7}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    :cond_65
    :goto_2f
    add-int/lit8 v13, v13, 0x1

    move-object/from16 v30, v3

    move-object/from16 v33, v9

    move-object/from16 v34, v11

    goto/16 :goto_2e

    .line 325
    :cond_66
    const-string v0, "SurfaceConfig does not map to any use case"

    invoke-static {v0}, Lkk;->l(Ljava/lang/Object;)V

    return-object v21

    .line 326
    :cond_67
    :goto_30
    new-instance v0, Ldt2;

    .line 327
    iget v2, v2, Lfs2;->e:I

    .line 328
    invoke-direct {v0, v6, v1, v2}, Ldt2;-><init>(Ljava/util/LinkedHashMap;Ljava/util/LinkedHashMap;I)V

    return-object v0

    :cond_68
    move-object/from16 v8, p2

    move-object/from16 v5, v27

    .line 329
    const-string v1, " and Hardware level: "

    const-string v2, ". May be the specified resolution is too large and not supported. Existing surfaces: "

    .line 330
    iget v0, v0, Lis2;->e:I

    move-object/from16 v10, v24

    move-object/from16 v15, v26

    invoke-static {v15, v10, v1, v2, v0}, Les2;->n(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;I)Ljava/lang/StringBuilder;

    move-result-object v0

    .line 331
    invoke-virtual {v0, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    move-object/from16 v13, v23

    invoke-virtual {v0, v13}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    invoke-virtual {v0, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    .line 332
    new-instance v1, Ljava/lang/IllegalArgumentException;

    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    move-result-object v0

    invoke-direct {v1, v0}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    throw v1

    .line 333
    :cond_69
    const-string v0, "Failed to find supported resolutions."

    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    return-object v21
.end method

.method public final p(IILandroid/util/Size;Ljq2;)Lns2;
    .locals 7

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lns2;->e:Ljq2;

    .line 5
    .line 6
    invoke-virtual {p0, p2}, Lis2;->m(I)Lwf;

    .line 7
    .line 8
    .line 9
    move-result-object v3

    .line 10
    sget-object v5, Lls2;->X:Lls2;

    .line 11
    .line 12
    move v4, p1

    .line 13
    move v1, p2

    .line 14
    move-object v2, p3

    .line 15
    move-object v6, p4

    .line 16
    invoke-static/range {v1 .. v6}, La24;->j(ILandroid/util/Size;Lwf;ILls2;Ljq2;)Lns2;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0
.end method

.method public final q(Ljava/util/LinkedHashMap;ILandroid/util/Rational;)V
    .locals 1

    .line 1
    iget-object p0, p0, Lis2;->x:Lup2;

    .line 2
    .line 3
    iget-object p0, p0, Lup2;->g:Lcg2;

    .line 4
    .line 5
    iget-object p0, p0, Lcg2;->X:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast p0, Landroid/hardware/camera2/params/StreamConfigurationMap;

    .line 8
    .line 9
    const/4 v0, 0x1

    .line 10
    invoke-static {p0, p2, v0, p3}, Lis2;->e(Landroid/hardware/camera2/params/StreamConfigurationMap;IZLandroid/util/Rational;)Landroid/util/Size;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    if-eqz p0, :cond_0

    .line 15
    .line 16
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 17
    .line 18
    .line 19
    move-result-object p2

    .line 20
    invoke-interface {p1, p2, p0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    :cond_0
    return-void
.end method

.method public final r(Ljava/util/LinkedHashMap;Landroid/util/Size;I)V
    .locals 2

    .line 1
    iget-boolean v0, p0, Lis2;->q:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    iget-object p0, p0, Lis2;->x:Lup2;

    .line 7
    .line 8
    iget-object p0, p0, Lup2;->g:Lcg2;

    .line 9
    .line 10
    iget-object p0, p0, Lcg2;->X:Ljava/lang/Object;

    .line 11
    .line 12
    check-cast p0, Landroid/hardware/camera2/params/StreamConfigurationMap;

    .line 13
    .line 14
    const/4 v0, 0x0

    .line 15
    const/4 v1, 0x0

    .line 16
    invoke-static {p0, p3, v1, v0}, Lis2;->e(Landroid/hardware/camera2/params/StreamConfigurationMap;IZLandroid/util/Rational;)Landroid/util/Size;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    invoke-static {p3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 21
    .line 22
    .line 23
    move-result-object p3

    .line 24
    if-eqz p0, :cond_1

    .line 25
    .line 26
    filled-new-array {p2, p0}, [Landroid/util/Size;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    invoke-static {p0}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    new-instance p2, Lo30;

    .line 35
    .line 36
    invoke-direct {p2, v1}, Lo30;-><init>(Z)V

    .line 37
    .line 38
    .line 39
    invoke-static {p0, p2}, Ljava/util/Collections;->min(Ljava/util/Collection;Ljava/util/Comparator;)Ljava/lang/Object;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    move-object p2, p0

    .line 44
    check-cast p2, Landroid/util/Size;

    .line 45
    .line 46
    :cond_1
    invoke-interface {p1, p3, p2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    return-void
.end method

.method public final s(Lhs2;)V
    .locals 12

    .line 1
    iget v0, p1, Lhs2;->a:I

    .line 2
    .line 3
    iget-boolean v1, p1, Lhs2;->g:Z

    .line 4
    .line 5
    if-eqz v0, :cond_8

    .line 6
    .line 7
    iget-boolean v2, p1, Lhs2;->e:Z

    .line 8
    .line 9
    const-string v3, "CONCURRENT_CAMERA"

    .line 10
    .line 11
    const-string v4, "ULTRA_HIGH_RESOLUTION_CAMERA"

    .line 12
    .line 13
    const-string v5, "DEFAULT"

    .line 14
    .line 15
    const/4 v6, 0x2

    .line 16
    const/4 v7, 0x1

    .line 17
    const-string v8, " camera mode."

    .line 18
    .line 19
    const-string v9, "Camera device Id is "

    .line 20
    .line 21
    iget-object v10, p0, Lis2;->d:Ljava/lang/String;

    .line 22
    .line 23
    if-nez v2, :cond_5

    .line 24
    .line 25
    iget-byte v2, p1, Lhs2;->b:B

    .line 26
    .line 27
    const/16 v11, 0xa

    .line 28
    .line 29
    if-eq v2, v11, :cond_2

    .line 30
    .line 31
    if-eqz v1, :cond_8

    .line 32
    .line 33
    if-eq v0, v7, :cond_1

    .line 34
    .line 35
    if-eq v0, v6, :cond_0

    .line 36
    .line 37
    move-object v3, v5

    .line 38
    goto :goto_0

    .line 39
    :cond_0
    move-object v3, v4

    .line 40
    :cond_1
    :goto_0
    const-string p0, ". feature combination is not currently supported in "

    .line 41
    .line 42
    invoke-static {v9, v10, p0, v3, v8}, Les2;->k(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    invoke-static {p0}, Lkk;->e(Ljava/lang/Object;)V

    .line 47
    .line 48
    .line 49
    return-void

    .line 50
    :cond_2
    if-eq v0, v7, :cond_4

    .line 51
    .line 52
    if-eq v0, v6, :cond_3

    .line 53
    .line 54
    move-object v3, v5

    .line 55
    goto :goto_1

    .line 56
    :cond_3
    move-object v3, v4

    .line 57
    :cond_4
    :goto_1
    const-string p0, ". 10 bit dynamic range is not currently supported in "

    .line 58
    .line 59
    invoke-static {v9, v10, p0, v3, v8}, Les2;->k(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 60
    .line 61
    .line 62
    move-result-object p0

    .line 63
    invoke-static {p0}, Lkk;->e(Ljava/lang/Object;)V

    .line 64
    .line 65
    .line 66
    return-void

    .line 67
    :cond_5
    if-eq v0, v7, :cond_7

    .line 68
    .line 69
    if-eq v0, v6, :cond_6

    .line 70
    .line 71
    move-object v3, v5

    .line 72
    goto :goto_2

    .line 73
    :cond_6
    move-object v3, v4

    .line 74
    :cond_7
    :goto_2
    const-string p0, ". Ultra HDR is not currently supported in "

    .line 75
    .line 76
    invoke-static {v9, v10, p0, v3, v8}, Les2;->k(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 77
    .line 78
    .line 79
    move-result-object p0

    .line 80
    invoke-static {p0}, Lkk;->e(Ljava/lang/Object;)V

    .line 81
    .line 82
    .line 83
    return-void

    .line 84
    :cond_8
    iget-boolean p1, p1, Lhs2;->f:Z

    .line 85
    .line 86
    if-eqz p1, :cond_a

    .line 87
    .line 88
    if-nez v1, :cond_9

    .line 89
    .line 90
    iget-object p0, p0, Lis2;->C:Lp31;

    .line 91
    .line 92
    iget-object p0, p0, Lp31;->b:Lxt2;

    .line 93
    .line 94
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 95
    .line 96
    .line 97
    move-result-object p0

    .line 98
    check-cast p0, Ljava/lang/Boolean;

    .line 99
    .line 100
    invoke-virtual {p0}, Ljava/lang/Boolean;->booleanValue()Z

    .line 101
    .line 102
    .line 103
    move-result p0

    .line 104
    if-nez p0, :cond_a

    .line 105
    .line 106
    const-string p0, "High-speed session is not supported on this device."

    .line 107
    .line 108
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 109
    .line 110
    .line 111
    return-void

    .line 112
    :cond_9
    const-string p0, "High-speed session is not supported with feature combination"

    .line 113
    .line 114
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 115
    .line 116
    .line 117
    :cond_a
    return-void
.end method
