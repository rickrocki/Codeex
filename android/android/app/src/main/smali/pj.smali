.class public final synthetic Lpj;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;

.field public final synthetic Y:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;B)V
    .locals 0

    .line 12
    iput-byte p3, p0, Lpj;->W:B

    iput-object p1, p0, Lpj;->X:Ljava/lang/Object;

    iput-object p2, p0, Lpj;->Y:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lp30;Lp30;Lp2;)V
    .locals 0

    .line 1
    const/4 p3, 0x4

    .line 2
    iput-byte p3, p0, Lpj;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lpj;->X:Ljava/lang/Object;

    .line 8
    .line 9
    iput-object p2, p0, Lpj;->Y:Ljava/lang/Object;

    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 3

    .line 1
    iget-byte v0, p0, Lpj;->W:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    packed-switch v0, :pswitch_data_0

    .line 5
    .line 6
    .line 7
    iget-object v0, p0, Lpj;->X:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast v0, Ls33;

    .line 10
    .line 11
    iget-object p0, p0, Lpj;->Y:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast p0, Loh1;

    .line 14
    .line 15
    check-cast p1, Ljava/lang/Throwable;

    .line 16
    .line 17
    iget-object p1, v0, Ls33;->m:Ljava/lang/Object;

    .line 18
    .line 19
    monitor-enter p1

    .line 20
    :try_start_0
    iget-object v0, v0, Ls33;->y:Ljava/util/ArrayList;

    .line 21
    .line 22
    invoke-virtual {v0, p0}, Ljava/util/ArrayList;->remove(Ljava/lang/Object;)Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 23
    .line 24
    .line 25
    monitor-exit p1

    .line 26
    sget-object p0, Ln13;->a:Ln13;

    .line 27
    .line 28
    return-object p0

    .line 29
    :catchall_0
    move-exception p0

    .line 30
    monitor-exit p1

    .line 31
    throw p0

    .line 32
    :pswitch_0
    iget-object v0, p0, Lpj;->X:Ljava/lang/Object;

    .line 33
    .line 34
    check-cast v0, Lsy0;

    .line 35
    .line 36
    iget-object p0, p0, Lpj;->Y:Ljava/lang/Object;

    .line 37
    .line 38
    check-cast p0, Landroid/content/Context;

    .line 39
    .line 40
    check-cast p1, Ljava/lang/String;

    .line 41
    .line 42
    invoke-static {v0, p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->b(Lsy0;Landroid/content/Context;Ljava/lang/String;)Ln13;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    return-object p0

    .line 47
    :pswitch_1
    iget-object v0, p0, Lpj;->X:Ljava/lang/Object;

    .line 48
    .line 49
    check-cast v0, Ljava/lang/String;

    .line 50
    .line 51
    iget-object p0, p0, Lpj;->Y:Ljava/lang/Object;

    .line 52
    .line 53
    check-cast p0, Ljava/util/Map;

    .line 54
    .line 55
    check-cast p1, Ljava/lang/String;

    .line 56
    .line 57
    invoke-static {v0, p1, p0}, Lcom/dsh/mobile/TaskKeepAliveService;->t(Ljava/lang/String;Ljava/lang/String;Ljava/util/Map;)Z

    .line 58
    .line 59
    .line 60
    move-result p0

    .line 61
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 62
    .line 63
    .line 64
    move-result-object p0

    .line 65
    return-object p0

    .line 66
    :pswitch_2
    iget-object v0, p0, Lpj;->X:Ljava/lang/Object;

    .line 67
    .line 68
    check-cast v0, Lpc2;

    .line 69
    .line 70
    iget-object p0, p0, Lpj;->Y:Ljava/lang/Object;

    .line 71
    .line 72
    check-cast p0, Ljava/util/concurrent/CountDownLatch;

    .line 73
    .line 74
    check-cast p1, Lcom/dsh/mobile/UploadOutcome;

    .line 75
    .line 76
    invoke-static {v0, p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService;->w(Lpc2;Ljava/util/concurrent/CountDownLatch;Lcom/dsh/mobile/UploadOutcome;)Ln13;

    .line 77
    .line 78
    .line 79
    move-result-object p0

    .line 80
    return-object p0

    .line 81
    :pswitch_3
    iget-object v0, p0, Lpj;->X:Ljava/lang/Object;

    .line 82
    .line 83
    check-cast v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;

    .line 84
    .line 85
    iget-object p0, p0, Lpj;->Y:Ljava/lang/Object;

    .line 86
    .line 87
    check-cast p0, Landroid/content/ClipboardManager;

    .line 88
    .line 89
    check-cast p1, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;

    .line 90
    .line 91
    invoke-static {v0, p0, p1}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->b(Lcom/swmansion/enriched/markdown/segments/TableContainerView;Landroid/content/ClipboardManager;Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;)Ln13;

    .line 92
    .line 93
    .line 94
    move-result-object p0

    .line 95
    return-object p0

    .line 96
    :pswitch_4
    iget-object v0, p0, Lpj;->X:Ljava/lang/Object;

    .line 97
    .line 98
    check-cast v0, Ljava/util/HashMap;

    .line 99
    .line 100
    iget-object p0, p0, Lpj;->Y:Ljava/lang/Object;

    .line 101
    .line 102
    check-cast p0, Ldt;

    .line 103
    .line 104
    check-cast p1, Lk23;

    .line 105
    .line 106
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 107
    .line 108
    .line 109
    invoke-virtual {v0, p1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 110
    .line 111
    .line 112
    move-result-object v0

    .line 113
    if-eqz v0, :cond_0

    .line 114
    .line 115
    check-cast v0, Lhw;

    .line 116
    .line 117
    iget-object v1, v0, Lhw;->a:Lm33;

    .line 118
    .line 119
    iget-object v0, v0, Lhw;->b:Lm33;

    .line 120
    .line 121
    invoke-virtual {p1, p0, v1, v0}, Lk23;->r(Ldt;Lm33;Lm33;)Lm33;

    .line 122
    .line 123
    .line 124
    move-result-object v1

    .line 125
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 126
    .line 127
    .line 128
    goto :goto_0

    .line 129
    :cond_0
    const-string p0, "Required value was null."

    .line 130
    .line 131
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 132
    .line 133
    .line 134
    :goto_0
    return-object v1

    .line 135
    :pswitch_5
    iget-object v0, p0, Lpj;->X:Ljava/lang/Object;

    .line 136
    .line 137
    check-cast v0, Lkp2;

    .line 138
    .line 139
    iget-object p0, p0, Lpj;->Y:Ljava/lang/Object;

    .line 140
    .line 141
    check-cast p0, Ljava/util/ArrayList;

    .line 142
    .line 143
    check-cast p1, Lrr2;

    .line 144
    .line 145
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 146
    .line 147
    .line 148
    iget-object v0, v0, Lkp2;->b:Lip2;

    .line 149
    .line 150
    invoke-virtual {v0, p1, p0}, Lip2;->b(Lrr2;Ljava/util/ArrayList;)V

    .line 151
    .line 152
    .line 153
    sget-object p0, Ln13;->a:Ln13;

    .line 154
    .line 155
    return-object p0

    .line 156
    :pswitch_6
    iget-object v0, p0, Lpj;->X:Ljava/lang/Object;

    .line 157
    .line 158
    check-cast v0, Ljp2;

    .line 159
    .line 160
    iget-object p0, p0, Lpj;->Y:Ljava/lang/Object;

    .line 161
    .line 162
    check-cast p0, Ljava/util/ArrayList;

    .line 163
    .line 164
    check-cast p1, Lrr2;

    .line 165
    .line 166
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 167
    .line 168
    .line 169
    iget-object v0, v0, Ljp2;->b:Lip2;

    .line 170
    .line 171
    invoke-virtual {v0, p1, p0}, Lip2;->b(Lrr2;Ljava/util/ArrayList;)V

    .line 172
    .line 173
    .line 174
    sget-object p0, Ln13;->a:Ln13;

    .line 175
    .line 176
    return-object p0

    .line 177
    :pswitch_7
    iget-object v0, p0, Lpj;->X:Ljava/lang/Object;

    .line 178
    .line 179
    check-cast v0, Ljava/util/List;

    .line 180
    .line 181
    iget-object p0, p0, Lpj;->Y:Ljava/lang/Object;

    .line 182
    .line 183
    check-cast p0, Loo2;

    .line 184
    .line 185
    check-cast p1, Ljava/lang/Throwable;

    .line 186
    .line 187
    if-eqz p1, :cond_1

    .line 188
    .line 189
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 190
    .line 191
    .line 192
    move-result-object v1

    .line 193
    :goto_1
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 194
    .line 195
    .line 196
    move-result v2

    .line 197
    if-eqz v2, :cond_2

    .line 198
    .line 199
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 200
    .line 201
    .line 202
    move-result-object v2

    .line 203
    check-cast v2, Lp30;

    .line 204
    .line 205
    invoke-virtual {v2, p1}, Lp30;->g0(Ljava/lang/Throwable;)Z

    .line 206
    .line 207
    .line 208
    goto :goto_1

    .line 209
    :cond_1
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 210
    .line 211
    .line 212
    move-result-object p1

    .line 213
    :goto_2
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 214
    .line 215
    .line 216
    move-result v1

    .line 217
    if-eqz v1, :cond_2

    .line 218
    .line 219
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 220
    .line 221
    .line 222
    move-result-object v1

    .line 223
    check-cast v1, Lp30;

    .line 224
    .line 225
    sget-object v2, Ln13;->a:Ln13;

    .line 226
    .line 227
    invoke-virtual {v1, v2}, Loh1;->T(Ljava/lang/Object;)Z

    .line 228
    .line 229
    .line 230
    goto :goto_2

    .line 231
    :cond_2
    iget-object p1, p0, Loo2;->Z:Ljava/lang/Object;

    .line 232
    .line 233
    monitor-enter p1

    .line 234
    :try_start_1
    iget-object p0, p0, Loo2;->b0:Ljava/util/ArrayList;

    .line 235
    .line 236
    invoke-virtual {p0, v0}, Ljava/util/ArrayList;->removeAll(Ljava/util/Collection;)Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 237
    .line 238
    .line 239
    monitor-exit p1

    .line 240
    sget-object p0, Ln13;->a:Ln13;

    .line 241
    .line 242
    return-object p0

    .line 243
    :catchall_1
    move-exception p0

    .line 244
    monitor-exit p1

    .line 245
    throw p0

    .line 246
    :pswitch_8
    iget-object v0, p0, Lpj;->X:Ljava/lang/Object;

    .line 247
    .line 248
    check-cast v0, Lcom/facebook/react/runtime/ReactHostImpl;

    .line 249
    .line 250
    iget-object p0, p0, Lpj;->Y:Ljava/lang/Object;

    .line 251
    .line 252
    check-cast p0, Lcom/facebook/react/bridge/JSBundleLoader;

    .line 253
    .line 254
    check-cast p1, Lcom/facebook/react/runtime/ReactInstance;

    .line 255
    .line 256
    invoke-static {v0, p0, p1}, Lcom/facebook/react/runtime/ReactHostImpl;->T(Lcom/facebook/react/runtime/ReactHostImpl;Lcom/facebook/react/bridge/JSBundleLoader;Lcom/facebook/react/runtime/ReactInstance;)Ln13;

    .line 257
    .line 258
    .line 259
    move-result-object p0

    .line 260
    return-object p0

    .line 261
    :pswitch_9
    iget-object v0, p0, Lpj;->X:Ljava/lang/Object;

    .line 262
    .line 263
    check-cast v0, Lcom/facebook/react/runtime/ReactHostImpl;

    .line 264
    .line 265
    iget-object p0, p0, Lpj;->Y:Ljava/lang/Object;

    .line 266
    .line 267
    check-cast p0, Ljava/lang/String;

    .line 268
    .line 269
    check-cast p1, Lcom/facebook/react/runtime/internal/bolts/Task;

    .line 270
    .line 271
    invoke-static {v0, p0, p1}, Lcom/facebook/react/runtime/ReactHostImpl;->Q(Lcom/facebook/react/runtime/ReactHostImpl;Ljava/lang/String;Lcom/facebook/react/runtime/internal/bolts/Task;)Ln13;

    .line 272
    .line 273
    .line 274
    move-result-object p0

    .line 275
    return-object p0

    .line 276
    :pswitch_a
    iget-object v0, p0, Lpj;->X:Ljava/lang/Object;

    .line 277
    .line 278
    check-cast v0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;

    .line 279
    .line 280
    iget-object p0, p0, Lpj;->Y:Ljava/lang/Object;

    .line 281
    .line 282
    check-cast p0, Landroid/content/ClipboardManager;

    .line 283
    .line 284
    check-cast p1, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;

    .line 285
    .line 286
    invoke-static {v0, p0, p1}, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->e(Lcom/swmansion/enriched/markdown/segments/MathContainerView;Landroid/content/ClipboardManager;Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;)Ln13;

    .line 287
    .line 288
    .line 289
    move-result-object p0

    .line 290
    return-object p0

    .line 291
    :pswitch_b
    iget-object v0, p0, Lpj;->X:Ljava/lang/Object;

    .line 292
    .line 293
    check-cast v0, Lkotlin/jvm/functions/Function1;

    .line 294
    .line 295
    iget-object p0, p0, Lpj;->Y:Ljava/lang/Object;

    .line 296
    .line 297
    check-cast p0, Ljava/lang/String;

    .line 298
    .line 299
    check-cast p1, Landroid/graphics/Bitmap;

    .line 300
    .line 301
    invoke-static {v0, p0, p1}, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->a(Lkotlin/jvm/functions/Function1;Ljava/lang/String;Landroid/graphics/Bitmap;)Ln13;

    .line 302
    .line 303
    .line 304
    move-result-object p0

    .line 305
    return-object p0

    .line 306
    :pswitch_c
    iget-object v0, p0, Lpj;->X:Ljava/lang/Object;

    .line 307
    .line 308
    check-cast v0, Ll91;

    .line 309
    .line 310
    iget-object p0, p0, Lpj;->Y:Ljava/lang/Object;

    .line 311
    .line 312
    check-cast p0, Lf81;

    .line 313
    .line 314
    check-cast p1, Ln13;

    .line 315
    .line 316
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 317
    .line 318
    .line 319
    iget-object p1, v0, Ll91;->a0:Landroid/os/Handler;

    .line 320
    .line 321
    new-instance v1, Lpl0;

    .line 322
    .line 323
    const/16 v2, 0x9

    .line 324
    .line 325
    invoke-direct {v1, v0, p0, v2}, Lpl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 326
    .line 327
    .line 328
    invoke-virtual {p1, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 329
    .line 330
    .line 331
    sget-object p0, Ln13;->a:Ln13;

    .line 332
    .line 333
    return-object p0

    .line 334
    :pswitch_d
    iget-object v0, p0, Lpj;->X:Ljava/lang/Object;

    .line 335
    .line 336
    check-cast v0, Lcom/margelo/nitro/image/HybridImageLoader;

    .line 337
    .line 338
    iget-object p0, p0, Lpj;->Y:Ljava/lang/Object;

    .line 339
    .line 340
    check-cast p0, Lcom/margelo/nitro/image/HybridImageView;

    .line 341
    .line 342
    check-cast p1, Lcom/margelo/nitro/image/HybridImageSpec;

    .line 343
    .line 344
    invoke-static {v0, p0, p1}, Lcom/margelo/nitro/image/HybridImageLoader;->l(Lcom/margelo/nitro/image/HybridImageLoader;Lcom/margelo/nitro/image/HybridImageView;Lcom/margelo/nitro/image/HybridImageSpec;)Ln13;

    .line 345
    .line 346
    .line 347
    move-result-object p0

    .line 348
    return-object p0

    .line 349
    :pswitch_e
    iget-object v0, p0, Lpj;->X:Ljava/lang/Object;

    .line 350
    .line 351
    check-cast v0, Lu21;

    .line 352
    .line 353
    iget-object p0, p0, Lpj;->Y:Ljava/lang/Object;

    .line 354
    .line 355
    check-cast p0, Lpl0;

    .line 356
    .line 357
    check-cast p1, Ljava/lang/Throwable;

    .line 358
    .line 359
    iget-object p1, v0, Lu21;->Y:Landroid/os/Handler;

    .line 360
    .line 361
    invoke-virtual {p1, p0}, Landroid/os/Handler;->removeCallbacks(Ljava/lang/Runnable;)V

    .line 362
    .line 363
    .line 364
    sget-object p0, Ln13;->a:Ln13;

    .line 365
    .line 366
    return-object p0

    .line 367
    :pswitch_f
    iget-object v0, p0, Lpj;->X:Ljava/lang/Object;

    .line 368
    .line 369
    check-cast v0, Lcom/dsh/mobile/FoldModule;

    .line 370
    .line 371
    iget-object p0, p0, Lpj;->Y:Ljava/lang/Object;

    .line 372
    .line 373
    check-cast p0, Lgo2;

    .line 374
    .line 375
    check-cast p1, Ljava/lang/Throwable;

    .line 376
    .line 377
    invoke-static {v0, p0, p1}, Lcom/dsh/mobile/FoldModule;->a(Lcom/dsh/mobile/FoldModule;Lgo2;Ljava/lang/Throwable;)Ln13;

    .line 378
    .line 379
    .line 380
    move-result-object p0

    .line 381
    return-object p0

    .line 382
    :pswitch_10
    iget-object v0, p0, Lpj;->X:Ljava/lang/Object;

    .line 383
    .line 384
    check-cast v0, Lmn1;

    .line 385
    .line 386
    iget-object p0, p0, Lpj;->Y:Ljava/lang/Object;

    .line 387
    .line 388
    check-cast p0, Lmn1;

    .line 389
    .line 390
    check-cast p1, Ln5;

    .line 391
    .line 392
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 393
    .line 394
    .line 395
    invoke-static {p1}, Lwx0;->a(Ln5;)Lyy;

    .line 396
    .line 397
    .line 398
    move-result-object p1

    .line 399
    const/4 v1, 0x0

    .line 400
    if-eqz v0, :cond_3

    .line 401
    .line 402
    const/4 v0, 0x2

    .line 403
    goto :goto_3

    .line 404
    :cond_3
    move v0, v1

    .line 405
    :goto_3
    if-eqz p0, :cond_4

    .line 406
    .line 407
    const/4 p0, 0x4

    .line 408
    goto :goto_4

    .line 409
    :cond_4
    move p0, v1

    .line 410
    :goto_4
    or-int/2addr v0, p0

    .line 411
    invoke-static {p1, v1, v0}, Lx60;->a(Lyy;ZI)Z

    .line 412
    .line 413
    .line 414
    move-result p0

    .line 415
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 416
    .line 417
    .line 418
    move-result-object p0

    .line 419
    return-object p0

    .line 420
    :pswitch_11
    iget-object v0, p0, Lpj;->X:Ljava/lang/Object;

    .line 421
    .line 422
    check-cast v0, Lpn0;

    .line 423
    .line 424
    iget-object p0, p0, Lpj;->Y:Ljava/lang/Object;

    .line 425
    .line 426
    check-cast p0, Lon0;

    .line 427
    .line 428
    check-cast p1, Ljava/lang/Throwable;

    .line 429
    .line 430
    iget-object p1, v0, Lpn0;->b:Lm30;

    .line 431
    .line 432
    invoke-virtual {p1, p0}, Lm30;->b(Lfd2;)V

    .line 433
    .line 434
    .line 435
    sget-object p0, Ln13;->a:Ln13;

    .line 436
    .line 437
    return-object p0

    .line 438
    :pswitch_12
    iget-object v0, p0, Lpj;->X:Ljava/lang/Object;

    .line 439
    .line 440
    check-cast v0, Lp30;

    .line 441
    .line 442
    iget-object p0, p0, Lpj;->Y:Ljava/lang/Object;

    .line 443
    .line 444
    check-cast p0, Lp30;

    .line 445
    .line 446
    check-cast p1, Ljava/lang/Throwable;

    .line 447
    .line 448
    if-eqz p1, :cond_6

    .line 449
    .line 450
    instance-of v0, p1, Ljava/util/concurrent/CancellationException;

    .line 451
    .line 452
    if-eqz v0, :cond_5

    .line 453
    .line 454
    check-cast p1, Ljava/util/concurrent/CancellationException;

    .line 455
    .line 456
    invoke-virtual {p0, p1}, Loh1;->q(Ljava/lang/Throwable;)V

    .line 457
    .line 458
    .line 459
    goto :goto_5

    .line 460
    :cond_5
    invoke-virtual {p0, p1}, Lp30;->g0(Ljava/lang/Throwable;)Z

    .line 461
    .line 462
    .line 463
    goto :goto_5

    .line 464
    :cond_6
    invoke-virtual {v0}, Loh1;->A()Ljava/lang/Object;

    .line 465
    .line 466
    .line 467
    move-result-object p1

    .line 468
    check-cast p1, Laf2;

    .line 469
    .line 470
    invoke-virtual {p0, v1}, Loh1;->T(Ljava/lang/Object;)Z

    .line 471
    .line 472
    .line 473
    :goto_5
    sget-object p0, Ln13;->a:Ln13;

    .line 474
    .line 475
    return-object p0

    .line 476
    :pswitch_13
    iget-object v0, p0, Lpj;->X:Ljava/lang/Object;

    .line 477
    .line 478
    check-cast v0, Lcn;

    .line 479
    .line 480
    iget-object p0, p0, Lpj;->Y:Ljava/lang/Object;

    .line 481
    .line 482
    check-cast p0, Lp30;

    .line 483
    .line 484
    check-cast p1, Ljava/lang/Throwable;

    .line 485
    .line 486
    if-eqz p1, :cond_8

    .line 487
    .line 488
    instance-of p0, p1, Ljava/util/concurrent/CancellationException;

    .line 489
    .line 490
    if-eqz p0, :cond_7

    .line 491
    .line 492
    invoke-virtual {v0}, Lcn;->c()V

    .line 493
    .line 494
    .line 495
    goto :goto_6

    .line 496
    :cond_7
    invoke-virtual {v0, p1}, Lcn;->d(Ljava/lang/Throwable;)Z

    .line 497
    .line 498
    .line 499
    goto :goto_6

    .line 500
    :cond_8
    invoke-virtual {p0}, Loh1;->A()Ljava/lang/Object;

    .line 501
    .line 502
    .line 503
    move-result-object p0

    .line 504
    invoke-virtual {v0, p0}, Lcn;->b(Ljava/lang/Object;)Z

    .line 505
    .line 506
    .line 507
    :goto_6
    sget-object p0, Ln13;->a:Ln13;

    .line 508
    .line 509
    return-object p0

    .line 510
    :pswitch_14
    iget-object v0, p0, Lpj;->X:Ljava/lang/Object;

    .line 511
    .line 512
    check-cast v0, Lad0;

    .line 513
    .line 514
    iget-object p0, p0, Lpj;->Y:Ljava/lang/Object;

    .line 515
    .line 516
    check-cast p0, Lp30;

    .line 517
    .line 518
    check-cast p1, Ljava/lang/Throwable;

    .line 519
    .line 520
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 521
    .line 522
    .line 523
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 524
    .line 525
    .line 526
    if-eqz p1, :cond_a

    .line 527
    .line 528
    instance-of v0, p1, Ljava/util/concurrent/CancellationException;

    .line 529
    .line 530
    if-eqz v0, :cond_9

    .line 531
    .line 532
    check-cast p1, Ljava/util/concurrent/CancellationException;

    .line 533
    .line 534
    invoke-virtual {p0, p1}, Loh1;->q(Ljava/lang/Throwable;)V

    .line 535
    .line 536
    .line 537
    goto :goto_7

    .line 538
    :cond_9
    invoke-virtual {p0, p1}, Lp30;->g0(Ljava/lang/Throwable;)Z

    .line 539
    .line 540
    .line 541
    goto :goto_7

    .line 542
    :cond_a
    invoke-interface {v0}, Lad0;->h()Ljava/lang/Object;

    .line 543
    .line 544
    .line 545
    move-result-object p1

    .line 546
    invoke-virtual {p0, p1}, Loh1;->T(Ljava/lang/Object;)Z

    .line 547
    .line 548
    .line 549
    :goto_7
    sget-object p0, Ln13;->a:Ln13;

    .line 550
    .line 551
    return-object p0

    .line 552
    :pswitch_15
    iget-object v0, p0, Lpj;->X:Ljava/lang/Object;

    .line 553
    .line 554
    check-cast v0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;

    .line 555
    .line 556
    iget-object p0, p0, Lpj;->Y:Ljava/lang/Object;

    .line 557
    .line 558
    check-cast p0, Landroid/content/ClipboardManager;

    .line 559
    .line 560
    check-cast p1, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;

    .line 561
    .line 562
    invoke-static {v0, p0, p1}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->e(Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;Landroid/content/ClipboardManager;Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;)Ln13;

    .line 563
    .line 564
    .line 565
    move-result-object p0

    .line 566
    return-object p0

    .line 567
    :pswitch_16
    iget-object v0, p0, Lpj;->X:Ljava/lang/Object;

    .line 568
    .line 569
    check-cast v0, Ljava/util/HashMap;

    .line 570
    .line 571
    iget-object p0, p0, Lpj;->Y:Ljava/lang/Object;

    .line 572
    .line 573
    check-cast p0, Lnc2;

    .line 574
    .line 575
    check-cast p1, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;

    .line 576
    .line 577
    invoke-static {v0, p0, p1}, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealController;->a(Ljava/util/HashMap;Lnc2;Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;)Ln13;

    .line 578
    .line 579
    .line 580
    move-result-object p0

    .line 581
    return-object p0

    .line 582
    nop

    .line 583
    :pswitch_data_0
    .packed-switch 0x0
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
