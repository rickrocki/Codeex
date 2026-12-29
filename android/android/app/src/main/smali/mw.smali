.class public final Lmw;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lp33;


# instance fields
.field public final b:Z

.field public final c:Lkg0;


# direct methods
.method public constructor <init>(Landroid/content/Context;Z)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-boolean p2, p0, Lmw;->b:Z

    .line 8
    .line 9
    sget-object p2, Lkg0;->h:Lhw1;

    .line 10
    .line 11
    invoke-virtual {p2, p1}, Lhw1;->e(Landroid/content/Context;)Lkg0;

    .line 12
    .line 13
    .line 14
    move-result-object p2

    .line 15
    iput-object p2, p0, Lmw;->c:Lkg0;

    .line 16
    .line 17
    instance-of p0, p1, Landroid/app/Application;

    .line 18
    .line 19
    const-string p2, "CXCP"

    .line 20
    .line 21
    if-eqz p0, :cond_0

    .line 22
    .line 23
    invoke-static {}, Lzi3;->h()Z

    .line 24
    .line 25
    .line 26
    move-result p0

    .line 27
    if-eqz p0, :cond_0

    .line 28
    .line 29
    new-instance p0, Ljava/lang/StringBuilder;

    .line 30
    .line 31
    const-string v0, "The provided context ("

    .line 32
    .line 33
    invoke-direct {p0, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    const-string p1, ") is application scoped and will be used to infer the default display for computing the default preview size, orientation, and default aspect ratio for UseCase outputs."

    .line 40
    .line 41
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 42
    .line 43
    .line 44
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 45
    .line 46
    .line 47
    move-result-object p0

    .line 48
    invoke-static {p2, p0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 49
    .line 50
    .line 51
    :cond_0
    invoke-static {p2}, Lzi3;->f(Ljava/lang/String;)Z

    .line 52
    .line 53
    .line 54
    move-result p0

    .line 55
    if-eqz p0, :cond_1

    .line 56
    .line 57
    const-string p0, "Created UseCaseConfigurationMap"

    .line 58
    .line 59
    invoke-static {p2, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 60
    .line 61
    .line 62
    :cond_1
    return-void
.end method


# virtual methods
.method public final a(Lo33;I)Lb50;
    .locals 31

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    const-string v2, "CXCP"

    .line 9
    .line 10
    invoke-static {v2}, Lzi3;->f(Ljava/lang/String;)Z

    .line 11
    .line 12
    .line 13
    move-result v3

    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    new-instance v3, Ljava/lang/StringBuilder;

    .line 17
    .line 18
    const-string v4, "Creating config for "

    .line 19
    .line 20
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 21
    .line 22
    .line 23
    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object v3

    .line 30
    invoke-static {v2, v3}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 31
    .line 32
    .line 33
    :cond_0
    invoke-static {}, Lcu1;->j()Lcu1;

    .line 34
    .line 35
    .line 36
    move-result-object v2

    .line 37
    new-instance v3, Ljava/util/LinkedHashSet;

    .line 38
    .line 39
    invoke-direct {v3}, Ljava/util/LinkedHashSet;-><init>()V

    .line 40
    .line 41
    .line 42
    new-instance v4, Ljava/util/HashSet;

    .line 43
    .line 44
    invoke-direct {v4}, Ljava/util/HashSet;-><init>()V

    .line 45
    .line 46
    .line 47
    invoke-static {}, Lcu1;->j()Lcu1;

    .line 48
    .line 49
    .line 50
    move-result-object v5

    .line 51
    new-instance v6, Ljava/util/ArrayList;

    .line 52
    .line 53
    invoke-direct {v6}, Ljava/util/ArrayList;-><init>()V

    .line 54
    .line 55
    .line 56
    invoke-static {}, Lgu1;->a()Lgu1;

    .line 57
    .line 58
    .line 59
    move-result-object v7

    .line 60
    new-instance v8, Ljava/util/ArrayList;

    .line 61
    .line 62
    invoke-direct {v8}, Ljava/util/ArrayList;-><init>()V

    .line 63
    .line 64
    .line 65
    new-instance v9, Ljava/util/ArrayList;

    .line 66
    .line 67
    invoke-direct {v9}, Ljava/util/ArrayList;-><init>()V

    .line 68
    .line 69
    .line 70
    new-instance v10, Ljava/util/ArrayList;

    .line 71
    .line 72
    invoke-direct {v10}, Ljava/util/ArrayList;-><init>()V

    .line 73
    .line 74
    .line 75
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 76
    .line 77
    .line 78
    move-result v11

    .line 79
    const-class v13, Landroidx/camera/camera2/compat/quirk/PreviewUnderExposureQuirk;

    .line 80
    .line 81
    const/16 v16, 0x0

    .line 82
    .line 83
    const/4 v12, 0x3

    .line 84
    const/4 v15, 0x2

    .line 85
    const/4 v14, 0x1

    .line 86
    if-eqz v11, :cond_3

    .line 87
    .line 88
    if-eq v11, v14, :cond_3

    .line 89
    .line 90
    if-eq v11, v15, :cond_3

    .line 91
    .line 92
    if-eq v11, v12, :cond_1

    .line 93
    .line 94
    const/4 v12, 0x4

    .line 95
    if-eq v11, v12, :cond_3

    .line 96
    .line 97
    const/4 v12, 0x5

    .line 98
    if-eq v11, v12, :cond_3

    .line 99
    .line 100
    invoke-static {}, Lw41;->a()V

    .line 101
    .line 102
    .line 103
    return-object v16

    .line 104
    :cond_1
    invoke-static {}, Lxe0;->a()Lf82;

    .line 105
    .line 106
    .line 107
    move-result-object v11

    .line 108
    invoke-virtual {v11, v13}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 109
    .line 110
    .line 111
    move-result-object v11

    .line 112
    if-eqz v11, :cond_2

    .line 113
    .line 114
    move v11, v14

    .line 115
    goto :goto_0

    .line 116
    :cond_2
    const/4 v11, 0x3

    .line 117
    :goto_0
    move/from16 v20, v11

    .line 118
    .line 119
    goto :goto_1

    .line 120
    :cond_3
    move/from16 v20, v14

    .line 121
    .line 122
    :goto_1
    sget-object v11, Lm33;->E:Lce;

    .line 123
    .line 124
    new-instance v12, Llk2;

    .line 125
    .line 126
    new-instance v15, Ljava/util/ArrayList;

    .line 127
    .line 128
    invoke-direct {v15, v3}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 129
    .line 130
    .line 131
    new-instance v3, Ljava/util/ArrayList;

    .line 132
    .line 133
    invoke-direct {v3, v8}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 134
    .line 135
    .line 136
    new-instance v8, Ljava/util/ArrayList;

    .line 137
    .line 138
    invoke-direct {v8, v9}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 139
    .line 140
    .line 141
    new-instance v9, Ljava/util/ArrayList;

    .line 142
    .line 143
    invoke-direct {v9, v10}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 144
    .line 145
    .line 146
    new-instance v26, Lix;

    .line 147
    .line 148
    new-instance v10, Ljava/util/ArrayList;

    .line 149
    .line 150
    invoke-direct {v10, v4}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 151
    .line 152
    .line 153
    invoke-static {v5}, Li02;->d(Lb50;)Li02;

    .line 154
    .line 155
    .line 156
    move-result-object v19

    .line 157
    new-instance v4, Ljava/util/ArrayList;

    .line 158
    .line 159
    invoke-direct {v4, v6}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 160
    .line 161
    .line 162
    sget-object v5, Lmu2;->b:Lmu2;

    .line 163
    .line 164
    new-instance v5, Landroid/util/ArrayMap;

    .line 165
    .line 166
    invoke-direct {v5}, Landroid/util/ArrayMap;-><init>()V

    .line 167
    .line 168
    .line 169
    iget-object v6, v7, Lmu2;->a:Landroid/util/ArrayMap;

    .line 170
    .line 171
    invoke-virtual {v6}, Landroid/util/ArrayMap;->keySet()Ljava/util/Set;

    .line 172
    .line 173
    .line 174
    move-result-object v7

    .line 175
    invoke-interface {v7}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 176
    .line 177
    .line 178
    move-result-object v7

    .line 179
    :goto_2
    invoke-interface {v7}, Ljava/util/Iterator;->hasNext()Z

    .line 180
    .line 181
    .line 182
    move-result v17

    .line 183
    if-eqz v17, :cond_4

    .line 184
    .line 185
    invoke-interface {v7}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 186
    .line 187
    .line 188
    move-result-object v17

    .line 189
    move-object/from16 v14, v17

    .line 190
    .line 191
    check-cast v14, Ljava/lang/String;

    .line 192
    .line 193
    move-object/from16 v23, v3

    .line 194
    .line 195
    invoke-virtual {v6, v14}, Landroid/util/ArrayMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 196
    .line 197
    .line 198
    move-result-object v3

    .line 199
    invoke-virtual {v5, v14, v3}, Landroid/util/ArrayMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 200
    .line 201
    .line 202
    move-object/from16 v3, v23

    .line 203
    .line 204
    goto :goto_2

    .line 205
    :cond_4
    move-object/from16 v23, v3

    .line 206
    .line 207
    new-instance v3, Lmu2;

    .line 208
    .line 209
    invoke-direct {v3, v5}, Lmu2;-><init>(Landroid/util/ArrayMap;)V

    .line 210
    .line 211
    .line 212
    move-object/from16 v22, v3

    .line 213
    .line 214
    move-object/from16 v21, v4

    .line 215
    .line 216
    move-object/from16 v18, v10

    .line 217
    .line 218
    move-object/from16 v17, v26

    .line 219
    .line 220
    invoke-direct/range {v17 .. v22}, Lix;-><init>(Ljava/util/ArrayList;Li02;ILjava/util/ArrayList;Lmu2;)V

    .line 221
    .line 222
    .line 223
    const/16 v27, 0x0

    .line 224
    .line 225
    const/16 v28, 0x0

    .line 226
    .line 227
    const/16 v29, 0x0

    .line 228
    .line 229
    const/16 v30, 0x0

    .line 230
    .line 231
    move-object/from16 v24, v8

    .line 232
    .line 233
    move-object/from16 v25, v9

    .line 234
    .line 235
    move-object/from16 v21, v12

    .line 236
    .line 237
    move-object/from16 v22, v15

    .line 238
    .line 239
    invoke-direct/range {v21 .. v30}, Llk2;-><init>(Ljava/util/ArrayList;Ljava/util/ArrayList;Ljava/util/ArrayList;Ljava/util/ArrayList;Lix;Ljk2;Landroid/hardware/camera2/params/InputConfiguration;ILnf;)V

    .line 240
    .line 241
    .line 242
    move-object/from16 v3, v21

    .line 243
    .line 244
    invoke-virtual {v2, v11, v3}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 245
    .line 246
    .line 247
    new-instance v3, Ljava/util/HashSet;

    .line 248
    .line 249
    invoke-direct {v3}, Ljava/util/HashSet;-><init>()V

    .line 250
    .line 251
    .line 252
    invoke-static {}, Lcu1;->j()Lcu1;

    .line 253
    .line 254
    .line 255
    move-result-object v4

    .line 256
    new-instance v5, Ljava/util/ArrayList;

    .line 257
    .line 258
    invoke-direct {v5}, Ljava/util/ArrayList;-><init>()V

    .line 259
    .line 260
    .line 261
    invoke-static {}, Lgu1;->a()Lgu1;

    .line 262
    .line 263
    .line 264
    move-result-object v6

    .line 265
    iget-object v6, v6, Lmu2;->a:Landroid/util/ArrayMap;

    .line 266
    .line 267
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 268
    .line 269
    .line 270
    move-result v7

    .line 271
    if-eqz v7, :cond_8

    .line 272
    .line 273
    const/4 v8, 0x1

    .line 274
    if-eq v7, v8, :cond_7

    .line 275
    .line 276
    const/4 v8, 0x2

    .line 277
    if-eq v7, v8, :cond_7

    .line 278
    .line 279
    const/4 v8, 0x3

    .line 280
    if-eq v7, v8, :cond_5

    .line 281
    .line 282
    const/4 v12, 0x4

    .line 283
    if-eq v7, v12, :cond_7

    .line 284
    .line 285
    const/4 v12, 0x5

    .line 286
    if-eq v7, v12, :cond_7

    .line 287
    .line 288
    invoke-static {}, Lw41;->a()V

    .line 289
    .line 290
    .line 291
    return-object v16

    .line 292
    :cond_5
    invoke-static {}, Lxe0;->a()Lf82;

    .line 293
    .line 294
    .line 295
    move-result-object v7

    .line 296
    invoke-virtual {v7, v13}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 297
    .line 298
    .line 299
    move-result-object v7

    .line 300
    if-eqz v7, :cond_6

    .line 301
    .line 302
    const/4 v12, 0x1

    .line 303
    goto :goto_3

    .line 304
    :cond_6
    move v12, v8

    .line 305
    :goto_3
    move v10, v12

    .line 306
    goto :goto_5

    .line 307
    :cond_7
    const/4 v10, 0x1

    .line 308
    goto :goto_5

    .line 309
    :cond_8
    move/from16 v7, p2

    .line 310
    .line 311
    const/4 v8, 0x2

    .line 312
    const/4 v12, 0x5

    .line 313
    if-ne v7, v8, :cond_9

    .line 314
    .line 315
    move v15, v12

    .line 316
    goto :goto_4

    .line 317
    :cond_9
    move v15, v8

    .line 318
    :goto_4
    move v10, v15

    .line 319
    :goto_5
    sget-object v13, Lm33;->F:Lce;

    .line 320
    .line 321
    new-instance v7, Lix;

    .line 322
    .line 323
    new-instance v8, Ljava/util/ArrayList;

    .line 324
    .line 325
    invoke-direct {v8, v3}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 326
    .line 327
    .line 328
    invoke-static {v4}, Li02;->d(Lb50;)Li02;

    .line 329
    .line 330
    .line 331
    move-result-object v9

    .line 332
    new-instance v11, Ljava/util/ArrayList;

    .line 333
    .line 334
    invoke-direct {v11, v5}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 335
    .line 336
    .line 337
    sget-object v3, Lmu2;->b:Lmu2;

    .line 338
    .line 339
    new-instance v3, Landroid/util/ArrayMap;

    .line 340
    .line 341
    invoke-direct {v3}, Landroid/util/ArrayMap;-><init>()V

    .line 342
    .line 343
    .line 344
    invoke-virtual {v6}, Landroid/util/ArrayMap;->keySet()Ljava/util/Set;

    .line 345
    .line 346
    .line 347
    move-result-object v4

    .line 348
    invoke-interface {v4}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 349
    .line 350
    .line 351
    move-result-object v4

    .line 352
    :goto_6
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 353
    .line 354
    .line 355
    move-result v5

    .line 356
    if-eqz v5, :cond_a

    .line 357
    .line 358
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 359
    .line 360
    .line 361
    move-result-object v5

    .line 362
    check-cast v5, Ljava/lang/String;

    .line 363
    .line 364
    invoke-virtual {v6, v5}, Landroid/util/ArrayMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 365
    .line 366
    .line 367
    move-result-object v12

    .line 368
    invoke-virtual {v3, v5, v12}, Landroid/util/ArrayMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 369
    .line 370
    .line 371
    goto :goto_6

    .line 372
    :cond_a
    new-instance v12, Lmu2;

    .line 373
    .line 374
    invoke-direct {v12, v3}, Lmu2;-><init>(Landroid/util/ArrayMap;)V

    .line 375
    .line 376
    .line 377
    invoke-direct/range {v7 .. v12}, Lix;-><init>(Ljava/util/ArrayList;Li02;ILjava/util/ArrayList;Lmu2;)V

    .line 378
    .line 379
    .line 380
    invoke-virtual {v2, v13, v7}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 381
    .line 382
    .line 383
    sget-object v3, Lm33;->H:Lce;

    .line 384
    .line 385
    sget-object v4, Lo33;->W:Lo33;

    .line 386
    .line 387
    if-ne v1, v4, :cond_b

    .line 388
    .line 389
    sget-object v4, Lkw;->b:Lkw;

    .line 390
    .line 391
    goto :goto_7

    .line 392
    :cond_b
    sget-object v4, Liw;->a:Liw;

    .line 393
    .line 394
    :goto_7
    invoke-virtual {v2, v3, v4}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 395
    .line 396
    .line 397
    sget-object v3, Lm33;->G:Lce;

    .line 398
    .line 399
    sget-object v4, Ljw;->a:Ljw;

    .line 400
    .line 401
    invoke-virtual {v2, v3, v4}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 402
    .line 403
    .line 404
    sget-object v3, Lo33;->X:Lo33;

    .line 405
    .line 406
    iget-object v4, v0, Lmw;->c:Lkg0;

    .line 407
    .line 408
    if-ne v1, v3, :cond_c

    .line 409
    .line 410
    iget-boolean v0, v0, Lmw;->b:Z

    .line 411
    .line 412
    if-nez v0, :cond_c

    .line 413
    .line 414
    invoke-virtual {v4}, Lkg0;->c()Landroid/util/Size;

    .line 415
    .line 416
    .line 417
    move-result-object v0

    .line 418
    sget-object v1, Lrc1;->w:Lce;

    .line 419
    .line 420
    invoke-virtual {v2, v1, v0}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 421
    .line 422
    .line 423
    :cond_c
    sget-object v0, Lrc1;->r:Lce;

    .line 424
    .line 425
    sget-object v1, Lkg0;->h:Lhw1;

    .line 426
    .line 427
    const/4 v8, 0x1

    .line 428
    invoke-virtual {v4, v8}, Lkg0;->b(Z)Landroid/view/Display;

    .line 429
    .line 430
    .line 431
    move-result-object v1

    .line 432
    invoke-virtual {v1}, Landroid/view/Display;->getRotation()I

    .line 433
    .line 434
    .line 435
    move-result v1

    .line 436
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 437
    .line 438
    .line 439
    move-result-object v1

    .line 440
    invoke-virtual {v2, v0, v1}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 441
    .line 442
    .line 443
    invoke-static {v2}, Li02;->d(Lb50;)Li02;

    .line 444
    .line 445
    .line 446
    move-result-object v0

    .line 447
    return-object v0
.end method
