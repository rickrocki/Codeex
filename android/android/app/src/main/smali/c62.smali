.class public final synthetic Lc62;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;

.field public final synthetic Y:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lc62;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lc62;->X:Ljava/lang/Object;

    .line 4
    .line 5
    iput-object p2, p0, Lc62;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 12

    .line 1
    iget-byte v0, p0, Lc62;->W:B

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    const/4 v2, 0x0

    .line 5
    const-string v3, "onImageCaptured() must be called before onFinalResult()"

    .line 6
    .line 7
    const-string v4, "ProcessingRequest"

    .line 8
    .line 9
    iget-object v5, p0, Lc62;->Y:Ljava/lang/Object;

    .line 10
    .line 11
    iget-object p0, p0, Lc62;->X:Ljava/lang/Object;

    .line 12
    .line 13
    packed-switch v0, :pswitch_data_0

    .line 14
    .line 15
    .line 16
    check-cast p0, Lyf;

    .line 17
    .line 18
    check-cast v5, Landroid/graphics/Bitmap;

    .line 19
    .line 20
    iget-object v0, p0, Lyf;->e:Lsd0;

    .line 21
    .line 22
    if-eqz v0, :cond_0

    .line 23
    .line 24
    invoke-virtual {v0, v5}, Lsd0;->d(Landroid/graphics/Bitmap;)V

    .line 25
    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_0
    iget-object p0, p0, Lyf;->d:Lrd0;

    .line 29
    .line 30
    if-eqz p0, :cond_1

    .line 31
    .line 32
    invoke-virtual {p0, v5}, Lrd0;->e(Landroid/graphics/Bitmap;)V

    .line 33
    .line 34
    .line 35
    :cond_1
    :goto_0
    return-void

    .line 36
    :pswitch_0
    check-cast p0, Lyf;

    .line 37
    .line 38
    check-cast v5, Lcc1;

    .line 39
    .line 40
    iget-object v0, p0, Lyf;->d:Lrd0;

    .line 41
    .line 42
    if-eqz v0, :cond_2

    .line 43
    .line 44
    move v3, v1

    .line 45
    goto :goto_1

    .line 46
    :cond_2
    move v3, v2

    .line 47
    :goto_1
    iget-object p0, p0, Lyf;->e:Lsd0;

    .line 48
    .line 49
    if-nez p0, :cond_3

    .line 50
    .line 51
    move v1, v2

    .line 52
    :cond_3
    if-eqz v3, :cond_4

    .line 53
    .line 54
    if-nez v1, :cond_4

    .line 55
    .line 56
    invoke-static {v0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 57
    .line 58
    .line 59
    invoke-virtual {v0, v5}, Lrd0;->d(Lcc1;)V

    .line 60
    .line 61
    .line 62
    goto :goto_2

    .line 63
    :cond_4
    if-eqz v1, :cond_5

    .line 64
    .line 65
    if-nez v3, :cond_5

    .line 66
    .line 67
    invoke-static {p0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 68
    .line 69
    .line 70
    invoke-virtual {p0, v5}, Lsd0;->a(Lcc1;)V

    .line 71
    .line 72
    .line 73
    goto :goto_2

    .line 74
    :cond_5
    const-string p0, "One and only one callback is allowed."

    .line 75
    .line 76
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 77
    .line 78
    .line 79
    :goto_2
    return-void

    .line 80
    :pswitch_1
    check-cast p0, Lru2;

    .line 81
    .line 82
    check-cast v5, Lxd2;

    .line 83
    .line 84
    iget-object p0, p0, Lru2;->a0:Ljava/util/ArrayList;

    .line 85
    .line 86
    invoke-virtual {p0, v5}, Ljava/util/ArrayList;->remove(Ljava/lang/Object;)Z

    .line 87
    .line 88
    .line 89
    return-void

    .line 90
    :pswitch_2
    check-cast p0, Lxs2;

    .line 91
    .line 92
    check-cast v5, Ljava/util/concurrent/atomic/AtomicReference;

    .line 93
    .line 94
    invoke-virtual {v5}, Ljava/util/concurrent/atomic/AtomicReference;->get()Ljava/lang/Object;

    .line 95
    .line 96
    .line 97
    move-result-object v0

    .line 98
    check-cast v0, Lz50;

    .line 99
    .line 100
    new-instance v1, Lsf;

    .line 101
    .line 102
    invoke-direct {v1, p0}, Lsf;-><init>(Lxs2;)V

    .line 103
    .line 104
    .line 105
    invoke-interface {v0, v1}, Lz50;->accept(Ljava/lang/Object;)V

    .line 106
    .line 107
    .line 108
    return-void

    .line 109
    :pswitch_3
    check-cast p0, Landroid/app/Activity;

    .line 110
    .line 111
    check-cast v5, Ljava/lang/String;

    .line 112
    .line 113
    invoke-static {p0, v5}, Lcom/facebook/react/modules/statusbar/StatusBarModule;->a(Landroid/app/Activity;Ljava/lang/String;)V

    .line 114
    .line 115
    .line 116
    return-void

    .line 117
    :pswitch_4
    check-cast p0, Landroid/view/ViewGroup;

    .line 118
    .line 119
    check-cast v5, Landroid/view/View;

    .line 120
    .line 121
    invoke-static {p0, v5}, Lcom/dsh/mobile/StartupSurface;->a(Landroid/view/ViewGroup;Landroid/view/View;)V

    .line 122
    .line 123
    .line 124
    return-void

    .line 125
    :pswitch_5
    check-cast p0, Lcom/dsh/mobile/ShareReceiverModule;

    .line 126
    .line 127
    check-cast v5, Lcom/facebook/react/bridge/Promise;

    .line 128
    .line 129
    invoke-static {p0, v5}, Lcom/dsh/mobile/ShareReceiverModule;->a(Lcom/dsh/mobile/ShareReceiverModule;Lcom/facebook/react/bridge/Promise;)V

    .line 130
    .line 131
    .line 132
    return-void

    .line 133
    :pswitch_6
    check-cast p0, Lcom/facebook/react/bridge/Promise;

    .line 134
    .line 135
    check-cast v5, Lcom/facebook/react/bridge/WritableNativeArray;

    .line 136
    .line 137
    invoke-static {p0, v5}, Lcom/dsh/mobile/ShareReceiverModule;->b(Lcom/facebook/react/bridge/Promise;Lcom/facebook/react/bridge/WritableNativeArray;)V

    .line 138
    .line 139
    .line 140
    return-void

    .line 141
    :pswitch_7
    check-cast p0, Lo9;

    .line 142
    .line 143
    check-cast v5, Landroid/graphics/Typeface;

    .line 144
    .line 145
    invoke-virtual {p0, v5}, Lo9;->b(Landroid/graphics/Typeface;)V

    .line 146
    .line 147
    .line 148
    return-void

    .line 149
    :pswitch_8
    check-cast p0, Lag3;

    .line 150
    .line 151
    move-object v9, v5

    .line 152
    check-cast v9, Lqp1;

    .line 153
    .line 154
    iget-object p0, p0, Lag3;->Z:Ljava/lang/Object;

    .line 155
    .line 156
    move-object v7, p0

    .line 157
    check-cast v7, Lbc2;

    .line 158
    .line 159
    iget-boolean p0, v7, Lbc2;->d:Z

    .line 160
    .line 161
    if-nez p0, :cond_6

    .line 162
    .line 163
    new-instance p0, Ljava/lang/StringBuilder;

    .line 164
    .line 165
    const-string v0, "Retry setupVideo #"

    .line 166
    .line 167
    invoke-direct {p0, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 168
    .line 169
    .line 170
    iget v0, v7, Lbc2;->e:I

    .line 171
    .line 172
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 173
    .line 174
    .line 175
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 176
    .line 177
    .line 178
    move-result-object p0

    .line 179
    const-string v0, "Recorder"

    .line 180
    .line 181
    invoke-static {v0, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 182
    .line 183
    .line 184
    iget-object v8, v7, Lbc2;->a:Lct2;

    .line 185
    .line 186
    iget-object v10, v7, Lbc2;->b:Ljx2;

    .line 187
    .line 188
    iget-object p0, v7, Lbc2;->g:Ldc2;

    .line 189
    .line 190
    invoke-virtual {p0}, Ldc2;->E()Lom1;

    .line 191
    .line 192
    .line 193
    move-result-object v0

    .line 194
    new-instance v6, Liq;

    .line 195
    .line 196
    const/16 v11, 0x8

    .line 197
    .line 198
    invoke-direct/range {v6 .. v11}, Liq;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 199
    .line 200
    .line 201
    iget-object p0, p0, Ldc2;->d:Lzj2;

    .line 202
    .line 203
    invoke-interface {v0, v6, p0}, Lom1;->a(Ljava/lang/Runnable;Ljava/util/concurrent/Executor;)V

    .line 204
    .line 205
    .line 206
    :cond_6
    return-void

    .line 207
    :pswitch_9
    check-cast p0, Lhf;

    .line 208
    .line 209
    check-cast v5, Lb63;

    .line 210
    .line 211
    iget-object p0, p0, Lhf;->g0:Lr91;

    .line 212
    .line 213
    invoke-virtual {p0, v5}, Lr91;->accept(Ljava/lang/Object;)V

    .line 214
    .line 215
    .line 216
    return-void

    .line 217
    :pswitch_a
    check-cast p0, Lzj2;

    .line 218
    .line 219
    check-cast v5, Ljava/lang/Runnable;

    .line 220
    .line 221
    invoke-virtual {p0, v5}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 222
    .line 223
    .line 224
    return-void

    .line 225
    :pswitch_b
    check-cast p0, Ljava/lang/String;

    .line 226
    .line 227
    check-cast v5, Lcom/facebook/react/bridge/Callback;

    .line 228
    .line 229
    invoke-static {p0, v5}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->j(Ljava/lang/String;Lcom/facebook/react/bridge/Callback;)V

    .line 230
    .line 231
    .line 232
    return-void

    .line 233
    :pswitch_c
    check-cast p0, Landroid/content/Context;

    .line 234
    .line 235
    check-cast v5, Ljava/lang/String;

    .line 236
    .line 237
    invoke-static {p0, v5}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->a(Landroid/content/Context;Ljava/lang/String;)V

    .line 238
    .line 239
    .line 240
    return-void

    .line 241
    :pswitch_d
    check-cast p0, Lcom/facebook/react/ReactInstanceManager;

    .line 242
    .line 243
    check-cast v5, Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 244
    .line 245
    invoke-static {v5, p0}, Lcom/facebook/react/ReactInstanceManager;->d(Lcom/facebook/react/bridge/ReactApplicationContext;Lcom/facebook/react/ReactInstanceManager;)V

    .line 246
    .line 247
    .line 248
    return-void

    .line 249
    :pswitch_e
    check-cast p0, Lcom/facebook/react/runtime/ReactHostImpl;

    .line 250
    .line 251
    check-cast v5, Lcom/facebook/react/runtime/internal/bolts/Task;

    .line 252
    .line 253
    invoke-static {p0, v5}, Lcom/facebook/react/runtime/ReactHostImpl;->O(Lcom/facebook/react/runtime/ReactHostImpl;Lcom/facebook/react/runtime/internal/bolts/Task;)V

    .line 254
    .line 255
    .line 256
    return-void

    .line 257
    :pswitch_f
    check-cast p0, Lcom/facebook/react/modules/core/ReactChoreographer;

    .line 258
    .line 259
    check-cast v5, Lcom/facebook/react/internal/ChoreographerProvider;

    .line 260
    .line 261
    invoke-static {p0, v5}, Lcom/facebook/react/modules/core/ReactChoreographer;->a(Lcom/facebook/react/modules/core/ReactChoreographer;Lcom/facebook/react/internal/ChoreographerProvider;)V

    .line 262
    .line 263
    .line 264
    return-void

    .line 265
    :pswitch_10
    check-cast p0, Lcom/facebook/react/ReactActivityDelegate;

    .line 266
    .line 267
    check-cast v5, Ljava/lang/String;

    .line 268
    .line 269
    invoke-static {p0, v5}, Lcom/facebook/react/ReactActivityDelegate;->b(Lcom/facebook/react/ReactActivityDelegate;Ljava/lang/String;)V

    .line 270
    .line 271
    .line 272
    return-void

    .line 273
    :pswitch_11
    check-cast p0, Lcom/reactnativegooglesignin/RNGoogleSigninModule;

    .line 274
    .line 275
    check-cast v5, Landroid/app/Activity;

    .line 276
    .line 277
    invoke-static {p0, v5}, Lcom/reactnativegooglesignin/RNGoogleSigninModule;->a(Lcom/reactnativegooglesignin/RNGoogleSigninModule;Landroid/app/Activity;)V

    .line 278
    .line 279
    .line 280
    return-void

    .line 281
    :pswitch_12
    check-cast p0, Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup;

    .line 282
    .line 283
    check-cast v5, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;

    .line 284
    .line 285
    invoke-static {p0, v5}, Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup;->b(Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup;Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;)V

    .line 286
    .line 287
    .line 288
    return-void

    .line 289
    :pswitch_13
    check-cast p0, Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup;

    .line 290
    .line 291
    check-cast v5, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler;

    .line 292
    .line 293
    invoke-static {p0, v5}, Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup;->d(Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup;Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler;)V

    .line 294
    .line 295
    .line 296
    return-void

    .line 297
    :pswitch_14
    check-cast p0, Lcom/reactnativecommunity/webview/RNCWebView$RNCWebViewBridge;

    .line 298
    .line 299
    check-cast v5, Ljava/lang/String;

    .line 300
    .line 301
    invoke-static {p0, v5}, Lcom/reactnativecommunity/webview/RNCWebView$RNCWebViewBridge;->a(Lcom/reactnativecommunity/webview/RNCWebView$RNCWebViewBridge;Ljava/lang/String;)V

    .line 302
    .line 303
    .line 304
    return-void

    .line 305
    :pswitch_15
    check-cast p0, Lrz;

    .line 306
    .line 307
    check-cast v5, Lcom/dsh/mobile/QrScanActivity;

    .line 308
    .line 309
    invoke-static {p0, v5}, Lcom/dsh/mobile/QrScanActivity;->j(Lrz;Lcom/dsh/mobile/QrScanActivity;)V

    .line 310
    .line 311
    .line 312
    return-void

    .line 313
    :pswitch_16
    check-cast p0, Lcom/dsh/mobile/QrScanActivity;

    .line 314
    .line 315
    check-cast v5, Ljava/lang/String;

    .line 316
    .line 317
    invoke-static {p0, v5}, Lcom/dsh/mobile/QrScanActivity;->f(Lcom/dsh/mobile/QrScanActivity;Ljava/lang/String;)V

    .line 318
    .line 319
    .line 320
    return-void

    .line 321
    :pswitch_17
    check-cast p0, Lcom/facebook/react/bridge/Promise;

    .line 322
    .line 323
    check-cast v5, Ljava/lang/Exception;

    .line 324
    .line 325
    invoke-static {p0, v5}, Lcom/dsh/mobile/QrEncodeModule;->c(Lcom/facebook/react/bridge/Promise;Ljava/lang/Exception;)V

    .line 326
    .line 327
    .line 328
    return-void

    .line 329
    :pswitch_18
    check-cast p0, Landroid/view/View;

    .line 330
    .line 331
    check-cast v5, Ln72;

    .line 332
    .line 333
    invoke-static {p0, v5}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->e(Landroid/view/View;Ln72;)V

    .line 334
    .line 335
    .line 336
    return-void

    .line 337
    :pswitch_19
    check-cast p0, Lsy0;

    .line 338
    .line 339
    check-cast v5, Lcom/margelo/nitro/core/Promise;

    .line 340
    .line 341
    :try_start_0
    invoke-interface {p0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 342
    .line 343
    .line 344
    move-result-object p0

    .line 345
    invoke-virtual {v5, p0}, Lcom/margelo/nitro/core/Promise;->resolve(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 346
    .line 347
    .line 348
    goto :goto_3

    .line 349
    :catchall_0
    move-exception v0

    .line 350
    move-object p0, v0

    .line 351
    invoke-virtual {v5, p0}, Lcom/margelo/nitro/core/Promise;->reject(Ljava/lang/Throwable;)V

    .line 352
    .line 353
    .line 354
    :goto_3
    return-void

    .line 355
    :pswitch_1a
    check-cast p0, Lf62;

    .line 356
    .line 357
    check-cast v5, Lcc1;

    .line 358
    .line 359
    new-instance v0, Ljava/lang/StringBuilder;

    .line 360
    .line 361
    const-string v1, "onProcessFailure: request ID = "

    .line 362
    .line 363
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 364
    .line 365
    .line 366
    iget v1, p0, Lf62;->a:I

    .line 367
    .line 368
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 369
    .line 370
    .line 371
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 372
    .line 373
    .line 374
    move-result-object v0

    .line 375
    invoke-static {v4, v0, v5}, Lzi3;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 376
    .line 377
    .line 378
    iget-object p0, p0, Lf62;->h:Lxd2;

    .line 379
    .line 380
    invoke-static {}, Lny3;->a()V

    .line 381
    .line 382
    .line 383
    iget-boolean v0, p0, Lxd2;->g:Z

    .line 384
    .line 385
    if-nez v0, :cond_7

    .line 386
    .line 387
    iget-object v0, p0, Lxd2;->c:Lfn;

    .line 388
    .line 389
    iget-object v0, v0, Lfn;->X:Len;

    .line 390
    .line 391
    invoke-virtual {v0}, Ln0;->isDone()Z

    .line 392
    .line 393
    .line 394
    move-result v0

    .line 395
    invoke-static {v3, v0}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 396
    .line 397
    .line 398
    invoke-virtual {p0}, Lxd2;->a()V

    .line 399
    .line 400
    .line 401
    invoke-static {}, Lny3;->a()V

    .line 402
    .line 403
    .line 404
    iget-object p0, p0, Lxd2;->a:Lyf;

    .line 405
    .line 406
    iget-object v0, p0, Lyf;->c:Ljava/util/concurrent/Executor;

    .line 407
    .line 408
    new-instance v1, Lc62;

    .line 409
    .line 410
    const/16 v2, 0x1c

    .line 411
    .line 412
    invoke-direct {v1, p0, v5, v2}, Lc62;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 413
    .line 414
    .line 415
    invoke-interface {v0, v1}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 416
    .line 417
    .line 418
    :cond_7
    return-void

    .line 419
    :pswitch_1b
    check-cast p0, Lf62;

    .line 420
    .line 421
    check-cast v5, Lxb1;

    .line 422
    .line 423
    new-instance v0, Ljava/lang/StringBuilder;

    .line 424
    .line 425
    const-string v2, "onFinalResult(OutputFileResults): request ID = "

    .line 426
    .line 427
    invoke-direct {v0, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 428
    .line 429
    .line 430
    iget v2, p0, Lf62;->a:I

    .line 431
    .line 432
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 433
    .line 434
    .line 435
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 436
    .line 437
    .line 438
    move-result-object v0

    .line 439
    invoke-static {v4, v0}, Lzi3;->e(Ljava/lang/String;Ljava/lang/String;)V

    .line 440
    .line 441
    .line 442
    iget-object p0, p0, Lf62;->h:Lxd2;

    .line 443
    .line 444
    invoke-static {}, Lny3;->a()V

    .line 445
    .line 446
    .line 447
    iget-boolean v0, p0, Lxd2;->g:Z

    .line 448
    .line 449
    if-nez v0, :cond_8

    .line 450
    .line 451
    iget-object v0, p0, Lxd2;->c:Lfn;

    .line 452
    .line 453
    iget-object v0, v0, Lfn;->X:Len;

    .line 454
    .line 455
    invoke-virtual {v0}, Ln0;->isDone()Z

    .line 456
    .line 457
    .line 458
    move-result v0

    .line 459
    invoke-static {v3, v0}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 460
    .line 461
    .line 462
    invoke-virtual {p0}, Lxd2;->a()V

    .line 463
    .line 464
    .line 465
    iget-object p0, p0, Lxd2;->a:Lyf;

    .line 466
    .line 467
    iget-object v0, p0, Lyf;->c:Ljava/util/concurrent/Executor;

    .line 468
    .line 469
    new-instance v2, Lsu2;

    .line 470
    .line 471
    invoke-direct {v2, p0, v5, v1}, Lsu2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 472
    .line 473
    .line 474
    invoke-interface {v0, v2}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 475
    .line 476
    .line 477
    :cond_8
    return-void

    .line 478
    :pswitch_1c
    check-cast p0, Lf62;

    .line 479
    .line 480
    check-cast v5, Lcd1;

    .line 481
    .line 482
    new-instance v0, Ljava/lang/StringBuilder;

    .line 483
    .line 484
    const-string v1, "onFinalResult(ImageProxy): request ID = "

    .line 485
    .line 486
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 487
    .line 488
    .line 489
    iget v1, p0, Lf62;->a:I

    .line 490
    .line 491
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 492
    .line 493
    .line 494
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 495
    .line 496
    .line 497
    move-result-object v0

    .line 498
    invoke-static {v4, v0}, Lzi3;->e(Ljava/lang/String;Ljava/lang/String;)V

    .line 499
    .line 500
    .line 501
    iget-object p0, p0, Lf62;->h:Lxd2;

    .line 502
    .line 503
    invoke-static {}, Lny3;->a()V

    .line 504
    .line 505
    .line 506
    iget-boolean v0, p0, Lxd2;->g:Z

    .line 507
    .line 508
    if-eqz v0, :cond_9

    .line 509
    .line 510
    invoke-interface {v5}, Lqd1;->close()V

    .line 511
    .line 512
    .line 513
    goto :goto_4

    .line 514
    :cond_9
    iget-object v0, p0, Lxd2;->c:Lfn;

    .line 515
    .line 516
    iget-object v0, v0, Lfn;->X:Len;

    .line 517
    .line 518
    invoke-virtual {v0}, Ln0;->isDone()Z

    .line 519
    .line 520
    .line 521
    move-result v0

    .line 522
    invoke-static {v3, v0}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 523
    .line 524
    .line 525
    invoke-virtual {p0}, Lxd2;->a()V

    .line 526
    .line 527
    .line 528
    iget-object p0, p0, Lxd2;->a:Lyf;

    .line 529
    .line 530
    iget-object v0, p0, Lyf;->c:Ljava/util/concurrent/Executor;

    .line 531
    .line 532
    new-instance v1, Lsu2;

    .line 533
    .line 534
    invoke-direct {v1, p0, v5, v2}, Lsu2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 535
    .line 536
    .line 537
    invoke-interface {v0, v1}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 538
    .line 539
    .line 540
    :goto_4
    return-void

    .line 541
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
