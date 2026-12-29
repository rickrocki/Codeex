.class public final Lcom/dsh/mobile/QrEncodeModule;
.super Lcom/facebook/react/bridge/ReactContextBaseJavaModule;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final executor:Ljava/util/concurrent/ExecutorService;

.field private final reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactContextBaseJavaModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/dsh/mobile/QrEncodeModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 8
    .line 9
    invoke-static {}, Ljava/util/concurrent/Executors;->newSingleThreadExecutor()Ljava/util/concurrent/ExecutorService;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    iput-object p1, p0, Lcom/dsh/mobile/QrEncodeModule;->executor:Ljava/util/concurrent/ExecutorService;

    .line 14
    .line 15
    return-void
.end method

.method public static synthetic a(Lcom/dsh/mobile/QrEncodeModule;Ljava/lang/String;ILcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/dsh/mobile/QrEncodeModule;->encodeQr$lambda$0(Lcom/dsh/mobile/QrEncodeModule;Ljava/lang/String;ILcom/facebook/react/bridge/Promise;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic b(Lcom/facebook/react/bridge/Promise;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/QrEncodeModule;->encodeQr$lambda$0$1(Lcom/facebook/react/bridge/Promise;Ljava/lang/String;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic c(Lcom/facebook/react/bridge/Promise;Ljava/lang/Exception;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/QrEncodeModule;->encodeQr$lambda$0$0(Lcom/facebook/react/bridge/Promise;Ljava/lang/Exception;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final encodeQr$lambda$0(Lcom/dsh/mobile/QrEncodeModule;Ljava/lang/String;ILcom/facebook/react/bridge/Promise;)V
    .locals 1

    .line 1
    :try_start_0
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/QrEncodeModule;->encodeToPngBase64(Ljava/lang/String;I)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 5
    iget-object p0, p0, Lcom/dsh/mobile/QrEncodeModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 6
    .line 7
    new-instance p2, Lt72;

    .line 8
    .line 9
    const/4 v0, 0x0

    .line 10
    invoke-direct {p2, p3, p1, v0}, Lt72;-><init>(Lcom/facebook/react/bridge/Promise;Ljava/lang/String;B)V

    .line 11
    .line 12
    .line 13
    invoke-virtual {p0, p2}, Lcom/facebook/react/bridge/ReactContext;->runOnUiQueueThread(Ljava/lang/Runnable;)V

    .line 14
    .line 15
    .line 16
    return-void

    .line 17
    :catch_0
    move-exception p1

    .line 18
    iget-object p0, p0, Lcom/dsh/mobile/QrEncodeModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 19
    .line 20
    new-instance p2, Lc62;

    .line 21
    .line 22
    const/4 v0, 0x5

    .line 23
    invoke-direct {p2, p3, p1, v0}, Lc62;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 24
    .line 25
    .line 26
    invoke-virtual {p0, p2}, Lcom/facebook/react/bridge/ReactContext;->runOnUiQueueThread(Ljava/lang/Runnable;)V

    .line 27
    .line 28
    .line 29
    return-void
.end method

.method private static final encodeQr$lambda$0$0(Lcom/facebook/react/bridge/Promise;Ljava/lang/Exception;)V
    .locals 2

    .line 1
    const-string v0, "qr_encode_failed"

    .line 2
    .line 3
    const-string v1, "\u4e8c\u7ef4\u7801\u6ca1\u80fd\u751f\u6210\uff0c\u8bf7\u91cd\u8bd5"

    .line 4
    .line 5
    invoke-interface {p0, v0, v1, p1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method private static final encodeQr$lambda$0$1(Lcom/facebook/react/bridge/Promise;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-interface {p0, p1}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final encodeToPngBase64(Ljava/lang/String;I)Ljava/lang/String;
    .locals 41

    .line 1
    move-object/from16 v0, p1

    .line 2
    .line 3
    new-instance v2, Li12;

    .line 4
    .line 5
    sget-object v3, Lal0;->X:Lal0;

    .line 6
    .line 7
    const-string v4, "UTF-8"

    .line 8
    .line 9
    invoke-direct {v2, v3, v4}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 10
    .line 11
    .line 12
    new-instance v4, Li12;

    .line 13
    .line 14
    sget-object v5, Lal0;->W:Lal0;

    .line 15
    .line 16
    sget-object v6, Lkn0;->Y:Lkn0;

    .line 17
    .line 18
    invoke-direct {v4, v5, v6}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 19
    .line 20
    .line 21
    const/4 v6, 0x4

    .line 22
    invoke-static {v6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 23
    .line 24
    .line 25
    move-result-object v7

    .line 26
    new-instance v8, Li12;

    .line 27
    .line 28
    sget-object v9, Lal0;->Y:Lal0;

    .line 29
    .line 30
    invoke-direct {v8, v9, v7}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 31
    .line 32
    .line 33
    filled-new-array {v2, v4, v8}, [Li12;

    .line 34
    .line 35
    .line 36
    move-result-object v2

    .line 37
    invoke-static {v2}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 38
    .line 39
    .line 40
    move-result-object v2

    .line 41
    invoke-virtual {v0}, Ljava/lang/String;->isEmpty()Z

    .line 42
    .line 43
    .line 44
    move-result v4

    .line 45
    if-nez v4, :cond_78

    .line 46
    .line 47
    if-ltz p2, :cond_77

    .line 48
    .line 49
    if-ltz p2, :cond_77

    .line 50
    .line 51
    invoke-interface {v2, v5}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 52
    .line 53
    .line 54
    move-result v4

    .line 55
    if-eqz v4, :cond_0

    .line 56
    .line 57
    invoke-interface {v2, v5}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 58
    .line 59
    .line 60
    move-result-object v4

    .line 61
    invoke-virtual {v4}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 62
    .line 63
    .line 64
    move-result-object v4

    .line 65
    invoke-static {v4}, Lkn0;->valueOf(Ljava/lang/String;)Lkn0;

    .line 66
    .line 67
    .line 68
    move-result-object v4

    .line 69
    goto :goto_0

    .line 70
    :cond_0
    sget-object v4, Lkn0;->X:Lkn0;

    .line 71
    .line 72
    :goto_0
    invoke-interface {v2, v9}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 73
    .line 74
    .line 75
    move-result v5

    .line 76
    if-eqz v5, :cond_1

    .line 77
    .line 78
    invoke-interface {v2, v9}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 79
    .line 80
    .line 81
    move-result-object v5

    .line 82
    invoke-virtual {v5}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 83
    .line 84
    .line 85
    move-result-object v5

    .line 86
    invoke-static {v5}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I

    .line 87
    .line 88
    .line 89
    move-result v5

    .line 90
    goto :goto_1

    .line 91
    :cond_1
    move v5, v6

    .line 92
    :goto_1
    sget-object v8, Lhl0;->b:Ljava/nio/charset/Charset;

    .line 93
    .line 94
    sget-object v9, Lal0;->c0:Lal0;

    .line 95
    .line 96
    invoke-interface {v2, v9}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 97
    .line 98
    .line 99
    move-result v10

    .line 100
    const/4 v11, 0x1

    .line 101
    const/4 v12, 0x0

    .line 102
    if-eqz v10, :cond_2

    .line 103
    .line 104
    invoke-interface {v2, v9}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 105
    .line 106
    .line 107
    move-result-object v9

    .line 108
    invoke-virtual {v9}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 109
    .line 110
    .line 111
    move-result-object v9

    .line 112
    invoke-static {v9}, Ljava/lang/Boolean;->parseBoolean(Ljava/lang/String;)Z

    .line 113
    .line 114
    .line 115
    move-result v9

    .line 116
    if-eqz v9, :cond_2

    .line 117
    .line 118
    move v9, v11

    .line 119
    goto :goto_2

    .line 120
    :cond_2
    move v9, v12

    .line 121
    :goto_2
    sget-object v10, Lal0;->b0:Lal0;

    .line 122
    .line 123
    invoke-interface {v2, v10}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 124
    .line 125
    .line 126
    move-result v13

    .line 127
    if-eqz v13, :cond_3

    .line 128
    .line 129
    invoke-interface {v2, v10}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 130
    .line 131
    .line 132
    move-result-object v10

    .line 133
    invoke-virtual {v10}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 134
    .line 135
    .line 136
    move-result-object v10

    .line 137
    invoke-static {v10}, Ljava/lang/Boolean;->parseBoolean(Ljava/lang/String;)Z

    .line 138
    .line 139
    .line 140
    move-result v10

    .line 141
    if-eqz v10, :cond_3

    .line 142
    .line 143
    move v10, v11

    .line 144
    goto :goto_3

    .line 145
    :cond_3
    move v10, v12

    .line 146
    :goto_3
    invoke-interface {v2, v3}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 147
    .line 148
    .line 149
    move-result v13

    .line 150
    if-eqz v13, :cond_4

    .line 151
    .line 152
    :try_start_0
    invoke-interface {v2, v3}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 153
    .line 154
    .line 155
    move-result-object v3

    .line 156
    invoke-virtual {v3}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 157
    .line 158
    .line 159
    move-result-object v3

    .line 160
    invoke-static {v3}, Ljava/nio/charset/Charset;->forName(Ljava/lang/String;)Ljava/nio/charset/Charset;

    .line 161
    .line 162
    .line 163
    move-result-object v3
    :try_end_0
    .catch Ljava/nio/charset/UnsupportedCharsetException; {:try_start_0 .. :try_end_0} :catch_0

    .line 164
    goto :goto_4

    .line 165
    :catch_0
    :cond_4
    move-object v3, v8

    .line 166
    :goto_4
    const/16 p0, 0x0

    .line 167
    .line 168
    const v16, 0x7fffffff

    .line 169
    .line 170
    .line 171
    const/16 v17, 0x2

    .line 172
    .line 173
    if-eqz v10, :cond_d

    .line 174
    .line 175
    invoke-virtual {v3, v8}, Ljava/nio/charset/Charset;->equals(Ljava/lang/Object;)Z

    .line 176
    .line 177
    .line 178
    move-result v8

    .line 179
    if-eqz v8, :cond_5

    .line 180
    .line 181
    move-object/from16 v3, p0

    .line 182
    .line 183
    :cond_5
    new-instance v8, Lsf0;

    .line 184
    .line 185
    invoke-direct {v8}, Ljava/lang/Object;-><init>()V

    .line 186
    .line 187
    .line 188
    iput-object v0, v8, Lsf0;->b:Ljava/lang/Object;

    .line 189
    .line 190
    iput-boolean v9, v8, Lsf0;->a:Z

    .line 191
    .line 192
    new-instance v9, Loj0;

    .line 193
    .line 194
    invoke-direct {v9, v0, v3}, Loj0;-><init>(Ljava/lang/String;Ljava/nio/charset/Charset;)V

    .line 195
    .line 196
    .line 197
    iput-object v9, v8, Lsf0;->c:Ljava/lang/Object;

    .line 198
    .line 199
    iput-object v4, v8, Lsf0;->d:Ljava/lang/Object;

    .line 200
    .line 201
    iget-object v0, v8, Lsf0;->d:Ljava/lang/Object;

    .line 202
    .line 203
    check-cast v0, Lkn0;

    .line 204
    .line 205
    invoke-static {v11}, Lsf0;->h(I)Lv43;

    .line 206
    .line 207
    .line 208
    move-result-object v3

    .line 209
    invoke-static/range {v17 .. v17}, Lsf0;->h(I)Lv43;

    .line 210
    .line 211
    .line 212
    move-result-object v9

    .line 213
    const/4 v10, 0x3

    .line 214
    invoke-static {v10}, Lsf0;->h(I)Lv43;

    .line 215
    .line 216
    .line 217
    move-result-object v13

    .line 218
    filled-new-array {v3, v9, v13}, [Lv43;

    .line 219
    .line 220
    .line 221
    move-result-object v3

    .line 222
    aget-object v9, v3, v12

    .line 223
    .line 224
    invoke-virtual {v8, v9}, Lsf0;->g(Lv43;)Lag3;

    .line 225
    .line 226
    .line 227
    move-result-object v9

    .line 228
    aget-object v13, v3, v11

    .line 229
    .line 230
    invoke-virtual {v8, v13}, Lsf0;->g(Lv43;)Lag3;

    .line 231
    .line 232
    .line 233
    move-result-object v13

    .line 234
    move/from16 v18, v11

    .line 235
    .line 236
    aget-object v11, v3, v17

    .line 237
    .line 238
    invoke-virtual {v8, v11}, Lsf0;->g(Lv43;)Lag3;

    .line 239
    .line 240
    .line 241
    move-result-object v8

    .line 242
    filled-new-array {v9, v13, v8}, [Lag3;

    .line 243
    .line 244
    .line 245
    move-result-object v8

    .line 246
    move v9, v12

    .line 247
    move/from16 v13, v16

    .line 248
    .line 249
    const/4 v11, -0x1

    .line 250
    :goto_5
    if-ge v9, v10, :cond_7

    .line 251
    .line 252
    aget-object v10, v8, v9

    .line 253
    .line 254
    move/from16 v19, v12

    .line 255
    .line 256
    iget-object v12, v10, Lag3;->Y:Ljava/lang/Object;

    .line 257
    .line 258
    check-cast v12, Lv43;

    .line 259
    .line 260
    invoke-virtual {v10, v12}, Lag3;->N(Lv43;)I

    .line 261
    .line 262
    .line 263
    move-result v10

    .line 264
    aget-object v12, v3, v9

    .line 265
    .line 266
    invoke-static {v10, v12, v0}, Lhl0;->c(ILv43;Lkn0;)Z

    .line 267
    .line 268
    .line 269
    move-result v12

    .line 270
    if-eqz v12, :cond_6

    .line 271
    .line 272
    if-ge v10, v13, :cond_6

    .line 273
    .line 274
    move v11, v9

    .line 275
    move v13, v10

    .line 276
    :cond_6
    add-int/lit8 v9, v9, 0x1

    .line 277
    .line 278
    move/from16 v12, v19

    .line 279
    .line 280
    const/4 v10, 0x3

    .line 281
    goto :goto_5

    .line 282
    :cond_7
    move/from16 v19, v12

    .line 283
    .line 284
    if-ltz v11, :cond_c

    .line 285
    .line 286
    aget-object v0, v8, v11

    .line 287
    .line 288
    new-instance v3, Lzi;

    .line 289
    .line 290
    invoke-direct {v3}, Lzi;-><init>()V

    .line 291
    .line 292
    .line 293
    iget-object v8, v0, Lag3;->X:Ljava/lang/Object;

    .line 294
    .line 295
    check-cast v8, Ljava/util/ArrayList;

    .line 296
    .line 297
    invoke-virtual {v8}, Ljava/util/ArrayList;->size()I

    .line 298
    .line 299
    .line 300
    move-result v9

    .line 301
    move/from16 v10, v19

    .line 302
    .line 303
    :goto_6
    if-ge v10, v9, :cond_b

    .line 304
    .line 305
    invoke-virtual {v8, v10}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 306
    .line 307
    .line 308
    move-result-object v11

    .line 309
    add-int/lit8 v10, v10, 0x1

    .line 310
    .line 311
    check-cast v11, Lys1;

    .line 312
    .line 313
    iget v12, v11, Lys1;->c:I

    .line 314
    .line 315
    iget-object v13, v11, Lys1;->e:Lag3;

    .line 316
    .line 317
    iget-object v7, v13, Lag3;->Z:Ljava/lang/Object;

    .line 318
    .line 319
    check-cast v7, Lsf0;

    .line 320
    .line 321
    iget-object v15, v11, Lys1;->a:Ldt1;

    .line 322
    .line 323
    iget-byte v14, v15, Ldt1;->X:B

    .line 324
    .line 325
    invoke-virtual {v3, v14, v6}, Lzi;->b(II)V

    .line 326
    .line 327
    .line 328
    iget v14, v11, Lys1;->d:I

    .line 329
    .line 330
    if-lez v14, :cond_8

    .line 331
    .line 332
    invoke-virtual {v11}, Lys1;->a()I

    .line 333
    .line 334
    .line 335
    move-result v6

    .line 336
    iget-object v13, v13, Lag3;->Y:Ljava/lang/Object;

    .line 337
    .line 338
    check-cast v13, Lv43;

    .line 339
    .line 340
    invoke-virtual {v15, v13}, Ldt1;->a(Lv43;)I

    .line 341
    .line 342
    .line 343
    move-result v13

    .line 344
    invoke-virtual {v3, v6, v13}, Lzi;->b(II)V

    .line 345
    .line 346
    .line 347
    :cond_8
    sget-object v6, Ldt1;->b0:Ldt1;

    .line 348
    .line 349
    if-ne v15, v6, :cond_9

    .line 350
    .line 351
    iget-object v6, v7, Lsf0;->c:Ljava/lang/Object;

    .line 352
    .line 353
    check-cast v6, Loj0;

    .line 354
    .line 355
    iget-object v6, v6, Loj0;->a:[Ljava/nio/charset/CharsetEncoder;

    .line 356
    .line 357
    aget-object v6, v6, v12

    .line 358
    .line 359
    invoke-virtual {v6}, Ljava/nio/charset/CharsetEncoder;->charset()Ljava/nio/charset/Charset;

    .line 360
    .line 361
    .line 362
    move-result-object v6

    .line 363
    sget-object v7, Lq00;->Z:Ljava/util/HashMap;

    .line 364
    .line 365
    invoke-virtual {v6}, Ljava/nio/charset/Charset;->name()Ljava/lang/String;

    .line 366
    .line 367
    .line 368
    move-result-object v6

    .line 369
    invoke-virtual {v7, v6}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 370
    .line 371
    .line 372
    move-result-object v6

    .line 373
    check-cast v6, Lq00;

    .line 374
    .line 375
    iget-object v6, v6, Lq00;->W:[I

    .line 376
    .line 377
    aget v6, v6, v19

    .line 378
    .line 379
    const/16 v7, 0x8

    .line 380
    .line 381
    invoke-virtual {v3, v6, v7}, Lzi;->b(II)V

    .line 382
    .line 383
    .line 384
    goto :goto_7

    .line 385
    :cond_9
    if-lez v14, :cond_a

    .line 386
    .line 387
    iget-object v6, v7, Lsf0;->b:Ljava/lang/Object;

    .line 388
    .line 389
    check-cast v6, Ljava/lang/String;

    .line 390
    .line 391
    iget v11, v11, Lys1;->b:I

    .line 392
    .line 393
    add-int/2addr v14, v11

    .line 394
    invoke-virtual {v6, v11, v14}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 395
    .line 396
    .line 397
    move-result-object v6

    .line 398
    iget-object v7, v7, Lsf0;->c:Ljava/lang/Object;

    .line 399
    .line 400
    check-cast v7, Loj0;

    .line 401
    .line 402
    iget-object v7, v7, Loj0;->a:[Ljava/nio/charset/CharsetEncoder;

    .line 403
    .line 404
    aget-object v7, v7, v12

    .line 405
    .line 406
    invoke-virtual {v7}, Ljava/nio/charset/CharsetEncoder;->charset()Ljava/nio/charset/Charset;

    .line 407
    .line 408
    .line 409
    move-result-object v7

    .line 410
    invoke-static {v6, v15, v3, v7}, Lhl0;->a(Ljava/lang/String;Ldt1;Lzi;Ljava/nio/charset/Charset;)V

    .line 411
    .line 412
    .line 413
    :cond_a
    :goto_7
    const/4 v6, 0x4

    .line 414
    goto :goto_6

    .line 415
    :cond_b
    iget-object v0, v0, Lag3;->Y:Ljava/lang/Object;

    .line 416
    .line 417
    check-cast v0, Lv43;

    .line 418
    .line 419
    goto/16 :goto_14

    .line 420
    .line 421
    :cond_c
    new-instance v0, Ljr;

    .line 422
    .line 423
    const-string v1, "Data too big for any version"

    .line 424
    .line 425
    const/16 v7, 0x8

    .line 426
    .line 427
    invoke-direct {v0, v1, v7}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 428
    .line 429
    .line 430
    throw v0

    .line 431
    :cond_d
    move/from16 v18, v11

    .line 432
    .line 433
    move/from16 v19, v12

    .line 434
    .line 435
    sget-object v6, Lqq2;->b:Ljava/nio/charset/Charset;

    .line 436
    .line 437
    sget-object v7, Ldt1;->a0:Ldt1;

    .line 438
    .line 439
    if-eqz v6, :cond_e

    .line 440
    .line 441
    invoke-virtual {v6, v3}, Ljava/nio/charset/Charset;->equals(Ljava/lang/Object;)Z

    .line 442
    .line 443
    .line 444
    move-result v6

    .line 445
    if-eqz v6, :cond_e

    .line 446
    .line 447
    invoke-static {v0}, Lhl0;->b(Ljava/lang/String;)Z

    .line 448
    .line 449
    .line 450
    move-result v6

    .line 451
    if-eqz v6, :cond_e

    .line 452
    .line 453
    sget-object v6, Ldt1;->c0:Ldt1;

    .line 454
    .line 455
    goto :goto_c

    .line 456
    :cond_e
    move/from16 v6, v19

    .line 457
    .line 458
    move v8, v6

    .line 459
    move v10, v8

    .line 460
    :goto_8
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 461
    .line 462
    .line 463
    move-result v11

    .line 464
    if-ge v10, v11, :cond_11

    .line 465
    .line 466
    invoke-virtual {v0, v10}, Ljava/lang/String;->charAt(I)C

    .line 467
    .line 468
    .line 469
    move-result v11

    .line 470
    const/16 v12, 0x30

    .line 471
    .line 472
    if-lt v11, v12, :cond_f

    .line 473
    .line 474
    const/16 v12, 0x39

    .line 475
    .line 476
    if-gt v11, v12, :cond_f

    .line 477
    .line 478
    move/from16 v8, v18

    .line 479
    .line 480
    goto :goto_b

    .line 481
    :cond_f
    sget-object v6, Lhl0;->a:[I

    .line 482
    .line 483
    const/16 v12, 0x60

    .line 484
    .line 485
    if-ge v11, v12, :cond_10

    .line 486
    .line 487
    aget v6, v6, v11

    .line 488
    .line 489
    :goto_9
    const/4 v11, -0x1

    .line 490
    goto :goto_a

    .line 491
    :cond_10
    const/4 v6, -0x1

    .line 492
    goto :goto_9

    .line 493
    :goto_a
    if-eq v6, v11, :cond_13

    .line 494
    .line 495
    move/from16 v6, v18

    .line 496
    .line 497
    :goto_b
    add-int/lit8 v10, v10, 0x1

    .line 498
    .line 499
    goto :goto_8

    .line 500
    :cond_11
    if-eqz v6, :cond_12

    .line 501
    .line 502
    sget-object v6, Ldt1;->Z:Ldt1;

    .line 503
    .line 504
    goto :goto_c

    .line 505
    :cond_12
    if-eqz v8, :cond_13

    .line 506
    .line 507
    sget-object v6, Ldt1;->Y:Ldt1;

    .line 508
    .line 509
    goto :goto_c

    .line 510
    :cond_13
    move-object v6, v7

    .line 511
    :goto_c
    new-instance v8, Lzi;

    .line 512
    .line 513
    invoke-direct {v8}, Lzi;-><init>()V

    .line 514
    .line 515
    .line 516
    if-ne v6, v7, :cond_14

    .line 517
    .line 518
    if-eqz v13, :cond_14

    .line 519
    .line 520
    sget-object v10, Lq00;->Z:Ljava/util/HashMap;

    .line 521
    .line 522
    invoke-virtual {v3}, Ljava/nio/charset/Charset;->name()Ljava/lang/String;

    .line 523
    .line 524
    .line 525
    move-result-object v11

    .line 526
    invoke-virtual {v10, v11}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 527
    .line 528
    .line 529
    move-result-object v10

    .line 530
    check-cast v10, Lq00;

    .line 531
    .line 532
    if-eqz v10, :cond_14

    .line 533
    .line 534
    const/4 v11, 0x4

    .line 535
    const/4 v12, 0x7

    .line 536
    invoke-virtual {v8, v12, v11}, Lzi;->b(II)V

    .line 537
    .line 538
    .line 539
    iget-object v10, v10, Lq00;->W:[I

    .line 540
    .line 541
    aget v10, v10, v19

    .line 542
    .line 543
    const/16 v12, 0x8

    .line 544
    .line 545
    invoke-virtual {v8, v10, v12}, Lzi;->b(II)V

    .line 546
    .line 547
    .line 548
    goto :goto_d

    .line 549
    :cond_14
    const/4 v11, 0x4

    .line 550
    :goto_d
    if-eqz v9, :cond_15

    .line 551
    .line 552
    const/4 v9, 0x5

    .line 553
    invoke-virtual {v8, v9, v11}, Lzi;->b(II)V

    .line 554
    .line 555
    .line 556
    :cond_15
    iget-byte v9, v6, Ldt1;->X:B

    .line 557
    .line 558
    invoke-virtual {v8, v9, v11}, Lzi;->b(II)V

    .line 559
    .line 560
    .line 561
    new-instance v9, Lzi;

    .line 562
    .line 563
    invoke-direct {v9}, Lzi;-><init>()V

    .line 564
    .line 565
    .line 566
    invoke-static {v0, v6, v9, v3}, Lhl0;->a(Ljava/lang/String;Ldt1;Lzi;Ljava/nio/charset/Charset;)V

    .line 567
    .line 568
    .line 569
    sget-object v3, Lal0;->Z:Lal0;

    .line 570
    .line 571
    invoke-interface {v2, v3}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 572
    .line 573
    .line 574
    move-result v10

    .line 575
    if-eqz v10, :cond_17

    .line 576
    .line 577
    invoke-interface {v2, v3}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 578
    .line 579
    .line 580
    move-result-object v3

    .line 581
    invoke-virtual {v3}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 582
    .line 583
    .line 584
    move-result-object v3

    .line 585
    invoke-static {v3}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I

    .line 586
    .line 587
    .line 588
    move-result v3

    .line 589
    invoke-static {v3}, Lv43;->a(I)Lv43;

    .line 590
    .line 591
    .line 592
    move-result-object v3

    .line 593
    iget v10, v8, Lzi;->X:I

    .line 594
    .line 595
    invoke-virtual {v6, v3}, Ldt1;->a(Lv43;)I

    .line 596
    .line 597
    .line 598
    move-result v11

    .line 599
    add-int/2addr v11, v10

    .line 600
    iget v10, v9, Lzi;->X:I

    .line 601
    .line 602
    add-int/2addr v11, v10

    .line 603
    invoke-static {v11, v3, v4}, Lhl0;->c(ILv43;Lkn0;)Z

    .line 604
    .line 605
    .line 606
    move-result v10

    .line 607
    if-eqz v10, :cond_16

    .line 608
    .line 609
    move-object v13, v3

    .line 610
    goto :goto_10

    .line 611
    :cond_16
    new-instance v0, Ljr;

    .line 612
    .line 613
    const-string v1, "Data too big for requested version"

    .line 614
    .line 615
    const/16 v7, 0x8

    .line 616
    .line 617
    invoke-direct {v0, v1, v7}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 618
    .line 619
    .line 620
    throw v0

    .line 621
    :cond_17
    invoke-static/range {v18 .. v18}, Lv43;->a(I)Lv43;

    .line 622
    .line 623
    .line 624
    move-result-object v3

    .line 625
    iget v10, v8, Lzi;->X:I

    .line 626
    .line 627
    invoke-virtual {v6, v3}, Ldt1;->a(Lv43;)I

    .line 628
    .line 629
    .line 630
    move-result v3

    .line 631
    add-int/2addr v3, v10

    .line 632
    iget v10, v9, Lzi;->X:I

    .line 633
    .line 634
    add-int/2addr v3, v10

    .line 635
    move/from16 v10, v18

    .line 636
    .line 637
    :goto_e
    const-string v11, "Data too big"

    .line 638
    .line 639
    const/16 v12, 0x28

    .line 640
    .line 641
    if-gt v10, v12, :cond_76

    .line 642
    .line 643
    invoke-static {v10}, Lv43;->a(I)Lv43;

    .line 644
    .line 645
    .line 646
    move-result-object v13

    .line 647
    invoke-static {v3, v13, v4}, Lhl0;->c(ILv43;Lkn0;)Z

    .line 648
    .line 649
    .line 650
    move-result v14

    .line 651
    if-eqz v14, :cond_75

    .line 652
    .line 653
    iget v3, v8, Lzi;->X:I

    .line 654
    .line 655
    invoke-virtual {v6, v13}, Ldt1;->a(Lv43;)I

    .line 656
    .line 657
    .line 658
    move-result v10

    .line 659
    add-int/2addr v10, v3

    .line 660
    iget v3, v9, Lzi;->X:I

    .line 661
    .line 662
    add-int/2addr v10, v3

    .line 663
    move/from16 v3, v18

    .line 664
    .line 665
    :goto_f
    if-gt v3, v12, :cond_74

    .line 666
    .line 667
    invoke-static {v3}, Lv43;->a(I)Lv43;

    .line 668
    .line 669
    .line 670
    move-result-object v13

    .line 671
    invoke-static {v10, v13, v4}, Lhl0;->c(ILv43;Lkn0;)Z

    .line 672
    .line 673
    .line 674
    move-result v14

    .line 675
    if-eqz v14, :cond_73

    .line 676
    .line 677
    :goto_10
    new-instance v3, Lzi;

    .line 678
    .line 679
    invoke-direct {v3}, Lzi;-><init>()V

    .line 680
    .line 681
    .line 682
    iget v10, v8, Lzi;->X:I

    .line 683
    .line 684
    invoke-virtual {v3, v10}, Lzi;->c(I)V

    .line 685
    .line 686
    .line 687
    move/from16 v11, v19

    .line 688
    .line 689
    :goto_11
    if-ge v11, v10, :cond_18

    .line 690
    .line 691
    invoke-virtual {v8, v11}, Lzi;->d(I)Z

    .line 692
    .line 693
    .line 694
    move-result v12

    .line 695
    invoke-virtual {v3, v12}, Lzi;->a(Z)V

    .line 696
    .line 697
    .line 698
    add-int/lit8 v11, v11, 0x1

    .line 699
    .line 700
    goto :goto_11

    .line 701
    :cond_18
    if-ne v6, v7, :cond_19

    .line 702
    .line 703
    invoke-virtual {v9}, Lzi;->e()I

    .line 704
    .line 705
    .line 706
    move-result v0

    .line 707
    goto :goto_12

    .line 708
    :cond_19
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 709
    .line 710
    .line 711
    move-result v0

    .line 712
    :goto_12
    invoke-virtual {v6, v13}, Ldt1;->a(Lv43;)I

    .line 713
    .line 714
    .line 715
    move-result v6

    .line 716
    shl-int v11, v18, v6

    .line 717
    .line 718
    if-ge v0, v11, :cond_72

    .line 719
    .line 720
    invoke-virtual {v3, v0, v6}, Lzi;->b(II)V

    .line 721
    .line 722
    .line 723
    iget v0, v9, Lzi;->X:I

    .line 724
    .line 725
    iget v6, v3, Lzi;->X:I

    .line 726
    .line 727
    add-int/2addr v6, v0

    .line 728
    invoke-virtual {v3, v6}, Lzi;->c(I)V

    .line 729
    .line 730
    .line 731
    move/from16 v6, v19

    .line 732
    .line 733
    :goto_13
    if-ge v6, v0, :cond_1a

    .line 734
    .line 735
    invoke-virtual {v9, v6}, Lzi;->d(I)Z

    .line 736
    .line 737
    .line 738
    move-result v7

    .line 739
    invoke-virtual {v3, v7}, Lzi;->a(Z)V

    .line 740
    .line 741
    .line 742
    add-int/lit8 v6, v6, 0x1

    .line 743
    .line 744
    goto :goto_13

    .line 745
    :cond_1a
    move-object v0, v13

    .line 746
    :goto_14
    iget-object v6, v0, Lv43;->b:[Lg90;

    .line 747
    .line 748
    invoke-virtual {v4}, Ljava/lang/Enum;->ordinal()I

    .line 749
    .line 750
    .line 751
    move-result v7

    .line 752
    aget-object v6, v6, v7

    .line 753
    .line 754
    iget v7, v0, Lv43;->c:I

    .line 755
    .line 756
    iget-byte v8, v6, Lg90;->X:B

    .line 757
    .line 758
    iget-object v6, v6, Lg90;->Y:Ljava/lang/Object;

    .line 759
    .line 760
    check-cast v6, [Lu43;

    .line 761
    .line 762
    array-length v9, v6

    .line 763
    move/from16 v10, v19

    .line 764
    .line 765
    move v11, v10

    .line 766
    :goto_15
    if-ge v10, v9, :cond_1b

    .line 767
    .line 768
    aget-object v12, v6, v10

    .line 769
    .line 770
    iget-byte v12, v12, Lu43;->a:B

    .line 771
    .line 772
    add-int/2addr v11, v12

    .line 773
    add-int/lit8 v10, v10, 0x1

    .line 774
    .line 775
    goto :goto_15

    .line 776
    :cond_1b
    mul-int/2addr v11, v8

    .line 777
    sub-int v8, v7, v11

    .line 778
    .line 779
    shl-int/lit8 v9, v8, 0x3

    .line 780
    .line 781
    iget v10, v3, Lzi;->X:I

    .line 782
    .line 783
    if-gt v10, v9, :cond_71

    .line 784
    .line 785
    move/from16 v10, v19

    .line 786
    .line 787
    const/4 v13, 0x4

    .line 788
    :goto_16
    if-ge v10, v13, :cond_1c

    .line 789
    .line 790
    iget v11, v3, Lzi;->X:I

    .line 791
    .line 792
    if-ge v11, v9, :cond_1c

    .line 793
    .line 794
    move/from16 v11, v19

    .line 795
    .line 796
    invoke-virtual {v3, v11}, Lzi;->a(Z)V

    .line 797
    .line 798
    .line 799
    add-int/lit8 v10, v10, 0x1

    .line 800
    .line 801
    goto :goto_16

    .line 802
    :cond_1c
    move/from16 v11, v19

    .line 803
    .line 804
    iget v10, v3, Lzi;->X:I

    .line 805
    .line 806
    const/16 v20, 0x7

    .line 807
    .line 808
    and-int/lit8 v10, v10, 0x7

    .line 809
    .line 810
    if-lez v10, :cond_1d

    .line 811
    .line 812
    :goto_17
    const/16 v12, 0x8

    .line 813
    .line 814
    if-ge v10, v12, :cond_1d

    .line 815
    .line 816
    invoke-virtual {v3, v11}, Lzi;->a(Z)V

    .line 817
    .line 818
    .line 819
    add-int/lit8 v10, v10, 0x1

    .line 820
    .line 821
    const/4 v11, 0x0

    .line 822
    goto :goto_17

    .line 823
    :cond_1d
    invoke-virtual {v3}, Lzi;->e()I

    .line 824
    .line 825
    .line 826
    move-result v10

    .line 827
    sub-int v10, v8, v10

    .line 828
    .line 829
    const/4 v11, 0x0

    .line 830
    :goto_18
    if-ge v11, v10, :cond_1f

    .line 831
    .line 832
    and-int/lit8 v13, v11, 0x1

    .line 833
    .line 834
    if-nez v13, :cond_1e

    .line 835
    .line 836
    const/16 v12, 0xec

    .line 837
    .line 838
    :goto_19
    const/16 v13, 0x8

    .line 839
    .line 840
    goto :goto_1a

    .line 841
    :cond_1e
    const/16 v12, 0x11

    .line 842
    .line 843
    goto :goto_19

    .line 844
    :goto_1a
    invoke-virtual {v3, v12, v13}, Lzi;->b(II)V

    .line 845
    .line 846
    .line 847
    add-int/lit8 v11, v11, 0x1

    .line 848
    .line 849
    goto :goto_18

    .line 850
    :cond_1f
    iget v10, v3, Lzi;->X:I

    .line 851
    .line 852
    if-ne v10, v9, :cond_70

    .line 853
    .line 854
    array-length v9, v6

    .line 855
    const/4 v10, 0x0

    .line 856
    const/4 v11, 0x0

    .line 857
    :goto_1b
    if-ge v10, v9, :cond_20

    .line 858
    .line 859
    aget-object v13, v6, v10

    .line 860
    .line 861
    iget-byte v13, v13, Lu43;->a:B

    .line 862
    .line 863
    add-int/2addr v11, v13

    .line 864
    add-int/lit8 v10, v10, 0x1

    .line 865
    .line 866
    goto :goto_1b

    .line 867
    :cond_20
    invoke-virtual {v3}, Lzi;->e()I

    .line 868
    .line 869
    .line 870
    move-result v6

    .line 871
    if-ne v6, v8, :cond_6f

    .line 872
    .line 873
    new-instance v6, Ljava/util/ArrayList;

    .line 874
    .line 875
    invoke-direct {v6, v11}, Ljava/util/ArrayList;-><init>(I)V

    .line 876
    .line 877
    .line 878
    const/4 v9, 0x0

    .line 879
    const/4 v10, 0x0

    .line 880
    const/4 v13, 0x0

    .line 881
    const/4 v14, 0x0

    .line 882
    :goto_1c
    if-ge v9, v11, :cond_46

    .line 883
    .line 884
    move/from16 v15, v18

    .line 885
    .line 886
    new-array v12, v15, [I

    .line 887
    .line 888
    move/from16 v22, v5

    .line 889
    .line 890
    new-array v5, v15, [I

    .line 891
    .line 892
    if-ge v9, v11, :cond_45

    .line 893
    .line 894
    rem-int v15, v7, v11

    .line 895
    .line 896
    move-object/from16 v20, v5

    .line 897
    .line 898
    sub-int v5, v11, v15

    .line 899
    .line 900
    div-int v23, v7, v11

    .line 901
    .line 902
    add-int/lit8 v24, v23, 0x1

    .line 903
    .line 904
    div-int v25, v8, v11

    .line 905
    .line 906
    add-int/lit8 v26, v25, 0x1

    .line 907
    .line 908
    move-object/from16 v27, v12

    .line 909
    .line 910
    sub-int v12, v23, v25

    .line 911
    .line 912
    move/from16 v23, v15

    .line 913
    .line 914
    sub-int v15, v24, v26

    .line 915
    .line 916
    if-ne v12, v15, :cond_44

    .line 917
    .line 918
    move/from16 v24, v12

    .line 919
    .line 920
    add-int v12, v5, v23

    .line 921
    .line 922
    if-ne v11, v12, :cond_43

    .line 923
    .line 924
    add-int v12, v25, v24

    .line 925
    .line 926
    mul-int/2addr v12, v5

    .line 927
    add-int v28, v26, v15

    .line 928
    .line 929
    mul-int v28, v28, v23

    .line 930
    .line 931
    add-int v12, v28, v12

    .line 932
    .line 933
    if-ne v7, v12, :cond_42

    .line 934
    .line 935
    const/16 v19, 0x0

    .line 936
    .line 937
    if-ge v9, v5, :cond_21

    .line 938
    .line 939
    aput v25, v27, v19

    .line 940
    .line 941
    aput v24, v20, v19

    .line 942
    .line 943
    goto :goto_1d

    .line 944
    :cond_21
    aput v26, v27, v19

    .line 945
    .line 946
    aput v15, v20, v19

    .line 947
    .line 948
    :goto_1d
    aget v5, v27, v19

    .line 949
    .line 950
    new-array v12, v5, [B

    .line 951
    .line 952
    shl-int/lit8 v15, v10, 0x3

    .line 953
    .line 954
    move/from16 v23, v9

    .line 955
    .line 956
    const/4 v9, 0x0

    .line 957
    :goto_1e
    if-ge v9, v5, :cond_24

    .line 958
    .line 959
    move/from16 v24, v9

    .line 960
    .line 961
    move/from16 v25, v11

    .line 962
    .line 963
    const/4 v9, 0x0

    .line 964
    const/4 v11, 0x0

    .line 965
    :goto_1f
    const/16 v1, 0x8

    .line 966
    .line 967
    if-ge v9, v1, :cond_23

    .line 968
    .line 969
    invoke-virtual {v3, v15}, Lzi;->d(I)Z

    .line 970
    .line 971
    .line 972
    move-result v1

    .line 973
    if-eqz v1, :cond_22

    .line 974
    .line 975
    rsub-int/lit8 v1, v9, 0x7

    .line 976
    .line 977
    const/16 v18, 0x1

    .line 978
    .line 979
    shl-int v1, v18, v1

    .line 980
    .line 981
    or-int/2addr v11, v1

    .line 982
    :cond_22
    add-int/lit8 v15, v15, 0x1

    .line 983
    .line 984
    add-int/lit8 v9, v9, 0x1

    .line 985
    .line 986
    goto :goto_1f

    .line 987
    :cond_23
    int-to-byte v1, v11

    .line 988
    aput-byte v1, v12, v24

    .line 989
    .line 990
    add-int/lit8 v9, v24, 0x1

    .line 991
    .line 992
    move/from16 v11, v25

    .line 993
    .line 994
    goto :goto_1e

    .line 995
    :cond_24
    move/from16 v25, v11

    .line 996
    .line 997
    const/16 v19, 0x0

    .line 998
    .line 999
    aget v1, v20, v19

    .line 1000
    .line 1001
    add-int v9, v5, v1

    .line 1002
    .line 1003
    new-array v11, v9, [I

    .line 1004
    .line 1005
    const/4 v15, 0x0

    .line 1006
    :goto_20
    move/from16 v20, v9

    .line 1007
    .line 1008
    if-ge v15, v5, :cond_25

    .line 1009
    .line 1010
    aget-byte v9, v12, v15

    .line 1011
    .line 1012
    and-int/lit16 v9, v9, 0xff

    .line 1013
    .line 1014
    aput v9, v11, v15

    .line 1015
    .line 1016
    add-int/lit8 v15, v15, 0x1

    .line 1017
    .line 1018
    move/from16 v9, v20

    .line 1019
    .line 1020
    goto :goto_20

    .line 1021
    :cond_25
    sget-object v9, Lp01;->g:Lp01;

    .line 1022
    .line 1023
    new-instance v15, Ljava/util/ArrayList;

    .line 1024
    .line 1025
    invoke-direct {v15}, Ljava/util/ArrayList;-><init>()V

    .line 1026
    .line 1027
    .line 1028
    move-object/from16 v24, v3

    .line 1029
    .line 1030
    new-instance v3, Lq01;

    .line 1031
    .line 1032
    move-object/from16 v26, v4

    .line 1033
    .line 1034
    const/16 v18, 0x1

    .line 1035
    .line 1036
    filled-new-array/range {v18 .. v18}, [I

    .line 1037
    .line 1038
    .line 1039
    move-result-object v4

    .line 1040
    invoke-direct {v3, v9, v4}, Lq01;-><init>(Lp01;[I)V

    .line 1041
    .line 1042
    .line 1043
    invoke-virtual {v15, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1044
    .line 1045
    .line 1046
    if-eqz v1, :cond_41

    .line 1047
    .line 1048
    sub-int v3, v20, v1

    .line 1049
    .line 1050
    if-lez v3, :cond_40

    .line 1051
    .line 1052
    invoke-virtual {v15}, Ljava/util/ArrayList;->size()I

    .line 1053
    .line 1054
    .line 1055
    move-result v4

    .line 1056
    const-string v20, "GenericGFPolys do not have same GenericGF field"

    .line 1057
    .line 1058
    if-lt v1, v4, :cond_2e

    .line 1059
    .line 1060
    invoke-virtual {v15}, Ljava/util/ArrayList;->size()I

    .line 1061
    .line 1062
    .line 1063
    move-result v4

    .line 1064
    add-int/lit8 v4, v4, -0x1

    .line 1065
    .line 1066
    invoke-virtual {v15, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 1067
    .line 1068
    .line 1069
    move-result-object v4

    .line 1070
    check-cast v4, Lq01;

    .line 1071
    .line 1072
    invoke-virtual {v15}, Ljava/util/ArrayList;->size()I

    .line 1073
    .line 1074
    .line 1075
    move-result v28

    .line 1076
    move/from16 v40, v28

    .line 1077
    .line 1078
    move-object/from16 v28, v2

    .line 1079
    .line 1080
    move/from16 v2, v40

    .line 1081
    .line 1082
    :goto_21
    if-gt v2, v1, :cond_2d

    .line 1083
    .line 1084
    add-int/lit8 v29, v2, -0x1

    .line 1085
    .line 1086
    move/from16 v30, v2

    .line 1087
    .line 1088
    iget-boolean v2, v9, Lp01;->f:Z

    .line 1089
    .line 1090
    add-int v29, v29, v2

    .line 1091
    .line 1092
    iget-object v2, v9, Lp01;->a:[I

    .line 1093
    .line 1094
    aget v2, v2, v29

    .line 1095
    .line 1096
    move-object/from16 v29, v0

    .line 1097
    .line 1098
    const/4 v0, 0x1

    .line 1099
    filled-new-array {v0, v2}, [I

    .line 1100
    .line 1101
    .line 1102
    move-result-object v2

    .line 1103
    const/16 v19, 0x0

    .line 1104
    .line 1105
    aget v0, v2, v19

    .line 1106
    .line 1107
    move/from16 v31, v7

    .line 1108
    .line 1109
    if-nez v0, :cond_28

    .line 1110
    .line 1111
    move/from16 v7, v17

    .line 1112
    .line 1113
    const/4 v0, 0x1

    .line 1114
    :goto_22
    if-ge v0, v7, :cond_26

    .line 1115
    .line 1116
    aget v17, v2, v0

    .line 1117
    .line 1118
    if-nez v17, :cond_26

    .line 1119
    .line 1120
    add-int/lit8 v0, v0, 0x1

    .line 1121
    .line 1122
    goto :goto_22

    .line 1123
    :cond_26
    if-ne v0, v7, :cond_27

    .line 1124
    .line 1125
    const/4 v7, 0x0

    .line 1126
    filled-new-array {v7}, [I

    .line 1127
    .line 1128
    .line 1129
    move-result-object v2

    .line 1130
    move/from16 v32, v8

    .line 1131
    .line 1132
    move/from16 v33, v10

    .line 1133
    .line 1134
    goto :goto_23

    .line 1135
    :cond_27
    const/4 v7, 0x0

    .line 1136
    move/from16 v32, v8

    .line 1137
    .line 1138
    rsub-int/lit8 v8, v0, 0x2

    .line 1139
    .line 1140
    move/from16 v33, v10

    .line 1141
    .line 1142
    new-array v10, v8, [I

    .line 1143
    .line 1144
    invoke-static {v2, v0, v10, v7, v8}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 1145
    .line 1146
    .line 1147
    move-object v2, v10

    .line 1148
    goto :goto_23

    .line 1149
    :cond_28
    move/from16 v32, v8

    .line 1150
    .line 1151
    move/from16 v33, v10

    .line 1152
    .line 1153
    const/4 v7, 0x0

    .line 1154
    :goto_23
    iget-object v0, v4, Lq01;->a:Lp01;

    .line 1155
    .line 1156
    invoke-virtual {v0, v9}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 1157
    .line 1158
    .line 1159
    move-result v8

    .line 1160
    if-eqz v8, :cond_2c

    .line 1161
    .line 1162
    invoke-virtual {v4}, Lq01;->c()Z

    .line 1163
    .line 1164
    .line 1165
    move-result v8

    .line 1166
    if-nez v8, :cond_2b

    .line 1167
    .line 1168
    aget v8, v2, v7

    .line 1169
    .line 1170
    if-eqz v8, :cond_2b

    .line 1171
    .line 1172
    iget-object v4, v4, Lq01;->b:[I

    .line 1173
    .line 1174
    array-length v7, v4

    .line 1175
    array-length v8, v2

    .line 1176
    add-int v10, v7, v8

    .line 1177
    .line 1178
    const/16 v18, 0x1

    .line 1179
    .line 1180
    add-int/lit8 v10, v10, -0x1

    .line 1181
    .line 1182
    new-array v10, v10, [I

    .line 1183
    .line 1184
    move-object/from16 v34, v2

    .line 1185
    .line 1186
    const/4 v2, 0x0

    .line 1187
    :goto_24
    if-ge v2, v7, :cond_2a

    .line 1188
    .line 1189
    move/from16 v35, v2

    .line 1190
    .line 1191
    aget v2, v4, v35

    .line 1192
    .line 1193
    move-object/from16 v36, v4

    .line 1194
    .line 1195
    const/4 v4, 0x0

    .line 1196
    :goto_25
    if-ge v4, v8, :cond_29

    .line 1197
    .line 1198
    add-int v37, v35, v4

    .line 1199
    .line 1200
    aget v38, v10, v37

    .line 1201
    .line 1202
    move/from16 v39, v4

    .line 1203
    .line 1204
    aget v4, v34, v39

    .line 1205
    .line 1206
    invoke-virtual {v0, v2, v4}, Lp01;->a(II)I

    .line 1207
    .line 1208
    .line 1209
    move-result v4

    .line 1210
    xor-int v38, v38, v4

    .line 1211
    .line 1212
    aput v38, v10, v37

    .line 1213
    .line 1214
    add-int/lit8 v4, v39, 0x1

    .line 1215
    .line 1216
    goto :goto_25

    .line 1217
    :cond_29
    add-int/lit8 v2, v35, 0x1

    .line 1218
    .line 1219
    move-object/from16 v4, v36

    .line 1220
    .line 1221
    goto :goto_24

    .line 1222
    :cond_2a
    new-instance v2, Lq01;

    .line 1223
    .line 1224
    invoke-direct {v2, v0, v10}, Lq01;-><init>(Lp01;[I)V

    .line 1225
    .line 1226
    .line 1227
    move-object v4, v2

    .line 1228
    goto :goto_26

    .line 1229
    :cond_2b
    iget-object v0, v0, Lp01;->c:Lq01;

    .line 1230
    .line 1231
    move-object v4, v0

    .line 1232
    :goto_26
    invoke-virtual {v15, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1233
    .line 1234
    .line 1235
    add-int/lit8 v2, v30, 0x1

    .line 1236
    .line 1237
    move-object/from16 v0, v29

    .line 1238
    .line 1239
    move/from16 v7, v31

    .line 1240
    .line 1241
    move/from16 v8, v32

    .line 1242
    .line 1243
    move/from16 v10, v33

    .line 1244
    .line 1245
    const/16 v17, 0x2

    .line 1246
    .line 1247
    goto/16 :goto_21

    .line 1248
    .line 1249
    :cond_2c
    invoke-static/range {v20 .. v20}, Lkk;->h(Ljava/lang/String;)V

    .line 1250
    .line 1251
    .line 1252
    return-object p0

    .line 1253
    :cond_2d
    :goto_27
    move-object/from16 v29, v0

    .line 1254
    .line 1255
    move/from16 v31, v7

    .line 1256
    .line 1257
    move/from16 v32, v8

    .line 1258
    .line 1259
    move/from16 v33, v10

    .line 1260
    .line 1261
    goto :goto_28

    .line 1262
    :cond_2e
    move-object/from16 v28, v2

    .line 1263
    .line 1264
    goto :goto_27

    .line 1265
    :goto_28
    invoke-virtual {v15, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 1266
    .line 1267
    .line 1268
    move-result-object v0

    .line 1269
    check-cast v0, Lq01;

    .line 1270
    .line 1271
    new-array v2, v3, [I

    .line 1272
    .line 1273
    const/4 v7, 0x0

    .line 1274
    invoke-static {v11, v7, v2, v7, v3}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 1275
    .line 1276
    .line 1277
    if-eqz v3, :cond_3f

    .line 1278
    .line 1279
    const/4 v15, 0x1

    .line 1280
    if-le v3, v15, :cond_31

    .line 1281
    .line 1282
    aget v4, v2, v7

    .line 1283
    .line 1284
    if-nez v4, :cond_31

    .line 1285
    .line 1286
    const/4 v4, 0x1

    .line 1287
    :goto_29
    if-ge v4, v3, :cond_2f

    .line 1288
    .line 1289
    aget v7, v2, v4

    .line 1290
    .line 1291
    if-nez v7, :cond_2f

    .line 1292
    .line 1293
    add-int/lit8 v4, v4, 0x1

    .line 1294
    .line 1295
    goto :goto_29

    .line 1296
    :cond_2f
    const/4 v7, 0x0

    .line 1297
    if-ne v4, v3, :cond_30

    .line 1298
    .line 1299
    filled-new-array {v7}, [I

    .line 1300
    .line 1301
    .line 1302
    move-result-object v2

    .line 1303
    goto :goto_2a

    .line 1304
    :cond_30
    sub-int v8, v3, v4

    .line 1305
    .line 1306
    new-array v10, v8, [I

    .line 1307
    .line 1308
    invoke-static {v2, v4, v10, v7, v8}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 1309
    .line 1310
    .line 1311
    move-object v2, v10

    .line 1312
    :cond_31
    :goto_2a
    if-ltz v1, :cond_3e

    .line 1313
    .line 1314
    array-length v4, v2

    .line 1315
    add-int v7, v4, v1

    .line 1316
    .line 1317
    new-array v7, v7, [I

    .line 1318
    .line 1319
    const/4 v8, 0x0

    .line 1320
    :goto_2b
    if-ge v8, v4, :cond_32

    .line 1321
    .line 1322
    aget v10, v2, v8

    .line 1323
    .line 1324
    const/4 v15, 0x1

    .line 1325
    invoke-virtual {v9, v10, v15}, Lp01;->a(II)I

    .line 1326
    .line 1327
    .line 1328
    move-result v10

    .line 1329
    aput v10, v7, v8

    .line 1330
    .line 1331
    add-int/lit8 v8, v8, 0x1

    .line 1332
    .line 1333
    goto :goto_2b

    .line 1334
    :cond_32
    new-instance v2, Lq01;

    .line 1335
    .line 1336
    invoke-direct {v2, v9, v7}, Lq01;-><init>(Lp01;[I)V

    .line 1337
    .line 1338
    .line 1339
    iget-object v4, v0, Lq01;->a:Lp01;

    .line 1340
    .line 1341
    iget-object v7, v0, Lq01;->b:[I

    .line 1342
    .line 1343
    invoke-virtual {v9, v4}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 1344
    .line 1345
    .line 1346
    move-result v4

    .line 1347
    iget-object v8, v9, Lp01;->c:Lq01;

    .line 1348
    .line 1349
    if-eqz v4, :cond_3d

    .line 1350
    .line 1351
    invoke-virtual {v0}, Lq01;->c()Z

    .line 1352
    .line 1353
    .line 1354
    move-result v4

    .line 1355
    if-nez v4, :cond_3c

    .line 1356
    .line 1357
    invoke-virtual {v0}, Lq01;->b()I

    .line 1358
    .line 1359
    .line 1360
    move-result v4

    .line 1361
    array-length v10, v7

    .line 1362
    const/16 v18, 0x1

    .line 1363
    .line 1364
    add-int/lit8 v10, v10, -0x1

    .line 1365
    .line 1366
    sub-int/2addr v10, v4

    .line 1367
    aget v4, v7, v10

    .line 1368
    .line 1369
    if-eqz v4, :cond_3b

    .line 1370
    .line 1371
    iget-object v10, v9, Lp01;->a:[I

    .line 1372
    .line 1373
    iget-short v15, v9, Lp01;->d:S

    .line 1374
    .line 1375
    move-object/from16 v30, v2

    .line 1376
    .line 1377
    iget-object v2, v9, Lp01;->b:[I

    .line 1378
    .line 1379
    aget v2, v2, v4

    .line 1380
    .line 1381
    sub-int/2addr v15, v2

    .line 1382
    add-int/lit8 v15, v15, -0x1

    .line 1383
    .line 1384
    aget v2, v10, v15

    .line 1385
    .line 1386
    move-object v10, v8

    .line 1387
    move-object/from16 v4, v30

    .line 1388
    .line 1389
    :goto_2c
    invoke-virtual {v4}, Lq01;->b()I

    .line 1390
    .line 1391
    .line 1392
    move-result v15

    .line 1393
    move/from16 v30, v3

    .line 1394
    .line 1395
    invoke-virtual {v0}, Lq01;->b()I

    .line 1396
    .line 1397
    .line 1398
    move-result v3

    .line 1399
    if-lt v15, v3, :cond_38

    .line 1400
    .line 1401
    invoke-virtual {v4}, Lq01;->c()Z

    .line 1402
    .line 1403
    .line 1404
    move-result v3

    .line 1405
    if-nez v3, :cond_38

    .line 1406
    .line 1407
    invoke-virtual {v4}, Lq01;->b()I

    .line 1408
    .line 1409
    .line 1410
    move-result v3

    .line 1411
    invoke-virtual {v0}, Lq01;->b()I

    .line 1412
    .line 1413
    .line 1414
    move-result v15

    .line 1415
    sub-int/2addr v3, v15

    .line 1416
    invoke-virtual {v4}, Lq01;->b()I

    .line 1417
    .line 1418
    .line 1419
    move-result v15

    .line 1420
    move/from16 v20, v3

    .line 1421
    .line 1422
    iget-object v3, v4, Lq01;->b:[I

    .line 1423
    .line 1424
    move-object/from16 v34, v8

    .line 1425
    .line 1426
    array-length v8, v3

    .line 1427
    const/16 v18, 0x1

    .line 1428
    .line 1429
    add-int/lit8 v8, v8, -0x1

    .line 1430
    .line 1431
    sub-int/2addr v8, v15

    .line 1432
    aget v3, v3, v8

    .line 1433
    .line 1434
    invoke-virtual {v9, v3, v2}, Lp01;->a(II)I

    .line 1435
    .line 1436
    .line 1437
    move-result v3

    .line 1438
    iget-object v8, v0, Lq01;->a:Lp01;

    .line 1439
    .line 1440
    if-ltz v20, :cond_37

    .line 1441
    .line 1442
    if-nez v3, :cond_33

    .line 1443
    .line 1444
    iget-object v8, v8, Lp01;->c:Lq01;

    .line 1445
    .line 1446
    move-object/from16 v35, v0

    .line 1447
    .line 1448
    move/from16 v36, v2

    .line 1449
    .line 1450
    goto :goto_2e

    .line 1451
    :cond_33
    array-length v15, v7

    .line 1452
    move-object/from16 v35, v0

    .line 1453
    .line 1454
    add-int v0, v15, v20

    .line 1455
    .line 1456
    new-array v0, v0, [I

    .line 1457
    .line 1458
    move/from16 v36, v2

    .line 1459
    .line 1460
    const/4 v2, 0x0

    .line 1461
    :goto_2d
    if-ge v2, v15, :cond_34

    .line 1462
    .line 1463
    move/from16 v37, v2

    .line 1464
    .line 1465
    aget v2, v7, v37

    .line 1466
    .line 1467
    invoke-virtual {v8, v2, v3}, Lp01;->a(II)I

    .line 1468
    .line 1469
    .line 1470
    move-result v2

    .line 1471
    aput v2, v0, v37

    .line 1472
    .line 1473
    add-int/lit8 v2, v37, 0x1

    .line 1474
    .line 1475
    goto :goto_2d

    .line 1476
    :cond_34
    new-instance v2, Lq01;

    .line 1477
    .line 1478
    invoke-direct {v2, v8, v0}, Lq01;-><init>(Lp01;[I)V

    .line 1479
    .line 1480
    .line 1481
    move-object v8, v2

    .line 1482
    :goto_2e
    if-ltz v20, :cond_36

    .line 1483
    .line 1484
    if-nez v3, :cond_35

    .line 1485
    .line 1486
    move-object/from16 v2, v34

    .line 1487
    .line 1488
    goto :goto_2f

    .line 1489
    :cond_35
    add-int/lit8 v0, v20, 0x1

    .line 1490
    .line 1491
    new-array v0, v0, [I

    .line 1492
    .line 1493
    const/16 v19, 0x0

    .line 1494
    .line 1495
    aput v3, v0, v19

    .line 1496
    .line 1497
    new-instance v2, Lq01;

    .line 1498
    .line 1499
    invoke-direct {v2, v9, v0}, Lq01;-><init>(Lp01;[I)V

    .line 1500
    .line 1501
    .line 1502
    :goto_2f
    invoke-virtual {v10, v2}, Lq01;->a(Lq01;)Lq01;

    .line 1503
    .line 1504
    .line 1505
    move-result-object v10

    .line 1506
    invoke-virtual {v4, v8}, Lq01;->a(Lq01;)Lq01;

    .line 1507
    .line 1508
    .line 1509
    move-result-object v4

    .line 1510
    move/from16 v3, v30

    .line 1511
    .line 1512
    move-object/from16 v8, v34

    .line 1513
    .line 1514
    move-object/from16 v0, v35

    .line 1515
    .line 1516
    move/from16 v2, v36

    .line 1517
    .line 1518
    goto/16 :goto_2c

    .line 1519
    .line 1520
    :cond_36
    invoke-static {}, Lp42;->a()V

    .line 1521
    .line 1522
    .line 1523
    return-object p0

    .line 1524
    :cond_37
    invoke-static {}, Lp42;->a()V

    .line 1525
    .line 1526
    .line 1527
    return-object p0

    .line 1528
    :cond_38
    filled-new-array {v10, v4}, [Lq01;

    .line 1529
    .line 1530
    .line 1531
    move-result-object v0

    .line 1532
    const/16 v18, 0x1

    .line 1533
    .line 1534
    aget-object v0, v0, v18

    .line 1535
    .line 1536
    iget-object v0, v0, Lq01;->b:[I

    .line 1537
    .line 1538
    array-length v2, v0

    .line 1539
    sub-int v2, v1, v2

    .line 1540
    .line 1541
    const/4 v3, 0x0

    .line 1542
    :goto_30
    if-ge v3, v2, :cond_39

    .line 1543
    .line 1544
    add-int v4, v30, v3

    .line 1545
    .line 1546
    const/4 v7, 0x0

    .line 1547
    aput v7, v11, v4

    .line 1548
    .line 1549
    add-int/lit8 v3, v3, 0x1

    .line 1550
    .line 1551
    goto :goto_30

    .line 1552
    :cond_39
    const/4 v7, 0x0

    .line 1553
    add-int v3, v30, v2

    .line 1554
    .line 1555
    array-length v2, v0

    .line 1556
    invoke-static {v0, v7, v11, v3, v2}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 1557
    .line 1558
    .line 1559
    new-array v0, v1, [B

    .line 1560
    .line 1561
    const/4 v2, 0x0

    .line 1562
    :goto_31
    if-ge v2, v1, :cond_3a

    .line 1563
    .line 1564
    add-int v3, v5, v2

    .line 1565
    .line 1566
    aget v3, v11, v3

    .line 1567
    .line 1568
    int-to-byte v3, v3

    .line 1569
    aput-byte v3, v0, v2

    .line 1570
    .line 1571
    add-int/lit8 v2, v2, 0x1

    .line 1572
    .line 1573
    goto :goto_31

    .line 1574
    :cond_3a
    new-instance v2, Lnj;

    .line 1575
    .line 1576
    invoke-direct {v2, v12, v0}, Lnj;-><init>([B[B)V

    .line 1577
    .line 1578
    .line 1579
    invoke-virtual {v6, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1580
    .line 1581
    .line 1582
    invoke-static {v13, v5}, Ljava/lang/Math;->max(II)I

    .line 1583
    .line 1584
    .line 1585
    move-result v13

    .line 1586
    invoke-static {v14, v1}, Ljava/lang/Math;->max(II)I

    .line 1587
    .line 1588
    .line 1589
    move-result v14

    .line 1590
    const/16 v19, 0x0

    .line 1591
    .line 1592
    aget v0, v27, v19

    .line 1593
    .line 1594
    add-int v10, v33, v0

    .line 1595
    .line 1596
    add-int/lit8 v9, v23, 0x1

    .line 1597
    .line 1598
    move/from16 v5, v22

    .line 1599
    .line 1600
    move-object/from16 v3, v24

    .line 1601
    .line 1602
    move/from16 v11, v25

    .line 1603
    .line 1604
    move-object/from16 v4, v26

    .line 1605
    .line 1606
    move-object/from16 v2, v28

    .line 1607
    .line 1608
    move-object/from16 v0, v29

    .line 1609
    .line 1610
    move/from16 v7, v31

    .line 1611
    .line 1612
    move/from16 v8, v32

    .line 1613
    .line 1614
    const/16 v17, 0x2

    .line 1615
    .line 1616
    const/16 v18, 0x1

    .line 1617
    .line 1618
    goto/16 :goto_1c

    .line 1619
    .line 1620
    :cond_3b
    new-instance v0, Ljava/lang/ArithmeticException;

    .line 1621
    .line 1622
    invoke-direct {v0}, Ljava/lang/ArithmeticException;-><init>()V

    .line 1623
    .line 1624
    .line 1625
    throw v0

    .line 1626
    :cond_3c
    const-string v0, "Divide by 0"

    .line 1627
    .line 1628
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 1629
    .line 1630
    .line 1631
    return-object p0

    .line 1632
    :cond_3d
    invoke-static/range {v20 .. v20}, Lkk;->h(Ljava/lang/String;)V

    .line 1633
    .line 1634
    .line 1635
    return-object p0

    .line 1636
    :cond_3e
    invoke-static {}, Lp42;->a()V

    .line 1637
    .line 1638
    .line 1639
    return-object p0

    .line 1640
    :cond_3f
    invoke-static {}, Lp42;->a()V

    .line 1641
    .line 1642
    .line 1643
    return-object p0

    .line 1644
    :cond_40
    const-string v0, "No data bytes provided"

    .line 1645
    .line 1646
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 1647
    .line 1648
    .line 1649
    return-object p0

    .line 1650
    :cond_41
    const-string v0, "No error correction bytes"

    .line 1651
    .line 1652
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 1653
    .line 1654
    .line 1655
    return-object p0

    .line 1656
    :cond_42
    new-instance v0, Ljr;

    .line 1657
    .line 1658
    const-string v1, "Total bytes mismatch"

    .line 1659
    .line 1660
    const/16 v7, 0x8

    .line 1661
    .line 1662
    invoke-direct {v0, v1, v7}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 1663
    .line 1664
    .line 1665
    throw v0

    .line 1666
    :cond_43
    const/16 v7, 0x8

    .line 1667
    .line 1668
    new-instance v0, Ljr;

    .line 1669
    .line 1670
    const-string v1, "RS blocks mismatch"

    .line 1671
    .line 1672
    invoke-direct {v0, v1, v7}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 1673
    .line 1674
    .line 1675
    throw v0

    .line 1676
    :cond_44
    const/16 v7, 0x8

    .line 1677
    .line 1678
    new-instance v0, Ljr;

    .line 1679
    .line 1680
    const-string v1, "EC bytes mismatch"

    .line 1681
    .line 1682
    invoke-direct {v0, v1, v7}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 1683
    .line 1684
    .line 1685
    throw v0

    .line 1686
    :cond_45
    const/16 v7, 0x8

    .line 1687
    .line 1688
    new-instance v0, Ljr;

    .line 1689
    .line 1690
    const-string v1, "Block ID too large"

    .line 1691
    .line 1692
    invoke-direct {v0, v1, v7}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 1693
    .line 1694
    .line 1695
    throw v0

    .line 1696
    :cond_46
    move-object/from16 v29, v0

    .line 1697
    .line 1698
    move-object/from16 v28, v2

    .line 1699
    .line 1700
    move-object/from16 v26, v4

    .line 1701
    .line 1702
    move/from16 v22, v5

    .line 1703
    .line 1704
    move/from16 v31, v7

    .line 1705
    .line 1706
    move v7, v8

    .line 1707
    const/16 p1, 0x11

    .line 1708
    .line 1709
    if-ne v7, v10, :cond_6e

    .line 1710
    .line 1711
    new-instance v0, Lzi;

    .line 1712
    .line 1713
    invoke-direct {v0}, Lzi;-><init>()V

    .line 1714
    .line 1715
    .line 1716
    const/4 v1, 0x0

    .line 1717
    :goto_32
    if-ge v1, v13, :cond_49

    .line 1718
    .line 1719
    invoke-virtual {v6}, Ljava/util/ArrayList;->size()I

    .line 1720
    .line 1721
    .line 1722
    move-result v2

    .line 1723
    const/4 v3, 0x0

    .line 1724
    :cond_47
    :goto_33
    if-ge v3, v2, :cond_48

    .line 1725
    .line 1726
    invoke-virtual {v6, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 1727
    .line 1728
    .line 1729
    move-result-object v4

    .line 1730
    add-int/lit8 v3, v3, 0x1

    .line 1731
    .line 1732
    check-cast v4, Lnj;

    .line 1733
    .line 1734
    iget-object v4, v4, Lnj;->a:[B

    .line 1735
    .line 1736
    array-length v5, v4

    .line 1737
    if-ge v1, v5, :cond_47

    .line 1738
    .line 1739
    aget-byte v4, v4, v1

    .line 1740
    .line 1741
    const/16 v7, 0x8

    .line 1742
    .line 1743
    invoke-virtual {v0, v4, v7}, Lzi;->b(II)V

    .line 1744
    .line 1745
    .line 1746
    goto :goto_33

    .line 1747
    :cond_48
    add-int/lit8 v1, v1, 0x1

    .line 1748
    .line 1749
    goto :goto_32

    .line 1750
    :cond_49
    const/4 v1, 0x0

    .line 1751
    :goto_34
    if-ge v1, v14, :cond_4c

    .line 1752
    .line 1753
    invoke-virtual {v6}, Ljava/util/ArrayList;->size()I

    .line 1754
    .line 1755
    .line 1756
    move-result v2

    .line 1757
    const/4 v3, 0x0

    .line 1758
    :cond_4a
    :goto_35
    if-ge v3, v2, :cond_4b

    .line 1759
    .line 1760
    invoke-virtual {v6, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 1761
    .line 1762
    .line 1763
    move-result-object v4

    .line 1764
    add-int/lit8 v3, v3, 0x1

    .line 1765
    .line 1766
    check-cast v4, Lnj;

    .line 1767
    .line 1768
    iget-object v4, v4, Lnj;->b:[B

    .line 1769
    .line 1770
    array-length v5, v4

    .line 1771
    if-ge v1, v5, :cond_4a

    .line 1772
    .line 1773
    aget-byte v4, v4, v1

    .line 1774
    .line 1775
    const/16 v7, 0x8

    .line 1776
    .line 1777
    invoke-virtual {v0, v4, v7}, Lzi;->b(II)V

    .line 1778
    .line 1779
    .line 1780
    goto :goto_35

    .line 1781
    :cond_4b
    add-int/lit8 v1, v1, 0x1

    .line 1782
    .line 1783
    goto :goto_34

    .line 1784
    :cond_4c
    invoke-virtual {v0}, Lzi;->e()I

    .line 1785
    .line 1786
    .line 1787
    move-result v1

    .line 1788
    move/from16 v2, v31

    .line 1789
    .line 1790
    if-ne v2, v1, :cond_6d

    .line 1791
    .line 1792
    move-object/from16 v13, v29

    .line 1793
    .line 1794
    iget-byte v1, v13, Lv43;->a:B

    .line 1795
    .line 1796
    const/16 v17, 0x2

    .line 1797
    .line 1798
    shl-int/lit8 v1, v1, 0x2

    .line 1799
    .line 1800
    add-int/lit8 v1, v1, 0x11

    .line 1801
    .line 1802
    new-instance v2, Lyl;

    .line 1803
    .line 1804
    const/4 v7, 0x0

    .line 1805
    invoke-direct {v2, v1, v1, v7}, Lyl;-><init>(IIB)V

    .line 1806
    .line 1807
    .line 1808
    sget-object v1, Lal0;->a0:Lal0;

    .line 1809
    .line 1810
    move-object/from16 v4, v28

    .line 1811
    .line 1812
    invoke-interface {v4, v1}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 1813
    .line 1814
    .line 1815
    move-result v3

    .line 1816
    if-eqz v3, :cond_4d

    .line 1817
    .line 1818
    invoke-interface {v4, v1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 1819
    .line 1820
    .line 1821
    move-result-object v1

    .line 1822
    invoke-virtual {v1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 1823
    .line 1824
    .line 1825
    move-result-object v1

    .line 1826
    invoke-static {v1}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I

    .line 1827
    .line 1828
    .line 1829
    move-result v11

    .line 1830
    const/16 v7, 0x8

    .line 1831
    .line 1832
    if-ltz v11, :cond_4e

    .line 1833
    .line 1834
    if-ge v11, v7, :cond_4e

    .line 1835
    .line 1836
    goto :goto_36

    .line 1837
    :cond_4d
    const/16 v7, 0x8

    .line 1838
    .line 1839
    :cond_4e
    const/4 v11, -0x1

    .line 1840
    :goto_36
    iget v1, v2, Lyl;->c:I

    .line 1841
    .line 1842
    iget v3, v2, Lyl;->b:I

    .line 1843
    .line 1844
    const/4 v5, -0x1

    .line 1845
    if-ne v11, v5, :cond_61

    .line 1846
    .line 1847
    move v4, v5

    .line 1848
    move/from16 v6, v16

    .line 1849
    .line 1850
    const/4 v11, 0x0

    .line 1851
    :goto_37
    if-ge v11, v7, :cond_60

    .line 1852
    .line 1853
    move-object/from16 v14, v26

    .line 1854
    .line 1855
    invoke-static {v0, v14, v13, v11, v2}, Lxh3;->a(Lzi;Lkn0;Lv43;ILyl;)V

    .line 1856
    .line 1857
    .line 1858
    const/4 v15, 0x1

    .line 1859
    invoke-static {v2, v15}, Lgj3;->a(Lyl;Z)I

    .line 1860
    .line 1861
    .line 1862
    move-result v7

    .line 1863
    const/4 v15, 0x0

    .line 1864
    invoke-static {v2, v15}, Lgj3;->a(Lyl;Z)I

    .line 1865
    .line 1866
    .line 1867
    move-result v8

    .line 1868
    add-int/2addr v8, v7

    .line 1869
    iget-object v7, v2, Lyl;->d:[Ljava/lang/Object;

    .line 1870
    .line 1871
    check-cast v7, [[B

    .line 1872
    .line 1873
    move v9, v15

    .line 1874
    move v10, v9

    .line 1875
    :goto_38
    add-int/lit8 v12, v1, -0x1

    .line 1876
    .line 1877
    if-ge v9, v12, :cond_51

    .line 1878
    .line 1879
    aget-object v12, v7, v9

    .line 1880
    .line 1881
    move v5, v15

    .line 1882
    :goto_39
    add-int/lit8 v15, v3, -0x1

    .line 1883
    .line 1884
    if-ge v5, v15, :cond_50

    .line 1885
    .line 1886
    aget-byte v15, v12, v5

    .line 1887
    .line 1888
    add-int/lit8 v16, v5, 0x1

    .line 1889
    .line 1890
    move/from16 p1, v4

    .line 1891
    .line 1892
    aget-byte v4, v12, v16

    .line 1893
    .line 1894
    if-ne v15, v4, :cond_4f

    .line 1895
    .line 1896
    add-int/lit8 v4, v9, 0x1

    .line 1897
    .line 1898
    aget-object v4, v7, v4

    .line 1899
    .line 1900
    aget-byte v5, v4, v5

    .line 1901
    .line 1902
    if-ne v15, v5, :cond_4f

    .line 1903
    .line 1904
    aget-byte v4, v4, v16

    .line 1905
    .line 1906
    if-ne v15, v4, :cond_4f

    .line 1907
    .line 1908
    add-int/lit8 v10, v10, 0x1

    .line 1909
    .line 1910
    :cond_4f
    move/from16 v4, p1

    .line 1911
    .line 1912
    move/from16 v5, v16

    .line 1913
    .line 1914
    goto :goto_39

    .line 1915
    :cond_50
    add-int/lit8 v9, v9, 0x1

    .line 1916
    .line 1917
    const/4 v15, 0x0

    .line 1918
    goto :goto_38

    .line 1919
    :cond_51
    move/from16 p1, v4

    .line 1920
    .line 1921
    mul-int/lit8 v10, v10, 0x3

    .line 1922
    .line 1923
    add-int/2addr v10, v8

    .line 1924
    const/4 v4, 0x0

    .line 1925
    const/4 v5, 0x0

    .line 1926
    :goto_3a
    if-ge v4, v1, :cond_5b

    .line 1927
    .line 1928
    const/4 v8, 0x0

    .line 1929
    :goto_3b
    if-ge v8, v3, :cond_5a

    .line 1930
    .line 1931
    aget-object v9, v7, v4

    .line 1932
    .line 1933
    add-int/lit8 v12, v8, 0x6

    .line 1934
    .line 1935
    if-ge v12, v3, :cond_54

    .line 1936
    .line 1937
    aget-byte v15, v9, v8

    .line 1938
    .line 1939
    move/from16 v16, v5

    .line 1940
    .line 1941
    const/4 v5, 0x1

    .line 1942
    if-ne v15, v5, :cond_55

    .line 1943
    .line 1944
    add-int/lit8 v15, v8, 0x1

    .line 1945
    .line 1946
    aget-byte v15, v9, v15

    .line 1947
    .line 1948
    if-nez v15, :cond_55

    .line 1949
    .line 1950
    add-int/lit8 v15, v8, 0x2

    .line 1951
    .line 1952
    aget-byte v15, v9, v15

    .line 1953
    .line 1954
    if-ne v15, v5, :cond_55

    .line 1955
    .line 1956
    add-int/lit8 v15, v8, 0x3

    .line 1957
    .line 1958
    aget-byte v15, v9, v15

    .line 1959
    .line 1960
    if-ne v15, v5, :cond_55

    .line 1961
    .line 1962
    add-int/lit8 v15, v8, 0x4

    .line 1963
    .line 1964
    aget-byte v15, v9, v15

    .line 1965
    .line 1966
    if-ne v15, v5, :cond_55

    .line 1967
    .line 1968
    add-int/lit8 v15, v8, 0x5

    .line 1969
    .line 1970
    aget-byte v15, v9, v15

    .line 1971
    .line 1972
    if-nez v15, :cond_55

    .line 1973
    .line 1974
    aget-byte v12, v9, v12

    .line 1975
    .line 1976
    if-ne v12, v5, :cond_55

    .line 1977
    .line 1978
    add-int/lit8 v12, v8, -0x4

    .line 1979
    .line 1980
    if-ltz v12, :cond_52

    .line 1981
    .line 1982
    array-length v15, v9

    .line 1983
    if-lt v15, v8, :cond_52

    .line 1984
    .line 1985
    :goto_3c
    if-ge v12, v8, :cond_53

    .line 1986
    .line 1987
    aget-byte v15, v9, v12

    .line 1988
    .line 1989
    if-eq v15, v5, :cond_52

    .line 1990
    .line 1991
    add-int/lit8 v12, v12, 0x1

    .line 1992
    .line 1993
    const/4 v5, 0x1

    .line 1994
    goto :goto_3c

    .line 1995
    :cond_52
    add-int/lit8 v5, v8, 0x7

    .line 1996
    .line 1997
    add-int/lit8 v12, v8, 0xb

    .line 1998
    .line 1999
    if-ltz v5, :cond_55

    .line 2000
    .line 2001
    array-length v15, v9

    .line 2002
    if-lt v15, v12, :cond_55

    .line 2003
    .line 2004
    :goto_3d
    if-ge v5, v12, :cond_53

    .line 2005
    .line 2006
    aget-byte v15, v9, v5

    .line 2007
    .line 2008
    move/from16 v20, v5

    .line 2009
    .line 2010
    const/4 v5, 0x1

    .line 2011
    if-eq v15, v5, :cond_55

    .line 2012
    .line 2013
    add-int/lit8 v5, v20, 0x1

    .line 2014
    .line 2015
    goto :goto_3d

    .line 2016
    :cond_53
    add-int/lit8 v5, v16, 0x1

    .line 2017
    .line 2018
    goto :goto_3e

    .line 2019
    :cond_54
    move/from16 v16, v5

    .line 2020
    .line 2021
    :cond_55
    move/from16 v5, v16

    .line 2022
    .line 2023
    :goto_3e
    add-int/lit8 v9, v4, 0x6

    .line 2024
    .line 2025
    if-ge v9, v1, :cond_58

    .line 2026
    .line 2027
    aget-object v12, v7, v4

    .line 2028
    .line 2029
    aget-byte v12, v12, v8

    .line 2030
    .line 2031
    const/4 v15, 0x1

    .line 2032
    if-ne v12, v15, :cond_58

    .line 2033
    .line 2034
    add-int/lit8 v12, v4, 0x1

    .line 2035
    .line 2036
    aget-object v12, v7, v12

    .line 2037
    .line 2038
    aget-byte v12, v12, v8

    .line 2039
    .line 2040
    if-nez v12, :cond_58

    .line 2041
    .line 2042
    add-int/lit8 v12, v4, 0x2

    .line 2043
    .line 2044
    aget-object v12, v7, v12

    .line 2045
    .line 2046
    aget-byte v12, v12, v8

    .line 2047
    .line 2048
    if-ne v12, v15, :cond_58

    .line 2049
    .line 2050
    add-int/lit8 v12, v4, 0x3

    .line 2051
    .line 2052
    aget-object v12, v7, v12

    .line 2053
    .line 2054
    aget-byte v12, v12, v8

    .line 2055
    .line 2056
    if-ne v12, v15, :cond_58

    .line 2057
    .line 2058
    add-int/lit8 v12, v4, 0x4

    .line 2059
    .line 2060
    aget-object v12, v7, v12

    .line 2061
    .line 2062
    aget-byte v12, v12, v8

    .line 2063
    .line 2064
    if-ne v12, v15, :cond_58

    .line 2065
    .line 2066
    add-int/lit8 v12, v4, 0x5

    .line 2067
    .line 2068
    aget-object v12, v7, v12

    .line 2069
    .line 2070
    aget-byte v12, v12, v8

    .line 2071
    .line 2072
    if-nez v12, :cond_58

    .line 2073
    .line 2074
    aget-object v9, v7, v9

    .line 2075
    .line 2076
    aget-byte v9, v9, v8

    .line 2077
    .line 2078
    if-ne v9, v15, :cond_58

    .line 2079
    .line 2080
    add-int/lit8 v9, v4, -0x4

    .line 2081
    .line 2082
    if-ltz v9, :cond_56

    .line 2083
    .line 2084
    array-length v12, v7

    .line 2085
    if-lt v12, v4, :cond_56

    .line 2086
    .line 2087
    :goto_3f
    if-ge v9, v4, :cond_57

    .line 2088
    .line 2089
    aget-object v12, v7, v9

    .line 2090
    .line 2091
    aget-byte v12, v12, v8

    .line 2092
    .line 2093
    if-eq v12, v15, :cond_56

    .line 2094
    .line 2095
    add-int/lit8 v9, v9, 0x1

    .line 2096
    .line 2097
    const/4 v15, 0x1

    .line 2098
    goto :goto_3f

    .line 2099
    :cond_56
    add-int/lit8 v9, v4, 0x7

    .line 2100
    .line 2101
    add-int/lit8 v12, v4, 0xb

    .line 2102
    .line 2103
    if-ltz v9, :cond_58

    .line 2104
    .line 2105
    array-length v15, v7

    .line 2106
    if-lt v15, v12, :cond_58

    .line 2107
    .line 2108
    :goto_40
    if-ge v9, v12, :cond_57

    .line 2109
    .line 2110
    aget-object v15, v7, v9

    .line 2111
    .line 2112
    aget-byte v15, v15, v8

    .line 2113
    .line 2114
    move/from16 v20, v4

    .line 2115
    .line 2116
    const/4 v4, 0x1

    .line 2117
    if-eq v15, v4, :cond_59

    .line 2118
    .line 2119
    add-int/lit8 v9, v9, 0x1

    .line 2120
    .line 2121
    move/from16 v4, v20

    .line 2122
    .line 2123
    goto :goto_40

    .line 2124
    :cond_57
    move/from16 v20, v4

    .line 2125
    .line 2126
    add-int/lit8 v5, v5, 0x1

    .line 2127
    .line 2128
    goto :goto_41

    .line 2129
    :cond_58
    move/from16 v20, v4

    .line 2130
    .line 2131
    :cond_59
    :goto_41
    add-int/lit8 v8, v8, 0x1

    .line 2132
    .line 2133
    move/from16 v4, v20

    .line 2134
    .line 2135
    goto/16 :goto_3b

    .line 2136
    .line 2137
    :cond_5a
    move/from16 v20, v4

    .line 2138
    .line 2139
    add-int/lit8 v4, v20, 0x1

    .line 2140
    .line 2141
    goto/16 :goto_3a

    .line 2142
    .line 2143
    :cond_5b
    mul-int/lit8 v5, v5, 0x28

    .line 2144
    .line 2145
    add-int/2addr v5, v10

    .line 2146
    const/4 v4, 0x0

    .line 2147
    const/4 v8, 0x0

    .line 2148
    :goto_42
    if-ge v4, v1, :cond_5e

    .line 2149
    .line 2150
    aget-object v9, v7, v4

    .line 2151
    .line 2152
    const/4 v10, 0x0

    .line 2153
    :goto_43
    if-ge v10, v3, :cond_5d

    .line 2154
    .line 2155
    aget-byte v12, v9, v10

    .line 2156
    .line 2157
    const/4 v15, 0x1

    .line 2158
    if-ne v12, v15, :cond_5c

    .line 2159
    .line 2160
    add-int/lit8 v8, v8, 0x1

    .line 2161
    .line 2162
    :cond_5c
    add-int/lit8 v10, v10, 0x1

    .line 2163
    .line 2164
    goto :goto_43

    .line 2165
    :cond_5d
    add-int/lit8 v4, v4, 0x1

    .line 2166
    .line 2167
    goto :goto_42

    .line 2168
    :cond_5e
    mul-int v4, v1, v3

    .line 2169
    .line 2170
    shl-int/lit8 v8, v8, 0x1

    .line 2171
    .line 2172
    sub-int/2addr v8, v4

    .line 2173
    invoke-static {v8}, Ljava/lang/Math;->abs(I)I

    .line 2174
    .line 2175
    .line 2176
    move-result v7

    .line 2177
    mul-int/lit8 v7, v7, 0xa

    .line 2178
    .line 2179
    div-int/2addr v7, v4

    .line 2180
    mul-int/lit8 v7, v7, 0xa

    .line 2181
    .line 2182
    add-int/2addr v7, v5

    .line 2183
    if-ge v7, v6, :cond_5f

    .line 2184
    .line 2185
    move v6, v7

    .line 2186
    move v4, v11

    .line 2187
    goto :goto_44

    .line 2188
    :cond_5f
    move/from16 v4, p1

    .line 2189
    .line 2190
    :goto_44
    add-int/lit8 v11, v11, 0x1

    .line 2191
    .line 2192
    move-object/from16 v26, v14

    .line 2193
    .line 2194
    const/16 v7, 0x8

    .line 2195
    .line 2196
    goto/16 :goto_37

    .line 2197
    .line 2198
    :cond_60
    move/from16 p1, v4

    .line 2199
    .line 2200
    move/from16 v11, p1

    .line 2201
    .line 2202
    :cond_61
    move-object/from16 v14, v26

    .line 2203
    .line 2204
    invoke-static {v0, v14, v13, v11, v2}, Lxh3;->a(Lzi;Lkn0;Lv43;ILyl;)V

    .line 2205
    .line 2206
    .line 2207
    const/16 v18, 0x1

    .line 2208
    .line 2209
    shl-int/lit8 v5, v22, 0x1

    .line 2210
    .line 2211
    add-int v0, v3, v5

    .line 2212
    .line 2213
    add-int/2addr v5, v1

    .line 2214
    move/from16 v15, p2

    .line 2215
    .line 2216
    invoke-static {v15, v0}, Ljava/lang/Math;->max(II)I

    .line 2217
    .line 2218
    .line 2219
    move-result v9

    .line 2220
    invoke-static {v15, v5}, Ljava/lang/Math;->max(II)I

    .line 2221
    .line 2222
    .line 2223
    move-result v13

    .line 2224
    div-int v0, v9, v0

    .line 2225
    .line 2226
    div-int v4, v13, v5

    .line 2227
    .line 2228
    invoke-static {v0, v4}, Ljava/lang/Math;->min(II)I

    .line 2229
    .line 2230
    .line 2231
    move-result v0

    .line 2232
    mul-int v4, v3, v0

    .line 2233
    .line 2234
    sub-int v4, v9, v4

    .line 2235
    .line 2236
    const/16 v17, 0x2

    .line 2237
    .line 2238
    div-int/lit8 v4, v4, 0x2

    .line 2239
    .line 2240
    mul-int v5, v1, v0

    .line 2241
    .line 2242
    sub-int v5, v13, v5

    .line 2243
    .line 2244
    div-int/lit8 v5, v5, 0x2

    .line 2245
    .line 2246
    const/4 v15, 0x1

    .line 2247
    if-lt v9, v15, :cond_6c

    .line 2248
    .line 2249
    if-lt v13, v15, :cond_6c

    .line 2250
    .line 2251
    add-int/lit8 v6, v9, 0x1f

    .line 2252
    .line 2253
    div-int/lit8 v6, v6, 0x20

    .line 2254
    .line 2255
    mul-int v7, v6, v13

    .line 2256
    .line 2257
    new-array v7, v7, [I

    .line 2258
    .line 2259
    const/4 v11, 0x0

    .line 2260
    :goto_45
    if-ge v11, v1, :cond_68

    .line 2261
    .line 2262
    move v10, v4

    .line 2263
    const/4 v8, 0x0

    .line 2264
    :goto_46
    if-ge v8, v3, :cond_67

    .line 2265
    .line 2266
    invoke-virtual {v2, v8, v11}, Lyl;->a(II)B

    .line 2267
    .line 2268
    .line 2269
    move-result v12

    .line 2270
    const/4 v15, 0x1

    .line 2271
    if-ne v12, v15, :cond_66

    .line 2272
    .line 2273
    if-ltz v5, :cond_65

    .line 2274
    .line 2275
    if-ltz v10, :cond_65

    .line 2276
    .line 2277
    if-lt v0, v15, :cond_64

    .line 2278
    .line 2279
    if-lt v0, v15, :cond_64

    .line 2280
    .line 2281
    add-int v12, v10, v0

    .line 2282
    .line 2283
    add-int v14, v5, v0

    .line 2284
    .line 2285
    if-gt v14, v13, :cond_63

    .line 2286
    .line 2287
    if-gt v12, v9, :cond_63

    .line 2288
    .line 2289
    move v15, v5

    .line 2290
    :goto_47
    if-ge v15, v14, :cond_66

    .line 2291
    .line 2292
    mul-int v16, v15, v6

    .line 2293
    .line 2294
    move/from16 p1, v0

    .line 2295
    .line 2296
    move v0, v10

    .line 2297
    :goto_48
    if-ge v0, v12, :cond_62

    .line 2298
    .line 2299
    div-int/lit8 v20, v0, 0x20

    .line 2300
    .line 2301
    add-int v20, v20, v16

    .line 2302
    .line 2303
    aget v21, v7, v20

    .line 2304
    .line 2305
    and-int/lit8 v22, v0, 0x1f

    .line 2306
    .line 2307
    const/16 v18, 0x1

    .line 2308
    .line 2309
    shl-int v22, v18, v22

    .line 2310
    .line 2311
    or-int v21, v21, v22

    .line 2312
    .line 2313
    aput v21, v7, v20

    .line 2314
    .line 2315
    add-int/lit8 v0, v0, 0x1

    .line 2316
    .line 2317
    goto :goto_48

    .line 2318
    :cond_62
    add-int/lit8 v15, v15, 0x1

    .line 2319
    .line 2320
    move/from16 v0, p1

    .line 2321
    .line 2322
    goto :goto_47

    .line 2323
    :cond_63
    const-string v0, "The region must fit inside the matrix"

    .line 2324
    .line 2325
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 2326
    .line 2327
    .line 2328
    return-object p0

    .line 2329
    :cond_64
    const-string v0, "Height and width must be at least 1"

    .line 2330
    .line 2331
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 2332
    .line 2333
    .line 2334
    return-object p0

    .line 2335
    :cond_65
    const-string v0, "Left and top must be nonnegative"

    .line 2336
    .line 2337
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 2338
    .line 2339
    .line 2340
    return-object p0

    .line 2341
    :cond_66
    move/from16 p1, v0

    .line 2342
    .line 2343
    add-int/lit8 v8, v8, 0x1

    .line 2344
    .line 2345
    add-int v10, v10, p1

    .line 2346
    .line 2347
    move/from16 v0, p1

    .line 2348
    .line 2349
    goto :goto_46

    .line 2350
    :cond_67
    move/from16 p1, v0

    .line 2351
    .line 2352
    add-int/lit8 v11, v11, 0x1

    .line 2353
    .line 2354
    add-int v5, v5, p1

    .line 2355
    .line 2356
    goto :goto_45

    .line 2357
    :cond_68
    mul-int v0, v9, v13

    .line 2358
    .line 2359
    new-array v0, v0, [I

    .line 2360
    .line 2361
    const/4 v11, 0x0

    .line 2362
    :goto_49
    if-ge v11, v13, :cond_6b

    .line 2363
    .line 2364
    mul-int v1, v11, v9

    .line 2365
    .line 2366
    const/4 v2, 0x0

    .line 2367
    :goto_4a
    if-ge v2, v9, :cond_6a

    .line 2368
    .line 2369
    add-int v3, v1, v2

    .line 2370
    .line 2371
    mul-int v4, v11, v6

    .line 2372
    .line 2373
    div-int/lit8 v5, v2, 0x20

    .line 2374
    .line 2375
    add-int/2addr v5, v4

    .line 2376
    aget v4, v7, v5

    .line 2377
    .line 2378
    and-int/lit8 v5, v2, 0x1f

    .line 2379
    .line 2380
    ushr-int/2addr v4, v5

    .line 2381
    const/16 v18, 0x1

    .line 2382
    .line 2383
    and-int/lit8 v4, v4, 0x1

    .line 2384
    .line 2385
    if-eqz v4, :cond_69

    .line 2386
    .line 2387
    const/high16 v4, -0x1000000

    .line 2388
    .line 2389
    goto :goto_4b

    .line 2390
    :cond_69
    const/4 v4, -0x1

    .line 2391
    :goto_4b
    aput v4, v0, v3

    .line 2392
    .line 2393
    add-int/lit8 v2, v2, 0x1

    .line 2394
    .line 2395
    goto :goto_4a

    .line 2396
    :cond_6a
    add-int/lit8 v11, v11, 0x1

    .line 2397
    .line 2398
    goto :goto_49

    .line 2399
    :cond_6b
    sget-object v1, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    .line 2400
    .line 2401
    invoke-static {v9, v13, v1}, Landroid/graphics/Bitmap;->createBitmap(IILandroid/graphics/Bitmap$Config;)Landroid/graphics/Bitmap;

    .line 2402
    .line 2403
    .line 2404
    move-result-object v6

    .line 2405
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2406
    .line 2407
    .line 2408
    const/4 v10, 0x0

    .line 2409
    const/4 v11, 0x0

    .line 2410
    const/4 v8, 0x0

    .line 2411
    move v12, v9

    .line 2412
    move-object v7, v0

    .line 2413
    invoke-virtual/range {v6 .. v13}, Landroid/graphics/Bitmap;->setPixels([IIIIIII)V

    .line 2414
    .line 2415
    .line 2416
    new-instance v0, Ljava/io/ByteArrayOutputStream;

    .line 2417
    .line 2418
    invoke-direct {v0}, Ljava/io/ByteArrayOutputStream;-><init>()V

    .line 2419
    .line 2420
    .line 2421
    sget-object v1, Landroid/graphics/Bitmap$CompressFormat;->PNG:Landroid/graphics/Bitmap$CompressFormat;

    .line 2422
    .line 2423
    const/16 v2, 0x64

    .line 2424
    .line 2425
    invoke-virtual {v6, v1, v2, v0}, Landroid/graphics/Bitmap;->compress(Landroid/graphics/Bitmap$CompressFormat;ILjava/io/OutputStream;)Z

    .line 2426
    .line 2427
    .line 2428
    invoke-virtual {v6}, Landroid/graphics/Bitmap;->recycle()V

    .line 2429
    .line 2430
    .line 2431
    invoke-virtual {v0}, Ljava/io/ByteArrayOutputStream;->toByteArray()[B

    .line 2432
    .line 2433
    .line 2434
    move-result-object v0

    .line 2435
    const/4 v1, 0x2

    .line 2436
    invoke-static {v0, v1}, Landroid/util/Base64;->encodeToString([BI)Ljava/lang/String;

    .line 2437
    .line 2438
    .line 2439
    move-result-object v0

    .line 2440
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2441
    .line 2442
    .line 2443
    return-object v0

    .line 2444
    :cond_6c
    const-string v0, "Both dimensions must be greater than 0"

    .line 2445
    .line 2446
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 2447
    .line 2448
    .line 2449
    return-object p0

    .line 2450
    :cond_6d
    new-instance v1, Ljr;

    .line 2451
    .line 2452
    const-string v3, "Interleaving error: "

    .line 2453
    .line 2454
    const-string v4, " and "

    .line 2455
    .line 2456
    invoke-static {v3, v2, v4}, Lc70;->o(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 2457
    .line 2458
    .line 2459
    move-result-object v2

    .line 2460
    invoke-virtual {v0}, Lzi;->e()I

    .line 2461
    .line 2462
    .line 2463
    move-result v0

    .line 2464
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 2465
    .line 2466
    .line 2467
    const-string v0, " differ."

    .line 2468
    .line 2469
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 2470
    .line 2471
    .line 2472
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 2473
    .line 2474
    .line 2475
    move-result-object v0

    .line 2476
    const/16 v7, 0x8

    .line 2477
    .line 2478
    invoke-direct {v1, v0, v7}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 2479
    .line 2480
    .line 2481
    throw v1

    .line 2482
    :cond_6e
    const/16 v7, 0x8

    .line 2483
    .line 2484
    new-instance v0, Ljr;

    .line 2485
    .line 2486
    const-string v1, "Data bytes does not match offset"

    .line 2487
    .line 2488
    invoke-direct {v0, v1, v7}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 2489
    .line 2490
    .line 2491
    throw v0

    .line 2492
    :cond_6f
    const/16 v7, 0x8

    .line 2493
    .line 2494
    new-instance v0, Ljr;

    .line 2495
    .line 2496
    const-string v1, "Number of bits and data bytes does not match"

    .line 2497
    .line 2498
    invoke-direct {v0, v1, v7}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 2499
    .line 2500
    .line 2501
    throw v0

    .line 2502
    :cond_70
    const/16 v7, 0x8

    .line 2503
    .line 2504
    new-instance v0, Ljr;

    .line 2505
    .line 2506
    const-string v1, "Bits size does not equal capacity"

    .line 2507
    .line 2508
    invoke-direct {v0, v1, v7}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 2509
    .line 2510
    .line 2511
    throw v0

    .line 2512
    :cond_71
    new-instance v0, Ljr;

    .line 2513
    .line 2514
    iget v1, v3, Lzi;->X:I

    .line 2515
    .line 2516
    new-instance v2, Ljava/lang/StringBuilder;

    .line 2517
    .line 2518
    const-string v3, "data bits cannot fit in the QR Code"

    .line 2519
    .line 2520
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 2521
    .line 2522
    .line 2523
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 2524
    .line 2525
    .line 2526
    const-string v1, " > "

    .line 2527
    .line 2528
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 2529
    .line 2530
    .line 2531
    invoke-virtual {v2, v9}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 2532
    .line 2533
    .line 2534
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 2535
    .line 2536
    .line 2537
    move-result-object v1

    .line 2538
    const/16 v2, 0x8

    .line 2539
    .line 2540
    invoke-direct {v0, v1, v2}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 2541
    .line 2542
    .line 2543
    throw v0

    .line 2544
    :cond_72
    const/16 v2, 0x8

    .line 2545
    .line 2546
    new-instance v1, Ljr;

    .line 2547
    .line 2548
    const/16 v18, 0x1

    .line 2549
    .line 2550
    add-int/lit8 v11, v11, -0x1

    .line 2551
    .line 2552
    new-instance v3, Ljava/lang/StringBuilder;

    .line 2553
    .line 2554
    invoke-direct {v3}, Ljava/lang/StringBuilder;-><init>()V

    .line 2555
    .line 2556
    .line 2557
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 2558
    .line 2559
    .line 2560
    const-string v0, " is bigger than "

    .line 2561
    .line 2562
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 2563
    .line 2564
    .line 2565
    invoke-virtual {v3, v11}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 2566
    .line 2567
    .line 2568
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 2569
    .line 2570
    .line 2571
    move-result-object v0

    .line 2572
    invoke-direct {v1, v0, v2}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 2573
    .line 2574
    .line 2575
    throw v1

    .line 2576
    :cond_73
    move-object v14, v4

    .line 2577
    move-object v4, v2

    .line 2578
    add-int/lit8 v3, v3, 0x1

    .line 2579
    .line 2580
    move-object v2, v4

    .line 2581
    move-object v4, v14

    .line 2582
    const/16 v19, 0x0

    .line 2583
    .line 2584
    goto/16 :goto_f

    .line 2585
    .line 2586
    :cond_74
    const/16 v2, 0x8

    .line 2587
    .line 2588
    new-instance v0, Ljr;

    .line 2589
    .line 2590
    invoke-direct {v0, v11, v2}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 2591
    .line 2592
    .line 2593
    throw v0

    .line 2594
    :cond_75
    move-object v14, v4

    .line 2595
    move-object v4, v2

    .line 2596
    add-int/lit8 v10, v10, 0x1

    .line 2597
    .line 2598
    move-object v2, v4

    .line 2599
    move-object v4, v14

    .line 2600
    const/16 v19, 0x0

    .line 2601
    .line 2602
    goto/16 :goto_e

    .line 2603
    .line 2604
    :cond_76
    const/16 v2, 0x8

    .line 2605
    .line 2606
    new-instance v0, Ljr;

    .line 2607
    .line 2608
    invoke-direct {v0, v11, v2}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 2609
    .line 2610
    .line 2611
    throw v0

    .line 2612
    :cond_77
    move/from16 v15, p2

    .line 2613
    .line 2614
    new-instance v0, Ljava/lang/IllegalArgumentException;

    .line 2615
    .line 2616
    new-instance v1, Ljava/lang/StringBuilder;

    .line 2617
    .line 2618
    const-string v2, "Requested dimensions are too small: "

    .line 2619
    .line 2620
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 2621
    .line 2622
    .line 2623
    invoke-virtual {v1, v15}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 2624
    .line 2625
    .line 2626
    const/16 v2, 0x78

    .line 2627
    .line 2628
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 2629
    .line 2630
    .line 2631
    invoke-virtual {v1, v15}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 2632
    .line 2633
    .line 2634
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 2635
    .line 2636
    .line 2637
    move-result-object v1

    .line 2638
    invoke-direct {v0, v1}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 2639
    .line 2640
    .line 2641
    throw v0

    .line 2642
    :cond_78
    const/16 p0, 0x0

    .line 2643
    .line 2644
    const-string v0, "Found empty contents"

    .line 2645
    .line 2646
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 2647
    .line 2648
    .line 2649
    return-object p0
.end method


# virtual methods
.method public final encodeQr(Ljava/lang/String;DLcom/facebook/react/bridge/Promise;)V
    .locals 6
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-nez v0, :cond_0

    .line 12
    .line 13
    const-string p0, "qr_encode_empty"

    .line 14
    .line 15
    const-string p1, "\u8981\u751f\u6210\u7684\u6587\u672c\u662f\u7a7a\u7684"

    .line 16
    .line 17
    invoke-interface {p4, p0, p1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 18
    .line 19
    .line 20
    return-void

    .line 21
    :cond_0
    double-to-int v3, p2

    .line 22
    if-gtz v3, :cond_1

    .line 23
    .line 24
    const-string p0, "qr_encode_bad_size"

    .line 25
    .line 26
    const-string p1, "\u4e8c\u7ef4\u7801\u5c3a\u5bf8\u4e0d\u5bf9\uff0c\u8bf7\u91cd\u8bd5"

    .line 27
    .line 28
    invoke-interface {p4, p0, p1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    return-void

    .line 32
    :cond_1
    iget-object p2, p0, Lcom/dsh/mobile/QrEncodeModule;->executor:Ljava/util/concurrent/ExecutorService;

    .line 33
    .line 34
    new-instance v0, Lyl0;

    .line 35
    .line 36
    const/4 v5, 0x1

    .line 37
    move-object v1, p0

    .line 38
    move-object v2, p1

    .line 39
    move-object v4, p4

    .line 40
    invoke-direct/range {v0 .. v5}, Lyl0;-><init>(Ljava/lang/Object;Ljava/lang/String;ILjava/lang/Object;B)V

    .line 41
    .line 42
    .line 43
    invoke-interface {p2, v0}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 44
    .line 45
    .line 46
    return-void
.end method

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "DSHQrEncode"

    .line 2
    .line 3
    return-object p0
.end method

.method public invalidate()V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/QrEncodeModule;->executor:Ljava/util/concurrent/ExecutorService;

    .line 2
    .line 3
    invoke-interface {v0}, Ljava/util/concurrent/ExecutorService;->shutdown()V

    .line 4
    .line 5
    .line 6
    invoke-super {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->invalidate()V

    .line 7
    .line 8
    .line 9
    return-void
.end method
