.class public final synthetic Lr2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;

.field public final synthetic Y:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lr2;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lr2;->X:Ljava/lang/Object;

    .line 4
    .line 5
    iput-object p2, p0, Lr2;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 12

    .line 1
    iget-byte v0, p0, Lr2;->W:B

    .line 2
    .line 3
    const/4 v1, 0x4

    .line 4
    const/4 v2, 0x0

    .line 5
    const/4 v3, 0x1

    .line 6
    const/4 v4, 0x0

    .line 7
    sget-object v5, Ln13;->a:Ln13;

    .line 8
    .line 9
    iget-object v6, p0, Lr2;->Y:Ljava/lang/Object;

    .line 10
    .line 11
    iget-object p0, p0, Lr2;->X:Ljava/lang/Object;

    .line 12
    .line 13
    packed-switch v0, :pswitch_data_0

    .line 14
    .line 15
    .line 16
    check-cast p0, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 17
    .line 18
    check-cast v6, Lcom/swmansion/enriched/markdown/segments/TableContainerView;

    .line 19
    .line 20
    invoke-static {p0, v6}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->o(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Lcom/swmansion/enriched/markdown/segments/TableContainerView;)Landroid/text/SpannableStringBuilder;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    return-object p0

    .line 25
    :pswitch_0
    check-cast p0, Lis2;

    .line 26
    .line 27
    check-cast v6, Ljava/util/List;

    .line 28
    .line 29
    sget-object v0, Lkq2;->a:Lce;

    .line 30
    .line 31
    iget-object p0, p0, Lis2;->a:Lot;

    .line 32
    .line 33
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 34
    .line 35
    .line 36
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 37
    .line 38
    const/16 v1, 0x21

    .line 39
    .line 40
    if-lt v0, v1, :cond_2

    .line 41
    .line 42
    invoke-static {}, Lz0;->g()Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 43
    .line 44
    .line 45
    move-result-object v0

    .line 46
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 47
    .line 48
    .line 49
    check-cast p0, Lio;

    .line 50
    .line 51
    invoke-virtual {p0, v0}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 52
    .line 53
    .line 54
    move-result-object p0

    .line 55
    check-cast p0, [J

    .line 56
    .line 57
    if-eqz p0, :cond_2

    .line 58
    .line 59
    array-length v0, p0

    .line 60
    if-eqz v0, :cond_2

    .line 61
    .line 62
    new-instance v0, Ljava/util/HashSet;

    .line 63
    .line 64
    invoke-direct {v0}, Ljava/util/HashSet;-><init>()V

    .line 65
    .line 66
    .line 67
    array-length v1, p0

    .line 68
    move v2, v4

    .line 69
    :goto_0
    if-ge v2, v1, :cond_0

    .line 70
    .line 71
    aget-wide v7, p0, v2

    .line 72
    .line 73
    invoke-static {v7, v8}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 74
    .line 75
    .line 76
    move-result-object v5

    .line 77
    invoke-virtual {v0, v5}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 78
    .line 79
    .line 80
    add-int/lit8 v2, v2, 0x1

    .line 81
    .line 82
    goto :goto_0

    .line 83
    :cond_0
    invoke-interface {v6}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 84
    .line 85
    .line 86
    move-result-object p0

    .line 87
    :cond_1
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 88
    .line 89
    .line 90
    move-result v1

    .line 91
    if-eqz v1, :cond_3

    .line 92
    .line 93
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 94
    .line 95
    .line 96
    move-result-object v1

    .line 97
    check-cast v1, Lns2;

    .line 98
    .line 99
    iget-object v1, v1, Lns2;->c:Ljq2;

    .line 100
    .line 101
    iget-wide v1, v1, Ljq2;->W:J

    .line 102
    .line 103
    invoke-static {v1, v2}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 104
    .line 105
    .line 106
    move-result-object v1

    .line 107
    invoke-virtual {v0, v1}, Ljava/util/HashSet;->contains(Ljava/lang/Object;)Z

    .line 108
    .line 109
    .line 110
    move-result v1

    .line 111
    if-nez v1, :cond_1

    .line 112
    .line 113
    :cond_2
    move v3, v4

    .line 114
    :cond_3
    invoke-static {v3}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 115
    .line 116
    .line 117
    move-result-object p0

    .line 118
    return-object p0

    .line 119
    :pswitch_1
    check-cast p0, Ljava/lang/String;

    .line 120
    .line 121
    check-cast v6, Lbj2;

    .line 122
    .line 123
    new-array v0, v4, [Lak2;

    .line 124
    .line 125
    new-instance v1, Laj2;

    .line 126
    .line 127
    invoke-direct {v1, v6, v4}, Laj2;-><init>(Lbj2;B)V

    .line 128
    .line 129
    .line 130
    sget-object v2, Li32;->b:Li32;

    .line 131
    .line 132
    invoke-static {p0, v2, v0, v1}, Llx3;->a(Ljava/lang/String;Lmx3;[Lak2;Lkotlin/jvm/functions/Function1;)Lbk2;

    .line 133
    .line 134
    .line 135
    move-result-object p0

    .line 136
    return-object p0

    .line 137
    :pswitch_2
    check-cast p0, Ltc2;

    .line 138
    .line 139
    check-cast v6, Ljava/lang/String;

    .line 140
    .line 141
    iget-object p0, p0, Ltc2;->W:Ljava/util/regex/Pattern;

    .line 142
    .line 143
    invoke-virtual {p0, v6}, Ljava/util/regex/Pattern;->matcher(Ljava/lang/CharSequence;)Ljava/util/regex/Matcher;

    .line 144
    .line 145
    .line 146
    move-result-object p0

    .line 147
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 148
    .line 149
    .line 150
    invoke-virtual {p0, v4}, Ljava/util/regex/Matcher;->find(I)Z

    .line 151
    .line 152
    .line 153
    move-result v0

    .line 154
    if-eqz v0, :cond_4

    .line 155
    .line 156
    new-instance v2, Ljp1;

    .line 157
    .line 158
    invoke-direct {v2, p0, v6}, Ljp1;-><init>(Ljava/util/regex/Matcher;Ljava/lang/String;)V

    .line 159
    .line 160
    .line 161
    :cond_4
    return-object v2

    .line 162
    :pswitch_3
    check-cast p0, Landroid/content/ContentResolver;

    .line 163
    .line 164
    check-cast v6, Landroid/net/Uri;

    .line 165
    .line 166
    invoke-static {p0, v6}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$Companion;->a(Landroid/content/ContentResolver;Landroid/net/Uri;)Ljava/io/InputStream;

    .line 167
    .line 168
    .line 169
    move-result-object p0

    .line 170
    return-object p0

    .line 171
    :pswitch_4
    check-cast p0, Lcom/facebook/react/views/modal/ReactModalHostView;

    .line 172
    .line 173
    check-cast v6, Lj40;

    .line 174
    .line 175
    invoke-static {p0, v6}, Lcom/facebook/react/views/modal/ReactModalHostView;->a(Lcom/facebook/react/views/modal/ReactModalHostView;Lj40;)Ln13;

    .line 176
    .line 177
    .line 178
    move-result-object p0

    .line 179
    return-object p0

    .line 180
    :pswitch_5
    check-cast p0, Lcom/facebook/react/views/image/ReactImageView;

    .line 181
    .line 182
    check-cast v6, Landroid/graphics/Canvas;

    .line 183
    .line 184
    invoke-static {p0, v6}, Lcom/facebook/react/views/image/ReactImageView;->c(Lcom/facebook/react/views/image/ReactImageView;Landroid/graphics/Canvas;)Ln13;

    .line 185
    .line 186
    .line 187
    move-result-object p0

    .line 188
    return-object p0

    .line 189
    :pswitch_6
    check-cast p0, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;

    .line 190
    .line 191
    check-cast v6, Ljava/lang/String;

    .line 192
    .line 193
    invoke-static {p0, v6}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->g(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;Ljava/lang/String;)Ln13;

    .line 194
    .line 195
    .line 196
    move-result-object p0

    .line 197
    return-object p0

    .line 198
    :pswitch_7
    check-cast p0, Lcom/swmansion/gesturehandler/react/RNGestureHandlerRegistry;

    .line 199
    .line 200
    check-cast v6, Lcom/swmansion/gesturehandler/core/GestureHandler;

    .line 201
    .line 202
    invoke-static {p0, v6}, Lcom/swmansion/gesturehandler/react/RNGestureHandlerRegistry;->a(Lcom/swmansion/gesturehandler/react/RNGestureHandlerRegistry;Lcom/swmansion/gesturehandler/core/GestureHandler;)Ln13;

    .line 203
    .line 204
    .line 205
    move-result-object p0

    .line 206
    return-object p0

    .line 207
    :pswitch_8
    check-cast p0, Ljava/lang/String;

    .line 208
    .line 209
    check-cast v6, Lfx1;

    .line 210
    .line 211
    sget-object v0, Lar2;->e:Lar2;

    .line 212
    .line 213
    new-array v1, v4, [Lak2;

    .line 214
    .line 215
    new-instance v2, Lj;

    .line 216
    .line 217
    const/16 v3, 0x19

    .line 218
    .line 219
    invoke-direct {v2, v6, v3}, Lj;-><init>(Ljava/lang/Object;B)V

    .line 220
    .line 221
    .line 222
    invoke-static {p0, v0, v1, v2}, Llx3;->a(Ljava/lang/String;Lmx3;[Lak2;Lkotlin/jvm/functions/Function1;)Lbk2;

    .line 223
    .line 224
    .line 225
    move-result-object p0

    .line 226
    return-object p0

    .line 227
    :pswitch_9
    check-cast p0, Ljava/util/List;

    .line 228
    .line 229
    check-cast v6, Lcom/facebook/react/fabric/mounting/MountItemDispatcher;

    .line 230
    .line 231
    invoke-static {p0, v6}, Lcom/facebook/react/fabric/mounting/MountItemDispatcher;->b(Ljava/util/List;Lcom/facebook/react/fabric/mounting/MountItemDispatcher;)Ln13;

    .line 232
    .line 233
    .line 234
    move-result-object p0

    .line 235
    return-object p0

    .line 236
    :pswitch_a
    check-cast p0, Ljava/util/List;

    .line 237
    .line 238
    check-cast v6, Lj;

    .line 239
    .line 240
    invoke-static {p0, v6}, Lcom/facebook/react/fabric/mounting/MountItemDispatcher;->e(Ljava/util/List;Lj;)Ln13;

    .line 241
    .line 242
    .line 243
    move-result-object p0

    .line 244
    return-object p0

    .line 245
    :pswitch_b
    check-cast p0, Lcc;

    .line 246
    .line 247
    check-cast v6, Landroid/media/MediaFormat;

    .line 248
    .line 249
    iget-object p0, p0, Lcc;->Y:Ljava/lang/Object;

    .line 250
    .line 251
    check-cast p0, Lk50;

    .line 252
    .line 253
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 254
    .line 255
    .line 256
    iget-object v0, p0, Lk50;->d:Ljava/lang/Object;

    .line 257
    .line 258
    check-cast v0, Lkt1;

    .line 259
    .line 260
    iget-boolean p0, p0, Lk50;->a:Z

    .line 261
    .line 262
    xor-int/2addr p0, v3

    .line 263
    invoke-static {p0}, Lpv3;->i(Z)V

    .line 264
    .line 265
    .line 266
    :try_start_0
    const-string p0, "capture-rate"

    .line 267
    .line 268
    const v5, -0x800001

    .line 269
    .line 270
    .line 271
    invoke-static {v6, p0, v5}, Loj3;->c(Landroid/media/MediaFormat;Ljava/lang/String;F)F

    .line 272
    .line 273
    .line 274
    move-result p0

    .line 275
    cmpl-float v5, p0, v5

    .line 276
    .line 277
    const/4 v7, 0x2

    .line 278
    if-eqz v5, :cond_5

    .line 279
    .line 280
    new-instance v5, Lmp1;

    .line 281
    .line 282
    const-string v8, "com.android.capture.fps"

    .line 283
    .line 284
    sget-object v9, Li43;->a:Ljava/util/HashMap;

    .line 285
    .line 286
    invoke-static {p0}, Ljava/lang/Float;->floatToIntBits(F)I

    .line 287
    .line 288
    .line 289
    move-result p0

    .line 290
    shr-int/lit8 v9, p0, 0x18

    .line 291
    .line 292
    int-to-byte v9, v9

    .line 293
    shr-int/lit8 v10, p0, 0x10

    .line 294
    .line 295
    int-to-byte v10, v10

    .line 296
    shr-int/lit8 v11, p0, 0x8

    .line 297
    .line 298
    int-to-byte v11, v11

    .line 299
    int-to-byte p0, p0

    .line 300
    new-array v1, v1, [B

    .line 301
    .line 302
    aput-byte v9, v1, v4

    .line 303
    .line 304
    aput-byte v10, v1, v3

    .line 305
    .line 306
    aput-byte v11, v1, v7

    .line 307
    .line 308
    const/4 v3, 0x3

    .line 309
    aput-byte p0, v1, v3

    .line 310
    .line 311
    const/16 p0, 0x17

    .line 312
    .line 313
    invoke-direct {v5, v8, v1, p0}, Lmp1;-><init>(Ljava/lang/String;[BI)V

    .line 314
    .line 315
    .line 316
    invoke-virtual {v0, v5}, Lkt1;->d(Lcs1;)V

    .line 317
    .line 318
    .line 319
    :cond_5
    invoke-static {v6}, Loj3;->b(Landroid/media/MediaFormat;)Lfv0;

    .line 320
    .line 321
    .line 322
    move-result-object p0

    .line 323
    iget-object v1, v0, Lkt1;->Y:Lnt1;

    .line 324
    .line 325
    iget v3, v0, Lkt1;->b0:I

    .line 326
    .line 327
    add-int/lit8 v4, v3, 0x1

    .line 328
    .line 329
    iput v4, v0, Lkt1;->b0:I

    .line 330
    .line 331
    new-instance v4, Lqy2;

    .line 332
    .line 333
    invoke-direct {v4, v3, p0}, Lqy2;-><init>(ILfv0;)V

    .line 334
    .line 335
    .line 336
    iget-object p0, v1, Lnt1;->c:Ljava/util/ArrayList;

    .line 337
    .line 338
    invoke-virtual {p0, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 339
    .line 340
    .line 341
    new-instance v1, Lpu0;

    .line 342
    .line 343
    invoke-direct {v1, v7}, Lpu0;-><init>(B)V

    .line 344
    .line 345
    .line 346
    invoke-static {p0, v1}, Ljava/util/Collections;->sort(Ljava/util/List;Ljava/util/Comparator;)V

    .line 347
    .line 348
    .line 349
    iget-object p0, v0, Lkt1;->Z:Ljava/util/ArrayList;

    .line 350
    .line 351
    invoke-virtual {p0, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z
    :try_end_0
    .catch Lou1; {:try_start_0 .. :try_end_0} :catch_0

    .line 352
    .line 353
    .line 354
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 355
    .line 356
    .line 357
    move-result-object v2

    .line 358
    goto :goto_1

    .line 359
    :catch_0
    move-exception p0

    .line 360
    invoke-static {p0}, Lw41;->h(Ljava/lang/Throwable;)V

    .line 361
    .line 362
    .line 363
    :goto_1
    return-object v2

    .line 364
    :pswitch_c
    check-cast p0, [I

    .line 365
    .line 366
    check-cast v6, Landroid/widget/TextView;

    .line 367
    .line 368
    invoke-static {p0, v6}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->b([ILandroid/widget/TextView;)Ln13;

    .line 369
    .line 370
    .line 371
    move-result-object p0

    .line 372
    return-object p0

    .line 373
    :pswitch_d
    check-cast p0, Lak2;

    .line 374
    .line 375
    check-cast v6, Lrh1;

    .line 376
    .line 377
    new-instance v0, Ljava/util/LinkedHashMap;

    .line 378
    .line 379
    invoke-direct {v0}, Ljava/util/LinkedHashMap;-><init>()V

    .line 380
    .line 381
    .line 382
    invoke-static {v6, p0}, Luh3;->c(Lrh1;Lak2;)V

    .line 383
    .line 384
    .line 385
    invoke-interface {p0}, Lak2;->f()I

    .line 386
    .line 387
    .line 388
    move-result v1

    .line 389
    move v5, v4

    .line 390
    :goto_2
    if-ge v5, v1, :cond_c

    .line 391
    .line 392
    invoke-interface {p0, v5}, Lak2;->h(I)Ljava/util/List;

    .line 393
    .line 394
    .line 395
    move-result-object v6

    .line 396
    new-instance v7, Ljava/util/ArrayList;

    .line 397
    .line 398
    invoke-direct {v7}, Ljava/util/ArrayList;-><init>()V

    .line 399
    .line 400
    .line 401
    invoke-interface {v6}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 402
    .line 403
    .line 404
    move-result-object v6

    .line 405
    :cond_6
    :goto_3
    invoke-interface {v6}, Ljava/util/Iterator;->hasNext()Z

    .line 406
    .line 407
    .line 408
    move-result v8

    .line 409
    if-eqz v8, :cond_7

    .line 410
    .line 411
    invoke-interface {v6}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 412
    .line 413
    .line 414
    move-result-object v8

    .line 415
    instance-of v9, v8, Lri1;

    .line 416
    .line 417
    if-eqz v9, :cond_6

    .line 418
    .line 419
    invoke-virtual {v7, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 420
    .line 421
    .line 422
    goto :goto_3

    .line 423
    :cond_7
    invoke-virtual {v7}, Ljava/util/ArrayList;->size()I

    .line 424
    .line 425
    .line 426
    move-result v6

    .line 427
    if-ne v6, v3, :cond_8

    .line 428
    .line 429
    invoke-virtual {v7, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 430
    .line 431
    .line 432
    move-result-object v6

    .line 433
    goto :goto_4

    .line 434
    :cond_8
    move-object v6, v2

    .line 435
    :goto_4
    check-cast v6, Lri1;

    .line 436
    .line 437
    if-eqz v6, :cond_b

    .line 438
    .line 439
    invoke-interface {v6}, Lri1;->names()[Ljava/lang/String;

    .line 440
    .line 441
    .line 442
    move-result-object v6

    .line 443
    if-eqz v6, :cond_b

    .line 444
    .line 445
    array-length v7, v6

    .line 446
    move v8, v4

    .line 447
    :goto_5
    if-ge v8, v7, :cond_b

    .line 448
    .line 449
    aget-object v9, v6, v8

    .line 450
    .line 451
    invoke-interface {p0}, Lak2;->e()Lmx3;

    .line 452
    .line 453
    .line 454
    move-result-object v10

    .line 455
    sget-object v11, Ldk2;->c:Ldk2;

    .line 456
    .line 457
    invoke-static {v10, v11}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 458
    .line 459
    .line 460
    move-result v10

    .line 461
    if-eqz v10, :cond_9

    .line 462
    .line 463
    const-string v10, "enum value"

    .line 464
    .line 465
    goto :goto_6

    .line 466
    :cond_9
    const-string v10, "property"

    .line 467
    .line 468
    :goto_6
    invoke-interface {v0, v9}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 469
    .line 470
    .line 471
    move-result v11

    .line 472
    if-nez v11, :cond_a

    .line 473
    .line 474
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 475
    .line 476
    .line 477
    move-result-object v10

    .line 478
    invoke-interface {v0, v9, v10}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 479
    .line 480
    .line 481
    add-int/lit8 v8, v8, 0x1

    .line 482
    .line 483
    goto :goto_5

    .line 484
    :cond_a
    new-instance v1, Lni1;

    .line 485
    .line 486
    invoke-interface {p0, v5}, Lak2;->g(I)Ljava/lang/String;

    .line 487
    .line 488
    .line 489
    move-result-object v2

    .line 490
    invoke-static {v0, v9}, Lfp1;->a(Ljava/util/Map;Ljava/lang/Object;)Ljava/lang/Object;

    .line 491
    .line 492
    .line 493
    move-result-object v0

    .line 494
    check-cast v0, Ljava/lang/Number;

    .line 495
    .line 496
    invoke-virtual {v0}, Ljava/lang/Number;->intValue()I

    .line 497
    .line 498
    .line 499
    move-result v0

    .line 500
    invoke-interface {p0, v0}, Lak2;->g(I)Ljava/lang/String;

    .line 501
    .line 502
    .line 503
    move-result-object v0

    .line 504
    new-instance v3, Ljava/lang/StringBuilder;

    .line 505
    .line 506
    const-string v4, "The suggested name \'"

    .line 507
    .line 508
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 509
    .line 510
    .line 511
    invoke-virtual {v3, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 512
    .line 513
    .line 514
    const-string v4, "\' for "

    .line 515
    .line 516
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 517
    .line 518
    .line 519
    invoke-virtual {v3, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 520
    .line 521
    .line 522
    const/16 v4, 0x20

    .line 523
    .line 524
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 525
    .line 526
    .line 527
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 528
    .line 529
    .line 530
    const-string v2, " is already one of the names for "

    .line 531
    .line 532
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 533
    .line 534
    .line 535
    invoke-virtual {v3, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 536
    .line 537
    .line 538
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 539
    .line 540
    .line 541
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 542
    .line 543
    .line 544
    const-string v0, " in "

    .line 545
    .line 546
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 547
    .line 548
    .line 549
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 550
    .line 551
    .line 552
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 553
    .line 554
    .line 555
    move-result-object p0

    .line 556
    invoke-direct {v1, p0}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 557
    .line 558
    .line 559
    throw v1

    .line 560
    :cond_b
    add-int/lit8 v5, v5, 0x1

    .line 561
    .line 562
    goto/16 :goto_2

    .line 563
    .line 564
    :cond_c
    invoke-interface {v0}, Ljava/util/Map;->isEmpty()Z

    .line 565
    .line 566
    .line 567
    move-result p0

    .line 568
    if-eqz p0, :cond_d

    .line 569
    .line 570
    sget-object v0, Lwk0;->W:Lwk0;

    .line 571
    .line 572
    :cond_d
    return-object v0

    .line 573
    :pswitch_e
    check-cast p0, Lv91;

    .line 574
    .line 575
    check-cast v6, Lkotlin/jvm/functions/Function1;

    .line 576
    .line 577
    iget-object p0, p0, Lv91;->Z:Ljava/util/LinkedHashSet;

    .line 578
    .line 579
    invoke-interface {p0, v6}, Ljava/util/Set;->remove(Ljava/lang/Object;)Z

    .line 580
    .line 581
    .line 582
    return-object v5

    .line 583
    :pswitch_f
    check-cast p0, Lo91;

    .line 584
    .line 585
    check-cast v6, Lj53;

    .line 586
    .line 587
    iput-object v6, p0, Lo91;->a0:Lj53;

    .line 588
    .line 589
    return-object v5

    .line 590
    :pswitch_10
    check-cast p0, Lz81;

    .line 591
    .line 592
    check-cast v6, Ls42;

    .line 593
    .line 594
    iput-object v6, p0, Lz81;->X:Ls42;

    .line 595
    .line 596
    iget-object p0, p0, Lz81;->Y:Lr42;

    .line 597
    .line 598
    invoke-virtual {v6, p0}, Ls42;->K(Lr42;)V

    .line 599
    .line 600
    .line 601
    return-object v5

    .line 602
    :pswitch_11
    check-cast p0, Lcom/margelo/nitro/image/HybridImageLoaderFactory;

    .line 603
    .line 604
    check-cast v6, Lcom/margelo/nitro/image/EncodedImageData;

    .line 605
    .line 606
    invoke-static {p0, v6}, Lcom/margelo/nitro/image/HybridImageLoaderFactory;->q(Lcom/margelo/nitro/image/HybridImageLoaderFactory;Lcom/margelo/nitro/image/EncodedImageData;)Lcom/margelo/nitro/core/Promise;

    .line 607
    .line 608
    .line 609
    move-result-object p0

    .line 610
    return-object p0

    .line 611
    :pswitch_12
    check-cast p0, Lcom/margelo/nitro/image/HybridImageLoaderFactory;

    .line 612
    .line 613
    check-cast v6, Lcom/margelo/nitro/image/RawPixelData;

    .line 614
    .line 615
    invoke-static {p0, v6}, Lcom/margelo/nitro/image/HybridImageLoaderFactory;->l(Lcom/margelo/nitro/image/HybridImageLoaderFactory;Lcom/margelo/nitro/image/RawPixelData;)Lcom/margelo/nitro/core/Promise;

    .line 616
    .line 617
    .line 618
    move-result-object p0

    .line 619
    return-object p0

    .line 620
    :pswitch_13
    check-cast p0, Lcom/margelo/nitro/camera/c;

    .line 621
    .line 622
    check-cast v6, Ltl0;

    .line 623
    .line 624
    iget-object p0, p0, Lcom/margelo/nitro/camera/c;->W:Lu52;

    .line 625
    .line 626
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 627
    .line 628
    .line 629
    iget-object p0, p0, Lu52;->W:Lcl1;

    .line 630
    .line 631
    iget-object p0, p0, Lcl1;->Z:Ljava/lang/Object;

    .line 632
    .line 633
    check-cast p0, Lsw;

    .line 634
    .line 635
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 636
    .line 637
    .line 638
    iget-object p0, p0, Lsw;->n:Lqu;

    .line 639
    .line 640
    iget-object p0, p0, Lqu;->n:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 641
    .line 642
    new-instance v0, Lj;

    .line 643
    .line 644
    invoke-direct {v0, v6, v1}, Lj;-><init>(Ljava/lang/Object;B)V

    .line 645
    .line 646
    .line 647
    invoke-static {p0, v0}, Lv20;->r(Ljava/util/List;Lkotlin/jvm/functions/Function1;)V

    .line 648
    .line 649
    .line 650
    return-object v5

    .line 651
    :pswitch_14
    check-cast p0, Lh51;

    .line 652
    .line 653
    check-cast v6, Ljb1;

    .line 654
    .line 655
    iput-object v6, p0, Lh51;->a0:Ljb1;

    .line 656
    .line 657
    iget-object v0, p0, Lh51;->b0:Ljava/util/concurrent/ExecutorService;

    .line 658
    .line 659
    invoke-virtual {v6, v0, p0}, Ljb1;->N(Ljava/util/concurrent/Executor;Leb1;)V

    .line 660
    .line 661
    .line 662
    return-object v5

    .line 663
    :pswitch_15
    check-cast p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 664
    .line 665
    check-cast v6, Lcom/swmansion/enriched/markdown/input/formatting/ParseResult;

    .line 666
    .line 667
    invoke-static {p0, v6}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->i(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/swmansion/enriched/markdown/input/formatting/ParseResult;)Ln13;

    .line 668
    .line 669
    .line 670
    move-result-object p0

    .line 671
    return-object p0

    .line 672
    :pswitch_16
    check-cast p0, Landroid/text/Editable;

    .line 673
    .line 674
    check-cast v6, Lnc2;

    .line 675
    .line 676
    invoke-static {p0, v6}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->b(Landroid/text/Editable;Lnc2;)Ln13;

    .line 677
    .line 678
    .line 679
    move-result-object p0

    .line 680
    return-object p0

    .line 681
    :pswitch_17
    check-cast p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;

    .line 682
    .line 683
    invoke-static {p0, v6}, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->a(Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;Ljava/lang/Object;)Ln13;

    .line 684
    .line 685
    .line 686
    move-result-object p0

    .line 687
    return-object p0

    .line 688
    :pswitch_18
    check-cast p0, Landroid/hardware/camera2/CameraManager;

    .line 689
    .line 690
    check-cast v6, Ljo;

    .line 691
    .line 692
    invoke-virtual {p0, v6}, Landroid/hardware/camera2/CameraManager;->unregisterAvailabilityCallback(Landroid/hardware/camera2/CameraManager$AvailabilityCallback;)V

    .line 693
    .line 694
    .line 695
    return-object v5

    .line 696
    :pswitch_19
    check-cast p0, Llo;

    .line 697
    .line 698
    check-cast v6, Ljo;

    .line 699
    .line 700
    iget-object p0, p0, Llo;->Y:Landroid/hardware/camera2/CameraManager;

    .line 701
    .line 702
    invoke-virtual {p0, v6}, Landroid/hardware/camera2/CameraManager;->unregisterAvailabilityCallback(Landroid/hardware/camera2/CameraManager$AvailabilityCallback;)V

    .line 703
    .line 704
    .line 705
    return-object v5

    .line 706
    :pswitch_1a
    check-cast p0, Landroid/hardware/camera2/CameraManager;

    .line 707
    .line 708
    check-cast v6, Lln;

    .line 709
    .line 710
    invoke-virtual {p0, v6}, Landroid/hardware/camera2/CameraManager;->unregisterAvailabilityCallback(Landroid/hardware/camera2/CameraManager$AvailabilityCallback;)V

    .line 711
    .line 712
    .line 713
    return-object v5

    .line 714
    :pswitch_1b
    check-cast p0, Lj;

    .line 715
    .line 716
    check-cast v6, Lu2;

    .line 717
    .line 718
    invoke-virtual {p0, v6}, Lj;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 719
    .line 720
    .line 721
    return-object v5

    .line 722
    nop

    .line 723
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1b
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
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
