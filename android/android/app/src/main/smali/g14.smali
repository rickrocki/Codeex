.class public abstract Lg14;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static a(Landroid/content/res/XmlResourceParser;Landroid/content/res/Resources;)Lyu0;
    .locals 26

    .line 1
    move-object/from16 v0, p1

    .line 2
    .line 3
    sget-object v1, Ljava/util/concurrent/TimeUnit;->DAYS:Ljava/util/concurrent/TimeUnit;

    .line 4
    .line 5
    :cond_0
    invoke-interface/range {p0 .. p0}, Lorg/xmlpull/v1/XmlPullParser;->next()I

    .line 6
    .line 7
    .line 8
    move-result v2

    .line 9
    const/4 v3, 0x1

    .line 10
    const/4 v4, 0x2

    .line 11
    if-eq v2, v4, :cond_1

    .line 12
    .line 13
    if-ne v2, v3, :cond_0

    .line 14
    .line 15
    new-instance v0, Lorg/xmlpull/v1/XmlPullParserException;

    .line 16
    .line 17
    const-string v1, "No start tag found"

    .line 18
    .line 19
    invoke-direct {v0, v1}, Lorg/xmlpull/v1/XmlPullParserException;-><init>(Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    throw v0

    .line 23
    :cond_1
    const/4 v2, 0x0

    .line 24
    const-string v5, "font-family"

    .line 25
    .line 26
    move-object/from16 v6, p0

    .line 27
    .line 28
    invoke-interface {v6, v4, v2, v5}, Lorg/xmlpull/v1/XmlPullParser;->require(ILjava/lang/String;Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    invoke-interface {v6}, Lorg/xmlpull/v1/XmlPullParser;->getName()Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object v7

    .line 35
    invoke-virtual {v7, v5}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 36
    .line 37
    .line 38
    move-result v5

    .line 39
    if-eqz v5, :cond_20

    .line 40
    .line 41
    invoke-static {v6}, Landroid/util/Xml;->asAttributeSet(Lorg/xmlpull/v1/XmlPullParser;)Landroid/util/AttributeSet;

    .line 42
    .line 43
    .line 44
    move-result-object v5

    .line 45
    sget-object v7, Lh82;->b:[I

    .line 46
    .line 47
    invoke-virtual {v0, v5, v7}, Landroid/content/res/Resources;->obtainAttributes(Landroid/util/AttributeSet;[I)Landroid/content/res/TypedArray;

    .line 48
    .line 49
    .line 50
    move-result-object v5

    .line 51
    const/4 v7, 0x0

    .line 52
    invoke-virtual {v5, v7}, Landroid/content/res/TypedArray;->getString(I)Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object v9

    .line 56
    const/4 v8, 0x5

    .line 57
    invoke-virtual {v5, v8}, Landroid/content/res/TypedArray;->getString(I)Ljava/lang/String;

    .line 58
    .line 59
    .line 60
    move-result-object v10

    .line 61
    const/4 v11, 0x6

    .line 62
    invoke-virtual {v5, v11}, Landroid/content/res/TypedArray;->getString(I)Ljava/lang/String;

    .line 63
    .line 64
    .line 65
    move-result-object v15

    .line 66
    invoke-virtual {v5, v4}, Landroid/content/res/TypedArray;->getString(I)Ljava/lang/String;

    .line 67
    .line 68
    .line 69
    move-result-object v16

    .line 70
    invoke-virtual {v5, v3, v7}, Landroid/content/res/TypedArray;->getResourceId(II)I

    .line 71
    .line 72
    .line 73
    move-result v12

    .line 74
    const/4 v13, 0x3

    .line 75
    invoke-virtual {v5, v13, v3}, Landroid/content/res/TypedArray;->getInteger(II)I

    .line 76
    .line 77
    .line 78
    move-result v14

    .line 79
    move-object/from16 v17, v2

    .line 80
    .line 81
    const/16 v2, 0x1f4

    .line 82
    .line 83
    const/4 v8, 0x4

    .line 84
    invoke-virtual {v5, v8, v2}, Landroid/content/res/TypedArray;->getInteger(II)I

    .line 85
    .line 86
    .line 87
    move-result v2

    .line 88
    const/4 v8, 0x7

    .line 89
    invoke-virtual {v5, v8}, Landroid/content/res/TypedArray;->getString(I)Ljava/lang/String;

    .line 90
    .line 91
    .line 92
    move-result-object v3

    .line 93
    invoke-virtual {v5}, Landroid/content/res/TypedArray;->recycle()V

    .line 94
    .line 95
    .line 96
    if-eqz v9, :cond_14

    .line 97
    .line 98
    if-eqz v10, :cond_14

    .line 99
    .line 100
    invoke-static {v0, v12}, Lg14;->b(Landroid/content/res/Resources;I)Ljava/util/List;

    .line 101
    .line 102
    .line 103
    move-result-object v12

    .line 104
    new-instance v5, Ljava/util/ArrayList;

    .line 105
    .line 106
    invoke-direct {v5}, Ljava/util/ArrayList;-><init>()V

    .line 107
    .line 108
    .line 109
    :cond_2
    :goto_0
    invoke-interface {v6}, Lorg/xmlpull/v1/XmlPullParser;->next()I

    .line 110
    .line 111
    .line 112
    move-result v8

    .line 113
    if-eq v8, v13, :cond_10

    .line 114
    .line 115
    invoke-interface {v6}, Lorg/xmlpull/v1/XmlPullParser;->getEventType()I

    .line 116
    .line 117
    .line 118
    move-result v8

    .line 119
    if-ne v8, v4, :cond_2

    .line 120
    .line 121
    invoke-interface {v6}, Lorg/xmlpull/v1/XmlPullParser;->getName()Ljava/lang/String;

    .line 122
    .line 123
    .line 124
    move-result-object v8

    .line 125
    const-string v11, "fallback"

    .line 126
    .line 127
    invoke-virtual {v8, v11}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 128
    .line 129
    .line 130
    move-result v8

    .line 131
    if-eqz v8, :cond_f

    .line 132
    .line 133
    invoke-static {v6}, Landroid/util/Xml;->asAttributeSet(Lorg/xmlpull/v1/XmlPullParser;)Landroid/util/AttributeSet;

    .line 134
    .line 135
    .line 136
    move-result-object v8

    .line 137
    sget-object v11, Lh82;->d:[I

    .line 138
    .line 139
    invoke-virtual {v0, v8, v11}, Landroid/content/res/Resources;->obtainAttributes(Landroid/util/AttributeSet;[I)Landroid/content/res/TypedArray;

    .line 140
    .line 141
    .line 142
    move-result-object v8

    .line 143
    move/from16 v18, v14

    .line 144
    .line 145
    :try_start_0
    invoke-virtual {v8, v7}, Landroid/content/res/TypedArray;->getString(I)Ljava/lang/String;

    .line 146
    .line 147
    .line 148
    move-result-object v11

    .line 149
    const/4 v13, 0x1

    .line 150
    invoke-virtual {v8, v13}, Landroid/content/res/TypedArray;->getString(I)Ljava/lang/String;

    .line 151
    .line 152
    .line 153
    move-result-object v14

    .line 154
    move-object v13, v14

    .line 155
    invoke-virtual {v8, v4}, Landroid/content/res/TypedArray;->getString(I)Ljava/lang/String;

    .line 156
    .line 157
    .line 158
    move-result-object v14

    .line 159
    if-eqz v11, :cond_9

    .line 160
    .line 161
    :goto_1
    invoke-interface {v6}, Lorg/xmlpull/v1/XmlPullParser;->next()I

    .line 162
    .line 163
    .line 164
    move-result v7
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_3

    .line 165
    const/4 v4, 0x3

    .line 166
    if-eq v7, v4, :cond_3

    .line 167
    .line 168
    :try_start_1
    invoke-static {v6}, Lg14;->c(Landroid/content/res/XmlResourceParser;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 169
    .line 170
    .line 171
    goto :goto_1

    .line 172
    :catchall_0
    move-exception v0

    .line 173
    move-object v5, v0

    .line 174
    move-object v4, v8

    .line 175
    const-wide/16 v2, 0x1

    .line 176
    .line 177
    goto/16 :goto_6

    .line 178
    .line 179
    :cond_3
    move-object v7, v8

    .line 180
    :try_start_2
    new-instance v8, Lsu0;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 181
    .line 182
    move-object/from16 v20, v3

    .line 183
    .line 184
    move-object v4, v7

    .line 185
    move/from16 v7, v18

    .line 186
    .line 187
    move/from16 v18, v2

    .line 188
    .line 189
    const-wide/16 v2, 0x1

    .line 190
    .line 191
    :try_start_3
    invoke-direct/range {v8 .. v14}, Lsu0;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/List;Ljava/lang/String;Ljava/lang/String;)V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 192
    .line 193
    .line 194
    instance-of v11, v4, Ljava/lang/AutoCloseable;

    .line 195
    .line 196
    if-eqz v11, :cond_4

    .line 197
    .line 198
    move-object v2, v4

    .line 199
    check-cast v2, Ljava/lang/AutoCloseable;

    .line 200
    .line 201
    invoke-interface {v2}, Ljava/lang/AutoCloseable;->close()V

    .line 202
    .line 203
    .line 204
    goto :goto_3

    .line 205
    :cond_4
    instance-of v11, v4, Ljava/util/concurrent/ExecutorService;

    .line 206
    .line 207
    if-eqz v11, :cond_7

    .line 208
    .line 209
    check-cast v4, Ljava/util/concurrent/ExecutorService;

    .line 210
    .line 211
    invoke-static {}, Ljava/util/concurrent/ForkJoinPool;->commonPool()Ljava/util/concurrent/ForkJoinPool;

    .line 212
    .line 213
    .line 214
    move-result-object v11

    .line 215
    if-eq v4, v11, :cond_8

    .line 216
    .line 217
    invoke-interface {v4}, Ljava/util/concurrent/ExecutorService;->isTerminated()Z

    .line 218
    .line 219
    .line 220
    move-result v11

    .line 221
    if-nez v11, :cond_8

    .line 222
    .line 223
    invoke-interface {v4}, Ljava/util/concurrent/ExecutorService;->shutdown()V

    .line 224
    .line 225
    .line 226
    const/4 v13, 0x0

    .line 227
    :cond_5
    :goto_2
    if-nez v11, :cond_6

    .line 228
    .line 229
    :try_start_4
    invoke-interface {v4, v2, v3, v1}, Ljava/util/concurrent/ExecutorService;->awaitTermination(JLjava/util/concurrent/TimeUnit;)Z

    .line 230
    .line 231
    .line 232
    move-result v11
    :try_end_4
    .catch Ljava/lang/InterruptedException; {:try_start_4 .. :try_end_4} :catch_0

    .line 233
    goto :goto_2

    .line 234
    :catch_0
    if-nez v13, :cond_5

    .line 235
    .line 236
    invoke-interface {v4}, Ljava/util/concurrent/ExecutorService;->shutdownNow()Ljava/util/List;

    .line 237
    .line 238
    .line 239
    const/4 v13, 0x1

    .line 240
    goto :goto_2

    .line 241
    :cond_6
    if-eqz v13, :cond_8

    .line 242
    .line 243
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 244
    .line 245
    .line 246
    move-result-object v2

    .line 247
    invoke-virtual {v2}, Ljava/lang/Thread;->interrupt()V

    .line 248
    .line 249
    .line 250
    goto :goto_3

    .line 251
    :cond_7
    invoke-virtual {v4}, Landroid/content/res/TypedArray;->recycle()V

    .line 252
    .line 253
    .line 254
    :cond_8
    :goto_3
    invoke-virtual {v5, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 255
    .line 256
    .line 257
    goto/16 :goto_9

    .line 258
    .line 259
    :catchall_1
    move-exception v0

    .line 260
    move-object v4, v7

    .line 261
    :goto_4
    const-wide/16 v2, 0x1

    .line 262
    .line 263
    :goto_5
    move-object v5, v0

    .line 264
    goto :goto_6

    .line 265
    :cond_9
    move-object v4, v8

    .line 266
    const-wide/16 v2, 0x1

    .line 267
    .line 268
    :try_start_5
    new-instance v0, Lorg/xmlpull/v1/XmlPullParserException;

    .line 269
    .line 270
    const-string v5, "query attribute must be set in fallback element"

    .line 271
    .line 272
    invoke-direct {v0, v5}, Lorg/xmlpull/v1/XmlPullParserException;-><init>(Ljava/lang/String;)V

    .line 273
    .line 274
    .line 275
    throw v0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 276
    :catchall_2
    move-exception v0

    .line 277
    goto :goto_5

    .line 278
    :catchall_3
    move-exception v0

    .line 279
    move-object v4, v8

    .line 280
    goto :goto_4

    .line 281
    :goto_6
    if-eqz v4, :cond_e

    .line 282
    .line 283
    :try_start_6
    instance-of v0, v4, Ljava/lang/AutoCloseable;

    .line 284
    .line 285
    if-nez v0, :cond_d

    .line 286
    .line 287
    instance-of v0, v4, Ljava/util/concurrent/ExecutorService;

    .line 288
    .line 289
    if-eqz v0, :cond_c

    .line 290
    .line 291
    move-object v8, v4

    .line 292
    check-cast v8, Ljava/util/concurrent/ExecutorService;

    .line 293
    .line 294
    invoke-static {}, Ljava/util/concurrent/ForkJoinPool;->commonPool()Ljava/util/concurrent/ForkJoinPool;

    .line 295
    .line 296
    .line 297
    move-result-object v0

    .line 298
    if-eq v8, v0, :cond_e

    .line 299
    .line 300
    invoke-interface {v8}, Ljava/util/concurrent/ExecutorService;->isTerminated()Z

    .line 301
    .line 302
    .line 303
    move-result v0

    .line 304
    if-nez v0, :cond_e

    .line 305
    .line 306
    invoke-interface {v8}, Ljava/util/concurrent/ExecutorService;->shutdown()V
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_4

    .line 307
    .line 308
    .line 309
    const/4 v7, 0x0

    .line 310
    :cond_a
    :goto_7
    if-nez v0, :cond_b

    .line 311
    .line 312
    :try_start_7
    invoke-interface {v8, v2, v3, v1}, Ljava/util/concurrent/ExecutorService;->awaitTermination(JLjava/util/concurrent/TimeUnit;)Z

    .line 313
    .line 314
    .line 315
    move-result v0
    :try_end_7
    .catch Ljava/lang/InterruptedException; {:try_start_7 .. :try_end_7} :catch_1
    .catchall {:try_start_7 .. :try_end_7} :catchall_4

    .line 316
    goto :goto_7

    .line 317
    :catch_1
    if-nez v7, :cond_a

    .line 318
    .line 319
    :try_start_8
    invoke-interface {v8}, Ljava/util/concurrent/ExecutorService;->shutdownNow()Ljava/util/List;

    .line 320
    .line 321
    .line 322
    const/4 v7, 0x1

    .line 323
    goto :goto_7

    .line 324
    :cond_b
    if-eqz v7, :cond_e

    .line 325
    .line 326
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 327
    .line 328
    .line 329
    move-result-object v0

    .line 330
    invoke-virtual {v0}, Ljava/lang/Thread;->interrupt()V

    .line 331
    .line 332
    .line 333
    goto :goto_8

    .line 334
    :cond_c
    invoke-virtual {v4}, Landroid/content/res/TypedArray;->recycle()V

    .line 335
    .line 336
    .line 337
    goto :goto_8

    .line 338
    :cond_d
    move-object v8, v4

    .line 339
    check-cast v8, Ljava/lang/AutoCloseable;

    .line 340
    .line 341
    invoke-interface {v8}, Ljava/lang/AutoCloseable;->close()V
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_4

    .line 342
    .line 343
    .line 344
    goto :goto_8

    .line 345
    :catchall_4
    move-exception v0

    .line 346
    invoke-virtual {v5, v0}, Ljava/lang/Throwable;->addSuppressed(Ljava/lang/Throwable;)V

    .line 347
    .line 348
    .line 349
    :cond_e
    :goto_8
    throw v5

    .line 350
    :cond_f
    move/from16 v18, v2

    .line 351
    .line 352
    move-object/from16 v20, v3

    .line 353
    .line 354
    move v7, v14

    .line 355
    invoke-static {v6}, Lg14;->c(Landroid/content/res/XmlResourceParser;)V

    .line 356
    .line 357
    .line 358
    :goto_9
    move v14, v7

    .line 359
    move/from16 v2, v18

    .line 360
    .line 361
    move-object/from16 v3, v20

    .line 362
    .line 363
    const/4 v4, 0x2

    .line 364
    const/4 v7, 0x0

    .line 365
    const/4 v13, 0x3

    .line 366
    goto/16 :goto_0

    .line 367
    .line 368
    :cond_10
    move/from16 v18, v2

    .line 369
    .line 370
    move-object/from16 v20, v3

    .line 371
    .line 372
    move v7, v14

    .line 373
    invoke-virtual {v5}, Ljava/util/ArrayList;->isEmpty()Z

    .line 374
    .line 375
    .line 376
    move-result v0

    .line 377
    if-nez v0, :cond_11

    .line 378
    .line 379
    new-instance v0, Lbv0;

    .line 380
    .line 381
    move/from16 v1, v18

    .line 382
    .line 383
    move-object/from16 v2, v20

    .line 384
    .line 385
    invoke-direct {v0, v5, v7, v1, v2}, Lbv0;-><init>(Ljava/util/ArrayList;IILjava/lang/String;)V

    .line 386
    .line 387
    .line 388
    goto :goto_a

    .line 389
    :cond_11
    move/from16 v1, v18

    .line 390
    .line 391
    move-object/from16 v2, v20

    .line 392
    .line 393
    if-eqz v15, :cond_13

    .line 394
    .line 395
    new-instance v8, Lsu0;

    .line 396
    .line 397
    const/4 v13, 0x0

    .line 398
    const/4 v14, 0x0

    .line 399
    move-object v11, v15

    .line 400
    invoke-direct/range {v8 .. v14}, Lsu0;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/List;Ljava/lang/String;Ljava/lang/String;)V

    .line 401
    .line 402
    .line 403
    invoke-virtual {v5, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 404
    .line 405
    .line 406
    if-eqz v16, :cond_12

    .line 407
    .line 408
    new-instance v8, Lsu0;

    .line 409
    .line 410
    const/4 v13, 0x0

    .line 411
    const/4 v14, 0x0

    .line 412
    move-object/from16 v11, v16

    .line 413
    .line 414
    invoke-direct/range {v8 .. v14}, Lsu0;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/List;Ljava/lang/String;Ljava/lang/String;)V

    .line 415
    .line 416
    .line 417
    invoke-virtual {v5, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 418
    .line 419
    .line 420
    :cond_12
    new-instance v0, Lbv0;

    .line 421
    .line 422
    invoke-direct {v0, v5, v7, v1, v2}, Lbv0;-><init>(Ljava/util/ArrayList;IILjava/lang/String;)V

    .line 423
    .line 424
    .line 425
    :goto_a
    return-object v0

    .line 426
    :cond_13
    const-string v0, "The provider font XML requires query attribute or fallback children."

    .line 427
    .line 428
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 429
    .line 430
    .line 431
    return-object v17

    .line 432
    :cond_14
    new-instance v1, Ljava/util/ArrayList;

    .line 433
    .line 434
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 435
    .line 436
    .line 437
    :cond_15
    :goto_b
    invoke-interface {v6}, Lorg/xmlpull/v1/XmlPullParser;->next()I

    .line 438
    .line 439
    .line 440
    move-result v2

    .line 441
    const/4 v4, 0x3

    .line 442
    if-eq v2, v4, :cond_1e

    .line 443
    .line 444
    invoke-interface {v6}, Lorg/xmlpull/v1/XmlPullParser;->getEventType()I

    .line 445
    .line 446
    .line 447
    move-result v2

    .line 448
    const/4 v3, 0x2

    .line 449
    if-ne v2, v3, :cond_15

    .line 450
    .line 451
    invoke-interface {v6}, Lorg/xmlpull/v1/XmlPullParser;->getName()Ljava/lang/String;

    .line 452
    .line 453
    .line 454
    move-result-object v2

    .line 455
    const-string v4, "font"

    .line 456
    .line 457
    invoke-virtual {v2, v4}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 458
    .line 459
    .line 460
    move-result v2

    .line 461
    if-eqz v2, :cond_1d

    .line 462
    .line 463
    invoke-static {v6}, Landroid/util/Xml;->asAttributeSet(Lorg/xmlpull/v1/XmlPullParser;)Landroid/util/AttributeSet;

    .line 464
    .line 465
    .line 466
    move-result-object v2

    .line 467
    sget-object v4, Lh82;->c:[I

    .line 468
    .line 469
    invoke-virtual {v0, v2, v4}, Landroid/content/res/Resources;->obtainAttributes(Landroid/util/AttributeSet;[I)Landroid/content/res/TypedArray;

    .line 470
    .line 471
    .line 472
    move-result-object v2

    .line 473
    const/16 v13, 0x8

    .line 474
    .line 475
    invoke-virtual {v2, v13}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 476
    .line 477
    .line 478
    move-result v4

    .line 479
    if-nez v4, :cond_16

    .line 480
    .line 481
    const/4 v13, 0x1

    .line 482
    :cond_16
    const/16 v4, 0x190

    .line 483
    .line 484
    invoke-virtual {v2, v13, v4}, Landroid/content/res/TypedArray;->getInt(II)I

    .line 485
    .line 486
    .line 487
    move-result v20

    .line 488
    invoke-virtual {v2, v11}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 489
    .line 490
    .line 491
    move-result v4

    .line 492
    if-eqz v4, :cond_17

    .line 493
    .line 494
    move v4, v11

    .line 495
    :goto_c
    const/4 v5, 0x0

    .line 496
    goto :goto_d

    .line 497
    :cond_17
    move v4, v3

    .line 498
    goto :goto_c

    .line 499
    :goto_d
    invoke-virtual {v2, v4, v5}, Landroid/content/res/TypedArray;->getInt(II)I

    .line 500
    .line 501
    .line 502
    move-result v4

    .line 503
    const/4 v13, 0x1

    .line 504
    if-ne v13, v4, :cond_18

    .line 505
    .line 506
    move/from16 v25, v13

    .line 507
    .line 508
    goto :goto_e

    .line 509
    :cond_18
    const/16 v25, 0x0

    .line 510
    .line 511
    :goto_e
    const/16 v4, 0x9

    .line 512
    .line 513
    invoke-virtual {v2, v4}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 514
    .line 515
    .line 516
    move-result v5

    .line 517
    if-nez v5, :cond_19

    .line 518
    .line 519
    const/4 v4, 0x3

    .line 520
    :cond_19
    invoke-virtual {v2, v8}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 521
    .line 522
    .line 523
    move-result v5

    .line 524
    if-eqz v5, :cond_1a

    .line 525
    .line 526
    move v5, v8

    .line 527
    goto :goto_f

    .line 528
    :cond_1a
    const/4 v5, 0x4

    .line 529
    :goto_f
    invoke-virtual {v2, v5}, Landroid/content/res/TypedArray;->getString(I)Ljava/lang/String;

    .line 530
    .line 531
    .line 532
    move-result-object v24

    .line 533
    const/4 v5, 0x0

    .line 534
    invoke-virtual {v2, v4, v5}, Landroid/content/res/TypedArray;->getInt(II)I

    .line 535
    .line 536
    .line 537
    move-result v21

    .line 538
    const/4 v4, 0x5

    .line 539
    invoke-virtual {v2, v4}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 540
    .line 541
    .line 542
    move-result v7

    .line 543
    if-eqz v7, :cond_1b

    .line 544
    .line 545
    move v7, v4

    .line 546
    goto :goto_10

    .line 547
    :cond_1b
    move v7, v5

    .line 548
    :goto_10
    invoke-virtual {v2, v7, v5}, Landroid/content/res/TypedArray;->getResourceId(II)I

    .line 549
    .line 550
    .line 551
    move-result v22

    .line 552
    invoke-virtual {v2, v7}, Landroid/content/res/TypedArray;->getString(I)Ljava/lang/String;

    .line 553
    .line 554
    .line 555
    move-result-object v23

    .line 556
    invoke-virtual {v2}, Landroid/content/res/TypedArray;->recycle()V

    .line 557
    .line 558
    .line 559
    :goto_11
    invoke-interface {v6}, Lorg/xmlpull/v1/XmlPullParser;->next()I

    .line 560
    .line 561
    .line 562
    move-result v2

    .line 563
    const/4 v5, 0x3

    .line 564
    if-eq v2, v5, :cond_1c

    .line 565
    .line 566
    invoke-static {v6}, Lg14;->c(Landroid/content/res/XmlResourceParser;)V

    .line 567
    .line 568
    .line 569
    goto :goto_11

    .line 570
    :cond_1c
    new-instance v19, Lav0;

    .line 571
    .line 572
    invoke-direct/range {v19 .. v25}, Lav0;-><init>(IIILjava/lang/String;Ljava/lang/String;Z)V

    .line 573
    .line 574
    .line 575
    move-object/from16 v2, v19

    .line 576
    .line 577
    invoke-virtual {v1, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 578
    .line 579
    .line 580
    goto/16 :goto_b

    .line 581
    .line 582
    :cond_1d
    invoke-static {v6}, Lg14;->c(Landroid/content/res/XmlResourceParser;)V

    .line 583
    .line 584
    .line 585
    goto/16 :goto_b

    .line 586
    .line 587
    :cond_1e
    invoke-virtual {v1}, Ljava/util/ArrayList;->isEmpty()Z

    .line 588
    .line 589
    .line 590
    move-result v0

    .line 591
    if-eqz v0, :cond_1f

    .line 592
    .line 593
    return-object v17

    .line 594
    :cond_1f
    new-instance v0, Lzu0;

    .line 595
    .line 596
    const/4 v5, 0x0

    .line 597
    new-array v2, v5, [Lav0;

    .line 598
    .line 599
    invoke-virtual {v1, v2}, Ljava/util/ArrayList;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 600
    .line 601
    .line 602
    move-result-object v1

    .line 603
    check-cast v1, [Lav0;

    .line 604
    .line 605
    invoke-direct {v0, v1}, Lzu0;-><init>([Lav0;)V

    .line 606
    .line 607
    .line 608
    return-object v0

    .line 609
    :cond_20
    move-object/from16 v17, v2

    .line 610
    .line 611
    invoke-static {v6}, Lg14;->c(Landroid/content/res/XmlResourceParser;)V

    .line 612
    .line 613
    .line 614
    return-object v17
.end method

.method public static b(Landroid/content/res/Resources;I)Ljava/util/List;
    .locals 8

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    sget-object p0, Ljava/util/Collections;->EMPTY_LIST:Ljava/util/List;

    .line 4
    .line 5
    return-object p0

    .line 6
    :cond_0
    invoke-virtual {p0, p1}, Landroid/content/res/Resources;->obtainTypedArray(I)Landroid/content/res/TypedArray;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    :try_start_0
    invoke-virtual {v0}, Landroid/content/res/TypedArray;->length()I

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    if-nez v1, :cond_1

    .line 15
    .line 16
    sget-object p0, Ljava/util/Collections;->EMPTY_LIST:Ljava/util/List;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 17
    .line 18
    invoke-virtual {v0}, Landroid/content/res/TypedArray;->recycle()V

    .line 19
    .line 20
    .line 21
    return-object p0

    .line 22
    :cond_1
    :try_start_1
    new-instance v1, Ljava/util/ArrayList;

    .line 23
    .line 24
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 25
    .line 26
    .line 27
    const/4 v2, 0x0

    .line 28
    invoke-virtual {v0, v2}, Landroid/content/res/TypedArray;->getType(I)I

    .line 29
    .line 30
    .line 31
    move-result v3

    .line 32
    const/4 v4, 0x1

    .line 33
    if-ne v3, v4, :cond_4

    .line 34
    .line 35
    move p1, v2

    .line 36
    :goto_0
    invoke-virtual {v0}, Landroid/content/res/TypedArray;->length()I

    .line 37
    .line 38
    .line 39
    move-result v3

    .line 40
    if-ge p1, v3, :cond_6

    .line 41
    .line 42
    invoke-virtual {v0, p1, v2}, Landroid/content/res/TypedArray;->getResourceId(II)I

    .line 43
    .line 44
    .line 45
    move-result v3

    .line 46
    if-eqz v3, :cond_3

    .line 47
    .line 48
    invoke-virtual {p0, v3}, Landroid/content/res/Resources;->getStringArray(I)[Ljava/lang/String;

    .line 49
    .line 50
    .line 51
    move-result-object v3

    .line 52
    new-instance v4, Ljava/util/ArrayList;

    .line 53
    .line 54
    invoke-direct {v4}, Ljava/util/ArrayList;-><init>()V

    .line 55
    .line 56
    .line 57
    array-length v5, v3

    .line 58
    move v6, v2

    .line 59
    :goto_1
    if-ge v6, v5, :cond_2

    .line 60
    .line 61
    aget-object v7, v3, v6

    .line 62
    .line 63
    invoke-static {v7, v2}, Landroid/util/Base64;->decode(Ljava/lang/String;I)[B

    .line 64
    .line 65
    .line 66
    move-result-object v7

    .line 67
    invoke-virtual {v4, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 68
    .line 69
    .line 70
    add-int/lit8 v6, v6, 0x1

    .line 71
    .line 72
    goto :goto_1

    .line 73
    :cond_2
    invoke-virtual {v1, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 74
    .line 75
    .line 76
    :cond_3
    add-int/lit8 p1, p1, 0x1

    .line 77
    .line 78
    goto :goto_0

    .line 79
    :cond_4
    invoke-virtual {p0, p1}, Landroid/content/res/Resources;->getStringArray(I)[Ljava/lang/String;

    .line 80
    .line 81
    .line 82
    move-result-object p0

    .line 83
    new-instance p1, Ljava/util/ArrayList;

    .line 84
    .line 85
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 86
    .line 87
    .line 88
    array-length v3, p0

    .line 89
    move v4, v2

    .line 90
    :goto_2
    if-ge v4, v3, :cond_5

    .line 91
    .line 92
    aget-object v5, p0, v4

    .line 93
    .line 94
    invoke-static {v5, v2}, Landroid/util/Base64;->decode(Ljava/lang/String;I)[B

    .line 95
    .line 96
    .line 97
    move-result-object v5

    .line 98
    invoke-virtual {p1, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 99
    .line 100
    .line 101
    add-int/lit8 v4, v4, 0x1

    .line 102
    .line 103
    goto :goto_2

    .line 104
    :cond_5
    invoke-virtual {v1, p1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 105
    .line 106
    .line 107
    :cond_6
    invoke-virtual {v0}, Landroid/content/res/TypedArray;->recycle()V

    .line 108
    .line 109
    .line 110
    return-object v1

    .line 111
    :catchall_0
    move-exception p0

    .line 112
    invoke-virtual {v0}, Landroid/content/res/TypedArray;->recycle()V

    .line 113
    .line 114
    .line 115
    throw p0
.end method

.method public static c(Landroid/content/res/XmlResourceParser;)V
    .locals 3

    .line 1
    const/4 v0, 0x1

    .line 2
    :cond_0
    :goto_0
    if-lez v0, :cond_2

    .line 3
    .line 4
    invoke-interface {p0}, Lorg/xmlpull/v1/XmlPullParser;->next()I

    .line 5
    .line 6
    .line 7
    move-result v1

    .line 8
    const/4 v2, 0x2

    .line 9
    if-eq v1, v2, :cond_1

    .line 10
    .line 11
    const/4 v2, 0x3

    .line 12
    if-ne v1, v2, :cond_0

    .line 13
    .line 14
    add-int/lit8 v0, v0, -0x1

    .line 15
    .line 16
    goto :goto_0

    .line 17
    :cond_1
    add-int/lit8 v0, v0, 0x1

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_2
    return-void
.end method
