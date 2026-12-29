.class public final Ln73;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lp73;


# instance fields
.field public final synthetic W:Landroid/view/View;

.field public final synthetic X:Ljava/util/concurrent/atomic/AtomicReference;

.field public final synthetic Y:Ljava/util/concurrent/atomic/AtomicReference;

.field public final synthetic Z:Ljava/util/concurrent/atomic/AtomicReference;

.field public final synthetic a0:Ljava/util/concurrent/atomic/AtomicReference;

.field public final synthetic b0:Ljava/util/concurrent/atomic/AtomicReference;

.field public final synthetic c0:Ljava/util/concurrent/atomic/AtomicReference;

.field public final synthetic d0:Ljava/util/concurrent/atomic/AtomicBoolean;

.field public final synthetic e0:Ls73;


# direct methods
.method public constructor <init>(Ls73;Landroid/view/View;Ljava/util/concurrent/atomic/AtomicReference;Ljava/util/concurrent/atomic/AtomicReference;Ljava/util/concurrent/atomic/AtomicReference;Ljava/util/concurrent/atomic/AtomicReference;Ljava/util/concurrent/atomic/AtomicReference;Ljava/util/concurrent/atomic/AtomicReference;Ljava/util/concurrent/atomic/AtomicBoolean;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Ln73;->e0:Ls73;

    .line 5
    .line 6
    iput-object p2, p0, Ln73;->W:Landroid/view/View;

    .line 7
    .line 8
    iput-object p3, p0, Ln73;->X:Ljava/util/concurrent/atomic/AtomicReference;

    .line 9
    .line 10
    iput-object p4, p0, Ln73;->Y:Ljava/util/concurrent/atomic/AtomicReference;

    .line 11
    .line 12
    iput-object p5, p0, Ln73;->Z:Ljava/util/concurrent/atomic/AtomicReference;

    .line 13
    .line 14
    iput-object p6, p0, Ln73;->a0:Ljava/util/concurrent/atomic/AtomicReference;

    .line 15
    .line 16
    iput-object p7, p0, Ln73;->b0:Ljava/util/concurrent/atomic/AtomicReference;

    .line 17
    .line 18
    iput-object p8, p0, Ln73;->c0:Ljava/util/concurrent/atomic/AtomicReference;

    .line 19
    .line 20
    iput-object p9, p0, Ln73;->d0:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 21
    .line 22
    return-void
.end method


# virtual methods
.method public final a(Ljava/util/concurrent/atomic/AtomicBoolean;)V
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-object v1, v0, Ln73;->e0:Ls73;

    .line 4
    .line 5
    iget-object v1, v1, Ls73;->j:Ljava/lang/Boolean;

    .line 6
    .line 7
    iget-object v2, v0, Ln73;->Z:Ljava/util/concurrent/atomic/AtomicReference;

    .line 8
    .line 9
    iget-object v3, v0, Ln73;->d0:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 10
    .line 11
    iget-object v4, v0, Ln73;->W:Landroid/view/View;

    .line 12
    .line 13
    const-string v5, "snapshotContentContainer requested but ref is not a ScrollView (got "

    .line 14
    .line 15
    const/4 v6, 0x1

    .line 16
    :try_start_0
    invoke-virtual/range {p1 .. p1}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 17
    .line 18
    .line 19
    move-result v8
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_5

    .line 20
    if-eqz v8, :cond_0

    .line 21
    .line 22
    invoke-virtual {v3, v6}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 23
    .line 24
    .line 25
    invoke-virtual/range {p1 .. p1}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 26
    .line 27
    .line 28
    return-void

    .line 29
    :cond_0
    :try_start_1
    invoke-virtual {v4}, Landroid/view/View;->getWidth()I

    .line 30
    .line 31
    .line 32
    move-result v8

    .line 33
    invoke-virtual {v4}, Landroid/view/View;->getHeight()I

    .line 34
    .line 35
    .line 36
    move-result v9

    .line 37
    if-lez v8, :cond_13

    .line 38
    .line 39
    if-lez v9, :cond_13

    .line 40
    .line 41
    new-instance v10, Ljava/util/ArrayList;

    .line 42
    .line 43
    invoke-direct {v10}, Ljava/util/ArrayList;-><init>()V

    .line 44
    .line 45
    .line 46
    invoke-virtual {v1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 47
    .line 48
    .line 49
    move-result v11
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_5

    .line 50
    if-eqz v11, :cond_1

    .line 51
    .line 52
    :try_start_2
    instance-of v11, v4, Landroid/widget/ScrollView;

    .line 53
    .line 54
    if-eqz v11, :cond_1

    .line 55
    .line 56
    move-object v11, v4

    .line 57
    check-cast v11, Landroid/widget/ScrollView;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 58
    .line 59
    goto :goto_0

    .line 60
    :cond_1
    const/4 v11, 0x0

    .line 61
    :goto_0
    :try_start_3
    invoke-virtual {v1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 62
    .line 63
    .line 64
    move-result v1
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_5

    .line 65
    if-eqz v1, :cond_2

    .line 66
    .line 67
    if-nez v11, :cond_2

    .line 68
    .line 69
    :try_start_4
    sget-object v1, Ls73;->n:Lra0;

    .line 70
    .line 71
    const-string v1, "s73"

    .line 72
    .line 73
    new-instance v12, Ljava/lang/StringBuilder;

    .line 74
    .line 75
    invoke-direct {v12, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 76
    .line 77
    .line 78
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 79
    .line 80
    .line 81
    move-result-object v5

    .line 82
    invoke-virtual {v5}, Ljava/lang/Class;->getName()Ljava/lang/String;

    .line 83
    .line 84
    .line 85
    move-result-object v5

    .line 86
    invoke-virtual {v12, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 87
    .line 88
    .line 89
    const-string v5, "); capturing the visible bounds instead."

    .line 90
    .line 91
    invoke-virtual {v12, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 92
    .line 93
    .line 94
    invoke-virtual {v12}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 95
    .line 96
    .line 97
    move-result-object v5

    .line 98
    invoke-static {v1, v5}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 99
    .line 100
    .line 101
    goto :goto_3

    .line 102
    :goto_1
    move v1, v6

    .line 103
    :goto_2
    const/4 v5, 0x0

    .line 104
    goto/16 :goto_e

    .line 105
    .line 106
    :cond_2
    :goto_3
    const/4 v1, 0x0

    .line 107
    if-eqz v11, :cond_4

    .line 108
    .line 109
    move v5, v1

    .line 110
    move v12, v5

    .line 111
    :goto_4
    invoke-virtual {v11}, Landroid/view/ViewGroup;->getChildCount()I

    .line 112
    .line 113
    .line 114
    move-result v13

    .line 115
    if-ge v5, v13, :cond_3

    .line 116
    .line 117
    invoke-virtual {v11, v5}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 118
    .line 119
    .line 120
    move-result-object v13

    .line 121
    invoke-virtual {v13}, Landroid/view/View;->getHeight()I

    .line 122
    .line 123
    .line 124
    move-result v13
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 125
    add-int/2addr v12, v13

    .line 126
    add-int/lit8 v5, v5, 0x1

    .line 127
    .line 128
    goto :goto_4

    .line 129
    :cond_3
    if-lez v12, :cond_4

    .line 130
    .line 131
    goto :goto_5

    .line 132
    :catchall_0
    move-exception v0

    .line 133
    goto :goto_1

    .line 134
    :cond_4
    move v12, v9

    .line 135
    :goto_5
    :try_start_5
    iget-object v5, v0, Ln73;->X:Ljava/util/concurrent/atomic/AtomicReference;

    .line 136
    .line 137
    new-instance v13, Landroid/graphics/Point;

    .line 138
    .line 139
    invoke-direct {v13, v8, v12}, Landroid/graphics/Point;-><init>(II)V

    .line 140
    .line 141
    .line 142
    invoke-virtual {v5, v13}, Ljava/util/concurrent/atomic/AtomicReference;->set(Ljava/lang/Object;)V

    .line 143
    .line 144
    .line 145
    invoke-static {v8, v12}, Ls73;->j(II)Landroid/graphics/Bitmap;

    .line 146
    .line 147
    .line 148
    move-result-object v5
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_5

    .line 149
    :try_start_6
    iget-object v13, v0, Ln73;->Y:Ljava/util/concurrent/atomic/AtomicReference;

    .line 150
    .line 151
    invoke-virtual {v13, v5}, Ljava/util/concurrent/atomic/AtomicReference;->set(Ljava/lang/Object;)V

    .line 152
    .line 153
    .line 154
    invoke-virtual {v2, v5}, Ljava/util/concurrent/atomic/AtomicReference;->set(Ljava/lang/Object;)V

    .line 155
    .line 156
    .line 157
    new-instance v13, Landroid/graphics/Canvas;

    .line 158
    .line 159
    invoke-direct {v13, v5}, Landroid/graphics/Canvas;-><init>(Landroid/graphics/Bitmap;)V

    .line 160
    .line 161
    .line 162
    iget-object v14, v0, Ln73;->a0:Ljava/util/concurrent/atomic/AtomicReference;

    .line 163
    .line 164
    invoke-virtual {v14, v13}, Ljava/util/concurrent/atomic/AtomicReference;->set(Ljava/lang/Object;)V
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_4

    .line 165
    .line 166
    .line 167
    if-eqz v11, :cond_5

    .line 168
    .line 169
    :try_start_7
    invoke-virtual {v11}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    .line 170
    .line 171
    .line 172
    move-result-object v14

    .line 173
    goto :goto_6

    .line 174
    :cond_5
    const/4 v14, 0x0

    .line 175
    :goto_6
    if-eqz v14, :cond_6

    .line 176
    .line 177
    iget v15, v14, Landroid/view/ViewGroup$LayoutParams;->width:I
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_1

    .line 178
    .line 179
    goto :goto_7

    .line 180
    :catchall_1
    move-exception v0

    .line 181
    move v1, v6

    .line 182
    goto/16 :goto_e

    .line 183
    .line 184
    :cond_6
    move v15, v1

    .line 185
    :goto_7
    if-eqz v14, :cond_7

    .line 186
    .line 187
    :try_start_8
    iget v6, v14, Landroid/view/ViewGroup$LayoutParams;->height:I

    .line 188
    .line 189
    goto :goto_8

    .line 190
    :cond_7
    move v6, v1

    .line 191
    :goto_8
    if-eqz v11, :cond_8

    .line 192
    .line 193
    invoke-virtual {v11}, Landroid/view/View;->getScrollX()I

    .line 194
    .line 195
    .line 196
    move-result v16

    .line 197
    move/from16 v17, v16

    .line 198
    .line 199
    goto :goto_9

    .line 200
    :cond_8
    move/from16 v17, v1

    .line 201
    .line 202
    :goto_9
    if-eqz v11, :cond_9

    .line 203
    .line 204
    invoke-virtual {v11}, Landroid/view/View;->getScrollY()I

    .line 205
    .line 206
    .line 207
    move-result v16
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_4

    .line 208
    move/from16 v18, v16

    .line 209
    .line 210
    goto :goto_a

    .line 211
    :cond_9
    move/from16 v18, v1

    .line 212
    .line 213
    :goto_a
    if-eqz v11, :cond_b

    .line 214
    .line 215
    if-eqz v14, :cond_a

    .line 216
    .line 217
    :try_start_9
    iput v8, v14, Landroid/view/ViewGroup$LayoutParams;->width:I

    .line 218
    .line 219
    iput v12, v14, Landroid/view/ViewGroup$LayoutParams;->height:I

    .line 220
    .line 221
    invoke-virtual {v11, v14}, Landroid/view/View;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 222
    .line 223
    .line 224
    :cond_a
    invoke-virtual {v11, v1, v1}, Landroid/widget/ScrollView;->scrollTo(II)V

    .line 225
    .line 226
    .line 227
    invoke-static {v11, v8, v12}, Ls73;->i(Landroid/widget/ScrollView;II)V

    .line 228
    .line 229
    .line 230
    :cond_b
    new-instance v12, Ljava/util/ArrayList;

    .line 231
    .line 232
    invoke-direct {v12}, Ljava/util/ArrayList;-><init>()V

    .line 233
    .line 234
    .line 235
    new-instance v1, Ljava/util/HashSet;

    .line 236
    .line 237
    invoke-direct {v1}, Ljava/util/HashSet;-><init>()V

    .line 238
    .line 239
    .line 240
    invoke-static {v4, v4, v12, v1}, Ls73;->d(Landroid/view/View;Landroid/view/View;Ljava/util/ArrayList;Ljava/util/HashSet;)V

    .line 241
    .line 242
    .line 243
    iget-object v7, v0, Ln73;->b0:Ljava/util/concurrent/atomic/AtomicReference;

    .line 244
    .line 245
    invoke-virtual {v7, v12}, Ljava/util/concurrent/atomic/AtomicReference;->set(Ljava/lang/Object;)V

    .line 246
    .line 247
    .line 248
    iget-object v0, v0, Ln73;->c0:Ljava/util/concurrent/atomic/AtomicReference;

    .line 249
    .line 250
    invoke-virtual {v0, v1}, Ljava/util/concurrent/atomic/AtomicReference;->set(Ljava/lang/Object;)V

    .line 251
    .line 252
    .line 253
    invoke-static {v4, v10}, Ls73;->l(Landroid/view/View;Ljava/util/ArrayList;)V

    .line 254
    .line 255
    .line 256
    invoke-virtual {v4, v13}, Landroid/view/View;->draw(Landroid/graphics/Canvas;)V
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_2

    .line 257
    .line 258
    .line 259
    :try_start_a
    invoke-virtual {v10}, Ljava/util/ArrayList;->size()I

    .line 260
    .line 261
    .line 262
    move-result v0

    .line 263
    const/4 v1, 0x0

    .line 264
    :goto_b
    if-ge v1, v0, :cond_c

    .line 265
    .line 266
    invoke-virtual {v10, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 267
    .line 268
    .line 269
    move-result-object v4

    .line 270
    add-int/lit8 v1, v1, 0x1

    .line 271
    .line 272
    check-cast v4, Landroid/view/View;

    .line 273
    .line 274
    const/4 v7, 0x0

    .line 275
    const/4 v12, 0x0

    .line 276
    invoke-virtual {v4, v7, v12}, Landroid/view/View;->setLayerType(ILandroid/graphics/Paint;)V

    .line 277
    .line 278
    .line 279
    goto :goto_b

    .line 280
    :cond_c
    if-eqz v11, :cond_e

    .line 281
    .line 282
    if-eqz v14, :cond_d

    .line 283
    .line 284
    iput v15, v14, Landroid/view/ViewGroup$LayoutParams;->width:I

    .line 285
    .line 286
    iput v6, v14, Landroid/view/ViewGroup$LayoutParams;->height:I

    .line 287
    .line 288
    invoke-virtual {v11, v14}, Landroid/view/View;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 289
    .line 290
    .line 291
    :cond_d
    invoke-static {v11, v8, v9}, Ls73;->i(Landroid/widget/ScrollView;II)V

    .line 292
    .line 293
    .line 294
    move/from16 v1, v17

    .line 295
    .line 296
    move/from16 v4, v18

    .line 297
    .line 298
    invoke-virtual {v11, v1, v4}, Landroid/widget/ScrollView;->scrollTo(II)V
    :try_end_a
    .catchall {:try_start_a .. :try_end_a} :catchall_4

    .line 299
    .line 300
    .line 301
    :cond_e
    const/4 v1, 0x1

    .line 302
    invoke-virtual {v3, v1}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 303
    .line 304
    .line 305
    invoke-virtual/range {p1 .. p1}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 306
    .line 307
    .line 308
    move-result v0

    .line 309
    if-eqz v0, :cond_f

    .line 310
    .line 311
    if-eqz v5, :cond_f

    .line 312
    .line 313
    const/4 v12, 0x0

    .line 314
    invoke-virtual {v2, v12}, Ljava/util/concurrent/atomic/AtomicReference;->getAndSet(Ljava/lang/Object;)Ljava/lang/Object;

    .line 315
    .line 316
    .line 317
    move-result-object v0

    .line 318
    check-cast v0, Landroid/graphics/Bitmap;

    .line 319
    .line 320
    if-eqz v0, :cond_f

    .line 321
    .line 322
    invoke-static {v0}, Ls73;->m(Landroid/graphics/Bitmap;)V

    .line 323
    .line 324
    .line 325
    :cond_f
    return-void

    .line 326
    :catchall_2
    move-exception v0

    .line 327
    move/from16 v1, v17

    .line 328
    .line 329
    move/from16 v4, v18

    .line 330
    .line 331
    :try_start_b
    invoke-virtual {v10}, Ljava/util/ArrayList;->size()I

    .line 332
    .line 333
    .line 334
    move-result v7

    .line 335
    const/4 v12, 0x0

    .line 336
    :goto_c
    if-ge v12, v7, :cond_10

    .line 337
    .line 338
    invoke-virtual {v10, v12}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 339
    .line 340
    .line 341
    move-result-object v13

    .line 342
    add-int/lit8 v12, v12, 0x1

    .line 343
    .line 344
    check-cast v13, Landroid/view/View;
    :try_end_b
    .catchall {:try_start_b .. :try_end_b} :catchall_4

    .line 345
    .line 346
    move-object/from16 v17, v5

    .line 347
    .line 348
    move/from16 p0, v7

    .line 349
    .line 350
    const/4 v5, 0x0

    .line 351
    const/4 v7, 0x0

    .line 352
    :try_start_c
    invoke-virtual {v13, v5, v7}, Landroid/view/View;->setLayerType(ILandroid/graphics/Paint;)V

    .line 353
    .line 354
    .line 355
    move/from16 v7, p0

    .line 356
    .line 357
    move-object/from16 v5, v17

    .line 358
    .line 359
    goto :goto_c

    .line 360
    :cond_10
    move-object/from16 v17, v5

    .line 361
    .line 362
    if-eqz v11, :cond_12

    .line 363
    .line 364
    if-eqz v14, :cond_11

    .line 365
    .line 366
    iput v15, v14, Landroid/view/ViewGroup$LayoutParams;->width:I

    .line 367
    .line 368
    iput v6, v14, Landroid/view/ViewGroup$LayoutParams;->height:I

    .line 369
    .line 370
    invoke-virtual {v11, v14}, Landroid/view/View;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 371
    .line 372
    .line 373
    :cond_11
    invoke-static {v11, v8, v9}, Ls73;->i(Landroid/widget/ScrollView;II)V

    .line 374
    .line 375
    .line 376
    invoke-virtual {v11, v1, v4}, Landroid/widget/ScrollView;->scrollTo(II)V

    .line 377
    .line 378
    .line 379
    :cond_12
    throw v0
    :try_end_c
    .catchall {:try_start_c .. :try_end_c} :catchall_3

    .line 380
    :catchall_3
    move-exception v0

    .line 381
    move-object/from16 v5, v17

    .line 382
    .line 383
    :goto_d
    const/4 v1, 0x1

    .line 384
    goto :goto_e

    .line 385
    :catchall_4
    move-exception v0

    .line 386
    goto :goto_d

    .line 387
    :cond_13
    :try_start_d
    new-instance v0, Ljava/lang/RuntimeException;

    .line 388
    .line 389
    const-string v1, "Impossible to snapshot the view: view is invalid"

    .line 390
    .line 391
    invoke-direct {v0, v1}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;)V

    .line 392
    .line 393
    .line 394
    throw v0
    :try_end_d
    .catchall {:try_start_d .. :try_end_d} :catchall_5

    .line 395
    :catchall_5
    move-exception v0

    .line 396
    const/4 v1, 0x1

    .line 397
    goto/16 :goto_2

    .line 398
    .line 399
    :goto_e
    invoke-virtual {v3, v1}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 400
    .line 401
    .line 402
    invoke-virtual/range {p1 .. p1}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 403
    .line 404
    .line 405
    move-result v1

    .line 406
    if-eqz v1, :cond_14

    .line 407
    .line 408
    if-eqz v5, :cond_14

    .line 409
    .line 410
    const/4 v12, 0x0

    .line 411
    invoke-virtual {v2, v12}, Ljava/util/concurrent/atomic/AtomicReference;->getAndSet(Ljava/lang/Object;)Ljava/lang/Object;

    .line 412
    .line 413
    .line 414
    move-result-object v1

    .line 415
    check-cast v1, Landroid/graphics/Bitmap;

    .line 416
    .line 417
    if-eqz v1, :cond_14

    .line 418
    .line 419
    invoke-static {v1}, Ls73;->m(Landroid/graphics/Bitmap;)V

    .line 420
    .line 421
    .line 422
    :cond_14
    throw v0
.end method
