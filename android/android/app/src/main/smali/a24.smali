.class public La24;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkd;
.implements Lf70;
.implements Lps1;
.implements Lr62;
.implements Lke2;
.implements Lp10;
.implements Ly12;


# static fields
.field public static W:La24;

.field public static final X:La24;

.field public static final Y:La24;

.field public static final synthetic Z:La24;

.field public static final a0:La24;

.field public static final b0:La24;

.field public static final c0:La24;

.field public static d0:La24;


# direct methods
.method static synthetic constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, La24;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, La24;->X:La24;

    .line 7
    .line 8
    new-instance v0, La24;

    .line 9
    .line 10
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    sput-object v0, La24;->Y:La24;

    .line 14
    .line 15
    new-instance v0, La24;

    .line 16
    .line 17
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 18
    .line 19
    .line 20
    sput-object v0, La24;->Z:La24;

    .line 21
    .line 22
    new-instance v0, La24;

    .line 23
    .line 24
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 25
    .line 26
    .line 27
    sput-object v0, La24;->a0:La24;

    .line 28
    .line 29
    new-instance v0, La24;

    .line 30
    .line 31
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 32
    .line 33
    .line 34
    sput-object v0, La24;->b0:La24;

    .line 35
    .line 36
    new-instance v0, La24;

    .line 37
    .line 38
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 39
    .line 40
    .line 41
    sput-object v0, La24;->c0:La24;

    .line 42
    .line 43
    return-void
.end method

.method public static b(Lms2;Lks2;Ljq2;)Lns2;
    .locals 1

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    new-instance v0, Lns2;

    .line 11
    .line 12
    invoke-direct {v0, p0, p1, p2}, Lns2;-><init>(Lms2;Lks2;Ljq2;)V

    .line 13
    .line 14
    .line 15
    return-object v0
.end method

.method public static synthetic g(Lms2;Lks2;)Lns2;
    .locals 1

    .line 1
    sget-object v0, Lns2;->e:Ljq2;

    .line 2
    .line 3
    invoke-static {p0, p1, v0}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public static h(Landroid/view/Surface;Ljava/lang/Integer;Lhw1;Ly02;Lc12;Lx02;La12;Ljava/util/List;Landroid/util/Size;ZILjava/lang/String;I)Lc6;
    .locals 17

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-object/from16 v0, p3

    .line 4
    .line 5
    move-object/from16 v2, p4

    .line 6
    .line 7
    move-object/from16 v3, p5

    .line 8
    .line 9
    move-object/from16 v4, p6

    .line 10
    .line 11
    move-object/from16 v5, p8

    .line 12
    .line 13
    move-object/from16 v6, p11

    .line 14
    .line 15
    move/from16 v7, p12

    .line 16
    .line 17
    sget-object v8, Lhw1;->c0:Lhw1;

    .line 18
    .line 19
    and-int/lit8 v9, v7, 0x2

    .line 20
    .line 21
    if-eqz v9, :cond_0

    .line 22
    .line 23
    const/4 v9, 0x0

    .line 24
    goto :goto_0

    .line 25
    :cond_0
    move-object/from16 v9, p1

    .line 26
    .line 27
    :goto_0
    and-int/lit8 v11, v7, 0x4

    .line 28
    .line 29
    if-eqz v11, :cond_1

    .line 30
    .line 31
    move-object v11, v8

    .line 32
    goto :goto_1

    .line 33
    :cond_1
    move-object/from16 v11, p2

    .line 34
    .line 35
    :goto_1
    and-int/lit16 v12, v7, 0x200

    .line 36
    .line 37
    if-eqz v12, :cond_2

    .line 38
    .line 39
    const/4 v12, 0x0

    .line 40
    goto :goto_2

    .line 41
    :cond_2
    move/from16 v12, p9

    .line 42
    .line 43
    :goto_2
    and-int/lit16 v7, v7, 0x400

    .line 44
    .line 45
    if-eqz v7, :cond_3

    .line 46
    .line 47
    const/4 v7, -0x1

    .line 48
    goto :goto_3

    .line 49
    :cond_3
    move/from16 v7, p10

    .line 50
    .line 51
    :goto_3
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 52
    .line 53
    .line 54
    sget-object v14, Lhw1;->f0:Lhw1;

    .line 55
    .line 56
    const/16 v15, 0x1a

    .line 57
    .line 58
    const/16 v16, 0x0

    .line 59
    .line 60
    const/16 v10, 0x23

    .line 61
    .line 62
    const-string v13, "CXCP"

    .line 63
    .line 64
    if-ne v11, v14, :cond_6

    .line 65
    .line 66
    sget v14, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 67
    .line 68
    if-lt v14, v10, :cond_6

    .line 69
    .line 70
    const-string v1, "Required value was null."

    .line 71
    .line 72
    if-eqz v9, :cond_5

    .line 73
    .line 74
    if-eqz v5, :cond_4

    .line 75
    .line 76
    invoke-virtual {v9}, Ljava/lang/Integer;->intValue()I

    .line 77
    .line 78
    .line 79
    move-result v1

    .line 80
    invoke-static {v1, v5}, Lb7;->g(ILandroid/util/Size;)Landroid/hardware/camera2/params/OutputConfiguration;

    .line 81
    .line 82
    .line 83
    move-result-object v1

    .line 84
    goto/16 :goto_6

    .line 85
    .line 86
    :cond_4
    invoke-static {v1}, Lyt2;->d(Ljava/lang/String;)V

    .line 87
    .line 88
    .line 89
    return-object v16

    .line 90
    :cond_5
    invoke-static {v1}, Lyt2;->d(Ljava/lang/String;)V

    .line 91
    .line 92
    .line 93
    return-object v16

    .line 94
    :cond_6
    if-eq v11, v8, :cond_f

    .line 95
    .line 96
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 97
    .line 98
    if-lt v1, v15, :cond_e

    .line 99
    .line 100
    if-eqz v5, :cond_d

    .line 101
    .line 102
    sget-object v7, Lhw1;->e0:Lhw1;

    .line 103
    .line 104
    if-eq v11, v7, :cond_c

    .line 105
    .line 106
    sget-object v7, Lhw1;->d0:Lhw1;

    .line 107
    .line 108
    if-eq v11, v7, :cond_b

    .line 109
    .line 110
    sget-object v7, Lhw1;->g0:Lhw1;

    .line 111
    .line 112
    if-eq v11, v7, :cond_9

    .line 113
    .line 114
    sget-object v7, Lhw1;->h0:Lhw1;

    .line 115
    .line 116
    if-ne v11, v7, :cond_8

    .line 117
    .line 118
    if-lt v1, v10, :cond_7

    .line 119
    .line 120
    const-class v1, Landroid/media/MediaRecorder;

    .line 121
    .line 122
    goto :goto_4

    .line 123
    :cond_7
    const-string v0, "OutputType.MEDIA_RECORDER requires API 35 or higher."

    .line 124
    .line 125
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 126
    .line 127
    .line 128
    return-object v16

    .line 129
    :cond_8
    const-string v0, "Unsupported OutputType: "

    .line 130
    .line 131
    invoke-static {v11, v0}, Lkk;->s(Ljava/lang/Object;Ljava/lang/String;)V

    .line 132
    .line 133
    .line 134
    return-object v16

    .line 135
    :cond_9
    if-lt v1, v10, :cond_a

    .line 136
    .line 137
    const-class v1, Landroid/media/MediaCodec;

    .line 138
    .line 139
    goto :goto_4

    .line 140
    :cond_a
    const-string v0, "OutputType.MEDIA_CODEC requires API 35 or higher."

    .line 141
    .line 142
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 143
    .line 144
    .line 145
    return-object v16

    .line 146
    :cond_b
    const-class v1, Landroid/view/SurfaceHolder;

    .line 147
    .line 148
    goto :goto_4

    .line 149
    :cond_c
    const-class v1, Landroid/graphics/SurfaceTexture;

    .line 150
    .line 151
    :goto_4
    invoke-static {v5, v1}, Lw0;->g(Landroid/util/Size;Ljava/lang/Class;)Landroid/hardware/camera2/params/OutputConfiguration;

    .line 152
    .line 153
    .line 154
    move-result-object v1

    .line 155
    goto :goto_6

    .line 156
    :cond_d
    const-string v0, "Size must defined when creating a deferred OutputConfiguration."

    .line 157
    .line 158
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 159
    .line 160
    .line 161
    return-object v16

    .line 162
    :cond_e
    const-string v0, "Deferred OutputConfigurations are not supported on API "

    .line 163
    .line 164
    const-string v2, " (requires API 26)"

    .line 165
    .line 166
    invoke-static {v0, v1, v2}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 167
    .line 168
    .line 169
    move-result-object v0

    .line 170
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 171
    .line 172
    .line 173
    return-object v16

    .line 174
    :cond_f
    if-eqz v1, :cond_1e

    .line 175
    .line 176
    const/4 v5, -0x1

    .line 177
    if-eq v7, v5, :cond_10

    .line 178
    .line 179
    :try_start_0
    new-instance v5, Landroid/hardware/camera2/params/OutputConfiguration;

    .line 180
    .line 181
    invoke-direct {v5, v7, v1}, Landroid/hardware/camera2/params/OutputConfiguration;-><init>(ILandroid/view/Surface;)V

    .line 182
    .line 183
    .line 184
    goto :goto_5

    .line 185
    :cond_10
    new-instance v5, Landroid/hardware/camera2/params/OutputConfiguration;

    .line 186
    .line 187
    invoke-direct {v5, v1}, Landroid/hardware/camera2/params/OutputConfiguration;-><init>(Landroid/view/Surface;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 188
    .line 189
    .line 190
    :goto_5
    move-object v1, v5

    .line 191
    :goto_6
    if-eqz v12, :cond_11

    .line 192
    .line 193
    sget v5, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 194
    .line 195
    if-lt v5, v15, :cond_11

    .line 196
    .line 197
    invoke-static {v1}, Lw0;->m(Landroid/hardware/camera2/params/OutputConfiguration;)V

    .line 198
    .line 199
    .line 200
    :cond_11
    const/16 v5, 0x1c

    .line 201
    .line 202
    if-eqz v6, :cond_13

    .line 203
    .line 204
    sget v7, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 205
    .line 206
    if-lt v7, v5, :cond_12

    .line 207
    .line 208
    if-lt v7, v5, :cond_13

    .line 209
    .line 210
    invoke-static {v1, v6}, Lv0;->m(Landroid/hardware/camera2/params/OutputConfiguration;Ljava/lang/String;)V

    .line 211
    .line 212
    .line 213
    goto :goto_7

    .line 214
    :cond_12
    const-string v0, "physicalCameraId is not supported on API "

    .line 215
    .line 216
    const-string v1, " (requires API 28)"

    .line 217
    .line 218
    invoke-static {v0, v7, v1}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 219
    .line 220
    .line 221
    move-result-object v0

    .line 222
    invoke-static {v0}, Lyt2;->b(Ljava/lang/Object;)V

    .line 223
    .line 224
    .line 225
    return-object v16

    .line 226
    :cond_13
    :goto_7
    const-string v6, ". This may result in unexpected behavior. Requested "

    .line 227
    .line 228
    const/16 v7, 0x21

    .line 229
    .line 230
    if-eqz v0, :cond_15

    .line 231
    .line 232
    iget v0, v0, Ly02;->a:I

    .line 233
    .line 234
    sget v8, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 235
    .line 236
    if-lt v8, v7, :cond_14

    .line 237
    .line 238
    invoke-static {v1, v0}, Lz0;->r(Landroid/hardware/camera2/params/OutputConfiguration;I)V

    .line 239
    .line 240
    .line 241
    goto :goto_8

    .line 242
    :cond_14
    if-eqz v0, :cond_15

    .line 243
    .line 244
    invoke-static {v0}, Ly02;->a(I)Ljava/lang/String;

    .line 245
    .line 246
    .line 247
    move-result-object v0

    .line 248
    new-instance v9, Ljava/lang/StringBuilder;

    .line 249
    .line 250
    const-string v10, "Cannot set mirrorMode to a non-default value on API "

    .line 251
    .line 252
    invoke-direct {v9, v10}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 253
    .line 254
    .line 255
    invoke-virtual {v9, v8}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 256
    .line 257
    .line 258
    invoke-virtual {v9, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 259
    .line 260
    .line 261
    invoke-virtual {v9, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 262
    .line 263
    .line 264
    invoke-virtual {v9}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 265
    .line 266
    .line 267
    move-result-object v0

    .line 268
    invoke-static {v13, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 269
    .line 270
    .line 271
    :cond_15
    :goto_8
    if-eqz v2, :cond_17

    .line 272
    .line 273
    iget v0, v2, Lc12;->a:I

    .line 274
    .line 275
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 276
    .line 277
    if-lt v2, v7, :cond_16

    .line 278
    .line 279
    invoke-static {v1, v0}, Lz0;->B(Landroid/hardware/camera2/params/OutputConfiguration;I)V

    .line 280
    .line 281
    .line 282
    goto :goto_9

    .line 283
    :cond_16
    if-eqz v0, :cond_17

    .line 284
    .line 285
    invoke-static {v0}, Lc12;->a(I)Ljava/lang/String;

    .line 286
    .line 287
    .line 288
    move-result-object v0

    .line 289
    new-instance v8, Ljava/lang/StringBuilder;

    .line 290
    .line 291
    const-string v9, "The timestamp base on API "

    .line 292
    .line 293
    invoke-direct {v8, v9}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 294
    .line 295
    .line 296
    invoke-virtual {v8, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 297
    .line 298
    .line 299
    const-string v2, " will default to TIMESTAMP_BASE_DEFAULT, with which the camera device adjusts timestamps based on the output target. Requested "

    .line 300
    .line 301
    invoke-virtual {v8, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 302
    .line 303
    .line 304
    invoke-virtual {v8, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 305
    .line 306
    .line 307
    invoke-virtual {v8}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 308
    .line 309
    .line 310
    move-result-object v0

    .line 311
    invoke-static {v13, v0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 312
    .line 313
    .line 314
    :cond_17
    :goto_9
    if-eqz v3, :cond_19

    .line 315
    .line 316
    iget-wide v2, v3, Lx02;->a:J

    .line 317
    .line 318
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 319
    .line 320
    if-lt v0, v7, :cond_18

    .line 321
    .line 322
    invoke-static {v1, v2, v3}, Lz0;->s(Landroid/hardware/camera2/params/OutputConfiguration;J)V

    .line 323
    .line 324
    .line 325
    goto :goto_a

    .line 326
    :cond_18
    const-wide/16 v8, 0x1

    .line 327
    .line 328
    cmp-long v8, v2, v8

    .line 329
    .line 330
    if-eqz v8, :cond_19

    .line 331
    .line 332
    invoke-static {v2, v3}, Lx02;->a(J)Ljava/lang/String;

    .line 333
    .line 334
    .line 335
    move-result-object v2

    .line 336
    new-instance v3, Ljava/lang/StringBuilder;

    .line 337
    .line 338
    const-string v8, "Cannot set dynamicRangeProfile to a non-default value on API "

    .line 339
    .line 340
    invoke-direct {v3, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 341
    .line 342
    .line 343
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 344
    .line 345
    .line 346
    invoke-virtual {v3, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 347
    .line 348
    .line 349
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 350
    .line 351
    .line 352
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 353
    .line 354
    .line 355
    move-result-object v0

    .line 356
    invoke-static {v13, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 357
    .line 358
    .line 359
    :cond_19
    :goto_a
    if-eqz v4, :cond_1a

    .line 360
    .line 361
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 362
    .line 363
    if-lt v0, v7, :cond_1a

    .line 364
    .line 365
    iget-wide v2, v4, La12;->a:J

    .line 366
    .line 367
    invoke-static {v1, v2, v3}, Lz0;->C(Landroid/hardware/camera2/params/OutputConfiguration;J)V

    .line 368
    .line 369
    .line 370
    :cond_1a
    invoke-interface/range {p7 .. p7}, Ljava/util/Collection;->isEmpty()Z

    .line 371
    .line 372
    .line 373
    move-result v0

    .line 374
    if-nez v0, :cond_1c

    .line 375
    .line 376
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 377
    .line 378
    const/16 v2, 0x1f

    .line 379
    .line 380
    if-lt v0, v2, :cond_1b

    .line 381
    .line 382
    invoke-interface/range {p7 .. p7}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 383
    .line 384
    .line 385
    move-result-object v0

    .line 386
    :goto_b
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 387
    .line 388
    .line 389
    move-result v2

    .line 390
    if-eqz v2, :cond_1c

    .line 391
    .line 392
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 393
    .line 394
    .line 395
    move-result-object v2

    .line 396
    check-cast v2, Lz02;

    .line 397
    .line 398
    iget v2, v2, Lz02;->a:I

    .line 399
    .line 400
    invoke-static {v1, v2}, Lw4;->u(Landroid/hardware/camera2/params/OutputConfiguration;I)V

    .line 401
    .line 402
    .line 403
    goto :goto_b

    .line 404
    :cond_1b
    new-instance v2, Ljava/lang/StringBuilder;

    .line 405
    .line 406
    const-string v3, "Cannot add sensorPixelModeUsed value on API "

    .line 407
    .line 408
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 409
    .line 410
    .line 411
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 412
    .line 413
    .line 414
    invoke-virtual {v2, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 415
    .line 416
    .line 417
    move-object/from16 v0, p7

    .line 418
    .line 419
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 420
    .line 421
    .line 422
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 423
    .line 424
    .line 425
    move-result-object v0

    .line 426
    invoke-static {v13, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 427
    .line 428
    .line 429
    :cond_1c
    new-instance v0, Lc6;

    .line 430
    .line 431
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 432
    .line 433
    if-lt v2, v5, :cond_1d

    .line 434
    .line 435
    invoke-static {v1}, Lv0;->a(Landroid/hardware/camera2/params/OutputConfiguration;)I

    .line 436
    .line 437
    .line 438
    :cond_1d
    invoke-direct {v0, v1}, Lc6;-><init>(Landroid/hardware/camera2/params/OutputConfiguration;)V

    .line 439
    .line 440
    .line 441
    return-object v0

    .line 442
    :catchall_0
    move-exception v0

    .line 443
    new-instance v2, Ljava/lang/StringBuilder;

    .line 444
    .line 445
    const-string v3, "Failed to create an OutputConfiguration for "

    .line 446
    .line 447
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 448
    .line 449
    .line 450
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 451
    .line 452
    .line 453
    const-string v1, "!"

    .line 454
    .line 455
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 456
    .line 457
    .line 458
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 459
    .line 460
    .line 461
    move-result-object v1

    .line 462
    invoke-static {v13, v1, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 463
    .line 464
    .line 465
    return-object v16

    .line 466
    :cond_1e
    const-string v0, "non-null surface!"

    .line 467
    .line 468
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 469
    .line 470
    .line 471
    return-object v16
.end method

.method public static j(ILandroid/util/Size;Lwf;ILls2;Ljq2;)Lns2;
    .locals 5

    .line 1
    iget-object v0, p2, Lwf;->f:Ljava/util/LinkedHashMap;

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    sget-object v1, Lns2;->h:Ljava/util/LinkedHashMap;

    .line 10
    .line 11
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 12
    .line 13
    .line 14
    move-result-object v2

    .line 15
    invoke-virtual {v1, v2}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    check-cast v1, Lms2;

    .line 20
    .line 21
    if-nez v1, :cond_0

    .line 22
    .line 23
    sget-object v1, Lms2;->W:Lms2;

    .line 24
    .line 25
    :cond_0
    sget-object v2, Lks2;->m0:Lks2;

    .line 26
    .line 27
    sget-object v3, Ldn2;->a:Landroid/util/Size;

    .line 28
    .line 29
    invoke-virtual {p1}, Landroid/util/Size;->getWidth()I

    .line 30
    .line 31
    .line 32
    move-result v3

    .line 33
    invoke-virtual {p1}, Landroid/util/Size;->getHeight()I

    .line 34
    .line 35
    .line 36
    move-result v4

    .line 37
    mul-int/2addr v4, v3

    .line 38
    const/4 v3, 0x1

    .line 39
    if-ne p3, v3, :cond_2

    .line 40
    .line 41
    iget-object p1, p2, Lwf;->b:Ljava/util/LinkedHashMap;

    .line 42
    .line 43
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 44
    .line 45
    .line 46
    move-result-object p3

    .line 47
    invoke-virtual {p1, p3}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 48
    .line 49
    .line 50
    move-result-object p1

    .line 51
    check-cast p1, Landroid/util/Size;

    .line 52
    .line 53
    invoke-static {p1}, Ldn2;->a(Landroid/util/Size;)I

    .line 54
    .line 55
    .line 56
    move-result p1

    .line 57
    if-gt v4, p1, :cond_1

    .line 58
    .line 59
    sget-object v2, Lks2;->a0:Lks2;

    .line 60
    .line 61
    goto/16 :goto_2

    .line 62
    .line 63
    :cond_1
    iget-object p1, p2, Lwf;->d:Ljava/util/LinkedHashMap;

    .line 64
    .line 65
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 66
    .line 67
    .line 68
    move-result-object p0

    .line 69
    invoke-virtual {p1, p0}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 70
    .line 71
    .line 72
    move-result-object p0

    .line 73
    check-cast p0, Landroid/util/Size;

    .line 74
    .line 75
    invoke-static {p0}, Ldn2;->a(Landroid/util/Size;)I

    .line 76
    .line 77
    .line 78
    move-result p0

    .line 79
    if-gt v4, p0, :cond_b

    .line 80
    .line 81
    sget-object v2, Lks2;->e0:Lks2;

    .line 82
    .line 83
    goto/16 :goto_2

    .line 84
    .line 85
    :cond_2
    sget-object v3, Lls2;->W:Lls2;

    .line 86
    .line 87
    if-ne p4, v3, :cond_5

    .line 88
    .line 89
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 90
    .line 91
    .line 92
    move-result-object p0

    .line 93
    invoke-virtual {v0, p0}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 94
    .line 95
    .line 96
    move-result-object p0

    .line 97
    check-cast p0, Landroid/util/Size;

    .line 98
    .line 99
    sget-object p2, Lns2;->f:[Lks2;

    .line 100
    .line 101
    array-length p3, p2

    .line 102
    const/4 p4, 0x0

    .line 103
    :goto_0
    if-ge p4, p3, :cond_4

    .line 104
    .line 105
    aget-object v0, p2, p4

    .line 106
    .line 107
    iget-object v3, v0, Lks2;->X:Landroid/util/Size;

    .line 108
    .line 109
    invoke-virtual {p1, v3}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 110
    .line 111
    .line 112
    move-result v3

    .line 113
    if-eqz v3, :cond_3

    .line 114
    .line 115
    move-object v2, v0

    .line 116
    goto :goto_1

    .line 117
    :cond_3
    add-int/lit8 p4, p4, 0x1

    .line 118
    .line 119
    goto :goto_0

    .line 120
    :cond_4
    :goto_1
    sget-object p2, Lks2;->m0:Lks2;

    .line 121
    .line 122
    if-ne v2, p2, :cond_b

    .line 123
    .line 124
    invoke-virtual {p1, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 125
    .line 126
    .line 127
    move-result p0

    .line 128
    if-eqz p0, :cond_b

    .line 129
    .line 130
    sget-object v2, Lks2;->i0:Lks2;

    .line 131
    .line 132
    goto :goto_2

    .line 133
    :cond_5
    iget-object p1, p2, Lwf;->a:Landroid/util/Size;

    .line 134
    .line 135
    invoke-virtual {p1}, Landroid/util/Size;->getWidth()I

    .line 136
    .line 137
    .line 138
    move-result p4

    .line 139
    invoke-virtual {p1}, Landroid/util/Size;->getHeight()I

    .line 140
    .line 141
    .line 142
    move-result p1

    .line 143
    mul-int/2addr p1, p4

    .line 144
    if-gt v4, p1, :cond_6

    .line 145
    .line 146
    sget-object v2, Lks2;->Y:Lks2;

    .line 147
    .line 148
    goto :goto_2

    .line 149
    :cond_6
    iget-object p1, p2, Lwf;->c:Landroid/util/Size;

    .line 150
    .line 151
    invoke-virtual {p1}, Landroid/util/Size;->getWidth()I

    .line 152
    .line 153
    .line 154
    move-result p4

    .line 155
    invoke-virtual {p1}, Landroid/util/Size;->getHeight()I

    .line 156
    .line 157
    .line 158
    move-result p1

    .line 159
    mul-int/2addr p1, p4

    .line 160
    if-gt v4, p1, :cond_7

    .line 161
    .line 162
    sget-object v2, Lks2;->b0:Lks2;

    .line 163
    .line 164
    goto :goto_2

    .line 165
    :cond_7
    iget-object p1, p2, Lwf;->e:Landroid/util/Size;

    .line 166
    .line 167
    invoke-virtual {p1}, Landroid/util/Size;->getWidth()I

    .line 168
    .line 169
    .line 170
    move-result p4

    .line 171
    invoke-virtual {p1}, Landroid/util/Size;->getHeight()I

    .line 172
    .line 173
    .line 174
    move-result p1

    .line 175
    mul-int/2addr p1, p4

    .line 176
    if-gt v4, p1, :cond_8

    .line 177
    .line 178
    sget-object v2, Lks2;->h0:Lks2;

    .line 179
    .line 180
    goto :goto_2

    .line 181
    :cond_8
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 182
    .line 183
    .line 184
    move-result-object p1

    .line 185
    invoke-virtual {v0, p1}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 186
    .line 187
    .line 188
    move-result-object p1

    .line 189
    check-cast p1, Landroid/util/Size;

    .line 190
    .line 191
    iget-object p2, p2, Lwf;->i:Ljava/util/LinkedHashMap;

    .line 192
    .line 193
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 194
    .line 195
    .line 196
    move-result-object p0

    .line 197
    invoke-virtual {p2, p0}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 198
    .line 199
    .line 200
    move-result-object p0

    .line 201
    check-cast p0, Landroid/util/Size;

    .line 202
    .line 203
    if-eqz p1, :cond_9

    .line 204
    .line 205
    invoke-virtual {p1}, Landroid/util/Size;->getWidth()I

    .line 206
    .line 207
    .line 208
    move-result p2

    .line 209
    invoke-virtual {p1}, Landroid/util/Size;->getHeight()I

    .line 210
    .line 211
    .line 212
    move-result p1

    .line 213
    mul-int/2addr p1, p2

    .line 214
    if-gt v4, p1, :cond_a

    .line 215
    .line 216
    :cond_9
    const/4 p1, 0x2

    .line 217
    if-eq p3, p1, :cond_a

    .line 218
    .line 219
    sget-object v2, Lks2;->i0:Lks2;

    .line 220
    .line 221
    goto :goto_2

    .line 222
    :cond_a
    if-eqz p0, :cond_b

    .line 223
    .line 224
    invoke-virtual {p0}, Landroid/util/Size;->getWidth()I

    .line 225
    .line 226
    .line 227
    move-result p1

    .line 228
    invoke-virtual {p0}, Landroid/util/Size;->getHeight()I

    .line 229
    .line 230
    .line 231
    move-result p0

    .line 232
    mul-int/2addr p0, p1

    .line 233
    if-gt v4, p0, :cond_b

    .line 234
    .line 235
    sget-object v2, Lks2;->l0:Lks2;

    .line 236
    .line 237
    :cond_b
    :goto_2
    invoke-static {v1, v2, p5}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 238
    .line 239
    .line 240
    move-result-object p0

    .line 241
    return-object p0
.end method

.method public static declared-synchronized l()V
    .locals 2

    .line 1
    const-class v0, La24;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    sget-object v1, La24;->W:La24;

    .line 5
    .line 6
    if-nez v1, :cond_0

    .line 7
    .line 8
    new-instance v1, La24;

    .line 9
    .line 10
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    sput-object v1, La24;->W:La24;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 14
    .line 15
    :cond_0
    monitor-exit v0

    .line 16
    return-void

    .line 17
    :goto_0
    :try_start_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 18
    throw v1

    .line 19
    :catchall_0
    move-exception v1

    .line 20
    goto :goto_0
.end method


# virtual methods
.method public final a(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 13

    .line 1
    check-cast p1, Lbf;

    .line 2
    .line 3
    iget p0, p1, Lbf;->c:I

    .line 4
    .line 5
    const-string v1, "Can\'t convert "

    .line 6
    .line 7
    const-string v0, "Invalid postview image format : "

    .line 8
    .line 9
    iget-object v2, p1, Lbf;->a:Ljava/lang/Object;

    .line 10
    .line 11
    iget p1, p1, Lbf;->f:I

    .line 12
    .line 13
    const/16 v3, 0x23

    .line 14
    .line 15
    const/4 v4, 0x0

    .line 16
    const/4 v5, 0x0

    .line 17
    if-ne p0, v3, :cond_4

    .line 18
    .line 19
    :try_start_0
    check-cast v2, Lcd1;

    .line 20
    .line 21
    rem-int/lit16 v0, p1, 0xb4

    .line 22
    .line 23
    if-eqz v0, :cond_0

    .line 24
    .line 25
    const/4 v0, 0x1

    .line 26
    goto :goto_0

    .line 27
    :cond_0
    move v0, v4

    .line 28
    :goto_0
    if-eqz v0, :cond_1

    .line 29
    .line 30
    invoke-interface {v2}, Lcd1;->a()I

    .line 31
    .line 32
    .line 33
    move-result v6

    .line 34
    goto :goto_1

    .line 35
    :cond_1
    invoke-interface {v2}, Lcd1;->b()I

    .line 36
    .line 37
    .line 38
    move-result v6

    .line 39
    :goto_1
    move v7, v6

    .line 40
    if-eqz v0, :cond_2

    .line 41
    .line 42
    invoke-interface {v2}, Lcd1;->b()I

    .line 43
    .line 44
    .line 45
    move-result v0

    .line 46
    goto :goto_2

    .line 47
    :cond_2
    invoke-interface {v2}, Lcd1;->a()I

    .line 48
    .line 49
    .line 50
    move-result v0

    .line 51
    :goto_2
    move v8, v0

    .line 52
    new-instance v6, Lbh2;

    .line 53
    .line 54
    const/4 v10, 0x2

    .line 55
    const-wide/16 v11, 0x0

    .line 56
    .line 57
    const/4 v9, 0x1

    .line 58
    invoke-static/range {v7 .. v12}, Lzu1;->a(IIIIJ)Lw5;

    .line 59
    .line 60
    .line 61
    move-result-object v0

    .line 62
    invoke-direct {v6, v0}, Lbh2;-><init>(Lid1;)V
    :try_end_0
    .catch Ljava/lang/UnsupportedOperationException; {:try_start_0 .. :try_end_0} :catch_1
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 63
    .line 64
    .line 65
    :try_start_1
    invoke-interface {v2}, Lcd1;->b()I

    .line 66
    .line 67
    .line 68
    move-result v0

    .line 69
    invoke-interface {v2}, Lcd1;->a()I

    .line 70
    .line 71
    .line 72
    move-result v7

    .line 73
    mul-int/2addr v0, v7

    .line 74
    shl-int/lit8 v0, v0, 0x2

    .line 75
    .line 76
    invoke-static {v0}, Ljava/nio/ByteBuffer;->allocateDirect(I)Ljava/nio/ByteBuffer;

    .line 77
    .line 78
    .line 79
    move-result-object v0

    .line 80
    invoke-static {v2, v6, v0, p1, v4}, Landroidx/camera/core/ImageProcessingUtil;->d(Lcd1;Lid1;Ljava/nio/ByteBuffer;IZ)Lpb1;

    .line 81
    .line 82
    .line 83
    move-result-object p1

    .line 84
    invoke-interface {v2}, Lqd1;->close()V

    .line 85
    .line 86
    .line 87
    if-eqz p1, :cond_3

    .line 88
    .line 89
    invoke-static {p1}, Lzz1;->c(Lcd1;)Landroid/graphics/Bitmap;

    .line 90
    .line 91
    .line 92
    move-result-object v0

    .line 93
    invoke-virtual {p1}, Lpb1;->close()V

    .line 94
    .line 95
    .line 96
    move-object v5, v6

    .line 97
    goto :goto_3

    .line 98
    :cond_3
    new-instance p1, Lcc1;

    .line 99
    .line 100
    const-string v0, "Can\'t covert YUV to RGB"

    .line 101
    .line 102
    invoke-direct {p1, v0, v4, v5}, Lcc1;-><init>(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 103
    .line 104
    .line 105
    throw p1
    :try_end_1
    .catch Ljava/lang/UnsupportedOperationException; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 106
    :catchall_0
    move-exception v0

    .line 107
    move-object p0, v0

    .line 108
    move-object v5, v6

    .line 109
    goto :goto_6

    .line 110
    :catch_0
    move-exception v0

    .line 111
    move-object p1, v0

    .line 112
    move-object v5, v6

    .line 113
    goto :goto_4

    .line 114
    :cond_4
    const/16 v6, 0x100

    .line 115
    .line 116
    if-eq p0, v6, :cond_5

    .line 117
    .line 118
    const/16 v6, 0x1005

    .line 119
    .line 120
    if-eq p0, v6, :cond_5

    .line 121
    .line 122
    :try_start_2
    new-instance p1, Ljava/lang/IllegalArgumentException;

    .line 123
    .line 124
    new-instance v2, Ljava/lang/StringBuilder;

    .line 125
    .line 126
    invoke-direct {v2, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 127
    .line 128
    .line 129
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 130
    .line 131
    .line 132
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 133
    .line 134
    .line 135
    move-result-object v0

    .line 136
    invoke-direct {p1, v0}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 137
    .line 138
    .line 139
    throw p1

    .line 140
    :cond_5
    check-cast v2, Lcd1;

    .line 141
    .line 142
    invoke-static {v2}, Lzz1;->c(Lcd1;)Landroid/graphics/Bitmap;

    .line 143
    .line 144
    .line 145
    move-result-object v6

    .line 146
    invoke-interface {v2}, Lqd1;->close()V

    .line 147
    .line 148
    .line 149
    new-instance v11, Landroid/graphics/Matrix;

    .line 150
    .line 151
    invoke-direct {v11}, Landroid/graphics/Matrix;-><init>()V

    .line 152
    .line 153
    .line 154
    int-to-float p1, p1

    .line 155
    invoke-virtual {v11, p1}, Landroid/graphics/Matrix;->postRotate(F)Z

    .line 156
    .line 157
    .line 158
    invoke-virtual {v6}, Landroid/graphics/Bitmap;->getWidth()I

    .line 159
    .line 160
    .line 161
    move-result v9

    .line 162
    invoke-virtual {v6}, Landroid/graphics/Bitmap;->getHeight()I

    .line 163
    .line 164
    .line 165
    move-result v10

    .line 166
    const/4 v12, 0x1

    .line 167
    const/4 v7, 0x0

    .line 168
    const/4 v8, 0x0

    .line 169
    invoke-static/range {v6 .. v12}, Landroid/graphics/Bitmap;->createBitmap(Landroid/graphics/Bitmap;IIIILandroid/graphics/Matrix;Z)Landroid/graphics/Bitmap;

    .line 170
    .line 171
    .line 172
    move-result-object v0
    :try_end_2
    .catch Ljava/lang/UnsupportedOperationException; {:try_start_2 .. :try_end_2} :catch_1
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 173
    :goto_3
    if-eqz v5, :cond_6

    .line 174
    .line 175
    invoke-virtual {v5}, Lbh2;->close()V

    .line 176
    .line 177
    .line 178
    :cond_6
    return-object v0

    .line 179
    :catch_1
    move-exception v0

    .line 180
    move-object p1, v0

    .line 181
    :goto_4
    if-ne p0, v3, :cond_7

    .line 182
    .line 183
    :try_start_3
    const-string p0, "YUV"

    .line 184
    .line 185
    goto :goto_5

    .line 186
    :cond_7
    const-string p0, "JPEG"

    .line 187
    .line 188
    :goto_5
    new-instance v0, Lcc1;

    .line 189
    .line 190
    new-instance v2, Ljava/lang/StringBuilder;

    .line 191
    .line 192
    invoke-direct {v2, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 193
    .line 194
    .line 195
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 196
    .line 197
    .line 198
    const-string p0, " to bitmap"

    .line 199
    .line 200
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 201
    .line 202
    .line 203
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 204
    .line 205
    .line 206
    move-result-object p0

    .line 207
    invoke-direct {v0, p0, v4, p1}, Lcc1;-><init>(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 208
    .line 209
    .line 210
    throw v0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 211
    :catchall_1
    move-exception v0

    .line 212
    move-object p0, v0

    .line 213
    :goto_6
    if-eqz v5, :cond_8

    .line 214
    .line 215
    invoke-virtual {v5}, Lbh2;->close()V

    .line 216
    .line 217
    .line 218
    :cond_8
    throw p0
.end method

.method public final c(Ljava/lang/Object;)V
    .locals 0

    .line 1
    check-cast p1, Landroid/graphics/Bitmap;

    .line 2
    .line 3
    invoke-virtual {p1}, Landroid/graphics/Bitmap;->recycle()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final d(Lns1;I)Landroid/graphics/PointF;
    .locals 0

    .line 1
    new-instance p0, Landroid/graphics/PointF;

    .line 2
    .line 3
    iget p2, p1, Lns1;->a:F

    .line 4
    .line 5
    iget p1, p1, Lns1;->b:F

    .line 6
    .line 7
    invoke-direct {p0, p2, p1}, Landroid/graphics/PointF;-><init>(FF)V

    .line 8
    .line 9
    .line 10
    return-object p0
.end method

.method public final e()J
    .locals 2

    .line 1
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtime()J

    .line 2
    .line 3
    .line 4
    move-result-wide v0

    .line 5
    return-wide v0
.end method

.method public final f()I
    .locals 0

    .line 1
    const/4 p0, 0x1

    .line 2
    return p0
.end method

.method public i(Landroid/content/pm/PackageManager;Ljava/lang/String;)[Landroid/content/pm/Signature;
    .locals 0

    .line 1
    const/16 p0, 0x40

    .line 2
    .line 3
    invoke-virtual {p1, p2, p0}, Landroid/content/pm/PackageManager;->getPackageInfo(Ljava/lang/String;I)Landroid/content/pm/PackageInfo;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    iget-object p0, p0, Landroid/content/pm/PackageInfo;->signatures:[Landroid/content/pm/Signature;

    .line 8
    .line 9
    return-object p0
.end method

.method public final k(ILjava/io/Serializable;)V
    .locals 0

    .line 1
    return-void
.end method

.method public final m(Lcf2;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p1, Ln11;

    .line 2
    .line 3
    iget-object p0, p1, Ln11;->X:Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;

    .line 4
    .line 5
    return-object p0
.end method

.method public final r()V
    .locals 0

    .line 1
    return-void
.end method
