.class public final synthetic Lh32;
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

    .line 11
    iput-byte p2, p0, Lh32;->W:B

    iput-object p1, p0, Lh32;->X:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lk4;Ldu;)V
    .locals 0

    .line 1
    const/16 p1, 0xd

    .line 2
    .line 3
    iput-byte p1, p0, Lh32;->W:B

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    iput-object p2, p0, Lh32;->X:Ljava/lang/Object;

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 5

    .line 1
    iget-byte v0, p0, Lh32;->W:B

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    const/16 v2, 0x20

    .line 5
    .line 6
    const/4 v3, 0x0

    .line 7
    iget-object p0, p0, Lh32;->X:Ljava/lang/Object;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    check-cast p0, Lid3;

    .line 13
    .line 14
    iget-object p0, p0, Lid3;->a:Lot;

    .line 15
    .line 16
    sget-object v0, Landroid/hardware/camera2/CameraCharacteristics;->SCALER_STREAM_CONFIGURATION_MAP:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 17
    .line 18
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    check-cast p0, Lio;

    .line 22
    .line 23
    invoke-virtual {p0, v0}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    if-eqz p0, :cond_0

    .line 28
    .line 29
    move-object v3, p0

    .line 30
    check-cast v3, Landroid/hardware/camera2/params/StreamConfigurationMap;

    .line 31
    .line 32
    goto :goto_0

    .line 33
    :cond_0
    const-string p0, "Required value was null."

    .line 34
    .line 35
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 36
    .line 37
    .line 38
    :goto_0
    return-object v3

    .line 39
    :pswitch_0
    check-cast p0, Lw43;

    .line 40
    .line 41
    iget v0, p0, Lw43;->W:I

    .line 42
    .line 43
    int-to-long v0, v0

    .line 44
    invoke-static {v0, v1}, Ljava/math/BigInteger;->valueOf(J)Ljava/math/BigInteger;

    .line 45
    .line 46
    .line 47
    move-result-object v0

    .line 48
    invoke-virtual {v0, v2}, Ljava/math/BigInteger;->shiftLeft(I)Ljava/math/BigInteger;

    .line 49
    .line 50
    .line 51
    move-result-object v0

    .line 52
    iget v1, p0, Lw43;->X:I

    .line 53
    .line 54
    int-to-long v3, v1

    .line 55
    invoke-static {v3, v4}, Ljava/math/BigInteger;->valueOf(J)Ljava/math/BigInteger;

    .line 56
    .line 57
    .line 58
    move-result-object v1

    .line 59
    invoke-virtual {v0, v1}, Ljava/math/BigInteger;->or(Ljava/math/BigInteger;)Ljava/math/BigInteger;

    .line 60
    .line 61
    .line 62
    move-result-object v0

    .line 63
    invoke-virtual {v0, v2}, Ljava/math/BigInteger;->shiftLeft(I)Ljava/math/BigInteger;

    .line 64
    .line 65
    .line 66
    move-result-object v0

    .line 67
    iget p0, p0, Lw43;->Y:I

    .line 68
    .line 69
    int-to-long v1, p0

    .line 70
    invoke-static {v1, v2}, Ljava/math/BigInteger;->valueOf(J)Ljava/math/BigInteger;

    .line 71
    .line 72
    .line 73
    move-result-object p0

    .line 74
    invoke-virtual {v0, p0}, Ljava/math/BigInteger;->or(Ljava/math/BigInteger;)Ljava/math/BigInteger;

    .line 75
    .line 76
    .line 77
    move-result-object p0

    .line 78
    return-object p0

    .line 79
    :pswitch_1
    check-cast p0, Lpe;

    .line 80
    .line 81
    iget-object p0, p0, Lpe;->W:Ljava/lang/Object;

    .line 82
    .line 83
    check-cast p0, Lvu;

    .line 84
    .line 85
    invoke-virtual {p0}, Lvu;->a()Lf82;

    .line 86
    .line 87
    .line 88
    move-result-object p0

    .line 89
    const-class v0, Landroidx/camera/camera2/compat/quirk/UltraWideFlashCaptureUnderexposureQuirk;

    .line 90
    .line 91
    invoke-virtual {p0, v0}, Lf82;->a(Ljava/lang/Class;)Z

    .line 92
    .line 93
    .line 94
    move-result p0

    .line 95
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 96
    .line 97
    .line 98
    move-result-object p0

    .line 99
    return-object p0

    .line 100
    :pswitch_2
    check-cast p0, Lcom/dsh/mobile/UploadJob;

    .line 101
    .line 102
    invoke-static {p0}, Lcom/dsh/mobile/UploadJob;->c(Lcom/dsh/mobile/UploadJob;)Lcom/dsh/mobile/UploadJob$FinishedUpload;

    .line 103
    .line 104
    .line 105
    move-result-object p0

    .line 106
    return-object p0

    .line 107
    :pswitch_3
    check-cast p0, Lca3;

    .line 108
    .line 109
    invoke-virtual {p0}, Lca3;->invoke()Ljava/lang/Object;

    .line 110
    .line 111
    .line 112
    move-result-object p0

    .line 113
    check-cast p0, Ljava/util/concurrent/Executor;

    .line 114
    .line 115
    return-object p0

    .line 116
    :pswitch_4
    check-cast p0, Lh32;

    .line 117
    .line 118
    invoke-virtual {p0}, Lh32;->invoke()Ljava/lang/Object;

    .line 119
    .line 120
    .line 121
    move-result-object p0

    .line 122
    check-cast p0, Landroid/os/Handler;

    .line 123
    .line 124
    return-object p0

    .line 125
    :pswitch_5
    check-cast p0, Ldu;

    .line 126
    .line 127
    new-instance v0, Landroid/os/HandlerThread;

    .line 128
    .line 129
    const-string v1, "CXCP-Camera-H"

    .line 130
    .line 131
    const/4 v2, -0x3

    .line 132
    invoke-direct {v0, v1, v2}, Landroid/os/HandlerThread;-><init>(Ljava/lang/String;I)V

    .line 133
    .line 134
    .line 135
    new-instance v1, Lvw2;

    .line 136
    .line 137
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 138
    .line 139
    .line 140
    invoke-virtual {v0, v1}, Ljava/lang/Thread;->setUncaughtExceptionHandler(Ljava/lang/Thread$UncaughtExceptionHandler;)V

    .line 141
    .line 142
    .line 143
    invoke-virtual {v0}, Ljava/lang/Thread;->start()V

    .line 144
    .line 145
    .line 146
    new-instance v1, Lpm2;

    .line 147
    .line 148
    const/16 v2, 0xe

    .line 149
    .line 150
    invoke-direct {v1, v0, v2}, Lpm2;-><init>(Ljava/lang/Object;B)V

    .line 151
    .line 152
    .line 153
    sget-object v2, Lbu;->Y:Lbu;

    .line 154
    .line 155
    invoke-virtual {p0, v2, v1}, Ldu;->a(Lbu;Ljava/lang/Runnable;)V

    .line 156
    .line 157
    .line 158
    new-instance p0, Landroid/os/Handler;

    .line 159
    .line 160
    invoke-virtual {v0}, Landroid/os/HandlerThread;->getLooper()Landroid/os/Looper;

    .line 161
    .line 162
    .line 163
    move-result-object v0

    .line 164
    invoke-direct {p0, v0}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 165
    .line 166
    .line 167
    return-object p0

    .line 168
    :pswitch_6
    check-cast p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 169
    .line 170
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->a(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;)Lcom/dsh/mobile/DeviceEnvelope$Keys;

    .line 171
    .line 172
    .line 173
    move-result-object p0

    .line 174
    return-object p0

    .line 175
    :pswitch_7
    check-cast p0, Lcom/dsh/mobile/TaskKeepAliveService;

    .line 176
    .line 177
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->r(Lcom/dsh/mobile/TaskKeepAliveService;)Ln13;

    .line 178
    .line 179
    .line 180
    move-result-object p0

    .line 181
    return-object p0

    .line 182
    :pswitch_8
    check-cast p0, Lup2;

    .line 183
    .line 184
    const-class v0, Landroidx/camera/camera2/compat/quirk/UnsupportedFormatsQuirk;

    .line 185
    .line 186
    invoke-static {}, Lxe0;->a()Lf82;

    .line 187
    .line 188
    .line 189
    move-result-object v3

    .line 190
    invoke-virtual {v3, v0}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 191
    .line 192
    .line 193
    move-result-object v0

    .line 194
    check-cast v0, Landroidx/camera/camera2/compat/quirk/UnsupportedFormatsQuirk;

    .line 195
    .line 196
    if-eqz v0, :cond_4

    .line 197
    .line 198
    iget-object p0, p0, Lup2;->a:Lot;

    .line 199
    .line 200
    new-instance v0, Ljava/util/ArrayList;

    .line 201
    .line 202
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 203
    .line 204
    .line 205
    const-string v3, "OPPO"

    .line 206
    .line 207
    sget-object v4, Landroid/os/Build;->MANUFACTURER:Ljava/lang/String;

    .line 208
    .line 209
    invoke-virtual {v3, v4}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 210
    .line 211
    .line 212
    move-result v3

    .line 213
    if-eqz v3, :cond_3

    .line 214
    .line 215
    const-string v3, "CPH1931"

    .line 216
    .line 217
    sget-object v4, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 218
    .line 219
    invoke-virtual {v3, v4}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 220
    .line 221
    .line 222
    move-result v3

    .line 223
    if-nez v3, :cond_1

    .line 224
    .line 225
    const-string v3, "OP4B79L1"

    .line 226
    .line 227
    sget-object v4, Landroid/os/Build;->DEVICE:Ljava/lang/String;

    .line 228
    .line 229
    invoke-virtual {v3, v4}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 230
    .line 231
    .line 232
    move-result v3

    .line 233
    if-eqz v3, :cond_3

    .line 234
    .line 235
    :cond_1
    if-eqz p0, :cond_2

    .line 236
    .line 237
    sget-object v3, Landroid/hardware/camera2/CameraCharacteristics;->LENS_FACING:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 238
    .line 239
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 240
    .line 241
    .line 242
    check-cast p0, Lio;

    .line 243
    .line 244
    invoke-virtual {p0, v3}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 245
    .line 246
    .line 247
    move-result-object p0

    .line 248
    check-cast p0, Ljava/lang/Integer;

    .line 249
    .line 250
    if-eqz p0, :cond_3

    .line 251
    .line 252
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 253
    .line 254
    .line 255
    move-result p0

    .line 256
    if-ne p0, v1, :cond_3

    .line 257
    .line 258
    :cond_2
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 259
    .line 260
    .line 261
    move-result-object p0

    .line 262
    invoke-virtual {v0, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 263
    .line 264
    .line 265
    :cond_3
    invoke-static {v0}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 266
    .line 267
    .line 268
    move-result-object p0

    .line 269
    goto :goto_1

    .line 270
    :cond_4
    sget-object p0, Lyk0;->W:Lyk0;

    .line 271
    .line 272
    :goto_1
    return-object p0

    .line 273
    :pswitch_9
    check-cast p0, Lorg/asyncstorage/legacy_storage/StorageDb_Impl;

    .line 274
    .line 275
    new-instance v0, Lkp2;

    .line 276
    .line 277
    invoke-direct {v0, p0}, Lkp2;-><init>(Lwf2;)V

    .line 278
    .line 279
    .line 280
    return-object v0

    .line 281
    :pswitch_a
    check-cast p0, Lorg/asyncstorage/shared_storage/database/StorageDatabase_Impl;

    .line 282
    .line 283
    new-instance v0, Ljp2;

    .line 284
    .line 285
    invoke-direct {v0, p0}, Ljp2;-><init>(Lwf2;)V

    .line 286
    .line 287
    .line 288
    return-object v0

    .line 289
    :pswitch_b
    check-cast p0, Lcom/dsh/mobile/SpeakModule;

    .line 290
    .line 291
    invoke-static {p0}, Lcom/dsh/mobile/SpeakModule;->i(Lcom/dsh/mobile/SpeakModule;)Ln13;

    .line 292
    .line 293
    .line 294
    move-result-object p0

    .line 295
    return-object p0

    .line 296
    :pswitch_c
    check-cast p0, Lbk2;

    .line 297
    .line 298
    iget-object v0, p0, Lbk2;->k:[Lak2;

    .line 299
    .line 300
    invoke-static {p0, v0}, Liv3;->a(Lak2;[Lak2;)I

    .line 301
    .line 302
    .line 303
    move-result p0

    .line 304
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 305
    .line 306
    .line 307
    move-result-object p0

    .line 308
    :pswitch_d
    return-object p0

    .line 309
    :pswitch_e
    check-cast p0, La93;

    .line 310
    .line 311
    iget-object p0, p0, La93;->X:Ljava/lang/Object;

    .line 312
    .line 313
    check-cast p0, Ljava/lang/ClassLoader;

    .line 314
    .line 315
    const-string v0, "androidx.window.extensions.WindowExtensionsProvider"

    .line 316
    .line 317
    invoke-virtual {p0, v0}, Ljava/lang/ClassLoader;->loadClass(Ljava/lang/String;)Ljava/lang/Class;

    .line 318
    .line 319
    .line 320
    move-result-object v0

    .line 321
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 322
    .line 323
    .line 324
    const-string v2, "getWindowExtensions"

    .line 325
    .line 326
    invoke-virtual {v0, v2, v3}, Ljava/lang/Class;->getDeclaredMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 327
    .line 328
    .line 329
    move-result-object v0

    .line 330
    const-string v2, "androidx.window.extensions.WindowExtensions"

    .line 331
    .line 332
    invoke-virtual {p0, v2}, Ljava/lang/ClassLoader;->loadClass(Ljava/lang/String;)Ljava/lang/Class;

    .line 333
    .line 334
    .line 335
    move-result-object p0

    .line 336
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 337
    .line 338
    .line 339
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 340
    .line 341
    .line 342
    invoke-virtual {v0}, Ljava/lang/reflect/Method;->getReturnType()Ljava/lang/Class;

    .line 343
    .line 344
    .line 345
    move-result-object v2

    .line 346
    invoke-virtual {v2, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 347
    .line 348
    .line 349
    move-result p0

    .line 350
    if-eqz p0, :cond_5

    .line 351
    .line 352
    invoke-virtual {v0}, Ljava/lang/reflect/Method;->getModifiers()I

    .line 353
    .line 354
    .line 355
    move-result p0

    .line 356
    invoke-static {p0}, Ljava/lang/reflect/Modifier;->isPublic(I)Z

    .line 357
    .line 358
    .line 359
    move-result p0

    .line 360
    if-nez p0, :cond_6

    .line 361
    .line 362
    :cond_5
    const/4 v1, 0x0

    .line 363
    :cond_6
    invoke-static {v1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 364
    .line 365
    .line 366
    move-result-object p0

    .line 367
    return-object p0

    .line 368
    :pswitch_f
    check-cast p0, Lig2;

    .line 369
    .line 370
    iget-object p0, p0, Lig2;->b:Landroid/content/Context;

    .line 371
    .line 372
    invoke-virtual {p0}, Landroid/content/Context;->getPackageManager()Landroid/content/pm/PackageManager;

    .line 373
    .line 374
    .line 375
    move-result-object p0

    .line 376
    const-string v0, "android.hardware.sensor.accelerometer"

    .line 377
    .line 378
    invoke-virtual {p0, v0}, Landroid/content/pm/PackageManager;->hasSystemFeature(Ljava/lang/String;)Z

    .line 379
    .line 380
    .line 381
    move-result p0

    .line 382
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 383
    .line 384
    .line 385
    move-result-object p0

    .line 386
    return-object p0

    .line 387
    :pswitch_10
    check-cast p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;

    .line 388
    .line 389
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->a(Lcom/swmansion/enriched/markdown/renderer/RendererFactory;)Ljava/util/Map;

    .line 390
    .line 391
    .line 392
    move-result-object p0

    .line 393
    return-object p0

    .line 394
    :pswitch_11
    check-cast p0, Lqw;

    .line 395
    .line 396
    invoke-virtual {p0}, Lqw;->invoke()Ljava/lang/Object;

    .line 397
    .line 398
    .line 399
    move-result-object p0

    .line 400
    check-cast p0, Ljava/io/File;

    .line 401
    .line 402
    invoke-static {p0}, Lgs0;->c(Ljava/io/File;)Ljava/lang/String;

    .line 403
    .line 404
    .line 405
    move-result-object v0

    .line 406
    const-string v1, "preferences_pb"

    .line 407
    .line 408
    invoke-virtual {v0, v1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 409
    .line 410
    .line 411
    move-result v0

    .line 412
    if-eqz v0, :cond_7

    .line 413
    .line 414
    invoke-virtual {p0}, Ljava/io/File;->getAbsoluteFile()Ljava/io/File;

    .line 415
    .line 416
    .line 417
    move-result-object v3

    .line 418
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 419
    .line 420
    .line 421
    goto :goto_2

    .line 422
    :cond_7
    const-string v0, "File extension for file: "

    .line 423
    .line 424
    const-string v1, " does not match required extension for Preferences file: preferences_pb"

    .line 425
    .line 426
    invoke-static {p0, v1, v0}, Lp42;->d(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 427
    .line 428
    .line 429
    :goto_2
    return-object v3

    .line 430
    :pswitch_12
    check-cast p0, Lcom/facebook/react/uimanager/events/PointerEvent;

    .line 431
    .line 432
    invoke-static {p0}, Lcom/facebook/react/uimanager/events/PointerEvent;->b(Lcom/facebook/react/uimanager/events/PointerEvent;)Lcom/facebook/react/uimanager/events/Event$EventAnimationDriverMatchSpec;

    .line 433
    .line 434
    .line 435
    move-result-object p0

    .line 436
    return-object p0

    .line 437
    :pswitch_data_0
    .packed-switch 0x0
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
