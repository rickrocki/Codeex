.class public final Lsw;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final s:Ljava/lang/Object;

.field public static final t:Landroid/util/SparseArray;


# instance fields
.field public final a:Lwu;

.field public final b:Ljava/lang/Object;

.field public final c:Luw;

.field public final d:Ljava/util/concurrent/Executor;

.field public final e:Landroid/os/Handler;

.field public final f:Landroid/os/HandlerThread;

.field public g:Lag;

.field public h:Lzv;

.field public i:Lmw;

.field public j:Ltk2;

.field public k:Lpe;

.field public final l:Llf2;

.field public final m:Lfn;

.field public final n:Lqu;

.field public final o:Lxt2;

.field public p:I

.field public q:Lom1;

.field public final r:Ljava/lang/Integer;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Ljava/lang/Object;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lsw;->s:Ljava/lang/Object;

    .line 7
    .line 8
    new-instance v0, Landroid/util/SparseArray;

    .line 9
    .line 10
    invoke-direct {v0}, Landroid/util/SparseArray;-><init>()V

    .line 11
    .line 12
    .line 13
    sput-object v0, Lsw;->t:Landroid/util/SparseArray;

    .line 14
    .line 15
    return-void
.end method

.method public constructor <init>(Landroid/content/ContextWrapper;Lbl1;)V
    .locals 9

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance p2, Lwu;

    .line 5
    .line 6
    invoke-direct {p2}, Lwu;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object p2, p0, Lsw;->a:Lwu;

    .line 10
    .line 11
    new-instance p2, Ljava/lang/Object;

    .line 12
    .line 13
    invoke-direct {p2}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object p2, p0, Lsw;->b:Ljava/lang/Object;

    .line 17
    .line 18
    const/4 p2, 0x1

    .line 19
    iput p2, p0, Lsw;->p:I

    .line 20
    .line 21
    sget-object v0, Lud1;->Y:Lud1;

    .line 22
    .line 23
    iput-object v0, p0, Lsw;->q:Lom1;

    .line 24
    .line 25
    invoke-static {p1}, Lp60;->a(Landroid/content/Context;)Landroid/content/Context;

    .line 26
    .line 27
    .line 28
    move-result-object v3

    .line 29
    const-string v1, "CameraX"

    .line 30
    .line 31
    invoke-virtual {p1}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 32
    .line 33
    .line 34
    move-result-object v0

    .line 35
    :goto_0
    instance-of v2, v0, Landroid/content/ContextWrapper;

    .line 36
    .line 37
    const/4 v4, 0x0

    .line 38
    if-eqz v2, :cond_1

    .line 39
    .line 40
    instance-of v2, v0, Landroid/app/Application;

    .line 41
    .line 42
    if-eqz v2, :cond_0

    .line 43
    .line 44
    check-cast v0, Landroid/app/Application;

    .line 45
    .line 46
    goto :goto_1

    .line 47
    :cond_0
    check-cast v0, Landroid/content/ContextWrapper;

    .line 48
    .line 49
    invoke-virtual {v0}, Landroid/content/ContextWrapper;->getBaseContext()Landroid/content/Context;

    .line 50
    .line 51
    .line 52
    move-result-object v0

    .line 53
    goto :goto_0

    .line 54
    :cond_1
    move-object v0, v4

    .line 55
    :goto_1
    instance-of v2, v0, Ltw;

    .line 56
    .line 57
    const/16 v5, 0x280

    .line 58
    .line 59
    if-eqz v2, :cond_2

    .line 60
    .line 61
    check-cast v0, Ltw;

    .line 62
    .line 63
    goto :goto_6

    .line 64
    :cond_2
    :try_start_0
    invoke-static {p1}, Lp60;->a(Landroid/content/Context;)Landroid/content/Context;

    .line 65
    .line 66
    .line 67
    move-result-object p1

    .line 68
    invoke-virtual {p1}, Landroid/content/Context;->getPackageManager()Landroid/content/pm/PackageManager;

    .line 69
    .line 70
    .line 71
    move-result-object v0

    .line 72
    new-instance v2, Landroid/content/ComponentName;

    .line 73
    .line 74
    const-class v6, Landroidx/camera/core/impl/MetadataHolderService;

    .line 75
    .line 76
    invoke-direct {v2, p1, v6}, Landroid/content/ComponentName;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 77
    .line 78
    .line 79
    invoke-virtual {v0, v2, v5}, Landroid/content/pm/PackageManager;->getServiceInfo(Landroid/content/ComponentName;I)Landroid/content/pm/ServiceInfo;

    .line 80
    .line 81
    .line 82
    move-result-object p1

    .line 83
    iget-object p1, p1, Landroid/content/pm/ServiceInfo;->metaData:Landroid/os/Bundle;

    .line 84
    .line 85
    if-eqz p1, :cond_3

    .line 86
    .line 87
    const-string v0, "androidx.camera.core.impl.MetadataHolderService.DEFAULT_CONFIG_PROVIDER"

    .line 88
    .line 89
    invoke-virtual {p1, v0}, Landroid/os/BaseBundle;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 90
    .line 91
    .line 92
    move-result-object p1

    .line 93
    goto :goto_2

    .line 94
    :cond_3
    move-object p1, v4

    .line 95
    :goto_2
    if-nez p1, :cond_4

    .line 96
    .line 97
    const-string p1, "No default CameraXConfig.Provider specified in meta-data. The most likely cause is you did not include a default implementation in your build such as \'camera-camera2\'."

    .line 98
    .line 99
    invoke-static {v1, p1}, Lzi3;->c(Ljava/lang/String;Ljava/lang/String;)V

    .line 100
    .line 101
    .line 102
    :goto_3
    move-object v0, v4

    .line 103
    goto :goto_6

    .line 104
    :cond_4
    invoke-static {p1}, Ljava/lang/Class;->forName(Ljava/lang/String;)Ljava/lang/Class;

    .line 105
    .line 106
    .line 107
    move-result-object p1

    .line 108
    invoke-virtual {p1, v4}, Ljava/lang/Class;->getDeclaredConstructor([Ljava/lang/Class;)Ljava/lang/reflect/Constructor;

    .line 109
    .line 110
    .line 111
    move-result-object p1

    .line 112
    invoke-virtual {p1, v4}, Ljava/lang/reflect/Constructor;->newInstance([Ljava/lang/Object;)Ljava/lang/Object;

    .line 113
    .line 114
    .line 115
    move-result-object p1

    .line 116
    move-object v0, p1

    .line 117
    check-cast v0, Ltw;
    :try_end_0
    .catch Landroid/content/pm/PackageManager$NameNotFoundException; {:try_start_0 .. :try_end_0} :catch_6
    .catch Ljava/lang/ClassNotFoundException; {:try_start_0 .. :try_end_0} :catch_5
    .catch Ljava/lang/InstantiationException; {:try_start_0 .. :try_end_0} :catch_4
    .catch Ljava/lang/reflect/InvocationTargetException; {:try_start_0 .. :try_end_0} :catch_3
    .catch Ljava/lang/NoSuchMethodException; {:try_start_0 .. :try_end_0} :catch_2
    .catch Ljava/lang/IllegalAccessException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/NullPointerException; {:try_start_0 .. :try_end_0} :catch_0

    .line 118
    .line 119
    goto :goto_6

    .line 120
    :catch_0
    move-exception v0

    .line 121
    :goto_4
    move-object p1, v0

    .line 122
    goto :goto_5

    .line 123
    :catch_1
    move-exception v0

    .line 124
    goto :goto_4

    .line 125
    :catch_2
    move-exception v0

    .line 126
    goto :goto_4

    .line 127
    :catch_3
    move-exception v0

    .line 128
    goto :goto_4

    .line 129
    :catch_4
    move-exception v0

    .line 130
    goto :goto_4

    .line 131
    :catch_5
    move-exception v0

    .line 132
    goto :goto_4

    .line 133
    :catch_6
    move-exception v0

    .line 134
    goto :goto_4

    .line 135
    :goto_5
    const-string v0, "Failed to retrieve default CameraXConfig.Provider from meta-data"

    .line 136
    .line 137
    invoke-static {v1, v0, p1}, Lzi3;->d(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 138
    .line 139
    .line 140
    goto :goto_3

    .line 141
    :goto_6
    if-eqz v0, :cond_e

    .line 142
    .line 143
    invoke-interface {v0}, Ltw;->getCameraXConfig()Luw;

    .line 144
    .line 145
    .line 146
    move-result-object p1

    .line 147
    iput-object p1, p0, Lsw;->c:Luw;

    .line 148
    .line 149
    iget-object v0, p1, Luw;->W:Li02;

    .line 150
    .line 151
    sget-object v1, Luw;->g0:Lce;

    .line 152
    .line 153
    invoke-virtual {v0, v1, v4}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 154
    .line 155
    .line 156
    move-result-object v0

    .line 157
    check-cast v0, Lc82;

    .line 158
    .line 159
    const-string v1, "CameraX"

    .line 160
    .line 161
    if-eqz v0, :cond_5

    .line 162
    .line 163
    new-instance v2, Ljava/lang/StringBuilder;

    .line 164
    .line 165
    const-string v5, "QuirkSettings from CameraXConfig: "

    .line 166
    .line 167
    invoke-direct {v2, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 168
    .line 169
    .line 170
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 171
    .line 172
    .line 173
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 174
    .line 175
    .line 176
    move-result-object v2

    .line 177
    invoke-static {v1, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 178
    .line 179
    .line 180
    goto :goto_9

    .line 181
    :cond_5
    const-string v0, "QuirkSettingsLoader"

    .line 182
    .line 183
    invoke-virtual {v3}, Landroid/content/Context;->getPackageManager()Landroid/content/pm/PackageManager;

    .line 184
    .line 185
    .line 186
    move-result-object v2

    .line 187
    :try_start_1
    new-instance v6, Landroid/content/ComponentName;

    .line 188
    .line 189
    const-class v7, Le82;

    .line 190
    .line 191
    invoke-direct {v6, v3, v7}, Landroid/content/ComponentName;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 192
    .line 193
    .line 194
    invoke-virtual {v2, v6, v5}, Landroid/content/pm/PackageManager;->getServiceInfo(Landroid/content/ComponentName;I)Landroid/content/pm/ServiceInfo;

    .line 195
    .line 196
    .line 197
    move-result-object v2

    .line 198
    iget-object v2, v2, Landroid/content/pm/ServiceInfo;->metaData:Landroid/os/Bundle;

    .line 199
    .line 200
    if-nez v2, :cond_6

    .line 201
    .line 202
    const-string v2, "No metadata in MetadataHolderService."

    .line 203
    .line 204
    invoke-static {v0, v2}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 205
    .line 206
    .line 207
    :goto_7
    move-object v0, v4

    .line 208
    goto :goto_8

    .line 209
    :cond_6
    invoke-static {v3, v2}, Lgw3;->a(Landroid/content/Context;Landroid/os/Bundle;)Lc82;

    .line 210
    .line 211
    .line 212
    move-result-object v0
    :try_end_1
    .catch Landroid/content/pm/PackageManager$NameNotFoundException; {:try_start_1 .. :try_end_1} :catch_7

    .line 213
    goto :goto_8

    .line 214
    :catch_7
    const-string v2, "QuirkSettings$MetadataHolderService is not found."

    .line 215
    .line 216
    invoke-static {v0, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 217
    .line 218
    .line 219
    goto :goto_7

    .line 220
    :goto_8
    new-instance v2, Ljava/lang/StringBuilder;

    .line 221
    .line 222
    const-string v5, "QuirkSettings from app metadata: "

    .line 223
    .line 224
    invoke-direct {v2, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 225
    .line 226
    .line 227
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 228
    .line 229
    .line 230
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 231
    .line 232
    .line 233
    move-result-object v2

    .line 234
    invoke-static {v1, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 235
    .line 236
    .line 237
    :goto_9
    if-nez v0, :cond_7

    .line 238
    .line 239
    sget-object v0, Ld82;->b:Lc82;

    .line 240
    .line 241
    new-instance v2, Ljava/lang/StringBuilder;

    .line 242
    .line 243
    const-string v5, "QuirkSettings by default: "

    .line 244
    .line 245
    invoke-direct {v2, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 246
    .line 247
    .line 248
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 249
    .line 250
    .line 251
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 252
    .line 253
    .line 254
    move-result-object v2

    .line 255
    invoke-static {v1, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 256
    .line 257
    .line 258
    :cond_7
    sget-object v1, Ld82;->c:Ld82;

    .line 259
    .line 260
    iget-object v1, v1, Ld82;->a:Lfu1;

    .line 261
    .line 262
    invoke-virtual {v1, v0}, Lfu1;->b(Ljava/lang/Object;)V

    .line 263
    .line 264
    .line 265
    iget-object v0, p1, Luw;->W:Li02;

    .line 266
    .line 267
    sget-object v1, Luw;->a0:Lce;

    .line 268
    .line 269
    invoke-virtual {v0, v1, v4}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 270
    .line 271
    .line 272
    move-result-object v0

    .line 273
    check-cast v0, Ljava/util/concurrent/Executor;

    .line 274
    .line 275
    iget-object v1, p1, Luw;->W:Li02;

    .line 276
    .line 277
    sget-object v2, Luw;->b0:Lce;

    .line 278
    .line 279
    invoke-virtual {v1, v2, v4}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 280
    .line 281
    .line 282
    move-result-object v1

    .line 283
    check-cast v1, Landroid/os/Handler;

    .line 284
    .line 285
    if-nez v0, :cond_8

    .line 286
    .line 287
    new-instance v0, Lds;

    .line 288
    .line 289
    invoke-direct {v0}, Lds;-><init>()V

    .line 290
    .line 291
    .line 292
    :cond_8
    iput-object v0, p0, Lsw;->d:Ljava/util/concurrent/Executor;

    .line 293
    .line 294
    if-nez v1, :cond_9

    .line 295
    .line 296
    new-instance v1, Landroid/os/HandlerThread;

    .line 297
    .line 298
    const-string v2, "CameraX-scheduler"

    .line 299
    .line 300
    const/16 v5, 0xa

    .line 301
    .line 302
    invoke-direct {v1, v2, v5}, Landroid/os/HandlerThread;-><init>(Ljava/lang/String;I)V

    .line 303
    .line 304
    .line 305
    iput-object v1, p0, Lsw;->f:Landroid/os/HandlerThread;

    .line 306
    .line 307
    invoke-virtual {v1}, Ljava/lang/Thread;->start()V

    .line 308
    .line 309
    .line 310
    invoke-virtual {v1}, Landroid/os/HandlerThread;->getLooper()Landroid/os/Looper;

    .line 311
    .line 312
    .line 313
    move-result-object v1

    .line 314
    invoke-static {v1}, Lx14;->a(Landroid/os/Looper;)Landroid/os/Handler;

    .line 315
    .line 316
    .line 317
    move-result-object v1

    .line 318
    iput-object v1, p0, Lsw;->e:Landroid/os/Handler;

    .line 319
    .line 320
    goto :goto_a

    .line 321
    :cond_9
    iput-object v4, p0, Lsw;->f:Landroid/os/HandlerThread;

    .line 322
    .line 323
    iput-object v1, p0, Lsw;->e:Landroid/os/Handler;

    .line 324
    .line 325
    :goto_a
    sget-object v2, Luw;->c0:Lce;

    .line 326
    .line 327
    invoke-interface {p1, v2, v4}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 328
    .line 329
    .line 330
    move-result-object v2

    .line 331
    check-cast v2, Ljava/lang/Integer;

    .line 332
    .line 333
    iput-object v2, p0, Lsw;->r:Ljava/lang/Integer;

    .line 334
    .line 335
    sget-object v5, Lsw;->s:Ljava/lang/Object;

    .line 336
    .line 337
    monitor-enter v5

    .line 338
    if-nez v2, :cond_a

    .line 339
    .line 340
    :try_start_2
    monitor-exit v5

    .line 341
    goto :goto_c

    .line 342
    :cond_a
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 343
    .line 344
    .line 345
    move-result v4

    .line 346
    const-string v6, "minLogLevel"

    .line 347
    .line 348
    const/4 v7, 0x3

    .line 349
    const/4 v8, 0x6

    .line 350
    invoke-static {v4, v7, v8, v6}, Lsv3;->c(IIILjava/lang/String;)V

    .line 351
    .line 352
    .line 353
    sget-object v4, Lsw;->t:Landroid/util/SparseArray;

    .line 354
    .line 355
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 356
    .line 357
    .line 358
    move-result v6

    .line 359
    invoke-virtual {v4, v6}, Landroid/util/SparseArray;->get(I)Ljava/lang/Object;

    .line 360
    .line 361
    .line 362
    move-result-object v6

    .line 363
    if-eqz v6, :cond_b

    .line 364
    .line 365
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 366
    .line 367
    .line 368
    move-result v6

    .line 369
    invoke-virtual {v4, v6}, Landroid/util/SparseArray;->get(I)Ljava/lang/Object;

    .line 370
    .line 371
    .line 372
    move-result-object v6

    .line 373
    check-cast v6, Ljava/lang/Integer;

    .line 374
    .line 375
    invoke-virtual {v6}, Ljava/lang/Integer;->intValue()I

    .line 376
    .line 377
    .line 378
    move-result v6

    .line 379
    add-int/2addr v6, p2

    .line 380
    goto :goto_b

    .line 381
    :cond_b
    move v6, p2

    .line 382
    :goto_b
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 383
    .line 384
    .line 385
    move-result v2

    .line 386
    invoke-static {v6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 387
    .line 388
    .line 389
    move-result-object v6

    .line 390
    invoke-virtual {v4, v2, v6}, Landroid/util/SparseArray;->put(ILjava/lang/Object;)V

    .line 391
    .line 392
    .line 393
    invoke-static {}, Lsw;->d()V

    .line 394
    .line 395
    .line 396
    monitor-exit v5
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 397
    :goto_c
    iget-object p1, p1, Luw;->W:Li02;

    .line 398
    .line 399
    sget-object v2, Luw;->f0:Lce;

    .line 400
    .line 401
    sget-object v4, Llf2;->a:Luu;

    .line 402
    .line 403
    invoke-virtual {p1, v2, v4}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 404
    .line 405
    .line 406
    move-result-object p1

    .line 407
    check-cast p1, Llf2;

    .line 408
    .line 409
    invoke-static {p1}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 410
    .line 411
    .line 412
    invoke-interface {p1}, Llf2;->a()J

    .line 413
    .line 414
    .line 415
    move-result-wide v4

    .line 416
    instance-of v2, p1, Luu;

    .line 417
    .line 418
    const/4 v6, 0x0

    .line 419
    if-eqz v2, :cond_c

    .line 420
    .line 421
    check-cast p1, Luu;

    .line 422
    .line 423
    iget-byte p1, p1, Luu;->b:B

    .line 424
    .line 425
    packed-switch p1, :pswitch_data_0

    .line 426
    .line 427
    .line 428
    new-instance p1, Luu;

    .line 429
    .line 430
    invoke-direct {p1, v4, v5, p2}, Luu;-><init>(JB)V

    .line 431
    .line 432
    .line 433
    goto :goto_d

    .line 434
    :pswitch_0
    new-instance p1, Luu;

    .line 435
    .line 436
    invoke-direct {p1, v4, v5, v6}, Luu;-><init>(JB)V

    .line 437
    .line 438
    .line 439
    goto :goto_d

    .line 440
    :cond_c
    new-instance v2, Lpx2;

    .line 441
    .line 442
    invoke-direct {v2, v4, v5, p1}, Lpx2;-><init>(JLlf2;)V

    .line 443
    .line 444
    .line 445
    move-object p1, v2

    .line 446
    :goto_d
    iput-object p1, p0, Lsw;->l:Llf2;

    .line 447
    .line 448
    new-instance p1, Lqu;

    .line 449
    .line 450
    new-instance v2, Ly21;

    .line 451
    .line 452
    invoke-direct {v2, v1}, Ly21;-><init>(Landroid/os/Handler;)V

    .line 453
    .line 454
    .line 455
    invoke-direct {p1, v0, v2}, Lqu;-><init>(Ljava/util/concurrent/Executor;Ly21;)V

    .line 456
    .line 457
    .line 458
    iput-object p1, p0, Lsw;->n:Lqu;

    .line 459
    .line 460
    new-instance p1, Lqw;

    .line 461
    .line 462
    invoke-direct {p1, v3, v6}, Lqw;-><init>(Landroid/content/Context;B)V

    .line 463
    .line 464
    .line 465
    new-instance v1, Lxt2;

    .line 466
    .line 467
    invoke-direct {v1, p1}, Lxt2;-><init>(Lsy0;)V

    .line 468
    .line 469
    .line 470
    iput-object v1, p0, Lsw;->o:Lxt2;

    .line 471
    .line 472
    iget-object p1, p0, Lsw;->b:Ljava/lang/Object;

    .line 473
    .line 474
    monitor-enter p1

    .line 475
    :try_start_3
    iget v1, p0, Lsw;->p:I

    .line 476
    .line 477
    if-eq v1, p2, :cond_d

    .line 478
    .line 479
    move p2, v6

    .line 480
    :cond_d
    const-string v1, "CameraX.initInternal() should only be called once per instance"

    .line 481
    .line 482
    invoke-static {v1, p2}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 483
    .line 484
    .line 485
    const/4 p2, 0x2

    .line 486
    iput p2, p0, Lsw;->p:I

    .line 487
    .line 488
    new-instance v6, Lcn;

    .line 489
    .line 490
    invoke-direct {v6}, Ljava/lang/Object;-><init>()V

    .line 491
    .line 492
    .line 493
    new-instance p2, Lhe2;

    .line 494
    .line 495
    invoke-direct {p2}, Ljava/lang/Object;-><init>()V

    .line 496
    .line 497
    .line 498
    iput-object p2, v6, Lcn;->c:Lhe2;

    .line 499
    .line 500
    new-instance p2, Lfn;

    .line 501
    .line 502
    invoke-direct {p2, v6}, Lfn;-><init>(Lcn;)V

    .line 503
    .line 504
    .line 505
    iput-object p2, v6, Lcn;->b:Lfn;

    .line 506
    .line 507
    const-class v1, Lc70;

    .line 508
    .line 509
    iput-object v1, v6, Lcn;->a:Ljava/lang/Object;
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 510
    .line 511
    :try_start_4
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtime()J

    .line 512
    .line 513
    .line 514
    move-result-wide v7

    .line 515
    new-instance v1, Lrw;
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_9
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 516
    .line 517
    const/4 v5, 0x1

    .line 518
    move-object v2, p0

    .line 519
    move-object v4, v0

    .line 520
    :try_start_5
    invoke-direct/range {v1 .. v8}, Lrw;-><init>(Lsw;Landroid/content/Context;Ljava/util/concurrent/Executor;ILcn;J)V

    .line 521
    .line 522
    .line 523
    invoke-interface {v4, v1}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 524
    .line 525
    .line 526
    const-string p0, "CameraX initInternal"

    .line 527
    .line 528
    iput-object p0, v6, Lcn;->a:Ljava/lang/Object;
    :try_end_5
    .catch Ljava/lang/Exception; {:try_start_5 .. :try_end_5} :catch_8
    .catchall {:try_start_5 .. :try_end_5} :catchall_0

    .line 529
    .line 530
    goto :goto_10

    .line 531
    :catch_8
    move-exception v0

    .line 532
    :goto_e
    move-object p0, v0

    .line 533
    goto :goto_f

    .line 534
    :catch_9
    move-exception v0

    .line 535
    move-object v2, p0

    .line 536
    goto :goto_e

    .line 537
    :goto_f
    :try_start_6
    invoke-virtual {p2, p0}, Lfn;->b(Ljava/lang/Throwable;)Z

    .line 538
    .line 539
    .line 540
    :goto_10
    monitor-exit p1
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_0

    .line 541
    iput-object p2, v2, Lsw;->m:Lfn;

    .line 542
    .line 543
    return-void

    .line 544
    :goto_11
    :try_start_7
    monitor-exit p1
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_0

    .line 545
    throw p0

    .line 546
    :catchall_0
    move-exception v0

    .line 547
    move-object p0, v0

    .line 548
    goto :goto_11

    .line 549
    :goto_12
    :try_start_8
    monitor-exit v5
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_1

    .line 550
    throw p0

    .line 551
    :catchall_1
    move-exception v0

    .line 552
    move-object p0, v0

    .line 553
    goto :goto_12

    .line 554
    :cond_e
    const-string p0, "CameraX is not configured properly. The most likely cause is you did not include a default implementation in your build such as \'camera-camera2\'."

    .line 555
    .line 556
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 557
    .line 558
    .line 559
    throw v4

    .line 560
    nop

    .line 561
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public static a(Ljava/lang/Integer;)V
    .locals 3

    .line 1
    sget-object v0, Lsw;->s:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    if-nez p0, :cond_0

    .line 5
    .line 6
    :try_start_0
    monitor-exit v0

    .line 7
    return-void

    .line 8
    :cond_0
    sget-object v1, Lsw;->t:Landroid/util/SparseArray;

    .line 9
    .line 10
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 11
    .line 12
    .line 13
    move-result v2

    .line 14
    invoke-virtual {v1, v2}, Landroid/util/SparseArray;->get(I)Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object v2

    .line 18
    check-cast v2, Ljava/lang/Integer;

    .line 19
    .line 20
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 21
    .line 22
    .line 23
    move-result v2

    .line 24
    add-int/lit8 v2, v2, -0x1

    .line 25
    .line 26
    if-nez v2, :cond_1

    .line 27
    .line 28
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 29
    .line 30
    .line 31
    move-result p0

    .line 32
    invoke-virtual {v1, p0}, Landroid/util/SparseArray;->remove(I)V

    .line 33
    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_1
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 37
    .line 38
    .line 39
    move-result p0

    .line 40
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 41
    .line 42
    .line 43
    move-result-object v2

    .line 44
    invoke-virtual {v1, p0, v2}, Landroid/util/SparseArray;->put(ILjava/lang/Object;)V

    .line 45
    .line 46
    .line 47
    :goto_0
    invoke-static {}, Lsw;->d()V

    .line 48
    .line 49
    .line 50
    monitor-exit v0

    .line 51
    return-void

    .line 52
    :goto_1
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 53
    throw p0

    .line 54
    :catchall_0
    move-exception p0

    .line 55
    goto :goto_1
.end method

.method public static c(Lsu;)V
    .locals 6

    .line 1
    invoke-static {}, Lyy3;->f()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_4

    .line 6
    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    iget-byte p0, p0, Lsu;->a:B

    .line 10
    .line 11
    goto :goto_0

    .line 12
    :cond_0
    const/4 p0, -0x1

    .line 13
    :goto_0
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 14
    .line 15
    const/16 v1, 0x1d

    .line 16
    .line 17
    const-string v2, "CX:CameraProvider-RetryStatus"

    .line 18
    .line 19
    if-lt v0, v1, :cond_1

    .line 20
    .line 21
    invoke-static {v2}, Lyy3;->g(Ljava/lang/String;)Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    invoke-static {p0, v0}, Ly6;->n(ILjava/lang/String;)V

    .line 26
    .line 27
    .line 28
    return-void

    .line 29
    :cond_1
    invoke-static {v2}, Lyy3;->g(Ljava/lang/String;)Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    const-string v1, "traceCounter"

    .line 34
    .line 35
    :try_start_0
    sget-object v2, Lyy3;->e:Ljava/lang/reflect/Method;

    .line 36
    .line 37
    if-nez v2, :cond_2

    .line 38
    .line 39
    const-class v2, Landroid/os/Trace;

    .line 40
    .line 41
    sget-object v3, Ljava/lang/Long;->TYPE:Ljava/lang/Class;

    .line 42
    .line 43
    const-class v4, Ljava/lang/String;

    .line 44
    .line 45
    sget-object v5, Ljava/lang/Integer;->TYPE:Ljava/lang/Class;

    .line 46
    .line 47
    filled-new-array {v3, v4, v5}, [Ljava/lang/Class;

    .line 48
    .line 49
    .line 50
    move-result-object v3

    .line 51
    invoke-virtual {v2, v1, v3}, Ljava/lang/Class;->getMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 52
    .line 53
    .line 54
    move-result-object v2

    .line 55
    sput-object v2, Lyy3;->e:Ljava/lang/reflect/Method;

    .line 56
    .line 57
    :cond_2
    if-eqz v2, :cond_3

    .line 58
    .line 59
    sget-wide v3, Lyy3;->a:J

    .line 60
    .line 61
    invoke-static {v3, v4}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 62
    .line 63
    .line 64
    move-result-object v3

    .line 65
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 66
    .line 67
    .line 68
    move-result-object p0

    .line 69
    filled-new-array {v3, v0, p0}, [Ljava/lang/Object;

    .line 70
    .line 71
    .line 72
    move-result-object p0

    .line 73
    const/4 v0, 0x0

    .line 74
    invoke-virtual {v2, v0, p0}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;

    .line 75
    .line 76
    .line 77
    goto :goto_1

    .line 78
    :cond_3
    const-string p0, "Required value was null."

    .line 79
    .line 80
    new-instance v0, Ljava/lang/IllegalArgumentException;

    .line 81
    .line 82
    invoke-direct {v0, p0}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 83
    .line 84
    .line 85
    throw v0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 86
    :catch_0
    move-exception p0

    .line 87
    invoke-static {v1, p0}, Lyy3;->d(Ljava/lang/String;Ljava/lang/Exception;)V

    .line 88
    .line 89
    .line 90
    :cond_4
    :goto_1
    return-void
.end method

.method public static d()V
    .locals 3

    .line 1
    sget-object v0, Lsw;->t:Landroid/util/SparseArray;

    .line 2
    .line 3
    invoke-virtual {v0}, Landroid/util/SparseArray;->size()I

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    const/4 v2, 0x3

    .line 8
    if-nez v1, :cond_0

    .line 9
    .line 10
    sput-byte v2, Lzi3;->b:B

    .line 11
    .line 12
    return-void

    .line 13
    :cond_0
    invoke-virtual {v0, v2}, Landroid/util/SparseArray;->get(I)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    if-eqz v1, :cond_1

    .line 18
    .line 19
    sput-byte v2, Lzi3;->b:B

    .line 20
    .line 21
    return-void

    .line 22
    :cond_1
    const/4 v1, 0x4

    .line 23
    invoke-virtual {v0, v1}, Landroid/util/SparseArray;->get(I)Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    move-result-object v2

    .line 27
    if-eqz v2, :cond_2

    .line 28
    .line 29
    sput-byte v1, Lzi3;->b:B

    .line 30
    .line 31
    return-void

    .line 32
    :cond_2
    const/4 v1, 0x5

    .line 33
    invoke-virtual {v0, v1}, Landroid/util/SparseArray;->get(I)Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object v2

    .line 37
    if-eqz v2, :cond_3

    .line 38
    .line 39
    sput-byte v1, Lzi3;->b:B

    .line 40
    .line 41
    return-void

    .line 42
    :cond_3
    const/4 v1, 0x6

    .line 43
    invoke-virtual {v0, v1}, Landroid/util/SparseArray;->get(I)Ljava/lang/Object;

    .line 44
    .line 45
    .line 46
    move-result-object v0

    .line 47
    if-eqz v0, :cond_4

    .line 48
    .line 49
    sput-byte v1, Lzi3;->b:B

    .line 50
    .line 51
    :cond_4
    return-void
.end method


# virtual methods
.method public final b()Lag;
    .locals 0

    .line 1
    iget-object p0, p0, Lsw;->g:Lag;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    return-object p0

    .line 6
    :cond_0
    const-string p0, "CameraX not initialized yet."

    .line 7
    .line 8
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 9
    .line 10
    .line 11
    const/4 p0, 0x0

    .line 12
    return-object p0
.end method
