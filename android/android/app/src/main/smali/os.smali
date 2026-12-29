.class public final Los;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Lpq;

.field public final b:Lm30;

.field public final c:Lou0;

.field public final d:Lvu;

.field public final e:Lhd3;

.field public final f:Liw2;

.field public final g:Lot;

.field public final h:Luw;

.field public final i:Lmj3;

.field public final j:Lcg2;

.field public final k:Landroid/hardware/camera2/params/DynamicRangeProfiles;


# direct methods
.method public constructor <init>(Lpq;Lm30;Lou0;Lvu;Lhd3;Liw2;Lot;Luw;Lmj3;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 17
    .line 18
    .line 19
    iput-object p1, p0, Los;->a:Lpq;

    .line 20
    .line 21
    iput-object p2, p0, Los;->b:Lm30;

    .line 22
    .line 23
    iput-object p3, p0, Los;->c:Lou0;

    .line 24
    .line 25
    iput-object p4, p0, Los;->d:Lvu;

    .line 26
    .line 27
    iput-object p5, p0, Los;->e:Lhd3;

    .line 28
    .line 29
    iput-object p6, p0, Los;->f:Liw2;

    .line 30
    .line 31
    iput-object p7, p0, Los;->g:Lot;

    .line 32
    .line 33
    iput-object p8, p0, Los;->h:Luw;

    .line 34
    .line 35
    iput-object p9, p0, Los;->i:Lmj3;

    .line 36
    .line 37
    new-instance p1, Lcg2;

    .line 38
    .line 39
    const/16 p2, 0x9

    .line 40
    .line 41
    invoke-direct {p1, p2}, Lcg2;-><init>(B)V

    .line 42
    .line 43
    .line 44
    iput-object p1, p0, Los;->j:Lcg2;

    .line 45
    .line 46
    sget p1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 47
    .line 48
    const/4 p2, 0x0

    .line 49
    const/16 p3, 0x21

    .line 50
    .line 51
    if-lt p1, p3, :cond_1

    .line 52
    .line 53
    if-eqz p7, :cond_1

    .line 54
    .line 55
    invoke-static {p7}, Lxz3;->a(Lot;)Lcg2;

    .line 56
    .line 57
    .line 58
    move-result-object p4

    .line 59
    if-eqz p4, :cond_1

    .line 60
    .line 61
    if-lt p1, p3, :cond_0

    .line 62
    .line 63
    iget-object p1, p4, Lcg2;->X:Ljava/lang/Object;

    .line 64
    .line 65
    check-cast p1, Lfj0;

    .line 66
    .line 67
    invoke-interface {p1}, Lfj0;->a()Landroid/hardware/camera2/params/DynamicRangeProfiles;

    .line 68
    .line 69
    .line 70
    move-result-object p2

    .line 71
    goto :goto_0

    .line 72
    :cond_0
    const-string p0, "DynamicRangesCompat can only be converted to DynamicRangeProfiles on API 33 or higher. is not supported on API "

    .line 73
    .line 74
    const-string p3, " (requires API 33)"

    .line 75
    .line 76
    invoke-static {p0, p1, p3}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 77
    .line 78
    .line 79
    move-result-object p0

    .line 80
    invoke-static {p0}, Lyt2;->b(Ljava/lang/Object;)V

    .line 81
    .line 82
    .line 83
    throw p2

    .line 84
    :cond_1
    :goto_0
    iput-object p2, p0, Los;->k:Landroid/hardware/camera2/params/DynamicRangeProfiles;

    .line 85
    .line 86
    return-void
.end method

.method public static b(Llk2;)Lyp;
    .locals 2

    .line 1
    new-instance v0, Lyp;

    .line 2
    .line 3
    iget-object p0, p0, Llk2;->g:Lix;

    .line 4
    .line 5
    iget-object p0, p0, Lix;->b:Li02;

    .line 6
    .line 7
    const/16 v1, 0x8

    .line 8
    .line 9
    invoke-direct {v0, p0, v1}, Lcg2;-><init>(Ljava/lang/Object;B)V

    .line 10
    .line 11
    .line 12
    return-object v0
.end method


# virtual methods
.method public final a(ILlk2;ZLp21;Ljava/util/Map;)Lx11;
    .locals 44

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move/from16 v8, p1

    .line 4
    .line 5
    move-object/from16 v1, p2

    .line 6
    .line 7
    sget-object v18, Lvk0;->W:Lvk0;

    .line 8
    .line 9
    sget-object v12, Lhw1;->c0:Lhw1;

    .line 10
    .line 11
    const/4 v2, 0x0

    .line 12
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 13
    .line 14
    .line 15
    move-result-object v3

    .line 16
    invoke-virtual/range {p5 .. p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    const/4 v5, 0x2

    .line 20
    if-ne v8, v5, :cond_0

    .line 21
    .line 22
    const/4 v6, 0x1

    .line 23
    goto :goto_0

    .line 24
    :cond_0
    move v6, v2

    .line 25
    :goto_0
    new-instance v7, Ljava/util/LinkedHashMap;

    .line 26
    .line 27
    invoke-direct {v7}, Ljava/util/LinkedHashMap;-><init>()V

    .line 28
    .line 29
    .line 30
    new-instance v9, Ljava/util/ArrayList;

    .line 31
    .line 32
    invoke-direct {v9}, Ljava/util/ArrayList;-><init>()V

    .line 33
    .line 34
    .line 35
    new-instance v10, Ljava/util/LinkedHashMap;

    .line 36
    .line 37
    invoke-direct {v10}, Ljava/util/LinkedHashMap;-><init>()V

    .line 38
    .line 39
    .line 40
    new-instance v11, Ljava/util/LinkedHashMap;

    .line 41
    .line 42
    invoke-direct {v11}, Ljava/util/LinkedHashMap;-><init>()V

    .line 43
    .line 44
    .line 45
    const-string v13, "CXCP"

    .line 46
    .line 47
    if-eqz v1, :cond_25

    .line 48
    .line 49
    iget-object v15, v1, Llk2;->g:Lix;

    .line 50
    .line 51
    iget-object v4, v0, Los;->i:Lmj3;

    .line 52
    .line 53
    if-eqz v4, :cond_1

    .line 54
    .line 55
    iget-object v14, v4, Lmj3;->X:Ljava/lang/Object;

    .line 56
    .line 57
    check-cast v14, Lmt;

    .line 58
    .line 59
    iget-object v14, v14, Lmt;->a:Lyb;

    .line 60
    .line 61
    iget-object v5, v1, Llk2;->c:Ljava/util/List;

    .line 62
    .line 63
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 64
    .line 65
    .line 66
    invoke-static {v5}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 67
    .line 68
    .line 69
    move-result-object v5

    .line 70
    iput-object v5, v14, Lyb;->a:Ljava/lang/Object;

    .line 71
    .line 72
    iget-object v4, v4, Lmj3;->Y:Ljava/lang/Object;

    .line 73
    .line 74
    check-cast v4, Lmj3;

    .line 75
    .line 76
    iget-object v4, v4, Lmj3;->Y:Ljava/lang/Object;

    .line 77
    .line 78
    check-cast v4, Lyb;

    .line 79
    .line 80
    iget-object v5, v1, Llk2;->d:Ljava/util/List;

    .line 81
    .line 82
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 83
    .line 84
    .line 85
    invoke-static {v5}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 86
    .line 87
    .line 88
    move-result-object v5

    .line 89
    iput-object v5, v4, Lyb;->a:Ljava/lang/Object;

    .line 90
    .line 91
    :cond_1
    invoke-static {v1}, Los;->b(Llk2;)Lyp;

    .line 92
    .line 93
    .line 94
    move-result-object v4

    .line 95
    iget v5, v15, Lix;->c:I

    .line 96
    .line 97
    invoke-virtual {v4, v5}, Lyp;->U(I)I

    .line 98
    .line 99
    .line 100
    move-result v4

    .line 101
    const/4 v5, -0x1

    .line 102
    if-ne v4, v5, :cond_2

    .line 103
    .line 104
    const/4 v4, 0x1

    .line 105
    :cond_2
    iget-object v14, v0, Los;->f:Liw2;

    .line 106
    .line 107
    new-instance v5, Lwd2;

    .line 108
    .line 109
    invoke-direct {v5, v4}, Lwd2;-><init>(I)V

    .line 110
    .line 111
    .line 112
    invoke-interface {v14, v5}, Liw2;->b(Lwd2;)Ljava/util/Map;

    .line 113
    .line 114
    .line 115
    move-result-object v5

    .line 116
    invoke-interface {v10, v5}, Ljava/util/Map;->putAll(Ljava/util/Map;)V

    .line 117
    .line 118
    .line 119
    iget-object v5, v15, Lix;->b:Li02;

    .line 120
    .line 121
    invoke-static {v5}, Llw3;->b(Lb50;)Ljava/util/LinkedHashMap;

    .line 122
    .line 123
    .line 124
    move-result-object v5

    .line 125
    invoke-interface {v10, v5}, Ljava/util/Map;->putAll(Ljava/util/Map;)V

    .line 126
    .line 127
    .line 128
    iget-object v5, v15, Lix;->b:Li02;

    .line 129
    .line 130
    new-instance v14, Ljava/util/LinkedHashMap;

    .line 131
    .line 132
    invoke-direct {v14}, Ljava/util/LinkedHashMap;-><init>()V

    .line 133
    .line 134
    .line 135
    invoke-virtual {v5}, Li02;->c()Ljava/util/Set;

    .line 136
    .line 137
    .line 138
    move-result-object v15

    .line 139
    invoke-interface {v15}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 140
    .line 141
    .line 142
    move-result-object v15

    .line 143
    :goto_1
    invoke-interface {v15}, Ljava/util/Iterator;->hasNext()Z

    .line 144
    .line 145
    .line 146
    move-result v20

    .line 147
    if-eqz v20, :cond_5

    .line 148
    .line 149
    invoke-interface {v15}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 150
    .line 151
    .line 152
    move-result-object v20

    .line 153
    move-object/from16 v2, v20

    .line 154
    .line 155
    check-cast v2, Lce;

    .line 156
    .line 157
    move/from16 v20, v4

    .line 158
    .line 159
    iget-object v4, v2, Lce;->a:Ljava/lang/String;

    .line 160
    .line 161
    move/from16 v22, v6

    .line 162
    .line 163
    const-string v6, "camera2.sessionParameter.option."

    .line 164
    .line 165
    move-object/from16 v23, v12

    .line 166
    .line 167
    const/4 v12, 0x0

    .line 168
    invoke-static {v4, v6, v12}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 169
    .line 170
    .line 171
    move-result v4

    .line 172
    if-eqz v4, :cond_4

    .line 173
    .line 174
    iget-object v4, v2, Lce;->c:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 175
    .line 176
    if-nez v4, :cond_3

    .line 177
    .line 178
    const/4 v4, 0x0

    .line 179
    :cond_3
    if-eqz v4, :cond_4

    .line 180
    .line 181
    invoke-virtual {v5, v2}, Li02;->e(Lce;)Ljava/lang/Object;

    .line 182
    .line 183
    .line 184
    move-result-object v2

    .line 185
    if-eqz v2, :cond_4

    .line 186
    .line 187
    invoke-interface {v14, v4, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 188
    .line 189
    .line 190
    :cond_4
    move/from16 v4, v20

    .line 191
    .line 192
    move/from16 v6, v22

    .line 193
    .line 194
    move-object/from16 v12, v23

    .line 195
    .line 196
    goto :goto_1

    .line 197
    :cond_5
    move/from16 v20, v4

    .line 198
    .line 199
    move/from16 v22, v6

    .line 200
    .line 201
    move-object/from16 v23, v12

    .line 202
    .line 203
    invoke-interface {v10, v14}, Ljava/util/Map;->putAll(Ljava/util/Map;)V

    .line 204
    .line 205
    .line 206
    const/4 v2, 0x2

    .line 207
    if-eq v8, v2, :cond_24

    .line 208
    .line 209
    invoke-static {v1}, Los;->b(Llk2;)Lyp;

    .line 210
    .line 211
    .line 212
    move-result-object v2

    .line 213
    iget-object v2, v2, Lcg2;->X:Ljava/lang/Object;

    .line 214
    .line 215
    check-cast v2, Lb50;

    .line 216
    .line 217
    sget-object v4, Lyp;->m0:Lce;

    .line 218
    .line 219
    const/4 v5, 0x0

    .line 220
    invoke-interface {v2, v4, v5}, Lb50;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 221
    .line 222
    .line 223
    move-result-object v2

    .line 224
    check-cast v2, Ljava/lang/String;

    .line 225
    .line 226
    iget-object v4, v1, Llk2;->a:Ljava/util/ArrayList;

    .line 227
    .line 228
    invoke-virtual {v4}, Ljava/util/ArrayList;->size()I

    .line 229
    .line 230
    .line 231
    move-result v5

    .line 232
    const/4 v6, 0x0

    .line 233
    const/4 v12, 0x0

    .line 234
    :goto_2
    if-ge v12, v5, :cond_22

    .line 235
    .line 236
    invoke-virtual {v4, v12}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 237
    .line 238
    .line 239
    move-result-object v14

    .line 240
    add-int/lit8 v12, v12, 0x1

    .line 241
    .line 242
    check-cast v14, Lnf;

    .line 243
    .line 244
    iget-object v15, v14, Lnf;->a:Lzc0;

    .line 245
    .line 246
    invoke-virtual {v15}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 247
    .line 248
    .line 249
    move-object/from16 v24, v2

    .line 250
    .line 251
    if-nez v2, :cond_6

    .line 252
    .line 253
    iget-object v2, v14, Lnf;->c:Ljava/lang/String;

    .line 254
    .line 255
    move-object/from16 v25, v2

    .line 256
    .line 257
    goto :goto_3

    .line 258
    :cond_6
    move-object/from16 v25, v24

    .line 259
    .line 260
    :goto_3
    iget-object v2, v14, Lnf;->f:Lzi0;

    .line 261
    .line 262
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 263
    .line 264
    .line 265
    move-object/from16 v26, v4

    .line 266
    .line 267
    iget v4, v14, Lnf;->d:I

    .line 268
    .line 269
    move/from16 v27, v5

    .line 270
    .line 271
    move-object/from16 v5, p5

    .line 272
    .line 273
    invoke-interface {v5, v15}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 274
    .line 275
    .line 276
    move-result-object v28

    .line 277
    move-object/from16 v5, v28

    .line 278
    .line 279
    check-cast v5, Los2;

    .line 280
    .line 281
    if-eqz v5, :cond_7

    .line 282
    .line 283
    iget-object v8, v5, Los2;->e:Ljava/lang/Long;

    .line 284
    .line 285
    move-object/from16 v28, v8

    .line 286
    .line 287
    iget-object v8, v5, Los2;->f:Ljava/lang/Integer;

    .line 288
    .line 289
    move-object/from16 v29, v8

    .line 290
    .line 291
    iget-object v8, v5, Los2;->d:Ljava/lang/Integer;

    .line 292
    .line 293
    goto :goto_4

    .line 294
    :cond_7
    const/4 v8, 0x0

    .line 295
    const/16 v28, 0x0

    .line 296
    .line 297
    const/16 v29, 0x0

    .line 298
    .line 299
    :goto_4
    move-object/from16 v30, v8

    .line 300
    .line 301
    if-eqz v5, :cond_8

    .line 302
    .line 303
    iget-object v8, v5, Los2;->c:Ljava/lang/Integer;

    .line 304
    .line 305
    if-eqz v8, :cond_8

    .line 306
    .line 307
    invoke-virtual {v8}, Ljava/lang/Integer;->intValue()I

    .line 308
    .line 309
    .line 310
    move-result v8

    .line 311
    :goto_5
    move/from16 v31, v12

    .line 312
    .line 313
    goto :goto_6

    .line 314
    :cond_8
    iget v8, v14, Lnf;->e:I

    .line 315
    .line 316
    goto :goto_5

    .line 317
    :goto_6
    move-object/from16 v32, v13

    .line 318
    .line 319
    if-eqz v28, :cond_9

    .line 320
    .line 321
    invoke-virtual/range {v28 .. v28}, Ljava/lang/Number;->longValue()J

    .line 322
    .line 323
    .line 324
    move-result-wide v12

    .line 325
    new-instance v2, Lx02;

    .line 326
    .line 327
    invoke-direct {v2, v12, v13}, Lx02;-><init>(J)V

    .line 328
    .line 329
    .line 330
    move-object/from16 v40, v2

    .line 331
    .line 332
    move-object v13, v9

    .line 333
    move-object/from16 v28, v10

    .line 334
    .line 335
    move-object/from16 v9, v32

    .line 336
    .line 337
    goto :goto_8

    .line 338
    :cond_9
    sget v12, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 339
    .line 340
    const/16 v13, 0x21

    .line 341
    .line 342
    if-lt v12, v13, :cond_c

    .line 343
    .line 344
    new-instance v12, Lx02;

    .line 345
    .line 346
    move-object v13, v9

    .line 347
    move-object/from16 v28, v10

    .line 348
    .line 349
    const-wide/16 v9, 0x1

    .line 350
    .line 351
    invoke-direct {v12, v9, v10}, Lx02;-><init>(J)V

    .line 352
    .line 353
    .line 354
    iget-object v9, v0, Los;->k:Landroid/hardware/camera2/params/DynamicRangeProfiles;

    .line 355
    .line 356
    if-eqz v9, :cond_a

    .line 357
    .line 358
    invoke-static {v2, v9}, Lbj0;->a(Lzi0;Landroid/hardware/camera2/params/DynamicRangeProfiles;)Ljava/lang/Long;

    .line 359
    .line 360
    .line 361
    move-result-object v9

    .line 362
    if-eqz v9, :cond_b

    .line 363
    .line 364
    invoke-virtual {v9}, Ljava/lang/Long;->longValue()J

    .line 365
    .line 366
    .line 367
    move-result-wide v9

    .line 368
    new-instance v2, Lx02;

    .line 369
    .line 370
    invoke-direct {v2, v9, v10}, Lx02;-><init>(J)V

    .line 371
    .line 372
    .line 373
    move-object v12, v2

    .line 374
    :cond_a
    move-object/from16 v9, v32

    .line 375
    .line 376
    goto :goto_7

    .line 377
    :cond_b
    invoke-static {}, Lzi3;->g()Z

    .line 378
    .line 379
    .line 380
    move-result v9

    .line 381
    if-eqz v9, :cond_a

    .line 382
    .line 383
    new-instance v9, Ljava/lang/StringBuilder;

    .line 384
    .line 385
    const-string v10, "Requested dynamic range is not supported. Defaulting to STANDARD dynamic range profile.\nRequested dynamic range:\n "

    .line 386
    .line 387
    invoke-direct {v9, v10}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 388
    .line 389
    .line 390
    invoke-virtual {v9, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 391
    .line 392
    .line 393
    invoke-virtual {v9}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 394
    .line 395
    .line 396
    move-result-object v2

    .line 397
    move-object/from16 v9, v32

    .line 398
    .line 399
    invoke-static {v9, v2}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 400
    .line 401
    .line 402
    goto :goto_7

    .line 403
    :cond_c
    move-object v13, v9

    .line 404
    move-object/from16 v28, v10

    .line 405
    .line 406
    move-object/from16 v9, v32

    .line 407
    .line 408
    const/4 v12, 0x0

    .line 409
    :goto_7
    move-object/from16 v40, v12

    .line 410
    .line 411
    :goto_8
    iget-object v2, v15, Lzc0;->h:Landroid/util/Size;

    .line 412
    .line 413
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 414
    .line 415
    .line 416
    iget v10, v15, Lzc0;->i:I

    .line 417
    .line 418
    if-nez v25, :cond_d

    .line 419
    .line 420
    const/16 v36, 0x0

    .line 421
    .line 422
    goto :goto_9

    .line 423
    :cond_d
    invoke-static/range {v25 .. v25}, Lws;->a(Ljava/lang/String;)V

    .line 424
    .line 425
    .line 426
    move-object/from16 v36, v25

    .line 427
    .line 428
    :goto_9
    if-eqz v29, :cond_e

    .line 429
    .line 430
    invoke-virtual/range {v29 .. v29}, Ljava/lang/Integer;->intValue()I

    .line 431
    .line 432
    .line 433
    move-result v4

    .line 434
    new-instance v12, Ly02;

    .line 435
    .line 436
    invoke-direct {v12, v4}, Ly02;-><init>(I)V

    .line 437
    .line 438
    .line 439
    move-object/from16 v38, v12

    .line 440
    .line 441
    goto :goto_b

    .line 442
    :cond_e
    if-eqz v4, :cond_10

    .line 443
    .line 444
    const/4 v12, 0x1

    .line 445
    if-eq v4, v12, :cond_f

    .line 446
    .line 447
    const/16 v38, 0x0

    .line 448
    .line 449
    goto :goto_b

    .line 450
    :cond_f
    new-instance v4, Ly02;

    .line 451
    .line 452
    const/4 v12, 0x2

    .line 453
    invoke-direct {v4, v12}, Ly02;-><init>(I)V

    .line 454
    .line 455
    .line 456
    :goto_a
    move-object/from16 v38, v4

    .line 457
    .line 458
    goto :goto_b

    .line 459
    :cond_10
    new-instance v4, Ly02;

    .line 460
    .line 461
    const/4 v12, 0x1

    .line 462
    invoke-direct {v4, v12}, Ly02;-><init>(I)V

    .line 463
    .line 464
    .line 465
    goto :goto_a

    .line 466
    :goto_b
    if-eqz v30, :cond_11

    .line 467
    .line 468
    invoke-virtual/range {v30 .. v30}, Ljava/lang/Number;->intValue()I

    .line 469
    .line 470
    .line 471
    move-result v4

    .line 472
    new-instance v12, Lc12;

    .line 473
    .line 474
    invoke-direct {v12, v4}, Lc12;-><init>(I)V

    .line 475
    .line 476
    .line 477
    move-object/from16 v39, v12

    .line 478
    .line 479
    goto :goto_c

    .line 480
    :cond_11
    const/16 v39, 0x0

    .line 481
    .line 482
    :goto_c
    if-eqz p3, :cond_14

    .line 483
    .line 484
    iget-object v4, v14, Lnf;->a:Lzc0;

    .line 485
    .line 486
    iget-object v4, v4, Lzc0;->j:Ljava/lang/Class;

    .line 487
    .line 488
    const-class v12, Landroid/media/MediaCodec;

    .line 489
    .line 490
    invoke-static {v4, v12}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 491
    .line 492
    .line 493
    move-result v12

    .line 494
    if-eqz v12, :cond_12

    .line 495
    .line 496
    sget-object v4, Lhw1;->g0:Lhw1;

    .line 497
    .line 498
    :goto_d
    move-object/from16 v37, v4

    .line 499
    .line 500
    goto :goto_e

    .line 501
    :cond_12
    const-class v12, Landroid/view/SurfaceHolder;

    .line 502
    .line 503
    invoke-static {v4, v12}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 504
    .line 505
    .line 506
    move-result v12

    .line 507
    if-eqz v12, :cond_13

    .line 508
    .line 509
    sget-object v4, Lhw1;->d0:Lhw1;

    .line 510
    .line 511
    goto :goto_d

    .line 512
    :cond_13
    const-class v12, Landroid/graphics/SurfaceTexture;

    .line 513
    .line 514
    invoke-static {v4, v12}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 515
    .line 516
    .line 517
    move-result v4

    .line 518
    if-eqz v4, :cond_14

    .line 519
    .line 520
    sget-object v4, Lhw1;->e0:Lhw1;

    .line 521
    .line 522
    goto :goto_d

    .line 523
    :cond_14
    move-object/from16 v37, v23

    .line 524
    .line 525
    :goto_e
    if-nez v22, :cond_19

    .line 526
    .line 527
    iget-object v4, v0, Los;->g:Lot;

    .line 528
    .line 529
    if-eqz v5, :cond_15

    .line 530
    .line 531
    iget-object v12, v5, Los2;->a:Ljava/lang/Long;

    .line 532
    .line 533
    if-eqz v12, :cond_15

    .line 534
    .line 535
    move-object/from16 v25, v13

    .line 536
    .line 537
    invoke-virtual {v12}, Ljava/lang/Number;->longValue()J

    .line 538
    .line 539
    .line 540
    move-result-wide v12

    .line 541
    move-object/from16 v34, v2

    .line 542
    .line 543
    new-instance v2, La12;

    .line 544
    .line 545
    invoke-direct {v2, v12, v13}, La12;-><init>(J)V

    .line 546
    .line 547
    .line 548
    goto :goto_f

    .line 549
    :cond_15
    move-object/from16 v34, v2

    .line 550
    .line 551
    move-object/from16 v25, v13

    .line 552
    .line 553
    const/4 v2, 0x0

    .line 554
    :goto_f
    sget v12, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 555
    .line 556
    const/16 v13, 0x21

    .line 557
    .line 558
    if-lt v12, v13, :cond_16

    .line 559
    .line 560
    if-eqz v2, :cond_16

    .line 561
    .line 562
    if-eqz v4, :cond_16

    .line 563
    .line 564
    invoke-static {}, Lz0;->g()Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 565
    .line 566
    .line 567
    move-result-object v12

    .line 568
    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 569
    .line 570
    .line 571
    check-cast v4, Lio;

    .line 572
    .line 573
    invoke-virtual {v4, v12}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 574
    .line 575
    .line 576
    move-result-object v4

    .line 577
    check-cast v4, [J

    .line 578
    .line 579
    if-eqz v4, :cond_16

    .line 580
    .line 581
    iget-wide v12, v2, La12;->a:J

    .line 582
    .line 583
    invoke-static {v4, v12, v13}, Lbb;->f([JJ)Z

    .line 584
    .line 585
    .line 586
    move-result v4

    .line 587
    const/4 v12, 0x1

    .line 588
    if-eq v4, v12, :cond_18

    .line 589
    .line 590
    :cond_16
    invoke-static {}, Lzi3;->j()Z

    .line 591
    .line 592
    .line 593
    move-result v4

    .line 594
    if-eqz v4, :cond_17

    .line 595
    .line 596
    new-instance v4, Ljava/lang/StringBuilder;

    .line 597
    .line 598
    const-string v12, "Expected stream use case for "

    .line 599
    .line 600
    invoke-direct {v4, v12}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 601
    .line 602
    .line 603
    invoke-virtual {v4, v15}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 604
    .line 605
    .line 606
    const-string v12, ", "

    .line 607
    .line 608
    invoke-virtual {v4, v12}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 609
    .line 610
    .line 611
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 612
    .line 613
    .line 614
    const-string v2, " cannot be set!"

    .line 615
    .line 616
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 617
    .line 618
    .line 619
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 620
    .line 621
    .line 622
    move-result-object v2

    .line 623
    invoke-static {v9, v2}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 624
    .line 625
    .line 626
    :cond_17
    const/4 v2, 0x0

    .line 627
    :cond_18
    move-object/from16 v41, v2

    .line 628
    .line 629
    goto :goto_10

    .line 630
    :cond_19
    move-object/from16 v34, v2

    .line 631
    .line 632
    move-object/from16 v25, v13

    .line 633
    .line 634
    const/16 v41, 0x0

    .line 635
    .line 636
    :goto_10
    if-nez v22, :cond_1b

    .line 637
    .line 638
    if-eqz v5, :cond_1a

    .line 639
    .line 640
    iget-object v2, v5, Los2;->b:Ljava/lang/Long;

    .line 641
    .line 642
    if-eqz v2, :cond_1a

    .line 643
    .line 644
    invoke-virtual {v2}, Ljava/lang/Number;->longValue()J

    .line 645
    .line 646
    .line 647
    move-result-wide v12

    .line 648
    new-instance v2, Lb12;

    .line 649
    .line 650
    invoke-direct {v2, v12, v13}, Lb12;-><init>(J)V

    .line 651
    .line 652
    .line 653
    goto :goto_11

    .line 654
    :cond_1a
    const/4 v2, 0x0

    .line 655
    :goto_11
    move-object/from16 v42, v2

    .line 656
    .line 657
    goto :goto_12

    .line 658
    :cond_1b
    const/16 v42, 0x0

    .line 659
    .line 660
    :goto_12
    if-eqz v5, :cond_1d

    .line 661
    .line 662
    iget-object v2, v5, Los2;->g:Ljava/util/Set;

    .line 663
    .line 664
    if-eqz v2, :cond_1d

    .line 665
    .line 666
    new-instance v4, Ljava/util/ArrayList;

    .line 667
    .line 668
    const/16 v5, 0xa

    .line 669
    .line 670
    invoke-static {v2, v5}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 671
    .line 672
    .line 673
    move-result v5

    .line 674
    invoke-direct {v4, v5}, Ljava/util/ArrayList;-><init>(I)V

    .line 675
    .line 676
    .line 677
    invoke-interface {v2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 678
    .line 679
    .line 680
    move-result-object v2

    .line 681
    :goto_13
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 682
    .line 683
    .line 684
    move-result v5

    .line 685
    if-eqz v5, :cond_1c

    .line 686
    .line 687
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 688
    .line 689
    .line 690
    move-result-object v5

    .line 691
    check-cast v5, Ljava/lang/Number;

    .line 692
    .line 693
    invoke-virtual {v5}, Ljava/lang/Number;->intValue()I

    .line 694
    .line 695
    .line 696
    move-result v5

    .line 697
    new-instance v12, Lz02;

    .line 698
    .line 699
    invoke-direct {v12, v5}, Lz02;-><init>(I)V

    .line 700
    .line 701
    .line 702
    invoke-virtual {v4, v12}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 703
    .line 704
    .line 705
    goto :goto_13

    .line 706
    :cond_1c
    move-object/from16 v43, v4

    .line 707
    .line 708
    :goto_14
    move/from16 v35, v10

    .line 709
    .line 710
    goto :goto_15

    .line 711
    :cond_1d
    move-object/from16 v43, v18

    .line 712
    .line 713
    goto :goto_14

    .line 714
    :goto_15
    invoke-static/range {v34 .. v43}, Lzu3;->a(Landroid/util/Size;ILjava/lang/String;Lhw1;Ly02;Lc12;Lx02;La12;Lb12;Ljava/util/List;)Lw02;

    .line 715
    .line 716
    .line 717
    move-result-object v2

    .line 718
    iget-object v4, v14, Lnf;->b:Ljava/util/List;

    .line 719
    .line 720
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 721
    .line 722
    .line 723
    invoke-static {v15, v4}, Lp20;->J(Ljava/lang/Object;Ljava/util/Collection;)Ljava/util/ArrayList;

    .line 724
    .line 725
    .line 726
    move-result-object v4

    .line 727
    invoke-virtual {v4}, Ljava/util/ArrayList;->size()I

    .line 728
    .line 729
    .line 730
    move-result v5

    .line 731
    const/4 v10, 0x0

    .line 732
    :goto_16
    if-ge v10, v5, :cond_21

    .line 733
    .line 734
    invoke-virtual {v4, v10}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 735
    .line 736
    .line 737
    move-result-object v12

    .line 738
    add-int/lit8 v10, v10, 0x1

    .line 739
    .line 740
    check-cast v12, Lzc0;

    .line 741
    .line 742
    new-instance v13, Lwv;

    .line 743
    .line 744
    invoke-static {v2}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 745
    .line 746
    .line 747
    move-result-object v14

    .line 748
    invoke-direct {v13, v14}, Lwv;-><init>(Ljava/util/List;)V

    .line 749
    .line 750
    .line 751
    invoke-interface {v11, v13, v12}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 752
    .line 753
    .line 754
    const/4 v14, -0x1

    .line 755
    if-eq v8, v14, :cond_1f

    .line 756
    .line 757
    invoke-static {v8}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 758
    .line 759
    .line 760
    move-result-object v14

    .line 761
    invoke-virtual {v7, v14}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 762
    .line 763
    .line 764
    move-result-object v14

    .line 765
    check-cast v14, Ljava/util/List;

    .line 766
    .line 767
    if-nez v14, :cond_1e

    .line 768
    .line 769
    invoke-static {v8}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 770
    .line 771
    .line 772
    move-result-object v14

    .line 773
    filled-new-array {v13}, [Lwv;

    .line 774
    .line 775
    .line 776
    move-result-object v29

    .line 777
    move-object/from16 v30, v2

    .line 778
    .line 779
    invoke-static/range {v29 .. v29}, Lq20;->i([Ljava/lang/Object;)Ljava/util/ArrayList;

    .line 780
    .line 781
    .line 782
    move-result-object v2

    .line 783
    invoke-interface {v7, v14, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 784
    .line 785
    .line 786
    goto :goto_17

    .line 787
    :cond_1e
    move-object/from16 v30, v2

    .line 788
    .line 789
    invoke-interface {v14, v13}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 790
    .line 791
    .line 792
    goto :goto_17

    .line 793
    :cond_1f
    move-object/from16 v30, v2

    .line 794
    .line 795
    :goto_17
    invoke-static {v12, v15}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 796
    .line 797
    .line 798
    move-result v2

    .line 799
    if-eqz v2, :cond_20

    .line 800
    .line 801
    iget-object v2, v0, Los;->e:Lhd3;

    .line 802
    .line 803
    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 804
    .line 805
    .line 806
    invoke-interface {v2, v12, v1}, Lhd3;->h(Lzc0;Llk2;)Z

    .line 807
    .line 808
    .line 809
    move-result v2

    .line 810
    if-eqz v2, :cond_20

    .line 811
    .line 812
    move-object v6, v13

    .line 813
    :cond_20
    move-object/from16 v2, v30

    .line 814
    .line 815
    goto :goto_16

    .line 816
    :cond_21
    move-object v13, v9

    .line 817
    move-object/from16 v2, v24

    .line 818
    .line 819
    move-object/from16 v9, v25

    .line 820
    .line 821
    move-object/from16 v4, v26

    .line 822
    .line 823
    move/from16 v5, v27

    .line 824
    .line 825
    move-object/from16 v10, v28

    .line 826
    .line 827
    move/from16 v12, v31

    .line 828
    .line 829
    goto/16 :goto_2

    .line 830
    .line 831
    :cond_22
    move-object/from16 v25, v9

    .line 832
    .line 833
    move-object/from16 v28, v10

    .line 834
    .line 835
    move-object v9, v13

    .line 836
    iget-object v2, v1, Llk2;->i:Landroid/hardware/camera2/params/InputConfiguration;

    .line 837
    .line 838
    if-eqz v2, :cond_23

    .line 839
    .line 840
    if-eqz v6, :cond_23

    .line 841
    .line 842
    new-instance v2, Lgf1;

    .line 843
    .line 844
    iget-object v4, v6, Lwv;->a:Ljava/util/List;

    .line 845
    .line 846
    invoke-static {v4}, Lp20;->O(Ljava/util/List;)Ljava/lang/Object;

    .line 847
    .line 848
    .line 849
    move-result-object v4

    .line 850
    check-cast v4, Lw02;

    .line 851
    .line 852
    iget v4, v4, Lw02;->b:I

    .line 853
    .line 854
    invoke-direct {v2, v6, v4}, Lgf1;-><init>(Lwv;I)V

    .line 855
    .line 856
    .line 857
    move-object/from16 v13, v25

    .line 858
    .line 859
    invoke-virtual {v13, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 860
    .line 861
    .line 862
    goto :goto_18

    .line 863
    :cond_23
    move-object/from16 v13, v25

    .line 864
    .line 865
    :goto_18
    move/from16 v6, v20

    .line 866
    .line 867
    goto :goto_19

    .line 868
    :cond_24
    sget-object v0, Lzt;->a:Lds1;

    .line 869
    .line 870
    const/16 v16, 0x0

    .line 871
    .line 872
    throw v16

    .line 873
    :cond_25
    move-object/from16 v22, v13

    .line 874
    .line 875
    move-object v13, v9

    .line 876
    move-object/from16 v9, v22

    .line 877
    .line 878
    move/from16 v22, v6

    .line 879
    .line 880
    move-object/from16 v28, v10

    .line 881
    .line 882
    move-object/from16 v23, v12

    .line 883
    .line 884
    const/4 v6, 0x1

    .line 885
    :goto_19
    iget-object v2, v0, Los;->d:Lvu;

    .line 886
    .line 887
    invoke-virtual {v2}, Lvu;->a()Lf82;

    .line 888
    .line 889
    .line 890
    move-result-object v4

    .line 891
    const-class v5, Landroidx/camera/camera2/compat/quirk/CaptureSessionStuckQuirk;

    .line 892
    .line 893
    invoke-virtual {v4, v5}, Lf82;->a(Ljava/lang/Class;)Z

    .line 894
    .line 895
    .line 896
    move-result v4

    .line 897
    if-eqz v4, :cond_26

    .line 898
    .line 899
    invoke-static {v9}, Lzi3;->f(Ljava/lang/String;)Z

    .line 900
    .line 901
    .line 902
    move-result v4

    .line 903
    if-eqz v4, :cond_26

    .line 904
    .line 905
    const-string v4, "CameraPipe should be enabling CaptureSessionStuckQuirk by default"

    .line 906
    .line 907
    invoke-static {v9, v4}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 908
    .line 909
    .line 910
    :cond_26
    sget-object v4, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 911
    .line 912
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 913
    .line 914
    .line 915
    invoke-static {}, Ljava/util/Locale;->getDefault()Ljava/util/Locale;

    .line 916
    .line 917
    .line 918
    move-result-object v5

    .line 919
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 920
    .line 921
    .line 922
    invoke-virtual {v4, v5}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 923
    .line 924
    .line 925
    move-result-object v4

    .line 926
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 927
    .line 928
    .line 929
    const-string v5, "cph"

    .line 930
    .line 931
    const/4 v12, 0x0

    .line 932
    invoke-static {v4, v5, v12}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 933
    .line 934
    .line 935
    move-result v32

    .line 936
    iget-object v4, v0, Los;->j:Lcg2;

    .line 937
    .line 938
    iget-object v4, v4, Lcg2;->X:Ljava/lang/Object;

    .line 939
    .line 940
    check-cast v4, Landroidx/camera/camera2/compat/quirk/CloseCameraDeviceOnCameraGraphCloseQuirk;

    .line 941
    .line 942
    if-eqz v4, :cond_29

    .line 943
    .line 944
    invoke-static {}, Ley3;->e()Z

    .line 945
    .line 946
    .line 947
    move-result v4

    .line 948
    if-nez v4, :cond_28

    .line 949
    .line 950
    invoke-static {}, Ley3;->c()Z

    .line 951
    .line 952
    .line 953
    move-result v4

    .line 954
    if-eqz v4, :cond_27

    .line 955
    .line 956
    invoke-static {}, Ley3;->d()Z

    .line 957
    .line 958
    .line 959
    move-result v4

    .line 960
    if-eqz v4, :cond_28

    .line 961
    .line 962
    :cond_27
    const/16 v33, 0x1

    .line 963
    .line 964
    goto :goto_1a

    .line 965
    :cond_28
    move/from16 v33, v22

    .line 966
    .line 967
    goto :goto_1a

    .line 968
    :cond_29
    const/16 v33, 0x0

    .line 969
    .line 970
    :goto_1a
    if-eqz v22, :cond_2a

    .line 971
    .line 972
    const-class v4, Landroidx/camera/camera2/compat/quirk/DisableAbortCapturesOnStopWithSessionProcessorQuirk;

    .line 973
    .line 974
    invoke-static {}, Lxe0;->a()Lf82;

    .line 975
    .line 976
    .line 977
    move-result-object v5

    .line 978
    invoke-virtual {v5, v4}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 979
    .line 980
    .line 981
    move-result-object v4

    .line 982
    if-nez v4, :cond_2b

    .line 983
    .line 984
    :cond_2a
    const-class v4, Landroidx/camera/camera2/compat/quirk/DisableAbortCapturesOnStopQuirk;

    .line 985
    .line 986
    invoke-static {}, Lxe0;->a()Lf82;

    .line 987
    .line 988
    .line 989
    move-result-object v5

    .line 990
    invoke-virtual {v5, v4}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 991
    .line 992
    .line 993
    move-result-object v4

    .line 994
    if-nez v4, :cond_2b

    .line 995
    .line 996
    sget v4, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 997
    .line 998
    const/16 v5, 0x1e

    .line 999
    .line 1000
    if-lt v4, v5, :cond_2b

    .line 1001
    .line 1002
    const/16 v30, 0x1

    .line 1003
    .line 1004
    goto :goto_1b

    .line 1005
    :cond_2b
    const/16 v30, 0x0

    .line 1006
    .line 1007
    :goto_1b
    invoke-virtual {v2}, Lvu;->a()Lf82;

    .line 1008
    .line 1009
    .line 1010
    move-result-object v2

    .line 1011
    const-class v4, Landroidx/camera/camera2/compat/quirk/QuickSuccessiveImageCaptureFailsRepeatingRequestQuirk;

    .line 1012
    .line 1013
    invoke-virtual {v2, v4}, Lf82;->a(Ljava/lang/Class;)Z

    .line 1014
    .line 1015
    .line 1016
    move-result v2

    .line 1017
    new-instance v4, Lns;

    .line 1018
    .line 1019
    const/4 v12, 0x0

    .line 1020
    invoke-direct {v4, v2, v12}, Lns;-><init>(IB)V

    .line 1021
    .line 1022
    .line 1023
    new-instance v12, Lls;

    .line 1024
    .line 1025
    const/16 v34, 0x9

    .line 1026
    .line 1027
    move-object/from16 v31, v4

    .line 1028
    .line 1029
    move-object/from16 v29, v12

    .line 1030
    .line 1031
    invoke-direct/range {v29 .. v34}, Lls;-><init>(ZLns;IZI)V

    .line 1032
    .line 1033
    .line 1034
    if-eqz v1, :cond_2f

    .line 1035
    .line 1036
    iget-object v2, v1, Llk2;->g:Lix;

    .line 1037
    .line 1038
    iget-object v4, v2, Lix;->b:Li02;

    .line 1039
    .line 1040
    sget-object v5, Lm33;->Q:Lce;

    .line 1041
    .line 1042
    invoke-virtual {v4, v5, v3}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 1043
    .line 1044
    .line 1045
    move-result-object v4

    .line 1046
    check-cast v4, Ljava/lang/Integer;

    .line 1047
    .line 1048
    invoke-static {v4}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 1049
    .line 1050
    .line 1051
    invoke-virtual {v4}, Ljava/lang/Integer;->intValue()I

    .line 1052
    .line 1053
    .line 1054
    move-result v4

    .line 1055
    iget-object v2, v2, Lix;->b:Li02;

    .line 1056
    .line 1057
    sget-object v5, Lm33;->R:Lce;

    .line 1058
    .line 1059
    invoke-virtual {v2, v5, v3}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 1060
    .line 1061
    .line 1062
    move-result-object v2

    .line 1063
    check-cast v2, Ljava/lang/Integer;

    .line 1064
    .line 1065
    invoke-static {v2}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 1066
    .line 1067
    .line 1068
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 1069
    .line 1070
    .line 1071
    move-result v2

    .line 1072
    const/4 v12, 0x1

    .line 1073
    if-eq v4, v12, :cond_2e

    .line 1074
    .line 1075
    if-eq v2, v12, :cond_2e

    .line 1076
    .line 1077
    const/4 v5, 0x2

    .line 1078
    if-ne v4, v5, :cond_2c

    .line 1079
    .line 1080
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 1081
    .line 1082
    .line 1083
    move-result-object v3

    .line 1084
    goto :goto_1c

    .line 1085
    :cond_2c
    if-ne v2, v5, :cond_2d

    .line 1086
    .line 1087
    invoke-static {v12}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 1088
    .line 1089
    .line 1090
    move-result-object v3

    .line 1091
    goto :goto_1c

    .line 1092
    :cond_2d
    const/4 v3, 0x0

    .line 1093
    :cond_2e
    :goto_1c
    move-object v5, v3

    .line 1094
    goto :goto_1d

    .line 1095
    :cond_2f
    const/4 v5, 0x0

    .line 1096
    :goto_1d
    if-eqz v1, :cond_30

    .line 1097
    .line 1098
    iget-object v2, v1, Llk2;->g:Lix;

    .line 1099
    .line 1100
    invoke-virtual {v2}, Lix;->a()Landroid/util/Range;

    .line 1101
    .line 1102
    .line 1103
    move-result-object v2

    .line 1104
    goto :goto_1e

    .line 1105
    :cond_30
    const/4 v2, 0x0

    .line 1106
    :goto_1e
    sget-object v3, Lqf;->h:Landroid/util/Range;

    .line 1107
    .line 1108
    invoke-static {v2, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 1109
    .line 1110
    .line 1111
    move-result v3

    .line 1112
    if-eqz v3, :cond_31

    .line 1113
    .line 1114
    const/4 v2, 0x0

    .line 1115
    :cond_31
    new-instance v3, Lxo1;

    .line 1116
    .line 1117
    invoke-direct {v3}, Lxo1;-><init>()V

    .line 1118
    .line 1119
    .line 1120
    if-eqz v22, :cond_32

    .line 1121
    .line 1122
    sget-object v4, Lzt;->c:Lds1;

    .line 1123
    .line 1124
    sget-object v8, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 1125
    .line 1126
    invoke-virtual {v3, v4, v8}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 1127
    .line 1128
    .line 1129
    :cond_32
    if-eqz v5, :cond_33

    .line 1130
    .line 1131
    invoke-virtual {v5}, Ljava/lang/Number;->intValue()I

    .line 1132
    .line 1133
    .line 1134
    move-result v4

    .line 1135
    sget-object v8, Landroid/hardware/camera2/CaptureRequest;->CONTROL_VIDEO_STABILIZATION_MODE:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 1136
    .line 1137
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 1138
    .line 1139
    .line 1140
    move-result-object v4

    .line 1141
    invoke-virtual {v3, v8, v4}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 1142
    .line 1143
    .line 1144
    :cond_33
    sget-object v4, Lzt;->b:Lds1;

    .line 1145
    .line 1146
    const-string v8, "android.hardware.camera2.CaptureRequest.setTag.CX"

    .line 1147
    .line 1148
    invoke-virtual {v3, v4, v8}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 1149
    .line 1150
    .line 1151
    if-eqz v2, :cond_34

    .line 1152
    .line 1153
    sget-object v4, Landroid/hardware/camera2/CaptureRequest;->CONTROL_AE_TARGET_FPS_RANGE:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 1154
    .line 1155
    invoke-virtual {v3, v4, v2}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 1156
    .line 1157
    .line 1158
    :cond_34
    invoke-virtual {v3}, Lxo1;->c()Lxo1;

    .line 1159
    .line 1160
    .line 1161
    move-result-object v3

    .line 1162
    if-eqz v2, :cond_35

    .line 1163
    .line 1164
    sget-object v4, Landroid/hardware/camera2/CaptureRequest;->CONTROL_AE_TARGET_FPS_RANGE:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 1165
    .line 1166
    move-object/from16 v8, v28

    .line 1167
    .line 1168
    invoke-interface {v8, v4, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 1169
    .line 1170
    .line 1171
    goto :goto_1f

    .line 1172
    :cond_35
    move-object/from16 v8, v28

    .line 1173
    .line 1174
    :goto_1f
    if-eqz v5, :cond_36

    .line 1175
    .line 1176
    sget-object v2, Landroid/hardware/camera2/CaptureRequest;->CONTROL_VIDEO_STABILIZATION_MODE:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 1177
    .line 1178
    invoke-interface {v8, v2, v5}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 1179
    .line 1180
    .line 1181
    :cond_36
    if-eqz v1, :cond_3c

    .line 1182
    .line 1183
    invoke-static {v1}, Los;->b(Llk2;)Lyp;

    .line 1184
    .line 1185
    .line 1186
    move-result-object v2

    .line 1187
    iget-object v2, v2, Lcg2;->X:Ljava/lang/Object;

    .line 1188
    .line 1189
    check-cast v2, Lb50;

    .line 1190
    .line 1191
    sget-object v4, Lyp;->m0:Lce;

    .line 1192
    .line 1193
    const/4 v5, 0x0

    .line 1194
    invoke-interface {v2, v4, v5}, Lb50;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 1195
    .line 1196
    .line 1197
    move-result-object v2

    .line 1198
    check-cast v2, Ljava/lang/String;

    .line 1199
    .line 1200
    iget-object v4, v1, Llk2;->b:Lnf;

    .line 1201
    .line 1202
    if-eqz v4, :cond_3b

    .line 1203
    .line 1204
    iget-object v9, v4, Lnf;->a:Lzc0;

    .line 1205
    .line 1206
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1207
    .line 1208
    .line 1209
    if-nez v2, :cond_37

    .line 1210
    .line 1211
    iget-object v2, v4, Lnf;->c:Ljava/lang/String;

    .line 1212
    .line 1213
    :cond_37
    iget v4, v4, Lnf;->d:I

    .line 1214
    .line 1215
    iget-object v10, v9, Lzc0;->h:Landroid/util/Size;

    .line 1216
    .line 1217
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1218
    .line 1219
    .line 1220
    move-object v12, v10

    .line 1221
    iget v10, v9, Lzc0;->i:I

    .line 1222
    .line 1223
    if-nez v2, :cond_38

    .line 1224
    .line 1225
    move-object v2, v5

    .line 1226
    goto :goto_20

    .line 1227
    :cond_38
    invoke-static {v2}, Lws;->a(Ljava/lang/String;)V

    .line 1228
    .line 1229
    .line 1230
    :goto_20
    const/4 v14, 0x1

    .line 1231
    if-eqz v4, :cond_3a

    .line 1232
    .line 1233
    if-eq v4, v14, :cond_39

    .line 1234
    .line 1235
    move-object v4, v5

    .line 1236
    goto :goto_21

    .line 1237
    :cond_39
    new-instance v4, Ly02;

    .line 1238
    .line 1239
    const/4 v15, 0x2

    .line 1240
    invoke-direct {v4, v15}, Ly02;-><init>(I)V

    .line 1241
    .line 1242
    .line 1243
    goto :goto_21

    .line 1244
    :cond_3a
    new-instance v4, Ly02;

    .line 1245
    .line 1246
    invoke-direct {v4, v14}, Ly02;-><init>(I)V

    .line 1247
    .line 1248
    .line 1249
    :goto_21
    const/4 v14, 0x0

    .line 1250
    const/4 v15, 0x0

    .line 1251
    const/16 v16, 0x0

    .line 1252
    .line 1253
    const/16 v17, 0x0

    .line 1254
    .line 1255
    move-object/from16 v25, v11

    .line 1256
    .line 1257
    move-object v11, v2

    .line 1258
    move-object/from16 v2, v25

    .line 1259
    .line 1260
    move-object/from16 v28, v8

    .line 1261
    .line 1262
    move-object/from16 v25, v13

    .line 1263
    .line 1264
    move-object v13, v4

    .line 1265
    move-object v4, v9

    .line 1266
    move-object v9, v12

    .line 1267
    move-object/from16 v12, v23

    .line 1268
    .line 1269
    invoke-static/range {v9 .. v18}, Lzu3;->a(Landroid/util/Size;ILjava/lang/String;Lhw1;Ly02;Lc12;Lx02;La12;Lb12;Ljava/util/List;)Lw02;

    .line 1270
    .line 1271
    .line 1272
    move-result-object v8

    .line 1273
    new-instance v14, Lwv;

    .line 1274
    .line 1275
    invoke-static {v8}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 1276
    .line 1277
    .line 1278
    move-result-object v8

    .line 1279
    invoke-direct {v14, v8}, Lwv;-><init>(Ljava/util/List;)V

    .line 1280
    .line 1281
    .line 1282
    invoke-interface {v2, v14, v4}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 1283
    .line 1284
    .line 1285
    goto :goto_23

    .line 1286
    :cond_3b
    move-object/from16 v28, v8

    .line 1287
    .line 1288
    move-object v2, v11

    .line 1289
    move-object/from16 v25, v13

    .line 1290
    .line 1291
    goto :goto_22

    .line 1292
    :cond_3c
    move-object/from16 v28, v8

    .line 1293
    .line 1294
    move-object v2, v11

    .line 1295
    move-object/from16 v25, v13

    .line 1296
    .line 1297
    const/4 v5, 0x0

    .line 1298
    :goto_22
    move-object v14, v5

    .line 1299
    :goto_23
    iget-object v4, v0, Los;->h:Luw;

    .line 1300
    .line 1301
    if-eqz v4, :cond_3d

    .line 1302
    .line 1303
    sget-object v8, Lno;->a:Lce;

    .line 1304
    .line 1305
    iget-object v4, v4, Luw;->W:Li02;

    .line 1306
    .line 1307
    sget-object v8, Lno;->a:Lce;

    .line 1308
    .line 1309
    invoke-virtual {v4, v8, v5}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 1310
    .line 1311
    .line 1312
    move-result-object v4

    .line 1313
    if-eqz v4, :cond_3d

    .line 1314
    .line 1315
    invoke-static {}, Lkk;->a()V

    .line 1316
    .line 1317
    .line 1318
    return-object v5

    .line 1319
    :cond_3d
    sget v4, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 1320
    .line 1321
    const/16 v8, 0x22

    .line 1322
    .line 1323
    if-lt v4, v8, :cond_43

    .line 1324
    .line 1325
    if-eqz v1, :cond_3f

    .line 1326
    .line 1327
    invoke-static {v1}, Los;->b(Llk2;)Lyp;

    .line 1328
    .line 1329
    .line 1330
    move-result-object v9

    .line 1331
    iget-object v9, v9, Lcg2;->X:Ljava/lang/Object;

    .line 1332
    .line 1333
    check-cast v9, Lb50;

    .line 1334
    .line 1335
    sget-object v10, Lyp;->r0:Lce;

    .line 1336
    .line 1337
    invoke-interface {v9, v10, v5}, Lb50;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 1338
    .line 1339
    .line 1340
    move-result-object v9

    .line 1341
    check-cast v9, Ljava/lang/Integer;

    .line 1342
    .line 1343
    if-nez v9, :cond_3e

    .line 1344
    .line 1345
    iget-object v1, v1, Llk2;->g:Lix;

    .line 1346
    .line 1347
    iget-object v1, v1, Lix;->b:Li02;

    .line 1348
    .line 1349
    new-instance v9, Lyp;

    .line 1350
    .line 1351
    invoke-interface {v1, v10, v5}, Lb50;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 1352
    .line 1353
    .line 1354
    move-result-object v1

    .line 1355
    check-cast v1, Ljava/lang/Integer;

    .line 1356
    .line 1357
    goto :goto_24

    .line 1358
    :cond_3e
    move-object v1, v9

    .line 1359
    goto :goto_24

    .line 1360
    :cond_3f
    move-object v1, v5

    .line 1361
    :goto_24
    if-eqz v1, :cond_43

    .line 1362
    .line 1363
    invoke-virtual {v1}, Ljava/lang/Integer;->intValue()I

    .line 1364
    .line 1365
    .line 1366
    move-result v9

    .line 1367
    if-ltz v9, :cond_43

    .line 1368
    .line 1369
    invoke-virtual {v1}, Ljava/lang/Integer;->intValue()I

    .line 1370
    .line 1371
    .line 1372
    move-result v9

    .line 1373
    invoke-static {}, Lcr;->n()[Landroid/graphics/ColorSpace$Named;

    .line 1374
    .line 1375
    .line 1376
    move-result-object v10

    .line 1377
    array-length v10, v10

    .line 1378
    if-ge v9, v10, :cond_43

    .line 1379
    .line 1380
    invoke-static {}, Lcr;->n()[Landroid/graphics/ColorSpace$Named;

    .line 1381
    .line 1382
    .line 1383
    move-result-object v9

    .line 1384
    invoke-virtual {v1}, Ljava/lang/Integer;->intValue()I

    .line 1385
    .line 1386
    .line 1387
    move-result v1

    .line 1388
    aget-object v1, v9, v1

    .line 1389
    .line 1390
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1391
    .line 1392
    .line 1393
    sget-object v9, Ldr;->a:[I

    .line 1394
    .line 1395
    invoke-static {v1}, Lcr;->e(Landroid/graphics/ColorSpace$Named;)I

    .line 1396
    .line 1397
    .line 1398
    move-result v10

    .line 1399
    aget v10, v9, v10

    .line 1400
    .line 1401
    packed-switch v10, :pswitch_data_0

    .line 1402
    .line 1403
    .line 1404
    if-lt v4, v8, :cond_40

    .line 1405
    .line 1406
    invoke-static {v1}, Lcr;->e(Landroid/graphics/ColorSpace$Named;)I

    .line 1407
    .line 1408
    .line 1409
    move-result v1

    .line 1410
    aget v1, v9, v1

    .line 1411
    .line 1412
    const/16 v4, 0x11

    .line 1413
    .line 1414
    if-eq v1, v4, :cond_42

    .line 1415
    .line 1416
    const/16 v4, 0x12

    .line 1417
    .line 1418
    if-eq v1, v4, :cond_41

    .line 1419
    .line 1420
    :cond_40
    move-object v1, v5

    .line 1421
    goto :goto_25

    .line 1422
    :cond_41
    const-string v1, "BT2020_PQ"

    .line 1423
    .line 1424
    goto :goto_25

    .line 1425
    :cond_42
    const-string v1, "BT2020_HLG"

    .line 1426
    .line 1427
    goto :goto_25

    .line 1428
    :pswitch_0
    const-string v1, "CIE_LAB"

    .line 1429
    .line 1430
    goto :goto_25

    .line 1431
    :pswitch_1
    const-string v1, "CIE_XYZ"

    .line 1432
    .line 1433
    goto :goto_25

    .line 1434
    :pswitch_2
    const-string v1, "ACESCG"

    .line 1435
    .line 1436
    goto :goto_25

    .line 1437
    :pswitch_3
    const-string v1, "ACES"

    .line 1438
    .line 1439
    goto :goto_25

    .line 1440
    :pswitch_4
    const-string v1, "PRO_PHOTO_RGB"

    .line 1441
    .line 1442
    goto :goto_25

    .line 1443
    :pswitch_5
    const-string v1, "ADOBE_RGB"

    .line 1444
    .line 1445
    goto :goto_25

    .line 1446
    :pswitch_6
    const-string v1, "SMPTE_C"

    .line 1447
    .line 1448
    goto :goto_25

    .line 1449
    :pswitch_7
    const-string v1, "NTSC_1953"

    .line 1450
    .line 1451
    goto :goto_25

    .line 1452
    :pswitch_8
    const-string v1, "DISPLAY_P3"

    .line 1453
    .line 1454
    goto :goto_25

    .line 1455
    :pswitch_9
    const-string v1, "DCI_P3"

    .line 1456
    .line 1457
    goto :goto_25

    .line 1458
    :pswitch_a
    const-string v1, "BT2020"

    .line 1459
    .line 1460
    goto :goto_25

    .line 1461
    :pswitch_b
    const-string v1, "BT709"

    .line 1462
    .line 1463
    goto :goto_25

    .line 1464
    :pswitch_c
    const-string v1, "LINEAR_EXTENDED_SRGB"

    .line 1465
    .line 1466
    goto :goto_25

    .line 1467
    :pswitch_d
    const-string v1, "EXTENDED_SRGB"

    .line 1468
    .line 1469
    goto :goto_25

    .line 1470
    :pswitch_e
    const-string v1, "LINEAR_SRGB"

    .line 1471
    .line 1472
    goto :goto_25

    .line 1473
    :pswitch_f
    const-string v1, "SRGB"

    .line 1474
    .line 1475
    :goto_25
    move-object v13, v1

    .line 1476
    goto :goto_26

    .line 1477
    :cond_43
    move-object v13, v5

    .line 1478
    :goto_26
    iget-object v1, v0, Los;->c:Lou0;

    .line 1479
    .line 1480
    iget-object v1, v1, Lou0;->X:Ljava/lang/String;

    .line 1481
    .line 1482
    invoke-virtual {v2}, Ljava/util/LinkedHashMap;->keySet()Ljava/util/Set;

    .line 1483
    .line 1484
    .line 1485
    move-result-object v4

    .line 1486
    invoke-static {v4}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 1487
    .line 1488
    .line 1489
    move-result-object v4

    .line 1490
    invoke-virtual {v7}, Ljava/util/LinkedHashMap;->values()Ljava/util/Collection;

    .line 1491
    .line 1492
    .line 1493
    move-result-object v7

    .line 1494
    invoke-static {v7}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 1495
    .line 1496
    .line 1497
    move-result-object v7

    .line 1498
    invoke-virtual/range {v25 .. v25}, Ljava/util/ArrayList;->isEmpty()Z

    .line 1499
    .line 1500
    .line 1501
    move-result v8

    .line 1502
    if-eqz v8, :cond_44

    .line 1503
    .line 1504
    move-object v9, v5

    .line 1505
    goto :goto_27

    .line 1506
    :cond_44
    move-object/from16 v9, v25

    .line 1507
    .line 1508
    :goto_27
    iget-object v5, v0, Los;->a:Lpq;

    .line 1509
    .line 1510
    iget-object v0, v0, Los;->b:Lm30;

    .line 1511
    .line 1512
    const/4 v12, 0x2

    .line 1513
    new-array v8, v12, [Lfd2;

    .line 1514
    .line 1515
    const/16 v21, 0x0

    .line 1516
    .line 1517
    aput-object v5, v8, v21

    .line 1518
    .line 1519
    const/16 v19, 0x1

    .line 1520
    .line 1521
    aput-object v0, v8, v19

    .line 1522
    .line 1523
    invoke-static {v8}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 1524
    .line 1525
    .line 1526
    move-result-object v10

    .line 1527
    invoke-static/range {p4 .. p4}, Lq20;->h(Ljava/lang/Object;)Ljava/util/List;

    .line 1528
    .line 1529
    .line 1530
    move-result-object v11

    .line 1531
    new-instance v0, Ljs;

    .line 1532
    .line 1533
    move/from16 v8, p1

    .line 1534
    .line 1535
    move-object v5, v14

    .line 1536
    move-object/from16 v12, v29

    .line 1537
    .line 1538
    move-object v14, v2

    .line 1539
    move-object v2, v4

    .line 1540
    move-object v4, v9

    .line 1541
    move-object v9, v3

    .line 1542
    move-object v3, v7

    .line 1543
    move-object/from16 v7, v28

    .line 1544
    .line 1545
    invoke-direct/range {v0 .. v13}, Ljs;-><init>(Ljava/lang/String;Ljava/util/List;Ljava/util/List;Ljava/util/ArrayList;Lwv;ILjava/util/LinkedHashMap;ILxo1;Ljava/util/List;Ljava/util/List;Lls;Ljava/lang/String;)V

    .line 1546
    .line 1547
    .line 1548
    new-instance v1, Lx11;

    .line 1549
    .line 1550
    invoke-static {v14}, Lfp1;->k(Ljava/util/LinkedHashMap;)Ljava/util/Map;

    .line 1551
    .line 1552
    .line 1553
    move-result-object v2

    .line 1554
    invoke-direct {v1, v0, v2}, Lx11;-><init>(Ljs;Ljava/util/Map;)V

    .line 1555
    .line 1556
    .line 1557
    return-object v1

    .line 1558
    nop

    .line 1559
    :pswitch_data_0
    .packed-switch 0x1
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
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final toString()Ljava/lang/String;
    .locals 2

    .line 1
    iget-object p0, p0, Los;->c:Lou0;

    .line 2
    .line 3
    iget-object p0, p0, Lou0;->X:Ljava/lang/String;

    .line 4
    .line 5
    invoke-static {p0}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    const-string v0, "CameraGraphConfigProvider<"

    .line 10
    .line 11
    const-string v1, ">"

    .line 12
    .line 13
    invoke-static {v0, p0, v1}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method
