.class public final Lcq0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final c:Ltc2;


# instance fields
.field public final a:Landroidx/camera/camera2/compat/quirk/ExtraSupportedSurfaceCombinationsQuirk;

.field public final b:Ljava/util/List;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Ltc2;

    .line 2
    .line 3
    const-string v1, "^(([a-zA-Z0-9]+)=)?([a-zA-Z0-9_]+:[a-zA-Z0-9_]+)(,\\s*[a-zA-Z0-9_]+:[a-zA-Z0-9_]+)*$"

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ltc2;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    sput-object v0, Lcq0;->c:Ltc2;

    .line 9
    .line 10
    return-void
.end method

.method public constructor <init>(Ljava/lang/String;)V
    .locals 21

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-object/from16 v0, p1

    .line 4
    .line 5
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    const-class v2, Landroidx/camera/camera2/compat/quirk/ExtraSupportedSurfaceCombinationsQuirk;

    .line 9
    .line 10
    invoke-static {}, Lxe0;->a()Lf82;

    .line 11
    .line 12
    .line 13
    move-result-object v3

    .line 14
    invoke-virtual {v3, v2}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 15
    .line 16
    .line 17
    move-result-object v2

    .line 18
    check-cast v2, Landroidx/camera/camera2/compat/quirk/ExtraSupportedSurfaceCombinationsQuirk;

    .line 19
    .line 20
    iput-object v2, v1, Lcq0;->a:Landroidx/camera/camera2/compat/quirk/ExtraSupportedSurfaceCombinationsQuirk;

    .line 21
    .line 22
    if-eqz v0, :cond_13

    .line 23
    .line 24
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 25
    .line 26
    .line 27
    move-result v2

    .line 28
    if-eqz v2, :cond_13

    .line 29
    .line 30
    const-string v2, "|"

    .line 31
    .line 32
    filled-new-array {v2}, [Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object v2

    .line 36
    const/4 v3, 0x6

    .line 37
    invoke-static {v0, v2, v3}, Lrq2;->K(Ljava/lang/CharSequence;[Ljava/lang/String;I)Ljava/util/List;

    .line 38
    .line 39
    .line 40
    move-result-object v0

    .line 41
    new-instance v2, Ljava/util/ArrayList;

    .line 42
    .line 43
    const/16 v4, 0xa

    .line 44
    .line 45
    invoke-static {v0, v4}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 46
    .line 47
    .line 48
    move-result v5

    .line 49
    invoke-direct {v2, v5}, Ljava/util/ArrayList;-><init>(I)V

    .line 50
    .line 51
    .line 52
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 53
    .line 54
    .line 55
    move-result-object v0

    .line 56
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 57
    .line 58
    .line 59
    move-result v5

    .line 60
    if-eqz v5, :cond_0

    .line 61
    .line 62
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 63
    .line 64
    .line 65
    move-result-object v5

    .line 66
    check-cast v5, Ljava/lang/String;

    .line 67
    .line 68
    invoke-static {v5}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 69
    .line 70
    .line 71
    move-result-object v5

    .line 72
    invoke-virtual {v5}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 73
    .line 74
    .line 75
    move-result-object v5

    .line 76
    invoke-virtual {v2, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 77
    .line 78
    .line 79
    goto :goto_0

    .line 80
    :cond_0
    new-instance v5, Ljava/util/ArrayList;

    .line 81
    .line 82
    invoke-direct {v5}, Ljava/util/ArrayList;-><init>()V

    .line 83
    .line 84
    .line 85
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    .line 86
    .line 87
    .line 88
    move-result v0

    .line 89
    const/4 v6, 0x0

    .line 90
    move v7, v6

    .line 91
    :cond_1
    :goto_1
    if-ge v7, v0, :cond_2

    .line 92
    .line 93
    invoke-virtual {v2, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 94
    .line 95
    .line 96
    move-result-object v8

    .line 97
    add-int/lit8 v7, v7, 0x1

    .line 98
    .line 99
    move-object v9, v8

    .line 100
    check-cast v9, Ljava/lang/String;

    .line 101
    .line 102
    invoke-virtual {v9}, Ljava/lang/String;->length()I

    .line 103
    .line 104
    .line 105
    move-result v9

    .line 106
    if-lez v9, :cond_1

    .line 107
    .line 108
    invoke-virtual {v5, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 109
    .line 110
    .line 111
    goto :goto_1

    .line 112
    :cond_2
    new-instance v2, Ljava/util/ArrayList;

    .line 113
    .line 114
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 115
    .line 116
    .line 117
    invoke-virtual {v5}, Ljava/util/ArrayList;->size()I

    .line 118
    .line 119
    .line 120
    move-result v7

    .line 121
    move v0, v6

    .line 122
    :goto_2
    if-ge v0, v7, :cond_14

    .line 123
    .line 124
    invoke-virtual {v5, v0}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 125
    .line 126
    .line 127
    move-result-object v8

    .line 128
    add-int/lit8 v9, v0, 0x1

    .line 129
    .line 130
    check-cast v8, Ljava/lang/String;

    .line 131
    .line 132
    sget-object v0, Lcq0;->c:Ltc2;

    .line 133
    .line 134
    invoke-virtual {v0, v8}, Ltc2;->b(Ljava/lang/CharSequence;)Z

    .line 135
    .line 136
    .line 137
    move-result v0

    .line 138
    const-string v10, "\'"

    .line 139
    .line 140
    const-string v11, "CXCP"

    .line 141
    .line 142
    if-nez v0, :cond_5

    .line 143
    .line 144
    invoke-static {}, Lzi3;->g()Z

    .line 145
    .line 146
    .line 147
    move-result v0

    .line 148
    if-eqz v0, :cond_3

    .line 149
    .line 150
    new-instance v0, Ljava/lang/StringBuilder;

    .line 151
    .line 152
    const-string v13, "Invalid surface combination format: \'"

    .line 153
    .line 154
    invoke-direct {v0, v13}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 155
    .line 156
    .line 157
    invoke-virtual {v0, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 158
    .line 159
    .line 160
    invoke-virtual {v0, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 161
    .line 162
    .line 163
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 164
    .line 165
    .line 166
    move-result-object v0

    .line 167
    invoke-static {v11, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 168
    .line 169
    .line 170
    :cond_3
    move-object/from16 v18, v5

    .line 171
    .line 172
    move/from16 v20, v7

    .line 173
    .line 174
    :cond_4
    :goto_3
    const/4 v12, 0x0

    .line 175
    goto/16 :goto_d

    .line 176
    .line 177
    :cond_5
    const-string v0, "="

    .line 178
    .line 179
    invoke-static {v8, v0, v6}, Lrq2;->p(Ljava/lang/CharSequence;Ljava/lang/String;Z)Z

    .line 180
    .line 181
    .line 182
    move-result v13

    .line 183
    const/4 v14, 0x2

    .line 184
    const/4 v15, 0x1

    .line 185
    if-eqz v13, :cond_6

    .line 186
    .line 187
    filled-new-array {v0}, [Ljava/lang/String;

    .line 188
    .line 189
    .line 190
    move-result-object v0

    .line 191
    invoke-static {v8, v0, v14}, Lrq2;->K(Ljava/lang/CharSequence;[Ljava/lang/String;I)Ljava/util/List;

    .line 192
    .line 193
    .line 194
    move-result-object v0

    .line 195
    invoke-interface {v0, v6}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 196
    .line 197
    .line 198
    move-result-object v13

    .line 199
    check-cast v13, Ljava/lang/String;

    .line 200
    .line 201
    invoke-static {v13}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 202
    .line 203
    .line 204
    move-result-object v13

    .line 205
    invoke-virtual {v13}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 206
    .line 207
    .line 208
    move-result-object v13

    .line 209
    invoke-interface {v0, v15}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 210
    .line 211
    .line 212
    move-result-object v0

    .line 213
    check-cast v0, Ljava/lang/String;

    .line 214
    .line 215
    invoke-static {v0}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 216
    .line 217
    .line 218
    move-result-object v0

    .line 219
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 220
    .line 221
    .line 222
    move-result-object v0

    .line 223
    move-object v12, v13

    .line 224
    move-object v13, v0

    .line 225
    goto :goto_4

    .line 226
    :cond_6
    move-object v13, v8

    .line 227
    const/4 v12, 0x0

    .line 228
    :goto_4
    const-string v0, ","

    .line 229
    .line 230
    filled-new-array {v0}, [Ljava/lang/String;

    .line 231
    .line 232
    .line 233
    move-result-object v0

    .line 234
    invoke-static {v13, v0, v3}, Lrq2;->K(Ljava/lang/CharSequence;[Ljava/lang/String;I)Ljava/util/List;

    .line 235
    .line 236
    .line 237
    move-result-object v0

    .line 238
    new-instance v15, Ljava/util/ArrayList;

    .line 239
    .line 240
    invoke-static {v0, v4}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 241
    .line 242
    .line 243
    move-result v6

    .line 244
    invoke-direct {v15, v6}, Ljava/util/ArrayList;-><init>(I)V

    .line 245
    .line 246
    .line 247
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 248
    .line 249
    .line 250
    move-result-object v0

    .line 251
    :goto_5
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 252
    .line 253
    .line 254
    move-result v6

    .line 255
    if-eqz v6, :cond_7

    .line 256
    .line 257
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 258
    .line 259
    .line 260
    move-result-object v6

    .line 261
    check-cast v6, Ljava/lang/String;

    .line 262
    .line 263
    invoke-static {v6}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 264
    .line 265
    .line 266
    move-result-object v6

    .line 267
    invoke-virtual {v6}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 268
    .line 269
    .line 270
    move-result-object v6

    .line 271
    invoke-virtual {v15, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 272
    .line 273
    .line 274
    goto :goto_5

    .line 275
    :cond_7
    new-instance v6, Ljava/util/ArrayList;

    .line 276
    .line 277
    invoke-direct {v6}, Ljava/util/ArrayList;-><init>()V

    .line 278
    .line 279
    .line 280
    invoke-virtual {v15}, Ljava/util/ArrayList;->size()I

    .line 281
    .line 282
    .line 283
    move-result v0

    .line 284
    const/4 v14, 0x0

    .line 285
    :cond_8
    :goto_6
    if-ge v14, v0, :cond_9

    .line 286
    .line 287
    invoke-virtual {v15, v14}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 288
    .line 289
    .line 290
    move-result-object v3

    .line 291
    add-int/lit8 v14, v14, 0x1

    .line 292
    .line 293
    move-object/from16 v17, v3

    .line 294
    .line 295
    check-cast v17, Ljava/lang/String;

    .line 296
    .line 297
    invoke-virtual/range {v17 .. v17}, Ljava/lang/String;->length()I

    .line 298
    .line 299
    .line 300
    move-result v17

    .line 301
    if-lez v17, :cond_8

    .line 302
    .line 303
    invoke-virtual {v6, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 304
    .line 305
    .line 306
    goto :goto_6

    .line 307
    :cond_9
    new-instance v3, Ljava/util/ArrayList;

    .line 308
    .line 309
    invoke-static {v6, v4}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 310
    .line 311
    .line 312
    move-result v0

    .line 313
    invoke-direct {v3, v0}, Ljava/util/ArrayList;-><init>(I)V

    .line 314
    .line 315
    .line 316
    invoke-virtual {v6}, Ljava/util/ArrayList;->size()I

    .line 317
    .line 318
    .line 319
    move-result v14

    .line 320
    const/4 v0, 0x0

    .line 321
    :goto_7
    if-ge v0, v14, :cond_d

    .line 322
    .line 323
    invoke-virtual {v6, v0}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 324
    .line 325
    .line 326
    move-result-object v15

    .line 327
    add-int/lit8 v17, v0, 0x1

    .line 328
    .line 329
    check-cast v15, Ljava/lang/String;

    .line 330
    .line 331
    const-string v0, ":"

    .line 332
    .line 333
    filled-new-array {v0}, [Ljava/lang/String;

    .line 334
    .line 335
    .line 336
    move-result-object v0

    .line 337
    const/4 v4, 0x6

    .line 338
    invoke-static {v15, v0, v4}, Lrq2;->K(Ljava/lang/CharSequence;[Ljava/lang/String;I)Ljava/util/List;

    .line 339
    .line 340
    .line 341
    move-result-object v0

    .line 342
    invoke-interface {v0}, Ljava/util/List;->size()I

    .line 343
    .line 344
    .line 345
    move-result v4

    .line 346
    move-object/from16 v18, v5

    .line 347
    .line 348
    const-string v5, "\' in \'"

    .line 349
    .line 350
    move-object/from16 v19, v6

    .line 351
    .line 352
    const/4 v6, 0x2

    .line 353
    if-eq v4, v6, :cond_c

    .line 354
    .line 355
    invoke-static {}, Lzi3;->g()Z

    .line 356
    .line 357
    .line 358
    move-result v0

    .line 359
    if-eqz v0, :cond_a

    .line 360
    .line 361
    const-string v0, "Invalid surface config format \'"

    .line 362
    .line 363
    const-string v4, "\'."

    .line 364
    .line 365
    invoke-static {v0, v15, v5, v8, v4}, Les2;->k(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 366
    .line 367
    .line 368
    move-result-object v0

    .line 369
    invoke-static {v11, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 370
    .line 371
    .line 372
    :cond_a
    move/from16 v20, v7

    .line 373
    .line 374
    :cond_b
    :goto_8
    const/4 v0, 0x0

    .line 375
    goto :goto_a

    .line 376
    :cond_c
    const/4 v4, 0x0

    .line 377
    :try_start_0
    invoke-interface {v0, v4}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 378
    .line 379
    .line 380
    move-result-object v16

    .line 381
    check-cast v16, Ljava/lang/String;

    .line 382
    .line 383
    invoke-static/range {v16 .. v16}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 384
    .line 385
    .line 386
    move-result-object v16

    .line 387
    invoke-virtual/range {v16 .. v16}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 388
    .line 389
    .line 390
    move-result-object v4

    .line 391
    sget-object v6, Ljava/util/Locale;->US:Ljava/util/Locale;

    .line 392
    .line 393
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 394
    .line 395
    .line 396
    invoke-virtual {v4, v6}, Ljava/lang/String;->toUpperCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 397
    .line 398
    .line 399
    move-result-object v4

    .line 400
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 401
    .line 402
    .line 403
    invoke-static {v4}, Lms2;->valueOf(Ljava/lang/String;)Lms2;

    .line 404
    .line 405
    .line 406
    move-result-object v4
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_1

    .line 407
    move/from16 v20, v7

    .line 408
    .line 409
    const/4 v7, 0x1

    .line 410
    :try_start_1
    invoke-interface {v0, v7}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 411
    .line 412
    .line 413
    move-result-object v0

    .line 414
    check-cast v0, Ljava/lang/String;

    .line 415
    .line 416
    invoke-static {v0}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 417
    .line 418
    .line 419
    move-result-object v0

    .line 420
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 421
    .line 422
    .line 423
    move-result-object v0

    .line 424
    invoke-virtual {v0, v6}, Ljava/lang/String;->toUpperCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 425
    .line 426
    .line 427
    move-result-object v0

    .line 428
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 429
    .line 430
    .line 431
    invoke-static {v0}, Lks2;->valueOf(Ljava/lang/String;)Lks2;

    .line 432
    .line 433
    .line 434
    move-result-object v0

    .line 435
    sget-object v6, Lns2;->e:Ljq2;

    .line 436
    .line 437
    sget-object v6, Lns2;->e:Ljq2;

    .line 438
    .line 439
    invoke-static {v4, v0, v6}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 440
    .line 441
    .line 442
    move-result-object v0
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 443
    goto :goto_a

    .line 444
    :catch_0
    move-exception v0

    .line 445
    goto :goto_9

    .line 446
    :catch_1
    move-exception v0

    .line 447
    move/from16 v20, v7

    .line 448
    .line 449
    :goto_9
    invoke-static {}, Lzi3;->g()Z

    .line 450
    .line 451
    .line 452
    move-result v4

    .line 453
    if-eqz v4, :cond_b

    .line 454
    .line 455
    sget-object v4, Lks2;->o0:Ljn0;

    .line 456
    .line 457
    const-string v6, "Failed to parse config \'"

    .line 458
    .line 459
    const-string v7, "\'. Valid types: "

    .line 460
    .line 461
    invoke-static {v6, v15, v5, v8, v7}, Lo50;->s(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 462
    .line 463
    .line 464
    move-result-object v5

    .line 465
    sget-object v6, Lms2;->c0:Ljn0;

    .line 466
    .line 467
    invoke-virtual {v5, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 468
    .line 469
    .line 470
    const-string v6, ", Valid sizes: "

    .line 471
    .line 472
    invoke-virtual {v5, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 473
    .line 474
    .line 475
    invoke-virtual {v5, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 476
    .line 477
    .line 478
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 479
    .line 480
    .line 481
    move-result-object v4

    .line 482
    invoke-static {v11, v4, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 483
    .line 484
    .line 485
    goto :goto_8

    .line 486
    :goto_a
    if-eqz v0, :cond_4

    .line 487
    .line 488
    invoke-virtual {v3, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 489
    .line 490
    .line 491
    move/from16 v0, v17

    .line 492
    .line 493
    move-object/from16 v5, v18

    .line 494
    .line 495
    move-object/from16 v6, v19

    .line 496
    .line 497
    move/from16 v7, v20

    .line 498
    .line 499
    goto/16 :goto_7

    .line 500
    .line 501
    :cond_d
    move-object/from16 v18, v5

    .line 502
    .line 503
    move/from16 v20, v7

    .line 504
    .line 505
    invoke-virtual {v3}, Ljava/util/ArrayList;->isEmpty()Z

    .line 506
    .line 507
    .line 508
    move-result v0

    .line 509
    if-eqz v0, :cond_e

    .line 510
    .line 511
    goto/16 :goto_3

    .line 512
    .line 513
    :cond_e
    new-instance v0, Ljs2;

    .line 514
    .line 515
    invoke-direct {v0}, Ljs2;-><init>()V

    .line 516
    .line 517
    .line 518
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 519
    .line 520
    .line 521
    move-result v4

    .line 522
    const/4 v5, 0x0

    .line 523
    :goto_b
    if-ge v5, v4, :cond_f

    .line 524
    .line 525
    invoke-virtual {v3, v5}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 526
    .line 527
    .line 528
    move-result-object v6

    .line 529
    add-int/lit8 v5, v5, 0x1

    .line 530
    .line 531
    check-cast v6, Lns2;

    .line 532
    .line 533
    invoke-virtual {v0, v6}, Ljs2;->a(Lns2;)V

    .line 534
    .line 535
    .line 536
    goto :goto_b

    .line 537
    :cond_f
    invoke-static {}, Lzi3;->h()Z

    .line 538
    .line 539
    .line 540
    move-result v3

    .line 541
    if-eqz v3, :cond_11

    .line 542
    .line 543
    if-eqz v12, :cond_10

    .line 544
    .line 545
    new-instance v3, Ljava/lang/StringBuilder;

    .line 546
    .line 547
    const-string v4, " for camera "

    .line 548
    .line 549
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 550
    .line 551
    .line 552
    invoke-virtual {v3, v12}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 553
    .line 554
    .line 555
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 556
    .line 557
    .line 558
    move-result-object v3

    .line 559
    goto :goto_c

    .line 560
    :cond_10
    const-string v3, ""

    .line 561
    .line 562
    :goto_c
    new-instance v4, Ljava/lang/StringBuilder;

    .line 563
    .line 564
    const-string v5, "Parsed extra surface combination \'"

    .line 565
    .line 566
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 567
    .line 568
    .line 569
    invoke-virtual {v4, v13}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 570
    .line 571
    .line 572
    invoke-virtual {v4, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 573
    .line 574
    .line 575
    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 576
    .line 577
    .line 578
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 579
    .line 580
    .line 581
    move-result-object v3

    .line 582
    invoke-static {v11, v3}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 583
    .line 584
    .line 585
    :cond_11
    new-instance v3, Lbq0;

    .line 586
    .line 587
    invoke-direct {v3, v12, v0}, Lbq0;-><init>(Ljava/lang/String;Ljs2;)V

    .line 588
    .line 589
    .line 590
    move-object v12, v3

    .line 591
    :goto_d
    if-eqz v12, :cond_12

    .line 592
    .line 593
    invoke-virtual {v2, v12}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 594
    .line 595
    .line 596
    :cond_12
    move v0, v9

    .line 597
    move-object/from16 v5, v18

    .line 598
    .line 599
    move/from16 v7, v20

    .line 600
    .line 601
    const/4 v3, 0x6

    .line 602
    const/16 v4, 0xa

    .line 603
    .line 604
    const/4 v6, 0x0

    .line 605
    goto/16 :goto_2

    .line 606
    .line 607
    :cond_13
    sget-object v2, Lvk0;->W:Lvk0;

    .line 608
    .line 609
    :cond_14
    iput-object v2, v1, Lcq0;->b:Ljava/util/List;

    .line 610
    .line 611
    return-void
.end method
