.class public final synthetic Lji1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:B


# direct methods
.method public synthetic constructor <init>(B)V
    .locals 0

    .line 9
    iput-byte p1, p0, Lji1;->W:B

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lsr2;)V
    .locals 0

    .line 1
    const/16 p1, 0x11

    .line 2
    .line 3
    iput-byte p1, p0, Lji1;->W:B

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
    .locals 6

    .line 1
    iget-byte p0, p0, Lji1;->W:B

    .line 2
    .line 3
    const/4 v0, 0x6

    .line 4
    const/4 v1, 0x1

    .line 5
    packed-switch p0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    const/4 p0, 0x0

    .line 9
    :try_start_0
    const-class v2, Lba3;

    .line 10
    .line 11
    invoke-virtual {v2}, Ljava/lang/Class;->getClassLoader()Ljava/lang/ClassLoader;

    .line 12
    .line 13
    .line 14
    move-result-object v2

    .line 15
    if-eqz v2, :cond_0

    .line 16
    .line 17
    new-instance v3, Loh2;

    .line 18
    .line 19
    new-instance v4, Lcg2;

    .line 20
    .line 21
    invoke-direct {v4, v2}, Lcg2;-><init>(Ljava/lang/ClassLoader;)V

    .line 22
    .line 23
    .line 24
    invoke-direct {v3, v2, v4}, Loh2;-><init>(Ljava/lang/ClassLoader;Lcg2;)V

    .line 25
    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_0
    move-object v3, p0

    .line 29
    :goto_0
    if-eqz v3, :cond_5

    .line 30
    .line 31
    invoke-virtual {v3}, Loh2;->a()Landroidx/window/extensions/layout/WindowLayoutComponent;

    .line 32
    .line 33
    .line 34
    move-result-object v3

    .line 35
    if-eqz v3, :cond_5

    .line 36
    .line 37
    new-instance v4, Lcg2;

    .line 38
    .line 39
    invoke-direct {v4, v2}, Lcg2;-><init>(Ljava/lang/ClassLoader;)V

    .line 40
    .line 41
    .line 42
    invoke-static {}, Lzp0;->a()I

    .line 43
    .line 44
    .line 45
    move-result v2

    .line 46
    const/16 v5, 0x9

    .line 47
    .line 48
    if-lt v2, v5, :cond_1

    .line 49
    .line 50
    new-instance v0, Lvp0;

    .line 51
    .line 52
    invoke-direct {v0, v3, v4}, Ltp0;-><init>(Landroidx/window/extensions/layout/WindowLayoutComponent;Lcg2;)V

    .line 53
    .line 54
    .line 55
    goto :goto_1

    .line 56
    :cond_1
    if-lt v2, v0, :cond_2

    .line 57
    .line 58
    new-instance v0, Lup0;

    .line 59
    .line 60
    invoke-direct {v0, v3, v4}, Ltp0;-><init>(Landroidx/window/extensions/layout/WindowLayoutComponent;Lcg2;)V

    .line 61
    .line 62
    .line 63
    goto :goto_1

    .line 64
    :cond_2
    const/4 v0, 0x2

    .line 65
    if-lt v2, v0, :cond_3

    .line 66
    .line 67
    new-instance v0, Ltp0;

    .line 68
    .line 69
    invoke-direct {v0, v3, v4}, Ltp0;-><init>(Landroidx/window/extensions/layout/WindowLayoutComponent;Lcg2;)V

    .line 70
    .line 71
    .line 72
    goto :goto_1

    .line 73
    :cond_3
    if-ne v2, v1, :cond_4

    .line 74
    .line 75
    new-instance v0, Lsp0;

    .line 76
    .line 77
    invoke-direct {v0, v3, v4}, Lsp0;-><init>(Landroidx/window/extensions/layout/WindowLayoutComponent;Lcg2;)V

    .line 78
    .line 79
    .line 80
    goto :goto_1

    .line 81
    :cond_4
    new-instance v0, Lqp0;

    .line 82
    .line 83
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 84
    .line 85
    .line 86
    :goto_1
    move-object p0, v0

    .line 87
    :catchall_0
    :cond_5
    return-object p0

    .line 88
    :pswitch_0
    invoke-static {}, Lcom/margelo/nitro/camera/VisionCamera;->l()Lws2;

    .line 89
    .line 90
    .line 91
    move-result-object p0

    .line 92
    return-object p0

    .line 93
    :pswitch_1
    invoke-static {}, Lcom/facebook/react/bridge/UiThreadUtil;->a()Landroid/os/Handler;

    .line 94
    .line 95
    .line 96
    move-result-object p0

    .line 97
    return-object p0

    .line 98
    :pswitch_2
    sget-object p0, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 99
    .line 100
    return-object p0

    .line 101
    :pswitch_3
    invoke-static {}, Lcom/facebook/react/views/text/TextLayoutManager;->b()Ljava/lang/reflect/Method;

    .line 102
    .line 103
    .line 104
    move-result-object p0

    .line 105
    return-object p0

    .line 106
    :pswitch_4
    invoke-static {}, Lcom/facebook/react/views/text/TextLayoutManager;->c()Ljava/lang/reflect/Method;

    .line 107
    .line 108
    .line 109
    move-result-object p0

    .line 110
    return-object p0

    .line 111
    :pswitch_5
    invoke-static {}, Lcom/facebook/react/views/text/TextLayoutManager;->a()Ljava/lang/reflect/Method;

    .line 112
    .line 113
    .line 114
    move-result-object p0

    .line 115
    return-object p0

    .line 116
    :pswitch_6
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->g()Ln13;

    .line 117
    .line 118
    .line 119
    move-result-object p0

    .line 120
    return-object p0

    .line 121
    :pswitch_7
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->o()Ljava/lang/reflect/Method;

    .line 122
    .line 123
    .line 124
    move-result-object p0

    .line 125
    return-object p0

    .line 126
    :pswitch_8
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->u()Ljava/lang/reflect/Method;

    .line 127
    .line 128
    .line 129
    move-result-object p0

    .line 130
    return-object p0

    .line 131
    :pswitch_9
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->B()Ljava/lang/reflect/Method;

    .line 132
    .line 133
    .line 134
    move-result-object p0

    .line 135
    return-object p0

    .line 136
    :pswitch_a
    const-string p0, ""

    .line 137
    .line 138
    :try_start_1
    const-string v2, "android.os.SystemProperties"

    .line 139
    .line 140
    invoke-static {v2}, Ljava/lang/Class;->forName(Ljava/lang/String;)Ljava/lang/Class;

    .line 141
    .line 142
    .line 143
    move-result-object v2

    .line 144
    const-string v3, "get"

    .line 145
    .line 146
    const-class v4, Ljava/lang/String;

    .line 147
    .line 148
    filled-new-array {v4, v4}, [Ljava/lang/Class;

    .line 149
    .line 150
    .line 151
    move-result-object v4

    .line 152
    invoke-virtual {v2, v3, v4}, Ljava/lang/Class;->getMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 153
    .line 154
    .line 155
    move-result-object v3

    .line 156
    const-string v4, "ro.build.backported_fixes.alias_bitset.long_list"

    .line 157
    .line 158
    filled-new-array {v4, p0}, [Ljava/lang/Object;

    .line 159
    .line 160
    .line 161
    move-result-object v4

    .line 162
    invoke-virtual {v3, v2, v4}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;

    .line 163
    .line 164
    .line 165
    move-result-object v2

    .line 166
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 167
    .line 168
    .line 169
    check-cast v2, Ljava/lang/String;
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 170
    .line 171
    move-object p0, v2

    .line 172
    :catch_0
    invoke-static {}, Lq20;->c()Lxl1;

    .line 173
    .line 174
    .line 175
    move-result-object v2

    .line 176
    new-array v1, v1, [C

    .line 177
    .line 178
    const/16 v3, 0x2c

    .line 179
    .line 180
    const/4 v4, 0x0

    .line 181
    aput-char v3, v1, v4

    .line 182
    .line 183
    invoke-static {p0, v1, v0}, Lrq2;->L(Ljava/lang/String;[CI)Ljava/util/List;

    .line 184
    .line 185
    .line 186
    move-result-object p0

    .line 187
    invoke-interface {p0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 188
    .line 189
    .line 190
    move-result-object p0

    .line 191
    :goto_2
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 192
    .line 193
    .line 194
    move-result v0

    .line 195
    if-eqz v0, :cond_6

    .line 196
    .line 197
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 198
    .line 199
    .line 200
    move-result-object v0

    .line 201
    check-cast v0, Ljava/lang/String;

    .line 202
    .line 203
    :try_start_2
    invoke-static {v0}, Ljava/lang/Long;->parseLong(Ljava/lang/String;)J

    .line 204
    .line 205
    .line 206
    move-result-wide v0

    .line 207
    invoke-static {v0, v1}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 208
    .line 209
    .line 210
    move-result-object v0

    .line 211
    invoke-virtual {v2, v0}, Lxl1;->add(Ljava/lang/Object;)Z
    :try_end_2
    .catch Ljava/lang/NumberFormatException; {:try_start_2 .. :try_end_2} :catch_1

    .line 212
    .line 213
    .line 214
    goto :goto_2

    .line 215
    :catch_1
    :cond_6
    invoke-static {v2}, Lq20;->b(Lxl1;)Lxl1;

    .line 216
    .line 217
    .line 218
    move-result-object p0

    .line 219
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 220
    .line 221
    .line 222
    invoke-virtual {p0}, Lc0;->b()I

    .line 223
    .line 224
    .line 225
    move-result v0

    .line 226
    new-array v0, v0, [J

    .line 227
    .line 228
    invoke-virtual {p0, v4}, Lxl1;->listIterator(I)Ljava/util/ListIterator;

    .line 229
    .line 230
    .line 231
    move-result-object p0

    .line 232
    move v1, v4

    .line 233
    :goto_3
    move-object v2, p0

    .line 234
    check-cast v2, Lvl1;

    .line 235
    .line 236
    invoke-virtual {v2}, Lvl1;->hasNext()Z

    .line 237
    .line 238
    .line 239
    move-result v3

    .line 240
    if-eqz v3, :cond_7

    .line 241
    .line 242
    invoke-virtual {v2}, Lvl1;->next()Ljava/lang/Object;

    .line 243
    .line 244
    .line 245
    move-result-object v2

    .line 246
    check-cast v2, Ljava/lang/Number;

    .line 247
    .line 248
    invoke-virtual {v2}, Ljava/lang/Number;->longValue()J

    .line 249
    .line 250
    .line 251
    move-result-wide v2

    .line 252
    add-int/lit8 v5, v1, 0x1

    .line 253
    .line 254
    aput-wide v2, v0, v1

    .line 255
    .line 256
    move v1, v5

    .line 257
    goto :goto_3

    .line 258
    :cond_7
    invoke-static {v0}, Ljava/util/BitSet;->valueOf([J)Ljava/util/BitSet;

    .line 259
    .line 260
    .line 261
    move-result-object p0

    .line 262
    invoke-virtual {p0}, Ljava/util/BitSet;->size()I

    .line 263
    .line 264
    .line 265
    move-result v0

    .line 266
    if-nez v0, :cond_8

    .line 267
    .line 268
    sget-object p0, Lyk0;->W:Lyk0;

    .line 269
    .line 270
    goto :goto_5

    .line 271
    :cond_8
    new-instance v1, Lvk2;

    .line 272
    .line 273
    invoke-direct {v1, v0}, Lvk2;-><init>(I)V

    .line 274
    .line 275
    .line 276
    :goto_4
    if-ltz v4, :cond_a

    .line 277
    .line 278
    invoke-virtual {p0, v4}, Ljava/util/BitSet;->get(I)Z

    .line 279
    .line 280
    .line 281
    move-result v0

    .line 282
    if-eqz v0, :cond_9

    .line 283
    .line 284
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 285
    .line 286
    .line 287
    move-result-object v0

    .line 288
    invoke-virtual {v1, v0}, Lvk2;->add(Ljava/lang/Object;)Z

    .line 289
    .line 290
    .line 291
    :cond_9
    const v0, 0x7fffffff

    .line 292
    .line 293
    .line 294
    if-eq v4, v0, :cond_a

    .line 295
    .line 296
    add-int/lit8 v4, v4, 0x1

    .line 297
    .line 298
    invoke-virtual {p0, v4}, Ljava/util/BitSet;->nextSetBit(I)I

    .line 299
    .line 300
    .line 301
    move-result v4

    .line 302
    goto :goto_4

    .line 303
    :cond_a
    invoke-static {v1}, Lwk2;->a(Lvk2;)Lvk2;

    .line 304
    .line 305
    .line 306
    move-result-object p0

    .line 307
    :goto_5
    return-object p0

    .line 308
    :pswitch_b
    invoke-static {}, Lcom/dsh/mobile/StageProgress;->a()Lcom/dsh/mobile/StageProgress$Handles;

    .line 309
    .line 310
    .line 311
    move-result-object p0

    .line 312
    return-object p0

    .line 313
    :pswitch_c
    sget-object p0, Ln13;->a:Ln13;

    .line 314
    .line 315
    return-object p0

    .line 316
    :pswitch_d
    invoke-static {}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt;->b()Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 317
    .line 318
    .line 319
    move-result-object p0

    .line 320
    return-object p0

    .line 321
    :pswitch_e
    invoke-static {}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt;->c()Ljava/util/List;

    .line 322
    .line 323
    .line 324
    move-result-object p0

    .line 325
    return-object p0

    .line 326
    :pswitch_f
    invoke-static {}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->d()Ljava/lang/Class;

    .line 327
    .line 328
    .line 329
    move-result-object p0

    .line 330
    return-object p0

    .line 331
    :pswitch_10
    invoke-static {}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->a()Ljava/lang/Class;

    .line 332
    .line 333
    .line 334
    move-result-object p0

    .line 335
    return-object p0

    .line 336
    :pswitch_11
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlagsForTests;->a()Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlagsAccessor;

    .line 337
    .line 338
    .line 339
    move-result-object p0

    .line 340
    return-object p0

    .line 341
    :pswitch_12
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->a()Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlagsAccessor;

    .line 342
    .line 343
    .line 344
    move-result-object p0

    .line 345
    return-object p0

    .line 346
    :pswitch_13
    invoke-static {}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$UiThread;->a()Landroid/os/Handler;

    .line 347
    .line 348
    .line 349
    move-result-object p0

    .line 350
    return-object p0

    .line 351
    :pswitch_14
    invoke-static {}, Lcom/swmansion/gesturehandler/RNGestureHandlerPackage;->b()Ljava/util/Map;

    .line 352
    .line 353
    .line 354
    move-result-object p0

    .line 355
    return-object p0

    .line 356
    :pswitch_15
    invoke-static {}, Lcom/dsh/mobile/QRCodeModule;->d()Lcom/google/mlkit/vision/barcode/BarcodeScanner;

    .line 357
    .line 358
    .line 359
    move-result-object p0

    .line 360
    return-object p0

    .line 361
    :pswitch_16
    invoke-static {}, Lcom/swmansion/worklets/networking/Networking;->a()Lcom/facebook/react/modules/network/ForwardingCookieHandler;

    .line 362
    .line 363
    .line 364
    move-result-object p0

    .line 365
    return-object p0

    .line 366
    :pswitch_17
    invoke-static {}, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler;->b()Ljava/lang/reflect/Method;

    .line 367
    .line 368
    .line 369
    move-result-object p0

    .line 370
    return-object p0

    .line 371
    :pswitch_18
    sget-object p0, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 372
    .line 373
    const-string v0, "google"

    .line 374
    .line 375
    invoke-virtual {p0, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 376
    .line 377
    .line 378
    move-result p0

    .line 379
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 380
    .line 381
    .line 382
    move-result-object p0

    .line 383
    return-object p0

    .line 384
    :pswitch_19
    invoke-static {}, Lcom/facebook/react/uimanager/events/KeyEvent;->b()Ljava/util/Map;

    .line 385
    .line 386
    .line 387
    move-result-object p0

    .line 388
    return-object p0

    .line 389
    :pswitch_1a
    invoke-static {}, Lcom/facebook/react/uimanager/events/KeyEvent;->a()Ljava/util/Map;

    .line 390
    .line 391
    .line 392
    move-result-object p0

    .line 393
    return-object p0

    .line 394
    :pswitch_1b
    sget-object p0, Lvh1;->b:Luh1;

    .line 395
    .line 396
    return-object p0

    .line 397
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
