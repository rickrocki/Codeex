.class public abstract Lx60;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:Ljava/util/Set;

.field public static final b:Ljava/util/Set;

.field public static final c:Ljava/util/Set;

.field public static final d:Ljava/util/Set;


# direct methods
.method static constructor <clinit>()V
    .locals 4

    .line 1
    sget-object v0, Luq;->b0:Luq;

    .line 2
    .line 3
    sget-object v1, Luq;->c0:Luq;

    .line 4
    .line 5
    sget-object v2, Luq;->Z:Luq;

    .line 6
    .line 7
    sget-object v3, Luq;->a0:Luq;

    .line 8
    .line 9
    invoke-static {v2, v3, v0, v1}, Ljava/util/EnumSet;->of(Ljava/lang/Enum;Ljava/lang/Enum;Ljava/lang/Enum;Ljava/lang/Enum;)Ljava/util/EnumSet;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-static {v0}, Ljava/util/Collections;->unmodifiableSet(Ljava/util/Set;)Ljava/util/Set;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    sput-object v0, Lx60;->a:Ljava/util/Set;

    .line 18
    .line 19
    sget-object v0, Lvq;->Z:Lvq;

    .line 20
    .line 21
    sget-object v1, Lvq;->W:Lvq;

    .line 22
    .line 23
    invoke-static {v0, v1}, Ljava/util/EnumSet;->of(Ljava/lang/Enum;Ljava/lang/Enum;)Ljava/util/EnumSet;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    invoke-static {v0}, Ljava/util/Collections;->unmodifiableSet(Ljava/util/Set;)Ljava/util/Set;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    sput-object v0, Lx60;->b:Ljava/util/Set;

    .line 32
    .line 33
    sget-object v0, Ltq;->a0:Ltq;

    .line 34
    .line 35
    sget-object v1, Ltq;->Z:Ltq;

    .line 36
    .line 37
    sget-object v2, Ltq;->W:Ltq;

    .line 38
    .line 39
    invoke-static {v0, v1, v2}, Ljava/util/EnumSet;->of(Ljava/lang/Enum;Ljava/lang/Enum;Ljava/lang/Enum;)Ljava/util/EnumSet;

    .line 40
    .line 41
    .line 42
    move-result-object v0

    .line 43
    invoke-static {v0}, Ljava/util/Collections;->unmodifiableSet(Ljava/util/Set;)Ljava/util/Set;

    .line 44
    .line 45
    .line 46
    move-result-object v0

    .line 47
    sput-object v0, Lx60;->c:Ljava/util/Set;

    .line 48
    .line 49
    invoke-static {v0}, Ljava/util/EnumSet;->copyOf(Ljava/util/Collection;)Ljava/util/EnumSet;

    .line 50
    .line 51
    .line 52
    move-result-object v0

    .line 53
    invoke-virtual {v0, v1}, Ljava/util/AbstractCollection;->remove(Ljava/lang/Object;)Z

    .line 54
    .line 55
    .line 56
    invoke-virtual {v0, v2}, Ljava/util/AbstractCollection;->remove(Ljava/lang/Object;)Z

    .line 57
    .line 58
    .line 59
    invoke-static {v0}, Ljava/util/Collections;->unmodifiableSet(Ljava/util/Set;)Ljava/util/Set;

    .line 60
    .line 61
    .line 62
    move-result-object v0

    .line 63
    sput-object v0, Lx60;->d:Ljava/util/Set;

    .line 64
    .line 65
    return-void
.end method

.method public static a(Lyy;ZI)Z
    .locals 16

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-object v1, v0, Lyy;->X:Lsx0;

    .line 4
    .line 5
    invoke-interface {v1}, Lsx0;->E()Ln5;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    sget-object v2, Landroid/hardware/camera2/CaptureResult;->CONTROL_AF_MODE:Landroid/hardware/camera2/CaptureResult$Key;

    .line 10
    .line 11
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    iget-object v1, v1, Ln5;->W:Landroid/hardware/camera2/CaptureResult;

    .line 18
    .line 19
    invoke-virtual {v1, v2}, Landroid/hardware/camera2/CaptureResult;->get(Landroid/hardware/camera2/CaptureResult$Key;)Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object v2

    .line 23
    check-cast v2, Ljava/lang/Integer;

    .line 24
    .line 25
    const-string v3, "!"

    .line 26
    .line 27
    const-string v4, ") for "

    .line 28
    .line 29
    const/4 v5, 0x5

    .line 30
    const/4 v6, 0x2

    .line 31
    const/4 v7, 0x1

    .line 32
    const/4 v8, 0x3

    .line 33
    const/4 v9, 0x4

    .line 34
    const-string v10, "CXCP"

    .line 35
    .line 36
    if-eqz v2, :cond_0

    .line 37
    .line 38
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 39
    .line 40
    .line 41
    move-result v11

    .line 42
    if-eqz v11, :cond_8

    .line 43
    .line 44
    :cond_0
    if-eqz v2, :cond_1

    .line 45
    .line 46
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 47
    .line 48
    .line 49
    move-result v11

    .line 50
    if-eq v11, v5, :cond_8

    .line 51
    .line 52
    :cond_1
    if-eqz v2, :cond_2

    .line 53
    .line 54
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 55
    .line 56
    .line 57
    move-result v11

    .line 58
    if-eq v11, v7, :cond_7

    .line 59
    .line 60
    :cond_2
    if-eqz v2, :cond_3

    .line 61
    .line 62
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 63
    .line 64
    .line 65
    move-result v11

    .line 66
    if-eq v11, v6, :cond_7

    .line 67
    .line 68
    :cond_3
    if-eqz v2, :cond_4

    .line 69
    .line 70
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 71
    .line 72
    .line 73
    move-result v11

    .line 74
    if-eq v11, v9, :cond_6

    .line 75
    .line 76
    :cond_4
    if-eqz v2, :cond_5

    .line 77
    .line 78
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 79
    .line 80
    .line 81
    move-result v11

    .line 82
    if-eq v11, v8, :cond_6

    .line 83
    .line 84
    invoke-static {v10}, Lzi3;->f(Ljava/lang/String;)Z

    .line 85
    .line 86
    .line 87
    move-result v11

    .line 88
    if-eqz v11, :cond_5

    .line 89
    .line 90
    invoke-virtual {v1}, Landroid/hardware/camera2/CaptureResult;->getFrameNumber()J

    .line 91
    .line 92
    .line 93
    move-result-wide v11

    .line 94
    invoke-static {v11, v12}, Lxx0;->a(J)Ljava/lang/String;

    .line 95
    .line 96
    .line 97
    move-result-object v1

    .line 98
    new-instance v11, Ljava/lang/StringBuilder;

    .line 99
    .line 100
    const-string v12, "Unknown AF mode ("

    .line 101
    .line 102
    invoke-direct {v11, v12}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 103
    .line 104
    .line 105
    invoke-virtual {v11, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 106
    .line 107
    .line 108
    invoke-virtual {v11, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 109
    .line 110
    .line 111
    invoke-virtual {v11, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 112
    .line 113
    .line 114
    invoke-virtual {v11, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 115
    .line 116
    .line 117
    invoke-virtual {v11}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 118
    .line 119
    .line 120
    move-result-object v1

    .line 121
    invoke-static {v10, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 122
    .line 123
    .line 124
    :cond_5
    move v1, v7

    .line 125
    goto :goto_0

    .line 126
    :cond_6
    move v1, v9

    .line 127
    goto :goto_0

    .line 128
    :cond_7
    move v1, v8

    .line 129
    goto :goto_0

    .line 130
    :cond_8
    move v1, v6

    .line 131
    :goto_0
    const/4 v2, 0x0

    .line 132
    if-eq v1, v6, :cond_9

    .line 133
    .line 134
    and-int/lit8 v1, p2, 0x1

    .line 135
    .line 136
    if-eqz v1, :cond_9

    .line 137
    .line 138
    sget-object v1, Lx60;->a:Ljava/util/Set;

    .line 139
    .line 140
    invoke-virtual {v0}, Lyy;->n()Luq;

    .line 141
    .line 142
    .line 143
    move-result-object v11

    .line 144
    invoke-interface {v1, v11}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 145
    .line 146
    .line 147
    move-result v1

    .line 148
    if-nez v1, :cond_9

    .line 149
    .line 150
    move v1, v2

    .line 151
    goto :goto_1

    .line 152
    :cond_9
    move v1, v7

    .line 153
    :goto_1
    iget-object v11, v0, Lyy;->X:Lsx0;

    .line 154
    .line 155
    invoke-interface {v11}, Lsx0;->E()Ln5;

    .line 156
    .line 157
    .line 158
    move-result-object v11

    .line 159
    sget-object v12, Landroid/hardware/camera2/CaptureResult;->CONTROL_AE_MODE:Landroid/hardware/camera2/CaptureResult$Key;

    .line 160
    .line 161
    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 162
    .line 163
    .line 164
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 165
    .line 166
    .line 167
    iget-object v11, v11, Ln5;->W:Landroid/hardware/camera2/CaptureResult;

    .line 168
    .line 169
    invoke-virtual {v11, v12}, Landroid/hardware/camera2/CaptureResult;->get(Landroid/hardware/camera2/CaptureResult$Key;)Ljava/lang/Object;

    .line 170
    .line 171
    .line 172
    move-result-object v12

    .line 173
    check-cast v12, Ljava/lang/Integer;

    .line 174
    .line 175
    const/4 v13, 0x6

    .line 176
    if-eqz v12, :cond_a

    .line 177
    .line 178
    invoke-virtual {v12}, Ljava/lang/Integer;->intValue()I

    .line 179
    .line 180
    .line 181
    move-result v14

    .line 182
    if-nez v14, :cond_a

    .line 183
    .line 184
    move v11, v6

    .line 185
    goto :goto_2

    .line 186
    :cond_a
    if-eqz v12, :cond_b

    .line 187
    .line 188
    invoke-virtual {v12}, Ljava/lang/Integer;->intValue()I

    .line 189
    .line 190
    .line 191
    move-result v14

    .line 192
    if-ne v14, v7, :cond_b

    .line 193
    .line 194
    move v11, v8

    .line 195
    goto :goto_2

    .line 196
    :cond_b
    if-eqz v12, :cond_c

    .line 197
    .line 198
    invoke-virtual {v12}, Ljava/lang/Integer;->intValue()I

    .line 199
    .line 200
    .line 201
    move-result v14

    .line 202
    if-ne v14, v6, :cond_c

    .line 203
    .line 204
    move v11, v9

    .line 205
    goto :goto_2

    .line 206
    :cond_c
    if-eqz v12, :cond_d

    .line 207
    .line 208
    invoke-virtual {v12}, Ljava/lang/Integer;->intValue()I

    .line 209
    .line 210
    .line 211
    move-result v14

    .line 212
    if-ne v14, v8, :cond_d

    .line 213
    .line 214
    move v11, v5

    .line 215
    goto :goto_2

    .line 216
    :cond_d
    if-eqz v12, :cond_f

    .line 217
    .line 218
    invoke-virtual {v12}, Ljava/lang/Integer;->intValue()I

    .line 219
    .line 220
    .line 221
    move-result v14

    .line 222
    if-ne v14, v9, :cond_e

    .line 223
    .line 224
    move v11, v13

    .line 225
    goto :goto_2

    .line 226
    :cond_e
    invoke-static {v10}, Lzi3;->f(Ljava/lang/String;)Z

    .line 227
    .line 228
    .line 229
    move-result v14

    .line 230
    if-eqz v14, :cond_f

    .line 231
    .line 232
    invoke-virtual {v11}, Landroid/hardware/camera2/CaptureResult;->getFrameNumber()J

    .line 233
    .line 234
    .line 235
    move-result-wide v14

    .line 236
    invoke-static {v14, v15}, Lxx0;->a(J)Ljava/lang/String;

    .line 237
    .line 238
    .line 239
    move-result-object v11

    .line 240
    new-instance v14, Ljava/lang/StringBuilder;

    .line 241
    .line 242
    const-string v15, "Unknown AE mode ("

    .line 243
    .line 244
    invoke-direct {v14, v15}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 245
    .line 246
    .line 247
    invoke-virtual {v14, v12}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 248
    .line 249
    .line 250
    invoke-virtual {v14, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 251
    .line 252
    .line 253
    invoke-virtual {v14, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 254
    .line 255
    .line 256
    invoke-virtual {v14, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 257
    .line 258
    .line 259
    invoke-virtual {v14}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 260
    .line 261
    .line 262
    move-result-object v11

    .line 263
    invoke-static {v10, v11}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 264
    .line 265
    .line 266
    :cond_f
    move v11, v7

    .line 267
    :goto_2
    if-ne v11, v6, :cond_10

    .line 268
    .line 269
    move v11, v7

    .line 270
    goto :goto_3

    .line 271
    :cond_10
    move v11, v2

    .line 272
    :goto_3
    if-eqz p1, :cond_11

    .line 273
    .line 274
    if-nez v11, :cond_13

    .line 275
    .line 276
    and-int/lit8 v11, p2, 0x2

    .line 277
    .line 278
    if-eqz v11, :cond_13

    .line 279
    .line 280
    sget-object v11, Lx60;->d:Ljava/util/Set;

    .line 281
    .line 282
    invoke-virtual {v0}, Lyy;->j()Ltq;

    .line 283
    .line 284
    .line 285
    move-result-object v12

    .line 286
    invoke-interface {v11, v12}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 287
    .line 288
    .line 289
    move-result v11

    .line 290
    if-eqz v11, :cond_12

    .line 291
    .line 292
    goto :goto_4

    .line 293
    :cond_11
    if-nez v11, :cond_13

    .line 294
    .line 295
    and-int/lit8 v11, p2, 0x2

    .line 296
    .line 297
    if-nez v11, :cond_13

    .line 298
    .line 299
    sget-object v11, Lx60;->c:Ljava/util/Set;

    .line 300
    .line 301
    invoke-virtual {v0}, Lyy;->j()Ltq;

    .line 302
    .line 303
    .line 304
    move-result-object v12

    .line 305
    invoke-interface {v11, v12}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 306
    .line 307
    .line 308
    move-result v11

    .line 309
    if-nez v11, :cond_13

    .line 310
    .line 311
    :cond_12
    move v11, v2

    .line 312
    goto :goto_5

    .line 313
    :cond_13
    :goto_4
    move v11, v7

    .line 314
    :goto_5
    iget-object v12, v0, Lyy;->X:Lsx0;

    .line 315
    .line 316
    invoke-interface {v12}, Lsx0;->E()Ln5;

    .line 317
    .line 318
    .line 319
    move-result-object v12

    .line 320
    sget-object v14, Landroid/hardware/camera2/CaptureResult;->CONTROL_AWB_MODE:Landroid/hardware/camera2/CaptureResult$Key;

    .line 321
    .line 322
    invoke-virtual {v14}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 323
    .line 324
    .line 325
    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 326
    .line 327
    .line 328
    iget-object v12, v12, Ln5;->W:Landroid/hardware/camera2/CaptureResult;

    .line 329
    .line 330
    invoke-virtual {v12, v14}, Landroid/hardware/camera2/CaptureResult;->get(Landroid/hardware/camera2/CaptureResult$Key;)Ljava/lang/Object;

    .line 331
    .line 332
    .line 333
    move-result-object v14

    .line 334
    check-cast v14, Ljava/lang/Integer;

    .line 335
    .line 336
    if-eqz v14, :cond_14

    .line 337
    .line 338
    invoke-virtual {v14}, Ljava/lang/Integer;->intValue()I

    .line 339
    .line 340
    .line 341
    move-result v15

    .line 342
    if-nez v15, :cond_14

    .line 343
    .line 344
    move v5, v6

    .line 345
    goto/16 :goto_6

    .line 346
    .line 347
    :cond_14
    if-eqz v14, :cond_15

    .line 348
    .line 349
    invoke-virtual {v14}, Ljava/lang/Integer;->intValue()I

    .line 350
    .line 351
    .line 352
    move-result v15

    .line 353
    if-eq v15, v7, :cond_19

    .line 354
    .line 355
    :cond_15
    if-eqz v14, :cond_16

    .line 356
    .line 357
    invoke-virtual {v14}, Ljava/lang/Integer;->intValue()I

    .line 358
    .line 359
    .line 360
    move-result v15

    .line 361
    if-ne v15, v6, :cond_16

    .line 362
    .line 363
    move v5, v9

    .line 364
    goto/16 :goto_6

    .line 365
    .line 366
    :cond_16
    if-eqz v14, :cond_17

    .line 367
    .line 368
    invoke-virtual {v14}, Ljava/lang/Integer;->intValue()I

    .line 369
    .line 370
    .line 371
    move-result v15

    .line 372
    if-eq v15, v8, :cond_1f

    .line 373
    .line 374
    :cond_17
    if-eqz v14, :cond_18

    .line 375
    .line 376
    invoke-virtual {v14}, Ljava/lang/Integer;->intValue()I

    .line 377
    .line 378
    .line 379
    move-result v8

    .line 380
    if-ne v8, v9, :cond_18

    .line 381
    .line 382
    move v5, v13

    .line 383
    goto :goto_6

    .line 384
    :cond_18
    const/4 v8, 0x7

    .line 385
    if-eqz v14, :cond_1a

    .line 386
    .line 387
    invoke-virtual {v14}, Ljava/lang/Integer;->intValue()I

    .line 388
    .line 389
    .line 390
    move-result v9

    .line 391
    if-ne v9, v5, :cond_1a

    .line 392
    .line 393
    :cond_19
    move v5, v8

    .line 394
    goto :goto_6

    .line 395
    :cond_1a
    const/16 v5, 0x8

    .line 396
    .line 397
    if-eqz v14, :cond_1b

    .line 398
    .line 399
    invoke-virtual {v14}, Ljava/lang/Integer;->intValue()I

    .line 400
    .line 401
    .line 402
    move-result v9

    .line 403
    if-eq v9, v13, :cond_1f

    .line 404
    .line 405
    :cond_1b
    if-eqz v14, :cond_1c

    .line 406
    .line 407
    invoke-virtual {v14}, Ljava/lang/Integer;->intValue()I

    .line 408
    .line 409
    .line 410
    move-result v9

    .line 411
    if-ne v9, v8, :cond_1c

    .line 412
    .line 413
    const/16 v5, 0x9

    .line 414
    .line 415
    goto :goto_6

    .line 416
    :cond_1c
    if-eqz v14, :cond_1e

    .line 417
    .line 418
    invoke-virtual {v14}, Ljava/lang/Integer;->intValue()I

    .line 419
    .line 420
    .line 421
    move-result v8

    .line 422
    if-ne v8, v5, :cond_1d

    .line 423
    .line 424
    const/16 v5, 0xa

    .line 425
    .line 426
    goto :goto_6

    .line 427
    :cond_1d
    invoke-static {v10}, Lzi3;->f(Ljava/lang/String;)Z

    .line 428
    .line 429
    .line 430
    move-result v5

    .line 431
    if-eqz v5, :cond_1e

    .line 432
    .line 433
    invoke-virtual {v12}, Landroid/hardware/camera2/CaptureResult;->getFrameNumber()J

    .line 434
    .line 435
    .line 436
    move-result-wide v8

    .line 437
    invoke-static {v8, v9}, Lxx0;->a(J)Ljava/lang/String;

    .line 438
    .line 439
    .line 440
    move-result-object v5

    .line 441
    new-instance v8, Ljava/lang/StringBuilder;

    .line 442
    .line 443
    const-string v9, "Unknown AWB mode ("

    .line 444
    .line 445
    invoke-direct {v8, v9}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 446
    .line 447
    .line 448
    invoke-virtual {v8, v14}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 449
    .line 450
    .line 451
    invoke-virtual {v8, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 452
    .line 453
    .line 454
    invoke-virtual {v8, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 455
    .line 456
    .line 457
    invoke-virtual {v8, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 458
    .line 459
    .line 460
    invoke-virtual {v8}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 461
    .line 462
    .line 463
    move-result-object v3

    .line 464
    invoke-static {v10, v3}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 465
    .line 466
    .line 467
    :cond_1e
    move v5, v7

    .line 468
    :cond_1f
    :goto_6
    if-eq v5, v6, :cond_20

    .line 469
    .line 470
    and-int/lit8 v3, p2, 0x4

    .line 471
    .line 472
    if-eqz v3, :cond_20

    .line 473
    .line 474
    sget-object v3, Lx60;->b:Ljava/util/Set;

    .line 475
    .line 476
    invoke-virtual {v0}, Lyy;->i()Lvq;

    .line 477
    .line 478
    .line 479
    move-result-object v4

    .line 480
    invoke-interface {v3, v4}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 481
    .line 482
    .line 483
    move-result v3

    .line 484
    if-nez v3, :cond_20

    .line 485
    .line 486
    move v3, v2

    .line 487
    goto :goto_7

    .line 488
    :cond_20
    move v3, v7

    .line 489
    :goto_7
    new-instance v4, Ljava/lang/StringBuilder;

    .line 490
    .line 491
    const-string v5, "checkCaptureResult: AE ="

    .line 492
    .line 493
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 494
    .line 495
    .line 496
    invoke-virtual {v0}, Lyy;->j()Ltq;

    .line 497
    .line 498
    .line 499
    move-result-object v5

    .line 500
    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 501
    .line 502
    .line 503
    const-string v5, ", AF ="

    .line 504
    .line 505
    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 506
    .line 507
    .line 508
    invoke-virtual {v0}, Lyy;->n()Luq;

    .line 509
    .line 510
    .line 511
    move-result-object v5

    .line 512
    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 513
    .line 514
    .line 515
    const-string v5, ", AWB="

    .line 516
    .line 517
    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 518
    .line 519
    .line 520
    invoke-virtual {v0}, Lyy;->i()Lvq;

    .line 521
    .line 522
    .line 523
    move-result-object v0

    .line 524
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 525
    .line 526
    .line 527
    const-string v0, ", required3aModes = "

    .line 528
    .line 529
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 530
    .line 531
    .line 532
    invoke-static/range {p2 .. p2}, Ljava/lang/Integer;->toHexString(I)Ljava/lang/String;

    .line 533
    .line 534
    .line 535
    move-result-object v0

    .line 536
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 537
    .line 538
    .line 539
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 540
    .line 541
    .line 542
    move-result-object v0

    .line 543
    const-string v4, "ConvergenceUtils"

    .line 544
    .line 545
    invoke-static {v4, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 546
    .line 547
    .line 548
    if-eqz v1, :cond_21

    .line 549
    .line 550
    if-eqz v11, :cond_21

    .line 551
    .line 552
    if-eqz v3, :cond_21

    .line 553
    .line 554
    return v7

    .line 555
    :cond_21
    return v2
.end method
