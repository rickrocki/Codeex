.class public final Ls22;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljr2;


# instance fields
.field public final a:Landroid/content/Context;

.field public final b:Ltc1;

.field public final c:Ljy2;


# direct methods
.method public constructor <init>(Landroid/content/Context;Leo2;)V
    .locals 26

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    sget-object v1, Lwc1;->q:Lwc1;

    .line 4
    .line 5
    const-string v2, "ImagePipelineFactory was not initialized!"

    .line 6
    .line 7
    invoke-static {v1, v2}, Llv3;->e(Ljava/lang/Object;Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    move-object/from16 v2, p1

    .line 14
    .line 15
    iput-object v2, v0, Ls22;->a:Landroid/content/Context;

    .line 16
    .line 17
    invoke-virtual {v1}, Lwc1;->c()Ltc1;

    .line 18
    .line 19
    .line 20
    move-result-object v3

    .line 21
    iput-object v3, v0, Ls22;->b:Ltc1;

    .line 22
    .line 23
    new-instance v3, Ljy2;

    .line 24
    .line 25
    invoke-direct {v3}, Ljava/lang/Object;-><init>()V

    .line 26
    .line 27
    .line 28
    iput-object v3, v0, Ls22;->c:Ljy2;

    .line 29
    .line 30
    invoke-virtual {v2}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 31
    .line 32
    .line 33
    move-result-object v2

    .line 34
    const-class v4, Lcd0;

    .line 35
    .line 36
    monitor-enter v4

    .line 37
    :try_start_0
    sget-object v5, Lcd0;->b0:Lcd0;

    .line 38
    .line 39
    if-nez v5, :cond_0

    .line 40
    .line 41
    new-instance v5, Lcd0;

    .line 42
    .line 43
    invoke-direct {v5}, Lcd0;-><init>()V

    .line 44
    .line 45
    .line 46
    sput-object v5, Lcd0;->b0:Lcd0;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 47
    .line 48
    :cond_0
    monitor-exit v4

    .line 49
    iget-object v4, v1, Lwc1;->b:Lvc1;

    .line 50
    .line 51
    iget-object v6, v1, Lwc1;->p:Lcom/facebook/fresco/animation/factory/AnimatedFactoryV2Impl;

    .line 52
    .line 53
    const/4 v7, 0x1

    .line 54
    if-nez v6, :cond_2

    .line 55
    .line 56
    invoke-virtual {v1}, Lwc1;->d()Ly22;

    .line 57
    .line 58
    .line 59
    move-result-object v8

    .line 60
    iget-object v9, v4, Lvc1;->g:Lpe;

    .line 61
    .line 62
    iget-object v4, v4, Lvc1;->t:Lmm;

    .line 63
    .line 64
    invoke-virtual {v1}, Lwc1;->a()Lw70;

    .line 65
    .line 66
    .line 67
    move-result-object v10

    .line 68
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 69
    .line 70
    .line 71
    sget-boolean v4, Lzj3;->a:Z

    .line 72
    .line 73
    if-nez v4, :cond_1

    .line 74
    .line 75
    :try_start_1
    const-class v4, Lcom/facebook/fresco/animation/factory/AnimatedFactoryV2Impl;

    .line 76
    .line 77
    const-class v20, Ltx0;

    .line 78
    .line 79
    const-class v22, Lp6;

    .line 80
    .line 81
    const-class v11, Ly22;

    .line 82
    .line 83
    const-class v12, Lko0;

    .line 84
    .line 85
    const-class v13, Lw70;

    .line 86
    .line 87
    sget-object v14, Ljava/lang/Boolean;->TYPE:Ljava/lang/Class;

    .line 88
    .line 89
    sget-object v16, Ljava/lang/Integer;->TYPE:Ljava/lang/Class;

    .line 90
    .line 91
    const-class v18, Lck2;

    .line 92
    .line 93
    move-object v15, v14

    .line 94
    move-object/from16 v17, v16

    .line 95
    .line 96
    move-object/from16 v19, v14

    .line 97
    .line 98
    move-object/from16 v21, v14

    .line 99
    .line 100
    move-object/from16 v23, v14

    .line 101
    .line 102
    move-object/from16 v24, v14

    .line 103
    .line 104
    filled-new-array/range {v11 .. v24}, [Ljava/lang/Class;

    .line 105
    .line 106
    .line 107
    move-result-object v6

    .line 108
    invoke-virtual {v4, v6}, Ljava/lang/Class;->getConstructor([Ljava/lang/Class;)Ljava/lang/reflect/Constructor;

    .line 109
    .line 110
    .line 111
    move-result-object v4

    .line 112
    sget-object v11, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 113
    .line 114
    const/16 v6, 0x1e

    .line 115
    .line 116
    invoke-static {v6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 117
    .line 118
    .line 119
    move-result-object v13

    .line 120
    const/16 v6, 0x3e8

    .line 121
    .line 122
    invoke-static {v6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 123
    .line 124
    .line 125
    move-result-object v14

    .line 126
    const/16 v17, 0x0

    .line 127
    .line 128
    const/16 v19, 0x0

    .line 129
    .line 130
    const/4 v15, 0x0

    .line 131
    move-object v12, v11

    .line 132
    move-object/from16 v16, v11

    .line 133
    .line 134
    move-object/from16 v18, v11

    .line 135
    .line 136
    move-object/from16 v20, v11

    .line 137
    .line 138
    move-object/from16 v21, v11

    .line 139
    .line 140
    filled-new-array/range {v8 .. v21}, [Ljava/lang/Object;

    .line 141
    .line 142
    .line 143
    move-result-object v6

    .line 144
    invoke-virtual {v4, v6}, Ljava/lang/reflect/Constructor;->newInstance([Ljava/lang/Object;)Ljava/lang/Object;

    .line 145
    .line 146
    .line 147
    move-result-object v4

    .line 148
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 149
    .line 150
    .line 151
    check-cast v4, Lcom/facebook/fresco/animation/factory/AnimatedFactoryV2Impl;

    .line 152
    .line 153
    sput-object v4, Lzj3;->b:Lcom/facebook/fresco/animation/factory/AnimatedFactoryV2Impl;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 154
    .line 155
    :catchall_0
    sget-object v4, Lzj3;->b:Lcom/facebook/fresco/animation/factory/AnimatedFactoryV2Impl;

    .line 156
    .line 157
    if-eqz v4, :cond_1

    .line 158
    .line 159
    sput-boolean v7, Lzj3;->a:Z

    .line 160
    .line 161
    :cond_1
    sget-object v6, Lzj3;->b:Lcom/facebook/fresco/animation/factory/AnimatedFactoryV2Impl;

    .line 162
    .line 163
    iput-object v6, v1, Lwc1;->p:Lcom/facebook/fresco/animation/factory/AnimatedFactoryV2Impl;

    .line 164
    .line 165
    :cond_2
    if-nez v6, :cond_3

    .line 166
    .line 167
    const/4 v8, 0x0

    .line 168
    goto/16 :goto_0

    .line 169
    .line 170
    :cond_3
    iget-object v8, v6, Lcom/facebook/fresco/animation/factory/AnimatedFactoryV2Impl;->n:Liw1;

    .line 171
    .line 172
    if-nez v8, :cond_7

    .line 173
    .line 174
    new-instance v8, Lo6;

    .line 175
    .line 176
    const/4 v9, 0x0

    .line 177
    invoke-direct {v8, v9}, Lo6;-><init>(B)V

    .line 178
    .line 179
    .line 180
    iget-object v9, v6, Lcom/facebook/fresco/animation/factory/AnimatedFactoryV2Impl;->h:Lck2;

    .line 181
    .line 182
    if-nez v9, :cond_4

    .line 183
    .line 184
    new-instance v9, Lgc0;

    .line 185
    .line 186
    iget-object v10, v6, Lcom/facebook/fresco/animation/factory/AnimatedFactoryV2Impl;->b:Lko0;

    .line 187
    .line 188
    check-cast v10, Lpe;

    .line 189
    .line 190
    iget-object v10, v10, Lpe;->X:Ljava/lang/Object;

    .line 191
    .line 192
    check-cast v10, Ljava/util/concurrent/ExecutorService;

    .line 193
    .line 194
    invoke-direct {v9, v10}, Lgc0;-><init>(Ljava/util/concurrent/ExecutorService;)V

    .line 195
    .line 196
    .line 197
    :cond_4
    move-object v12, v9

    .line 198
    new-instance v9, Lo6;

    .line 199
    .line 200
    invoke-direct {v9, v7}, Lo6;-><init>(B)V

    .line 201
    .line 202
    .line 203
    move-object/from16 v17, v9

    .line 204
    .line 205
    new-instance v9, Liw1;

    .line 206
    .line 207
    iget-object v7, v6, Lcom/facebook/fresco/animation/factory/AnimatedFactoryV2Impl;->m:Lfw1;

    .line 208
    .line 209
    if-nez v7, :cond_5

    .line 210
    .line 211
    new-instance v7, Lfw1;

    .line 212
    .line 213
    invoke-direct {v7}, Ljava/lang/Object;-><init>()V

    .line 214
    .line 215
    .line 216
    iput-object v7, v6, Lcom/facebook/fresco/animation/factory/AnimatedFactoryV2Impl;->m:Lfw1;

    .line 217
    .line 218
    :cond_5
    move-object v10, v7

    .line 219
    sget-object v7, Lg13;->X:Lg13;

    .line 220
    .line 221
    if-nez v7, :cond_6

    .line 222
    .line 223
    new-instance v7, Lg13;

    .line 224
    .line 225
    invoke-direct {v7}, Lg13;-><init>()V

    .line 226
    .line 227
    .line 228
    sput-object v7, Lg13;->X:Lg13;

    .line 229
    .line 230
    :cond_6
    move-object v11, v7

    .line 231
    invoke-static {}, Lcom/facebook/common/time/RealtimeSinceBootClock;->get()Lcom/facebook/common/time/RealtimeSinceBootClock;

    .line 232
    .line 233
    .line 234
    move-result-object v13

    .line 235
    invoke-virtual {v13}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 236
    .line 237
    .line 238
    iget-object v14, v6, Lcom/facebook/fresco/animation/factory/AnimatedFactoryV2Impl;->a:Ly22;

    .line 239
    .line 240
    iget-object v15, v6, Lcom/facebook/fresco/animation/factory/AnimatedFactoryV2Impl;->c:Lw70;

    .line 241
    .line 242
    iget-boolean v7, v6, Lcom/facebook/fresco/animation/factory/AnimatedFactoryV2Impl;->e:Z

    .line 243
    .line 244
    invoke-static {v7}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 245
    .line 246
    .line 247
    move-result-object v7

    .line 248
    new-instance v4, Lhb0;

    .line 249
    .line 250
    move-object/from16 v16, v8

    .line 251
    .line 252
    const/4 v8, 0x2

    .line 253
    invoke-direct {v4, v7, v8}, Lhb0;-><init>(Ljava/lang/Object;B)V

    .line 254
    .line 255
    .line 256
    iget-boolean v7, v6, Lcom/facebook/fresco/animation/factory/AnimatedFactoryV2Impl;->d:Z

    .line 257
    .line 258
    invoke-static {v7}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 259
    .line 260
    .line 261
    move-result-object v7

    .line 262
    move-object/from16 v18, v4

    .line 263
    .line 264
    new-instance v4, Lhb0;

    .line 265
    .line 266
    invoke-direct {v4, v7, v8}, Lhb0;-><init>(Ljava/lang/Object;B)V

    .line 267
    .line 268
    .line 269
    iget v7, v6, Lcom/facebook/fresco/animation/factory/AnimatedFactoryV2Impl;->f:I

    .line 270
    .line 271
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 272
    .line 273
    .line 274
    move-result-object v7

    .line 275
    move-object/from16 v19, v4

    .line 276
    .line 277
    new-instance v4, Lhb0;

    .line 278
    .line 279
    invoke-direct {v4, v7, v8}, Lhb0;-><init>(Ljava/lang/Object;B)V

    .line 280
    .line 281
    .line 282
    iget v7, v6, Lcom/facebook/fresco/animation/factory/AnimatedFactoryV2Impl;->g:I

    .line 283
    .line 284
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 285
    .line 286
    .line 287
    move-result-object v7

    .line 288
    move-object/from16 v20, v4

    .line 289
    .line 290
    new-instance v4, Lhb0;

    .line 291
    .line 292
    invoke-direct {v4, v7, v8}, Lhb0;-><init>(Ljava/lang/Object;B)V

    .line 293
    .line 294
    .line 295
    iget-boolean v7, v6, Lcom/facebook/fresco/animation/factory/AnimatedFactoryV2Impl;->i:Z

    .line 296
    .line 297
    iget-boolean v8, v6, Lcom/facebook/fresco/animation/factory/AnimatedFactoryV2Impl;->j:Z

    .line 298
    .line 299
    move-object/from16 v21, v4

    .line 300
    .line 301
    iget-boolean v4, v6, Lcom/facebook/fresco/animation/factory/AnimatedFactoryV2Impl;->k:Z

    .line 302
    .line 303
    move/from16 v24, v4

    .line 304
    .line 305
    iget-boolean v4, v6, Lcom/facebook/fresco/animation/factory/AnimatedFactoryV2Impl;->l:Z

    .line 306
    .line 307
    move/from16 v25, v4

    .line 308
    .line 309
    move/from16 v22, v7

    .line 310
    .line 311
    move/from16 v23, v8

    .line 312
    .line 313
    invoke-direct/range {v9 .. v25}, Liw1;-><init>(Lfw1;Lg13;Lck2;Lcom/facebook/common/time/RealtimeSinceBootClock;Ly22;Lw70;Lo6;Lo6;Lhb0;Lhb0;Lhb0;Lhb0;ZZZZ)V

    .line 314
    .line 315
    .line 316
    iput-object v9, v6, Lcom/facebook/fresco/animation/factory/AnimatedFactoryV2Impl;->n:Liw1;

    .line 317
    .line 318
    move-object v8, v9

    .line 319
    :cond_7
    :goto_0
    iget-object v1, v1, Lwc1;->b:Lvc1;

    .line 320
    .line 321
    iget-object v1, v1, Lvc1;->t:Lmm;

    .line 322
    .line 323
    iget-boolean v1, v1, Lmm;->a:Z

    .line 324
    .line 325
    if-eqz v1, :cond_8

    .line 326
    .line 327
    new-instance v4, Ljb0;

    .line 328
    .line 329
    const/16 v1, 0x18

    .line 330
    .line 331
    invoke-direct {v4, v1}, Ljb0;-><init>(B)V

    .line 332
    .line 333
    .line 334
    goto :goto_1

    .line 335
    :cond_8
    const/4 v4, 0x0

    .line 336
    :goto_1
    sget-object v1, Lg13;->X:Lg13;

    .line 337
    .line 338
    if-nez v1, :cond_9

    .line 339
    .line 340
    new-instance v1, Lg13;

    .line 341
    .line 342
    invoke-direct {v1}, Lg13;-><init>()V

    .line 343
    .line 344
    .line 345
    sput-object v1, Lg13;->X:Lg13;

    .line 346
    .line 347
    :cond_9
    iget-object v0, v0, Ls22;->b:Ltc1;

    .line 348
    .line 349
    iget-object v0, v0, Ltc1;->e:Ljq1;

    .line 350
    .line 351
    move-object/from16 v6, p2

    .line 352
    .line 353
    iget-object v6, v6, Leo2;->X:Ljava/lang/Object;

    .line 354
    .line 355
    check-cast v6, Lhb0;

    .line 356
    .line 357
    iput-object v2, v3, Ljy2;->W:Ljava/lang/Object;

    .line 358
    .line 359
    iput-object v5, v3, Ljy2;->X:Ljava/lang/Object;

    .line 360
    .line 361
    iput-object v8, v3, Ljy2;->Y:Ljava/lang/Object;

    .line 362
    .line 363
    iput-object v4, v3, Ljy2;->Z:Ljava/lang/Object;

    .line 364
    .line 365
    iput-object v1, v3, Ljy2;->a0:Ljava/lang/Object;

    .line 366
    .line 367
    iput-object v0, v3, Ljy2;->b0:Ljava/lang/Object;

    .line 368
    .line 369
    iput-object v6, v3, Ljy2;->c0:Ljava/lang/Object;

    .line 370
    .line 371
    return-void

    .line 372
    :goto_2
    :try_start_2
    monitor-exit v4
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 373
    throw v0

    .line 374
    :catchall_1
    move-exception v0

    .line 375
    goto :goto_2
.end method


# virtual methods
.method public final get()Ljava/lang/Object;
    .locals 3

    .line 1
    new-instance v0, Lr22;

    .line 2
    .line 3
    iget-object v1, p0, Ls22;->c:Ljy2;

    .line 4
    .line 5
    iget-object v2, p0, Ls22;->b:Ltc1;

    .line 6
    .line 7
    iget-object p0, p0, Ls22;->a:Landroid/content/Context;

    .line 8
    .line 9
    invoke-direct {v0, p0, v1, v2}, Lr22;-><init>(Landroid/content/Context;Ljy2;Ltc1;)V

    .line 10
    .line 11
    .line 12
    return-object v0
.end method
