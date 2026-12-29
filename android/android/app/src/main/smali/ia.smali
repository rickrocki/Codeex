.class public final synthetic Lia;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lia;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lia;->X:Ljava/lang/Object;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 13

    .line 1
    iget-byte v0, p0, Lia;->W:B

    .line 2
    .line 3
    const/16 v1, 0x22

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    const/4 v3, 0x1

    .line 7
    const/4 v4, 0x0

    .line 8
    iget-object p0, p0, Lia;->X:Ljava/lang/Object;

    .line 9
    .line 10
    packed-switch v0, :pswitch_data_0

    .line 11
    .line 12
    .line 13
    check-cast p0, Lk22;

    .line 14
    .line 15
    iget-object p0, p0, Lk22;->W:Lxt;

    .line 16
    .line 17
    new-instance v0, Lgo;

    .line 18
    .line 19
    invoke-direct {v0, p0}, Lgo;-><init>(Lxt;)V

    .line 20
    .line 21
    .line 22
    return-object v0

    .line 23
    :pswitch_0
    check-cast p0, Lrx0;

    .line 24
    .line 25
    iget-object v0, p0, Lrx0;->X:Ljava/lang/Object;

    .line 26
    .line 27
    check-cast v0, Lxg2;

    .line 28
    .line 29
    iget-object p0, p0, Lrx0;->Y:Ljava/lang/Object;

    .line 30
    .line 31
    check-cast p0, Ljava/lang/String;

    .line 32
    .line 33
    invoke-interface {v0, p0}, Lxg2;->a(Ljava/lang/String;)Lrr2;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    return-object p0

    .line 38
    :pswitch_1
    check-cast p0, Lcom/swmansion/worklets/networking/Networking;

    .line 39
    .line 40
    invoke-static {p0}, Lcom/swmansion/worklets/networking/Networking;->b(Lcom/swmansion/worklets/networking/Networking;)Loy1;

    .line 41
    .line 42
    .line 43
    move-result-object p0

    .line 44
    return-object p0

    .line 45
    :pswitch_2
    check-cast p0, Lcom/dsh/mobile/MediaPlayerActivity;

    .line 46
    .line 47
    invoke-static {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->l(Lcom/dsh/mobile/MediaPlayerActivity;)Ln13;

    .line 48
    .line 49
    .line 50
    move-result-object p0

    .line 51
    return-object p0

    .line 52
    :pswitch_3
    check-cast p0, Lcom/dsh/mobile/ApplicationRuntime;

    .line 53
    .line 54
    invoke-static {p0}, Lcom/dsh/mobile/ApplicationRuntime;->b(Lcom/dsh/mobile/ApplicationRuntime;)Lcom/facebook/react/ReactHost;

    .line 55
    .line 56
    .line 57
    move-result-object p0

    .line 58
    return-object p0

    .line 59
    :pswitch_4
    check-cast p0, Landroid/content/BroadcastReceiver$PendingResult;

    .line 60
    .line 61
    invoke-static {p0}, Lcom/dsh/mobile/KeepAliveBootReceiver;->a(Landroid/content/BroadcastReceiver$PendingResult;)Ln13;

    .line 62
    .line 63
    .line 64
    move-result-object p0

    .line 65
    return-object p0

    .line 66
    :pswitch_5
    check-cast p0, Lhg1;

    .line 67
    .line 68
    iget-object p0, p0, Lhg1;->a:Lwf2;

    .line 69
    .line 70
    invoke-virtual {p0}, Lwf2;->g()Z

    .line 71
    .line 72
    .line 73
    move-result v0

    .line 74
    if-eqz v0, :cond_0

    .line 75
    .line 76
    invoke-virtual {p0}, Lwf2;->j()Z

    .line 77
    .line 78
    .line 79
    move-result p0

    .line 80
    if-nez p0, :cond_0

    .line 81
    .line 82
    move v3, v4

    .line 83
    :cond_0
    invoke-static {v3}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 84
    .line 85
    .line 86
    move-result-object p0

    .line 87
    return-object p0

    .line 88
    :pswitch_6
    check-cast p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 89
    .line 90
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->a(Lcom/swmansion/enriched/markdown/spans/ImageSpan;)Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;

    .line 91
    .line 92
    .line 93
    move-result-object p0

    .line 94
    return-object p0

    .line 95
    :pswitch_7
    check-cast p0, La71;

    .line 96
    .line 97
    new-instance v0, Li81;

    .line 98
    .line 99
    iget-object p0, p0, La71;->X:Lcb1;

    .line 100
    .line 101
    invoke-direct {v0, p0}, Li81;-><init>(Ljava/util/concurrent/Executor;)V

    .line 102
    .line 103
    .line 104
    return-object v0

    .line 105
    :pswitch_8
    check-cast p0, Lt61;

    .line 106
    .line 107
    new-instance v0, Li81;

    .line 108
    .line 109
    iget-object p0, p0, Lt61;->X:Lcb1;

    .line 110
    .line 111
    invoke-direct {v0, p0}, Li81;-><init>(Ljava/util/concurrent/Executor;)V

    .line 112
    .line 113
    .line 114
    return-object v0

    .line 115
    :pswitch_9
    check-cast p0, Ld51;

    .line 116
    .line 117
    iget-object p0, p0, Ld51;->W:Lcom/google/mlkit/vision/barcode/common/Barcode;

    .line 118
    .line 119
    invoke-virtual {p0}, Lcom/google/mlkit/vision/barcode/common/Barcode;->getRawBytes()[B

    .line 120
    .line 121
    .line 122
    move-result-object p0

    .line 123
    if-eqz p0, :cond_1

    .line 124
    .line 125
    sget-object v0, Lcom/margelo/nitro/core/ArrayBuffer;->Companion:Loa;

    .line 126
    .line 127
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 128
    .line 129
    .line 130
    array-length v1, p0

    .line 131
    invoke-static {v1}, Ljava/nio/ByteBuffer;->allocateDirect(I)Ljava/nio/ByteBuffer;

    .line 132
    .line 133
    .line 134
    move-result-object v1

    .line 135
    invoke-virtual {v1, p0}, Ljava/nio/ByteBuffer;->put([B)Ljava/nio/ByteBuffer;

    .line 136
    .line 137
    .line 138
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 139
    .line 140
    .line 141
    invoke-static {v1}, Loa;->b(Ljava/nio/ByteBuffer;)Lcom/margelo/nitro/core/ArrayBuffer;

    .line 142
    .line 143
    .line 144
    move-result-object v2

    .line 145
    :cond_1
    return-object v2

    .line 146
    :pswitch_a
    check-cast p0, Lq21;

    .line 147
    .line 148
    invoke-virtual {p0}, Lq21;->a()Lar0;

    .line 149
    .line 150
    .line 151
    move-result-object p0

    .line 152
    invoke-virtual {p0}, Ljava/lang/Enum;->ordinal()I

    .line 153
    .line 154
    .line 155
    move-result p0

    .line 156
    if-eqz p0, :cond_2

    .line 157
    .line 158
    if-eq p0, v3, :cond_3

    .line 159
    .line 160
    const/4 v3, 0x2

    .line 161
    if-eq p0, v3, :cond_3

    .line 162
    .line 163
    const/4 v3, 0x3

    .line 164
    if-eq p0, v3, :cond_3

    .line 165
    .line 166
    const/4 v3, 0x4

    .line 167
    if-eq p0, v3, :cond_3

    .line 168
    .line 169
    invoke-static {}, Lw41;->a()V

    .line 170
    .line 171
    .line 172
    goto :goto_0

    .line 173
    :cond_2
    move v3, v4

    .line 174
    :cond_3
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 175
    .line 176
    .line 177
    move-result-object v2

    .line 178
    :goto_0
    return-object v2

    .line 179
    :pswitch_b
    check-cast p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler;

    .line 180
    .line 181
    invoke-static {p0}, Lcom/swmansion/gesturehandler/core/GestureHandlerOrchestrator;->a(Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler;)Ln13;

    .line 182
    .line 183
    .line 184
    move-result-object p0

    .line 185
    return-object p0

    .line 186
    :pswitch_c
    check-cast p0, Lmy0;

    .line 187
    .line 188
    new-instance v0, Lly0;

    .line 189
    .line 190
    iget-object v1, p0, Lmy0;->W:Landroid/content/Context;

    .line 191
    .line 192
    iget-object v3, p0, Lmy0;->X:Ljava/lang/String;

    .line 193
    .line 194
    new-instance v5, Lcg2;

    .line 195
    .line 196
    const/16 v6, 0x11

    .line 197
    .line 198
    invoke-direct {v5, v6, v4}, Lcg2;-><init>(BZ)V

    .line 199
    .line 200
    .line 201
    iput-object v2, v5, Lcg2;->X:Ljava/lang/Object;

    .line 202
    .line 203
    iget-object v2, p0, Lmy0;->Y:Lk4;

    .line 204
    .line 205
    invoke-direct {v0, v1, v3, v5, v2}, Lly0;-><init>(Landroid/content/Context;Ljava/lang/String;Lcg2;Lk4;)V

    .line 206
    .line 207
    .line 208
    iget-boolean p0, p0, Lmy0;->a0:Z

    .line 209
    .line 210
    invoke-virtual {v0, p0}, Landroid/database/sqlite/SQLiteOpenHelper;->setWriteAheadLoggingEnabled(Z)V

    .line 211
    .line 212
    .line 213
    return-object v0

    .line 214
    :pswitch_d
    check-cast p0, Ljava/io/File;

    .line 215
    .line 216
    sget-object v0, Lnr0;->d:Ljava/lang/Object;

    .line 217
    .line 218
    monitor-enter v0

    .line 219
    :try_start_0
    sget-object v1, Lnr0;->c:Ljava/util/LinkedHashSet;

    .line 220
    .line 221
    invoke-virtual {p0}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 222
    .line 223
    .line 224
    move-result-object p0

    .line 225
    invoke-interface {v1, p0}, Ljava/util/Set;->remove(Ljava/lang/Object;)Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 226
    .line 227
    .line 228
    monitor-exit v0

    .line 229
    sget-object p0, Ln13;->a:Ln13;

    .line 230
    .line 231
    return-object p0

    .line 232
    :catchall_0
    move-exception p0

    .line 233
    monitor-exit v0

    .line 234
    throw p0

    .line 235
    :pswitch_e
    check-cast p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 236
    .line 237
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->h(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)Ln13;

    .line 238
    .line 239
    .line 240
    move-result-object p0

    .line 241
    return-object p0

    .line 242
    :pswitch_f
    check-cast p0, Lsy0;

    .line 243
    .line 244
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->a(Lsy0;)Ln13;

    .line 245
    .line 246
    .line 247
    move-result-object p0

    .line 248
    return-object p0

    .line 249
    :pswitch_10
    check-cast p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;

    .line 250
    .line 251
    invoke-static {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->o(Lcom/facebook/react/devsupport/DevSupportManagerBase;)Ln13;

    .line 252
    .line 253
    .line 254
    move-result-object p0

    .line 255
    return-object p0

    .line 256
    :pswitch_11
    check-cast p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;

    .line 257
    .line 258
    invoke-static {p0}, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->b(Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;)Ln13;

    .line 259
    .line 260
    .line 261
    move-result-object p0

    .line 262
    return-object p0

    .line 263
    :pswitch_12
    check-cast p0, Lrb0;

    .line 264
    .line 265
    iget-object p0, p0, Lrb0;->c:Ldt;

    .line 266
    .line 267
    invoke-interface {p0, v1}, Ldt;->u0(I)Ljava/util/List;

    .line 268
    .line 269
    .line 270
    move-result-object p0

    .line 271
    return-object p0

    .line 272
    :pswitch_13
    check-cast p0, Lcom/dsh/mobile/DSHVoiceNoteModule;

    .line 273
    .line 274
    invoke-static {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->i(Lcom/dsh/mobile/DSHVoiceNoteModule;)Ln13;

    .line 275
    .line 276
    .line 277
    move-result-object p0

    .line 278
    return-object p0

    .line 279
    :pswitch_14
    check-cast p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;

    .line 280
    .line 281
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->a(Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;)I

    .line 282
    .line 283
    .line 284
    move-result p0

    .line 285
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 286
    .line 287
    .line 288
    move-result-object p0

    .line 289
    return-object p0

    .line 290
    :pswitch_15
    check-cast p0, Lxy;

    .line 291
    .line 292
    iget-object p0, p0, Lxy;->a:Ljavax/inject/Provider;

    .line 293
    .line 294
    invoke-interface {p0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 295
    .line 296
    .line 297
    move-result-object p0

    .line 298
    check-cast p0, Luy;

    .line 299
    .line 300
    return-object p0

    .line 301
    :pswitch_16
    check-cast p0, Lxt;

    .line 302
    .line 303
    sget-object v0, Lot;->i:Lnt;

    .line 304
    .line 305
    iget-object p0, p0, Lxt;->b:Lot;

    .line 306
    .line 307
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 308
    .line 309
    .line 310
    invoke-static {p0}, Lnt;->g(Lot;)Z

    .line 311
    .line 312
    .line 313
    move-result p0

    .line 314
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 315
    .line 316
    .line 317
    move-result-object p0

    .line 318
    return-object p0

    .line 319
    :pswitch_17
    check-cast p0, Lvu;

    .line 320
    .line 321
    const-string v0, "CXCP"

    .line 322
    .line 323
    const-string v1, "Huawei"

    .line 324
    .line 325
    const-string v2, "Samsung"

    .line 326
    .line 327
    sget-object v5, Ld82;->c:Ld82;

    .line 328
    .line 329
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 330
    .line 331
    .line 332
    :try_start_1
    iget-object v5, v5, Ld82;->a:Lfu1;

    .line 333
    .line 334
    invoke-virtual {v5}, Lfu1;->p()Lom1;

    .line 335
    .line 336
    .line 337
    move-result-object v5

    .line 338
    invoke-interface {v5}, Ljava/util/concurrent/Future;->get()Ljava/lang/Object;

    .line 339
    .line 340
    .line 341
    move-result-object v5

    .line 342
    check-cast v5, Lc82;
    :try_end_1
    .catch Ljava/util/concurrent/ExecutionException; {:try_start_1 .. :try_end_1} :catch_1
    .catch Ljava/lang/InterruptedException; {:try_start_1 .. :try_end_1} :catch_0

    .line 343
    .line 344
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 345
    .line 346
    .line 347
    new-instance v6, Ljava/util/ArrayList;

    .line 348
    .line 349
    invoke-direct {v6}, Ljava/util/ArrayList;-><init>()V

    .line 350
    .line 351
    .line 352
    iget-object v7, p0, Lvu;->a:Lot;

    .line 353
    .line 354
    if-nez v7, :cond_5

    .line 355
    .line 356
    invoke-static {}, Lzi3;->g()Z

    .line 357
    .line 358
    .line 359
    move-result p0

    .line 360
    if-eqz p0, :cond_4

    .line 361
    .line 362
    const-string p0, "Failed to enable quirks: camera metadata injection failed"

    .line 363
    .line 364
    invoke-static {v0, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 365
    .line 366
    .line 367
    :cond_4
    new-instance p0, Lf82;

    .line 368
    .line 369
    invoke-direct {p0, v6}, Lf82;-><init>(Ljava/util/ArrayList;)V

    .line 370
    .line 371
    .line 372
    goto/16 :goto_12

    .line 373
    .line 374
    :cond_5
    const-class v0, Landroidx/camera/camera2/compat/quirk/AeFpsRangeLegacyQuirk;

    .line 375
    .line 376
    sget-object v8, Lot;->i:Lnt;

    .line 377
    .line 378
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 379
    .line 380
    .line 381
    invoke-static {v7}, Lnt;->g(Lot;)Z

    .line 382
    .line 383
    .line 384
    move-result v8

    .line 385
    invoke-virtual {v5, v0, v8}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 386
    .line 387
    .line 388
    move-result v0

    .line 389
    if-eqz v0, :cond_6

    .line 390
    .line 391
    new-instance v0, Landroidx/camera/camera2/compat/quirk/AeFpsRangeLegacyQuirk;

    .line 392
    .line 393
    invoke-direct {v0, v7}, Landroidx/camera/camera2/compat/quirk/AeFpsRangeLegacyQuirk;-><init>(Lot;)V

    .line 394
    .line 395
    .line 396
    invoke-virtual {v6, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 397
    .line 398
    .line 399
    :cond_6
    const-class v0, Landroidx/camera/camera2/compat/quirk/AfRegionFlipHorizontallyQuirk;

    .line 400
    .line 401
    sget-object v8, Landroid/os/Build;->MANUFACTURER:Ljava/lang/String;

    .line 402
    .line 403
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 404
    .line 405
    .line 406
    invoke-virtual {v8, v2}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 407
    .line 408
    .line 409
    move-result v8

    .line 410
    if-nez v8, :cond_7

    .line 411
    .line 412
    sget-object v8, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 413
    .line 414
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 415
    .line 416
    .line 417
    invoke-virtual {v8, v2}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 418
    .line 419
    .line 420
    move-result v8

    .line 421
    if-eqz v8, :cond_8

    .line 422
    .line 423
    :cond_7
    sget v8, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 424
    .line 425
    const/16 v9, 0x21

    .line 426
    .line 427
    if-ge v8, v9, :cond_8

    .line 428
    .line 429
    sget-object v8, Landroid/hardware/camera2/CameraCharacteristics;->LENS_FACING:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 430
    .line 431
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 432
    .line 433
    .line 434
    move-object v9, v7

    .line 435
    check-cast v9, Lio;

    .line 436
    .line 437
    invoke-virtual {v9, v8}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 438
    .line 439
    .line 440
    move-result-object v8

    .line 441
    check-cast v8, Ljava/lang/Integer;

    .line 442
    .line 443
    if-eqz v8, :cond_8

    .line 444
    .line 445
    invoke-virtual {v8}, Ljava/lang/Integer;->intValue()I

    .line 446
    .line 447
    .line 448
    move-result v8

    .line 449
    if-nez v8, :cond_8

    .line 450
    .line 451
    move v8, v3

    .line 452
    goto :goto_1

    .line 453
    :cond_8
    move v8, v4

    .line 454
    :goto_1
    invoke-virtual {v5, v0, v8}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 455
    .line 456
    .line 457
    move-result v0

    .line 458
    if-eqz v0, :cond_9

    .line 459
    .line 460
    new-instance v0, Landroidx/camera/camera2/compat/quirk/AfRegionFlipHorizontallyQuirk;

    .line 461
    .line 462
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 463
    .line 464
    .line 465
    invoke-virtual {v6, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 466
    .line 467
    .line 468
    :cond_9
    const-class v0, Landroidx/camera/camera2/compat/quirk/AspectRatioLegacyApi21Quirk;

    .line 469
    .line 470
    invoke-static {v7}, Lnt;->g(Lot;)Z

    .line 471
    .line 472
    .line 473
    invoke-virtual {v5, v0, v4}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 474
    .line 475
    .line 476
    move-result v0

    .line 477
    if-eqz v0, :cond_a

    .line 478
    .line 479
    new-instance v0, Landroidx/camera/camera2/compat/quirk/AspectRatioLegacyApi21Quirk;

    .line 480
    .line 481
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 482
    .line 483
    .line 484
    invoke-virtual {v6, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 485
    .line 486
    .line 487
    :cond_a
    const-class v0, Landroidx/camera/camera2/compat/quirk/CamcorderProfileResolutionQuirk;

    .line 488
    .line 489
    invoke-static {v7}, Lnt;->g(Lot;)Z

    .line 490
    .line 491
    .line 492
    move-result v8

    .line 493
    invoke-virtual {v5, v0, v8}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 494
    .line 495
    .line 496
    move-result v0

    .line 497
    if-eqz v0, :cond_b

    .line 498
    .line 499
    new-instance v0, Landroidx/camera/camera2/compat/quirk/CamcorderProfileResolutionQuirk;

    .line 500
    .line 501
    iget-object p0, p0, Lvu;->b:Lup2;

    .line 502
    .line 503
    invoke-direct {v0, p0}, Landroidx/camera/camera2/compat/quirk/CamcorderProfileResolutionQuirk;-><init>(Lup2;)V

    .line 504
    .line 505
    .line 506
    invoke-virtual {v6, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 507
    .line 508
    .line 509
    :cond_b
    const-class p0, Landroidx/camera/camera2/compat/quirk/CameraNoResponseWhenEnablingFlashQuirk;

    .line 510
    .line 511
    sget-object v0, Landroidx/camera/camera2/compat/quirk/CameraNoResponseWhenEnablingFlashQuirk;->a:Ljava/util/List;

    .line 512
    .line 513
    sget-object v8, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 514
    .line 515
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 516
    .line 517
    .line 518
    sget-object v9, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 519
    .line 520
    invoke-virtual {v8, v9}, Ljava/lang/String;->toUpperCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 521
    .line 522
    .line 523
    move-result-object v8

    .line 524
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 525
    .line 526
    .line 527
    invoke-interface {v0, v8}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 528
    .line 529
    .line 530
    move-result v0

    .line 531
    if-eqz v0, :cond_c

    .line 532
    .line 533
    sget-object v0, Landroid/hardware/camera2/CameraCharacteristics;->LENS_FACING:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 534
    .line 535
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 536
    .line 537
    .line 538
    move-object v8, v7

    .line 539
    check-cast v8, Lio;

    .line 540
    .line 541
    invoke-virtual {v8, v0}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 542
    .line 543
    .line 544
    move-result-object v0

    .line 545
    check-cast v0, Ljava/lang/Integer;

    .line 546
    .line 547
    if-eqz v0, :cond_c

    .line 548
    .line 549
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 550
    .line 551
    .line 552
    move-result v0

    .line 553
    if-ne v0, v3, :cond_c

    .line 554
    .line 555
    move v0, v3

    .line 556
    goto :goto_2

    .line 557
    :cond_c
    move v0, v4

    .line 558
    :goto_2
    invoke-virtual {v5, p0, v0}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 559
    .line 560
    .line 561
    move-result p0

    .line 562
    if-eqz p0, :cond_d

    .line 563
    .line 564
    new-instance p0, Landroidx/camera/camera2/compat/quirk/CameraNoResponseWhenEnablingFlashQuirk;

    .line 565
    .line 566
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 567
    .line 568
    .line 569
    invoke-virtual {v6, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 570
    .line 571
    .line 572
    :cond_d
    const-class p0, Landroidx/camera/camera2/compat/quirk/CaptureSessionStuckQuirk;

    .line 573
    .line 574
    invoke-virtual {v5, p0, v4}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 575
    .line 576
    .line 577
    move-result p0

    .line 578
    if-eqz p0, :cond_e

    .line 579
    .line 580
    new-instance p0, Landroidx/camera/camera2/compat/quirk/CaptureSessionStuckQuirk;

    .line 581
    .line 582
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 583
    .line 584
    .line 585
    invoke-virtual {v6, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 586
    .line 587
    .line 588
    :cond_e
    const-class p0, Landroidx/camera/camera2/compat/quirk/CloseCaptureSessionOnVideoQuirk;

    .line 589
    .line 590
    invoke-virtual {v5, p0, v3}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 591
    .line 592
    .line 593
    move-result p0

    .line 594
    if-eqz p0, :cond_f

    .line 595
    .line 596
    new-instance p0, Landroidx/camera/camera2/compat/quirk/CloseCaptureSessionOnVideoQuirk;

    .line 597
    .line 598
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 599
    .line 600
    .line 601
    invoke-virtual {v6, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 602
    .line 603
    .line 604
    :cond_f
    const-class p0, Landroidx/camera/camera2/compat/quirk/ConfigureSurfaceToSecondarySessionFailQuirk;

    .line 605
    .line 606
    invoke-static {v7}, Lnt;->g(Lot;)Z

    .line 607
    .line 608
    .line 609
    move-result v0

    .line 610
    invoke-virtual {v5, p0, v0}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 611
    .line 612
    .line 613
    move-result p0

    .line 614
    if-eqz p0, :cond_10

    .line 615
    .line 616
    new-instance p0, Landroidx/camera/camera2/compat/quirk/ConfigureSurfaceToSecondarySessionFailQuirk;

    .line 617
    .line 618
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 619
    .line 620
    .line 621
    invoke-virtual {v6, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 622
    .line 623
    .line 624
    :cond_10
    const-class p0, Landroidx/camera/camera2/compat/quirk/FinalizeSessionOnCloseQuirk;

    .line 625
    .line 626
    invoke-virtual {v5, p0, v3}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 627
    .line 628
    .line 629
    move-result p0

    .line 630
    if-eqz p0, :cond_11

    .line 631
    .line 632
    new-instance p0, Landroidx/camera/camera2/compat/quirk/FinalizeSessionOnCloseQuirk;

    .line 633
    .line 634
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 635
    .line 636
    .line 637
    invoke-virtual {v6, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 638
    .line 639
    .line 640
    :cond_11
    const-class p0, Landroidx/camera/camera2/compat/quirk/FlashTooSlowQuirk;

    .line 641
    .line 642
    sget-object v0, Landroidx/camera/camera2/compat/quirk/FlashTooSlowQuirk;->a:Ljava/util/List;

    .line 643
    .line 644
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 645
    .line 646
    .line 647
    move-result-object v0

    .line 648
    :cond_12
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 649
    .line 650
    .line 651
    move-result v8

    .line 652
    if-eqz v8, :cond_13

    .line 653
    .line 654
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 655
    .line 656
    .line 657
    move-result-object v8

    .line 658
    check-cast v8, Ljava/lang/String;

    .line 659
    .line 660
    sget-object v9, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 661
    .line 662
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 663
    .line 664
    .line 665
    sget-object v10, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 666
    .line 667
    invoke-virtual {v9, v10}, Ljava/lang/String;->toUpperCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 668
    .line 669
    .line 670
    move-result-object v9

    .line 671
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 672
    .line 673
    .line 674
    invoke-static {v9, v8, v4}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 675
    .line 676
    .line 677
    move-result v8

    .line 678
    if-eqz v8, :cond_12

    .line 679
    .line 680
    sget-object v0, Landroid/hardware/camera2/CameraCharacteristics;->LENS_FACING:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 681
    .line 682
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 683
    .line 684
    .line 685
    move-object v8, v7

    .line 686
    check-cast v8, Lio;

    .line 687
    .line 688
    invoke-virtual {v8, v0}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 689
    .line 690
    .line 691
    move-result-object v0

    .line 692
    check-cast v0, Ljava/lang/Integer;

    .line 693
    .line 694
    if-eqz v0, :cond_13

    .line 695
    .line 696
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 697
    .line 698
    .line 699
    move-result v0

    .line 700
    if-ne v0, v3, :cond_13

    .line 701
    .line 702
    move v0, v3

    .line 703
    goto :goto_3

    .line 704
    :cond_13
    move v0, v4

    .line 705
    :goto_3
    invoke-virtual {v5, p0, v0}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 706
    .line 707
    .line 708
    move-result p0

    .line 709
    if-eqz p0, :cond_14

    .line 710
    .line 711
    new-instance p0, Landroidx/camera/camera2/compat/quirk/FlashTooSlowQuirk;

    .line 712
    .line 713
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 714
    .line 715
    .line 716
    invoke-virtual {v6, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 717
    .line 718
    .line 719
    :cond_14
    const-class p0, Landroidx/camera/camera2/compat/quirk/ImageCaptureFailWithAutoFlashQuirk;

    .line 720
    .line 721
    sget-object v0, Landroidx/camera/camera2/compat/quirk/ImageCaptureFailWithAutoFlashQuirk;->a:Ljava/util/List;

    .line 722
    .line 723
    sget-object v8, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 724
    .line 725
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 726
    .line 727
    .line 728
    sget-object v9, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 729
    .line 730
    invoke-virtual {v8, v9}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 731
    .line 732
    .line 733
    move-result-object v10

    .line 734
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 735
    .line 736
    .line 737
    invoke-interface {v0, v10}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 738
    .line 739
    .line 740
    move-result v0

    .line 741
    if-eqz v0, :cond_15

    .line 742
    .line 743
    sget-object v0, Landroid/hardware/camera2/CameraCharacteristics;->LENS_FACING:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 744
    .line 745
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 746
    .line 747
    .line 748
    move-object v10, v7

    .line 749
    check-cast v10, Lio;

    .line 750
    .line 751
    invoke-virtual {v10, v0}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 752
    .line 753
    .line 754
    move-result-object v0

    .line 755
    check-cast v0, Ljava/lang/Integer;

    .line 756
    .line 757
    if-eqz v0, :cond_15

    .line 758
    .line 759
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 760
    .line 761
    .line 762
    move-result v0

    .line 763
    if-nez v0, :cond_15

    .line 764
    .line 765
    move v0, v3

    .line 766
    goto :goto_4

    .line 767
    :cond_15
    move v0, v4

    .line 768
    :goto_4
    invoke-virtual {v5, p0, v0}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 769
    .line 770
    .line 771
    move-result p0

    .line 772
    if-eqz p0, :cond_16

    .line 773
    .line 774
    new-instance p0, Landroidx/camera/camera2/compat/quirk/ImageCaptureFailWithAutoFlashQuirk;

    .line 775
    .line 776
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 777
    .line 778
    .line 779
    invoke-virtual {v6, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 780
    .line 781
    .line 782
    :cond_16
    const-class p0, Landroidx/camera/camera2/compat/quirk/ImageCaptureFlashNotFireQuirk;

    .line 783
    .line 784
    sget-object v0, Landroidx/camera/camera2/compat/quirk/ImageCaptureFlashNotFireQuirk;->b:Ljava/util/List;

    .line 785
    .line 786
    invoke-virtual {v8, v9}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 787
    .line 788
    .line 789
    move-result-object v10

    .line 790
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 791
    .line 792
    .line 793
    invoke-interface {v0, v10}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 794
    .line 795
    .line 796
    move-result v0

    .line 797
    if-eqz v0, :cond_17

    .line 798
    .line 799
    sget-object v0, Landroid/hardware/camera2/CameraCharacteristics;->LENS_FACING:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 800
    .line 801
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 802
    .line 803
    .line 804
    move-object v10, v7

    .line 805
    check-cast v10, Lio;

    .line 806
    .line 807
    invoke-virtual {v10, v0}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 808
    .line 809
    .line 810
    move-result-object v0

    .line 811
    check-cast v0, Ljava/lang/Integer;

    .line 812
    .line 813
    if-eqz v0, :cond_17

    .line 814
    .line 815
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 816
    .line 817
    .line 818
    move-result v0

    .line 819
    if-nez v0, :cond_17

    .line 820
    .line 821
    move v0, v3

    .line 822
    goto :goto_5

    .line 823
    :cond_17
    move v0, v4

    .line 824
    :goto_5
    sget-object v10, Landroidx/camera/camera2/compat/quirk/ImageCaptureFlashNotFireQuirk;->a:Ljava/util/List;

    .line 825
    .line 826
    invoke-virtual {v8, v9}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 827
    .line 828
    .line 829
    move-result-object v11

    .line 830
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 831
    .line 832
    .line 833
    invoke-interface {v10, v11}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 834
    .line 835
    .line 836
    move-result v10

    .line 837
    if-nez v0, :cond_18

    .line 838
    .line 839
    if-nez v10, :cond_18

    .line 840
    .line 841
    move v0, v4

    .line 842
    goto :goto_6

    .line 843
    :cond_18
    move v0, v3

    .line 844
    :goto_6
    invoke-virtual {v5, p0, v0}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 845
    .line 846
    .line 847
    move-result p0

    .line 848
    if-eqz p0, :cond_19

    .line 849
    .line 850
    new-instance p0, Landroidx/camera/camera2/compat/quirk/ImageCaptureFlashNotFireQuirk;

    .line 851
    .line 852
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 853
    .line 854
    .line 855
    invoke-virtual {v6, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 856
    .line 857
    .line 858
    :cond_19
    const-class p0, Landroidx/camera/camera2/compat/quirk/ImageCaptureWashedOutImageQuirk;

    .line 859
    .line 860
    sget-object v0, Landroidx/camera/camera2/compat/quirk/ImageCaptureWashedOutImageQuirk;->a:Ljava/util/List;

    .line 861
    .line 862
    invoke-virtual {v8, v9}, Ljava/lang/String;->toUpperCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 863
    .line 864
    .line 865
    move-result-object v10

    .line 866
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 867
    .line 868
    .line 869
    invoke-interface {v0, v10}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 870
    .line 871
    .line 872
    move-result v0

    .line 873
    if-eqz v0, :cond_1a

    .line 874
    .line 875
    sget-object v0, Landroid/hardware/camera2/CameraCharacteristics;->LENS_FACING:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 876
    .line 877
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 878
    .line 879
    .line 880
    move-object v10, v7

    .line 881
    check-cast v10, Lio;

    .line 882
    .line 883
    invoke-virtual {v10, v0}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 884
    .line 885
    .line 886
    move-result-object v0

    .line 887
    check-cast v0, Ljava/lang/Integer;

    .line 888
    .line 889
    if-eqz v0, :cond_1a

    .line 890
    .line 891
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 892
    .line 893
    .line 894
    move-result v0

    .line 895
    if-ne v0, v3, :cond_1a

    .line 896
    .line 897
    move v0, v3

    .line 898
    goto :goto_7

    .line 899
    :cond_1a
    move v0, v4

    .line 900
    :goto_7
    invoke-virtual {v5, p0, v0}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 901
    .line 902
    .line 903
    move-result p0

    .line 904
    if-eqz p0, :cond_1b

    .line 905
    .line 906
    new-instance p0, Landroidx/camera/camera2/compat/quirk/ImageCaptureWashedOutImageQuirk;

    .line 907
    .line 908
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 909
    .line 910
    .line 911
    invoke-virtual {v6, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 912
    .line 913
    .line 914
    :cond_1b
    const-class p0, Landroidx/camera/camera2/compat/quirk/ImageCaptureWithFlashUnderexposureQuirk;

    .line 915
    .line 916
    sget-object v0, Landroidx/camera/camera2/compat/quirk/ImageCaptureWithFlashUnderexposureQuirk;->a:Ljava/util/List;

    .line 917
    .line 918
    invoke-virtual {v8, v9}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 919
    .line 920
    .line 921
    move-result-object v10

    .line 922
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 923
    .line 924
    .line 925
    invoke-interface {v0, v10}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 926
    .line 927
    .line 928
    move-result v0

    .line 929
    if-eqz v0, :cond_1c

    .line 930
    .line 931
    sget-object v0, Landroid/hardware/camera2/CameraCharacteristics;->LENS_FACING:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 932
    .line 933
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 934
    .line 935
    .line 936
    move-object v10, v7

    .line 937
    check-cast v10, Lio;

    .line 938
    .line 939
    invoke-virtual {v10, v0}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 940
    .line 941
    .line 942
    move-result-object v0

    .line 943
    check-cast v0, Ljava/lang/Integer;

    .line 944
    .line 945
    if-eqz v0, :cond_1c

    .line 946
    .line 947
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 948
    .line 949
    .line 950
    move-result v0

    .line 951
    if-ne v0, v3, :cond_1c

    .line 952
    .line 953
    move v0, v3

    .line 954
    goto :goto_8

    .line 955
    :cond_1c
    move v0, v4

    .line 956
    :goto_8
    invoke-virtual {v5, p0, v0}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 957
    .line 958
    .line 959
    move-result p0

    .line 960
    if-eqz p0, :cond_1d

    .line 961
    .line 962
    new-instance p0, Landroidx/camera/camera2/compat/quirk/ImageCaptureWithFlashUnderexposureQuirk;

    .line 963
    .line 964
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 965
    .line 966
    .line 967
    invoke-virtual {v6, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 968
    .line 969
    .line 970
    :cond_1d
    const-class p0, Landroidx/camera/camera2/compat/quirk/JpegHalCorruptImageQuirk;

    .line 971
    .line 972
    sget-object v0, Landroidx/camera/camera2/compat/quirk/JpegHalCorruptImageQuirk;->a:Ljava/util/List;

    .line 973
    .line 974
    sget-object v10, Landroid/os/Build;->DEVICE:Ljava/lang/String;

    .line 975
    .line 976
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 977
    .line 978
    .line 979
    invoke-virtual {v10, v9}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 980
    .line 981
    .line 982
    move-result-object v10

    .line 983
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 984
    .line 985
    .line 986
    invoke-interface {v0, v10}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 987
    .line 988
    .line 989
    move-result v0

    .line 990
    invoke-virtual {v5, p0, v0}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 991
    .line 992
    .line 993
    move-result p0

    .line 994
    if-eqz p0, :cond_1e

    .line 995
    .line 996
    new-instance p0, Landroidx/camera/camera2/compat/quirk/JpegHalCorruptImageQuirk;

    .line 997
    .line 998
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 999
    .line 1000
    .line 1001
    invoke-virtual {v6, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1002
    .line 1003
    .line 1004
    :cond_1e
    const-class p0, Landroidx/camera/camera2/compat/quirk/JpegCaptureDownsizingQuirk;

    .line 1005
    .line 1006
    sget-object v0, Landroidx/camera/camera2/compat/quirk/JpegCaptureDownsizingQuirk;->a:Landroidx/camera/camera2/compat/quirk/JpegCaptureDownsizingQuirk;

    .line 1007
    .line 1008
    sget-object v10, Landroidx/camera/camera2/compat/quirk/JpegCaptureDownsizingQuirk;->b:Ljava/util/Set;

    .line 1009
    .line 1010
    invoke-virtual {v8, v9}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 1011
    .line 1012
    .line 1013
    move-result-object v8

    .line 1014
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1015
    .line 1016
    .line 1017
    invoke-interface {v10, v8}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 1018
    .line 1019
    .line 1020
    move-result v8

    .line 1021
    if-eqz v8, :cond_1f

    .line 1022
    .line 1023
    sget-object v8, Landroid/hardware/camera2/CameraCharacteristics;->LENS_FACING:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 1024
    .line 1025
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1026
    .line 1027
    .line 1028
    move-object v9, v7

    .line 1029
    check-cast v9, Lio;

    .line 1030
    .line 1031
    invoke-virtual {v9, v8}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 1032
    .line 1033
    .line 1034
    move-result-object v8

    .line 1035
    check-cast v8, Ljava/lang/Integer;

    .line 1036
    .line 1037
    if-eqz v8, :cond_1f

    .line 1038
    .line 1039
    invoke-virtual {v8}, Ljava/lang/Integer;->intValue()I

    .line 1040
    .line 1041
    .line 1042
    move-result v8

    .line 1043
    if-nez v8, :cond_1f

    .line 1044
    .line 1045
    move v8, v3

    .line 1046
    goto :goto_9

    .line 1047
    :cond_1f
    move v8, v4

    .line 1048
    :goto_9
    invoke-virtual {v5, p0, v8}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1049
    .line 1050
    .line 1051
    move-result p0

    .line 1052
    if-eqz p0, :cond_20

    .line 1053
    .line 1054
    invoke-virtual {v6, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1055
    .line 1056
    .line 1057
    :cond_20
    const-class p0, Landroidx/camera/camera2/compat/quirk/PreviewOrientationIncorrectQuirk;

    .line 1058
    .line 1059
    sget-object v0, Lot;->i:Lnt;

    .line 1060
    .line 1061
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1062
    .line 1063
    .line 1064
    invoke-static {v7}, Lnt;->g(Lot;)Z

    .line 1065
    .line 1066
    .line 1067
    move-result v0

    .line 1068
    invoke-virtual {v5, p0, v0}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1069
    .line 1070
    .line 1071
    move-result p0

    .line 1072
    if-eqz p0, :cond_21

    .line 1073
    .line 1074
    new-instance p0, Landroidx/camera/camera2/compat/quirk/PreviewOrientationIncorrectQuirk;

    .line 1075
    .line 1076
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 1077
    .line 1078
    .line 1079
    invoke-virtual {v6, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1080
    .line 1081
    .line 1082
    :cond_21
    const-class p0, Landroidx/camera/camera2/compat/quirk/TextureViewIsClosedQuirk;

    .line 1083
    .line 1084
    invoke-virtual {v5, p0, v4}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1085
    .line 1086
    .line 1087
    move-result p0

    .line 1088
    if-eqz p0, :cond_22

    .line 1089
    .line 1090
    new-instance p0, Landroidx/camera/camera2/compat/quirk/TextureViewIsClosedQuirk;

    .line 1091
    .line 1092
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 1093
    .line 1094
    .line 1095
    invoke-virtual {v6, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1096
    .line 1097
    .line 1098
    :cond_22
    const-class p0, Landroidx/camera/camera2/compat/quirk/TorchFlashRequiredFor3aUpdateQuirk;

    .line 1099
    .line 1100
    sget-object v0, Landroidx/camera/camera2/compat/quirk/TorchFlashRequiredFor3aUpdateQuirk;->a:Ljava/util/ArrayList;

    .line 1101
    .line 1102
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 1103
    .line 1104
    .line 1105
    move-result v8

    .line 1106
    move v9, v4

    .line 1107
    :cond_23
    if-ge v9, v8, :cond_24

    .line 1108
    .line 1109
    invoke-virtual {v0, v9}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 1110
    .line 1111
    .line 1112
    move-result-object v10

    .line 1113
    add-int/lit8 v9, v9, 0x1

    .line 1114
    .line 1115
    check-cast v10, Ljava/lang/String;

    .line 1116
    .line 1117
    sget-object v11, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 1118
    .line 1119
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1120
    .line 1121
    .line 1122
    sget-object v12, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 1123
    .line 1124
    invoke-virtual {v11, v12}, Ljava/lang/String;->toUpperCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 1125
    .line 1126
    .line 1127
    move-result-object v11

    .line 1128
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1129
    .line 1130
    .line 1131
    invoke-virtual {v11, v10}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 1132
    .line 1133
    .line 1134
    move-result v10

    .line 1135
    if-eqz v10, :cond_23

    .line 1136
    .line 1137
    sget-object v0, Landroid/hardware/camera2/CameraCharacteristics;->LENS_FACING:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 1138
    .line 1139
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1140
    .line 1141
    .line 1142
    move-object v8, v7

    .line 1143
    check-cast v8, Lio;

    .line 1144
    .line 1145
    invoke-virtual {v8, v0}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 1146
    .line 1147
    .line 1148
    move-result-object v0

    .line 1149
    check-cast v0, Ljava/lang/Integer;

    .line 1150
    .line 1151
    if-eqz v0, :cond_24

    .line 1152
    .line 1153
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 1154
    .line 1155
    .line 1156
    move-result v0

    .line 1157
    if-nez v0, :cond_24

    .line 1158
    .line 1159
    move v0, v3

    .line 1160
    goto :goto_a

    .line 1161
    :cond_24
    move v0, v4

    .line 1162
    :goto_a
    invoke-virtual {v5, p0, v0}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1163
    .line 1164
    .line 1165
    move-result p0

    .line 1166
    if-eqz p0, :cond_25

    .line 1167
    .line 1168
    new-instance p0, Landroidx/camera/camera2/compat/quirk/TorchFlashRequiredFor3aUpdateQuirk;

    .line 1169
    .line 1170
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 1171
    .line 1172
    .line 1173
    invoke-virtual {v6, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1174
    .line 1175
    .line 1176
    :cond_25
    const-class p0, Landroidx/camera/camera2/compat/quirk/YuvImageOnePixelShiftQuirk;

    .line 1177
    .line 1178
    const-string v0, "Motorola"

    .line 1179
    .line 1180
    sget-object v8, Landroid/os/Build;->MANUFACTURER:Ljava/lang/String;

    .line 1181
    .line 1182
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1183
    .line 1184
    .line 1185
    invoke-virtual {v8, v0}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1186
    .line 1187
    .line 1188
    move-result v9

    .line 1189
    if-nez v9, :cond_26

    .line 1190
    .line 1191
    sget-object v9, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 1192
    .line 1193
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1194
    .line 1195
    .line 1196
    invoke-virtual {v9, v0}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1197
    .line 1198
    .line 1199
    move-result v0

    .line 1200
    if-eqz v0, :cond_27

    .line 1201
    .line 1202
    :cond_26
    const-string v0, "MotoG3"

    .line 1203
    .line 1204
    sget-object v9, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 1205
    .line 1206
    invoke-virtual {v0, v9}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1207
    .line 1208
    .line 1209
    move-result v0

    .line 1210
    if-nez v0, :cond_31

    .line 1211
    .line 1212
    :cond_27
    invoke-virtual {v8, v2}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1213
    .line 1214
    .line 1215
    move-result v0

    .line 1216
    if-nez v0, :cond_28

    .line 1217
    .line 1218
    sget-object v0, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 1219
    .line 1220
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1221
    .line 1222
    .line 1223
    invoke-virtual {v0, v2}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1224
    .line 1225
    .line 1226
    move-result v0

    .line 1227
    if-eqz v0, :cond_29

    .line 1228
    .line 1229
    :cond_28
    const-string v0, "SM-G532F"

    .line 1230
    .line 1231
    sget-object v9, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 1232
    .line 1233
    invoke-virtual {v0, v9}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1234
    .line 1235
    .line 1236
    move-result v0

    .line 1237
    if-nez v0, :cond_31

    .line 1238
    .line 1239
    :cond_29
    invoke-virtual {v8, v2}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1240
    .line 1241
    .line 1242
    move-result v0

    .line 1243
    if-nez v0, :cond_2a

    .line 1244
    .line 1245
    sget-object v0, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 1246
    .line 1247
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1248
    .line 1249
    .line 1250
    invoke-virtual {v0, v2}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1251
    .line 1252
    .line 1253
    move-result v0

    .line 1254
    if-eqz v0, :cond_2b

    .line 1255
    .line 1256
    :cond_2a
    const-string v0, "SM-J700F"

    .line 1257
    .line 1258
    sget-object v9, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 1259
    .line 1260
    invoke-virtual {v0, v9}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1261
    .line 1262
    .line 1263
    move-result v0

    .line 1264
    if-nez v0, :cond_31

    .line 1265
    .line 1266
    :cond_2b
    invoke-virtual {v8, v2}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1267
    .line 1268
    .line 1269
    move-result v0

    .line 1270
    if-nez v0, :cond_2c

    .line 1271
    .line 1272
    sget-object v0, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 1273
    .line 1274
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1275
    .line 1276
    .line 1277
    invoke-virtual {v0, v2}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1278
    .line 1279
    .line 1280
    move-result v0

    .line 1281
    if-eqz v0, :cond_2d

    .line 1282
    .line 1283
    :cond_2c
    const-string v0, "SM-A920F"

    .line 1284
    .line 1285
    sget-object v9, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 1286
    .line 1287
    invoke-virtual {v0, v9}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1288
    .line 1289
    .line 1290
    move-result v0

    .line 1291
    if-nez v0, :cond_31

    .line 1292
    .line 1293
    :cond_2d
    invoke-virtual {v8, v2}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1294
    .line 1295
    .line 1296
    move-result v0

    .line 1297
    if-nez v0, :cond_2e

    .line 1298
    .line 1299
    sget-object v0, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 1300
    .line 1301
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1302
    .line 1303
    .line 1304
    invoke-virtual {v0, v2}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1305
    .line 1306
    .line 1307
    move-result v0

    .line 1308
    if-eqz v0, :cond_2f

    .line 1309
    .line 1310
    :cond_2e
    const-string v0, "SM-J415F"

    .line 1311
    .line 1312
    sget-object v9, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 1313
    .line 1314
    invoke-virtual {v0, v9}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1315
    .line 1316
    .line 1317
    move-result v0

    .line 1318
    if-nez v0, :cond_31

    .line 1319
    .line 1320
    :cond_2f
    const-string v0, "Xiaomi"

    .line 1321
    .line 1322
    invoke-virtual {v8, v0}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1323
    .line 1324
    .line 1325
    move-result v9

    .line 1326
    if-nez v9, :cond_30

    .line 1327
    .line 1328
    sget-object v9, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 1329
    .line 1330
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1331
    .line 1332
    .line 1333
    invoke-virtual {v9, v0}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1334
    .line 1335
    .line 1336
    move-result v0

    .line 1337
    if-eqz v0, :cond_32

    .line 1338
    .line 1339
    :cond_30
    const-string v0, "Mi A1"

    .line 1340
    .line 1341
    sget-object v9, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 1342
    .line 1343
    invoke-virtual {v0, v9}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1344
    .line 1345
    .line 1346
    move-result v0

    .line 1347
    if-eqz v0, :cond_32

    .line 1348
    .line 1349
    :cond_31
    move v0, v3

    .line 1350
    goto :goto_b

    .line 1351
    :cond_32
    move v0, v4

    .line 1352
    :goto_b
    invoke-virtual {v5, p0, v0}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1353
    .line 1354
    .line 1355
    move-result p0

    .line 1356
    if-eqz p0, :cond_33

    .line 1357
    .line 1358
    new-instance p0, Landroidx/camera/camera2/compat/quirk/YuvImageOnePixelShiftQuirk;

    .line 1359
    .line 1360
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 1361
    .line 1362
    .line 1363
    invoke-virtual {v6, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1364
    .line 1365
    .line 1366
    :cond_33
    const-class p0, Landroidx/camera/camera2/compat/quirk/PreviewStretchWhenVideoCaptureIsBoundQuirk;

    .line 1367
    .line 1368
    invoke-virtual {v8, v1}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1369
    .line 1370
    .line 1371
    move-result v0

    .line 1372
    if-nez v0, :cond_34

    .line 1373
    .line 1374
    sget-object v0, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 1375
    .line 1376
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1377
    .line 1378
    .line 1379
    invoke-virtual {v0, v1}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1380
    .line 1381
    .line 1382
    move-result v0

    .line 1383
    if-eqz v0, :cond_35

    .line 1384
    .line 1385
    :cond_34
    const-string v0, "HUAWEI ALE-L04"

    .line 1386
    .line 1387
    sget-object v9, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 1388
    .line 1389
    invoke-virtual {v0, v9}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1390
    .line 1391
    .line 1392
    move-result v0

    .line 1393
    if-nez v0, :cond_3f

    .line 1394
    .line 1395
    :cond_35
    invoke-virtual {v8, v2}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1396
    .line 1397
    .line 1398
    move-result v0

    .line 1399
    if-nez v0, :cond_36

    .line 1400
    .line 1401
    sget-object v0, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 1402
    .line 1403
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1404
    .line 1405
    .line 1406
    invoke-virtual {v0, v2}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1407
    .line 1408
    .line 1409
    move-result v0

    .line 1410
    if-eqz v0, :cond_37

    .line 1411
    .line 1412
    :cond_36
    const-string v0, "sm-j320f"

    .line 1413
    .line 1414
    sget-object v9, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 1415
    .line 1416
    invoke-virtual {v0, v9}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1417
    .line 1418
    .line 1419
    move-result v0

    .line 1420
    if-nez v0, :cond_3f

    .line 1421
    .line 1422
    :cond_37
    invoke-virtual {v8, v2}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1423
    .line 1424
    .line 1425
    move-result v0

    .line 1426
    if-nez v0, :cond_38

    .line 1427
    .line 1428
    sget-object v0, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 1429
    .line 1430
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1431
    .line 1432
    .line 1433
    invoke-virtual {v0, v2}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1434
    .line 1435
    .line 1436
    move-result v0

    .line 1437
    if-eqz v0, :cond_39

    .line 1438
    .line 1439
    :cond_38
    const-string v0, "sm-j700f"

    .line 1440
    .line 1441
    sget-object v9, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 1442
    .line 1443
    invoke-virtual {v0, v9}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1444
    .line 1445
    .line 1446
    move-result v0

    .line 1447
    if-nez v0, :cond_3f

    .line 1448
    .line 1449
    :cond_39
    invoke-virtual {v8, v2}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1450
    .line 1451
    .line 1452
    move-result v0

    .line 1453
    if-nez v0, :cond_3a

    .line 1454
    .line 1455
    sget-object v0, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 1456
    .line 1457
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1458
    .line 1459
    .line 1460
    invoke-virtual {v0, v2}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1461
    .line 1462
    .line 1463
    move-result v0

    .line 1464
    if-eqz v0, :cond_3b

    .line 1465
    .line 1466
    :cond_3a
    const-string v0, "sm-j111f"

    .line 1467
    .line 1468
    sget-object v9, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 1469
    .line 1470
    invoke-virtual {v0, v9}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1471
    .line 1472
    .line 1473
    move-result v0

    .line 1474
    if-nez v0, :cond_3f

    .line 1475
    .line 1476
    :cond_3b
    const-string v0, "Oppo"

    .line 1477
    .line 1478
    invoke-virtual {v8, v0}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1479
    .line 1480
    .line 1481
    move-result v9

    .line 1482
    if-nez v9, :cond_3c

    .line 1483
    .line 1484
    sget-object v9, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 1485
    .line 1486
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1487
    .line 1488
    .line 1489
    invoke-virtual {v9, v0}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1490
    .line 1491
    .line 1492
    move-result v0

    .line 1493
    if-eqz v0, :cond_3d

    .line 1494
    .line 1495
    :cond_3c
    const-string v0, "A37F"

    .line 1496
    .line 1497
    sget-object v9, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 1498
    .line 1499
    invoke-virtual {v0, v9}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1500
    .line 1501
    .line 1502
    move-result v0

    .line 1503
    if-nez v0, :cond_3f

    .line 1504
    .line 1505
    :cond_3d
    invoke-virtual {v8, v2}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1506
    .line 1507
    .line 1508
    move-result v0

    .line 1509
    if-nez v0, :cond_3e

    .line 1510
    .line 1511
    sget-object v0, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 1512
    .line 1513
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1514
    .line 1515
    .line 1516
    invoke-virtual {v0, v2}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1517
    .line 1518
    .line 1519
    move-result v0

    .line 1520
    if-eqz v0, :cond_40

    .line 1521
    .line 1522
    :cond_3e
    const-string v0, "sm-j510fn"

    .line 1523
    .line 1524
    sget-object v9, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 1525
    .line 1526
    invoke-virtual {v0, v9}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1527
    .line 1528
    .line 1529
    move-result v0

    .line 1530
    if-eqz v0, :cond_40

    .line 1531
    .line 1532
    :cond_3f
    move v0, v3

    .line 1533
    goto :goto_c

    .line 1534
    :cond_40
    move v0, v4

    .line 1535
    :goto_c
    invoke-virtual {v5, p0, v0}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1536
    .line 1537
    .line 1538
    move-result p0

    .line 1539
    if-eqz p0, :cond_41

    .line 1540
    .line 1541
    new-instance p0, Landroidx/camera/camera2/compat/quirk/PreviewStretchWhenVideoCaptureIsBoundQuirk;

    .line 1542
    .line 1543
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 1544
    .line 1545
    .line 1546
    invoke-virtual {v6, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1547
    .line 1548
    .line 1549
    :cond_41
    const-class p0, Landroidx/camera/camera2/compat/quirk/PreviewDelayWhenVideoCaptureIsBoundQuirk;

    .line 1550
    .line 1551
    invoke-virtual {v8, v1}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1552
    .line 1553
    .line 1554
    move-result v0

    .line 1555
    if-nez v0, :cond_42

    .line 1556
    .line 1557
    sget-object v0, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 1558
    .line 1559
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1560
    .line 1561
    .line 1562
    invoke-virtual {v0, v1}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1563
    .line 1564
    .line 1565
    move-result v0

    .line 1566
    if-nez v0, :cond_42

    .line 1567
    .line 1568
    move v0, v4

    .line 1569
    goto :goto_d

    .line 1570
    :cond_42
    move v0, v3

    .line 1571
    :goto_d
    invoke-virtual {v5, p0, v0}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1572
    .line 1573
    .line 1574
    move-result p0

    .line 1575
    if-eqz p0, :cond_43

    .line 1576
    .line 1577
    new-instance p0, Landroidx/camera/camera2/compat/quirk/PreviewDelayWhenVideoCaptureIsBoundQuirk;

    .line 1578
    .line 1579
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 1580
    .line 1581
    .line 1582
    invoke-virtual {v6, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1583
    .line 1584
    .line 1585
    :cond_43
    const-class p0, Landroidx/camera/camera2/compat/quirk/QuickSuccessiveImageCaptureFailsRepeatingRequestQuirk;

    .line 1586
    .line 1587
    invoke-virtual {v8, v2}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1588
    .line 1589
    .line 1590
    move-result v0

    .line 1591
    if-nez v0, :cond_44

    .line 1592
    .line 1593
    sget-object v0, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 1594
    .line 1595
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1596
    .line 1597
    .line 1598
    invoke-virtual {v0, v2}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1599
    .line 1600
    .line 1601
    move-result v0

    .line 1602
    if-eqz v0, :cond_45

    .line 1603
    .line 1604
    :cond_44
    sget-object v0, Lot;->i:Lnt;

    .line 1605
    .line 1606
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1607
    .line 1608
    .line 1609
    invoke-static {v7}, Lnt;->g(Lot;)Z

    .line 1610
    .line 1611
    .line 1612
    move-result v0

    .line 1613
    if-eqz v0, :cond_45

    .line 1614
    .line 1615
    move v0, v3

    .line 1616
    goto :goto_e

    .line 1617
    :cond_45
    move v0, v4

    .line 1618
    :goto_e
    invoke-virtual {v5, p0, v0}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1619
    .line 1620
    .line 1621
    move-result p0

    .line 1622
    if-eqz p0, :cond_46

    .line 1623
    .line 1624
    new-instance p0, Landroidx/camera/camera2/compat/quirk/QuickSuccessiveImageCaptureFailsRepeatingRequestQuirk;

    .line 1625
    .line 1626
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 1627
    .line 1628
    .line 1629
    invoke-virtual {v6, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1630
    .line 1631
    .line 1632
    :cond_46
    const-class p0, Landroidx/camera/camera2/compat/quirk/ImageCaptureFailedWhenVideoCaptureIsBoundQuirk;

    .line 1633
    .line 1634
    invoke-static {}, Lpy0;->a()Z

    .line 1635
    .line 1636
    .line 1637
    move-result v0

    .line 1638
    if-nez v0, :cond_48

    .line 1639
    .line 1640
    invoke-static {}, Lpy0;->b()Z

    .line 1641
    .line 1642
    .line 1643
    move-result v0

    .line 1644
    if-nez v0, :cond_48

    .line 1645
    .line 1646
    invoke-static {}, Lpy0;->g()Z

    .line 1647
    .line 1648
    .line 1649
    move-result v0

    .line 1650
    if-nez v0, :cond_48

    .line 1651
    .line 1652
    invoke-static {}, Lpy0;->d()Z

    .line 1653
    .line 1654
    .line 1655
    move-result v0

    .line 1656
    if-nez v0, :cond_48

    .line 1657
    .line 1658
    const-string v0, "pixel 4 xl"

    .line 1659
    .line 1660
    sget-object v2, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 1661
    .line 1662
    invoke-virtual {v0, v2}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1663
    .line 1664
    .line 1665
    move-result v0

    .line 1666
    if-eqz v0, :cond_47

    .line 1667
    .line 1668
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 1669
    .line 1670
    const/16 v2, 0x1d

    .line 1671
    .line 1672
    if-eq v0, v2, :cond_48

    .line 1673
    .line 1674
    :cond_47
    invoke-static {}, Lpy0;->c()Z

    .line 1675
    .line 1676
    .line 1677
    move-result v0

    .line 1678
    if-nez v0, :cond_48

    .line 1679
    .line 1680
    invoke-static {}, Lpy0;->f()Z

    .line 1681
    .line 1682
    .line 1683
    move-result v0

    .line 1684
    if-nez v0, :cond_48

    .line 1685
    .line 1686
    invoke-static {}, Lpy0;->e()Z

    .line 1687
    .line 1688
    .line 1689
    move-result v0

    .line 1690
    if-nez v0, :cond_48

    .line 1691
    .line 1692
    invoke-static {}, Ld43;->d()Z

    .line 1693
    .line 1694
    .line 1695
    move-result v0

    .line 1696
    if-nez v0, :cond_48

    .line 1697
    .line 1698
    move v0, v4

    .line 1699
    goto :goto_f

    .line 1700
    :cond_48
    move v0, v3

    .line 1701
    :goto_f
    invoke-virtual {v5, p0, v0}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1702
    .line 1703
    .line 1704
    move-result p0

    .line 1705
    if-eqz p0, :cond_49

    .line 1706
    .line 1707
    new-instance p0, Landroidx/camera/camera2/compat/quirk/ImageCaptureFailedWhenVideoCaptureIsBoundQuirk;

    .line 1708
    .line 1709
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 1710
    .line 1711
    .line 1712
    invoke-virtual {v6, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1713
    .line 1714
    .line 1715
    :cond_49
    const-class p0, Landroidx/camera/camera2/compat/quirk/TemporalNoiseQuirk;

    .line 1716
    .line 1717
    const-string v0, "Pixel 8"

    .line 1718
    .line 1719
    sget-object v2, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 1720
    .line 1721
    invoke-virtual {v0, v2}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1722
    .line 1723
    .line 1724
    move-result v0

    .line 1725
    if-eqz v0, :cond_4a

    .line 1726
    .line 1727
    sget-object v0, Landroid/hardware/camera2/CameraCharacteristics;->LENS_FACING:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 1728
    .line 1729
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1730
    .line 1731
    .line 1732
    move-object v9, v7

    .line 1733
    check-cast v9, Lio;

    .line 1734
    .line 1735
    invoke-virtual {v9, v0}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 1736
    .line 1737
    .line 1738
    move-result-object v0

    .line 1739
    check-cast v0, Ljava/lang/Integer;

    .line 1740
    .line 1741
    if-eqz v0, :cond_4a

    .line 1742
    .line 1743
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 1744
    .line 1745
    .line 1746
    move-result v0

    .line 1747
    if-nez v0, :cond_4a

    .line 1748
    .line 1749
    move v0, v3

    .line 1750
    goto :goto_10

    .line 1751
    :cond_4a
    move v0, v4

    .line 1752
    :goto_10
    invoke-virtual {v5, p0, v0}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1753
    .line 1754
    .line 1755
    move-result p0

    .line 1756
    if-eqz p0, :cond_4b

    .line 1757
    .line 1758
    new-instance p0, Landroidx/camera/camera2/compat/quirk/TemporalNoiseQuirk;

    .line 1759
    .line 1760
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 1761
    .line 1762
    .line 1763
    invoke-virtual {v6, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1764
    .line 1765
    .line 1766
    :cond_4b
    const-class p0, Landroidx/camera/camera2/compat/quirk/ImageCaptureFailedForVideoSnapshotQuirk;

    .line 1767
    .line 1768
    sget-object v0, Landroidx/camera/camera2/compat/quirk/ImageCaptureFailedForVideoSnapshotQuirk;->a:Ljava/util/Set;

    .line 1769
    .line 1770
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1771
    .line 1772
    .line 1773
    sget-object v9, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 1774
    .line 1775
    invoke-virtual {v2, v9}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 1776
    .line 1777
    .line 1778
    move-result-object v9

    .line 1779
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1780
    .line 1781
    .line 1782
    invoke-interface {v0, v9}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 1783
    .line 1784
    .line 1785
    move-result v0

    .line 1786
    if-nez v0, :cond_4e

    .line 1787
    .line 1788
    invoke-static {}, Ld43;->d()Z

    .line 1789
    .line 1790
    .line 1791
    move-result v0

    .line 1792
    if-nez v0, :cond_4e

    .line 1793
    .line 1794
    invoke-virtual {v8, v1}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1795
    .line 1796
    .line 1797
    move-result v0

    .line 1798
    if-nez v0, :cond_4c

    .line 1799
    .line 1800
    sget-object v0, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 1801
    .line 1802
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1803
    .line 1804
    .line 1805
    invoke-virtual {v0, v1}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1806
    .line 1807
    .line 1808
    move-result v0

    .line 1809
    if-eqz v0, :cond_4d

    .line 1810
    .line 1811
    :cond_4c
    const-string v0, "FIG-LX1"

    .line 1812
    .line 1813
    invoke-virtual {v0, v2}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1814
    .line 1815
    .line 1816
    move-result v0

    .line 1817
    if-nez v0, :cond_4e

    .line 1818
    .line 1819
    :cond_4d
    move v0, v4

    .line 1820
    goto :goto_11

    .line 1821
    :cond_4e
    move v0, v3

    .line 1822
    :goto_11
    invoke-virtual {v5, p0, v0}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1823
    .line 1824
    .line 1825
    move-result p0

    .line 1826
    if-eqz p0, :cond_4f

    .line 1827
    .line 1828
    new-instance p0, Landroidx/camera/camera2/compat/quirk/ImageCaptureFailedForVideoSnapshotQuirk;

    .line 1829
    .line 1830
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 1831
    .line 1832
    .line 1833
    invoke-virtual {v6, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1834
    .line 1835
    .line 1836
    :cond_4f
    const-class p0, Landroidx/camera/camera2/compat/quirk/AbnormalStreamWhenImageAnalysisBindWithTemplateRecordQuirk;

    .line 1837
    .line 1838
    invoke-static {}, Lkj3;->b()Z

    .line 1839
    .line 1840
    .line 1841
    move-result v0

    .line 1842
    invoke-virtual {v5, p0, v0}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1843
    .line 1844
    .line 1845
    move-result p0

    .line 1846
    if-eqz p0, :cond_50

    .line 1847
    .line 1848
    new-instance p0, Landroidx/camera/camera2/compat/quirk/AbnormalStreamWhenImageAnalysisBindWithTemplateRecordQuirk;

    .line 1849
    .line 1850
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 1851
    .line 1852
    .line 1853
    invoke-virtual {v6, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1854
    .line 1855
    .line 1856
    :cond_50
    const-class p0, Landroidx/camera/camera2/compat/quirk/UltraWideFlashCaptureUnderexposureQuirk;

    .line 1857
    .line 1858
    sget-object v0, Landroidx/camera/camera2/compat/quirk/UltraWideFlashCaptureUnderexposureQuirk;->a:Ljava/util/List;

    .line 1859
    .line 1860
    if-eqz v0, :cond_51

    .line 1861
    .line 1862
    invoke-interface {v0}, Ljava/util/Collection;->isEmpty()Z

    .line 1863
    .line 1864
    .line 1865
    move-result v1

    .line 1866
    if-nez v1, :cond_53

    .line 1867
    .line 1868
    :cond_51
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 1869
    .line 1870
    .line 1871
    move-result-object v0

    .line 1872
    :cond_52
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 1873
    .line 1874
    .line 1875
    move-result v1

    .line 1876
    if-eqz v1, :cond_53

    .line 1877
    .line 1878
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 1879
    .line 1880
    .line 1881
    move-result-object v1

    .line 1882
    check-cast v1, Ljava/lang/String;

    .line 1883
    .line 1884
    sget-object v2, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 1885
    .line 1886
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1887
    .line 1888
    .line 1889
    sget-object v8, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 1890
    .line 1891
    invoke-virtual {v2, v8}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 1892
    .line 1893
    .line 1894
    move-result-object v2

    .line 1895
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1896
    .line 1897
    .line 1898
    invoke-static {v2, v1, v4}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 1899
    .line 1900
    .line 1901
    move-result v1

    .line 1902
    if-eqz v1, :cond_52

    .line 1903
    .line 1904
    sget-object v0, Landroid/hardware/camera2/CameraCharacteristics;->LENS_FACING:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 1905
    .line 1906
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1907
    .line 1908
    .line 1909
    check-cast v7, Lio;

    .line 1910
    .line 1911
    invoke-virtual {v7, v0}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 1912
    .line 1913
    .line 1914
    move-result-object v0

    .line 1915
    check-cast v0, Ljava/lang/Integer;

    .line 1916
    .line 1917
    if-eqz v0, :cond_53

    .line 1918
    .line 1919
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 1920
    .line 1921
    .line 1922
    move-result v0

    .line 1923
    if-eq v0, v3, :cond_54

    .line 1924
    .line 1925
    :cond_53
    move v3, v4

    .line 1926
    :cond_54
    invoke-virtual {v5, p0, v3}, Lc82;->a(Ljava/lang/Class;Z)Z

    .line 1927
    .line 1928
    .line 1929
    move-result p0

    .line 1930
    if-eqz p0, :cond_55

    .line 1931
    .line 1932
    new-instance p0, Landroidx/camera/camera2/compat/quirk/UltraWideFlashCaptureUnderexposureQuirk;

    .line 1933
    .line 1934
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 1935
    .line 1936
    .line 1937
    invoke-virtual {v6, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1938
    .line 1939
    .line 1940
    :cond_55
    new-instance p0, Lf82;

    .line 1941
    .line 1942
    invoke-direct {p0, v6}, Lf82;-><init>(Ljava/util/ArrayList;)V

    .line 1943
    .line 1944
    .line 1945
    const-string v0, "CameraQuirks"

    .line 1946
    .line 1947
    invoke-static {p0}, Lf82;->d(Lf82;)Ljava/lang/String;

    .line 1948
    .line 1949
    .line 1950
    move-result-object v1

    .line 1951
    const-string v2, "camera2 CameraQuirks = "

    .line 1952
    .line 1953
    invoke-virtual {v2, v1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 1954
    .line 1955
    .line 1956
    move-result-object v1

    .line 1957
    invoke-static {v0, v1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 1958
    .line 1959
    .line 1960
    :goto_12
    return-object p0

    .line 1961
    :catch_0
    move-exception p0

    .line 1962
    goto :goto_13

    .line 1963
    :catch_1
    move-exception p0

    .line 1964
    :goto_13
    new-instance v0, Ljava/lang/AssertionError;

    .line 1965
    .line 1966
    const-string v1, "Unexpected error in QuirkSettings StateObservable"

    .line 1967
    .line 1968
    invoke-direct {v0, v1, p0}, Ljava/lang/AssertionError;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 1969
    .line 1970
    .line 1971
    throw v0

    .line 1972
    :pswitch_18
    check-cast p0, Lzo;

    .line 1973
    .line 1974
    iget-object p0, p0, Lzo;->e:Ljavax/inject/Provider;

    .line 1975
    .line 1976
    invoke-interface {p0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1977
    .line 1978
    .line 1979
    move-result-object p0

    .line 1980
    check-cast p0, Lyr;

    .line 1981
    .line 1982
    return-object p0

    .line 1983
    :pswitch_19
    check-cast p0, Landroidx/camera/camera2/compat/quirk/CamcorderProfileResolutionQuirk;

    .line 1984
    .line 1985
    const-string v0, "CXCP"

    .line 1986
    .line 1987
    iget-object p0, p0, Landroidx/camera/camera2/compat/quirk/CamcorderProfileResolutionQuirk;->a:Lup2;

    .line 1988
    .line 1989
    invoke-virtual {p0, v1}, Lup2;->b(I)[Landroid/util/Size;

    .line 1990
    .line 1991
    .line 1992
    move-result-object p0

    .line 1993
    if-eqz p0, :cond_56

    .line 1994
    .line 1995
    invoke-static {p0}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    .line 1996
    .line 1997
    .line 1998
    move-result-object p0

    .line 1999
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2000
    .line 2001
    .line 2002
    goto :goto_14

    .line 2003
    :cond_56
    sget-object p0, Lvk0;->W:Lvk0;

    .line 2004
    .line 2005
    :goto_14
    invoke-static {v0}, Lzi3;->f(Ljava/lang/String;)Z

    .line 2006
    .line 2007
    .line 2008
    move-result v1

    .line 2009
    if-eqz v1, :cond_57

    .line 2010
    .line 2011
    new-instance v1, Ljava/lang/StringBuilder;

    .line 2012
    .line 2013
    const-string v2, "supportedResolutions = "

    .line 2014
    .line 2015
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 2016
    .line 2017
    .line 2018
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 2019
    .line 2020
    .line 2021
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 2022
    .line 2023
    .line 2024
    move-result-object v1

    .line 2025
    invoke-static {v0, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 2026
    .line 2027
    .line 2028
    :cond_57
    return-object p0

    .line 2029
    :pswitch_1a
    check-cast p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 2030
    .line 2031
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->a(Lcom/swmansion/enriched/markdown/spans/BaseListSpan;)Landroid/graphics/Paint$FontMetrics;

    .line 2032
    .line 2033
    .line 2034
    move-result-object p0

    .line 2035
    return-object p0

    .line 2036
    :pswitch_1b
    check-cast p0, [Ljava/lang/Object;

    .line 2037
    .line 2038
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2039
    .line 2040
    .line 2041
    new-instance v0, Lx;

    .line 2042
    .line 2043
    invoke-direct {v0, p0}, Lx;-><init>([Ljava/lang/Object;)V

    .line 2044
    .line 2045
    .line 2046
    return-object v0

    .line 2047
    :pswitch_1c
    check-cast p0, Lcom/facebook/react/modules/appearance/AppearanceModule;

    .line 2048
    .line 2049
    invoke-static {p0}, Lcom/facebook/react/modules/appearance/AppearanceModule;->b(Lcom/facebook/react/modules/appearance/AppearanceModule;)Ln13;

    .line 2050
    .line 2051
    .line 2052
    move-result-object p0

    .line 2053
    return-object p0

    .line 2054
    nop

    .line 2055
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1c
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
