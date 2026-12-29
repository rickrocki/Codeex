.class public abstract Lly3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static final a(Ljava/io/Reader;)Ljava/lang/String;
    .locals 4

    .line 1
    new-instance v0, Ljava/io/StringWriter;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/io/StringWriter;-><init>()V

    .line 4
    .line 5
    .line 6
    const/16 v1, 0x2000

    .line 7
    .line 8
    new-array v1, v1, [C

    .line 9
    .line 10
    invoke-virtual {p0, v1}, Ljava/io/Reader;->read([C)I

    .line 11
    .line 12
    .line 13
    move-result v2

    .line 14
    :goto_0
    if-ltz v2, :cond_0

    .line 15
    .line 16
    const/4 v3, 0x0

    .line 17
    invoke-virtual {v0, v1, v3, v2}, Ljava/io/Writer;->write([CII)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {p0, v1}, Ljava/io/Reader;->read([C)I

    .line 21
    .line 22
    .line 23
    move-result v2

    .line 24
    goto :goto_0

    .line 25
    :cond_0
    invoke-virtual {v0}, Ljava/io/StringWriter;->toString()Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 30
    .line 31
    .line 32
    return-object p0
.end method

.method public static b(Lzs;[Lcom/margelo/nitro/camera/CameraOutputConfiguration;[Lcom/margelo/nitro/camera/Constraint;)Lzu;
    .locals 32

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
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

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
    const/4 v3, 0x0

    .line 17
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 18
    .line 19
    .line 20
    move-result-object v4

    .line 21
    array-length v5, v2

    .line 22
    move v6, v3

    .line 23
    :goto_0
    const/4 v7, 0x0

    .line 24
    if-ge v6, v5, :cond_9

    .line 25
    .line 26
    aget-object v8, v2, v6

    .line 27
    .line 28
    instance-of v9, v8, Lcom/margelo/nitro/camera/Constraint$First;

    .line 29
    .line 30
    if-eqz v9, :cond_0

    .line 31
    .line 32
    check-cast v8, Lcom/margelo/nitro/camera/Constraint$First;

    .line 33
    .line 34
    invoke-virtual {v8}, Lcom/margelo/nitro/camera/Constraint$First;->a()Lcom/margelo/nitro/camera/FPSConstraint;

    .line 35
    .line 36
    .line 37
    move-result-object v8

    .line 38
    if-nez v8, :cond_7

    .line 39
    .line 40
    :goto_1
    move-object v8, v7

    .line 41
    goto :goto_2

    .line 42
    :cond_0
    instance-of v9, v8, Lcom/margelo/nitro/camera/Constraint$Second;

    .line 43
    .line 44
    if-eqz v9, :cond_1

    .line 45
    .line 46
    check-cast v8, Lcom/margelo/nitro/camera/Constraint$Second;

    .line 47
    .line 48
    invoke-virtual {v8}, Lcom/margelo/nitro/camera/Constraint$Second;->a()Lcom/margelo/nitro/camera/VideoStabilizationModeConstraint;

    .line 49
    .line 50
    .line 51
    goto :goto_1

    .line 52
    :cond_1
    instance-of v9, v8, Lcom/margelo/nitro/camera/Constraint$Third;

    .line 53
    .line 54
    if-eqz v9, :cond_2

    .line 55
    .line 56
    check-cast v8, Lcom/margelo/nitro/camera/Constraint$Third;

    .line 57
    .line 58
    invoke-virtual {v8}, Lcom/margelo/nitro/camera/Constraint$Third;->a()Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;

    .line 59
    .line 60
    .line 61
    goto :goto_1

    .line 62
    :cond_2
    instance-of v9, v8, Lcom/margelo/nitro/camera/Constraint$Fourth;

    .line 63
    .line 64
    if-eqz v9, :cond_3

    .line 65
    .line 66
    check-cast v8, Lcom/margelo/nitro/camera/Constraint$Fourth;

    .line 67
    .line 68
    invoke-virtual {v8}, Lcom/margelo/nitro/camera/Constraint$Fourth;->a()Lcom/margelo/nitro/camera/ResolutionBiasConstraint;

    .line 69
    .line 70
    .line 71
    goto :goto_1

    .line 72
    :cond_3
    instance-of v9, v8, Lcom/margelo/nitro/camera/Constraint$Fifth;

    .line 73
    .line 74
    if-eqz v9, :cond_4

    .line 75
    .line 76
    check-cast v8, Lcom/margelo/nitro/camera/Constraint$Fifth;

    .line 77
    .line 78
    invoke-virtual {v8}, Lcom/margelo/nitro/camera/Constraint$Fifth;->a()Lcom/margelo/nitro/camera/VideoDynamicRangeConstraint;

    .line 79
    .line 80
    .line 81
    goto :goto_1

    .line 82
    :cond_4
    instance-of v9, v8, Lcom/margelo/nitro/camera/Constraint$Sixth;

    .line 83
    .line 84
    if-eqz v9, :cond_5

    .line 85
    .line 86
    check-cast v8, Lcom/margelo/nitro/camera/Constraint$Sixth;

    .line 87
    .line 88
    invoke-virtual {v8}, Lcom/margelo/nitro/camera/Constraint$Sixth;->a()Lcom/margelo/nitro/camera/PhotoHDRConstraint;

    .line 89
    .line 90
    .line 91
    goto :goto_1

    .line 92
    :cond_5
    instance-of v9, v8, Lcom/margelo/nitro/camera/Constraint$Seventh;

    .line 93
    .line 94
    if-eqz v9, :cond_6

    .line 95
    .line 96
    check-cast v8, Lcom/margelo/nitro/camera/Constraint$Seventh;

    .line 97
    .line 98
    invoke-virtual {v8}, Lcom/margelo/nitro/camera/Constraint$Seventh;->a()Lcom/margelo/nitro/camera/PixelFormatConstraint;

    .line 99
    .line 100
    .line 101
    goto :goto_1

    .line 102
    :cond_6
    instance-of v9, v8, Lcom/margelo/nitro/camera/Constraint$Eigth;

    .line 103
    .line 104
    if-eqz v9, :cond_8

    .line 105
    .line 106
    check-cast v8, Lcom/margelo/nitro/camera/Constraint$Eigth;

    .line 107
    .line 108
    invoke-virtual {v8}, Lcom/margelo/nitro/camera/Constraint$Eigth;->a()Lcom/margelo/nitro/camera/BinnedConstraint;

    .line 109
    .line 110
    .line 111
    goto :goto_1

    .line 112
    :cond_7
    :goto_2
    if-nez v8, :cond_a

    .line 113
    .line 114
    add-int/lit8 v6, v6, 0x1

    .line 115
    .line 116
    goto :goto_0

    .line 117
    :cond_8
    invoke-static {v8}, Loy3;->c(Ljava/lang/Object;)V

    .line 118
    .line 119
    .line 120
    throw v7

    .line 121
    :cond_9
    move-object v8, v7

    .line 122
    :cond_a
    new-instance v5, Ljava/util/ArrayList;

    .line 123
    .line 124
    invoke-direct {v5}, Ljava/util/ArrayList;-><init>()V

    .line 125
    .line 126
    .line 127
    array-length v6, v2

    .line 128
    move v9, v3

    .line 129
    :goto_3
    if-ge v9, v6, :cond_15

    .line 130
    .line 131
    aget-object v10, v2, v9

    .line 132
    .line 133
    instance-of v11, v10, Lcom/margelo/nitro/camera/Constraint$First;

    .line 134
    .line 135
    if-eqz v11, :cond_b

    .line 136
    .line 137
    move-object v11, v10

    .line 138
    check-cast v11, Lcom/margelo/nitro/camera/Constraint$First;

    .line 139
    .line 140
    invoke-virtual {v11}, Lcom/margelo/nitro/camera/Constraint$First;->a()Lcom/margelo/nitro/camera/FPSConstraint;

    .line 141
    .line 142
    .line 143
    move-result-object v11

    .line 144
    if-nez v11, :cond_12

    .line 145
    .line 146
    :goto_4
    move-object v11, v7

    .line 147
    goto :goto_5

    .line 148
    :cond_b
    instance-of v11, v10, Lcom/margelo/nitro/camera/Constraint$Second;

    .line 149
    .line 150
    if-eqz v11, :cond_c

    .line 151
    .line 152
    move-object v11, v10

    .line 153
    check-cast v11, Lcom/margelo/nitro/camera/Constraint$Second;

    .line 154
    .line 155
    invoke-virtual {v11}, Lcom/margelo/nitro/camera/Constraint$Second;->a()Lcom/margelo/nitro/camera/VideoStabilizationModeConstraint;

    .line 156
    .line 157
    .line 158
    goto :goto_4

    .line 159
    :cond_c
    instance-of v11, v10, Lcom/margelo/nitro/camera/Constraint$Third;

    .line 160
    .line 161
    if-eqz v11, :cond_d

    .line 162
    .line 163
    move-object v11, v10

    .line 164
    check-cast v11, Lcom/margelo/nitro/camera/Constraint$Third;

    .line 165
    .line 166
    invoke-virtual {v11}, Lcom/margelo/nitro/camera/Constraint$Third;->a()Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;

    .line 167
    .line 168
    .line 169
    goto :goto_4

    .line 170
    :cond_d
    instance-of v11, v10, Lcom/margelo/nitro/camera/Constraint$Fourth;

    .line 171
    .line 172
    if-eqz v11, :cond_e

    .line 173
    .line 174
    move-object v11, v10

    .line 175
    check-cast v11, Lcom/margelo/nitro/camera/Constraint$Fourth;

    .line 176
    .line 177
    invoke-virtual {v11}, Lcom/margelo/nitro/camera/Constraint$Fourth;->a()Lcom/margelo/nitro/camera/ResolutionBiasConstraint;

    .line 178
    .line 179
    .line 180
    goto :goto_4

    .line 181
    :cond_e
    instance-of v11, v10, Lcom/margelo/nitro/camera/Constraint$Fifth;

    .line 182
    .line 183
    if-eqz v11, :cond_f

    .line 184
    .line 185
    move-object v11, v10

    .line 186
    check-cast v11, Lcom/margelo/nitro/camera/Constraint$Fifth;

    .line 187
    .line 188
    invoke-virtual {v11}, Lcom/margelo/nitro/camera/Constraint$Fifth;->a()Lcom/margelo/nitro/camera/VideoDynamicRangeConstraint;

    .line 189
    .line 190
    .line 191
    goto :goto_4

    .line 192
    :cond_f
    instance-of v11, v10, Lcom/margelo/nitro/camera/Constraint$Sixth;

    .line 193
    .line 194
    if-eqz v11, :cond_10

    .line 195
    .line 196
    move-object v11, v10

    .line 197
    check-cast v11, Lcom/margelo/nitro/camera/Constraint$Sixth;

    .line 198
    .line 199
    invoke-virtual {v11}, Lcom/margelo/nitro/camera/Constraint$Sixth;->a()Lcom/margelo/nitro/camera/PhotoHDRConstraint;

    .line 200
    .line 201
    .line 202
    goto :goto_4

    .line 203
    :cond_10
    instance-of v11, v10, Lcom/margelo/nitro/camera/Constraint$Seventh;

    .line 204
    .line 205
    if-eqz v11, :cond_11

    .line 206
    .line 207
    move-object v11, v10

    .line 208
    check-cast v11, Lcom/margelo/nitro/camera/Constraint$Seventh;

    .line 209
    .line 210
    invoke-virtual {v11}, Lcom/margelo/nitro/camera/Constraint$Seventh;->a()Lcom/margelo/nitro/camera/PixelFormatConstraint;

    .line 211
    .line 212
    .line 213
    goto :goto_4

    .line 214
    :cond_11
    instance-of v11, v10, Lcom/margelo/nitro/camera/Constraint$Eigth;

    .line 215
    .line 216
    if-eqz v11, :cond_14

    .line 217
    .line 218
    move-object v11, v10

    .line 219
    check-cast v11, Lcom/margelo/nitro/camera/Constraint$Eigth;

    .line 220
    .line 221
    invoke-virtual {v11}, Lcom/margelo/nitro/camera/Constraint$Eigth;->a()Lcom/margelo/nitro/camera/BinnedConstraint;

    .line 222
    .line 223
    .line 224
    goto :goto_4

    .line 225
    :cond_12
    :goto_5
    if-nez v11, :cond_13

    .line 226
    .line 227
    invoke-virtual {v5, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 228
    .line 229
    .line 230
    :cond_13
    add-int/lit8 v9, v9, 0x1

    .line 231
    .line 232
    goto :goto_3

    .line 233
    :cond_14
    invoke-static {v10}, Loy3;->c(Ljava/lang/Object;)V

    .line 234
    .line 235
    .line 236
    throw v7

    .line 237
    :cond_15
    new-instance v2, Ljava/util/ArrayList;

    .line 238
    .line 239
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 240
    .line 241
    .line 242
    invoke-virtual {v5}, Ljava/util/ArrayList;->size()I

    .line 243
    .line 244
    .line 245
    move-result v6

    .line 246
    move v9, v3

    .line 247
    :cond_16
    :goto_6
    const/4 v10, 0x2

    .line 248
    const/4 v11, 0x1

    .line 249
    if-ge v9, v6, :cond_1d

    .line 250
    .line 251
    invoke-virtual {v5, v9}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 252
    .line 253
    .line 254
    move-result-object v12

    .line 255
    add-int/lit8 v9, v9, 0x1

    .line 256
    .line 257
    move-object v13, v12

    .line 258
    check-cast v13, Lcom/margelo/nitro/camera/Constraint;

    .line 259
    .line 260
    instance-of v14, v13, Lcom/margelo/nitro/camera/Constraint$First;

    .line 261
    .line 262
    if-nez v14, :cond_1b

    .line 263
    .line 264
    instance-of v14, v13, Lcom/margelo/nitro/camera/Constraint$Second;

    .line 265
    .line 266
    if-eqz v14, :cond_17

    .line 267
    .line 268
    check-cast v13, Lcom/margelo/nitro/camera/Constraint$Second;

    .line 269
    .line 270
    invoke-virtual {v13}, Lcom/margelo/nitro/camera/Constraint$Second;->a()Lcom/margelo/nitro/camera/VideoStabilizationModeConstraint;

    .line 271
    .line 272
    .line 273
    move-result-object v13

    .line 274
    invoke-virtual {v13}, Lcom/margelo/nitro/camera/VideoStabilizationModeConstraint;->getVideoStabilizationMode()Lcom/margelo/nitro/camera/TargetStabilizationMode;

    .line 275
    .line 276
    .line 277
    move-result-object v13

    .line 278
    sget-object v14, Lx50;->a:[I

    .line 279
    .line 280
    invoke-virtual {v13}, Ljava/lang/Enum;->ordinal()I

    .line 281
    .line 282
    .line 283
    move-result v13

    .line 284
    aget v13, v14, v13

    .line 285
    .line 286
    if-eq v13, v11, :cond_1b

    .line 287
    .line 288
    if-eq v13, v10, :cond_1b

    .line 289
    .line 290
    invoke-static {v11, v0, v3}, Ldc2;->q(ILzs;I)Lc53;

    .line 291
    .line 292
    .line 293
    move-result-object v10

    .line 294
    check-cast v10, Lfc2;

    .line 295
    .line 296
    iget-boolean v11, v10, Lfc2;->c:Z

    .line 297
    .line 298
    goto/16 :goto_7

    .line 299
    .line 300
    :cond_17
    instance-of v14, v13, Lcom/margelo/nitro/camera/Constraint$Third;

    .line 301
    .line 302
    if-eqz v14, :cond_18

    .line 303
    .line 304
    check-cast v13, Lcom/margelo/nitro/camera/Constraint$Third;

    .line 305
    .line 306
    invoke-virtual {v13}, Lcom/margelo/nitro/camera/Constraint$Third;->a()Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;

    .line 307
    .line 308
    .line 309
    move-result-object v13

    .line 310
    invoke-virtual {v13}, Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;->getPreviewStabilizationMode()Lcom/margelo/nitro/camera/TargetStabilizationMode;

    .line 311
    .line 312
    .line 313
    move-result-object v13

    .line 314
    sget-object v14, Lx50;->a:[I

    .line 315
    .line 316
    invoke-virtual {v13}, Ljava/lang/Enum;->ordinal()I

    .line 317
    .line 318
    .line 319
    move-result v13

    .line 320
    aget v13, v14, v13

    .line 321
    .line 322
    if-eq v13, v11, :cond_1b

    .line 323
    .line 324
    if-eq v13, v10, :cond_1b

    .line 325
    .line 326
    sget-object v10, Ls42;->C:Lq42;

    .line 327
    .line 328
    move-object v10, v0

    .line 329
    check-cast v10, Ldt;

    .line 330
    .line 331
    invoke-interface {v10}, Ldt;->F0()Z

    .line 332
    .line 333
    .line 334
    move-result v11

    .line 335
    goto :goto_7

    .line 336
    :cond_18
    instance-of v10, v13, Lcom/margelo/nitro/camera/Constraint$Fourth;

    .line 337
    .line 338
    if-nez v10, :cond_1b

    .line 339
    .line 340
    instance-of v10, v13, Lcom/margelo/nitro/camera/Constraint$Fifth;

    .line 341
    .line 342
    if-eqz v10, :cond_19

    .line 343
    .line 344
    check-cast v13, Lcom/margelo/nitro/camera/Constraint$Fifth;

    .line 345
    .line 346
    invoke-virtual {v13}, Lcom/margelo/nitro/camera/Constraint$Fifth;->a()Lcom/margelo/nitro/camera/VideoDynamicRangeConstraint;

    .line 347
    .line 348
    .line 349
    move-result-object v10

    .line 350
    invoke-virtual {v10}, Lcom/margelo/nitro/camera/VideoDynamicRangeConstraint;->getVideoDynamicRange()Lcom/margelo/nitro/camera/TargetDynamicRange;

    .line 351
    .line 352
    .line 353
    move-result-object v10

    .line 354
    invoke-static {v10}, Lfy3;->b(Lcom/margelo/nitro/camera/TargetDynamicRange;)Lzi0;

    .line 355
    .line 356
    .line 357
    move-result-object v10

    .line 358
    invoke-static {v11, v0, v3}, Ldc2;->q(ILzs;I)Lc53;

    .line 359
    .line 360
    .line 361
    move-result-object v11

    .line 362
    check-cast v11, Lfc2;

    .line 363
    .line 364
    iget-object v11, v11, Lfc2;->b:Lgm0;

    .line 365
    .line 366
    iget-object v11, v11, Lgm0;->e:Ljava/util/Set;

    .line 367
    .line 368
    invoke-interface {v11, v10}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 369
    .line 370
    .line 371
    move-result v11

    .line 372
    goto :goto_7

    .line 373
    :cond_19
    instance-of v10, v13, Lcom/margelo/nitro/camera/Constraint$Sixth;

    .line 374
    .line 375
    if-eqz v10, :cond_1a

    .line 376
    .line 377
    check-cast v13, Lcom/margelo/nitro/camera/Constraint$Sixth;

    .line 378
    .line 379
    invoke-virtual {v13}, Lcom/margelo/nitro/camera/Constraint$Sixth;->a()Lcom/margelo/nitro/camera/PhotoHDRConstraint;

    .line 380
    .line 381
    .line 382
    move-result-object v10

    .line 383
    invoke-virtual {v10}, Lcom/margelo/nitro/camera/PhotoHDRConstraint;->getPhotoHDR()Z

    .line 384
    .line 385
    .line 386
    move-result v10

    .line 387
    if-eqz v10, :cond_1b

    .line 388
    .line 389
    sget-object v10, Lac1;->G:Lsb1;

    .line 390
    .line 391
    new-instance v10, Ltb1;

    .line 392
    .line 393
    invoke-direct {v10, v0}, Ltb1;-><init>(Lzs;)V

    .line 394
    .line 395
    .line 396
    invoke-virtual {v10}, Ltb1;->a()Ljava/util/HashSet;

    .line 397
    .line 398
    .line 399
    move-result-object v10

    .line 400
    invoke-static {v11}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 401
    .line 402
    .line 403
    move-result-object v11

    .line 404
    invoke-interface {v10, v11}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 405
    .line 406
    .line 407
    move-result v11

    .line 408
    goto :goto_7

    .line 409
    :cond_1a
    instance-of v10, v13, Lcom/margelo/nitro/camera/Constraint$Seventh;

    .line 410
    .line 411
    if-nez v10, :cond_1b

    .line 412
    .line 413
    instance-of v10, v13, Lcom/margelo/nitro/camera/Constraint$Eigth;

    .line 414
    .line 415
    if-eqz v10, :cond_1c

    .line 416
    .line 417
    :cond_1b
    :goto_7
    if-eqz v11, :cond_16

    .line 418
    .line 419
    invoke-virtual {v2, v12}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 420
    .line 421
    .line 422
    goto/16 :goto_6

    .line 423
    .line 424
    :cond_1c
    invoke-static {v13}, Loy3;->c(Ljava/lang/Object;)V

    .line 425
    .line 426
    .line 427
    throw v7

    .line 428
    :cond_1d
    new-instance v5, Ljava/util/ArrayList;

    .line 429
    .line 430
    invoke-direct {v5, v2}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 431
    .line 432
    .line 433
    :goto_8
    invoke-static {v5}, Lmy3;->e(Ljava/util/List;)Ltu1;

    .line 434
    .line 435
    .line 436
    move-result-object v2

    .line 437
    new-instance v6, Ljava/util/ArrayList;

    .line 438
    .line 439
    array-length v9, v1

    .line 440
    invoke-direct {v6, v9}, Ljava/util/ArrayList;-><init>(I)V

    .line 441
    .line 442
    .line 443
    array-length v9, v1

    .line 444
    move v12, v3

    .line 445
    :goto_9
    if-ge v12, v9, :cond_20

    .line 446
    .line 447
    aget-object v13, v1, v12

    .line 448
    .line 449
    invoke-virtual {v13}, Lcom/margelo/nitro/camera/CameraOutputConfiguration;->getOutput()Lcom/margelo/nitro/camera/HybridCameraOutputSpec;

    .line 450
    .line 451
    .line 452
    move-result-object v14

    .line 453
    instance-of v15, v14, Lvu1;

    .line 454
    .line 455
    if-eqz v15, :cond_1e

    .line 456
    .line 457
    check-cast v14, Lvu1;

    .line 458
    .line 459
    goto :goto_a

    .line 460
    :cond_1e
    move-object v14, v7

    .line 461
    :goto_a
    if-eqz v14, :cond_1f

    .line 462
    .line 463
    invoke-virtual {v13}, Lcom/margelo/nitro/camera/CameraOutputConfiguration;->getMirrorMode()Lcom/margelo/nitro/camera/MirrorMode;

    .line 464
    .line 465
    .line 466
    move-result-object v13

    .line 467
    invoke-interface {v14, v13, v2}, Lvu1;->f(Lcom/margelo/nitro/camera/MirrorMode;Ltu1;)Luu1;

    .line 468
    .line 469
    .line 470
    move-result-object v13

    .line 471
    invoke-virtual {v6, v13}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 472
    .line 473
    .line 474
    add-int/lit8 v12, v12, 0x1

    .line 475
    .line 476
    goto :goto_9

    .line 477
    :cond_1f
    new-instance v0, Ljava/lang/Error;

    .line 478
    .line 479
    invoke-virtual {v13}, Lcom/margelo/nitro/camera/CameraOutputConfiguration;->getOutput()Lcom/margelo/nitro/camera/HybridCameraOutputSpec;

    .line 480
    .line 481
    .line 482
    move-result-object v1

    .line 483
    new-instance v2, Ljava/lang/StringBuilder;

    .line 484
    .line 485
    const-string v3, "The given `output` ("

    .line 486
    .line 487
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 488
    .line 489
    .line 490
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 491
    .line 492
    .line 493
    const-string v1, ") is not of type `NativeCameraOutput`!"

    .line 494
    .line 495
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 496
    .line 497
    .line 498
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 499
    .line 500
    .line 501
    move-result-object v1

    .line 502
    invoke-direct {v0, v1}, Ljava/lang/Error;-><init>(Ljava/lang/String;)V

    .line 503
    .line 504
    .line 505
    throw v0

    .line 506
    :cond_20
    new-instance v13, Ljava/util/ArrayList;

    .line 507
    .line 508
    const/16 v9, 0xa

    .line 509
    .line 510
    invoke-static {v6, v9}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 511
    .line 512
    .line 513
    move-result v12

    .line 514
    invoke-direct {v13, v12}, Ljava/util/ArrayList;-><init>(I)V

    .line 515
    .line 516
    .line 517
    invoke-virtual {v6}, Ljava/util/ArrayList;->size()I

    .line 518
    .line 519
    .line 520
    move-result v12

    .line 521
    move v14, v3

    .line 522
    :goto_b
    if-ge v14, v12, :cond_21

    .line 523
    .line 524
    invoke-virtual {v6, v14}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 525
    .line 526
    .line 527
    move-result-object v15

    .line 528
    add-int/lit8 v14, v14, 0x1

    .line 529
    .line 530
    check-cast v15, Luu1;

    .line 531
    .line 532
    iget-object v15, v15, Luu1;->a:Lk23;

    .line 533
    .line 534
    invoke-virtual {v13, v15}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 535
    .line 536
    .line 537
    goto :goto_b

    .line 538
    :cond_21
    invoke-static {}, Lcu1;->j()Lcu1;

    .line 539
    .line 540
    .line 541
    move-result-object v12

    .line 542
    new-instance v14, Ljava/util/ArrayList;

    .line 543
    .line 544
    invoke-direct {v14}, Ljava/util/ArrayList;-><init>()V

    .line 545
    .line 546
    .line 547
    sget-object v15, Lqf;->h:Landroid/util/Range;

    .line 548
    .line 549
    invoke-virtual {v15}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 550
    .line 551
    .line 552
    new-instance v16, Ljava/util/ArrayList;

    .line 553
    .line 554
    invoke-direct/range {v16 .. v16}, Ljava/util/ArrayList;-><init>()V

    .line 555
    .line 556
    .line 557
    new-instance v17, Ljava/util/ArrayList;

    .line 558
    .line 559
    invoke-direct/range {v17 .. v17}, Ljava/util/ArrayList;-><init>()V

    .line 560
    .line 561
    .line 562
    invoke-static {v14}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 563
    .line 564
    .line 565
    move-result-object v14

    .line 566
    invoke-static/range {v16 .. v16}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 567
    .line 568
    .line 569
    move-result-object v16

    .line 570
    invoke-static/range {v17 .. v17}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 571
    .line 572
    .line 573
    move-result-object v17

    .line 574
    sget-object v3, Lm33;->J:Lce;

    .line 575
    .line 576
    invoke-virtual {v12, v3, v4}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 577
    .line 578
    .line 579
    move-result-object v3

    .line 580
    check-cast v3, Ljava/lang/Integer;

    .line 581
    .line 582
    if-eqz v3, :cond_22

    .line 583
    .line 584
    invoke-virtual {v3}, Ljava/lang/Integer;->intValue()I

    .line 585
    .line 586
    .line 587
    move-result v3

    .line 588
    move/from16 v18, v3

    .line 589
    .line 590
    goto :goto_c

    .line 591
    :cond_22
    const/16 v18, 0x0

    .line 592
    .line 593
    :goto_c
    invoke-static {v12}, Li02;->d(Lb50;)Li02;

    .line 594
    .line 595
    .line 596
    move-result-object v20

    .line 597
    new-instance v12, Lmk2;

    .line 598
    .line 599
    const/16 v21, 0x80

    .line 600
    .line 601
    const/16 v19, 0x1

    .line 602
    .line 603
    invoke-direct/range {v12 .. v21}, Lmk2;-><init>(Ljava/util/ArrayList;Ljava/util/List;Landroid/util/Range;Ljava/util/Set;Ljava/util/List;IZLi02;I)V

    .line 604
    .line 605
    .line 606
    invoke-interface {v0, v12}, Lzs;->g(Lmk2;)Z

    .line 607
    .line 608
    .line 609
    move-result v3

    .line 610
    const-string v13, "ConstraintResolver"

    .line 611
    .line 612
    if-nez v3, :cond_2b

    .line 613
    .line 614
    invoke-virtual {v5}, Ljava/util/ArrayList;->isEmpty()Z

    .line 615
    .line 616
    .line 617
    move-result v3

    .line 618
    if-nez v3, :cond_2b

    .line 619
    .line 620
    invoke-virtual {v5}, Ljava/util/ArrayList;->size()I

    .line 621
    .line 622
    .line 623
    move-result v2

    .line 624
    sub-int/2addr v2, v11

    .line 625
    invoke-virtual {v5, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 626
    .line 627
    .line 628
    move-result-object v3

    .line 629
    check-cast v3, Lcom/margelo/nitro/camera/Constraint;

    .line 630
    .line 631
    instance-of v6, v3, Lcom/margelo/nitro/camera/Constraint$First;

    .line 632
    .line 633
    if-nez v6, :cond_28

    .line 634
    .line 635
    instance-of v6, v3, Lcom/margelo/nitro/camera/Constraint$Second;

    .line 636
    .line 637
    sget-object v9, Lcom/margelo/nitro/camera/Constraint;->a:Lcom/margelo/nitro/camera/b;

    .line 638
    .line 639
    if-eqz v6, :cond_23

    .line 640
    .line 641
    check-cast v3, Lcom/margelo/nitro/camera/Constraint$Second;

    .line 642
    .line 643
    invoke-virtual {v3}, Lcom/margelo/nitro/camera/Constraint$Second;->a()Lcom/margelo/nitro/camera/VideoStabilizationModeConstraint;

    .line 644
    .line 645
    .line 646
    move-result-object v3

    .line 647
    invoke-virtual {v3}, Lcom/margelo/nitro/camera/VideoStabilizationModeConstraint;->getVideoStabilizationMode()Lcom/margelo/nitro/camera/TargetStabilizationMode;

    .line 648
    .line 649
    .line 650
    move-result-object v3

    .line 651
    sget-object v6, Lx50;->a:[I

    .line 652
    .line 653
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 654
    .line 655
    .line 656
    move-result v12

    .line 657
    aget v6, v6, v12

    .line 658
    .line 659
    packed-switch v6, :pswitch_data_0

    .line 660
    .line 661
    .line 662
    invoke-static {v3}, Loy3;->c(Ljava/lang/Object;)V

    .line 663
    .line 664
    .line 665
    throw v7

    .line 666
    :pswitch_0
    sget-object v3, Lcom/margelo/nitro/camera/TargetStabilizationMode;->AUTO:Lcom/margelo/nitro/camera/TargetStabilizationMode;

    .line 667
    .line 668
    goto :goto_d

    .line 669
    :pswitch_1
    sget-object v3, Lcom/margelo/nitro/camera/TargetStabilizationMode;->OFF:Lcom/margelo/nitro/camera/TargetStabilizationMode;

    .line 670
    .line 671
    goto :goto_d

    .line 672
    :pswitch_2
    move-object v3, v7

    .line 673
    :goto_d
    if-eqz v3, :cond_28

    .line 674
    .line 675
    new-instance v6, Lcom/margelo/nitro/camera/VideoStabilizationModeConstraint;

    .line 676
    .line 677
    invoke-direct {v6, v3}, Lcom/margelo/nitro/camera/VideoStabilizationModeConstraint;-><init>(Lcom/margelo/nitro/camera/TargetStabilizationMode;)V

    .line 678
    .line 679
    .line 680
    invoke-virtual {v9, v6}, Lcom/margelo/nitro/camera/b;->create(Lcom/margelo/nitro/camera/VideoStabilizationModeConstraint;)Lcom/margelo/nitro/camera/Constraint;

    .line 681
    .line 682
    .line 683
    move-result-object v3

    .line 684
    goto/16 :goto_10

    .line 685
    .line 686
    :cond_23
    instance-of v6, v3, Lcom/margelo/nitro/camera/Constraint$Third;

    .line 687
    .line 688
    if-eqz v6, :cond_24

    .line 689
    .line 690
    check-cast v3, Lcom/margelo/nitro/camera/Constraint$Third;

    .line 691
    .line 692
    invoke-virtual {v3}, Lcom/margelo/nitro/camera/Constraint$Third;->a()Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;

    .line 693
    .line 694
    .line 695
    move-result-object v3

    .line 696
    invoke-virtual {v3}, Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;->getPreviewStabilizationMode()Lcom/margelo/nitro/camera/TargetStabilizationMode;

    .line 697
    .line 698
    .line 699
    move-result-object v3

    .line 700
    sget-object v6, Lx50;->a:[I

    .line 701
    .line 702
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 703
    .line 704
    .line 705
    move-result v12

    .line 706
    aget v6, v6, v12

    .line 707
    .line 708
    packed-switch v6, :pswitch_data_1

    .line 709
    .line 710
    .line 711
    invoke-static {v3}, Loy3;->c(Ljava/lang/Object;)V

    .line 712
    .line 713
    .line 714
    throw v7

    .line 715
    :pswitch_3
    sget-object v3, Lcom/margelo/nitro/camera/TargetStabilizationMode;->AUTO:Lcom/margelo/nitro/camera/TargetStabilizationMode;

    .line 716
    .line 717
    goto :goto_e

    .line 718
    :pswitch_4
    sget-object v3, Lcom/margelo/nitro/camera/TargetStabilizationMode;->OFF:Lcom/margelo/nitro/camera/TargetStabilizationMode;

    .line 719
    .line 720
    goto :goto_e

    .line 721
    :pswitch_5
    move-object v3, v7

    .line 722
    :goto_e
    if-eqz v3, :cond_28

    .line 723
    .line 724
    new-instance v6, Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;

    .line 725
    .line 726
    invoke-direct {v6, v3}, Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;-><init>(Lcom/margelo/nitro/camera/TargetStabilizationMode;)V

    .line 727
    .line 728
    .line 729
    invoke-virtual {v9, v6}, Lcom/margelo/nitro/camera/b;->create(Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;)Lcom/margelo/nitro/camera/Constraint;

    .line 730
    .line 731
    .line 732
    move-result-object v3

    .line 733
    goto/16 :goto_10

    .line 734
    .line 735
    :cond_24
    instance-of v6, v3, Lcom/margelo/nitro/camera/Constraint$Fourth;

    .line 736
    .line 737
    if-nez v6, :cond_28

    .line 738
    .line 739
    instance-of v6, v3, Lcom/margelo/nitro/camera/Constraint$Fifth;

    .line 740
    .line 741
    if-eqz v6, :cond_27

    .line 742
    .line 743
    check-cast v3, Lcom/margelo/nitro/camera/Constraint$Fifth;

    .line 744
    .line 745
    invoke-virtual {v3}, Lcom/margelo/nitro/camera/Constraint$Fifth;->a()Lcom/margelo/nitro/camera/VideoDynamicRangeConstraint;

    .line 746
    .line 747
    .line 748
    move-result-object v3

    .line 749
    invoke-virtual {v3}, Lcom/margelo/nitro/camera/VideoDynamicRangeConstraint;->getVideoDynamicRange()Lcom/margelo/nitro/camera/TargetDynamicRange;

    .line 750
    .line 751
    .line 752
    move-result-object v3

    .line 753
    invoke-virtual {v3}, Lcom/margelo/nitro/camera/TargetDynamicRange;->getColorSpace()Lcom/margelo/nitro/camera/TargetColorSpace;

    .line 754
    .line 755
    .line 756
    move-result-object v6

    .line 757
    sget-object v12, Lx50;->b:[I

    .line 758
    .line 759
    invoke-virtual {v6}, Ljava/lang/Enum;->ordinal()I

    .line 760
    .line 761
    .line 762
    move-result v14

    .line 763
    aget v12, v12, v14

    .line 764
    .line 765
    packed-switch v12, :pswitch_data_2

    .line 766
    .line 767
    .line 768
    invoke-static {v6}, Loy3;->c(Ljava/lang/Object;)V

    .line 769
    .line 770
    .line 771
    throw v7

    .line 772
    :pswitch_6
    new-instance v6, Lcom/margelo/nitro/camera/TargetDynamicRange;

    .line 773
    .line 774
    invoke-virtual {v3}, Lcom/margelo/nitro/camera/TargetDynamicRange;->getBitDepth()Lcom/margelo/nitro/camera/TargetDynamicRangeBitDepth;

    .line 775
    .line 776
    .line 777
    move-result-object v12

    .line 778
    sget-object v14, Lcom/margelo/nitro/camera/TargetColorSpace;->SRGB:Lcom/margelo/nitro/camera/TargetColorSpace;

    .line 779
    .line 780
    invoke-virtual {v3}, Lcom/margelo/nitro/camera/TargetDynamicRange;->getColorRange()Lcom/margelo/nitro/camera/TargetColorRange;

    .line 781
    .line 782
    .line 783
    move-result-object v3

    .line 784
    invoke-direct {v6, v12, v14, v3}, Lcom/margelo/nitro/camera/TargetDynamicRange;-><init>(Lcom/margelo/nitro/camera/TargetDynamicRangeBitDepth;Lcom/margelo/nitro/camera/TargetColorSpace;Lcom/margelo/nitro/camera/TargetColorRange;)V

    .line 785
    .line 786
    .line 787
    goto :goto_f

    .line 788
    :pswitch_7
    new-instance v6, Lcom/margelo/nitro/camera/TargetDynamicRange;

    .line 789
    .line 790
    invoke-virtual {v3}, Lcom/margelo/nitro/camera/TargetDynamicRange;->getBitDepth()Lcom/margelo/nitro/camera/TargetDynamicRangeBitDepth;

    .line 791
    .line 792
    .line 793
    move-result-object v12

    .line 794
    sget-object v14, Lcom/margelo/nitro/camera/TargetColorSpace;->HLG_BT2020:Lcom/margelo/nitro/camera/TargetColorSpace;

    .line 795
    .line 796
    invoke-virtual {v3}, Lcom/margelo/nitro/camera/TargetDynamicRange;->getColorRange()Lcom/margelo/nitro/camera/TargetColorRange;

    .line 797
    .line 798
    .line 799
    move-result-object v3

    .line 800
    invoke-direct {v6, v12, v14, v3}, Lcom/margelo/nitro/camera/TargetDynamicRange;-><init>(Lcom/margelo/nitro/camera/TargetDynamicRangeBitDepth;Lcom/margelo/nitro/camera/TargetColorSpace;Lcom/margelo/nitro/camera/TargetColorRange;)V

    .line 801
    .line 802
    .line 803
    goto :goto_f

    .line 804
    :pswitch_8
    new-instance v6, Lcom/margelo/nitro/camera/TargetDynamicRange;

    .line 805
    .line 806
    invoke-virtual {v3}, Lcom/margelo/nitro/camera/TargetDynamicRange;->getBitDepth()Lcom/margelo/nitro/camera/TargetDynamicRangeBitDepth;

    .line 807
    .line 808
    .line 809
    move-result-object v12

    .line 810
    sget-object v14, Lcom/margelo/nitro/camera/TargetColorSpace;->SRGB:Lcom/margelo/nitro/camera/TargetColorSpace;

    .line 811
    .line 812
    invoke-virtual {v3}, Lcom/margelo/nitro/camera/TargetDynamicRange;->getColorRange()Lcom/margelo/nitro/camera/TargetColorRange;

    .line 813
    .line 814
    .line 815
    move-result-object v3

    .line 816
    invoke-direct {v6, v12, v14, v3}, Lcom/margelo/nitro/camera/TargetDynamicRange;-><init>(Lcom/margelo/nitro/camera/TargetDynamicRangeBitDepth;Lcom/margelo/nitro/camera/TargetColorSpace;Lcom/margelo/nitro/camera/TargetColorRange;)V

    .line 817
    .line 818
    .line 819
    goto :goto_f

    .line 820
    :pswitch_9
    invoke-virtual {v3}, Lcom/margelo/nitro/camera/TargetDynamicRange;->getBitDepth()Lcom/margelo/nitro/camera/TargetDynamicRangeBitDepth;

    .line 821
    .line 822
    .line 823
    move-result-object v6

    .line 824
    sget-object v12, Lx50;->c:[I

    .line 825
    .line 826
    invoke-virtual {v6}, Ljava/lang/Enum;->ordinal()I

    .line 827
    .line 828
    .line 829
    move-result v14

    .line 830
    aget v12, v12, v14

    .line 831
    .line 832
    if-eq v12, v11, :cond_26

    .line 833
    .line 834
    if-ne v12, v10, :cond_25

    .line 835
    .line 836
    new-instance v6, Lcom/margelo/nitro/camera/TargetDynamicRange;

    .line 837
    .line 838
    sget-object v12, Lcom/margelo/nitro/camera/TargetDynamicRangeBitDepth;->SDR_8_BIT:Lcom/margelo/nitro/camera/TargetDynamicRangeBitDepth;

    .line 839
    .line 840
    sget-object v14, Lcom/margelo/nitro/camera/TargetColorSpace;->SRGB:Lcom/margelo/nitro/camera/TargetColorSpace;

    .line 841
    .line 842
    invoke-virtual {v3}, Lcom/margelo/nitro/camera/TargetDynamicRange;->getColorRange()Lcom/margelo/nitro/camera/TargetColorRange;

    .line 843
    .line 844
    .line 845
    move-result-object v3

    .line 846
    invoke-direct {v6, v12, v14, v3}, Lcom/margelo/nitro/camera/TargetDynamicRange;-><init>(Lcom/margelo/nitro/camera/TargetDynamicRangeBitDepth;Lcom/margelo/nitro/camera/TargetColorSpace;Lcom/margelo/nitro/camera/TargetColorRange;)V

    .line 847
    .line 848
    .line 849
    goto :goto_f

    .line 850
    :cond_25
    invoke-static {v6}, Loy3;->c(Ljava/lang/Object;)V

    .line 851
    .line 852
    .line 853
    throw v7

    .line 854
    :cond_26
    move-object v6, v7

    .line 855
    :goto_f
    if-eqz v6, :cond_28

    .line 856
    .line 857
    new-instance v3, Lcom/margelo/nitro/camera/VideoDynamicRangeConstraint;

    .line 858
    .line 859
    invoke-direct {v3, v6}, Lcom/margelo/nitro/camera/VideoDynamicRangeConstraint;-><init>(Lcom/margelo/nitro/camera/TargetDynamicRange;)V

    .line 860
    .line 861
    .line 862
    invoke-virtual {v9, v3}, Lcom/margelo/nitro/camera/b;->create(Lcom/margelo/nitro/camera/VideoDynamicRangeConstraint;)Lcom/margelo/nitro/camera/Constraint;

    .line 863
    .line 864
    .line 865
    move-result-object v3

    .line 866
    goto :goto_10

    .line 867
    :cond_27
    instance-of v6, v3, Lcom/margelo/nitro/camera/Constraint$Sixth;

    .line 868
    .line 869
    if-nez v6, :cond_28

    .line 870
    .line 871
    instance-of v6, v3, Lcom/margelo/nitro/camera/Constraint$Seventh;

    .line 872
    .line 873
    if-nez v6, :cond_28

    .line 874
    .line 875
    instance-of v6, v3, Lcom/margelo/nitro/camera/Constraint$Eigth;

    .line 876
    .line 877
    if-eqz v6, :cond_2a

    .line 878
    .line 879
    :cond_28
    move-object v3, v7

    .line 880
    :goto_10
    if-eqz v3, :cond_29

    .line 881
    .line 882
    invoke-virtual {v5, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 883
    .line 884
    .line 885
    move-result-object v6

    .line 886
    new-instance v9, Ljava/lang/StringBuilder;

    .line 887
    .line 888
    const-string v12, "Downgrading "

    .line 889
    .line 890
    invoke-direct {v9, v12}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 891
    .line 892
    .line 893
    invoke-virtual {v9, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 894
    .line 895
    .line 896
    const-string v6, " to "

    .line 897
    .line 898
    invoke-virtual {v9, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 899
    .line 900
    .line 901
    invoke-virtual {v9, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 902
    .line 903
    .line 904
    invoke-virtual {v9}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 905
    .line 906
    .line 907
    move-result-object v6

    .line 908
    invoke-static {v13, v6}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 909
    .line 910
    .line 911
    invoke-virtual {v5, v2, v3}, Ljava/util/ArrayList;->set(ILjava/lang/Object;)Ljava/lang/Object;

    .line 912
    .line 913
    .line 914
    :goto_11
    const/4 v3, 0x0

    .line 915
    goto/16 :goto_8

    .line 916
    .line 917
    :cond_29
    invoke-virtual {v5, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 918
    .line 919
    .line 920
    move-result-object v3

    .line 921
    new-instance v6, Ljava/lang/StringBuilder;

    .line 922
    .line 923
    const-string v9, "Dropping "

    .line 924
    .line 925
    invoke-direct {v6, v9}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 926
    .line 927
    .line 928
    invoke-virtual {v6, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 929
    .line 930
    .line 931
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 932
    .line 933
    .line 934
    move-result-object v3

    .line 935
    invoke-static {v13, v3}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 936
    .line 937
    .line 938
    invoke-virtual {v5, v2}, Ljava/util/ArrayList;->remove(I)Ljava/lang/Object;

    .line 939
    .line 940
    .line 941
    goto :goto_11

    .line 942
    :cond_2a
    invoke-static {v3}, Loy3;->c(Ljava/lang/Object;)V

    .line 943
    .line 944
    .line 945
    throw v7

    .line 946
    :cond_2b
    if-eqz v8, :cond_30

    .line 947
    .line 948
    invoke-virtual {v8}, Lcom/margelo/nitro/camera/FPSConstraint;->getFps()D

    .line 949
    .line 950
    .line 951
    move-result-wide v10

    .line 952
    double-to-int v1, v10

    .line 953
    invoke-interface {v0, v12}, Lzs;->e(Lmk2;)Ljava/util/Set;

    .line 954
    .line 955
    .line 956
    move-result-object v0

    .line 957
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 958
    .line 959
    .line 960
    invoke-interface {v0}, Ljava/util/Set;->isEmpty()Z

    .line 961
    .line 962
    .line 963
    move-result v3

    .line 964
    if-nez v3, :cond_30

    .line 965
    .line 966
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 967
    .line 968
    .line 969
    move-result-object v0

    .line 970
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 971
    .line 972
    .line 973
    move-result v3

    .line 974
    if-eqz v3, :cond_2f

    .line 975
    .line 976
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 977
    .line 978
    .line 979
    move-result-object v3

    .line 980
    :cond_2c
    :goto_12
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 981
    .line 982
    .line 983
    move-result v5

    .line 984
    if-eqz v5, :cond_2e

    .line 985
    .line 986
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 987
    .line 988
    .line 989
    move-result-object v5

    .line 990
    move-object v7, v3

    .line 991
    check-cast v7, Landroid/util/Range;

    .line 992
    .line 993
    invoke-virtual {v7}, Landroid/util/Range;->getUpper()Ljava/lang/Comparable;

    .line 994
    .line 995
    .line 996
    move-result-object v8

    .line 997
    check-cast v8, Ljava/lang/Number;

    .line 998
    .line 999
    invoke-virtual {v8}, Ljava/lang/Number;->intValue()I

    .line 1000
    .line 1001
    .line 1002
    move-result v8

    .line 1003
    sub-int/2addr v8, v1

    .line 1004
    invoke-static {v8}, Ljava/lang/Math;->abs(I)I

    .line 1005
    .line 1006
    .line 1007
    move-result v8

    .line 1008
    invoke-static {v8}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 1009
    .line 1010
    .line 1011
    move-result-object v8

    .line 1012
    move-object v10, v5

    .line 1013
    check-cast v10, Landroid/util/Range;

    .line 1014
    .line 1015
    invoke-virtual {v10}, Landroid/util/Range;->getUpper()Ljava/lang/Comparable;

    .line 1016
    .line 1017
    .line 1018
    move-result-object v11

    .line 1019
    check-cast v11, Ljava/lang/Number;

    .line 1020
    .line 1021
    invoke-virtual {v11}, Ljava/lang/Number;->intValue()I

    .line 1022
    .line 1023
    .line 1024
    move-result v11

    .line 1025
    sub-int/2addr v11, v1

    .line 1026
    invoke-static {v11}, Ljava/lang/Math;->abs(I)I

    .line 1027
    .line 1028
    .line 1029
    move-result v11

    .line 1030
    invoke-static {v11}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 1031
    .line 1032
    .line 1033
    move-result-object v11

    .line 1034
    invoke-virtual {v8, v11}, Ljava/lang/Integer;->compareTo(Ljava/lang/Object;)I

    .line 1035
    .line 1036
    .line 1037
    move-result v8

    .line 1038
    if-nez v8, :cond_2d

    .line 1039
    .line 1040
    invoke-virtual {v10}, Landroid/util/Range;->getLower()Ljava/lang/Comparable;

    .line 1041
    .line 1042
    .line 1043
    move-result-object v8

    .line 1044
    invoke-virtual {v7}, Landroid/util/Range;->getLower()Ljava/lang/Comparable;

    .line 1045
    .line 1046
    .line 1047
    move-result-object v7

    .line 1048
    invoke-static {v8, v7}, Lgy3;->a(Ljava/lang/Comparable;Ljava/lang/Comparable;)I

    .line 1049
    .line 1050
    .line 1051
    move-result v8

    .line 1052
    :cond_2d
    if-lez v8, :cond_2c

    .line 1053
    .line 1054
    move-object v3, v5

    .line 1055
    goto :goto_12

    .line 1056
    :cond_2e
    move-object v7, v3

    .line 1057
    check-cast v7, Landroid/util/Range;

    .line 1058
    .line 1059
    goto :goto_13

    .line 1060
    :cond_2f
    invoke-static {}, Lw41;->i()V

    .line 1061
    .line 1062
    .line 1063
    return-object v7

    .line 1064
    :cond_30
    :goto_13
    move-object v15, v7

    .line 1065
    iget-object v0, v2, Ltu1;->b:Lcom/margelo/nitro/camera/TargetStabilizationMode;

    .line 1066
    .line 1067
    iget-object v1, v2, Ltu1;->c:Lcom/margelo/nitro/camera/TargetStabilizationMode;

    .line 1068
    .line 1069
    iget-object v3, v2, Ltu1;->d:Lcom/margelo/nitro/camera/TargetDynamicRange;

    .line 1070
    .line 1071
    iget-object v2, v2, Ltu1;->e:Ljava/lang/Boolean;

    .line 1072
    .line 1073
    new-instance v14, Ltu1;

    .line 1074
    .line 1075
    move-object/from16 v16, v0

    .line 1076
    .line 1077
    move-object/from16 v17, v1

    .line 1078
    .line 1079
    move-object/from16 v19, v2

    .line 1080
    .line 1081
    move-object/from16 v18, v3

    .line 1082
    .line 1083
    invoke-direct/range {v14 .. v19}, Ltu1;-><init>(Landroid/util/Range;Lcom/margelo/nitro/camera/TargetStabilizationMode;Lcom/margelo/nitro/camera/TargetStabilizationMode;Lcom/margelo/nitro/camera/TargetDynamicRange;Ljava/lang/Boolean;)V

    .line 1084
    .line 1085
    .line 1086
    if-eqz v15, :cond_33

    .line 1087
    .line 1088
    new-instance v0, Ljava/util/ArrayList;

    .line 1089
    .line 1090
    invoke-static {v6, v9}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 1091
    .line 1092
    .line 1093
    move-result v1

    .line 1094
    invoke-direct {v0, v1}, Ljava/util/ArrayList;-><init>(I)V

    .line 1095
    .line 1096
    .line 1097
    invoke-virtual {v6}, Ljava/util/ArrayList;->size()I

    .line 1098
    .line 1099
    .line 1100
    move-result v1

    .line 1101
    const/4 v2, 0x0

    .line 1102
    :goto_14
    if-ge v2, v1, :cond_31

    .line 1103
    .line 1104
    invoke-virtual {v6, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 1105
    .line 1106
    .line 1107
    move-result-object v3

    .line 1108
    add-int/lit8 v2, v2, 0x1

    .line 1109
    .line 1110
    check-cast v3, Luu1;

    .line 1111
    .line 1112
    iget-object v3, v3, Luu1;->a:Lk23;

    .line 1113
    .line 1114
    invoke-virtual {v0, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1115
    .line 1116
    .line 1117
    goto :goto_14

    .line 1118
    :cond_31
    invoke-static {}, Lcu1;->j()Lcu1;

    .line 1119
    .line 1120
    .line 1121
    move-result-object v1

    .line 1122
    new-instance v2, Ljava/util/ArrayList;

    .line 1123
    .line 1124
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 1125
    .line 1126
    .line 1127
    sget-object v3, Lqf;->h:Landroid/util/Range;

    .line 1128
    .line 1129
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1130
    .line 1131
    .line 1132
    new-instance v3, Ljava/util/ArrayList;

    .line 1133
    .line 1134
    invoke-direct {v3}, Ljava/util/ArrayList;-><init>()V

    .line 1135
    .line 1136
    .line 1137
    new-instance v5, Ljava/util/ArrayList;

    .line 1138
    .line 1139
    invoke-direct {v5}, Ljava/util/ArrayList;-><init>()V

    .line 1140
    .line 1141
    .line 1142
    invoke-static {v2}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 1143
    .line 1144
    .line 1145
    move-result-object v24

    .line 1146
    invoke-static {v3}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 1147
    .line 1148
    .line 1149
    move-result-object v26

    .line 1150
    invoke-static {v5}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 1151
    .line 1152
    .line 1153
    move-result-object v27

    .line 1154
    sget-object v2, Lm33;->J:Lce;

    .line 1155
    .line 1156
    invoke-virtual {v1, v2, v4}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 1157
    .line 1158
    .line 1159
    move-result-object v2

    .line 1160
    check-cast v2, Ljava/lang/Integer;

    .line 1161
    .line 1162
    if-eqz v2, :cond_32

    .line 1163
    .line 1164
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 1165
    .line 1166
    .line 1167
    move-result v3

    .line 1168
    move/from16 v28, v3

    .line 1169
    .line 1170
    goto :goto_15

    .line 1171
    :cond_32
    const/16 v28, 0x0

    .line 1172
    .line 1173
    :goto_15
    invoke-static {v1}, Li02;->d(Lb50;)Li02;

    .line 1174
    .line 1175
    .line 1176
    move-result-object v30

    .line 1177
    new-instance v22, Lmk2;

    .line 1178
    .line 1179
    const/16 v31, 0x80

    .line 1180
    .line 1181
    const/16 v29, 0x1

    .line 1182
    .line 1183
    move-object/from16 v23, v0

    .line 1184
    .line 1185
    move-object/from16 v25, v15

    .line 1186
    .line 1187
    invoke-direct/range {v22 .. v31}, Lmk2;-><init>(Ljava/util/ArrayList;Ljava/util/List;Landroid/util/Range;Ljava/util/Set;Ljava/util/List;IZLi02;I)V

    .line 1188
    .line 1189
    .line 1190
    move-object/from16 v12, v22

    .line 1191
    .line 1192
    :cond_33
    new-instance v0, Ljava/lang/StringBuilder;

    .line 1193
    .line 1194
    const-string v1, "Resolved constraints to: "

    .line 1195
    .line 1196
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 1197
    .line 1198
    .line 1199
    invoke-virtual {v0, v14}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 1200
    .line 1201
    .line 1202
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 1203
    .line 1204
    .line 1205
    move-result-object v0

    .line 1206
    invoke-static {v13, v0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 1207
    .line 1208
    .line 1209
    new-instance v0, Lzu;

    .line 1210
    .line 1211
    invoke-direct {v0, v12, v6, v14}, Lzu;-><init>(Lmk2;Ljava/util/ArrayList;Ltu1;)V

    .line 1212
    .line 1213
    .line 1214
    return-object v0

    .line 1215
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_2
        :pswitch_1
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
    .end packed-switch

    .line 1216
    .line 1217
    .line 1218
    .line 1219
    .line 1220
    .line 1221
    .line 1222
    .line 1223
    .line 1224
    .line 1225
    .line 1226
    .line 1227
    .line 1228
    .line 1229
    .line 1230
    .line 1231
    .line 1232
    .line 1233
    .line 1234
    .line 1235
    :pswitch_data_1
    .packed-switch 0x1
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_3
        :pswitch_3
        :pswitch_3
        :pswitch_3
        :pswitch_3
    .end packed-switch

    .line 1236
    .line 1237
    .line 1238
    .line 1239
    .line 1240
    .line 1241
    .line 1242
    .line 1243
    .line 1244
    .line 1245
    .line 1246
    .line 1247
    .line 1248
    .line 1249
    .line 1250
    .line 1251
    .line 1252
    .line 1253
    .line 1254
    .line 1255
    :pswitch_data_2
    .packed-switch 0x1
        :pswitch_9
        :pswitch_9
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_6
    .end packed-switch
.end method
