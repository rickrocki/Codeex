.class public final synthetic Lm6;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;B)V
    .locals 0

    .line 10
    iput-byte p2, p0, Lm6;->W:B

    iput-object p1, p0, Lm6;->X:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Ltl0;Z)V
    .locals 0

    .line 1
    const/4 p2, 0x3

    .line 2
    iput-byte p2, p0, Lm6;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lm6;->X:Ljava/lang/Object;

    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 5

    .line 1
    iget-byte v0, p0, Lm6;->W:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x1

    .line 5
    const/4 v3, 0x2

    .line 6
    const/4 v4, 0x0

    .line 7
    iget-object p0, p0, Lm6;->X:Ljava/lang/Object;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    check-cast p0, Ltu0;

    .line 13
    .line 14
    const-string v0, "fetchFonts result is not OK. ("

    .line 15
    .line 16
    iget-object v2, p0, Ltu0;->c:Ljava/lang/Object;

    .line 17
    .line 18
    monitor-enter v2

    .line 19
    :try_start_0
    iget-object v4, p0, Ltu0;->g:La04;

    .line 20
    .line 21
    if-nez v4, :cond_0

    .line 22
    .line 23
    monitor-exit v2

    .line 24
    goto/16 :goto_3

    .line 25
    .line 26
    :cond_0
    monitor-exit v2
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_7

    .line 27
    :try_start_1
    invoke-virtual {p0}, Ltu0;->c()Lcv0;

    .line 28
    .line 29
    .line 30
    move-result-object v2

    .line 31
    iget v4, v2, Lcv0;->f:I

    .line 32
    .line 33
    if-ne v4, v3, :cond_1

    .line 34
    .line 35
    iget-object v3, p0, Ltu0;->c:Ljava/lang/Object;

    .line 36
    .line 37
    monitor-enter v3
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_5

    .line 38
    :try_start_2
    monitor-exit v3

    .line 39
    goto :goto_1

    .line 40
    :goto_0
    monitor-exit v3
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 41
    :try_start_3
    throw v0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_5

    .line 42
    :catchall_0
    move-exception v0

    .line 43
    goto :goto_0

    .line 44
    :cond_1
    :goto_1
    if-nez v4, :cond_4

    .line 45
    .line 46
    :try_start_4
    const-string v0, "EmojiCompat.FontRequestEmojiCompatConfig.buildTypeface"

    .line 47
    .line 48
    sget v3, Lpy2;->a:I

    .line 49
    .line 50
    invoke-static {v0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 51
    .line 52
    .line 53
    iget-object v0, p0, Ltu0;->a:Landroid/content/Context;

    .line 54
    .line 55
    filled-new-array {v2}, [Lcv0;

    .line 56
    .line 57
    .line 58
    move-result-object v3

    .line 59
    sget-object v4, Ld03;->a:Lbz3;

    .line 60
    .line 61
    const-string v4, "TypefaceCompat.createFromFontInfo"

    .line 62
    .line 63
    invoke-static {v4}, Lyy3;->g(Ljava/lang/String;)Ljava/lang/String;

    .line 64
    .line 65
    .line 66
    move-result-object v4

    .line 67
    invoke-static {v4}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_4

    .line 68
    .line 69
    .line 70
    :try_start_5
    sget-object v4, Ld03;->a:Lbz3;

    .line 71
    .line 72
    invoke-virtual {v4, v0, v3, v1}, Lbz3;->b(Landroid/content/Context;[Lcv0;I)Landroid/graphics/Typeface;

    .line 73
    .line 74
    .line 75
    move-result-object v0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_3

    .line 76
    :try_start_6
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 77
    .line 78
    .line 79
    iget-object v1, p0, Ltu0;->a:Landroid/content/Context;

    .line 80
    .line 81
    iget-object v2, v2, Lcv0;->a:Landroid/net/Uri;

    .line 82
    .line 83
    invoke-static {v1, v2}, Lcz3;->e(Landroid/content/Context;Landroid/net/Uri;)Ljava/nio/MappedByteBuffer;

    .line 84
    .line 85
    .line 86
    move-result-object v1
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_4

    .line 87
    if-eqz v1, :cond_3

    .line 88
    .line 89
    if-eqz v0, :cond_3

    .line 90
    .line 91
    :try_start_7
    const-string v2, "EmojiCompat.MetadataRepo.create"

    .line 92
    .line 93
    invoke-static {v2}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 94
    .line 95
    .line 96
    new-instance v2, Lpe;

    .line 97
    .line 98
    invoke-static {v1}, Lvj3;->c(Ljava/nio/MappedByteBuffer;)Lis1;

    .line 99
    .line 100
    .line 101
    move-result-object v1

    .line 102
    invoke-direct {v2, v0, v1}, Lpe;-><init>(Landroid/graphics/Typeface;Lis1;)V
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_2

    .line 103
    .line 104
    .line 105
    :try_start_8
    invoke-static {}, Landroid/os/Trace;->endSection()V
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_4

    .line 106
    .line 107
    .line 108
    :try_start_9
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 109
    .line 110
    .line 111
    iget-object v0, p0, Ltu0;->c:Ljava/lang/Object;

    .line 112
    .line 113
    monitor-enter v0
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_5

    .line 114
    :try_start_a
    iget-object v1, p0, Ltu0;->g:La04;

    .line 115
    .line 116
    if-eqz v1, :cond_2

    .line 117
    .line 118
    invoke-virtual {v1, v2}, La04;->c(Lpe;)V

    .line 119
    .line 120
    .line 121
    :cond_2
    monitor-exit v0
    :try_end_a
    .catchall {:try_start_a .. :try_end_a} :catchall_1

    .line 122
    :try_start_b
    invoke-virtual {p0}, Ltu0;->b()V
    :try_end_b
    .catchall {:try_start_b .. :try_end_b} :catchall_5

    .line 123
    .line 124
    .line 125
    goto :goto_3

    .line 126
    :goto_2
    :try_start_c
    monitor-exit v0
    :try_end_c
    .catchall {:try_start_c .. :try_end_c} :catchall_1

    .line 127
    :try_start_d
    throw v1
    :try_end_d
    .catchall {:try_start_d .. :try_end_d} :catchall_5

    .line 128
    :catchall_1
    move-exception v1

    .line 129
    goto :goto_2

    .line 130
    :catchall_2
    move-exception v0

    .line 131
    :try_start_e
    sget v1, Lpy2;->a:I

    .line 132
    .line 133
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 134
    .line 135
    .line 136
    throw v0

    .line 137
    :cond_3
    new-instance v0, Ljava/lang/RuntimeException;

    .line 138
    .line 139
    const-string v1, "Unable to open file."

    .line 140
    .line 141
    invoke-direct {v0, v1}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;)V

    .line 142
    .line 143
    .line 144
    throw v0

    .line 145
    :catchall_3
    move-exception v0

    .line 146
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 147
    .line 148
    .line 149
    throw v0
    :try_end_e
    .catchall {:try_start_e .. :try_end_e} :catchall_4

    .line 150
    :catchall_4
    move-exception v0

    .line 151
    :try_start_f
    sget v1, Lpy2;->a:I

    .line 152
    .line 153
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 154
    .line 155
    .line 156
    throw v0

    .line 157
    :cond_4
    new-instance v1, Ljava/lang/RuntimeException;

    .line 158
    .line 159
    new-instance v2, Ljava/lang/StringBuilder;

    .line 160
    .line 161
    invoke-direct {v2, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 162
    .line 163
    .line 164
    invoke-virtual {v2, v4}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 165
    .line 166
    .line 167
    const-string v0, ")"

    .line 168
    .line 169
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 170
    .line 171
    .line 172
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 173
    .line 174
    .line 175
    move-result-object v0

    .line 176
    invoke-direct {v1, v0}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;)V

    .line 177
    .line 178
    .line 179
    throw v1
    :try_end_f
    .catchall {:try_start_f .. :try_end_f} :catchall_5

    .line 180
    :catchall_5
    move-exception v0

    .line 181
    iget-object v1, p0, Ltu0;->c:Ljava/lang/Object;

    .line 182
    .line 183
    monitor-enter v1

    .line 184
    :try_start_10
    iget-object v2, p0, Ltu0;->g:La04;

    .line 185
    .line 186
    if-eqz v2, :cond_5

    .line 187
    .line 188
    invoke-virtual {v2, v0}, La04;->b(Ljava/lang/Throwable;)V

    .line 189
    .line 190
    .line 191
    :cond_5
    monitor-exit v1
    :try_end_10
    .catchall {:try_start_10 .. :try_end_10} :catchall_6

    .line 192
    invoke-virtual {p0}, Ltu0;->b()V

    .line 193
    .line 194
    .line 195
    :goto_3
    return-void

    .line 196
    :goto_4
    :try_start_11
    monitor-exit v1
    :try_end_11
    .catchall {:try_start_11 .. :try_end_11} :catchall_6

    .line 197
    throw p0

    .line 198
    :catchall_6
    move-exception p0

    .line 199
    goto :goto_4

    .line 200
    :goto_5
    :try_start_12
    monitor-exit v2
    :try_end_12
    .catchall {:try_start_12 .. :try_end_12} :catchall_7

    .line 201
    throw p0

    .line 202
    :catchall_7
    move-exception p0

    .line 203
    goto :goto_5

    .line 204
    :pswitch_0
    check-cast p0, Lcom/swmansion/gesturehandler/core/FlingGestureHandler;

    .line 205
    .line 206
    invoke-static {p0}, Lcom/swmansion/gesturehandler/core/FlingGestureHandler;->b(Lcom/swmansion/gesturehandler/core/FlingGestureHandler;)V

    .line 207
    .line 208
    .line 209
    return-void

    .line 210
    :pswitch_1
    check-cast p0, Lcom/facebook/react/uimanager/events/FabricEventDispatcher;

    .line 211
    .line 212
    invoke-static {p0}, Lcom/facebook/react/uimanager/events/FabricEventDispatcher;->a(Lcom/facebook/react/uimanager/events/FabricEventDispatcher;)V

    .line 213
    .line 214
    .line 215
    return-void

    .line 216
    :pswitch_2
    check-cast p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 217
    .line 218
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->c(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 219
    .line 220
    .line 221
    return-void

    .line 222
    :pswitch_3
    check-cast p0, Lzl0;

    .line 223
    .line 224
    invoke-virtual {p0}, Lzl0;->a()V

    .line 225
    .line 226
    .line 227
    return-void

    .line 228
    :pswitch_4
    check-cast p0, Lcd0;

    .line 229
    .line 230
    iget-object p0, p0, Lcd0;->Z:Ljava/lang/Object;

    .line 231
    .line 232
    check-cast p0, Lri0;

    .line 233
    .line 234
    if-eqz p0, :cond_6

    .line 235
    .line 236
    invoke-virtual {p0}, Ljava/util/AbstractMap;->values()Ljava/util/Collection;

    .line 237
    .line 238
    .line 239
    move-result-object p0

    .line 240
    invoke-interface {p0}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 241
    .line 242
    .line 243
    move-result-object p0

    .line 244
    :goto_6
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 245
    .line 246
    .line 247
    move-result v0

    .line 248
    if-eqz v0, :cond_6

    .line 249
    .line 250
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 251
    .line 252
    .line 253
    move-result-object v0

    .line 254
    check-cast v0, Lts2;

    .line 255
    .line 256
    invoke-virtual {v0}, Lts2;->c()V

    .line 257
    .line 258
    .line 259
    goto :goto_6

    .line 260
    :cond_6
    return-void

    .line 261
    :pswitch_5
    check-cast p0, Lqi0;

    .line 262
    .line 263
    iput-boolean v2, p0, Lqi0;->e:Z

    .line 264
    .line 265
    invoke-virtual {p0}, Lqi0;->a()V

    .line 266
    .line 267
    .line 268
    return-void

    .line 269
    :pswitch_6
    check-cast p0, Lcom/facebook/react/devsupport/DoubleTapReloadRecognizer;

    .line 270
    .line 271
    invoke-static {p0}, Lcom/facebook/react/devsupport/DoubleTapReloadRecognizer;->a(Lcom/facebook/react/devsupport/DoubleTapReloadRecognizer;)V

    .line 272
    .line 273
    .line 274
    return-void

    .line 275
    :pswitch_7
    check-cast p0, Lcom/facebook/react/modules/core/DefaultHardwareBackBtnHandler;

    .line 276
    .line 277
    invoke-static {p0}, Lcom/facebook/react/modules/core/DeviceEventManagerModule;->a(Lcom/facebook/react/modules/core/DefaultHardwareBackBtnHandler;)V

    .line 278
    .line 279
    .line 280
    return-void

    .line 281
    :pswitch_8
    check-cast p0, Lcom/facebook/react/modules/debug/DevSettingsModule;

    .line 282
    .line 283
    invoke-static {p0}, Lcom/facebook/react/modules/debug/DevSettingsModule;->a(Lcom/facebook/react/modules/debug/DevSettingsModule;)V

    .line 284
    .line 285
    .line 286
    return-void

    .line 287
    :pswitch_9
    check-cast p0, Lcom/facebook/react/modules/debug/DevMenuModule;

    .line 288
    .line 289
    invoke-static {p0}, Lcom/facebook/react/modules/debug/DevMenuModule;->a(Lcom/facebook/react/modules/debug/DevMenuModule;)V

    .line 290
    .line 291
    .line 292
    return-void

    .line 293
    :pswitch_a
    check-cast p0, Lcom/facebook/react/modules/devloading/DevLoadingModule;

    .line 294
    .line 295
    invoke-static {p0}, Lcom/facebook/react/modules/devloading/DevLoadingModule;->b(Lcom/facebook/react/modules/devloading/DevLoadingModule;)V

    .line 296
    .line 297
    .line 298
    return-void

    .line 299
    :pswitch_b
    check-cast p0, Lvc0;

    .line 300
    .line 301
    iput-boolean v2, p0, Lvc0;->i:Z

    .line 302
    .line 303
    invoke-virtual {p0}, Lvc0;->a()V

    .line 304
    .line 305
    .line 306
    return-void

    .line 307
    :pswitch_c
    check-cast p0, Lxs2;

    .line 308
    .line 309
    invoke-virtual {p0}, Lxs2;->close()V

    .line 310
    .line 311
    .line 312
    return-void

    .line 313
    :pswitch_d
    check-cast p0, Lcn;

    .line 314
    .line 315
    new-instance v0, Ljava/lang/Exception;

    .line 316
    .line 317
    const-string v1, "Failed to snapshot: OpenGLRenderer not ready."

    .line 318
    .line 319
    invoke-direct {v0, v1}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    .line 320
    .line 321
    .line 322
    invoke-virtual {p0, v0}, Lcn;->d(Ljava/lang/Throwable;)Z

    .line 323
    .line 324
    .line 325
    return-void

    .line 326
    :pswitch_e
    check-cast p0, Landroidx/fragment/app/g;

    .line 327
    .line 328
    invoke-static {v3}, Landroidx/fragment/app/x;->K(I)Z

    .line 329
    .line 330
    .line 331
    move-result v0

    .line 332
    if-eqz v0, :cond_7

    .line 333
    .line 334
    const-string v0, "FragmentManager"

    .line 335
    .line 336
    const-string v2, "Transition for all operations has completed"

    .line 337
    .line 338
    invoke-static {v0, v2}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 339
    .line 340
    .line 341
    :cond_7
    iget-object v0, p0, Landroidx/fragment/app/g;->c:Ljava/util/ArrayList;

    .line 342
    .line 343
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 344
    .line 345
    .line 346
    move-result v2

    .line 347
    :goto_7
    if-ge v1, v2, :cond_8

    .line 348
    .line 349
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 350
    .line 351
    .line 352
    move-result-object v3

    .line 353
    add-int/lit8 v1, v1, 0x1

    .line 354
    .line 355
    check-cast v3, Lqc0;

    .line 356
    .line 357
    iget-object v3, v3, Landroidx/fragment/app/f;->a:Landroidx/fragment/app/e0;

    .line 358
    .line 359
    invoke-virtual {v3, p0}, Landroidx/fragment/app/e0;->c(Lxn2;)V

    .line 360
    .line 361
    .line 362
    goto :goto_7

    .line 363
    :cond_8
    return-void

    .line 364
    :pswitch_f
    check-cast p0, Lpc2;

    .line 365
    .line 366
    iget-object p0, p0, Lpc2;->W:Ljava/lang/Object;

    .line 367
    .line 368
    check-cast p0, Lsy0;

    .line 369
    .line 370
    if-eqz p0, :cond_9

    .line 371
    .line 372
    invoke-interface {p0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 373
    .line 374
    .line 375
    :cond_9
    return-void

    .line 376
    :pswitch_10
    check-cast p0, Lcom/facebook/react/devsupport/DefaultDevLoadingViewImplementation;

    .line 377
    .line 378
    invoke-static {p0}, Lcom/facebook/react/devsupport/DefaultDevLoadingViewImplementation;->d(Lcom/facebook/react/devsupport/DefaultDevLoadingViewImplementation;)V

    .line 379
    .line 380
    .line 381
    return-void

    .line 382
    :pswitch_11
    check-cast p0, Lj40;

    .line 383
    .line 384
    invoke-static {p0}, Lj40;->b(Lj40;)V

    .line 385
    .line 386
    .line 387
    return-void

    .line 388
    :pswitch_12
    check-cast p0, Ld40;

    .line 389
    .line 390
    iget-object v0, p0, Ld40;->X:Ljava/lang/Runnable;

    .line 391
    .line 392
    if-eqz v0, :cond_a

    .line 393
    .line 394
    invoke-interface {v0}, Ljava/lang/Runnable;->run()V

    .line 395
    .line 396
    .line 397
    iput-object v4, p0, Ld40;->X:Ljava/lang/Runnable;

    .line 398
    .line 399
    :cond_a
    return-void

    .line 400
    :pswitch_13
    check-cast p0, Lrq;

    .line 401
    .line 402
    iget-object p0, p0, Lrq;->b:Ljava/lang/Object;

    .line 403
    .line 404
    check-cast p0, Ll8;

    .line 405
    .line 406
    iget-object p0, p0, Ll8;->W:Ljava/lang/Object;

    .line 407
    .line 408
    check-cast p0, Lf62;

    .line 409
    .line 410
    if-eqz p0, :cond_b

    .line 411
    .line 412
    const-string v0, "ProcessingRequest"

    .line 413
    .line 414
    new-instance v1, Ljava/lang/StringBuilder;

    .line 415
    .line 416
    const-string v2, "onCaptureStarted: request ID = "

    .line 417
    .line 418
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 419
    .line 420
    .line 421
    iget v2, p0, Lf62;->a:I

    .line 422
    .line 423
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 424
    .line 425
    .line 426
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 427
    .line 428
    .line 429
    move-result-object v1

    .line 430
    invoke-static {v0, v1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 431
    .line 432
    .line 433
    iget-object p0, p0, Lf62;->h:Lxd2;

    .line 434
    .line 435
    invoke-virtual {p0}, Lxd2;->b()V

    .line 436
    .line 437
    .line 438
    :cond_b
    return-void

    .line 439
    :pswitch_14
    check-cast p0, Lkotlin/jvm/functions/Function1;

    .line 440
    .line 441
    invoke-interface {p0, v4}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 442
    .line 443
    .line 444
    return-void

    .line 445
    :pswitch_15
    check-cast p0, Lgu;

    .line 446
    .line 447
    iget-object v0, p0, Lgu;->g:Lgo2;

    .line 448
    .line 449
    invoke-virtual {v0, v4}, Loh1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 450
    .line 451
    .line 452
    iget-object p0, p0, Lgu;->b:Ln60;

    .line 453
    .line 454
    invoke-static {p0, v4}, Lyy3;->b(Lp70;Ljava/util/concurrent/CancellationException;)V

    .line 455
    .line 456
    .line 457
    return-void

    .line 458
    :pswitch_16
    check-cast p0, Lhq;

    .line 459
    .line 460
    new-instance v0, Lt2;

    .line 461
    .line 462
    invoke-direct {v0, p0, v4, v3}, Lt2;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 463
    .line 464
    .line 465
    sget-object p0, Ltk0;->W:Ltk0;

    .line 466
    .line 467
    invoke-static {p0, v0}, Lvv3;->b(Lg70;Lkotlin/jvm/functions/Function2;)Ljava/lang/Object;

    .line 468
    .line 469
    .line 470
    return-void

    .line 471
    :pswitch_17
    check-cast p0, Lzo;

    .line 472
    .line 473
    iget-object p0, p0, Lzo;->f:Ln60;

    .line 474
    .line 475
    invoke-static {p0, v4}, Lyy3;->b(Lp70;Ljava/util/concurrent/CancellationException;)V

    .line 476
    .line 477
    .line 478
    return-void

    .line 479
    :pswitch_18
    check-cast p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;

    .line 480
    .line 481
    invoke-static {p0}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->b(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;)V

    .line 482
    .line 483
    .line 484
    return-void

    .line 485
    :pswitch_19
    check-cast p0, Ltl0;

    .line 486
    .line 487
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 488
    .line 489
    .line 490
    return-void

    .line 491
    :pswitch_1a
    check-cast p0, Lqc;

    .line 492
    .line 493
    iget v0, p0, Lqc;->A:I

    .line 494
    .line 495
    invoke-static {v0}, Lc70;->w(I)I

    .line 496
    .line 497
    .line 498
    move-result v0

    .line 499
    if-eq v0, v2, :cond_c

    .line 500
    .line 501
    if-ne v0, v3, :cond_d

    .line 502
    .line 503
    const-string p0, "AudioSource"

    .line 504
    .line 505
    const-string v0, "AudioSource is released. Calling stop() is a no-op."

    .line 506
    .line 507
    invoke-static {p0, v0}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 508
    .line 509
    .line 510
    goto :goto_8

    .line 511
    :cond_c
    invoke-virtual {p0, v2}, Lqc;->k(I)V

    .line 512
    .line 513
    .line 514
    invoke-virtual {p0}, Lqc;->m()V

    .line 515
    .line 516
    .line 517
    invoke-virtual {p0}, Lqc;->b()V

    .line 518
    .line 519
    .line 520
    :cond_d
    :goto_8
    return-void

    .line 521
    :pswitch_1b
    check-cast p0, Lmc;

    .line 522
    .line 523
    iget-object p0, p0, Lmc;->a:Ln60;

    .line 524
    .line 525
    invoke-static {p0, v4}, Lyy3;->b(Lp70;Ljava/util/concurrent/CancellationException;)V

    .line 526
    .line 527
    .line 528
    return-void

    .line 529
    :pswitch_1c
    check-cast p0, Lcom/swmansion/worklets/AndroidUIScheduler;

    .line 530
    .line 531
    invoke-static {p0}, Lcom/swmansion/worklets/AndroidUIScheduler;->a(Lcom/swmansion/worklets/AndroidUIScheduler;)V

    .line 532
    .line 533
    .line 534
    return-void

    .line 535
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
