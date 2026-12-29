.class public final Lvo;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/String;

.field public final synthetic Y:Lzo;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/String;Lzo;Lq60;B)V
    .locals 0

    .line 1
    iput-byte p4, p0, Lvo;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lvo;->X:Ljava/lang/String;

    .line 4
    .line 5
    iput-object p2, p0, Lvo;->Y:Lzo;

    .line 6
    .line 7
    const/4 p1, 0x2

    .line 8
    invoke-direct {p0, p1, p3}, Lht2;-><init>(ILq60;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 2

    .line 1
    iget-byte p1, p0, Lvo;->W:B

    .line 2
    .line 3
    iget-object v0, p0, Lvo;->Y:Lzo;

    .line 4
    .line 5
    iget-object p0, p0, Lvo;->X:Ljava/lang/String;

    .line 6
    .line 7
    packed-switch p1, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    new-instance p1, Lvo;

    .line 11
    .line 12
    const/4 v1, 0x1

    .line 13
    invoke-direct {p1, p0, v0, p2, v1}, Lvo;-><init>(Ljava/lang/String;Lzo;Lq60;B)V

    .line 14
    .line 15
    .line 16
    return-object p1

    .line 17
    :pswitch_0
    new-instance p1, Lvo;

    .line 18
    .line 19
    const/4 v1, 0x0

    .line 20
    invoke-direct {p1, p0, v0, p2, v1}, Lvo;-><init>(Ljava/lang/String;Lzo;Lq60;B)V

    .line 21
    .line 22
    .line 23
    return-object p1

    .line 24
    nop

    .line 25
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lvo;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    check-cast p1, Lp70;

    .line 6
    .line 7
    check-cast p2, Lq60;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    invoke-virtual {p0, p1, p2}, Lvo;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, Lvo;

    .line 17
    .line 18
    invoke-virtual {p0, v1}, Lvo;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0

    .line 23
    :pswitch_0
    invoke-virtual {p0, p1, p2}, Lvo;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    check-cast p0, Lvo;

    .line 28
    .line 29
    invoke-virtual {p0, v1}, Lvo;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    return-object p0

    .line 34
    nop

    .line 35
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 16

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-byte v1, v0, Lvo;->W:B

    .line 4
    .line 5
    iget-object v2, v0, Lvo;->Y:Lzo;

    .line 6
    .line 7
    iget-object v3, v0, Lvo;->X:Ljava/lang/String;

    .line 8
    .line 9
    const-string v4, "CXCP"

    .line 10
    .line 11
    const/4 v6, 0x1

    .line 12
    const-string v8, "Failed to execute call: Camera encountered an error: "

    .line 13
    .line 14
    const/4 v9, 0x3

    .line 15
    const/4 v10, 0x2

    .line 16
    const/4 v11, 0x4

    .line 17
    const/4 v12, 0x5

    .line 18
    const-string v13, "Unexpected CameraAccessException: "

    .line 19
    .line 20
    const-string v5, "Failed to execute call: Camera may be closed"

    .line 21
    .line 22
    const-string v14, "Failed to execute call: Unexpected exception: "

    .line 23
    .line 24
    const/16 v15, 0x9

    .line 25
    .line 26
    packed-switch v1, :pswitch_data_0

    .line 27
    .line 28
    .line 29
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 30
    .line 31
    .line 32
    iget-object v1, v2, Lzo;->a:Ljavax/inject/Provider;

    .line 33
    .line 34
    iget-object v2, v2, Lzo;->d:Lvp;

    .line 35
    .line 36
    :try_start_0
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object v0

    .line 40
    check-cast v0, Landroid/hardware/camera2/CameraManager;

    .line 41
    .line 42
    invoke-static {v0, v3}, Lb7;->q(Landroid/hardware/camera2/CameraManager;Ljava/lang/String;)Z

    .line 43
    .line 44
    .line 45
    move-result v0

    .line 46
    invoke-static {v0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 47
    .line 48
    .line 49
    move-result-object v0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 50
    goto/16 :goto_2

    .line 51
    .line 52
    :catch_0
    move-exception v0

    .line 53
    instance-of v7, v0, Landroid/hardware/camera2/CameraAccessException;

    .line 54
    .line 55
    if-eqz v7, :cond_5

    .line 56
    .line 57
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 58
    .line 59
    .line 60
    move-result-object v7

    .line 61
    invoke-static {v8, v7, v4}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 62
    .line 63
    .line 64
    check-cast v0, Landroid/hardware/camera2/CameraAccessException;

    .line 65
    .line 66
    invoke-virtual {v0}, Landroid/hardware/camera2/CameraAccessException;->getReason()I

    .line 67
    .line 68
    .line 69
    move-result v7

    .line 70
    if-eq v7, v6, :cond_4

    .line 71
    .line 72
    if-eq v7, v10, :cond_3

    .line 73
    .line 74
    if-eq v7, v9, :cond_2

    .line 75
    .line 76
    if-eq v7, v11, :cond_1

    .line 77
    .line 78
    if-eq v7, v12, :cond_0

    .line 79
    .line 80
    new-instance v7, Ljava/lang/StringBuilder;

    .line 81
    .line 82
    invoke-direct {v7, v13}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 83
    .line 84
    .line 85
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 86
    .line 87
    .line 88
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 89
    .line 90
    .line 91
    move-result-object v0

    .line 92
    invoke-static {v4, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 93
    .line 94
    .line 95
    const/16 v0, 0xb

    .line 96
    .line 97
    goto :goto_0

    .line 98
    :cond_0
    move v0, v10

    .line 99
    goto :goto_0

    .line 100
    :cond_1
    move v0, v6

    .line 101
    goto :goto_0

    .line 102
    :cond_2
    const/4 v0, 0x0

    .line 103
    goto :goto_0

    .line 104
    :cond_3
    const/4 v0, 0x6

    .line 105
    goto :goto_0

    .line 106
    :cond_4
    move v0, v9

    .line 107
    :goto_0
    invoke-virtual {v2, v0, v3, v6}, Lvp;->a(ILjava/lang/String;Z)V

    .line 108
    .line 109
    .line 110
    :goto_1
    const/4 v0, 0x0

    .line 111
    goto :goto_2

    .line 112
    :cond_5
    instance-of v7, v0, Ljava/lang/IllegalArgumentException;

    .line 113
    .line 114
    if-nez v7, :cond_7

    .line 115
    .line 116
    instance-of v7, v0, Ljava/lang/SecurityException;

    .line 117
    .line 118
    if-nez v7, :cond_7

    .line 119
    .line 120
    instance-of v7, v0, Ljava/lang/UnsupportedOperationException;

    .line 121
    .line 122
    if-nez v7, :cond_7

    .line 123
    .line 124
    instance-of v7, v0, Ljava/lang/NullPointerException;

    .line 125
    .line 126
    if-nez v7, :cond_7

    .line 127
    .line 128
    instance-of v7, v0, Ljava/lang/IllegalStateException;

    .line 129
    .line 130
    if-eqz v7, :cond_6

    .line 131
    .line 132
    invoke-static {v4, v5}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 133
    .line 134
    .line 135
    goto :goto_1

    .line 136
    :cond_6
    throw v0

    .line 137
    :cond_7
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 138
    .line 139
    .line 140
    move-result-object v0

    .line 141
    invoke-static {v14, v0, v4}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 142
    .line 143
    .line 144
    const/4 v7, 0x0

    .line 145
    invoke-virtual {v2, v15, v3, v7}, Lvp;->a(ILjava/lang/String;Z)V

    .line 146
    .line 147
    .line 148
    goto :goto_1

    .line 149
    :goto_2
    sget-object v7, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 150
    .line 151
    invoke-static {v0, v7}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 152
    .line 153
    .line 154
    move-result v0

    .line 155
    if-eqz v0, :cond_10

    .line 156
    .line 157
    invoke-static {v3}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 158
    .line 159
    .line 160
    move-result-object v0

    .line 161
    const-string v7, "Initializing CameraDeviceSetup for "

    .line 162
    .line 163
    invoke-virtual {v7, v0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 164
    .line 165
    .line 166
    move-result-object v0

    .line 167
    invoke-static {v4, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 168
    .line 169
    .line 170
    :try_start_1
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 171
    .line 172
    .line 173
    move-result-object v0

    .line 174
    check-cast v0, Landroid/hardware/camera2/CameraManager;

    .line 175
    .line 176
    invoke-static {v0, v3}, Lb7;->c(Landroid/hardware/camera2/CameraManager;Ljava/lang/String;)Landroid/hardware/camera2/CameraDevice$CameraDeviceSetup;

    .line 177
    .line 178
    .line 179
    move-result-object v0
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 180
    goto/16 :goto_5

    .line 181
    .line 182
    :catch_1
    move-exception v0

    .line 183
    instance-of v1, v0, Landroid/hardware/camera2/CameraAccessException;

    .line 184
    .line 185
    if-eqz v1, :cond_d

    .line 186
    .line 187
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 188
    .line 189
    .line 190
    move-result-object v1

    .line 191
    invoke-static {v8, v1, v4}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 192
    .line 193
    .line 194
    check-cast v0, Landroid/hardware/camera2/CameraAccessException;

    .line 195
    .line 196
    invoke-virtual {v0}, Landroid/hardware/camera2/CameraAccessException;->getReason()I

    .line 197
    .line 198
    .line 199
    move-result v1

    .line 200
    if-eq v1, v6, :cond_c

    .line 201
    .line 202
    if-eq v1, v10, :cond_b

    .line 203
    .line 204
    if-eq v1, v9, :cond_a

    .line 205
    .line 206
    if-eq v1, v11, :cond_9

    .line 207
    .line 208
    if-eq v1, v12, :cond_8

    .line 209
    .line 210
    new-instance v1, Ljava/lang/StringBuilder;

    .line 211
    .line 212
    invoke-direct {v1, v13}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 213
    .line 214
    .line 215
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 216
    .line 217
    .line 218
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 219
    .line 220
    .line 221
    move-result-object v0

    .line 222
    invoke-static {v4, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 223
    .line 224
    .line 225
    const/16 v7, 0xb

    .line 226
    .line 227
    goto :goto_3

    .line 228
    :cond_8
    move v7, v10

    .line 229
    goto :goto_3

    .line 230
    :cond_9
    move v7, v6

    .line 231
    goto :goto_3

    .line 232
    :cond_a
    const/4 v7, 0x0

    .line 233
    goto :goto_3

    .line 234
    :cond_b
    const/4 v7, 0x6

    .line 235
    goto :goto_3

    .line 236
    :cond_c
    move v7, v9

    .line 237
    :goto_3
    invoke-virtual {v2, v7, v3, v6}, Lvp;->a(ILjava/lang/String;Z)V

    .line 238
    .line 239
    .line 240
    :goto_4
    const/4 v0, 0x0

    .line 241
    goto :goto_5

    .line 242
    :cond_d
    instance-of v1, v0, Ljava/lang/IllegalArgumentException;

    .line 243
    .line 244
    if-nez v1, :cond_f

    .line 245
    .line 246
    instance-of v1, v0, Ljava/lang/SecurityException;

    .line 247
    .line 248
    if-nez v1, :cond_f

    .line 249
    .line 250
    instance-of v1, v0, Ljava/lang/UnsupportedOperationException;

    .line 251
    .line 252
    if-nez v1, :cond_f

    .line 253
    .line 254
    instance-of v1, v0, Ljava/lang/NullPointerException;

    .line 255
    .line 256
    if-nez v1, :cond_f

    .line 257
    .line 258
    instance-of v1, v0, Ljava/lang/IllegalStateException;

    .line 259
    .line 260
    if-eqz v1, :cond_e

    .line 261
    .line 262
    invoke-static {v4, v5}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 263
    .line 264
    .line 265
    goto :goto_4

    .line 266
    :cond_e
    throw v0

    .line 267
    :cond_f
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 268
    .line 269
    .line 270
    move-result-object v0

    .line 271
    invoke-static {v14, v0, v4}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 272
    .line 273
    .line 274
    const/4 v7, 0x0

    .line 275
    invoke-virtual {v2, v15, v3, v7}, Lvp;->a(ILjava/lang/String;Z)V

    .line 276
    .line 277
    .line 278
    goto :goto_4

    .line 279
    :goto_5
    if-eqz v0, :cond_10

    .line 280
    .line 281
    new-instance v5, Lup;

    .line 282
    .line 283
    invoke-direct {v5, v0, v3, v2}, Lup;-><init>(Landroid/hardware/camera2/CameraDevice$CameraDeviceSetup;Ljava/lang/String;Lvp;)V

    .line 284
    .line 285
    .line 286
    goto :goto_6

    .line 287
    :cond_10
    const/4 v5, 0x0

    .line 288
    :goto_6
    return-object v5

    .line 289
    :pswitch_0
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 290
    .line 291
    .line 292
    invoke-static {v3}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 293
    .line 294
    .line 295
    move-result-object v0

    .line 296
    const-string v1, "Initializing CameraDeviceSetupCompat for "

    .line 297
    .line 298
    invoke-virtual {v1, v0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 299
    .line 300
    .line 301
    move-result-object v0

    .line 302
    invoke-static {v4, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 303
    .line 304
    .line 305
    iget-object v1, v2, Lzo;->d:Lvp;

    .line 306
    .line 307
    :try_start_2
    iget-object v0, v2, Lzo;->m:Lxt2;

    .line 308
    .line 309
    invoke-virtual {v0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 310
    .line 311
    .line 312
    move-result-object v0

    .line 313
    check-cast v0, Lyr;

    .line 314
    .line 315
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 316
    .line 317
    .line 318
    new-instance v2, Ljava/util/ArrayList;

    .line 319
    .line 320
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 321
    .line 322
    .line 323
    iget-object v7, v0, Lyr;->a:Lco;

    .line 324
    .line 325
    if-eqz v7, :cond_11

    .line 326
    .line 327
    new-instance v15, Lbo;

    .line 328
    .line 329
    iget-object v7, v7, Lco;->a:Landroid/hardware/camera2/CameraManager;

    .line 330
    .line 331
    invoke-direct {v15, v7, v3}, Lbo;-><init>(Landroid/hardware/camera2/CameraManager;Ljava/lang/String;)V

    .line 332
    .line 333
    .line 334
    invoke-virtual {v2, v15}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 335
    .line 336
    .line 337
    :cond_11
    iget-object v0, v0, Lyr;->b:Lco;
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_3

    .line 338
    .line 339
    if-eqz v0, :cond_12

    .line 340
    .line 341
    :try_start_3
    new-instance v7, Lbo;

    .line 342
    .line 343
    iget-object v0, v0, Lco;->a:Landroid/hardware/camera2/CameraManager;

    .line 344
    .line 345
    invoke-direct {v7, v0, v3}, Lbo;-><init>(Landroid/hardware/camera2/CameraManager;Ljava/lang/String;)V

    .line 346
    .line 347
    .line 348
    invoke-virtual {v2, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z
    :try_end_3
    .catch Ljava/lang/UnsupportedOperationException; {:try_start_3 .. :try_end_3} :catch_2
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_3

    .line 349
    .line 350
    .line 351
    :catch_2
    :cond_12
    :try_start_4
    new-instance v0, Ld4;

    .line 352
    .line 353
    invoke-direct {v0, v2}, Ld4;-><init>(Ljava/util/ArrayList;)V
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_3

    .line 354
    .line 355
    .line 356
    move-object v5, v0

    .line 357
    goto/16 :goto_9

    .line 358
    .line 359
    :catch_3
    move-exception v0

    .line 360
    instance-of v2, v0, Landroid/hardware/camera2/CameraAccessException;

    .line 361
    .line 362
    if-eqz v2, :cond_18

    .line 363
    .line 364
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 365
    .line 366
    .line 367
    move-result-object v2

    .line 368
    invoke-static {v8, v2, v4}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 369
    .line 370
    .line 371
    check-cast v0, Landroid/hardware/camera2/CameraAccessException;

    .line 372
    .line 373
    invoke-virtual {v0}, Landroid/hardware/camera2/CameraAccessException;->getReason()I

    .line 374
    .line 375
    .line 376
    move-result v2

    .line 377
    if-eq v2, v6, :cond_17

    .line 378
    .line 379
    if-eq v2, v10, :cond_16

    .line 380
    .line 381
    if-eq v2, v9, :cond_15

    .line 382
    .line 383
    if-eq v2, v11, :cond_14

    .line 384
    .line 385
    if-eq v2, v12, :cond_13

    .line 386
    .line 387
    new-instance v2, Ljava/lang/StringBuilder;

    .line 388
    .line 389
    invoke-direct {v2, v13}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 390
    .line 391
    .line 392
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 393
    .line 394
    .line 395
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 396
    .line 397
    .line 398
    move-result-object v0

    .line 399
    invoke-static {v4, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 400
    .line 401
    .line 402
    const/16 v7, 0xb

    .line 403
    .line 404
    goto :goto_7

    .line 405
    :cond_13
    move v7, v10

    .line 406
    goto :goto_7

    .line 407
    :cond_14
    move v7, v6

    .line 408
    goto :goto_7

    .line 409
    :cond_15
    const/4 v7, 0x0

    .line 410
    goto :goto_7

    .line 411
    :cond_16
    const/4 v7, 0x6

    .line 412
    goto :goto_7

    .line 413
    :cond_17
    move v7, v9

    .line 414
    :goto_7
    invoke-virtual {v1, v7, v3, v6}, Lvp;->a(ILjava/lang/String;Z)V

    .line 415
    .line 416
    .line 417
    :goto_8
    const/4 v5, 0x0

    .line 418
    goto :goto_9

    .line 419
    :cond_18
    instance-of v2, v0, Ljava/lang/IllegalArgumentException;

    .line 420
    .line 421
    if-nez v2, :cond_1a

    .line 422
    .line 423
    instance-of v2, v0, Ljava/lang/SecurityException;

    .line 424
    .line 425
    if-nez v2, :cond_1a

    .line 426
    .line 427
    instance-of v2, v0, Ljava/lang/UnsupportedOperationException;

    .line 428
    .line 429
    if-nez v2, :cond_1a

    .line 430
    .line 431
    instance-of v2, v0, Ljava/lang/NullPointerException;

    .line 432
    .line 433
    if-nez v2, :cond_1a

    .line 434
    .line 435
    instance-of v1, v0, Ljava/lang/IllegalStateException;

    .line 436
    .line 437
    if-eqz v1, :cond_19

    .line 438
    .line 439
    invoke-static {v4, v5}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 440
    .line 441
    .line 442
    goto :goto_8

    .line 443
    :cond_19
    throw v0

    .line 444
    :cond_1a
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 445
    .line 446
    .line 447
    move-result-object v0

    .line 448
    invoke-static {v14, v0, v4}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 449
    .line 450
    .line 451
    const/16 v2, 0x9

    .line 452
    .line 453
    const/4 v7, 0x0

    .line 454
    invoke-virtual {v1, v2, v3, v7}, Lvp;->a(ILjava/lang/String;Z)V

    .line 455
    .line 456
    .line 457
    goto :goto_8

    .line 458
    :goto_9
    return-object v5

    .line 459
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
