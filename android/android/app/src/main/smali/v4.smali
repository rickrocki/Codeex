.class public final Lv4;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lzr;


# instance fields
.field public final W:Lot;

.field public final X:Landroid/hardware/camera2/CameraDevice;

.field public final Y:Ljava/lang/String;

.field public final Z:Lvp;

.field public final a0:Lmj3;

.field public final b0:Lbx2;

.field public final c0:Lvb;

.field public final d0:Lyb;


# direct methods
.method public constructor <init>(Lot;Landroid/hardware/camera2/CameraDevice;Ljava/lang/String;Lvp;Lmj3;Lbx2;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object p1, p0, Lv4;->W:Lot;

    .line 17
    .line 18
    iput-object p2, p0, Lv4;->X:Landroid/hardware/camera2/CameraDevice;

    .line 19
    .line 20
    iput-object p3, p0, Lv4;->Y:Ljava/lang/String;

    .line 21
    .line 22
    iput-object p4, p0, Lv4;->Z:Lvp;

    .line 23
    .line 24
    iput-object p5, p0, Lv4;->a0:Lmj3;

    .line 25
    .line 26
    iput-object p6, p0, Lv4;->b0:Lbx2;

    .line 27
    .line 28
    const/4 p1, 0x0

    .line 29
    invoke-static {p1}, Lfv3;->a(Z)Lvb;

    .line 30
    .line 31
    .line 32
    move-result-object p1

    .line 33
    iput-object p1, p0, Lv4;->c0:Lvb;

    .line 34
    .line 35
    const/4 p1, 0x0

    .line 36
    invoke-static {p1}, Lfv3;->d(Ljava/lang/Object;)Lyb;

    .line 37
    .line 38
    .line 39
    move-result-object p1

    .line 40
    iput-object p1, p0, Lv4;->d0:Lyb;

    .line 41
    .line 42
    return-void
.end method


# virtual methods
.method public final C0(Lop0;)Z
    .locals 25

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-object/from16 v7, p1

    .line 4
    .line 5
    sget-object v8, Lwi0;->X:Lwi0;

    .line 6
    .line 7
    iget-object v6, v7, Lop0;->b:Lwi;

    .line 8
    .line 9
    const-string v9, " - "

    .line 10
    .line 11
    const-string v10, "%.3f ms"

    .line 12
    .line 13
    iget-object v11, v1, Lv4;->X:Landroid/hardware/camera2/CameraDevice;

    .line 14
    .line 15
    const-string v12, "CXCP"

    .line 16
    .line 17
    iget-object v0, v7, Lop0;->f:Ljava/lang/Integer;

    .line 18
    .line 19
    iget-object v2, v7, Lop0;->g:Lpp0;

    .line 20
    .line 21
    invoke-virtual {v1, v2}, Lv4;->d(Luk2;)Li12;

    .line 22
    .line 23
    .line 24
    move-result-object v3

    .line 25
    iget-object v4, v3, Li12;->W:Ljava/lang/Object;

    .line 26
    .line 27
    check-cast v4, Ljava/lang/Boolean;

    .line 28
    .line 29
    invoke-virtual {v4}, Ljava/lang/Boolean;->booleanValue()Z

    .line 30
    .line 31
    .line 32
    move-result v4

    .line 33
    iget-object v3, v3, Li12;->X:Ljava/lang/Object;

    .line 34
    .line 35
    check-cast v3, Luk2;

    .line 36
    .line 37
    const/4 v13, 0x0

    .line 38
    if-nez v4, :cond_0

    .line 39
    .line 40
    return v13

    .line 41
    :cond_0
    if-eqz v3, :cond_1

    .line 42
    .line 43
    invoke-virtual {v1, v3}, Lv4;->e(Luk2;)V

    .line 44
    .line 45
    .line 46
    :cond_1
    const-string v4, "CXCP#createExtensionSession-"

    .line 47
    .line 48
    iget-object v14, v1, Lv4;->Y:Ljava/lang/String;

    .line 49
    .line 50
    invoke-static {v4, v14}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 51
    .line 52
    .line 53
    move-result-object v15

    .line 54
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 55
    .line 56
    .line 57
    move-result-wide v4

    .line 58
    :try_start_0
    invoke-static {v15}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 59
    .line 60
    .line 61
    iget-object v13, v1, Lv4;->Z:Lvp;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_6

    .line 62
    .line 63
    :try_start_1
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 64
    .line 65
    .line 66
    move-result v0

    .line 67
    move/from16 v16, v0

    .line 68
    .line 69
    iget-object v0, v7, Lop0;->a:Ljava/util/ArrayList;
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_4
    .catchall {:try_start_1 .. :try_end_1} :catchall_4

    .line 70
    .line 71
    move-object/from16 v17, v9

    .line 72
    .line 73
    :try_start_2
    new-instance v9, Ljava/util/ArrayList;

    .line 74
    .line 75
    move-object/from16 v18, v2

    .line 76
    .line 77
    const/16 v2, 0xa

    .line 78
    .line 79
    invoke-static {v0, v2}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 80
    .line 81
    .line 82
    move-result v2

    .line 83
    invoke-direct {v9, v2}, Ljava/util/ArrayList;-><init>(I)V

    .line 84
    .line 85
    .line 86
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 87
    .line 88
    .line 89
    move-result v2
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_3
    .catchall {:try_start_2 .. :try_end_2} :catchall_3

    .line 90
    move-object/from16 v19, v3

    .line 91
    .line 92
    move-object/from16 v20, v15

    .line 93
    .line 94
    const/4 v3, 0x0

    .line 95
    :goto_0
    const-class v15, Landroid/hardware/camera2/params/OutputConfiguration;

    .line 96
    .line 97
    if-ge v3, v2, :cond_2

    .line 98
    .line 99
    :try_start_3
    invoke-virtual {v0, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 100
    .line 101
    .line 102
    move-result-object v21

    .line 103
    add-int/lit8 v3, v3, 0x1

    .line 104
    .line 105
    move-object/from16 v22, v0

    .line 106
    .line 107
    move-object/from16 v0, v21

    .line 108
    .line 109
    check-cast v0, Lc6;

    .line 110
    .line 111
    invoke-virtual {v0, v15}, Lc6;->c(Ljava/lang/Class;)Ljava/lang/Object;

    .line 112
    .line 113
    .line 114
    move-result-object v0

    .line 115
    check-cast v0, Landroid/hardware/camera2/params/OutputConfiguration;

    .line 116
    .line 117
    invoke-virtual {v9, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_2
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 118
    .line 119
    .line 120
    move-object/from16 v0, v22

    .line 121
    .line 122
    goto :goto_0

    .line 123
    :catchall_0
    move-exception v0

    .line 124
    move-wide v6, v4

    .line 125
    move-object v5, v10

    .line 126
    move-object/from16 v9, v17

    .line 127
    .line 128
    move-object/from16 v10, v20

    .line 129
    .line 130
    goto/16 :goto_e

    .line 131
    .line 132
    :cond_2
    :try_start_4
    new-instance v0, Ll5;
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_2
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 133
    .line 134
    move-wide v2, v4

    .line 135
    :try_start_5
    iget-object v4, v1, Lv4;->Z:Lvp;

    .line 136
    .line 137
    iget-object v5, v1, Lv4;->a0:Lmj3;
    :try_end_5
    .catch Ljava/lang/Exception; {:try_start_5 .. :try_end_5} :catch_1
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 138
    .line 139
    move/from16 v23, v16

    .line 140
    .line 141
    move-object/from16 v16, v10

    .line 142
    .line 143
    move/from16 v10, v23

    .line 144
    .line 145
    move-wide/from16 v23, v2

    .line 146
    .line 147
    move-object/from16 v2, v18

    .line 148
    .line 149
    move-object/from16 v3, v19

    .line 150
    .line 151
    :try_start_6
    invoke-direct/range {v0 .. v6}, Ll5;-><init>(Lv4;Lpp0;Luk2;Lvp;Lmj3;Lwi;)V

    .line 152
    .line 153
    .line 154
    invoke-static {v10, v9, v6, v0}, Lw4;->g(ILjava/util/ArrayList;Lwi;Landroid/hardware/camera2/CameraExtensionSession$StateCallback;)Landroid/hardware/camera2/params/ExtensionSessionConfiguration;

    .line 155
    .line 156
    .line 157
    move-result-object v0

    .line 158
    iget-object v2, v7, Lop0;->h:Lc6;

    .line 159
    .line 160
    if-eqz v2, :cond_4

    .line 161
    .line 162
    sget v4, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 163
    .line 164
    const/16 v5, 0x22

    .line 165
    .line 166
    if-lt v4, v5, :cond_4

    .line 167
    .line 168
    invoke-virtual {v2, v15}, Lc6;->c(Ljava/lang/Class;)Ljava/lang/Object;

    .line 169
    .line 170
    .line 171
    move-result-object v2

    .line 172
    check-cast v2, Landroid/hardware/camera2/params/OutputConfiguration;

    .line 173
    .line 174
    if-eqz v2, :cond_3

    .line 175
    .line 176
    invoke-static {v0, v2}, Lg6;->h(Landroid/hardware/camera2/params/ExtensionSessionConfiguration;Landroid/hardware/camera2/params/OutputConfiguration;)V

    .line 177
    .line 178
    .line 179
    goto :goto_1

    .line 180
    :cond_3
    const-string v0, "Failed to unwrap Postview OutputConfiguration"

    .line 181
    .line 182
    new-instance v2, Ljava/lang/IllegalStateException;

    .line 183
    .line 184
    invoke-direct {v2, v0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 185
    .line 186
    .line 187
    throw v2

    .line 188
    :cond_4
    :goto_1
    invoke-static {v11, v0}, Lw4;->s(Landroid/hardware/camera2/CameraDevice;Landroid/hardware/camera2/params/ExtensionSessionConfiguration;)V

    .line 189
    .line 190
    .line 191
    sget-object v0, Ln13;->a:Ln13;
    :try_end_6
    .catch Ljava/lang/Exception; {:try_start_6 .. :try_end_6} :catch_0
    .catchall {:try_start_6 .. :try_end_6} :catchall_5

    .line 192
    .line 193
    :goto_2
    const/4 v2, 0x0

    .line 194
    goto/16 :goto_c

    .line 195
    .line 196
    :catch_0
    move-exception v0

    .line 197
    goto :goto_8

    .line 198
    :catchall_1
    move-exception v0

    .line 199
    move-wide/from16 v23, v2

    .line 200
    .line 201
    :goto_3
    move-object/from16 v16, v10

    .line 202
    .line 203
    :goto_4
    move-object/from16 v5, v16

    .line 204
    .line 205
    move-object/from16 v9, v17

    .line 206
    .line 207
    :goto_5
    move-object/from16 v10, v20

    .line 208
    .line 209
    move-wide/from16 v6, v23

    .line 210
    .line 211
    goto/16 :goto_e

    .line 212
    .line 213
    :catch_1
    move-exception v0

    .line 214
    move-wide/from16 v23, v2

    .line 215
    .line 216
    :goto_6
    move-object/from16 v16, v10

    .line 217
    .line 218
    move-object/from16 v3, v19

    .line 219
    .line 220
    goto :goto_8

    .line 221
    :catchall_2
    move-exception v0

    .line 222
    move-wide/from16 v23, v4

    .line 223
    .line 224
    goto :goto_3

    .line 225
    :catch_2
    move-exception v0

    .line 226
    move-wide/from16 v23, v4

    .line 227
    .line 228
    goto :goto_6

    .line 229
    :catchall_3
    move-exception v0

    .line 230
    move-wide/from16 v23, v4

    .line 231
    .line 232
    move-object/from16 v16, v10

    .line 233
    .line 234
    move-object/from16 v20, v15

    .line 235
    .line 236
    goto :goto_4

    .line 237
    :catch_3
    move-exception v0

    .line 238
    move-wide/from16 v23, v4

    .line 239
    .line 240
    :goto_7
    move-object/from16 v16, v10

    .line 241
    .line 242
    move-object/from16 v20, v15

    .line 243
    .line 244
    goto :goto_8

    .line 245
    :catchall_4
    move-exception v0

    .line 246
    move-wide/from16 v23, v4

    .line 247
    .line 248
    move-object/from16 v16, v10

    .line 249
    .line 250
    move-object/from16 v20, v15

    .line 251
    .line 252
    move-object/from16 v5, v16

    .line 253
    .line 254
    goto :goto_5

    .line 255
    :catch_4
    move-exception v0

    .line 256
    move-wide/from16 v23, v4

    .line 257
    .line 258
    move-object/from16 v17, v9

    .line 259
    .line 260
    goto :goto_7

    .line 261
    :goto_8
    :try_start_7
    instance-of v2, v0, Landroid/hardware/camera2/CameraAccessException;

    .line 262
    .line 263
    if-eqz v2, :cond_a

    .line 264
    .line 265
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 266
    .line 267
    .line 268
    move-result-object v2

    .line 269
    new-instance v4, Ljava/lang/StringBuilder;

    .line 270
    .line 271
    invoke-direct {v4}, Ljava/lang/StringBuilder;-><init>()V

    .line 272
    .line 273
    .line 274
    const-string v5, "Failed to execute call: Camera encountered an error: "

    .line 275
    .line 276
    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 277
    .line 278
    .line 279
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 280
    .line 281
    .line 282
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 283
    .line 284
    .line 285
    move-result-object v2

    .line 286
    invoke-static {v12, v2}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 287
    .line 288
    .line 289
    check-cast v0, Landroid/hardware/camera2/CameraAccessException;

    .line 290
    .line 291
    invoke-virtual {v0}, Landroid/hardware/camera2/CameraAccessException;->getReason()I

    .line 292
    .line 293
    .line 294
    move-result v2

    .line 295
    const/4 v4, 0x3

    .line 296
    const/4 v5, 0x1

    .line 297
    if-eq v2, v5, :cond_9

    .line 298
    .line 299
    const/4 v5, 0x2

    .line 300
    if-eq v2, v5, :cond_8

    .line 301
    .line 302
    if-eq v2, v4, :cond_7

    .line 303
    .line 304
    const/4 v4, 0x4

    .line 305
    if-eq v2, v4, :cond_6

    .line 306
    .line 307
    const/4 v4, 0x5

    .line 308
    if-eq v2, v4, :cond_5

    .line 309
    .line 310
    new-instance v2, Ljava/lang/StringBuilder;

    .line 311
    .line 312
    const-string v4, "Unexpected CameraAccessException: "

    .line 313
    .line 314
    invoke-direct {v2, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 315
    .line 316
    .line 317
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 318
    .line 319
    .line 320
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 321
    .line 322
    .line 323
    move-result-object v0

    .line 324
    invoke-static {v12, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 325
    .line 326
    .line 327
    const/16 v0, 0xb

    .line 328
    .line 329
    :goto_9
    const/4 v5, 0x1

    .line 330
    goto :goto_a

    .line 331
    :cond_5
    move v0, v5

    .line 332
    goto :goto_9

    .line 333
    :cond_6
    const/4 v0, 0x1

    .line 334
    goto :goto_9

    .line 335
    :cond_7
    const/4 v0, 0x0

    .line 336
    goto :goto_9

    .line 337
    :cond_8
    const/4 v0, 0x6

    .line 338
    goto :goto_9

    .line 339
    :cond_9
    move v0, v4

    .line 340
    :goto_a
    invoke-virtual {v13, v0, v14, v5}, Lvp;->a(ILjava/lang/String;Z)V

    .line 341
    .line 342
    .line 343
    goto :goto_b

    .line 344
    :cond_a
    instance-of v2, v0, Ljava/lang/IllegalArgumentException;

    .line 345
    .line 346
    if-nez v2, :cond_c

    .line 347
    .line 348
    instance-of v2, v0, Ljava/lang/SecurityException;

    .line 349
    .line 350
    if-nez v2, :cond_c

    .line 351
    .line 352
    instance-of v2, v0, Ljava/lang/UnsupportedOperationException;

    .line 353
    .line 354
    if-nez v2, :cond_c

    .line 355
    .line 356
    instance-of v2, v0, Ljava/lang/NullPointerException;

    .line 357
    .line 358
    if-nez v2, :cond_c

    .line 359
    .line 360
    instance-of v2, v0, Ljava/lang/IllegalStateException;

    .line 361
    .line 362
    if-eqz v2, :cond_b

    .line 363
    .line 364
    const-string v0, "Failed to execute call: Camera may be closed"

    .line 365
    .line 366
    invoke-static {v12, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 367
    .line 368
    .line 369
    :goto_b
    const/4 v0, 0x0

    .line 370
    goto/16 :goto_2

    .line 371
    .line 372
    :cond_b
    throw v0

    .line 373
    :cond_c
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 374
    .line 375
    .line 376
    move-result-object v0

    .line 377
    new-instance v2, Ljava/lang/StringBuilder;

    .line 378
    .line 379
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 380
    .line 381
    .line 382
    const-string v4, "Failed to execute call: Unexpected exception: "

    .line 383
    .line 384
    invoke-virtual {v2, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 385
    .line 386
    .line 387
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 388
    .line 389
    .line 390
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 391
    .line 392
    .line 393
    move-result-object v0

    .line 394
    invoke-static {v12, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 395
    .line 396
    .line 397
    const/16 v0, 0x9

    .line 398
    .line 399
    const/4 v2, 0x0

    .line 400
    invoke-virtual {v13, v0, v14, v2}, Lvp;->a(ILjava/lang/String;Z)V
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_5

    .line 401
    .line 402
    .line 403
    const/4 v0, 0x0

    .line 404
    :goto_c
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 405
    .line 406
    .line 407
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 408
    .line 409
    .line 410
    move-result-wide v4

    .line 411
    sget-object v6, Lti0;->X:La24;

    .line 412
    .line 413
    move-wide/from16 v6, v23

    .line 414
    .line 415
    invoke-static {v4, v5, v6, v7, v8}, Lc70;->f(JJLwi0;)Ljava/lang/Double;

    .line 416
    .line 417
    .line 418
    move-result-object v4

    .line 419
    filled-new-array {v4}, [Ljava/lang/Object;

    .line 420
    .line 421
    .line 422
    move-result-object v4

    .line 423
    const/4 v5, 0x1

    .line 424
    invoke-static {v4, v5}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 425
    .line 426
    .line 427
    move-result-object v4

    .line 428
    move-object/from16 v5, v16

    .line 429
    .line 430
    const/4 v6, 0x0

    .line 431
    invoke-static {v6, v5, v4}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 432
    .line 433
    .line 434
    move-result-object v4

    .line 435
    move-object/from16 v9, v17

    .line 436
    .line 437
    move-object/from16 v10, v20

    .line 438
    .line 439
    invoke-static {v10, v9, v4, v12}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 440
    .line 441
    .line 442
    if-nez v0, :cond_d

    .line 443
    .line 444
    new-instance v4, Ljava/lang/StringBuilder;

    .line 445
    .line 446
    const-string v5, "Failed to create extension session from "

    .line 447
    .line 448
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 449
    .line 450
    .line 451
    invoke-virtual {v4, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 452
    .line 453
    .line 454
    const-string v5, ". Finalizing previous session"

    .line 455
    .line 456
    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 457
    .line 458
    .line 459
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 460
    .line 461
    .line 462
    move-result-object v4

    .line 463
    invoke-static {v12, v4}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 464
    .line 465
    .line 466
    if-eqz v3, :cond_d

    .line 467
    .line 468
    invoke-virtual {v1, v3}, Lv4;->g(Luk2;)V

    .line 469
    .line 470
    .line 471
    :cond_d
    if-eqz v0, :cond_e

    .line 472
    .line 473
    const/4 v13, 0x1

    .line 474
    goto :goto_d

    .line 475
    :cond_e
    move v13, v2

    .line 476
    :goto_d
    return v13

    .line 477
    :catchall_5
    move-exception v0

    .line 478
    goto/16 :goto_4

    .line 479
    .line 480
    :catchall_6
    move-exception v0

    .line 481
    move-wide v6, v4

    .line 482
    move-object v5, v10

    .line 483
    move-object v10, v15

    .line 484
    :goto_e
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 485
    .line 486
    .line 487
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 488
    .line 489
    .line 490
    move-result-wide v1

    .line 491
    sget-object v3, Lti0;->X:La24;

    .line 492
    .line 493
    invoke-static {v1, v2, v6, v7, v8}, Lc70;->f(JJLwi0;)Ljava/lang/Double;

    .line 494
    .line 495
    .line 496
    move-result-object v1

    .line 497
    filled-new-array {v1}, [Ljava/lang/Object;

    .line 498
    .line 499
    .line 500
    move-result-object v1

    .line 501
    const/4 v2, 0x1

    .line 502
    invoke-static {v1, v2}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 503
    .line 504
    .line 505
    move-result-object v1

    .line 506
    const/4 v6, 0x0

    .line 507
    invoke-static {v6, v5, v1}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 508
    .line 509
    .line 510
    move-result-object v1

    .line 511
    invoke-static {v10, v9, v1, v12}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 512
    .line 513
    .line 514
    throw v0
.end method

.method public final D(Landroid/hardware/camera2/TotalCaptureResult;)Landroid/hardware/camera2/CaptureRequest$Builder;
    .locals 14

    .line 1
    sget-object v0, Lwi0;->X:Lwi0;

    .line 2
    .line 3
    const-string v1, " - "

    .line 4
    .line 5
    const-string v2, "%.3f ms"

    .line 6
    .line 7
    const-string v3, "CXCP"

    .line 8
    .line 9
    const-string v4, "Failed to execute call: Unexpected exception: "

    .line 10
    .line 11
    const-string v5, "Failed to execute call: Camera encountered an error: "

    .line 12
    .line 13
    const-string v6, "CXCP#createReprocessCaptureRequest-"

    .line 14
    .line 15
    iget-object v7, p0, Lv4;->Y:Ljava/lang/String;

    .line 16
    .line 17
    invoke-static {v6, v7}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object v6

    .line 21
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 22
    .line 23
    .line 24
    move-result-wide v8

    .line 25
    const/4 v10, 0x1

    .line 26
    const/4 v11, 0x0

    .line 27
    :try_start_0
    invoke-static {v6}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 28
    .line 29
    .line 30
    iget-object v12, p0, Lv4;->Z:Lvp;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 31
    .line 32
    :try_start_1
    iget-object p0, p0, Lv4;->X:Landroid/hardware/camera2/CameraDevice;

    .line 33
    .line 34
    invoke-virtual {p0, p1}, Landroid/hardware/camera2/CameraDevice;->createReprocessCaptureRequest(Landroid/hardware/camera2/TotalCaptureResult;)Landroid/hardware/camera2/CaptureRequest$Builder;

    .line 35
    .line 36
    .line 37
    move-result-object p0
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 38
    goto/16 :goto_2

    .line 39
    .line 40
    :catch_0
    move-exception p0

    .line 41
    :try_start_2
    instance-of p1, p0, Landroid/hardware/camera2/CameraAccessException;

    .line 42
    .line 43
    const/4 v13, 0x0

    .line 44
    if-eqz p1, :cond_5

    .line 45
    .line 46
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object p1

    .line 50
    new-instance v4, Ljava/lang/StringBuilder;

    .line 51
    .line 52
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 53
    .line 54
    .line 55
    invoke-virtual {v4, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 56
    .line 57
    .line 58
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object p1

    .line 62
    invoke-static {v3, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 63
    .line 64
    .line 65
    check-cast p0, Landroid/hardware/camera2/CameraAccessException;

    .line 66
    .line 67
    invoke-virtual {p0}, Landroid/hardware/camera2/CameraAccessException;->getReason()I

    .line 68
    .line 69
    .line 70
    move-result p1

    .line 71
    const/4 v4, 0x3

    .line 72
    if-eq p1, v10, :cond_3

    .line 73
    .line 74
    const/4 v5, 0x2

    .line 75
    if-eq p1, v5, :cond_2

    .line 76
    .line 77
    if-eq p1, v4, :cond_4

    .line 78
    .line 79
    const/4 v4, 0x4

    .line 80
    if-eq p1, v4, :cond_1

    .line 81
    .line 82
    const/4 v4, 0x5

    .line 83
    if-eq p1, v4, :cond_0

    .line 84
    .line 85
    new-instance p1, Ljava/lang/StringBuilder;

    .line 86
    .line 87
    const-string v4, "Unexpected CameraAccessException: "

    .line 88
    .line 89
    invoke-direct {p1, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 90
    .line 91
    .line 92
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 93
    .line 94
    .line 95
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 96
    .line 97
    .line 98
    move-result-object p0

    .line 99
    invoke-static {v3, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 100
    .line 101
    .line 102
    const/16 v13, 0xb

    .line 103
    .line 104
    goto :goto_0

    .line 105
    :cond_0
    move v13, v5

    .line 106
    goto :goto_0

    .line 107
    :cond_1
    move v13, v10

    .line 108
    goto :goto_0

    .line 109
    :cond_2
    const/4 v13, 0x6

    .line 110
    goto :goto_0

    .line 111
    :cond_3
    move v13, v4

    .line 112
    :cond_4
    :goto_0
    invoke-virtual {v12, v13, v7, v10}, Lvp;->a(ILjava/lang/String;Z)V

    .line 113
    .line 114
    .line 115
    goto :goto_1

    .line 116
    :cond_5
    instance-of p1, p0, Ljava/lang/IllegalArgumentException;

    .line 117
    .line 118
    if-nez p1, :cond_7

    .line 119
    .line 120
    instance-of p1, p0, Ljava/lang/SecurityException;

    .line 121
    .line 122
    if-nez p1, :cond_7

    .line 123
    .line 124
    instance-of p1, p0, Ljava/lang/UnsupportedOperationException;

    .line 125
    .line 126
    if-nez p1, :cond_7

    .line 127
    .line 128
    instance-of p1, p0, Ljava/lang/NullPointerException;

    .line 129
    .line 130
    if-nez p1, :cond_7

    .line 131
    .line 132
    instance-of p1, p0, Ljava/lang/IllegalStateException;

    .line 133
    .line 134
    if-eqz p1, :cond_6

    .line 135
    .line 136
    const-string p0, "Failed to execute call: Camera may be closed"

    .line 137
    .line 138
    invoke-static {v3, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 139
    .line 140
    .line 141
    goto :goto_1

    .line 142
    :cond_6
    throw p0

    .line 143
    :cond_7
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 144
    .line 145
    .line 146
    move-result-object p0

    .line 147
    new-instance p1, Ljava/lang/StringBuilder;

    .line 148
    .line 149
    invoke-direct {p1, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 150
    .line 151
    .line 152
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 153
    .line 154
    .line 155
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 156
    .line 157
    .line 158
    move-result-object p0

    .line 159
    invoke-static {v3, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 160
    .line 161
    .line 162
    const/16 p0, 0x9

    .line 163
    .line 164
    invoke-virtual {v12, p0, v7, v13}, Lvp;->a(ILjava/lang/String;Z)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 165
    .line 166
    .line 167
    :goto_1
    move-object p0, v11

    .line 168
    :goto_2
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 169
    .line 170
    .line 171
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 172
    .line 173
    .line 174
    move-result-wide v4

    .line 175
    sget-object p1, Lti0;->X:La24;

    .line 176
    .line 177
    invoke-static {v4, v5, v8, v9, v0}, Lc70;->f(JJLwi0;)Ljava/lang/Double;

    .line 178
    .line 179
    .line 180
    move-result-object p1

    .line 181
    filled-new-array {p1}, [Ljava/lang/Object;

    .line 182
    .line 183
    .line 184
    move-result-object p1

    .line 185
    invoke-static {p1, v10}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 186
    .line 187
    .line 188
    move-result-object p1

    .line 189
    invoke-static {v11, v2, p1}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 190
    .line 191
    .line 192
    move-result-object p1

    .line 193
    invoke-static {v6, v1, p1, v3}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 194
    .line 195
    .line 196
    return-object p0

    .line 197
    :catchall_0
    move-exception p0

    .line 198
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 199
    .line 200
    .line 201
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 202
    .line 203
    .line 204
    move-result-wide v4

    .line 205
    sget-object p1, Lti0;->X:La24;

    .line 206
    .line 207
    invoke-static {v4, v5, v8, v9, v0}, Lc70;->f(JJLwi0;)Ljava/lang/Double;

    .line 208
    .line 209
    .line 210
    move-result-object p1

    .line 211
    filled-new-array {p1}, [Ljava/lang/Object;

    .line 212
    .line 213
    .line 214
    move-result-object p1

    .line 215
    invoke-static {p1, v10}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 216
    .line 217
    .line 218
    move-result-object p1

    .line 219
    invoke-static {v11, v2, p1}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 220
    .line 221
    .line 222
    move-result-object p1

    .line 223
    invoke-static {v6, v1, p1, v3}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 224
    .line 225
    .line 226
    throw p0
.end method

.method public final F(I)V
    .locals 7

    .line 1
    const-string v0, "Failed to execute call: Unexpected exception: "

    .line 2
    .line 3
    const-string v1, "Failed to execute call: Camera encountered an error: "

    .line 4
    .line 5
    const-string v2, "setCameraAudioRestriction"

    .line 6
    .line 7
    :try_start_0
    invoke-static {v2}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    iget-object v2, p0, Lv4;->Y:Ljava/lang/String;

    .line 11
    .line 12
    iget-object v3, p0, Lv4;->Z:Lvp;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 13
    .line 14
    :try_start_1
    iget-object p0, p0, Lv4;->X:Landroid/hardware/camera2/CameraDevice;

    .line 15
    .line 16
    invoke-static {p0, p1}, Lx0;->v(Landroid/hardware/camera2/CameraDevice;I)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 17
    .line 18
    .line 19
    goto/16 :goto_1

    .line 20
    .line 21
    :catch_0
    move-exception p0

    .line 22
    :try_start_2
    instance-of p1, p0, Landroid/hardware/camera2/CameraAccessException;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 23
    .line 24
    const/4 v4, 0x0

    .line 25
    const-string v5, "CXCP"

    .line 26
    .line 27
    if-eqz p1, :cond_5

    .line 28
    .line 29
    :try_start_3
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object p1

    .line 33
    new-instance v0, Ljava/lang/StringBuilder;

    .line 34
    .line 35
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 36
    .line 37
    .line 38
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 39
    .line 40
    .line 41
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object p1

    .line 45
    invoke-static {v5, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 46
    .line 47
    .line 48
    check-cast p0, Landroid/hardware/camera2/CameraAccessException;

    .line 49
    .line 50
    invoke-virtual {p0}, Landroid/hardware/camera2/CameraAccessException;->getReason()I

    .line 51
    .line 52
    .line 53
    move-result p1

    .line 54
    const/4 v0, 0x1

    .line 55
    const/4 v1, 0x3

    .line 56
    if-eq p1, v0, :cond_3

    .line 57
    .line 58
    const/4 v6, 0x2

    .line 59
    if-eq p1, v6, :cond_2

    .line 60
    .line 61
    if-eq p1, v1, :cond_4

    .line 62
    .line 63
    const/4 v1, 0x4

    .line 64
    if-eq p1, v1, :cond_1

    .line 65
    .line 66
    const/4 v1, 0x5

    .line 67
    if-eq p1, v1, :cond_0

    .line 68
    .line 69
    new-instance p1, Ljava/lang/StringBuilder;

    .line 70
    .line 71
    const-string v1, "Unexpected CameraAccessException: "

    .line 72
    .line 73
    invoke-direct {p1, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 74
    .line 75
    .line 76
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 77
    .line 78
    .line 79
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 80
    .line 81
    .line 82
    move-result-object p0

    .line 83
    invoke-static {v5, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 84
    .line 85
    .line 86
    const/16 v4, 0xb

    .line 87
    .line 88
    goto :goto_0

    .line 89
    :cond_0
    move v4, v6

    .line 90
    goto :goto_0

    .line 91
    :cond_1
    move v4, v0

    .line 92
    goto :goto_0

    .line 93
    :cond_2
    const/4 v4, 0x6

    .line 94
    goto :goto_0

    .line 95
    :cond_3
    move v4, v1

    .line 96
    :cond_4
    :goto_0
    invoke-virtual {v3, v4, v2, v0}, Lvp;->a(ILjava/lang/String;Z)V

    .line 97
    .line 98
    .line 99
    goto :goto_1

    .line 100
    :cond_5
    instance-of p1, p0, Ljava/lang/IllegalArgumentException;

    .line 101
    .line 102
    if-nez p1, :cond_7

    .line 103
    .line 104
    instance-of p1, p0, Ljava/lang/SecurityException;

    .line 105
    .line 106
    if-nez p1, :cond_7

    .line 107
    .line 108
    instance-of p1, p0, Ljava/lang/UnsupportedOperationException;

    .line 109
    .line 110
    if-nez p1, :cond_7

    .line 111
    .line 112
    instance-of p1, p0, Ljava/lang/NullPointerException;

    .line 113
    .line 114
    if-nez p1, :cond_7

    .line 115
    .line 116
    instance-of p1, p0, Ljava/lang/IllegalStateException;

    .line 117
    .line 118
    if-eqz p1, :cond_6

    .line 119
    .line 120
    const-string p0, "Failed to execute call: Camera may be closed"

    .line 121
    .line 122
    invoke-static {v5, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 123
    .line 124
    .line 125
    goto :goto_1

    .line 126
    :cond_6
    throw p0

    .line 127
    :cond_7
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 128
    .line 129
    .line 130
    move-result-object p0

    .line 131
    new-instance p1, Ljava/lang/StringBuilder;

    .line 132
    .line 133
    invoke-direct {p1, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 134
    .line 135
    .line 136
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 137
    .line 138
    .line 139
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 140
    .line 141
    .line 142
    move-result-object p0

    .line 143
    invoke-static {v5, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 144
    .line 145
    .line 146
    const/16 p0, 0x9

    .line 147
    .line 148
    invoke-virtual {v3, p0, v2, v4}, Lvp;->a(ILjava/lang/String;Z)V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 149
    .line 150
    .line 151
    :goto_1
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 152
    .line 153
    .line 154
    return-void

    .line 155
    :catchall_0
    move-exception p0

    .line 156
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 157
    .line 158
    .line 159
    throw p0
.end method

.method public final I0(Ljava/util/ArrayList;Lhz;)Z
    .locals 23

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    sget-object v7, Lwi0;->X:Lwi0;

    .line 4
    .line 5
    const-string v8, " - "

    .line 6
    .line 7
    const-string v9, "%.3f ms"

    .line 8
    .line 9
    iget-object v10, v1, Lv4;->b0:Lbx2;

    .line 10
    .line 11
    iget-object v11, v1, Lv4;->X:Landroid/hardware/camera2/CameraDevice;

    .line 12
    .line 13
    const-string v12, "CXCP"

    .line 14
    .line 15
    const-string v13, "Failed to execute call: Unexpected exception: "

    .line 16
    .line 17
    const-string v14, "Failed to execute call: Camera encountered an error: "

    .line 18
    .line 19
    move-object/from16 v2, p2

    .line 20
    .line 21
    invoke-virtual {v1, v2}, Lv4;->d(Luk2;)Li12;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    iget-object v3, v0, Li12;->W:Ljava/lang/Object;

    .line 26
    .line 27
    check-cast v3, Ljava/lang/Boolean;

    .line 28
    .line 29
    invoke-virtual {v3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 30
    .line 31
    .line 32
    move-result v3

    .line 33
    iget-object v0, v0, Li12;->X:Ljava/lang/Object;

    .line 34
    .line 35
    move-object v4, v0

    .line 36
    check-cast v4, Luk2;

    .line 37
    .line 38
    const/4 v15, 0x0

    .line 39
    if-nez v3, :cond_0

    .line 40
    .line 41
    return v15

    .line 42
    :cond_0
    if-eqz v4, :cond_1

    .line 43
    .line 44
    invoke-virtual {v1, v4}, Lv4;->e(Luk2;)V

    .line 45
    .line 46
    .line 47
    :cond_1
    const-string v0, "CXCP#createConstrainedHighSpeedCaptureSession-"

    .line 48
    .line 49
    iget-object v3, v1, Lv4;->Y:Ljava/lang/String;

    .line 50
    .line 51
    invoke-static {v0, v3}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 52
    .line 53
    .line 54
    move-result-object v5

    .line 55
    move-object/from16 v16, v8

    .line 56
    .line 57
    move-object/from16 v17, v9

    .line 58
    .line 59
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 60
    .line 61
    .line 62
    move-result-wide v8

    .line 63
    :try_start_0
    invoke-static {v5}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 64
    .line 65
    .line 66
    iget-object v15, v1, Lv4;->Z:Lvp;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_3

    .line 67
    .line 68
    :try_start_1
    new-instance v0, Ld5;
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_3
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 69
    .line 70
    move-object/from16 v18, v3

    .line 71
    .line 72
    move-object v3, v4

    .line 73
    :try_start_2
    iget-object v4, v1, Lv4;->Z:Lvp;
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 74
    .line 75
    move-object/from16 v19, v5

    .line 76
    .line 77
    :try_start_3
    iget-object v5, v1, Lv4;->a0:Lmj3;

    .line 78
    .line 79
    invoke-virtual {v10}, Lbx2;->a()Landroid/os/Handler;

    .line 80
    .line 81
    .line 82
    move-result-object v6
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_1
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 83
    move-object/from16 v21, v10

    .line 84
    .line 85
    move-object/from16 v10, v18

    .line 86
    .line 87
    move-object/from16 v22, v19

    .line 88
    .line 89
    :try_start_4
    invoke-direct/range {v0 .. v6}, Ld5;-><init>(Lv4;Lar;Luk2;Lvp;Lmj3;Landroid/os/Handler;)V

    .line 90
    .line 91
    .line 92
    invoke-virtual/range {v21 .. v21}, Lbx2;->a()Landroid/os/Handler;

    .line 93
    .line 94
    .line 95
    move-result-object v2

    .line 96
    move-object/from16 v4, p1

    .line 97
    .line 98
    invoke-virtual {v11, v4, v0, v2}, Landroid/hardware/camera2/CameraDevice;->createConstrainedHighSpeedCaptureSession(Ljava/util/List;Landroid/hardware/camera2/CameraCaptureSession$StateCallback;Landroid/os/Handler;)V

    .line 99
    .line 100
    .line 101
    sget-object v6, Ln13;->a:Ln13;
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_0
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 102
    .line 103
    const/4 v2, 0x0

    .line 104
    goto/16 :goto_6

    .line 105
    .line 106
    :catch_0
    move-exception v0

    .line 107
    goto :goto_1

    .line 108
    :catchall_0
    move-exception v0

    .line 109
    move-object/from16 v22, v19

    .line 110
    .line 111
    :goto_0
    move-object/from16 v5, v16

    .line 112
    .line 113
    move-object/from16 v4, v17

    .line 114
    .line 115
    move-object/from16 v10, v22

    .line 116
    .line 117
    goto/16 :goto_8

    .line 118
    .line 119
    :catch_1
    move-exception v0

    .line 120
    move-object/from16 v10, v18

    .line 121
    .line 122
    move-object/from16 v22, v19

    .line 123
    .line 124
    goto :goto_1

    .line 125
    :catch_2
    move-exception v0

    .line 126
    move-object/from16 v22, v5

    .line 127
    .line 128
    move-object/from16 v10, v18

    .line 129
    .line 130
    goto :goto_1

    .line 131
    :catchall_1
    move-exception v0

    .line 132
    move-object/from16 v22, v5

    .line 133
    .line 134
    goto :goto_0

    .line 135
    :catch_3
    move-exception v0

    .line 136
    move-object v10, v3

    .line 137
    move-object v3, v4

    .line 138
    move-object/from16 v22, v5

    .line 139
    .line 140
    :goto_1
    :try_start_5
    instance-of v2, v0, Landroid/hardware/camera2/CameraAccessException;

    .line 141
    .line 142
    if-eqz v2, :cond_7

    .line 143
    .line 144
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 145
    .line 146
    .line 147
    move-result-object v2

    .line 148
    new-instance v4, Ljava/lang/StringBuilder;

    .line 149
    .line 150
    invoke-direct {v4, v14}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 151
    .line 152
    .line 153
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 154
    .line 155
    .line 156
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 157
    .line 158
    .line 159
    move-result-object v2

    .line 160
    invoke-static {v12, v2}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 161
    .line 162
    .line 163
    check-cast v0, Landroid/hardware/camera2/CameraAccessException;

    .line 164
    .line 165
    invoke-virtual {v0}, Landroid/hardware/camera2/CameraAccessException;->getReason()I

    .line 166
    .line 167
    .line 168
    move-result v2

    .line 169
    const/4 v4, 0x3

    .line 170
    const/4 v5, 0x1

    .line 171
    if-eq v2, v5, :cond_6

    .line 172
    .line 173
    const/4 v5, 0x2

    .line 174
    if-eq v2, v5, :cond_5

    .line 175
    .line 176
    if-eq v2, v4, :cond_4

    .line 177
    .line 178
    const/4 v4, 0x4

    .line 179
    if-eq v2, v4, :cond_3

    .line 180
    .line 181
    const/4 v4, 0x5

    .line 182
    if-eq v2, v4, :cond_2

    .line 183
    .line 184
    new-instance v2, Ljava/lang/StringBuilder;

    .line 185
    .line 186
    const-string v4, "Unexpected CameraAccessException: "

    .line 187
    .line 188
    invoke-direct {v2, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 189
    .line 190
    .line 191
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 192
    .line 193
    .line 194
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 195
    .line 196
    .line 197
    move-result-object v0

    .line 198
    invoke-static {v12, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 199
    .line 200
    .line 201
    const/16 v0, 0xb

    .line 202
    .line 203
    :goto_2
    const/4 v5, 0x1

    .line 204
    goto :goto_3

    .line 205
    :cond_2
    move v0, v5

    .line 206
    goto :goto_2

    .line 207
    :cond_3
    const/4 v0, 0x1

    .line 208
    goto :goto_2

    .line 209
    :cond_4
    const/4 v0, 0x0

    .line 210
    goto :goto_2

    .line 211
    :cond_5
    const/4 v0, 0x6

    .line 212
    goto :goto_2

    .line 213
    :cond_6
    move v0, v4

    .line 214
    :goto_3
    invoke-virtual {v15, v0, v10, v5}, Lvp;->a(ILjava/lang/String;Z)V

    .line 215
    .line 216
    .line 217
    goto :goto_4

    .line 218
    :cond_7
    instance-of v2, v0, Ljava/lang/IllegalArgumentException;

    .line 219
    .line 220
    if-nez v2, :cond_9

    .line 221
    .line 222
    instance-of v2, v0, Ljava/lang/SecurityException;

    .line 223
    .line 224
    if-nez v2, :cond_9

    .line 225
    .line 226
    instance-of v2, v0, Ljava/lang/UnsupportedOperationException;

    .line 227
    .line 228
    if-nez v2, :cond_9

    .line 229
    .line 230
    instance-of v2, v0, Ljava/lang/NullPointerException;

    .line 231
    .line 232
    if-nez v2, :cond_9

    .line 233
    .line 234
    instance-of v2, v0, Ljava/lang/IllegalStateException;

    .line 235
    .line 236
    if-eqz v2, :cond_8

    .line 237
    .line 238
    const-string v0, "Failed to execute call: Camera may be closed"

    .line 239
    .line 240
    invoke-static {v12, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 241
    .line 242
    .line 243
    :goto_4
    const/4 v2, 0x0

    .line 244
    :goto_5
    const/4 v6, 0x0

    .line 245
    goto :goto_6

    .line 246
    :cond_8
    throw v0

    .line 247
    :cond_9
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 248
    .line 249
    .line 250
    move-result-object v0

    .line 251
    new-instance v2, Ljava/lang/StringBuilder;

    .line 252
    .line 253
    invoke-direct {v2, v13}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 254
    .line 255
    .line 256
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 257
    .line 258
    .line 259
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 260
    .line 261
    .line 262
    move-result-object v0

    .line 263
    invoke-static {v12, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 264
    .line 265
    .line 266
    const/16 v0, 0x9

    .line 267
    .line 268
    const/4 v2, 0x0

    .line 269
    invoke-virtual {v15, v0, v10, v2}, Lvp;->a(ILjava/lang/String;Z)V
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 270
    .line 271
    .line 272
    goto :goto_5

    .line 273
    :goto_6
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 274
    .line 275
    .line 276
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 277
    .line 278
    .line 279
    move-result-wide v4

    .line 280
    sget-object v0, Lti0;->X:La24;

    .line 281
    .line 282
    invoke-static {v4, v5, v8, v9, v7}, Lc70;->f(JJLwi0;)Ljava/lang/Double;

    .line 283
    .line 284
    .line 285
    move-result-object v0

    .line 286
    filled-new-array {v0}, [Ljava/lang/Object;

    .line 287
    .line 288
    .line 289
    move-result-object v0

    .line 290
    const/4 v5, 0x1

    .line 291
    invoke-static {v0, v5}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 292
    .line 293
    .line 294
    move-result-object v0

    .line 295
    move-object/from16 v4, v17

    .line 296
    .line 297
    const/4 v5, 0x0

    .line 298
    invoke-static {v5, v4, v0}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 299
    .line 300
    .line 301
    move-result-object v0

    .line 302
    move-object/from16 v5, v16

    .line 303
    .line 304
    move-object/from16 v10, v22

    .line 305
    .line 306
    invoke-static {v10, v5, v0, v12}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 307
    .line 308
    .line 309
    if-nez v6, :cond_a

    .line 310
    .line 311
    new-instance v0, Ljava/lang/StringBuilder;

    .line 312
    .line 313
    const-string v4, "Failed to create capture session from "

    .line 314
    .line 315
    invoke-direct {v0, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 316
    .line 317
    .line 318
    invoke-virtual {v0, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 319
    .line 320
    .line 321
    const-string v4, ". Finalizing previous session"

    .line 322
    .line 323
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 324
    .line 325
    .line 326
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 327
    .line 328
    .line 329
    move-result-object v0

    .line 330
    invoke-static {v12, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 331
    .line 332
    .line 333
    if-eqz v3, :cond_a

    .line 334
    .line 335
    invoke-virtual {v1, v3}, Lv4;->g(Luk2;)V

    .line 336
    .line 337
    .line 338
    :cond_a
    if-eqz v6, :cond_b

    .line 339
    .line 340
    const/4 v15, 0x1

    .line 341
    goto :goto_7

    .line 342
    :cond_b
    move v15, v2

    .line 343
    :goto_7
    return v15

    .line 344
    :catchall_2
    move-exception v0

    .line 345
    goto/16 :goto_0

    .line 346
    .line 347
    :catchall_3
    move-exception v0

    .line 348
    move-object v10, v5

    .line 349
    move-object/from16 v5, v16

    .line 350
    .line 351
    move-object/from16 v4, v17

    .line 352
    .line 353
    :goto_8
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 354
    .line 355
    .line 356
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 357
    .line 358
    .line 359
    move-result-wide v1

    .line 360
    sget-object v3, Lti0;->X:La24;

    .line 361
    .line 362
    invoke-static {v1, v2, v8, v9, v7}, Lc70;->f(JJLwi0;)Ljava/lang/Double;

    .line 363
    .line 364
    .line 365
    move-result-object v1

    .line 366
    filled-new-array {v1}, [Ljava/lang/Object;

    .line 367
    .line 368
    .line 369
    move-result-object v1

    .line 370
    const/4 v2, 0x1

    .line 371
    invoke-static {v1, v2}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 372
    .line 373
    .line 374
    move-result-object v1

    .line 375
    const/4 v2, 0x0

    .line 376
    invoke-static {v2, v4, v1}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 377
    .line 378
    .line 379
    move-result-object v1

    .line 380
    invoke-static {v10, v5, v1, v12}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 381
    .line 382
    .line 383
    throw v0
.end method

.method public final K()V
    .locals 1

    .line 1
    iget-object v0, p0, Lv4;->c0:Lvb;

    .line 2
    .line 3
    invoke-virtual {v0}, Lvb;->a()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    iget-object v0, p0, Lv4;->d0:Lyb;

    .line 10
    .line 11
    iget-object v0, v0, Lyb;->a:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast v0, Luk2;

    .line 14
    .line 15
    if-eqz v0, :cond_0

    .line 16
    .line 17
    invoke-virtual {p0, v0}, Lv4;->e(Luk2;)V

    .line 18
    .line 19
    .line 20
    :cond_0
    return-void
.end method

.method public final R(Lpk2;)Z
    .locals 27

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-object/from16 v7, p1

    .line 4
    .line 5
    sget-object v8, Lwi0;->X:Lwi0;

    .line 6
    .line 7
    const-string v9, " - "

    .line 8
    .line 9
    const-string v10, "%.3f ms"

    .line 10
    .line 11
    iget-object v11, v1, Lv4;->X:Landroid/hardware/camera2/CameraDevice;

    .line 12
    .line 13
    const-string v12, "CXCP"

    .line 14
    .line 15
    iget-object v13, v7, Lpk2;->b:Ljava/util/ArrayList;

    .line 16
    .line 17
    iget-object v2, v7, Lpk2;->e:Lhz;

    .line 18
    .line 19
    invoke-virtual {v1, v2}, Lv4;->d(Luk2;)Li12;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    iget-object v3, v0, Li12;->W:Ljava/lang/Object;

    .line 24
    .line 25
    check-cast v3, Ljava/lang/Boolean;

    .line 26
    .line 27
    invoke-virtual {v3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 28
    .line 29
    .line 30
    move-result v3

    .line 31
    iget-object v0, v0, Li12;->X:Ljava/lang/Object;

    .line 32
    .line 33
    move-object v4, v0

    .line 34
    check-cast v4, Luk2;

    .line 35
    .line 36
    const/4 v14, 0x0

    .line 37
    if-nez v3, :cond_0

    .line 38
    .line 39
    return v14

    .line 40
    :cond_0
    if-eqz v4, :cond_1

    .line 41
    .line 42
    invoke-virtual {v1, v4}, Lv4;->e(Luk2;)V

    .line 43
    .line 44
    .line 45
    :cond_1
    const-string v0, "CXCP#createCaptureSession-"

    .line 46
    .line 47
    iget-object v15, v1, Lv4;->Y:Ljava/lang/String;

    .line 48
    .line 49
    invoke-static {v0, v15}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 50
    .line 51
    .line 52
    move-result-object v3

    .line 53
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 54
    .line 55
    .line 56
    move-result-wide v5

    .line 57
    :try_start_0
    invoke-static {v3}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 58
    .line 59
    .line 60
    iget-object v14, v1, Lv4;->Z:Lvp;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_9

    .line 61
    .line 62
    :try_start_1
    iget v0, v7, Lpk2;->a:I

    .line 63
    .line 64
    move/from16 v16, v0

    .line 65
    .line 66
    iget-object v0, v7, Lpk2;->c:Ljava/util/ArrayList;
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_5
    .catchall {:try_start_1 .. :try_end_1} :catchall_7

    .line 67
    .line 68
    move-object/from16 v17, v9

    .line 69
    .line 70
    :try_start_2
    new-instance v9, Ljava/util/ArrayList;
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_4
    .catchall {:try_start_2 .. :try_end_2} :catchall_6

    .line 71
    .line 72
    move-object/from16 v18, v10

    .line 73
    .line 74
    const/16 v10, 0xa

    .line 75
    .line 76
    move-object/from16 v19, v2

    .line 77
    .line 78
    :try_start_3
    invoke-static {v0, v10}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 79
    .line 80
    .line 81
    move-result v2

    .line 82
    invoke-direct {v9, v2}, Ljava/util/ArrayList;-><init>(I)V

    .line 83
    .line 84
    .line 85
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 86
    .line 87
    .line 88
    move-result v2
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_5

    .line 89
    const/4 v10, 0x0

    .line 90
    :goto_0
    if-ge v10, v2, :cond_2

    .line 91
    .line 92
    :try_start_4
    invoke-virtual {v0, v10}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 93
    .line 94
    .line 95
    move-result-object v20

    .line 96
    add-int/lit8 v10, v10, 0x1

    .line 97
    .line 98
    move-object/from16 v21, v0

    .line 99
    .line 100
    move-object/from16 v0, v20

    .line 101
    .line 102
    check-cast v0, Lc6;

    .line 103
    .line 104
    move/from16 v20, v2

    .line 105
    .line 106
    const-class v2, Landroid/hardware/camera2/params/OutputConfiguration;

    .line 107
    .line 108
    invoke-virtual {v0, v2}, Lc6;->c(Ljava/lang/Class;)Ljava/lang/Object;

    .line 109
    .line 110
    .line 111
    move-result-object v0

    .line 112
    check-cast v0, Landroid/hardware/camera2/params/OutputConfiguration;

    .line 113
    .line 114
    invoke-virtual {v9, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_3
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 115
    .line 116
    .line 117
    move/from16 v2, v20

    .line 118
    .line 119
    move-object/from16 v0, v21

    .line 120
    .line 121
    goto :goto_0

    .line 122
    :catchall_0
    move-exception v0

    .line 123
    move-wide v9, v5

    .line 124
    move-object v6, v8

    .line 125
    move-wide v7, v9

    .line 126
    move-object v10, v3

    .line 127
    move-object/from16 v9, v17

    .line 128
    .line 129
    move-object/from16 v5, v18

    .line 130
    .line 131
    goto/16 :goto_11

    .line 132
    .line 133
    :cond_2
    :try_start_5
    iget-object v10, v7, Lpk2;->d:Ljava/util/concurrent/Executor;

    .line 134
    .line 135
    new-instance v0, Ld5;
    :try_end_5
    .catch Ljava/lang/Exception; {:try_start_5 .. :try_end_5} :catch_3
    .catchall {:try_start_5 .. :try_end_5} :catchall_5

    .line 136
    .line 137
    move-object v2, v3

    .line 138
    move-object v3, v4

    .line 139
    :try_start_6
    iget-object v4, v1, Lv4;->Z:Lvp;
    :try_end_6
    .catch Ljava/lang/Exception; {:try_start_6 .. :try_end_6} :catch_2
    .catchall {:try_start_6 .. :try_end_6} :catchall_4

    .line 140
    .line 141
    move-wide/from16 v20, v5

    .line 142
    .line 143
    :try_start_7
    iget-object v5, v1, Lv4;->a0:Lmj3;

    .line 144
    .line 145
    iget-object v6, v1, Lv4;->b0:Lbx2;

    .line 146
    .line 147
    invoke-virtual {v6}, Lbx2;->a()Landroid/os/Handler;

    .line 148
    .line 149
    .line 150
    move-result-object v6
    :try_end_7
    .catch Ljava/lang/Exception; {:try_start_7 .. :try_end_7} :catch_1
    .catchall {:try_start_7 .. :try_end_7} :catchall_3

    .line 151
    move/from16 v22, v16

    .line 152
    .line 153
    move-object/from16 v16, v8

    .line 154
    .line 155
    move/from16 v8, v22

    .line 156
    .line 157
    move-object/from16 v22, v2

    .line 158
    .line 159
    move-object/from16 v2, v19

    .line 160
    .line 161
    move-wide/from16 v23, v20

    .line 162
    .line 163
    :try_start_8
    invoke-direct/range {v0 .. v6}, Ld5;-><init>(Lv4;Lar;Luk2;Lvp;Lmj3;Landroid/os/Handler;)V

    .line 164
    .line 165
    .line 166
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 167
    .line 168
    .line 169
    invoke-static {v8, v9, v10, v0}, Lv0;->c(ILjava/util/ArrayList;Ljava/util/concurrent/Executor;Ld5;)Landroid/hardware/camera2/params/SessionConfiguration;

    .line 170
    .line 171
    .line 172
    move-result-object v0

    .line 173
    if-eqz v13, :cond_4

    .line 174
    .line 175
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 176
    .line 177
    const/16 v4, 0x1f

    .line 178
    .line 179
    if-lt v2, v4, :cond_3

    .line 180
    .line 181
    invoke-static {v15, v13}, Luu3;->b(Ljava/lang/String;Ljava/util/ArrayList;)Landroid/hardware/camera2/params/InputConfiguration;

    .line 182
    .line 183
    .line 184
    move-result-object v2

    .line 185
    invoke-static {v0, v2}, Lv0;->o(Landroid/hardware/camera2/params/SessionConfiguration;Landroid/hardware/camera2/params/InputConfiguration;)V

    .line 186
    .line 187
    .line 188
    goto :goto_1

    .line 189
    :cond_3
    new-instance v2, Landroid/hardware/camera2/params/InputConfiguration;

    .line 190
    .line 191
    invoke-static {v13}, Lp20;->O(Ljava/util/List;)Ljava/lang/Object;

    .line 192
    .line 193
    .line 194
    move-result-object v4

    .line 195
    check-cast v4, Lwe1;

    .line 196
    .line 197
    iget v4, v4, Lwe1;->a:I

    .line 198
    .line 199
    invoke-static {v13}, Lp20;->O(Ljava/util/List;)Ljava/lang/Object;

    .line 200
    .line 201
    .line 202
    move-result-object v5

    .line 203
    check-cast v5, Lwe1;

    .line 204
    .line 205
    iget v5, v5, Lwe1;->b:I

    .line 206
    .line 207
    invoke-static {v13}, Lp20;->O(Ljava/util/List;)Ljava/lang/Object;

    .line 208
    .line 209
    .line 210
    move-result-object v6

    .line 211
    check-cast v6, Lwe1;

    .line 212
    .line 213
    iget v6, v6, Lwe1;->c:I

    .line 214
    .line 215
    invoke-direct {v2, v4, v5, v6}, Landroid/hardware/camera2/params/InputConfiguration;-><init>(III)V

    .line 216
    .line 217
    .line 218
    invoke-static {v0, v2}, Lv0;->o(Landroid/hardware/camera2/params/SessionConfiguration;Landroid/hardware/camera2/params/InputConfiguration;)V

    .line 219
    .line 220
    .line 221
    :cond_4
    :goto_1
    iget-object v2, v7, Lpk2;->h:Ljava/lang/String;

    .line 222
    .line 223
    sget v4, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 224
    .line 225
    const/16 v5, 0x22

    .line 226
    .line 227
    if-lt v4, v5, :cond_6

    .line 228
    .line 229
    if-eqz v2, :cond_6

    .line 230
    .line 231
    invoke-static {v2}, Lrw3;->b(Ljava/lang/String;)Landroid/graphics/ColorSpace$Named;

    .line 232
    .line 233
    .line 234
    move-result-object v4

    .line 235
    if-eqz v4, :cond_5

    .line 236
    .line 237
    invoke-static {v0, v4}, Lg6;->i(Landroid/hardware/camera2/params/SessionConfiguration;Landroid/graphics/ColorSpace$Named;)V

    .line 238
    .line 239
    .line 240
    goto :goto_2

    .line 241
    :cond_5
    new-instance v4, Ljava/lang/StringBuilder;

    .line 242
    .line 243
    invoke-direct {v4}, Ljava/lang/StringBuilder;-><init>()V

    .line 244
    .line 245
    .line 246
    const-string v5, "Provided session color space "

    .line 247
    .line 248
    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 249
    .line 250
    .line 251
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 252
    .line 253
    .line 254
    const-string v2, " is not supported"

    .line 255
    .line 256
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 257
    .line 258
    .line 259
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 260
    .line 261
    .line 262
    move-result-object v2

    .line 263
    invoke-static {v12, v2}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 264
    .line 265
    .line 266
    goto :goto_2

    .line 267
    :cond_6
    if-eqz v2, :cond_7

    .line 268
    .line 269
    new-instance v4, Ljava/lang/StringBuilder;

    .line 270
    .line 271
    invoke-direct {v4}, Ljava/lang/StringBuilder;-><init>()V

    .line 272
    .line 273
    .line 274
    const-string v5, "Failed to set session color space to "

    .line 275
    .line 276
    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 277
    .line 278
    .line 279
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 280
    .line 281
    .line 282
    const-string v2, ", at least API level 34 is required"

    .line 283
    .line 284
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 285
    .line 286
    .line 287
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 288
    .line 289
    .line 290
    move-result-object v2

    .line 291
    invoke-static {v12, v2}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 292
    .line 293
    .line 294
    :cond_7
    :goto_2
    const-string v2, "createCaptureRequest"
    :try_end_8
    .catch Ljava/lang/Exception; {:try_start_8 .. :try_end_8} :catch_0
    .catchall {:try_start_8 .. :try_end_8} :catchall_8

    .line 295
    .line 296
    :try_start_9
    invoke-static {v2}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 297
    .line 298
    .line 299
    iget v2, v7, Lpk2;->f:I

    .line 300
    .line 301
    invoke-virtual {v11, v2}, Landroid/hardware/camera2/CameraDevice;->createCaptureRequest(I)Landroid/hardware/camera2/CaptureRequest$Builder;

    .line 302
    .line 303
    .line 304
    move-result-object v2
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_2

    .line 305
    :try_start_a
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 306
    .line 307
    .line 308
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 309
    .line 310
    .line 311
    iget-object v4, v1, Lv4;->W:Lot;

    .line 312
    .line 313
    check-cast v4, Lio;

    .line 314
    .line 315
    iget-object v4, v4, Lio;->j0:Lkotlin/Lazy;

    .line 316
    .line 317
    invoke-interface {v4}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 318
    .line 319
    .line 320
    move-result-object v4

    .line 321
    check-cast v4, Ljava/util/Set;

    .line 322
    .line 323
    new-instance v5, Ljava/util/ArrayList;

    .line 324
    .line 325
    const/16 v6, 0xa

    .line 326
    .line 327
    invoke-static {v4, v6}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 328
    .line 329
    .line 330
    move-result v6

    .line 331
    invoke-direct {v5, v6}, Ljava/util/ArrayList;-><init>(I)V

    .line 332
    .line 333
    .line 334
    invoke-interface {v4}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 335
    .line 336
    .line 337
    move-result-object v4

    .line 338
    :goto_3
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 339
    .line 340
    .line 341
    move-result v6

    .line 342
    if-eqz v6, :cond_8

    .line 343
    .line 344
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 345
    .line 346
    .line 347
    move-result-object v6

    .line 348
    check-cast v6, Landroid/hardware/camera2/CaptureRequest$Key;

    .line 349
    .line 350
    invoke-virtual {v6}, Landroid/hardware/camera2/CaptureRequest$Key;->getName()Ljava/lang/String;

    .line 351
    .line 352
    .line 353
    move-result-object v6

    .line 354
    invoke-virtual {v5, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 355
    .line 356
    .line 357
    goto :goto_3

    .line 358
    :cond_8
    iget-object v4, v7, Lpk2;->g:Ljava/util/Map;

    .line 359
    .line 360
    invoke-interface {v4}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 361
    .line 362
    .line 363
    move-result-object v4

    .line 364
    invoke-interface {v4}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 365
    .line 366
    .line 367
    move-result-object v4

    .line 368
    :cond_9
    :goto_4
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 369
    .line 370
    .line 371
    move-result v6

    .line 372
    if-eqz v6, :cond_a

    .line 373
    .line 374
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 375
    .line 376
    .line 377
    move-result-object v6

    .line 378
    check-cast v6, Ljava/util/Map$Entry;

    .line 379
    .line 380
    invoke-interface {v6}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 381
    .line 382
    .line 383
    move-result-object v7

    .line 384
    invoke-interface {v6}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 385
    .line 386
    .line 387
    move-result-object v6

    .line 388
    instance-of v8, v7, Landroid/hardware/camera2/CaptureRequest$Key;

    .line 389
    .line 390
    if-eqz v8, :cond_9

    .line 391
    .line 392
    move-object v8, v7

    .line 393
    check-cast v8, Landroid/hardware/camera2/CaptureRequest$Key;

    .line 394
    .line 395
    invoke-virtual {v8}, Landroid/hardware/camera2/CaptureRequest$Key;->getName()Ljava/lang/String;

    .line 396
    .line 397
    .line 398
    move-result-object v8

    .line 399
    invoke-virtual {v5, v8}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 400
    .line 401
    .line 402
    move-result v8

    .line 403
    if-eqz v8, :cond_9

    .line 404
    .line 405
    invoke-static {v2, v7, v6}, Llw3;->c(Landroid/hardware/camera2/CaptureRequest$Builder;Ljava/lang/Object;Ljava/lang/Object;)V

    .line 406
    .line 407
    .line 408
    goto :goto_4

    .line 409
    :cond_a
    invoke-virtual {v2}, Landroid/hardware/camera2/CaptureRequest$Builder;->build()Landroid/hardware/camera2/CaptureRequest;

    .line 410
    .line 411
    .line 412
    move-result-object v2

    .line 413
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 414
    .line 415
    .line 416
    invoke-static {v0, v2}, Lv0;->n(Landroid/hardware/camera2/params/SessionConfiguration;Landroid/hardware/camera2/CaptureRequest;)V

    .line 417
    .line 418
    .line 419
    const-string v2, "Api28Compat.createCaptureSession"
    :try_end_a
    .catch Ljava/lang/Exception; {:try_start_a .. :try_end_a} :catch_0
    .catchall {:try_start_a .. :try_end_a} :catchall_8

    .line 420
    .line 421
    :try_start_b
    invoke-static {v2}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 422
    .line 423
    .line 424
    invoke-static {v11, v0}, Lv0;->j(Landroid/hardware/camera2/CameraDevice;Landroid/hardware/camera2/params/SessionConfiguration;)V
    :try_end_b
    .catchall {:try_start_b .. :try_end_b} :catchall_1

    .line 425
    .line 426
    .line 427
    :try_start_c
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 428
    .line 429
    .line 430
    sget-object v0, Ln13;->a:Ln13;

    .line 431
    .line 432
    :goto_5
    const/4 v2, 0x0

    .line 433
    goto/16 :goto_f

    .line 434
    .line 435
    :catchall_1
    move-exception v0

    .line 436
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 437
    .line 438
    .line 439
    throw v0

    .line 440
    :catchall_2
    move-exception v0

    .line 441
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 442
    .line 443
    .line 444
    throw v0
    :try_end_c
    .catch Ljava/lang/Exception; {:try_start_c .. :try_end_c} :catch_0
    .catchall {:try_start_c .. :try_end_c} :catchall_8

    .line 445
    :catch_0
    move-exception v0

    .line 446
    goto/16 :goto_b

    .line 447
    .line 448
    :catchall_3
    move-exception v0

    .line 449
    move-object/from16 v22, v2

    .line 450
    .line 451
    move-object/from16 v16, v8

    .line 452
    .line 453
    move-wide/from16 v23, v20

    .line 454
    .line 455
    :goto_6
    move-object/from16 v6, v16

    .line 456
    .line 457
    move-object/from16 v9, v17

    .line 458
    .line 459
    :goto_7
    move-object/from16 v5, v18

    .line 460
    .line 461
    move-object/from16 v10, v22

    .line 462
    .line 463
    move-wide/from16 v7, v23

    .line 464
    .line 465
    goto/16 :goto_11

    .line 466
    .line 467
    :catch_1
    move-exception v0

    .line 468
    move-object/from16 v22, v2

    .line 469
    .line 470
    move-object/from16 v16, v8

    .line 471
    .line 472
    move-wide/from16 v23, v20

    .line 473
    .line 474
    goto :goto_b

    .line 475
    :catchall_4
    move-exception v0

    .line 476
    move-object/from16 v22, v2

    .line 477
    .line 478
    :goto_8
    move-wide/from16 v23, v5

    .line 479
    .line 480
    move-object/from16 v16, v8

    .line 481
    .line 482
    goto :goto_6

    .line 483
    :catch_2
    move-exception v0

    .line 484
    move-object/from16 v22, v2

    .line 485
    .line 486
    :goto_9
    move-wide/from16 v23, v5

    .line 487
    .line 488
    move-object/from16 v16, v8

    .line 489
    .line 490
    goto :goto_b

    .line 491
    :catchall_5
    move-exception v0

    .line 492
    move-object/from16 v22, v3

    .line 493
    .line 494
    goto :goto_8

    .line 495
    :catch_3
    move-exception v0

    .line 496
    move-object/from16 v22, v3

    .line 497
    .line 498
    move-object v3, v4

    .line 499
    goto :goto_9

    .line 500
    :catchall_6
    move-exception v0

    .line 501
    move-object/from16 v22, v3

    .line 502
    .line 503
    move-wide/from16 v23, v5

    .line 504
    .line 505
    move-object/from16 v16, v8

    .line 506
    .line 507
    move-object/from16 v18, v10

    .line 508
    .line 509
    goto :goto_6

    .line 510
    :catch_4
    move-exception v0

    .line 511
    move-object/from16 v22, v3

    .line 512
    .line 513
    move-object v3, v4

    .line 514
    move-wide/from16 v23, v5

    .line 515
    .line 516
    move-object/from16 v16, v8

    .line 517
    .line 518
    :goto_a
    move-object/from16 v18, v10

    .line 519
    .line 520
    goto :goto_b

    .line 521
    :catchall_7
    move-exception v0

    .line 522
    move-object/from16 v22, v3

    .line 523
    .line 524
    move-wide/from16 v23, v5

    .line 525
    .line 526
    move-object/from16 v16, v8

    .line 527
    .line 528
    move-object/from16 v18, v10

    .line 529
    .line 530
    move-object/from16 v6, v16

    .line 531
    .line 532
    goto :goto_7

    .line 533
    :catch_5
    move-exception v0

    .line 534
    move-object/from16 v22, v3

    .line 535
    .line 536
    move-object v3, v4

    .line 537
    move-wide/from16 v23, v5

    .line 538
    .line 539
    move-object/from16 v16, v8

    .line 540
    .line 541
    move-object/from16 v17, v9

    .line 542
    .line 543
    goto :goto_a

    .line 544
    :goto_b
    :try_start_d
    instance-of v2, v0, Landroid/hardware/camera2/CameraAccessException;

    .line 545
    .line 546
    if-eqz v2, :cond_10

    .line 547
    .line 548
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 549
    .line 550
    .line 551
    move-result-object v2

    .line 552
    new-instance v4, Ljava/lang/StringBuilder;

    .line 553
    .line 554
    invoke-direct {v4}, Ljava/lang/StringBuilder;-><init>()V

    .line 555
    .line 556
    .line 557
    const-string v5, "Failed to execute call: Camera encountered an error: "

    .line 558
    .line 559
    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 560
    .line 561
    .line 562
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 563
    .line 564
    .line 565
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 566
    .line 567
    .line 568
    move-result-object v2

    .line 569
    invoke-static {v12, v2}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 570
    .line 571
    .line 572
    check-cast v0, Landroid/hardware/camera2/CameraAccessException;

    .line 573
    .line 574
    invoke-virtual {v0}, Landroid/hardware/camera2/CameraAccessException;->getReason()I

    .line 575
    .line 576
    .line 577
    move-result v2

    .line 578
    const/4 v4, 0x3

    .line 579
    const/4 v5, 0x1

    .line 580
    if-eq v2, v5, :cond_f

    .line 581
    .line 582
    const/4 v5, 0x2

    .line 583
    if-eq v2, v5, :cond_e

    .line 584
    .line 585
    if-eq v2, v4, :cond_d

    .line 586
    .line 587
    const/4 v4, 0x4

    .line 588
    if-eq v2, v4, :cond_c

    .line 589
    .line 590
    const/4 v4, 0x5

    .line 591
    if-eq v2, v4, :cond_b

    .line 592
    .line 593
    new-instance v2, Ljava/lang/StringBuilder;

    .line 594
    .line 595
    const-string v4, "Unexpected CameraAccessException: "

    .line 596
    .line 597
    invoke-direct {v2, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 598
    .line 599
    .line 600
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 601
    .line 602
    .line 603
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 604
    .line 605
    .line 606
    move-result-object v0

    .line 607
    invoke-static {v12, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 608
    .line 609
    .line 610
    const/16 v0, 0xb

    .line 611
    .line 612
    :goto_c
    const/4 v5, 0x1

    .line 613
    goto :goto_d

    .line 614
    :cond_b
    move v0, v5

    .line 615
    goto :goto_c

    .line 616
    :cond_c
    const/4 v0, 0x1

    .line 617
    goto :goto_c

    .line 618
    :cond_d
    const/4 v0, 0x0

    .line 619
    goto :goto_c

    .line 620
    :cond_e
    const/4 v0, 0x6

    .line 621
    goto :goto_c

    .line 622
    :cond_f
    move v0, v4

    .line 623
    :goto_d
    invoke-virtual {v14, v0, v15, v5}, Lvp;->a(ILjava/lang/String;Z)V

    .line 624
    .line 625
    .line 626
    goto :goto_e

    .line 627
    :cond_10
    instance-of v2, v0, Ljava/lang/IllegalArgumentException;

    .line 628
    .line 629
    if-nez v2, :cond_12

    .line 630
    .line 631
    instance-of v2, v0, Ljava/lang/SecurityException;

    .line 632
    .line 633
    if-nez v2, :cond_12

    .line 634
    .line 635
    instance-of v2, v0, Ljava/lang/UnsupportedOperationException;

    .line 636
    .line 637
    if-nez v2, :cond_12

    .line 638
    .line 639
    instance-of v2, v0, Ljava/lang/NullPointerException;

    .line 640
    .line 641
    if-nez v2, :cond_12

    .line 642
    .line 643
    instance-of v2, v0, Ljava/lang/IllegalStateException;

    .line 644
    .line 645
    if-eqz v2, :cond_11

    .line 646
    .line 647
    const-string v0, "Failed to execute call: Camera may be closed"

    .line 648
    .line 649
    invoke-static {v12, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 650
    .line 651
    .line 652
    :goto_e
    const/4 v0, 0x0

    .line 653
    goto/16 :goto_5

    .line 654
    .line 655
    :cond_11
    throw v0

    .line 656
    :cond_12
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 657
    .line 658
    .line 659
    move-result-object v0

    .line 660
    new-instance v2, Ljava/lang/StringBuilder;

    .line 661
    .line 662
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 663
    .line 664
    .line 665
    const-string v4, "Failed to execute call: Unexpected exception: "

    .line 666
    .line 667
    invoke-virtual {v2, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 668
    .line 669
    .line 670
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 671
    .line 672
    .line 673
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 674
    .line 675
    .line 676
    move-result-object v0

    .line 677
    invoke-static {v12, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 678
    .line 679
    .line 680
    const/16 v0, 0x9

    .line 681
    .line 682
    const/4 v2, 0x0

    .line 683
    invoke-virtual {v14, v0, v15, v2}, Lvp;->a(ILjava/lang/String;Z)V
    :try_end_d
    .catchall {:try_start_d .. :try_end_d} :catchall_8

    .line 684
    .line 685
    .line 686
    const/4 v0, 0x0

    .line 687
    :goto_f
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 688
    .line 689
    .line 690
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 691
    .line 692
    .line 693
    move-result-wide v4

    .line 694
    sget-object v6, Lti0;->X:La24;

    .line 695
    .line 696
    move-object/from16 v6, v16

    .line 697
    .line 698
    move-wide/from16 v7, v23

    .line 699
    .line 700
    invoke-static {v4, v5, v7, v8, v6}, Lc70;->f(JJLwi0;)Ljava/lang/Double;

    .line 701
    .line 702
    .line 703
    move-result-object v4

    .line 704
    filled-new-array {v4}, [Ljava/lang/Object;

    .line 705
    .line 706
    .line 707
    move-result-object v4

    .line 708
    const/4 v5, 0x1

    .line 709
    invoke-static {v4, v5}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 710
    .line 711
    .line 712
    move-result-object v4

    .line 713
    move-object/from16 v5, v18

    .line 714
    .line 715
    const/4 v6, 0x0

    .line 716
    invoke-static {v6, v5, v4}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 717
    .line 718
    .line 719
    move-result-object v4

    .line 720
    move-object/from16 v9, v17

    .line 721
    .line 722
    move-object/from16 v10, v22

    .line 723
    .line 724
    invoke-static {v10, v9, v4, v12}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 725
    .line 726
    .line 727
    if-nez v0, :cond_13

    .line 728
    .line 729
    new-instance v4, Ljava/lang/StringBuilder;

    .line 730
    .line 731
    const-string v5, "Failed to create capture session from "

    .line 732
    .line 733
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 734
    .line 735
    .line 736
    invoke-virtual {v4, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 737
    .line 738
    .line 739
    const-string v5, ". Finalizing previous session"

    .line 740
    .line 741
    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 742
    .line 743
    .line 744
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 745
    .line 746
    .line 747
    move-result-object v4

    .line 748
    invoke-static {v12, v4}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 749
    .line 750
    .line 751
    if-eqz v3, :cond_13

    .line 752
    .line 753
    invoke-virtual {v1, v3}, Lv4;->g(Luk2;)V

    .line 754
    .line 755
    .line 756
    :cond_13
    if-eqz v0, :cond_14

    .line 757
    .line 758
    const/4 v14, 0x1

    .line 759
    goto :goto_10

    .line 760
    :cond_14
    move v14, v2

    .line 761
    :goto_10
    return v14

    .line 762
    :catchall_8
    move-exception v0

    .line 763
    goto/16 :goto_6

    .line 764
    .line 765
    :catchall_9
    move-exception v0

    .line 766
    move-wide/from16 v25, v5

    .line 767
    .line 768
    move-object v6, v8

    .line 769
    move-wide/from16 v7, v25

    .line 770
    .line 771
    move-object v5, v10

    .line 772
    move-object v10, v3

    .line 773
    :goto_11
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 774
    .line 775
    .line 776
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 777
    .line 778
    .line 779
    move-result-wide v1

    .line 780
    sget-object v3, Lti0;->X:La24;

    .line 781
    .line 782
    invoke-static {v1, v2, v7, v8, v6}, Lc70;->f(JJLwi0;)Ljava/lang/Double;

    .line 783
    .line 784
    .line 785
    move-result-object v1

    .line 786
    filled-new-array {v1}, [Ljava/lang/Object;

    .line 787
    .line 788
    .line 789
    move-result-object v1

    .line 790
    const/4 v2, 0x1

    .line 791
    invoke-static {v1, v2}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 792
    .line 793
    .line 794
    move-result-object v1

    .line 795
    const/4 v6, 0x0

    .line 796
    invoke-static {v6, v5, v1}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 797
    .line 798
    .line 799
    move-result-object v1

    .line 800
    invoke-static {v10, v9, v1, v12}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 801
    .line 802
    .line 803
    throw v0
.end method

.method public final T(I)Landroid/hardware/camera2/CaptureRequest$Builder;
    .locals 14

    .line 1
    sget-object v0, Lwi0;->X:Lwi0;

    .line 2
    .line 3
    const-string v1, " - "

    .line 4
    .line 5
    const-string v2, "%.3f ms"

    .line 6
    .line 7
    const-string v3, "CXCP"

    .line 8
    .line 9
    const-string v4, "Failed to execute call: Unexpected exception: "

    .line 10
    .line 11
    const-string v5, "Failed to execute call: Camera encountered an error: "

    .line 12
    .line 13
    const-string v6, "CXCP#createCaptureRequest-"

    .line 14
    .line 15
    iget-object v7, p0, Lv4;->Y:Ljava/lang/String;

    .line 16
    .line 17
    invoke-static {v6, v7}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object v6

    .line 21
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 22
    .line 23
    .line 24
    move-result-wide v8

    .line 25
    const/4 v10, 0x1

    .line 26
    const/4 v11, 0x0

    .line 27
    :try_start_0
    invoke-static {v6}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 28
    .line 29
    .line 30
    iget-object v12, p0, Lv4;->Z:Lvp;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 31
    .line 32
    :try_start_1
    iget-object p0, p0, Lv4;->X:Landroid/hardware/camera2/CameraDevice;

    .line 33
    .line 34
    invoke-virtual {p0, p1}, Landroid/hardware/camera2/CameraDevice;->createCaptureRequest(I)Landroid/hardware/camera2/CaptureRequest$Builder;

    .line 35
    .line 36
    .line 37
    move-result-object p0
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 38
    goto/16 :goto_2

    .line 39
    .line 40
    :catch_0
    move-exception p0

    .line 41
    :try_start_2
    instance-of p1, p0, Landroid/hardware/camera2/CameraAccessException;

    .line 42
    .line 43
    const/4 v13, 0x0

    .line 44
    if-eqz p1, :cond_5

    .line 45
    .line 46
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object p1

    .line 50
    new-instance v4, Ljava/lang/StringBuilder;

    .line 51
    .line 52
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 53
    .line 54
    .line 55
    invoke-virtual {v4, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 56
    .line 57
    .line 58
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object p1

    .line 62
    invoke-static {v3, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 63
    .line 64
    .line 65
    check-cast p0, Landroid/hardware/camera2/CameraAccessException;

    .line 66
    .line 67
    invoke-virtual {p0}, Landroid/hardware/camera2/CameraAccessException;->getReason()I

    .line 68
    .line 69
    .line 70
    move-result p1

    .line 71
    const/4 v4, 0x3

    .line 72
    if-eq p1, v10, :cond_3

    .line 73
    .line 74
    const/4 v5, 0x2

    .line 75
    if-eq p1, v5, :cond_2

    .line 76
    .line 77
    if-eq p1, v4, :cond_4

    .line 78
    .line 79
    const/4 v4, 0x4

    .line 80
    if-eq p1, v4, :cond_1

    .line 81
    .line 82
    const/4 v4, 0x5

    .line 83
    if-eq p1, v4, :cond_0

    .line 84
    .line 85
    new-instance p1, Ljava/lang/StringBuilder;

    .line 86
    .line 87
    const-string v4, "Unexpected CameraAccessException: "

    .line 88
    .line 89
    invoke-direct {p1, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 90
    .line 91
    .line 92
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 93
    .line 94
    .line 95
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 96
    .line 97
    .line 98
    move-result-object p0

    .line 99
    invoke-static {v3, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 100
    .line 101
    .line 102
    const/16 v13, 0xb

    .line 103
    .line 104
    goto :goto_0

    .line 105
    :cond_0
    move v13, v5

    .line 106
    goto :goto_0

    .line 107
    :cond_1
    move v13, v10

    .line 108
    goto :goto_0

    .line 109
    :cond_2
    const/4 v13, 0x6

    .line 110
    goto :goto_0

    .line 111
    :cond_3
    move v13, v4

    .line 112
    :cond_4
    :goto_0
    invoke-virtual {v12, v13, v7, v10}, Lvp;->a(ILjava/lang/String;Z)V

    .line 113
    .line 114
    .line 115
    goto :goto_1

    .line 116
    :cond_5
    instance-of p1, p0, Ljava/lang/IllegalArgumentException;

    .line 117
    .line 118
    if-nez p1, :cond_7

    .line 119
    .line 120
    instance-of p1, p0, Ljava/lang/SecurityException;

    .line 121
    .line 122
    if-nez p1, :cond_7

    .line 123
    .line 124
    instance-of p1, p0, Ljava/lang/UnsupportedOperationException;

    .line 125
    .line 126
    if-nez p1, :cond_7

    .line 127
    .line 128
    instance-of p1, p0, Ljava/lang/NullPointerException;

    .line 129
    .line 130
    if-nez p1, :cond_7

    .line 131
    .line 132
    instance-of p1, p0, Ljava/lang/IllegalStateException;

    .line 133
    .line 134
    if-eqz p1, :cond_6

    .line 135
    .line 136
    const-string p0, "Failed to execute call: Camera may be closed"

    .line 137
    .line 138
    invoke-static {v3, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 139
    .line 140
    .line 141
    goto :goto_1

    .line 142
    :cond_6
    throw p0

    .line 143
    :cond_7
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 144
    .line 145
    .line 146
    move-result-object p0

    .line 147
    new-instance p1, Ljava/lang/StringBuilder;

    .line 148
    .line 149
    invoke-direct {p1, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 150
    .line 151
    .line 152
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 153
    .line 154
    .line 155
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 156
    .line 157
    .line 158
    move-result-object p0

    .line 159
    invoke-static {v3, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 160
    .line 161
    .line 162
    const/16 p0, 0x9

    .line 163
    .line 164
    invoke-virtual {v12, p0, v7, v13}, Lvp;->a(ILjava/lang/String;Z)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 165
    .line 166
    .line 167
    :goto_1
    move-object p0, v11

    .line 168
    :goto_2
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 169
    .line 170
    .line 171
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 172
    .line 173
    .line 174
    move-result-wide v4

    .line 175
    sget-object p1, Lti0;->X:La24;

    .line 176
    .line 177
    invoke-static {v4, v5, v8, v9, v0}, Lc70;->f(JJLwi0;)Ljava/lang/Double;

    .line 178
    .line 179
    .line 180
    move-result-object p1

    .line 181
    filled-new-array {p1}, [Ljava/lang/Object;

    .line 182
    .line 183
    .line 184
    move-result-object p1

    .line 185
    invoke-static {p1, v10}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 186
    .line 187
    .line 188
    move-result-object p1

    .line 189
    invoke-static {v11, v2, p1}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 190
    .line 191
    .line 192
    move-result-object p1

    .line 193
    invoke-static {v6, v1, p1, v3}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 194
    .line 195
    .line 196
    return-object p0

    .line 197
    :catchall_0
    move-exception p0

    .line 198
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 199
    .line 200
    .line 201
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 202
    .line 203
    .line 204
    move-result-wide v4

    .line 205
    sget-object p1, Lti0;->X:La24;

    .line 206
    .line 207
    invoke-static {v4, v5, v8, v9, v0}, Lc70;->f(JJLwi0;)Ljava/lang/Double;

    .line 208
    .line 209
    .line 210
    move-result-object p1

    .line 211
    filled-new-array {p1}, [Ljava/lang/Object;

    .line 212
    .line 213
    .line 214
    move-result-object p1

    .line 215
    invoke-static {p1, v10}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 216
    .line 217
    .line 218
    move-result-object p1

    .line 219
    invoke-static {v11, v2, p1}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 220
    .line 221
    .line 222
    move-result-object p1

    .line 223
    invoke-static {v6, v1, p1, v3}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 224
    .line 225
    .line 226
    throw p0
.end method

.method public final c(Ljava/lang/Class;)Ljava/lang/Object;
    .locals 1

    .line 1
    const-class v0, Landroid/hardware/camera2/CameraDevice;

    .line 2
    .line 3
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result p1

    .line 7
    if-eqz p1, :cond_0

    .line 8
    .line 9
    iget-object p0, p0, Lv4;->X:Landroid/hardware/camera2/CameraDevice;

    .line 10
    .line 11
    return-object p0

    .line 12
    :cond_0
    const/4 p0, 0x0

    .line 13
    return-object p0
.end method

.method public final d(Luk2;)Li12;
    .locals 3

    .line 1
    iget-object v0, p0, Lv4;->c0:Lvb;

    .line 2
    .line 3
    invoke-virtual {v0}, Lvb;->b()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-virtual {p0, p1}, Lv4;->g(Luk2;)V

    .line 10
    .line 11
    .line 12
    new-instance p0, Li12;

    .line 13
    .line 14
    sget-object p1, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 15
    .line 16
    const/4 v0, 0x0

    .line 17
    invoke-direct {p0, p1, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 18
    .line 19
    .line 20
    return-object p0

    .line 21
    :cond_0
    new-instance v0, Li12;

    .line 22
    .line 23
    sget-object v1, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 24
    .line 25
    iget-object p0, p0, Lv4;->d0:Lyb;

    .line 26
    .line 27
    sget-object v2, Lyb;->b:Ljava/util/concurrent/atomic/AtomicReferenceFieldUpdater;

    .line 28
    .line 29
    invoke-virtual {v2, p0, p1}, Ljava/util/concurrent/atomic/AtomicReferenceFieldUpdater;->getAndSet(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    invoke-direct {v0, v1, p0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 34
    .line 35
    .line 36
    return-object v0
.end method

.method public final e(Luk2;)V
    .locals 1

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 4
    .line 5
    .line 6
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 7
    .line 8
    .line 9
    const-string p0, "#onSessionDisconnected"

    .line 10
    .line 11
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 12
    .line 13
    .line 14
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    :try_start_0
    invoke-static {p0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
    invoke-interface {p1}, Luk2;->b()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 22
    .line 23
    .line 24
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 25
    .line 26
    .line 27
    return-void

    .line 28
    :catchall_0
    move-exception p0

    .line 29
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 30
    .line 31
    .line 32
    throw p0
.end method

.method public final g(Luk2;)V
    .locals 1

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 4
    .line 5
    .line 6
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 7
    .line 8
    .line 9
    const-string p0, "#onSessionFinalized"

    .line 10
    .line 11
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 12
    .line 13
    .line 14
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    :try_start_0
    invoke-static {p0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
    invoke-interface {p1}, Luk2;->a()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 22
    .line 23
    .line 24
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 25
    .line 26
    .line 27
    return-void

    .line 28
    :catchall_0
    move-exception p0

    .line 29
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 30
    .line 31
    .line 32
    throw p0
.end method

.method public final n0(Ljava/util/List;Lbp;)Z
    .locals 23

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    sget-object v7, Lwi0;->X:Lwi0;

    .line 4
    .line 5
    const-string v8, " - "

    .line 6
    .line 7
    const-string v9, "%.3f ms"

    .line 8
    .line 9
    iget-object v10, v1, Lv4;->b0:Lbx2;

    .line 10
    .line 11
    iget-object v11, v1, Lv4;->X:Landroid/hardware/camera2/CameraDevice;

    .line 12
    .line 13
    const-string v12, "CXCP"

    .line 14
    .line 15
    const-string v13, "Failed to execute call: Unexpected exception: "

    .line 16
    .line 17
    const-string v14, "Failed to execute call: Camera encountered an error: "

    .line 18
    .line 19
    move-object/from16 v2, p2

    .line 20
    .line 21
    invoke-virtual {v1, v2}, Lv4;->d(Luk2;)Li12;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    iget-object v3, v0, Li12;->W:Ljava/lang/Object;

    .line 26
    .line 27
    check-cast v3, Ljava/lang/Boolean;

    .line 28
    .line 29
    invoke-virtual {v3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 30
    .line 31
    .line 32
    move-result v3

    .line 33
    iget-object v0, v0, Li12;->X:Ljava/lang/Object;

    .line 34
    .line 35
    move-object v4, v0

    .line 36
    check-cast v4, Luk2;

    .line 37
    .line 38
    const/4 v15, 0x0

    .line 39
    if-nez v3, :cond_0

    .line 40
    .line 41
    return v15

    .line 42
    :cond_0
    if-eqz v4, :cond_1

    .line 43
    .line 44
    invoke-virtual {v1, v4}, Lv4;->e(Luk2;)V

    .line 45
    .line 46
    .line 47
    :cond_1
    const-string v0, "CXCP#createCaptureSession-"

    .line 48
    .line 49
    iget-object v3, v1, Lv4;->Y:Ljava/lang/String;

    .line 50
    .line 51
    invoke-static {v0, v3}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 52
    .line 53
    .line 54
    move-result-object v5

    .line 55
    move-object/from16 v16, v8

    .line 56
    .line 57
    move-object/from16 v17, v9

    .line 58
    .line 59
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 60
    .line 61
    .line 62
    move-result-wide v8

    .line 63
    :try_start_0
    invoke-static {v5}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 64
    .line 65
    .line 66
    iget-object v15, v1, Lv4;->Z:Lvp;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_3

    .line 67
    .line 68
    :try_start_1
    new-instance v0, Ld5;
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_3
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 69
    .line 70
    move-object/from16 v18, v3

    .line 71
    .line 72
    move-object v3, v4

    .line 73
    :try_start_2
    iget-object v4, v1, Lv4;->Z:Lvp;
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 74
    .line 75
    move-object/from16 v19, v5

    .line 76
    .line 77
    :try_start_3
    iget-object v5, v1, Lv4;->a0:Lmj3;

    .line 78
    .line 79
    invoke-virtual {v10}, Lbx2;->a()Landroid/os/Handler;

    .line 80
    .line 81
    .line 82
    move-result-object v6
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_1
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 83
    move-object/from16 v21, v10

    .line 84
    .line 85
    move-object/from16 v10, v18

    .line 86
    .line 87
    move-object/from16 v22, v19

    .line 88
    .line 89
    :try_start_4
    invoke-direct/range {v0 .. v6}, Ld5;-><init>(Lv4;Lar;Luk2;Lvp;Lmj3;Landroid/os/Handler;)V

    .line 90
    .line 91
    .line 92
    invoke-virtual/range {v21 .. v21}, Lbx2;->a()Landroid/os/Handler;

    .line 93
    .line 94
    .line 95
    move-result-object v2

    .line 96
    move-object/from16 v4, p1

    .line 97
    .line 98
    invoke-virtual {v11, v4, v0, v2}, Landroid/hardware/camera2/CameraDevice;->createCaptureSession(Ljava/util/List;Landroid/hardware/camera2/CameraCaptureSession$StateCallback;Landroid/os/Handler;)V

    .line 99
    .line 100
    .line 101
    sget-object v6, Ln13;->a:Ln13;
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_0
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 102
    .line 103
    const/4 v2, 0x0

    .line 104
    goto/16 :goto_6

    .line 105
    .line 106
    :catch_0
    move-exception v0

    .line 107
    goto :goto_1

    .line 108
    :catchall_0
    move-exception v0

    .line 109
    move-object/from16 v22, v19

    .line 110
    .line 111
    :goto_0
    move-object/from16 v5, v16

    .line 112
    .line 113
    move-object/from16 v4, v17

    .line 114
    .line 115
    move-object/from16 v10, v22

    .line 116
    .line 117
    goto/16 :goto_8

    .line 118
    .line 119
    :catch_1
    move-exception v0

    .line 120
    move-object/from16 v10, v18

    .line 121
    .line 122
    move-object/from16 v22, v19

    .line 123
    .line 124
    goto :goto_1

    .line 125
    :catch_2
    move-exception v0

    .line 126
    move-object/from16 v22, v5

    .line 127
    .line 128
    move-object/from16 v10, v18

    .line 129
    .line 130
    goto :goto_1

    .line 131
    :catchall_1
    move-exception v0

    .line 132
    move-object/from16 v22, v5

    .line 133
    .line 134
    goto :goto_0

    .line 135
    :catch_3
    move-exception v0

    .line 136
    move-object v10, v3

    .line 137
    move-object v3, v4

    .line 138
    move-object/from16 v22, v5

    .line 139
    .line 140
    :goto_1
    :try_start_5
    instance-of v2, v0, Landroid/hardware/camera2/CameraAccessException;

    .line 141
    .line 142
    if-eqz v2, :cond_7

    .line 143
    .line 144
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 145
    .line 146
    .line 147
    move-result-object v2

    .line 148
    new-instance v4, Ljava/lang/StringBuilder;

    .line 149
    .line 150
    invoke-direct {v4, v14}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 151
    .line 152
    .line 153
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 154
    .line 155
    .line 156
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 157
    .line 158
    .line 159
    move-result-object v2

    .line 160
    invoke-static {v12, v2}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 161
    .line 162
    .line 163
    check-cast v0, Landroid/hardware/camera2/CameraAccessException;

    .line 164
    .line 165
    invoke-virtual {v0}, Landroid/hardware/camera2/CameraAccessException;->getReason()I

    .line 166
    .line 167
    .line 168
    move-result v2

    .line 169
    const/4 v4, 0x3

    .line 170
    const/4 v5, 0x1

    .line 171
    if-eq v2, v5, :cond_6

    .line 172
    .line 173
    const/4 v5, 0x2

    .line 174
    if-eq v2, v5, :cond_5

    .line 175
    .line 176
    if-eq v2, v4, :cond_4

    .line 177
    .line 178
    const/4 v4, 0x4

    .line 179
    if-eq v2, v4, :cond_3

    .line 180
    .line 181
    const/4 v4, 0x5

    .line 182
    if-eq v2, v4, :cond_2

    .line 183
    .line 184
    new-instance v2, Ljava/lang/StringBuilder;

    .line 185
    .line 186
    const-string v4, "Unexpected CameraAccessException: "

    .line 187
    .line 188
    invoke-direct {v2, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 189
    .line 190
    .line 191
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 192
    .line 193
    .line 194
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 195
    .line 196
    .line 197
    move-result-object v0

    .line 198
    invoke-static {v12, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 199
    .line 200
    .line 201
    const/16 v0, 0xb

    .line 202
    .line 203
    :goto_2
    const/4 v5, 0x1

    .line 204
    goto :goto_3

    .line 205
    :cond_2
    move v0, v5

    .line 206
    goto :goto_2

    .line 207
    :cond_3
    const/4 v0, 0x1

    .line 208
    goto :goto_2

    .line 209
    :cond_4
    const/4 v0, 0x0

    .line 210
    goto :goto_2

    .line 211
    :cond_5
    const/4 v0, 0x6

    .line 212
    goto :goto_2

    .line 213
    :cond_6
    move v0, v4

    .line 214
    :goto_3
    invoke-virtual {v15, v0, v10, v5}, Lvp;->a(ILjava/lang/String;Z)V

    .line 215
    .line 216
    .line 217
    goto :goto_4

    .line 218
    :cond_7
    instance-of v2, v0, Ljava/lang/IllegalArgumentException;

    .line 219
    .line 220
    if-nez v2, :cond_9

    .line 221
    .line 222
    instance-of v2, v0, Ljava/lang/SecurityException;

    .line 223
    .line 224
    if-nez v2, :cond_9

    .line 225
    .line 226
    instance-of v2, v0, Ljava/lang/UnsupportedOperationException;

    .line 227
    .line 228
    if-nez v2, :cond_9

    .line 229
    .line 230
    instance-of v2, v0, Ljava/lang/NullPointerException;

    .line 231
    .line 232
    if-nez v2, :cond_9

    .line 233
    .line 234
    instance-of v2, v0, Ljava/lang/IllegalStateException;

    .line 235
    .line 236
    if-eqz v2, :cond_8

    .line 237
    .line 238
    const-string v0, "Failed to execute call: Camera may be closed"

    .line 239
    .line 240
    invoke-static {v12, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 241
    .line 242
    .line 243
    :goto_4
    const/4 v2, 0x0

    .line 244
    :goto_5
    const/4 v6, 0x0

    .line 245
    goto :goto_6

    .line 246
    :cond_8
    throw v0

    .line 247
    :cond_9
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 248
    .line 249
    .line 250
    move-result-object v0

    .line 251
    new-instance v2, Ljava/lang/StringBuilder;

    .line 252
    .line 253
    invoke-direct {v2, v13}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 254
    .line 255
    .line 256
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 257
    .line 258
    .line 259
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 260
    .line 261
    .line 262
    move-result-object v0

    .line 263
    invoke-static {v12, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 264
    .line 265
    .line 266
    const/16 v0, 0x9

    .line 267
    .line 268
    const/4 v2, 0x0

    .line 269
    invoke-virtual {v15, v0, v10, v2}, Lvp;->a(ILjava/lang/String;Z)V
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 270
    .line 271
    .line 272
    goto :goto_5

    .line 273
    :goto_6
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 274
    .line 275
    .line 276
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 277
    .line 278
    .line 279
    move-result-wide v4

    .line 280
    sget-object v0, Lti0;->X:La24;

    .line 281
    .line 282
    invoke-static {v4, v5, v8, v9, v7}, Lc70;->f(JJLwi0;)Ljava/lang/Double;

    .line 283
    .line 284
    .line 285
    move-result-object v0

    .line 286
    filled-new-array {v0}, [Ljava/lang/Object;

    .line 287
    .line 288
    .line 289
    move-result-object v0

    .line 290
    const/4 v5, 0x1

    .line 291
    invoke-static {v0, v5}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 292
    .line 293
    .line 294
    move-result-object v0

    .line 295
    move-object/from16 v4, v17

    .line 296
    .line 297
    const/4 v5, 0x0

    .line 298
    invoke-static {v5, v4, v0}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 299
    .line 300
    .line 301
    move-result-object v0

    .line 302
    move-object/from16 v5, v16

    .line 303
    .line 304
    move-object/from16 v10, v22

    .line 305
    .line 306
    invoke-static {v10, v5, v0, v12}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 307
    .line 308
    .line 309
    if-nez v6, :cond_a

    .line 310
    .line 311
    new-instance v0, Ljava/lang/StringBuilder;

    .line 312
    .line 313
    const-string v4, "Failed to create capture session from "

    .line 314
    .line 315
    invoke-direct {v0, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 316
    .line 317
    .line 318
    invoke-virtual {v0, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 319
    .line 320
    .line 321
    const-string v4, ". Finalizing previous session"

    .line 322
    .line 323
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 324
    .line 325
    .line 326
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 327
    .line 328
    .line 329
    move-result-object v0

    .line 330
    invoke-static {v12, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 331
    .line 332
    .line 333
    if-eqz v3, :cond_a

    .line 334
    .line 335
    invoke-virtual {v1, v3}, Lv4;->g(Luk2;)V

    .line 336
    .line 337
    .line 338
    :cond_a
    if-eqz v6, :cond_b

    .line 339
    .line 340
    const/4 v15, 0x1

    .line 341
    goto :goto_7

    .line 342
    :cond_b
    move v15, v2

    .line 343
    :goto_7
    return v15

    .line 344
    :catchall_2
    move-exception v0

    .line 345
    goto/16 :goto_0

    .line 346
    .line 347
    :catchall_3
    move-exception v0

    .line 348
    move-object v10, v5

    .line 349
    move-object/from16 v5, v16

    .line 350
    .line 351
    move-object/from16 v4, v17

    .line 352
    .line 353
    :goto_8
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 354
    .line 355
    .line 356
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 357
    .line 358
    .line 359
    move-result-wide v1

    .line 360
    sget-object v3, Lti0;->X:La24;

    .line 361
    .line 362
    invoke-static {v1, v2, v8, v9, v7}, Lc70;->f(JJLwi0;)Ljava/lang/Double;

    .line 363
    .line 364
    .line 365
    move-result-object v1

    .line 366
    filled-new-array {v1}, [Ljava/lang/Object;

    .line 367
    .line 368
    .line 369
    move-result-object v1

    .line 370
    const/4 v2, 0x1

    .line 371
    invoke-static {v1, v2}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 372
    .line 373
    .line 374
    move-result-object v1

    .line 375
    const/4 v2, 0x0

    .line 376
    invoke-static {v2, v4, v1}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 377
    .line 378
    .line 379
    move-result-object v1

    .line 380
    invoke-static {v10, v5, v1, v12}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 381
    .line 382
    .line 383
    throw v0
.end method

.method public final o(Lwe1;Ljava/util/ArrayList;Lhz;)Z
    .locals 24

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-object/from16 v0, p1

    .line 4
    .line 5
    move-object/from16 v2, p2

    .line 6
    .line 7
    sget-object v7, Lwi0;->X:Lwi0;

    .line 8
    .line 9
    const-string v8, " - "

    .line 10
    .line 11
    const-string v9, "%.3f ms"

    .line 12
    .line 13
    iget-object v10, v1, Lv4;->b0:Lbx2;

    .line 14
    .line 15
    iget-object v11, v1, Lv4;->X:Landroid/hardware/camera2/CameraDevice;

    .line 16
    .line 17
    const-string v12, "CXCP"

    .line 18
    .line 19
    move-object/from16 v3, p3

    .line 20
    .line 21
    invoke-virtual {v1, v3}, Lv4;->d(Luk2;)Li12;

    .line 22
    .line 23
    .line 24
    move-result-object v4

    .line 25
    iget-object v5, v4, Li12;->W:Ljava/lang/Object;

    .line 26
    .line 27
    check-cast v5, Ljava/lang/Boolean;

    .line 28
    .line 29
    invoke-virtual {v5}, Ljava/lang/Boolean;->booleanValue()Z

    .line 30
    .line 31
    .line 32
    move-result v5

    .line 33
    iget-object v4, v4, Li12;->X:Ljava/lang/Object;

    .line 34
    .line 35
    check-cast v4, Luk2;

    .line 36
    .line 37
    const/4 v13, 0x0

    .line 38
    if-nez v5, :cond_0

    .line 39
    .line 40
    return v13

    .line 41
    :cond_0
    if-eqz v4, :cond_1

    .line 42
    .line 43
    invoke-virtual {v1, v4}, Lv4;->e(Luk2;)V

    .line 44
    .line 45
    .line 46
    :cond_1
    const-string v5, "CXCP#createReprocessableCaptureSessionByConfigurations-"

    .line 47
    .line 48
    iget-object v14, v1, Lv4;->Y:Ljava/lang/String;

    .line 49
    .line 50
    invoke-static {v5, v14}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 51
    .line 52
    .line 53
    move-result-object v15

    .line 54
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 55
    .line 56
    .line 57
    move-result-wide v5

    .line 58
    :try_start_0
    invoke-static {v15}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 59
    .line 60
    .line 61
    iget-object v13, v1, Lv4;->Z:Lvp;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_3

    .line 62
    .line 63
    move-object/from16 v16, v10

    .line 64
    .line 65
    :try_start_1
    new-instance v10, Landroid/hardware/camera2/params/InputConfiguration;

    .line 66
    .line 67
    iget v3, v0, Lwe1;->a:I
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_3
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 68
    .line 69
    move-object/from16 v17, v4

    .line 70
    .line 71
    :try_start_2
    iget v4, v0, Lwe1;->b:I

    .line 72
    .line 73
    iget v0, v0, Lwe1;->c:I

    .line 74
    .line 75
    invoke-direct {v10, v3, v4, v0}, Landroid/hardware/camera2/params/InputConfiguration;-><init>(III)V

    .line 76
    .line 77
    .line 78
    new-instance v0, Ljava/util/ArrayList;

    .line 79
    .line 80
    const/16 v3, 0xa

    .line 81
    .line 82
    invoke-static {v2, v3}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 83
    .line 84
    .line 85
    move-result v3

    .line 86
    invoke-direct {v0, v3}, Ljava/util/ArrayList;-><init>(I)V

    .line 87
    .line 88
    .line 89
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    .line 90
    .line 91
    .line 92
    move-result v3
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 93
    const/4 v4, 0x0

    .line 94
    :goto_0
    if-ge v4, v3, :cond_2

    .line 95
    .line 96
    :try_start_3
    invoke-virtual {v2, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 97
    .line 98
    .line 99
    move-result-object v18

    .line 100
    add-int/lit8 v4, v4, 0x1

    .line 101
    .line 102
    move-object/from16 v2, v18

    .line 103
    .line 104
    check-cast v2, Lc6;

    .line 105
    .line 106
    move/from16 p1, v3

    .line 107
    .line 108
    const-class v3, Landroid/hardware/camera2/params/OutputConfiguration;

    .line 109
    .line 110
    invoke-virtual {v2, v3}, Lc6;->c(Ljava/lang/Class;)Ljava/lang/Object;

    .line 111
    .line 112
    .line 113
    move-result-object v2

    .line 114
    check-cast v2, Landroid/hardware/camera2/params/OutputConfiguration;

    .line 115
    .line 116
    invoke-virtual {v0, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_2
    .catchall {:try_start_3 .. :try_end_3} :catchall_3

    .line 117
    .line 118
    .line 119
    move/from16 v3, p1

    .line 120
    .line 121
    move-object/from16 v2, p2

    .line 122
    .line 123
    goto :goto_0

    .line 124
    :cond_2
    move-object v2, v0

    .line 125
    :try_start_4
    new-instance v0, Ld5;

    .line 126
    .line 127
    iget-object v4, v1, Lv4;->Z:Lvp;
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_2
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 128
    .line 129
    move-wide/from16 v18, v5

    .line 130
    .line 131
    :try_start_5
    iget-object v5, v1, Lv4;->a0:Lmj3;

    .line 132
    .line 133
    invoke-virtual/range {v16 .. v16}, Lbx2;->a()Landroid/os/Handler;

    .line 134
    .line 135
    .line 136
    move-result-object v6
    :try_end_5
    .catch Ljava/lang/Exception; {:try_start_5 .. :try_end_5} :catch_1
    .catchall {:try_start_5 .. :try_end_5} :catchall_0

    .line 137
    move-object/from16 v20, v8

    .line 138
    .line 139
    move-object/from16 v21, v9

    .line 140
    .line 141
    move-object/from16 v3, v17

    .line 142
    .line 143
    move-wide/from16 v8, v18

    .line 144
    .line 145
    move-object/from16 v17, v15

    .line 146
    .line 147
    move-object v15, v2

    .line 148
    move-object/from16 v2, p3

    .line 149
    .line 150
    :try_start_6
    invoke-direct/range {v0 .. v6}, Ld5;-><init>(Lv4;Lar;Luk2;Lvp;Lmj3;Landroid/os/Handler;)V

    .line 151
    .line 152
    .line 153
    invoke-virtual/range {v16 .. v16}, Lbx2;->a()Landroid/os/Handler;

    .line 154
    .line 155
    .line 156
    move-result-object v2

    .line 157
    invoke-virtual {v11, v10, v15, v0, v2}, Landroid/hardware/camera2/CameraDevice;->createReprocessableCaptureSessionByConfigurations(Landroid/hardware/camera2/params/InputConfiguration;Ljava/util/List;Landroid/hardware/camera2/CameraCaptureSession$StateCallback;Landroid/os/Handler;)V

    .line 158
    .line 159
    .line 160
    sget-object v0, Ln13;->a:Ln13;
    :try_end_6
    .catch Ljava/lang/Exception; {:try_start_6 .. :try_end_6} :catch_0
    .catchall {:try_start_6 .. :try_end_6} :catchall_2

    .line 161
    .line 162
    :goto_1
    const/4 v2, 0x0

    .line 163
    goto/16 :goto_8

    .line 164
    .line 165
    :catch_0
    move-exception v0

    .line 166
    goto :goto_4

    .line 167
    :catchall_0
    move-exception v0

    .line 168
    move-object/from16 v20, v8

    .line 169
    .line 170
    move-object/from16 v21, v9

    .line 171
    .line 172
    move-object/from16 v17, v15

    .line 173
    .line 174
    move-wide/from16 v8, v18

    .line 175
    .line 176
    :goto_2
    move-object/from16 v10, v17

    .line 177
    .line 178
    move-object/from16 v6, v20

    .line 179
    .line 180
    move-object/from16 v5, v21

    .line 181
    .line 182
    goto/16 :goto_a

    .line 183
    .line 184
    :catch_1
    move-exception v0

    .line 185
    move-object/from16 v20, v8

    .line 186
    .line 187
    move-object/from16 v21, v9

    .line 188
    .line 189
    move-object/from16 v3, v17

    .line 190
    .line 191
    move-wide/from16 v8, v18

    .line 192
    .line 193
    :goto_3
    move-object/from16 v17, v15

    .line 194
    .line 195
    goto :goto_4

    .line 196
    :catch_2
    move-exception v0

    .line 197
    move-object/from16 v20, v8

    .line 198
    .line 199
    move-object/from16 v21, v9

    .line 200
    .line 201
    move-object/from16 v3, v17

    .line 202
    .line 203
    move-wide v8, v5

    .line 204
    goto :goto_3

    .line 205
    :catchall_1
    move-exception v0

    .line 206
    move-object/from16 v20, v8

    .line 207
    .line 208
    move-object/from16 v21, v9

    .line 209
    .line 210
    move-object/from16 v17, v15

    .line 211
    .line 212
    move-wide v8, v5

    .line 213
    goto :goto_2

    .line 214
    :catch_3
    move-exception v0

    .line 215
    move-object v3, v4

    .line 216
    move-object/from16 v20, v8

    .line 217
    .line 218
    move-object/from16 v21, v9

    .line 219
    .line 220
    move-object/from16 v17, v15

    .line 221
    .line 222
    move-wide v8, v5

    .line 223
    :goto_4
    :try_start_7
    instance-of v2, v0, Landroid/hardware/camera2/CameraAccessException;

    .line 224
    .line 225
    if-eqz v2, :cond_8

    .line 226
    .line 227
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 228
    .line 229
    .line 230
    move-result-object v2

    .line 231
    new-instance v4, Ljava/lang/StringBuilder;

    .line 232
    .line 233
    invoke-direct {v4}, Ljava/lang/StringBuilder;-><init>()V

    .line 234
    .line 235
    .line 236
    const-string v5, "Failed to execute call: Camera encountered an error: "

    .line 237
    .line 238
    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 239
    .line 240
    .line 241
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 242
    .line 243
    .line 244
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 245
    .line 246
    .line 247
    move-result-object v2

    .line 248
    invoke-static {v12, v2}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 249
    .line 250
    .line 251
    check-cast v0, Landroid/hardware/camera2/CameraAccessException;

    .line 252
    .line 253
    invoke-virtual {v0}, Landroid/hardware/camera2/CameraAccessException;->getReason()I

    .line 254
    .line 255
    .line 256
    move-result v2

    .line 257
    const/4 v4, 0x3

    .line 258
    const/4 v5, 0x1

    .line 259
    if-eq v2, v5, :cond_7

    .line 260
    .line 261
    const/4 v5, 0x2

    .line 262
    if-eq v2, v5, :cond_6

    .line 263
    .line 264
    if-eq v2, v4, :cond_5

    .line 265
    .line 266
    const/4 v4, 0x4

    .line 267
    if-eq v2, v4, :cond_4

    .line 268
    .line 269
    const/4 v4, 0x5

    .line 270
    if-eq v2, v4, :cond_3

    .line 271
    .line 272
    new-instance v2, Ljava/lang/StringBuilder;

    .line 273
    .line 274
    const-string v4, "Unexpected CameraAccessException: "

    .line 275
    .line 276
    invoke-direct {v2, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 277
    .line 278
    .line 279
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 280
    .line 281
    .line 282
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 283
    .line 284
    .line 285
    move-result-object v0

    .line 286
    invoke-static {v12, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 287
    .line 288
    .line 289
    const/16 v0, 0xb

    .line 290
    .line 291
    :goto_5
    const/4 v5, 0x1

    .line 292
    goto :goto_6

    .line 293
    :cond_3
    move v0, v5

    .line 294
    goto :goto_5

    .line 295
    :cond_4
    const/4 v0, 0x1

    .line 296
    goto :goto_5

    .line 297
    :cond_5
    const/4 v0, 0x0

    .line 298
    goto :goto_5

    .line 299
    :cond_6
    const/4 v0, 0x6

    .line 300
    goto :goto_5

    .line 301
    :cond_7
    move v0, v4

    .line 302
    :goto_6
    invoke-virtual {v13, v0, v14, v5}, Lvp;->a(ILjava/lang/String;Z)V

    .line 303
    .line 304
    .line 305
    goto :goto_7

    .line 306
    :cond_8
    instance-of v2, v0, Ljava/lang/IllegalArgumentException;

    .line 307
    .line 308
    if-nez v2, :cond_a

    .line 309
    .line 310
    instance-of v2, v0, Ljava/lang/SecurityException;

    .line 311
    .line 312
    if-nez v2, :cond_a

    .line 313
    .line 314
    instance-of v2, v0, Ljava/lang/UnsupportedOperationException;

    .line 315
    .line 316
    if-nez v2, :cond_a

    .line 317
    .line 318
    instance-of v2, v0, Ljava/lang/NullPointerException;

    .line 319
    .line 320
    if-nez v2, :cond_a

    .line 321
    .line 322
    instance-of v2, v0, Ljava/lang/IllegalStateException;

    .line 323
    .line 324
    if-eqz v2, :cond_9

    .line 325
    .line 326
    const-string v0, "Failed to execute call: Camera may be closed"

    .line 327
    .line 328
    invoke-static {v12, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 329
    .line 330
    .line 331
    :goto_7
    const/4 v0, 0x0

    .line 332
    goto/16 :goto_1

    .line 333
    .line 334
    :cond_9
    throw v0

    .line 335
    :cond_a
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 336
    .line 337
    .line 338
    move-result-object v0

    .line 339
    new-instance v2, Ljava/lang/StringBuilder;

    .line 340
    .line 341
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 342
    .line 343
    .line 344
    const-string v4, "Failed to execute call: Unexpected exception: "

    .line 345
    .line 346
    invoke-virtual {v2, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 347
    .line 348
    .line 349
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 350
    .line 351
    .line 352
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 353
    .line 354
    .line 355
    move-result-object v0

    .line 356
    invoke-static {v12, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 357
    .line 358
    .line 359
    const/16 v0, 0x9

    .line 360
    .line 361
    const/4 v2, 0x0

    .line 362
    invoke-virtual {v13, v0, v14, v2}, Lvp;->a(ILjava/lang/String;Z)V
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_2

    .line 363
    .line 364
    .line 365
    const/4 v0, 0x0

    .line 366
    :goto_8
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 367
    .line 368
    .line 369
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 370
    .line 371
    .line 372
    move-result-wide v4

    .line 373
    sget-object v6, Lti0;->X:La24;

    .line 374
    .line 375
    invoke-static {v4, v5, v8, v9, v7}, Lc70;->f(JJLwi0;)Ljava/lang/Double;

    .line 376
    .line 377
    .line 378
    move-result-object v4

    .line 379
    filled-new-array {v4}, [Ljava/lang/Object;

    .line 380
    .line 381
    .line 382
    move-result-object v4

    .line 383
    const/4 v5, 0x1

    .line 384
    invoke-static {v4, v5}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 385
    .line 386
    .line 387
    move-result-object v4

    .line 388
    move-object/from16 v5, v21

    .line 389
    .line 390
    const/4 v6, 0x0

    .line 391
    invoke-static {v6, v5, v4}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 392
    .line 393
    .line 394
    move-result-object v4

    .line 395
    move-object/from16 v10, v17

    .line 396
    .line 397
    move-object/from16 v6, v20

    .line 398
    .line 399
    invoke-static {v10, v6, v4, v12}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 400
    .line 401
    .line 402
    if-nez v0, :cond_b

    .line 403
    .line 404
    new-instance v4, Ljava/lang/StringBuilder;

    .line 405
    .line 406
    const-string v5, "Failed to create reprocess session from "

    .line 407
    .line 408
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 409
    .line 410
    .line 411
    invoke-virtual {v4, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 412
    .line 413
    .line 414
    const-string v5, ". Finalizing previous session"

    .line 415
    .line 416
    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 417
    .line 418
    .line 419
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 420
    .line 421
    .line 422
    move-result-object v4

    .line 423
    invoke-static {v12, v4}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 424
    .line 425
    .line 426
    if-eqz v3, :cond_b

    .line 427
    .line 428
    invoke-virtual {v1, v3}, Lv4;->g(Luk2;)V

    .line 429
    .line 430
    .line 431
    :cond_b
    if-eqz v0, :cond_c

    .line 432
    .line 433
    const/4 v13, 0x1

    .line 434
    goto :goto_9

    .line 435
    :cond_c
    move v13, v2

    .line 436
    :goto_9
    return v13

    .line 437
    :catchall_2
    move-exception v0

    .line 438
    goto/16 :goto_2

    .line 439
    .line 440
    :catchall_3
    move-exception v0

    .line 441
    move-object v10, v15

    .line 442
    move-wide/from16 v22, v5

    .line 443
    .line 444
    move-object v6, v8

    .line 445
    move-object v5, v9

    .line 446
    move-wide/from16 v8, v22

    .line 447
    .line 448
    :goto_a
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 449
    .line 450
    .line 451
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 452
    .line 453
    .line 454
    move-result-wide v1

    .line 455
    sget-object v3, Lti0;->X:La24;

    .line 456
    .line 457
    invoke-static {v1, v2, v8, v9, v7}, Lc70;->f(JJLwi0;)Ljava/lang/Double;

    .line 458
    .line 459
    .line 460
    move-result-object v1

    .line 461
    filled-new-array {v1}, [Ljava/lang/Object;

    .line 462
    .line 463
    .line 464
    move-result-object v1

    .line 465
    const/4 v2, 0x1

    .line 466
    invoke-static {v1, v2}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 467
    .line 468
    .line 469
    move-result-object v1

    .line 470
    const/4 v2, 0x0

    .line 471
    invoke-static {v2, v5, v1}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 472
    .line 473
    .line 474
    move-result-object v1

    .line 475
    invoke-static {v10, v6, v1, v12}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 476
    .line 477
    .line 478
    throw v0
.end method

.method public final s0()V
    .locals 3

    .line 1
    iget-object v0, p0, Lv4;->c0:Lvb;

    .line 2
    .line 3
    invoke-virtual {v0}, Lvb;->b()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_1

    .line 8
    .line 9
    const/4 v0, 0x0

    .line 10
    sget-object v1, Lyb;->b:Ljava/util/concurrent/atomic/AtomicReferenceFieldUpdater;

    .line 11
    .line 12
    iget-object v2, p0, Lv4;->d0:Lyb;

    .line 13
    .line 14
    invoke-virtual {v1, v2, v0}, Ljava/util/concurrent/atomic/AtomicReferenceFieldUpdater;->getAndSet(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    check-cast v0, Luk2;

    .line 19
    .line 20
    if-eqz v0, :cond_0

    .line 21
    .line 22
    invoke-virtual {p0, v0}, Lv4;->g(Luk2;)V

    .line 23
    .line 24
    .line 25
    :cond_0
    return-void

    .line 26
    :cond_1
    const-string p0, "Check failed."

    .line 27
    .line 28
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    return-void
.end method

.method public final toString()Ljava/lang/String;
    .locals 2

    .line 1
    iget-object p0, p0, Lv4;->Y:Ljava/lang/String;

    .line 2
    .line 3
    invoke-static {p0}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    const-string v0, "AndroidCameraDevice(camera="

    .line 8
    .line 9
    const-string v1, ")"

    .line 10
    .line 11
    invoke-static {v0, p0, v1}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method

.method public final x(Ljava/util/ArrayList;Lhz;)Z
    .locals 23

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-object/from16 v0, p1

    .line 4
    .line 5
    sget-object v7, Lwi0;->X:Lwi0;

    .line 6
    .line 7
    const-string v8, " - "

    .line 8
    .line 9
    const-string v9, "%.3f ms"

    .line 10
    .line 11
    iget-object v10, v1, Lv4;->b0:Lbx2;

    .line 12
    .line 13
    iget-object v11, v1, Lv4;->X:Landroid/hardware/camera2/CameraDevice;

    .line 14
    .line 15
    const-string v12, "CXCP"

    .line 16
    .line 17
    move-object/from16 v2, p2

    .line 18
    .line 19
    invoke-virtual {v1, v2}, Lv4;->d(Luk2;)Li12;

    .line 20
    .line 21
    .line 22
    move-result-object v3

    .line 23
    iget-object v4, v3, Li12;->W:Ljava/lang/Object;

    .line 24
    .line 25
    check-cast v4, Ljava/lang/Boolean;

    .line 26
    .line 27
    invoke-virtual {v4}, Ljava/lang/Boolean;->booleanValue()Z

    .line 28
    .line 29
    .line 30
    move-result v4

    .line 31
    iget-object v3, v3, Li12;->X:Ljava/lang/Object;

    .line 32
    .line 33
    check-cast v3, Luk2;

    .line 34
    .line 35
    const/4 v13, 0x0

    .line 36
    if-nez v4, :cond_0

    .line 37
    .line 38
    return v13

    .line 39
    :cond_0
    if-eqz v3, :cond_1

    .line 40
    .line 41
    invoke-virtual {v1, v3}, Lv4;->e(Luk2;)V

    .line 42
    .line 43
    .line 44
    :cond_1
    const-string v4, "CXCP#createCaptureSessionByOutputConfigurations-"

    .line 45
    .line 46
    iget-object v14, v1, Lv4;->Y:Ljava/lang/String;

    .line 47
    .line 48
    invoke-static {v4, v14}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 49
    .line 50
    .line 51
    move-result-object v15

    .line 52
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 53
    .line 54
    .line 55
    move-result-wide v4

    .line 56
    :try_start_0
    invoke-static {v15}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 57
    .line 58
    .line 59
    iget-object v13, v1, Lv4;->Z:Lvp;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_4

    .line 60
    .line 61
    move-object/from16 v16, v10

    .line 62
    .line 63
    :try_start_1
    new-instance v10, Ljava/util/ArrayList;

    .line 64
    .line 65
    const/16 v6, 0xa

    .line 66
    .line 67
    invoke-static {v0, v6}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 68
    .line 69
    .line 70
    move-result v6

    .line 71
    invoke-direct {v10, v6}, Ljava/util/ArrayList;-><init>(I)V

    .line 72
    .line 73
    .line 74
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 75
    .line 76
    .line 77
    move-result v6
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_3
    .catchall {:try_start_1 .. :try_end_1} :catchall_2

    .line 78
    const/4 v2, 0x0

    .line 79
    :goto_0
    if-ge v2, v6, :cond_2

    .line 80
    .line 81
    :try_start_2
    invoke-virtual {v0, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 82
    .line 83
    .line 84
    move-result-object v18

    .line 85
    add-int/lit8 v2, v2, 0x1

    .line 86
    .line 87
    move-object/from16 v0, v18

    .line 88
    .line 89
    check-cast v0, Lc6;

    .line 90
    .line 91
    move/from16 v18, v2

    .line 92
    .line 93
    const-class v2, Landroid/hardware/camera2/params/OutputConfiguration;

    .line 94
    .line 95
    invoke-virtual {v0, v2}, Lc6;->c(Ljava/lang/Class;)Ljava/lang/Object;

    .line 96
    .line 97
    .line 98
    move-result-object v0

    .line 99
    check-cast v0, Landroid/hardware/camera2/params/OutputConfiguration;

    .line 100
    .line 101
    invoke-virtual {v10, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_3
    .catchall {:try_start_2 .. :try_end_2} :catchall_4

    .line 102
    .line 103
    .line 104
    move-object/from16 v0, p1

    .line 105
    .line 106
    move/from16 v2, v18

    .line 107
    .line 108
    goto :goto_0

    .line 109
    :cond_2
    :try_start_3
    new-instance v0, Ld5;
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 110
    .line 111
    move-wide v5, v4

    .line 112
    :try_start_4
    iget-object v4, v1, Lv4;->Z:Lvp;
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_2
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 113
    .line 114
    move-wide/from16 v18, v5

    .line 115
    .line 116
    :try_start_5
    iget-object v5, v1, Lv4;->a0:Lmj3;

    .line 117
    .line 118
    invoke-virtual/range {v16 .. v16}, Lbx2;->a()Landroid/os/Handler;

    .line 119
    .line 120
    .line 121
    move-result-object v6
    :try_end_5
    .catch Ljava/lang/Exception; {:try_start_5 .. :try_end_5} :catch_1
    .catchall {:try_start_5 .. :try_end_5} :catchall_0

    .line 122
    move-object/from16 v2, p2

    .line 123
    .line 124
    move-object/from16 v20, v8

    .line 125
    .line 126
    move-object/from16 v17, v9

    .line 127
    .line 128
    move-wide/from16 v8, v18

    .line 129
    .line 130
    :try_start_6
    invoke-direct/range {v0 .. v6}, Ld5;-><init>(Lv4;Lar;Luk2;Lvp;Lmj3;Landroid/os/Handler;)V

    .line 131
    .line 132
    .line 133
    invoke-virtual/range {v16 .. v16}, Lbx2;->a()Landroid/os/Handler;

    .line 134
    .line 135
    .line 136
    move-result-object v2

    .line 137
    invoke-virtual {v11, v10, v0, v2}, Landroid/hardware/camera2/CameraDevice;->createCaptureSessionByOutputConfigurations(Ljava/util/List;Landroid/hardware/camera2/CameraCaptureSession$StateCallback;Landroid/os/Handler;)V

    .line 138
    .line 139
    .line 140
    sget-object v6, Ln13;->a:Ln13;
    :try_end_6
    .catch Ljava/lang/Exception; {:try_start_6 .. :try_end_6} :catch_0
    .catchall {:try_start_6 .. :try_end_6} :catchall_3

    .line 141
    .line 142
    const/4 v2, 0x0

    .line 143
    goto/16 :goto_7

    .line 144
    .line 145
    :catch_0
    move-exception v0

    .line 146
    goto :goto_2

    .line 147
    :catchall_0
    move-exception v0

    .line 148
    move-object/from16 v20, v8

    .line 149
    .line 150
    move-object/from16 v17, v9

    .line 151
    .line 152
    move-wide/from16 v8, v18

    .line 153
    .line 154
    :goto_1
    move-object/from16 v4, v17

    .line 155
    .line 156
    move-object/from16 v5, v20

    .line 157
    .line 158
    goto/16 :goto_9

    .line 159
    .line 160
    :catch_1
    move-exception v0

    .line 161
    move-object/from16 v20, v8

    .line 162
    .line 163
    move-object/from16 v17, v9

    .line 164
    .line 165
    move-wide/from16 v8, v18

    .line 166
    .line 167
    goto :goto_2

    .line 168
    :catchall_1
    move-exception v0

    .line 169
    move-object/from16 v20, v8

    .line 170
    .line 171
    move-object/from16 v17, v9

    .line 172
    .line 173
    move-wide v8, v5

    .line 174
    goto :goto_1

    .line 175
    :catch_2
    move-exception v0

    .line 176
    move-object/from16 v20, v8

    .line 177
    .line 178
    move-object/from16 v17, v9

    .line 179
    .line 180
    move-wide v8, v5

    .line 181
    goto :goto_2

    .line 182
    :catchall_2
    move-exception v0

    .line 183
    move-object/from16 v20, v8

    .line 184
    .line 185
    move-object/from16 v17, v9

    .line 186
    .line 187
    move-wide v8, v4

    .line 188
    goto :goto_1

    .line 189
    :catch_3
    move-exception v0

    .line 190
    move-object/from16 v20, v8

    .line 191
    .line 192
    move-object/from16 v17, v9

    .line 193
    .line 194
    move-wide v8, v4

    .line 195
    :goto_2
    :try_start_7
    instance-of v2, v0, Landroid/hardware/camera2/CameraAccessException;

    .line 196
    .line 197
    if-eqz v2, :cond_8

    .line 198
    .line 199
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 200
    .line 201
    .line 202
    move-result-object v2

    .line 203
    new-instance v4, Ljava/lang/StringBuilder;

    .line 204
    .line 205
    invoke-direct {v4}, Ljava/lang/StringBuilder;-><init>()V

    .line 206
    .line 207
    .line 208
    const-string v5, "Failed to execute call: Camera encountered an error: "

    .line 209
    .line 210
    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 211
    .line 212
    .line 213
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 214
    .line 215
    .line 216
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 217
    .line 218
    .line 219
    move-result-object v2

    .line 220
    invoke-static {v12, v2}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 221
    .line 222
    .line 223
    check-cast v0, Landroid/hardware/camera2/CameraAccessException;

    .line 224
    .line 225
    invoke-virtual {v0}, Landroid/hardware/camera2/CameraAccessException;->getReason()I

    .line 226
    .line 227
    .line 228
    move-result v2

    .line 229
    const/4 v4, 0x3

    .line 230
    const/4 v5, 0x1

    .line 231
    if-eq v2, v5, :cond_7

    .line 232
    .line 233
    const/4 v5, 0x2

    .line 234
    if-eq v2, v5, :cond_6

    .line 235
    .line 236
    if-eq v2, v4, :cond_5

    .line 237
    .line 238
    const/4 v4, 0x4

    .line 239
    if-eq v2, v4, :cond_4

    .line 240
    .line 241
    const/4 v4, 0x5

    .line 242
    if-eq v2, v4, :cond_3

    .line 243
    .line 244
    new-instance v2, Ljava/lang/StringBuilder;

    .line 245
    .line 246
    const-string v4, "Unexpected CameraAccessException: "

    .line 247
    .line 248
    invoke-direct {v2, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 249
    .line 250
    .line 251
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 252
    .line 253
    .line 254
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 255
    .line 256
    .line 257
    move-result-object v0

    .line 258
    invoke-static {v12, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 259
    .line 260
    .line 261
    const/16 v0, 0xb

    .line 262
    .line 263
    :goto_3
    const/4 v5, 0x1

    .line 264
    goto :goto_4

    .line 265
    :cond_3
    move v0, v5

    .line 266
    goto :goto_3

    .line 267
    :cond_4
    const/4 v0, 0x1

    .line 268
    goto :goto_3

    .line 269
    :cond_5
    const/4 v0, 0x0

    .line 270
    goto :goto_3

    .line 271
    :cond_6
    const/4 v0, 0x6

    .line 272
    goto :goto_3

    .line 273
    :cond_7
    move v0, v4

    .line 274
    :goto_4
    invoke-virtual {v13, v0, v14, v5}, Lvp;->a(ILjava/lang/String;Z)V

    .line 275
    .line 276
    .line 277
    goto :goto_5

    .line 278
    :cond_8
    instance-of v2, v0, Ljava/lang/IllegalArgumentException;

    .line 279
    .line 280
    if-nez v2, :cond_a

    .line 281
    .line 282
    instance-of v2, v0, Ljava/lang/SecurityException;

    .line 283
    .line 284
    if-nez v2, :cond_a

    .line 285
    .line 286
    instance-of v2, v0, Ljava/lang/UnsupportedOperationException;

    .line 287
    .line 288
    if-nez v2, :cond_a

    .line 289
    .line 290
    instance-of v2, v0, Ljava/lang/NullPointerException;

    .line 291
    .line 292
    if-nez v2, :cond_a

    .line 293
    .line 294
    instance-of v2, v0, Ljava/lang/IllegalStateException;

    .line 295
    .line 296
    if-eqz v2, :cond_9

    .line 297
    .line 298
    const-string v0, "Failed to execute call: Camera may be closed"

    .line 299
    .line 300
    invoke-static {v12, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 301
    .line 302
    .line 303
    :goto_5
    const/4 v2, 0x0

    .line 304
    :goto_6
    const/4 v6, 0x0

    .line 305
    goto :goto_7

    .line 306
    :cond_9
    throw v0

    .line 307
    :cond_a
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 308
    .line 309
    .line 310
    move-result-object v0

    .line 311
    new-instance v2, Ljava/lang/StringBuilder;

    .line 312
    .line 313
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 314
    .line 315
    .line 316
    const-string v4, "Failed to execute call: Unexpected exception: "

    .line 317
    .line 318
    invoke-virtual {v2, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 319
    .line 320
    .line 321
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 322
    .line 323
    .line 324
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 325
    .line 326
    .line 327
    move-result-object v0

    .line 328
    invoke-static {v12, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 329
    .line 330
    .line 331
    const/16 v0, 0x9

    .line 332
    .line 333
    const/4 v2, 0x0

    .line 334
    invoke-virtual {v13, v0, v14, v2}, Lvp;->a(ILjava/lang/String;Z)V
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_3

    .line 335
    .line 336
    .line 337
    goto :goto_6

    .line 338
    :goto_7
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 339
    .line 340
    .line 341
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 342
    .line 343
    .line 344
    move-result-wide v4

    .line 345
    sget-object v0, Lti0;->X:La24;

    .line 346
    .line 347
    invoke-static {v4, v5, v8, v9, v7}, Lc70;->f(JJLwi0;)Ljava/lang/Double;

    .line 348
    .line 349
    .line 350
    move-result-object v0

    .line 351
    filled-new-array {v0}, [Ljava/lang/Object;

    .line 352
    .line 353
    .line 354
    move-result-object v0

    .line 355
    const/4 v5, 0x1

    .line 356
    invoke-static {v0, v5}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 357
    .line 358
    .line 359
    move-result-object v0

    .line 360
    move-object/from16 v4, v17

    .line 361
    .line 362
    const/4 v5, 0x0

    .line 363
    invoke-static {v5, v4, v0}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 364
    .line 365
    .line 366
    move-result-object v0

    .line 367
    move-object/from16 v5, v20

    .line 368
    .line 369
    invoke-static {v15, v5, v0, v12}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 370
    .line 371
    .line 372
    if-nez v6, :cond_b

    .line 373
    .line 374
    new-instance v0, Ljava/lang/StringBuilder;

    .line 375
    .line 376
    const-string v4, "Failed to create capture session from "

    .line 377
    .line 378
    invoke-direct {v0, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 379
    .line 380
    .line 381
    invoke-virtual {v0, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 382
    .line 383
    .line 384
    const-string v4, ". Finalizing previous session"

    .line 385
    .line 386
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 387
    .line 388
    .line 389
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 390
    .line 391
    .line 392
    move-result-object v0

    .line 393
    invoke-static {v12, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 394
    .line 395
    .line 396
    if-eqz v3, :cond_b

    .line 397
    .line 398
    invoke-virtual {v1, v3}, Lv4;->g(Luk2;)V

    .line 399
    .line 400
    .line 401
    :cond_b
    if-eqz v6, :cond_c

    .line 402
    .line 403
    const/4 v13, 0x1

    .line 404
    goto :goto_8

    .line 405
    :cond_c
    move v13, v2

    .line 406
    :goto_8
    return v13

    .line 407
    :catchall_3
    move-exception v0

    .line 408
    goto/16 :goto_1

    .line 409
    .line 410
    :catchall_4
    move-exception v0

    .line 411
    move-wide/from16 v21, v4

    .line 412
    .line 413
    move-object v5, v8

    .line 414
    move-object v4, v9

    .line 415
    move-wide/from16 v8, v21

    .line 416
    .line 417
    :goto_9
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 418
    .line 419
    .line 420
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 421
    .line 422
    .line 423
    move-result-wide v1

    .line 424
    sget-object v3, Lti0;->X:La24;

    .line 425
    .line 426
    invoke-static {v1, v2, v8, v9, v7}, Lc70;->f(JJLwi0;)Ljava/lang/Double;

    .line 427
    .line 428
    .line 429
    move-result-object v1

    .line 430
    filled-new-array {v1}, [Ljava/lang/Object;

    .line 431
    .line 432
    .line 433
    move-result-object v1

    .line 434
    const/4 v2, 0x1

    .line 435
    invoke-static {v1, v2}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 436
    .line 437
    .line 438
    move-result-object v1

    .line 439
    const/4 v2, 0x0

    .line 440
    invoke-static {v2, v4, v1}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 441
    .line 442
    .line 443
    move-result-object v1

    .line 444
    invoke-static {v15, v5, v1, v12}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 445
    .line 446
    .line 447
    throw v0
.end method

.method public final z()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lv4;->Y:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method
