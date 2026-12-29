.class public final synthetic Lz3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:B


# direct methods
.method public synthetic constructor <init>(B)V
    .locals 0

    .line 8
    iput-byte p1, p0, Lz3;->W:B

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;B)V
    .locals 0

    .line 9
    iput-byte p2, p0, Lz3;->W:B

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lrf0;Lqf0;)V
    .locals 0

    .line 1
    const/4 p1, 0x7

    .line 2
    iput-byte p1, p0, Lz3;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 25

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-byte v0, v0, Lz3;->W:B

    .line 4
    .line 5
    const/4 v1, 0x1

    .line 6
    sget-object v2, Lms2;->W:Lms2;

    .line 7
    .line 8
    const/4 v3, 0x0

    .line 9
    sget-object v4, Ln13;->a:Ln13;

    .line 10
    .line 11
    packed-switch v0, :pswitch_data_0

    .line 12
    .line 13
    .line 14
    sget-object v0, Lxi1;->b:Lwi1;

    .line 15
    .line 16
    return-object v0

    .line 17
    :pswitch_0
    sget-object v0, Lqi1;->a:Lo52;

    .line 18
    .line 19
    return-object v0

    .line 20
    :pswitch_1
    sget-object v0, Lti1;->b:Lbk2;

    .line 21
    .line 22
    return-object v0

    .line 23
    :pswitch_2
    sget-object v0, Lbj1;->b:Lbk2;

    .line 24
    .line 25
    return-object v0

    .line 26
    :pswitch_3
    return-object v4

    .line 27
    :pswitch_4
    invoke-static {}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->b()Landroid/graphics/drawable/ColorDrawable;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    return-object v0

    .line 32
    :pswitch_5
    return-object v4

    .line 33
    :pswitch_6
    sget-object v0, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 34
    .line 35
    return-object v0

    .line 36
    :pswitch_7
    new-instance v0, Lkc1;

    .line 37
    .line 38
    invoke-direct {v0}, Lkc1;-><init>()V

    .line 39
    .line 40
    .line 41
    return-object v0

    .line 42
    :pswitch_8
    new-instance v0, Landroid/graphics/PointF;

    .line 43
    .line 44
    const/high16 v1, 0x3f000000    # 0.5f

    .line 45
    .line 46
    invoke-direct {v0, v1, v1}, Landroid/graphics/PointF;-><init>(FF)V

    .line 47
    .line 48
    .line 49
    new-instance v1, Lns1;

    .line 50
    .line 51
    iget v2, v0, Landroid/graphics/PointF;->x:F

    .line 52
    .line 53
    iget v0, v0, Landroid/graphics/PointF;->y:F

    .line 54
    .line 55
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 56
    .line 57
    .line 58
    iput v2, v1, Lns1;->a:F

    .line 59
    .line 60
    iput v0, v1, Lns1;->b:F

    .line 61
    .line 62
    const v0, 0x3e19999a    # 0.15f

    .line 63
    .line 64
    .line 65
    iput v0, v1, Lns1;->c:F

    .line 66
    .line 67
    iput-object v3, v1, Lns1;->d:Landroid/util/Rational;

    .line 68
    .line 69
    return-object v1

    .line 70
    :pswitch_9
    return-object v4

    .line 71
    :pswitch_a
    new-instance v0, Ljava/util/ArrayList;

    .line 72
    .line 73
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 74
    .line 75
    .line 76
    new-instance v1, Ljs2;

    .line 77
    .line 78
    invoke-direct {v1}, Ljs2;-><init>()V

    .line 79
    .line 80
    .line 81
    sget-object v3, Lns2;->e:Ljq2;

    .line 82
    .line 83
    sget-object v3, Lks2;->d0:Lks2;

    .line 84
    .line 85
    sget-object v4, Lns2;->e:Ljq2;

    .line 86
    .line 87
    invoke-static {v2, v3, v4}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 88
    .line 89
    .line 90
    move-result-object v5

    .line 91
    invoke-virtual {v1, v5}, Ljs2;->a(Lns2;)V

    .line 92
    .line 93
    .line 94
    invoke-static {v2, v3, v4}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 95
    .line 96
    .line 97
    move-result-object v5

    .line 98
    invoke-virtual {v1, v5}, Ljs2;->a(Lns2;)V

    .line 99
    .line 100
    .line 101
    invoke-static {v0, v1}, Lo50;->j(Ljava/util/ArrayList;Ljs2;)Ljs2;

    .line 102
    .line 103
    .line 104
    move-result-object v1

    .line 105
    invoke-static {v2, v3, v4}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 106
    .line 107
    .line 108
    move-result-object v5

    .line 109
    invoke-virtual {v1, v5}, Ljs2;->a(Lns2;)V

    .line 110
    .line 111
    .line 112
    sget-object v5, Lks2;->f0:Lks2;

    .line 113
    .line 114
    invoke-static {v2, v5, v4}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 115
    .line 116
    .line 117
    move-result-object v5

    .line 118
    invoke-virtual {v1, v5}, Ljs2;->a(Lns2;)V

    .line 119
    .line 120
    .line 121
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 122
    .line 123
    .line 124
    new-instance v1, Ljs2;

    .line 125
    .line 126
    invoke-direct {v1}, Ljs2;-><init>()V

    .line 127
    .line 128
    .line 129
    invoke-static {v2, v3, v4}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 130
    .line 131
    .line 132
    move-result-object v5

    .line 133
    invoke-virtual {v1, v5}, Ljs2;->a(Lns2;)V

    .line 134
    .line 135
    .line 136
    sget-object v5, Lks2;->g0:Lks2;

    .line 137
    .line 138
    invoke-static {v2, v5, v4}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 139
    .line 140
    .line 141
    move-result-object v5

    .line 142
    invoke-virtual {v1, v5}, Ljs2;->a(Lns2;)V

    .line 143
    .line 144
    .line 145
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 146
    .line 147
    .line 148
    new-instance v1, Ljs2;

    .line 149
    .line 150
    invoke-direct {v1}, Ljs2;-><init>()V

    .line 151
    .line 152
    .line 153
    invoke-static {v2, v3, v4}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 154
    .line 155
    .line 156
    move-result-object v5

    .line 157
    invoke-virtual {v1, v5}, Ljs2;->a(Lns2;)V

    .line 158
    .line 159
    .line 160
    sget-object v5, Lms2;->X:Lms2;

    .line 161
    .line 162
    invoke-static {v5, v3, v4}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 163
    .line 164
    .line 165
    move-result-object v5

    .line 166
    invoke-virtual {v1, v5}, Ljs2;->a(Lns2;)V

    .line 167
    .line 168
    .line 169
    invoke-static {v2, v3, v4}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 170
    .line 171
    .line 172
    move-result-object v2

    .line 173
    invoke-virtual {v1, v2}, Ljs2;->a(Lns2;)V

    .line 174
    .line 175
    .line 176
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 177
    .line 178
    .line 179
    return-object v0

    .line 180
    :pswitch_b
    sget-object v0, Lr21;->a:Lxt2;

    .line 181
    .line 182
    new-instance v0, Ljava/util/ArrayList;

    .line 183
    .line 184
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 185
    .line 186
    .line 187
    new-instance v1, Ljs2;

    .line 188
    .line 189
    invoke-direct {v1}, Ljs2;-><init>()V

    .line 190
    .line 191
    .line 192
    sget-object v3, Lns2;->e:Ljq2;

    .line 193
    .line 194
    sget-object v3, Lks2;->d0:Lks2;

    .line 195
    .line 196
    sget-object v4, Lns2;->e:Ljq2;

    .line 197
    .line 198
    invoke-static {v2, v3, v4}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 199
    .line 200
    .line 201
    move-result-object v5

    .line 202
    invoke-virtual {v1, v5}, Ljs2;->a(Lns2;)V

    .line 203
    .line 204
    .line 205
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 206
    .line 207
    .line 208
    new-instance v1, Ljs2;

    .line 209
    .line 210
    invoke-direct {v1}, Ljs2;-><init>()V

    .line 211
    .line 212
    .line 213
    sget-object v5, Lks2;->a0:Lks2;

    .line 214
    .line 215
    invoke-static {v2, v5, v4}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 216
    .line 217
    .line 218
    move-result-object v2

    .line 219
    invoke-virtual {v1, v2}, Ljs2;->a(Lns2;)V

    .line 220
    .line 221
    .line 222
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 223
    .line 224
    .line 225
    sget-object v1, Lks2;->k0:Lks2;

    .line 226
    .line 227
    invoke-static {v3, v1}, Lr21;->a(Lks2;Lks2;)Ljava/util/ArrayList;

    .line 228
    .line 229
    .line 230
    move-result-object v2

    .line 231
    invoke-virtual {v0, v2}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 232
    .line 233
    .line 234
    sget-object v2, Lks2;->g0:Lks2;

    .line 235
    .line 236
    invoke-static {v3, v2}, Lr21;->a(Lks2;Lks2;)Ljava/util/ArrayList;

    .line 237
    .line 238
    .line 239
    move-result-object v4

    .line 240
    invoke-virtual {v0, v4}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 241
    .line 242
    .line 243
    sget-object v4, Lks2;->f0:Lks2;

    .line 244
    .line 245
    invoke-static {v3, v4}, Lr21;->a(Lks2;Lks2;)Ljava/util/ArrayList;

    .line 246
    .line 247
    .line 248
    move-result-object v4

    .line 249
    invoke-virtual {v0, v4}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 250
    .line 251
    .line 252
    invoke-static {v3, v3}, Lr21;->a(Lks2;Lks2;)Ljava/util/ArrayList;

    .line 253
    .line 254
    .line 255
    move-result-object v4

    .line 256
    invoke-virtual {v0, v4}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 257
    .line 258
    .line 259
    invoke-static {v5, v1}, Lr21;->a(Lks2;Lks2;)Ljava/util/ArrayList;

    .line 260
    .line 261
    .line 262
    move-result-object v1

    .line 263
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 264
    .line 265
    .line 266
    invoke-static {v5, v2}, Lr21;->a(Lks2;Lks2;)Ljava/util/ArrayList;

    .line 267
    .line 268
    .line 269
    move-result-object v1

    .line 270
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 271
    .line 272
    .line 273
    invoke-static {v5, v3}, Lr21;->a(Lks2;Lks2;)Ljava/util/ArrayList;

    .line 274
    .line 275
    .line 276
    move-result-object v1

    .line 277
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 278
    .line 279
    .line 280
    sget-object v1, Lks2;->Z:Lks2;

    .line 281
    .line 282
    sget-object v2, Lks2;->j0:Lks2;

    .line 283
    .line 284
    invoke-static {v1, v2}, Lr21;->a(Lks2;Lks2;)Ljava/util/ArrayList;

    .line 285
    .line 286
    .line 287
    move-result-object v1

    .line 288
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 289
    .line 290
    .line 291
    sget-object v1, Lks2;->c0:Lks2;

    .line 292
    .line 293
    invoke-static {v1, v2}, Lr21;->a(Lks2;Lks2;)Ljava/util/ArrayList;

    .line 294
    .line 295
    .line 296
    move-result-object v1

    .line 297
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 298
    .line 299
    .line 300
    return-object v0

    .line 301
    :pswitch_c
    :try_start_0
    sget-object v0, Lhy0;->Y:Lkotlin/Lazy;

    .line 302
    .line 303
    invoke-interface {v0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 304
    .line 305
    .line 306
    move-result-object v0

    .line 307
    check-cast v0, Ljava/lang/reflect/Method;

    .line 308
    .line 309
    if-eqz v0, :cond_0

    .line 310
    .line 311
    invoke-virtual {v0}, Ljava/lang/reflect/Method;->getReturnType()Ljava/lang/Class;

    .line 312
    .line 313
    .line 314
    move-result-object v0

    .line 315
    if-eqz v0, :cond_0

    .line 316
    .line 317
    const-string v1, "beginTransaction"

    .line 318
    .line 319
    sget-object v2, Ljava/lang/Integer;->TYPE:Ljava/lang/Class;

    .line 320
    .line 321
    const-class v4, Landroid/database/sqlite/SQLiteTransactionListener;

    .line 322
    .line 323
    const-class v5, Landroid/os/CancellationSignal;

    .line 324
    .line 325
    filled-new-array {v2, v4, v2, v5}, [Ljava/lang/Class;

    .line 326
    .line 327
    .line 328
    move-result-object v2

    .line 329
    invoke-virtual {v0, v1, v2}, Ljava/lang/Class;->getDeclaredMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 330
    .line 331
    .line 332
    move-result-object v3
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 333
    :catchall_0
    :cond_0
    return-object v3

    .line 334
    :pswitch_d
    :try_start_1
    const-class v0, Landroid/database/sqlite/SQLiteDatabase;

    .line 335
    .line 336
    const-string v2, "getThreadSession"

    .line 337
    .line 338
    invoke-virtual {v0, v2, v3}, Ljava/lang/Class;->getDeclaredMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 339
    .line 340
    .line 341
    move-result-object v0

    .line 342
    invoke-virtual {v0, v1}, Ljava/lang/reflect/AccessibleObject;->setAccessible(Z)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 343
    .line 344
    .line 345
    move-object v3, v0

    .line 346
    :catchall_1
    return-object v3

    .line 347
    :pswitch_e
    invoke-static {}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->j()Ljava/lang/Class;

    .line 348
    .line 349
    .line 350
    move-result-object v0

    .line 351
    return-object v0

    .line 352
    :pswitch_f
    invoke-static {}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->e()Ljava/lang/Class;

    .line 353
    .line 354
    .line 355
    move-result-object v0

    .line 356
    return-object v0

    .line 357
    :pswitch_10
    const-string v0, "audio/vorbis"

    .line 358
    .line 359
    sget-object v1, Ldj0;->a:Ljava/lang/String;

    .line 360
    .line 361
    filled-new-array {v0, v1}, [Ljava/lang/String;

    .line 362
    .line 363
    .line 364
    move-result-object v0

    .line 365
    invoke-static {v0}, Lbb;->t([Ljava/lang/Object;)Ljava/util/ArrayList;

    .line 366
    .line 367
    .line 368
    move-result-object v0

    .line 369
    return-object v0

    .line 370
    :pswitch_11
    const-string v0, "audio/3gpp"

    .line 371
    .line 372
    const-string v1, "audio/amr-wb"

    .line 373
    .line 374
    const-string v2, "audio/mp4a-latm"

    .line 375
    .line 376
    filled-new-array {v2, v0, v1}, [Ljava/lang/String;

    .line 377
    .line 378
    .line 379
    move-result-object v0

    .line 380
    invoke-static {v0}, Lbb;->t([Ljava/lang/Object;)Ljava/util/ArrayList;

    .line 381
    .line 382
    .line 383
    move-result-object v0

    .line 384
    return-object v0

    .line 385
    :pswitch_12
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 386
    .line 387
    .line 388
    move-result-object v0

    .line 389
    sget-object v2, Ldj0;->a:Ljava/lang/String;

    .line 390
    .line 391
    new-instance v2, Ljava/util/LinkedHashMap;

    .line 392
    .line 393
    invoke-direct {v2}, Ljava/util/LinkedHashMap;-><init>()V

    .line 394
    .line 395
    .line 396
    const/4 v3, 0x0

    .line 397
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 398
    .line 399
    .line 400
    move-result-object v4

    .line 401
    invoke-virtual {v2, v4}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 402
    .line 403
    .line 404
    move-result-object v5

    .line 405
    if-nez v5, :cond_1

    .line 406
    .line 407
    new-instance v5, Ljava/util/LinkedHashMap;

    .line 408
    .line 409
    invoke-direct {v5}, Ljava/util/LinkedHashMap;-><init>()V

    .line 410
    .line 411
    .line 412
    invoke-interface {v2, v4, v5}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 413
    .line 414
    .line 415
    :cond_1
    check-cast v5, Ljava/util/Map;

    .line 416
    .line 417
    new-instance v6, Lpw;

    .line 418
    .line 419
    invoke-direct {v6, v3, v5}, Lpw;-><init>(ILjava/util/Map;)V

    .line 420
    .line 421
    .line 422
    sget-object v5, Ldj0;->c:Ljava/lang/String;

    .line 423
    .line 424
    const-string v7, "video/avc"

    .line 425
    .line 426
    const-string v8, "video/mp4v-es"

    .line 427
    .line 428
    const-string v9, "video/3gpp"

    .line 429
    .line 430
    const-string v10, "video/hevc"

    .line 431
    .line 432
    filled-new-array {v7, v8, v9, v10, v5}, [Ljava/lang/String;

    .line 433
    .line 434
    .line 435
    move-result-object v11

    .line 436
    invoke-static {v11}, Lbb;->t([Ljava/lang/Object;)Ljava/util/ArrayList;

    .line 437
    .line 438
    .line 439
    move-result-object v11

    .line 440
    invoke-static {}, Ldj0;->d()Ljava/util/List;

    .line 441
    .line 442
    .line 443
    move-result-object v12

    .line 444
    invoke-virtual {v6, v11, v12}, Lpw;->d(Ljava/util/List;Ljava/util/List;)V

    .line 445
    .line 446
    .line 447
    invoke-virtual {v2, v0}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 448
    .line 449
    .line 450
    move-result-object v6

    .line 451
    if-nez v6, :cond_2

    .line 452
    .line 453
    new-instance v6, Ljava/util/LinkedHashMap;

    .line 454
    .line 455
    invoke-direct {v6}, Ljava/util/LinkedHashMap;-><init>()V

    .line 456
    .line 457
    .line 458
    invoke-interface {v2, v0, v6}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 459
    .line 460
    .line 461
    :cond_2
    check-cast v6, Ljava/util/Map;

    .line 462
    .line 463
    new-instance v11, Lpw;

    .line 464
    .line 465
    invoke-direct {v11, v1, v6}, Lpw;-><init>(ILjava/util/Map;)V

    .line 466
    .line 467
    .line 468
    const-string v6, "video/x-vnd.on2.vp8"

    .line 469
    .line 470
    const-string v12, "video/x-vnd.on2.vp9"

    .line 471
    .line 472
    filled-new-array {v6, v12}, [Ljava/lang/String;

    .line 473
    .line 474
    .line 475
    move-result-object v13

    .line 476
    invoke-static {v13}, Lbb;->t([Ljava/lang/Object;)Ljava/util/ArrayList;

    .line 477
    .line 478
    .line 479
    move-result-object v13

    .line 480
    invoke-static {}, Ldj0;->e()Ljava/util/List;

    .line 481
    .line 482
    .line 483
    move-result-object v14

    .line 484
    invoke-virtual {v11, v13, v14}, Lpw;->d(Ljava/util/List;Ljava/util/List;)V

    .line 485
    .line 486
    .line 487
    new-instance v11, Lhv0;

    .line 488
    .line 489
    invoke-direct {v11, v2}, Lhv0;-><init>(Ljava/util/LinkedHashMap;)V

    .line 490
    .line 491
    .line 492
    new-instance v13, Li12;

    .line 493
    .line 494
    sget-object v2, Lzi0;->d:Lzi0;

    .line 495
    .line 496
    invoke-direct {v13, v2, v11}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 497
    .line 498
    .line 499
    new-instance v2, Ljava/util/LinkedHashMap;

    .line 500
    .line 501
    invoke-direct {v2}, Ljava/util/LinkedHashMap;-><init>()V

    .line 502
    .line 503
    .line 504
    invoke-virtual {v2, v4}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 505
    .line 506
    .line 507
    move-result-object v11

    .line 508
    if-nez v11, :cond_3

    .line 509
    .line 510
    new-instance v11, Ljava/util/LinkedHashMap;

    .line 511
    .line 512
    invoke-direct {v11}, Ljava/util/LinkedHashMap;-><init>()V

    .line 513
    .line 514
    .line 515
    invoke-interface {v2, v4, v11}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 516
    .line 517
    .line 518
    :cond_3
    check-cast v11, Ljava/util/Map;

    .line 519
    .line 520
    new-instance v14, Lpw;

    .line 521
    .line 522
    invoke-direct {v14, v3, v11}, Lpw;-><init>(ILjava/util/Map;)V

    .line 523
    .line 524
    .line 525
    filled-new-array {v7, v8, v9, v10, v5}, [Ljava/lang/String;

    .line 526
    .line 527
    .line 528
    move-result-object v7

    .line 529
    invoke-static {v7}, Lbb;->t([Ljava/lang/Object;)Ljava/util/ArrayList;

    .line 530
    .line 531
    .line 532
    move-result-object v7

    .line 533
    invoke-static {}, Ldj0;->d()Ljava/util/List;

    .line 534
    .line 535
    .line 536
    move-result-object v8

    .line 537
    invoke-virtual {v14, v7, v8}, Lpw;->d(Ljava/util/List;Ljava/util/List;)V

    .line 538
    .line 539
    .line 540
    invoke-virtual {v2, v0}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 541
    .line 542
    .line 543
    move-result-object v7

    .line 544
    if-nez v7, :cond_4

    .line 545
    .line 546
    new-instance v7, Ljava/util/LinkedHashMap;

    .line 547
    .line 548
    invoke-direct {v7}, Ljava/util/LinkedHashMap;-><init>()V

    .line 549
    .line 550
    .line 551
    invoke-interface {v2, v0, v7}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 552
    .line 553
    .line 554
    :cond_4
    check-cast v7, Ljava/util/Map;

    .line 555
    .line 556
    new-instance v8, Lpw;

    .line 557
    .line 558
    invoke-direct {v8, v1, v7}, Lpw;-><init>(ILjava/util/Map;)V

    .line 559
    .line 560
    .line 561
    filled-new-array {v6, v12}, [Ljava/lang/String;

    .line 562
    .line 563
    .line 564
    move-result-object v6

    .line 565
    invoke-static {v6}, Lbb;->t([Ljava/lang/Object;)Ljava/util/ArrayList;

    .line 566
    .line 567
    .line 568
    move-result-object v6

    .line 569
    invoke-static {}, Ldj0;->e()Ljava/util/List;

    .line 570
    .line 571
    .line 572
    move-result-object v7

    .line 573
    invoke-virtual {v8, v6, v7}, Lpw;->d(Ljava/util/List;Ljava/util/List;)V

    .line 574
    .line 575
    .line 576
    new-instance v6, Lhv0;

    .line 577
    .line 578
    invoke-direct {v6, v2}, Lhv0;-><init>(Ljava/util/LinkedHashMap;)V

    .line 579
    .line 580
    .line 581
    new-instance v14, Li12;

    .line 582
    .line 583
    sget-object v2, Lzi0;->k:Lzi0;

    .line 584
    .line 585
    invoke-direct {v14, v2, v6}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 586
    .line 587
    .line 588
    invoke-static {}, Ldj0;->c()Lhv0;

    .line 589
    .line 590
    .line 591
    move-result-object v2

    .line 592
    new-instance v15, Li12;

    .line 593
    .line 594
    sget-object v6, Lzi0;->f:Lzi0;

    .line 595
    .line 596
    invoke-direct {v15, v6, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 597
    .line 598
    .line 599
    invoke-static {}, Ldj0;->c()Lhv0;

    .line 600
    .line 601
    .line 602
    move-result-object v2

    .line 603
    new-instance v6, Li12;

    .line 604
    .line 605
    sget-object v7, Lzi0;->l:Lzi0;

    .line 606
    .line 607
    invoke-direct {v6, v7, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 608
    .line 609
    .line 610
    new-instance v2, Ljava/util/LinkedHashMap;

    .line 611
    .line 612
    invoke-direct {v2}, Ljava/util/LinkedHashMap;-><init>()V

    .line 613
    .line 614
    .line 615
    invoke-virtual {v2, v4}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 616
    .line 617
    .line 618
    move-result-object v7

    .line 619
    if-nez v7, :cond_5

    .line 620
    .line 621
    new-instance v7, Ljava/util/LinkedHashMap;

    .line 622
    .line 623
    invoke-direct {v7}, Ljava/util/LinkedHashMap;-><init>()V

    .line 624
    .line 625
    .line 626
    invoke-interface {v2, v4, v7}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 627
    .line 628
    .line 629
    :cond_5
    check-cast v7, Ljava/util/Map;

    .line 630
    .line 631
    new-instance v8, Lpw;

    .line 632
    .line 633
    invoke-direct {v8, v3, v7}, Lpw;-><init>(ILjava/util/Map;)V

    .line 634
    .line 635
    .line 636
    sget-object v7, Ldj0;->d:Ljava/lang/String;

    .line 637
    .line 638
    filled-new-array {v10, v5, v7}, [Ljava/lang/String;

    .line 639
    .line 640
    .line 641
    move-result-object v9

    .line 642
    invoke-static {v9}, Lbb;->t([Ljava/lang/Object;)Ljava/util/ArrayList;

    .line 643
    .line 644
    .line 645
    move-result-object v9

    .line 646
    invoke-static {}, Ldj0;->d()Ljava/util/List;

    .line 647
    .line 648
    .line 649
    move-result-object v11

    .line 650
    invoke-virtual {v8, v9, v11}, Lpw;->d(Ljava/util/List;Ljava/util/List;)V

    .line 651
    .line 652
    .line 653
    invoke-virtual {v2, v0}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 654
    .line 655
    .line 656
    move-result-object v8

    .line 657
    if-nez v8, :cond_6

    .line 658
    .line 659
    new-instance v8, Ljava/util/LinkedHashMap;

    .line 660
    .line 661
    invoke-direct {v8}, Ljava/util/LinkedHashMap;-><init>()V

    .line 662
    .line 663
    .line 664
    invoke-interface {v2, v0, v8}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 665
    .line 666
    .line 667
    :cond_6
    check-cast v8, Ljava/util/Map;

    .line 668
    .line 669
    new-instance v9, Lpw;

    .line 670
    .line 671
    invoke-direct {v9, v1, v8}, Lpw;-><init>(ILjava/util/Map;)V

    .line 672
    .line 673
    .line 674
    invoke-static {v12}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 675
    .line 676
    .line 677
    move-result-object v8

    .line 678
    invoke-static {}, Ldj0;->e()Ljava/util/List;

    .line 679
    .line 680
    .line 681
    move-result-object v11

    .line 682
    invoke-virtual {v9, v8, v11}, Lpw;->d(Ljava/util/List;Ljava/util/List;)V

    .line 683
    .line 684
    .line 685
    new-instance v8, Lhv0;

    .line 686
    .line 687
    invoke-direct {v8, v2}, Lhv0;-><init>(Ljava/util/LinkedHashMap;)V

    .line 688
    .line 689
    .line 690
    new-instance v2, Li12;

    .line 691
    .line 692
    sget-object v9, Lzi0;->g:Lzi0;

    .line 693
    .line 694
    invoke-direct {v2, v9, v8}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 695
    .line 696
    .line 697
    new-instance v8, Ljava/util/LinkedHashMap;

    .line 698
    .line 699
    invoke-direct {v8}, Ljava/util/LinkedHashMap;-><init>()V

    .line 700
    .line 701
    .line 702
    invoke-virtual {v8, v4}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 703
    .line 704
    .line 705
    move-result-object v9

    .line 706
    if-nez v9, :cond_7

    .line 707
    .line 708
    new-instance v9, Ljava/util/LinkedHashMap;

    .line 709
    .line 710
    invoke-direct {v9}, Ljava/util/LinkedHashMap;-><init>()V

    .line 711
    .line 712
    .line 713
    invoke-interface {v8, v4, v9}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 714
    .line 715
    .line 716
    :cond_7
    check-cast v9, Ljava/util/Map;

    .line 717
    .line 718
    new-instance v4, Lpw;

    .line 719
    .line 720
    invoke-direct {v4, v3, v9}, Lpw;-><init>(ILjava/util/Map;)V

    .line 721
    .line 722
    .line 723
    filled-new-array {v10, v5, v7}, [Ljava/lang/String;

    .line 724
    .line 725
    .line 726
    move-result-object v3

    .line 727
    invoke-static {v3}, Lbb;->t([Ljava/lang/Object;)Ljava/util/ArrayList;

    .line 728
    .line 729
    .line 730
    move-result-object v3

    .line 731
    invoke-static {}, Ldj0;->d()Ljava/util/List;

    .line 732
    .line 733
    .line 734
    move-result-object v5

    .line 735
    invoke-virtual {v4, v3, v5}, Lpw;->d(Ljava/util/List;Ljava/util/List;)V

    .line 736
    .line 737
    .line 738
    invoke-virtual {v8, v0}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 739
    .line 740
    .line 741
    move-result-object v3

    .line 742
    if-nez v3, :cond_8

    .line 743
    .line 744
    new-instance v3, Ljava/util/LinkedHashMap;

    .line 745
    .line 746
    invoke-direct {v3}, Ljava/util/LinkedHashMap;-><init>()V

    .line 747
    .line 748
    .line 749
    invoke-interface {v8, v0, v3}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 750
    .line 751
    .line 752
    :cond_8
    check-cast v3, Ljava/util/Map;

    .line 753
    .line 754
    new-instance v0, Lpw;

    .line 755
    .line 756
    invoke-direct {v0, v1, v3}, Lpw;-><init>(ILjava/util/Map;)V

    .line 757
    .line 758
    .line 759
    invoke-static {v12}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 760
    .line 761
    .line 762
    move-result-object v1

    .line 763
    invoke-static {}, Ldj0;->e()Ljava/util/List;

    .line 764
    .line 765
    .line 766
    move-result-object v3

    .line 767
    invoke-virtual {v0, v1, v3}, Lpw;->d(Ljava/util/List;Ljava/util/List;)V

    .line 768
    .line 769
    .line 770
    new-instance v0, Lhv0;

    .line 771
    .line 772
    invoke-direct {v0, v8}, Lhv0;-><init>(Ljava/util/LinkedHashMap;)V

    .line 773
    .line 774
    .line 775
    new-instance v1, Li12;

    .line 776
    .line 777
    sget-object v3, Lzi0;->m:Lzi0;

    .line 778
    .line 779
    invoke-direct {v1, v3, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 780
    .line 781
    .line 782
    invoke-static {}, Ldj0;->b()Lhv0;

    .line 783
    .line 784
    .line 785
    move-result-object v0

    .line 786
    new-instance v3, Li12;

    .line 787
    .line 788
    sget-object v4, Lzi0;->h:Lzi0;

    .line 789
    .line 790
    invoke-direct {v3, v4, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 791
    .line 792
    .line 793
    invoke-static {}, Ldj0;->b()Lhv0;

    .line 794
    .line 795
    .line 796
    move-result-object v0

    .line 797
    new-instance v4, Li12;

    .line 798
    .line 799
    sget-object v5, Lzi0;->n:Lzi0;

    .line 800
    .line 801
    invoke-direct {v4, v5, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 802
    .line 803
    .line 804
    invoke-static {}, Ldj0;->a()Lhv0;

    .line 805
    .line 806
    .line 807
    move-result-object v0

    .line 808
    new-instance v5, Li12;

    .line 809
    .line 810
    sget-object v7, Lzi0;->j:Lzi0;

    .line 811
    .line 812
    invoke-direct {v5, v7, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 813
    .line 814
    .line 815
    invoke-static {}, Ldj0;->a()Lhv0;

    .line 816
    .line 817
    .line 818
    move-result-object v0

    .line 819
    new-instance v7, Li12;

    .line 820
    .line 821
    sget-object v8, Lzi0;->p:Lzi0;

    .line 822
    .line 823
    invoke-direct {v7, v8, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 824
    .line 825
    .line 826
    invoke-static {}, Ldj0;->a()Lhv0;

    .line 827
    .line 828
    .line 829
    move-result-object v0

    .line 830
    new-instance v8, Li12;

    .line 831
    .line 832
    sget-object v9, Lzi0;->i:Lzi0;

    .line 833
    .line 834
    invoke-direct {v8, v9, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 835
    .line 836
    .line 837
    invoke-static {}, Ldj0;->a()Lhv0;

    .line 838
    .line 839
    .line 840
    move-result-object v0

    .line 841
    new-instance v9, Li12;

    .line 842
    .line 843
    sget-object v10, Lzi0;->o:Lzi0;

    .line 844
    .line 845
    invoke-direct {v9, v10, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 846
    .line 847
    .line 848
    move-object/from16 v18, v1

    .line 849
    .line 850
    move-object/from16 v17, v2

    .line 851
    .line 852
    move-object/from16 v19, v3

    .line 853
    .line 854
    move-object/from16 v20, v4

    .line 855
    .line 856
    move-object/from16 v21, v5

    .line 857
    .line 858
    move-object/from16 v16, v6

    .line 859
    .line 860
    move-object/from16 v22, v7

    .line 861
    .line 862
    move-object/from16 v23, v8

    .line 863
    .line 864
    move-object/from16 v24, v9

    .line 865
    .line 866
    filled-new-array/range {v13 .. v24}, [Li12;

    .line 867
    .line 868
    .line 869
    move-result-object v0

    .line 870
    invoke-static {v0}, Lfp1;->f([Li12;)Ljava/util/LinkedHashMap;

    .line 871
    .line 872
    .line 873
    move-result-object v0

    .line 874
    return-object v0

    .line 875
    :pswitch_13
    sget-object v0, Lwk0;->W:Lwk0;

    .line 876
    .line 877
    return-object v0

    .line 878
    :pswitch_14
    invoke-static {}, Lcom/facebook/react/DebugCorePackage;->a()Ljava/util/Map;

    .line 879
    .line 880
    .line 881
    move-result-object v0

    .line 882
    return-object v0

    .line 883
    :pswitch_15
    new-instance v0, Lxc2;

    .line 884
    .line 885
    invoke-direct {v0}, Landroid/hardware/camera2/CameraCaptureSession;-><init>()V

    .line 886
    .line 887
    .line 888
    return-object v0

    .line 889
    :pswitch_16
    const-string v0, "[-/ ]"

    .line 890
    .line 891
    invoke-static {v0}, Ljava/util/regex/Pattern;->compile(Ljava/lang/String;)Ljava/util/regex/Pattern;

    .line 892
    .line 893
    .line 894
    move-result-object v0

    .line 895
    return-object v0

    .line 896
    :pswitch_17
    invoke-static {}, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealController;->b()F

    .line 897
    .line 898
    .line 899
    move-result v0

    .line 900
    invoke-static {v0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 901
    .line 902
    .line 903
    move-result-object v0

    .line 904
    return-object v0

    .line 905
    :pswitch_18
    sget-object v0, Lcom/facebook/imageutils/BitmapUtil;->INSTANCE:Lcom/facebook/imageutils/BitmapUtil;

    .line 906
    .line 907
    new-instance v0, Ls32;

    .line 908
    .line 909
    const/16 v1, 0xc

    .line 910
    .line 911
    invoke-direct {v0, v1}, Ls32;-><init>(I)V

    .line 912
    .line 913
    .line 914
    return-object v0

    .line 915
    :pswitch_19
    sget-object v0, Landroidx/camera/core/internal/compat/quirk/BackportedFixQuirk;->a:Lxt2;

    .line 916
    .line 917
    new-instance v0, Lng;

    .line 918
    .line 919
    invoke-direct {v0}, Lng;-><init>()V

    .line 920
    .line 921
    .line 922
    return-object v0

    .line 923
    :pswitch_1a
    invoke-static {}, Lcom/swmansion/enriched/markdown/segments/AdmonitionIcons;->a()Ljava/util/Map;

    .line 924
    .line 925
    .line 926
    move-result-object v0

    .line 927
    return-object v0

    .line 928
    nop

    .line 929
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1a
        :pswitch_19
        :pswitch_18
        :pswitch_17
        :pswitch_16
        :pswitch_15
        :pswitch_14
        :pswitch_13
        :pswitch_12
        :pswitch_11
        :pswitch_10
        :pswitch_f
        :pswitch_e
        :pswitch_d
        :pswitch_c
        :pswitch_b
        :pswitch_a
        :pswitch_9
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
