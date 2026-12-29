.class public Lcom/facebook/hermes/intl/DateTimeFormat;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Lnu0;

.field public final b:Lln1;

.field public final c:Lln1;

.field public final d:Z

.field public final e:Ljava/lang/String;

.field public final f:Z

.field public final g:Ljava/lang/String;

.field public final h:Ljava/lang/Object;

.field public final i:Lka1;

.field public final j:Lqa1;

.field public final k:Lha1;

.field public final l:Lra1;

.field public final m:Lma1;

.field public final n:Lga1;

.field public final o:Lja1;

.field public final p:Lla1;

.field public final q:Lna1;

.field public final r:Lpa1;

.field public final s:Lfa1;

.field public final t:Loa1;

.field public final u:Ljava/lang/String;


# direct methods
.method public constructor <init>(Ljava/util/List;Ljava/util/Map;)V
    .locals 44
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Object;",
            ">;)V"
        }
    .end annotation

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p2

    .line 4
    .line 5
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    const/4 v2, 0x0

    .line 9
    iput-object v2, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->b:Lln1;

    .line 10
    .line 11
    iput-object v2, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->c:Lln1;

    .line 12
    .line 13
    iput-object v2, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->u:Ljava/lang/String;

    .line 14
    .line 15
    new-instance v3, Lnu0;

    .line 16
    .line 17
    const/16 v4, 0x14

    .line 18
    .line 19
    const/4 v5, 0x0

    .line 20
    invoke-direct {v3, v4, v5}, Lnu0;-><init>(BZ)V

    .line 21
    .line 22
    .line 23
    iput-object v2, v3, Lnu0;->X:Ljava/lang/Object;

    .line 24
    .line 25
    iput-object v3, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->a:Lnu0;

    .line 26
    .line 27
    const-string v3, "ca"

    .line 28
    .line 29
    const-string v4, "nu"

    .line 30
    .line 31
    const-string v6, "hc"

    .line 32
    .line 33
    filled-new-array {v3, v4, v6}, [Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object v7

    .line 37
    invoke-static {v7}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    .line 38
    .line 39
    .line 40
    move-result-object v7

    .line 41
    instance-of v8, v1, Ljava/util/HashMap;

    .line 42
    .line 43
    if-eqz v8, :cond_51

    .line 44
    .line 45
    const-string v8, "weekday"

    .line 46
    .line 47
    const-string v10, "year"

    .line 48
    .line 49
    const-string v11, "month"

    .line 50
    .line 51
    const-string v12, "day"

    .line 52
    .line 53
    filled-new-array {v8, v10, v11, v12}, [Ljava/lang/String;

    .line 54
    .line 55
    .line 56
    move-result-object v13

    .line 57
    move-object/from16 v17, v2

    .line 58
    .line 59
    move v15, v5

    .line 60
    const/16 v16, 0x1

    .line 61
    .line 62
    :goto_0
    const/4 v2, 0x4

    .line 63
    if-ge v15, v2, :cond_1

    .line 64
    .line 65
    aget-object v2, v13, v15

    .line 66
    .line 67
    invoke-static {v2, v1}, Lld3;->a(Ljava/lang/String;Ljava/util/Map;)Ljava/lang/Object;

    .line 68
    .line 69
    .line 70
    move-result-object v2

    .line 71
    instance-of v2, v2, Lsg1;

    .line 72
    .line 73
    if-nez v2, :cond_0

    .line 74
    .line 75
    move/from16 v16, v5

    .line 76
    .line 77
    :cond_0
    add-int/lit8 v15, v15, 0x1

    .line 78
    .line 79
    goto :goto_0

    .line 80
    :cond_1
    const-string v13, "hour"

    .line 81
    .line 82
    const-string v15, "minute"

    .line 83
    .line 84
    const-string v2, "second"

    .line 85
    .line 86
    filled-new-array {v13, v15, v2}, [Ljava/lang/String;

    .line 87
    .line 88
    .line 89
    move-result-object v19

    .line 90
    const/16 v21, 0x1

    .line 91
    .line 92
    :goto_1
    const/4 v14, 0x3

    .line 93
    if-ge v5, v14, :cond_3

    .line 94
    .line 95
    aget-object v14, v19, v5

    .line 96
    .line 97
    invoke-static {v14, v1}, Lld3;->a(Ljava/lang/String;Ljava/util/Map;)Ljava/lang/Object;

    .line 98
    .line 99
    .line 100
    move-result-object v14

    .line 101
    instance-of v14, v14, Lsg1;

    .line 102
    .line 103
    if-nez v14, :cond_2

    .line 104
    .line 105
    const/16 v16, 0x0

    .line 106
    .line 107
    :cond_2
    add-int/lit8 v5, v5, 0x1

    .line 108
    .line 109
    goto :goto_1

    .line 110
    :cond_3
    const-string v5, "dateStyle"

    .line 111
    .line 112
    invoke-static {v5, v1}, Lld3;->a(Ljava/lang/String;Ljava/util/Map;)Ljava/lang/Object;

    .line 113
    .line 114
    .line 115
    move-result-object v9

    .line 116
    instance-of v9, v9, Lsg1;

    .line 117
    .line 118
    const-string v14, "timeStyle"

    .line 119
    .line 120
    if-eqz v9, :cond_4

    .line 121
    .line 122
    invoke-static {v14, v1}, Lld3;->a(Ljava/lang/String;Ljava/util/Map;)Ljava/lang/Object;

    .line 123
    .line 124
    .line 125
    move-result-object v9

    .line 126
    instance-of v9, v9, Lsg1;

    .line 127
    .line 128
    if-nez v9, :cond_5

    .line 129
    .line 130
    :cond_4
    const/16 v16, 0x0

    .line 131
    .line 132
    :cond_5
    const-string v9, "numeric"

    .line 133
    .line 134
    if-eqz v16, :cond_6

    .line 135
    .line 136
    filled-new-array {v10, v11, v12}, [Ljava/lang/String;

    .line 137
    .line 138
    .line 139
    move-result-object v16

    .line 140
    move-object/from16 v24, v5

    .line 141
    .line 142
    move-object/from16 v23, v14

    .line 143
    .line 144
    const/4 v14, 0x0

    .line 145
    :goto_2
    const/4 v5, 0x3

    .line 146
    if-ge v14, v5, :cond_7

    .line 147
    .line 148
    aget-object v5, v16, v14

    .line 149
    .line 150
    move/from16 v25, v14

    .line 151
    .line 152
    move-object v14, v1

    .line 153
    check-cast v14, Ljava/util/HashMap;

    .line 154
    .line 155
    invoke-virtual {v14, v5, v9}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 156
    .line 157
    .line 158
    add-int/lit8 v14, v25, 0x1

    .line 159
    .line 160
    goto :goto_2

    .line 161
    :cond_6
    move-object/from16 v24, v5

    .line 162
    .line 163
    move-object/from16 v23, v14

    .line 164
    .line 165
    :cond_7
    new-instance v5, Ljava/util/HashMap;

    .line 166
    .line 167
    invoke-direct {v5}, Ljava/util/HashMap;-><init>()V

    .line 168
    .line 169
    .line 170
    sget-object v14, Lif1;->c:[Ljava/lang/String;

    .line 171
    .line 172
    move-object/from16 v16, v2

    .line 173
    .line 174
    const-string v2, "localeMatcher"

    .line 175
    .line 176
    move-object/from16 v25, v15

    .line 177
    .line 178
    const/4 v15, 0x2

    .line 179
    move-object/from16 v26, v13

    .line 180
    .line 181
    const-string v13, "best fit"

    .line 182
    .line 183
    invoke-static {v1, v2, v15, v14, v13}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 184
    .line 185
    .line 186
    move-result-object v14

    .line 187
    invoke-virtual {v5, v2, v14}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 188
    .line 189
    .line 190
    const-string v2, "calendar"

    .line 191
    .line 192
    sget-object v14, Lld3;->a:Lsg1;

    .line 193
    .line 194
    invoke-static {v1, v2, v15, v14, v14}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 195
    .line 196
    .line 197
    move-result-object v2

    .line 198
    instance-of v15, v2, Lsg1;

    .line 199
    .line 200
    if-nez v15, :cond_8

    .line 201
    .line 202
    move-object v15, v2

    .line 203
    check-cast v15, Ljava/lang/String;

    .line 204
    .line 205
    invoke-virtual {v15}, Ljava/lang/String;->length()I

    .line 206
    .line 207
    .line 208
    move-result v28

    .line 209
    move-object/from16 v29, v12

    .line 210
    .line 211
    add-int/lit8 v12, v28, -0x1

    .line 212
    .line 213
    invoke-static {v12, v15}, Luh3;->b(ILjava/lang/String;)Z

    .line 214
    .line 215
    .line 216
    move-result v12

    .line 217
    if-nez v12, :cond_9

    .line 218
    .line 219
    new-instance v0, Ljr;

    .line 220
    .line 221
    const-string v1, "Invalid calendar option !"

    .line 222
    .line 223
    const/4 v2, 0x5

    .line 224
    invoke-direct {v0, v1, v2}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 225
    .line 226
    .line 227
    throw v0

    .line 228
    :cond_8
    move-object/from16 v29, v12

    .line 229
    .line 230
    :cond_9
    invoke-virtual {v5, v3, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 231
    .line 232
    .line 233
    const-string v2, "numberingSystem"

    .line 234
    .line 235
    const/4 v12, 0x2

    .line 236
    invoke-static {v1, v2, v12, v14, v14}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 237
    .line 238
    .line 239
    move-result-object v2

    .line 240
    instance-of v12, v2, Lsg1;

    .line 241
    .line 242
    if-nez v12, :cond_a

    .line 243
    .line 244
    move-object v12, v2

    .line 245
    check-cast v12, Ljava/lang/String;

    .line 246
    .line 247
    invoke-virtual {v12}, Ljava/lang/String;->length()I

    .line 248
    .line 249
    .line 250
    move-result v15

    .line 251
    add-int/lit8 v15, v15, -0x1

    .line 252
    .line 253
    invoke-static {v15, v12}, Luh3;->b(ILjava/lang/String;)Z

    .line 254
    .line 255
    .line 256
    move-result v12

    .line 257
    if-nez v12, :cond_a

    .line 258
    .line 259
    new-instance v0, Ljr;

    .line 260
    .line 261
    const-string v1, "Invalid numbering system !"

    .line 262
    .line 263
    const/4 v2, 0x5

    .line 264
    invoke-direct {v0, v1, v2}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 265
    .line 266
    .line 267
    throw v0

    .line 268
    :cond_a
    invoke-virtual {v5, v4, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 269
    .line 270
    .line 271
    const-string v2, "hour12"

    .line 272
    .line 273
    move/from16 v12, v21

    .line 274
    .line 275
    invoke-static {v1, v2, v12, v14, v14}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 276
    .line 277
    .line 278
    move-result-object v2

    .line 279
    const-string v12, "hourCycle"

    .line 280
    .line 281
    const-string v15, "h11"

    .line 282
    .line 283
    move-object/from16 v28, v11

    .line 284
    .line 285
    const-string v11, "h12"

    .line 286
    .line 287
    move-object/from16 v30, v10

    .line 288
    .line 289
    const-string v10, "h23"

    .line 290
    .line 291
    move-object/from16 v31, v9

    .line 292
    .line 293
    const-string v9, "h24"

    .line 294
    .line 295
    move-object/from16 v32, v8

    .line 296
    .line 297
    filled-new-array {v15, v11, v10, v9}, [Ljava/lang/String;

    .line 298
    .line 299
    .line 300
    move-result-object v8

    .line 301
    move-object/from16 v33, v9

    .line 302
    .line 303
    const/4 v9, 0x2

    .line 304
    invoke-static {v1, v12, v9, v8, v14}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 305
    .line 306
    .line 307
    move-result-object v8

    .line 308
    instance-of v9, v2, Lsg1;

    .line 309
    .line 310
    if-nez v9, :cond_b

    .line 311
    .line 312
    sget-object v8, Lld3;->b:Lrg1;

    .line 313
    .line 314
    :cond_b
    invoke-virtual {v5, v6, v8}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 315
    .line 316
    .line 317
    move-object/from16 v8, p1

    .line 318
    .line 319
    invoke-static {v8, v5, v7}, Lwi3;->c(Ljava/util/List;Ljava/util/HashMap;Ljava/util/List;)Ljava/util/HashMap;

    .line 320
    .line 321
    .line 322
    move-result-object v5

    .line 323
    const-string v7, "locale"

    .line 324
    .line 325
    invoke-virtual {v5, v7}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 326
    .line 327
    .line 328
    move-result-object v7

    .line 329
    check-cast v7, Lln1;

    .line 330
    .line 331
    iput-object v7, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->b:Lln1;

    .line 332
    .line 333
    invoke-virtual {v7}, Lln1;->b()V

    .line 334
    .line 335
    .line 336
    new-instance v8, Lln1;

    .line 337
    .line 338
    iget-object v7, v7, Lln1;->a:Landroid/icu/util/ULocale;

    .line 339
    .line 340
    invoke-direct {v8, v7}, Lln1;-><init>(Landroid/icu/util/ULocale;)V

    .line 341
    .line 342
    .line 343
    iput-object v8, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->c:Lln1;

    .line 344
    .line 345
    invoke-static {v3, v5}, Lld3;->a(Ljava/lang/String;Ljava/util/Map;)Ljava/lang/Object;

    .line 346
    .line 347
    .line 348
    move-result-object v7

    .line 349
    instance-of v8, v7, Lrg1;

    .line 350
    .line 351
    if-nez v8, :cond_c

    .line 352
    .line 353
    const/4 v8, 0x0

    .line 354
    iput-boolean v8, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->d:Z

    .line 355
    .line 356
    check-cast v7, Ljava/lang/String;

    .line 357
    .line 358
    iput-object v7, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->e:Ljava/lang/String;

    .line 359
    .line 360
    goto :goto_3

    .line 361
    :cond_c
    const/4 v12, 0x1

    .line 362
    iput-boolean v12, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->d:Z

    .line 363
    .line 364
    iget-object v7, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->b:Lln1;

    .line 365
    .line 366
    invoke-virtual {v7}, Lln1;->b()V

    .line 367
    .line 368
    .line 369
    iget-object v7, v7, Lln1;->a:Landroid/icu/util/ULocale;

    .line 370
    .line 371
    const/4 v8, 0x3

    .line 372
    invoke-static {v8, v7}, Landroid/icu/text/DateFormat;->getDateInstance(ILandroid/icu/util/ULocale;)Landroid/icu/text/DateFormat;

    .line 373
    .line 374
    .line 375
    move-result-object v7

    .line 376
    invoke-virtual {v7}, Landroid/icu/text/DateFormat;->getCalendar()Landroid/icu/util/Calendar;

    .line 377
    .line 378
    .line 379
    move-result-object v7

    .line 380
    invoke-virtual {v7}, Landroid/icu/util/Calendar;->getType()Ljava/lang/String;

    .line 381
    .line 382
    .line 383
    move-result-object v7

    .line 384
    sget-object v8, Lk13;->d:Lri0;

    .line 385
    .line 386
    invoke-virtual {v8, v7}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 387
    .line 388
    .line 389
    move-result v12

    .line 390
    if-eqz v12, :cond_d

    .line 391
    .line 392
    invoke-virtual {v8, v7}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 393
    .line 394
    .line 395
    move-result-object v7

    .line 396
    check-cast v7, Ljava/lang/String;

    .line 397
    .line 398
    :cond_d
    iput-object v7, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->e:Ljava/lang/String;

    .line 399
    .line 400
    :goto_3
    invoke-static {v4, v5}, Lld3;->a(Ljava/lang/String;Ljava/util/Map;)Ljava/lang/Object;

    .line 401
    .line 402
    .line 403
    move-result-object v7

    .line 404
    instance-of v8, v7, Lrg1;

    .line 405
    .line 406
    if-nez v8, :cond_e

    .line 407
    .line 408
    const/4 v8, 0x0

    .line 409
    iput-boolean v8, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->f:Z

    .line 410
    .line 411
    check-cast v7, Ljava/lang/String;

    .line 412
    .line 413
    iput-object v7, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->g:Ljava/lang/String;

    .line 414
    .line 415
    goto :goto_4

    .line 416
    :cond_e
    const/4 v12, 0x1

    .line 417
    iput-boolean v12, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->f:Z

    .line 418
    .line 419
    iget-object v7, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->b:Lln1;

    .line 420
    .line 421
    invoke-virtual {v7}, Lln1;->b()V

    .line 422
    .line 423
    .line 424
    iget-object v7, v7, Lln1;->a:Landroid/icu/util/ULocale;

    .line 425
    .line 426
    invoke-static {v7}, Landroid/icu/text/NumberingSystem;->getInstance(Landroid/icu/util/ULocale;)Landroid/icu/text/NumberingSystem;

    .line 427
    .line 428
    .line 429
    move-result-object v7

    .line 430
    invoke-virtual {v7}, Landroid/icu/text/NumberingSystem;->getName()Ljava/lang/String;

    .line 431
    .line 432
    .line 433
    move-result-object v7

    .line 434
    iput-object v7, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->g:Ljava/lang/String;

    .line 435
    .line 436
    :goto_4
    invoke-static {v6, v5}, Lld3;->a(Ljava/lang/String;Ljava/util/Map;)Ljava/lang/Object;

    .line 437
    .line 438
    .line 439
    move-result-object v5

    .line 440
    const-string v7, "timeZone"

    .line 441
    .line 442
    invoke-static {v7, v1}, Lld3;->a(Ljava/lang/String;Ljava/util/Map;)Ljava/lang/Object;

    .line 443
    .line 444
    .line 445
    move-result-object v7

    .line 446
    instance-of v8, v7, Lsg1;

    .line 447
    .line 448
    if-eqz v8, :cond_f

    .line 449
    .line 450
    iget-object v7, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->b:Lln1;

    .line 451
    .line 452
    invoke-virtual {v7}, Lln1;->b()V

    .line 453
    .line 454
    .line 455
    iget-object v7, v7, Lln1;->a:Landroid/icu/util/ULocale;

    .line 456
    .line 457
    invoke-static {v7}, Landroid/icu/util/Calendar;->getInstance(Landroid/icu/util/ULocale;)Landroid/icu/util/Calendar;

    .line 458
    .line 459
    .line 460
    move-result-object v7

    .line 461
    invoke-virtual {v7}, Landroid/icu/util/Calendar;->getTimeZone()Landroid/icu/util/TimeZone;

    .line 462
    .line 463
    .line 464
    move-result-object v7

    .line 465
    invoke-virtual {v7}, Landroid/icu/util/TimeZone;->getID()Ljava/lang/String;

    .line 466
    .line 467
    .line 468
    move-result-object v7

    .line 469
    goto :goto_6

    .line 470
    :cond_f
    invoke-virtual {v7}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 471
    .line 472
    .line 473
    move-result-object v7

    .line 474
    invoke-static {}, Ljava/util/TimeZone;->getAvailableIDs()[Ljava/lang/String;

    .line 475
    .line 476
    .line 477
    move-result-object v8

    .line 478
    array-length v12, v8

    .line 479
    move-object/from16 p1, v7

    .line 480
    .line 481
    const/4 v7, 0x0

    .line 482
    :goto_5
    if-ge v7, v12, :cond_50

    .line 483
    .line 484
    aget-object v34, v8, v7

    .line 485
    .line 486
    move/from16 v35, v7

    .line 487
    .line 488
    invoke-static/range {v34 .. v34}, Lcom/facebook/hermes/intl/DateTimeFormat;->a(Ljava/lang/String;)Ljava/lang/String;

    .line 489
    .line 490
    .line 491
    move-result-object v7

    .line 492
    move-object/from16 v36, v8

    .line 493
    .line 494
    invoke-static/range {p1 .. p1}, Lcom/facebook/hermes/intl/DateTimeFormat;->a(Ljava/lang/String;)Ljava/lang/String;

    .line 495
    .line 496
    .line 497
    move-result-object v8

    .line 498
    invoke-virtual {v7, v8}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 499
    .line 500
    .line 501
    move-result v7

    .line 502
    if-eqz v7, :cond_4f

    .line 503
    .line 504
    move-object/from16 v7, v34

    .line 505
    .line 506
    :goto_6
    iput-object v7, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->u:Ljava/lang/String;

    .line 507
    .line 508
    const-string v7, "basic"

    .line 509
    .line 510
    filled-new-array {v7, v13}, [Ljava/lang/String;

    .line 511
    .line 512
    .line 513
    move-result-object v7

    .line 514
    const-string v8, "formatMatcher"

    .line 515
    .line 516
    const/4 v12, 0x2

    .line 517
    invoke-static {v1, v8, v12, v7, v13}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 518
    .line 519
    .line 520
    move-result-object v7

    .line 521
    const-class v8, Lia1;

    .line 522
    .line 523
    check-cast v7, Ljava/lang/String;

    .line 524
    .line 525
    invoke-static {v8, v7}, Lxu3;->d(Ljava/lang/Class;Ljava/lang/Object;)Ljava/lang/Enum;

    .line 526
    .line 527
    .line 528
    move-result-object v7

    .line 529
    check-cast v7, Lia1;

    .line 530
    .line 531
    const-string v7, "long"

    .line 532
    .line 533
    const-string v8, "short"

    .line 534
    .line 535
    const-string v13, "narrow"

    .line 536
    .line 537
    move/from16 v34, v9

    .line 538
    .line 539
    filled-new-array {v7, v8, v13}, [Ljava/lang/String;

    .line 540
    .line 541
    .line 542
    move-result-object v9

    .line 543
    move-object/from16 v37, v4

    .line 544
    .line 545
    move-object/from16 v4, v32

    .line 546
    .line 547
    invoke-static {v1, v4, v12, v9, v14}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 548
    .line 549
    .line 550
    move-result-object v4

    .line 551
    const-class v9, Lqa1;

    .line 552
    .line 553
    invoke-static {v9, v4}, Lxu3;->d(Ljava/lang/Class;Ljava/lang/Object;)Ljava/lang/Enum;

    .line 554
    .line 555
    .line 556
    move-result-object v4

    .line 557
    check-cast v4, Lqa1;

    .line 558
    .line 559
    iput-object v4, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->j:Lqa1;

    .line 560
    .line 561
    const-string v4, "era"

    .line 562
    .line 563
    filled-new-array {v7, v8, v13}, [Ljava/lang/String;

    .line 564
    .line 565
    .line 566
    move-result-object v9

    .line 567
    invoke-static {v1, v4, v12, v9, v14}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 568
    .line 569
    .line 570
    move-result-object v4

    .line 571
    const-class v9, Lha1;

    .line 572
    .line 573
    invoke-static {v9, v4}, Lxu3;->d(Ljava/lang/Class;Ljava/lang/Object;)Ljava/lang/Enum;

    .line 574
    .line 575
    .line 576
    move-result-object v4

    .line 577
    check-cast v4, Lha1;

    .line 578
    .line 579
    iput-object v4, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->k:Lha1;

    .line 580
    .line 581
    const-string v4, "2-digit"

    .line 582
    .line 583
    move-object/from16 v9, v31

    .line 584
    .line 585
    move-object/from16 v31, v3

    .line 586
    .line 587
    filled-new-array {v9, v4}, [Ljava/lang/String;

    .line 588
    .line 589
    .line 590
    move-result-object v3

    .line 591
    move-object/from16 v32, v10

    .line 592
    .line 593
    move-object/from16 v10, v30

    .line 594
    .line 595
    invoke-static {v1, v10, v12, v3, v14}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 596
    .line 597
    .line 598
    move-result-object v3

    .line 599
    const-class v10, Lra1;

    .line 600
    .line 601
    invoke-static {v10, v3}, Lxu3;->d(Ljava/lang/Class;Ljava/lang/Object;)Ljava/lang/Enum;

    .line 602
    .line 603
    .line 604
    move-result-object v3

    .line 605
    check-cast v3, Lra1;

    .line 606
    .line 607
    iput-object v3, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->l:Lra1;

    .line 608
    .line 609
    filled-new-array {v9, v4, v7, v8, v13}, [Ljava/lang/String;

    .line 610
    .line 611
    .line 612
    move-result-object v3

    .line 613
    move-object/from16 v10, v28

    .line 614
    .line 615
    invoke-static {v1, v10, v12, v3, v14}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 616
    .line 617
    .line 618
    move-result-object v3

    .line 619
    const-class v10, Lma1;

    .line 620
    .line 621
    invoke-static {v10, v3}, Lxu3;->d(Ljava/lang/Class;Ljava/lang/Object;)Ljava/lang/Enum;

    .line 622
    .line 623
    .line 624
    move-result-object v3

    .line 625
    check-cast v3, Lma1;

    .line 626
    .line 627
    iput-object v3, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->m:Lma1;

    .line 628
    .line 629
    filled-new-array {v9, v4}, [Ljava/lang/String;

    .line 630
    .line 631
    .line 632
    move-result-object v3

    .line 633
    move-object/from16 v10, v29

    .line 634
    .line 635
    invoke-static {v1, v10, v12, v3, v14}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 636
    .line 637
    .line 638
    move-result-object v3

    .line 639
    const-class v10, Lga1;

    .line 640
    .line 641
    invoke-static {v10, v3}, Lxu3;->d(Ljava/lang/Class;Ljava/lang/Object;)Ljava/lang/Enum;

    .line 642
    .line 643
    .line 644
    move-result-object v3

    .line 645
    check-cast v3, Lga1;

    .line 646
    .line 647
    iput-object v3, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->n:Lga1;

    .line 648
    .line 649
    filled-new-array {v9, v4}, [Ljava/lang/String;

    .line 650
    .line 651
    .line 652
    move-result-object v3

    .line 653
    move-object/from16 v10, v26

    .line 654
    .line 655
    invoke-static {v1, v10, v12, v3, v14}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 656
    .line 657
    .line 658
    move-result-object v3

    .line 659
    const-class v10, Lja1;

    .line 660
    .line 661
    invoke-static {v10, v3}, Lxu3;->d(Ljava/lang/Class;Ljava/lang/Object;)Ljava/lang/Enum;

    .line 662
    .line 663
    .line 664
    move-result-object v10

    .line 665
    check-cast v10, Lja1;

    .line 666
    .line 667
    iput-object v10, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->o:Lja1;

    .line 668
    .line 669
    filled-new-array {v9, v4}, [Ljava/lang/String;

    .line 670
    .line 671
    .line 672
    move-result-object v10

    .line 673
    move-object/from16 v13, v25

    .line 674
    .line 675
    invoke-static {v1, v13, v12, v10, v14}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 676
    .line 677
    .line 678
    move-result-object v10

    .line 679
    const-class v13, Lla1;

    .line 680
    .line 681
    invoke-static {v13, v10}, Lxu3;->d(Ljava/lang/Class;Ljava/lang/Object;)Ljava/lang/Enum;

    .line 682
    .line 683
    .line 684
    move-result-object v10

    .line 685
    check-cast v10, Lla1;

    .line 686
    .line 687
    iput-object v10, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->p:Lla1;

    .line 688
    .line 689
    filled-new-array {v9, v4}, [Ljava/lang/String;

    .line 690
    .line 691
    .line 692
    move-result-object v4

    .line 693
    move-object/from16 v9, v16

    .line 694
    .line 695
    invoke-static {v1, v9, v12, v4, v14}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 696
    .line 697
    .line 698
    move-result-object v4

    .line 699
    const-class v9, Lna1;

    .line 700
    .line 701
    invoke-static {v9, v4}, Lxu3;->d(Ljava/lang/Class;Ljava/lang/Object;)Ljava/lang/Enum;

    .line 702
    .line 703
    .line 704
    move-result-object v4

    .line 705
    check-cast v4, Lna1;

    .line 706
    .line 707
    iput-object v4, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->q:Lna1;

    .line 708
    .line 709
    const-string v42, "shortOffset"

    .line 710
    .line 711
    const-string v43, "shortGeneric"

    .line 712
    .line 713
    const-string v38, "long"

    .line 714
    .line 715
    const-string v39, "longOffset"

    .line 716
    .line 717
    const-string v40, "longGeneric"

    .line 718
    .line 719
    const-string v41, "short"

    .line 720
    .line 721
    filled-new-array/range {v38 .. v43}, [Ljava/lang/String;

    .line 722
    .line 723
    .line 724
    move-result-object v4

    .line 725
    const-string v9, "timeZoneName"

    .line 726
    .line 727
    const/4 v12, 0x2

    .line 728
    invoke-static {v1, v9, v12, v4, v14}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 729
    .line 730
    .line 731
    move-result-object v4

    .line 732
    const-class v9, Lpa1;

    .line 733
    .line 734
    invoke-static {v9, v4}, Lxu3;->d(Ljava/lang/Class;Ljava/lang/Object;)Ljava/lang/Enum;

    .line 735
    .line 736
    .line 737
    move-result-object v4

    .line 738
    check-cast v4, Lpa1;

    .line 739
    .line 740
    iput-object v4, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->r:Lpa1;

    .line 741
    .line 742
    const-string v4, "full"

    .line 743
    .line 744
    const-string v9, "medium"

    .line 745
    .line 746
    filled-new-array {v4, v7, v9, v8}, [Ljava/lang/String;

    .line 747
    .line 748
    .line 749
    move-result-object v10

    .line 750
    move-object/from16 v13, v24

    .line 751
    .line 752
    invoke-static {v1, v13, v12, v10, v14}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 753
    .line 754
    .line 755
    move-result-object v10

    .line 756
    const-class v13, Lfa1;

    .line 757
    .line 758
    invoke-static {v13, v10}, Lxu3;->d(Ljava/lang/Class;Ljava/lang/Object;)Ljava/lang/Enum;

    .line 759
    .line 760
    .line 761
    move-result-object v10

    .line 762
    check-cast v10, Lfa1;

    .line 763
    .line 764
    iput-object v10, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->s:Lfa1;

    .line 765
    .line 766
    filled-new-array {v4, v7, v9, v8}, [Ljava/lang/String;

    .line 767
    .line 768
    .line 769
    move-result-object v4

    .line 770
    move-object/from16 v7, v23

    .line 771
    .line 772
    invoke-static {v1, v7, v12, v4, v14}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 773
    .line 774
    .line 775
    move-result-object v1

    .line 776
    const-class v4, Loa1;

    .line 777
    .line 778
    invoke-static {v4, v1}, Lxu3;->d(Ljava/lang/Class;Ljava/lang/Object;)Ljava/lang/Enum;

    .line 779
    .line 780
    .line 781
    move-result-object v4

    .line 782
    check-cast v4, Loa1;

    .line 783
    .line 784
    iput-object v4, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->t:Loa1;

    .line 785
    .line 786
    instance-of v3, v3, Lsg1;

    .line 787
    .line 788
    sget-object v7, Lka1;->W:Lka1;

    .line 789
    .line 790
    sget-object v8, Lka1;->X:Lka1;

    .line 791
    .line 792
    sget-object v9, Lka1;->Z:Lka1;

    .line 793
    .line 794
    sget-object v10, Lka1;->Y:Lka1;

    .line 795
    .line 796
    if-eqz v3, :cond_10

    .line 797
    .line 798
    instance-of v1, v1, Lsg1;

    .line 799
    .line 800
    if-eqz v1, :cond_10

    .line 801
    .line 802
    sget-object v1, Lka1;->a0:Lka1;

    .line 803
    .line 804
    iput-object v1, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->i:Lka1;

    .line 805
    .line 806
    const/16 p1, 0x68

    .line 807
    .line 808
    goto/16 :goto_c

    .line 809
    .line 810
    :cond_10
    iget-object v1, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->b:Lln1;

    .line 811
    .line 812
    :try_start_0
    invoke-virtual {v1}, Lln1;->b()V

    .line 813
    .line 814
    .line 815
    iget-object v1, v1, Lln1;->a:Landroid/icu/util/ULocale;

    .line 816
    .line 817
    const/4 v3, 0x0

    .line 818
    invoke-static {v3, v1}, Landroid/icu/text/DateFormat;->getTimeInstance(ILandroid/icu/util/ULocale;)Landroid/icu/text/DateFormat;

    .line 819
    .line 820
    .line 821
    move-result-object v1

    .line 822
    check-cast v1, Landroid/icu/text/SimpleDateFormat;

    .line 823
    .line 824
    invoke-virtual {v1}, Landroid/icu/text/SimpleDateFormat;->toPattern()Ljava/lang/String;

    .line 825
    .line 826
    .line 827
    move-result-object v1

    .line 828
    new-instance v12, Ljava/lang/StringBuilder;

    .line 829
    .line 830
    invoke-direct {v12}, Ljava/lang/StringBuilder;-><init>()V

    .line 831
    .line 832
    .line 833
    move v13, v3

    .line 834
    :goto_7
    invoke-virtual {v1}, Ljava/lang/String;->length()I

    .line 835
    .line 836
    .line 837
    move-result v14

    .line 838
    if-ge v3, v14, :cond_15

    .line 839
    .line 840
    invoke-virtual {v1, v3}, Ljava/lang/String;->charAt(I)C

    .line 841
    .line 842
    .line 843
    move-result v14
    :try_end_0
    .catch Ljava/lang/ClassCastException; {:try_start_0 .. :try_end_0} :catch_0

    .line 844
    const/16 p1, 0x68

    .line 845
    .line 846
    const/16 v4, 0x27

    .line 847
    .line 848
    if-ne v14, v4, :cond_11

    .line 849
    .line 850
    xor-int/lit8 v13, v13, 0x1

    .line 851
    .line 852
    goto :goto_8

    .line 853
    :cond_11
    if-nez v13, :cond_14

    .line 854
    .line 855
    const/16 v4, 0x41

    .line 856
    .line 857
    if-lt v14, v4, :cond_12

    .line 858
    .line 859
    const/16 v4, 0x5a

    .line 860
    .line 861
    if-le v14, v4, :cond_13

    .line 862
    .line 863
    :cond_12
    const/16 v4, 0x61

    .line 864
    .line 865
    if-lt v14, v4, :cond_14

    .line 866
    .line 867
    const/16 v4, 0x7a

    .line 868
    .line 869
    if-gt v14, v4, :cond_14

    .line 870
    .line 871
    :cond_13
    :try_start_1
    invoke-virtual {v1, v3}, Ljava/lang/String;->charAt(I)C

    .line 872
    .line 873
    .line 874
    move-result v4

    .line 875
    invoke-virtual {v12, v4}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 876
    .line 877
    .line 878
    :cond_14
    :goto_8
    add-int/lit8 v3, v3, 0x1

    .line 879
    .line 880
    goto :goto_7

    .line 881
    :cond_15
    const/16 p1, 0x68

    .line 882
    .line 883
    invoke-virtual {v12}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 884
    .line 885
    .line 886
    move-result-object v1

    .line 887
    invoke-static/range {p1 .. p1}, Ljava/lang/String;->valueOf(C)Ljava/lang/String;

    .line 888
    .line 889
    .line 890
    move-result-object v3

    .line 891
    invoke-virtual {v1, v3}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    .line 892
    .line 893
    .line 894
    move-result v3

    .line 895
    if-eqz v3, :cond_16

    .line 896
    .line 897
    move-object v1, v8

    .line 898
    goto :goto_9

    .line 899
    :cond_16
    const/16 v3, 0x4b

    .line 900
    .line 901
    invoke-static {v3}, Ljava/lang/String;->valueOf(C)Ljava/lang/String;

    .line 902
    .line 903
    .line 904
    move-result-object v3

    .line 905
    invoke-virtual {v1, v3}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    .line 906
    .line 907
    .line 908
    move-result v3

    .line 909
    if-eqz v3, :cond_17

    .line 910
    .line 911
    move-object v1, v7

    .line 912
    goto :goto_9

    .line 913
    :cond_17
    const/16 v3, 0x48

    .line 914
    .line 915
    invoke-static {v3}, Ljava/lang/String;->valueOf(C)Ljava/lang/String;

    .line 916
    .line 917
    .line 918
    move-result-object v3

    .line 919
    invoke-virtual {v1, v3}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    .line 920
    .line 921
    .line 922
    move-result v1
    :try_end_1
    .catch Ljava/lang/ClassCastException; {:try_start_1 .. :try_end_1} :catch_1

    .line 923
    if-eqz v1, :cond_18

    .line 924
    .line 925
    move-object v1, v10

    .line 926
    goto :goto_9

    .line 927
    :catch_0
    const/16 p1, 0x68

    .line 928
    .line 929
    :catch_1
    :cond_18
    move-object v1, v9

    .line 930
    :goto_9
    instance-of v3, v5, Lrg1;

    .line 931
    .line 932
    if-eqz v3, :cond_19

    .line 933
    .line 934
    move-object v3, v1

    .line 935
    goto :goto_a

    .line 936
    :cond_19
    const-class v3, Lka1;

    .line 937
    .line 938
    invoke-static {v3, v5}, Lxu3;->d(Ljava/lang/Class;Ljava/lang/Object;)Ljava/lang/Enum;

    .line 939
    .line 940
    .line 941
    move-result-object v3

    .line 942
    check-cast v3, Lka1;

    .line 943
    .line 944
    :goto_a
    if-nez v34, :cond_1d

    .line 945
    .line 946
    move-object v3, v2

    .line 947
    check-cast v3, Ljava/lang/Boolean;

    .line 948
    .line 949
    invoke-virtual {v3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 950
    .line 951
    .line 952
    move-result v3

    .line 953
    if-eqz v3, :cond_1b

    .line 954
    .line 955
    if-eq v1, v7, :cond_1a

    .line 956
    .line 957
    if-eq v1, v10, :cond_1a

    .line 958
    .line 959
    move-object v1, v8

    .line 960
    goto :goto_b

    .line 961
    :cond_1a
    move-object v1, v7

    .line 962
    goto :goto_b

    .line 963
    :cond_1b
    if-eq v1, v7, :cond_1c

    .line 964
    .line 965
    if-eq v1, v10, :cond_1c

    .line 966
    .line 967
    move-object v1, v9

    .line 968
    goto :goto_b

    .line 969
    :cond_1c
    move-object v1, v10

    .line 970
    goto :goto_b

    .line 971
    :cond_1d
    move-object v1, v3

    .line 972
    :goto_b
    iput-object v1, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->i:Lka1;

    .line 973
    .line 974
    :goto_c
    iput-object v2, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->h:Ljava/lang/Object;

    .line 975
    .line 976
    iget-object v3, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->a:Lnu0;

    .line 977
    .line 978
    iget-object v4, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->b:Lln1;

    .line 979
    .line 980
    iget-boolean v5, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->d:Z

    .line 981
    .line 982
    const-string v12, ""

    .line 983
    .line 984
    if-eqz v5, :cond_1e

    .line 985
    .line 986
    move-object v5, v12

    .line 987
    goto :goto_d

    .line 988
    :cond_1e
    iget-object v5, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->e:Ljava/lang/String;

    .line 989
    .line 990
    :goto_d
    iget-boolean v13, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->f:Z

    .line 991
    .line 992
    if-eqz v13, :cond_1f

    .line 993
    .line 994
    move-object v13, v12

    .line 995
    goto :goto_e

    .line 996
    :cond_1f
    iget-object v13, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->g:Ljava/lang/String;

    .line 997
    .line 998
    :goto_e
    iget-object v14, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->j:Lqa1;

    .line 999
    .line 1000
    move-object/from16 p2, v12

    .line 1001
    .line 1002
    iget-object v12, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->k:Lha1;

    .line 1003
    .line 1004
    move-object/from16 v16, v12

    .line 1005
    .line 1006
    iget-object v12, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->l:Lra1;

    .line 1007
    .line 1008
    move-object/from16 v20, v12

    .line 1009
    .line 1010
    iget-object v12, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->m:Lma1;

    .line 1011
    .line 1012
    move-object/from16 v23, v12

    .line 1013
    .line 1014
    iget-object v12, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->n:Lga1;

    .line 1015
    .line 1016
    move-object/from16 v24, v12

    .line 1017
    .line 1018
    iget-object v12, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->o:Lja1;

    .line 1019
    .line 1020
    move-object/from16 v25, v12

    .line 1021
    .line 1022
    iget-object v12, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->p:Lla1;

    .line 1023
    .line 1024
    move-object/from16 v26, v12

    .line 1025
    .line 1026
    iget-object v12, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->q:Lna1;

    .line 1027
    .line 1028
    move-object/from16 v28, v12

    .line 1029
    .line 1030
    iget-object v12, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->r:Lpa1;

    .line 1031
    .line 1032
    move-object/from16 v29, v12

    .line 1033
    .line 1034
    iget-object v12, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->u:Ljava/lang/String;

    .line 1035
    .line 1036
    move-object/from16 v30, v12

    .line 1037
    .line 1038
    iget-object v12, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->s:Lfa1;

    .line 1039
    .line 1040
    iget-object v0, v0, Lcom/facebook/hermes/intl/DateTimeFormat;->t:Loa1;

    .line 1041
    .line 1042
    move-object/from16 v35, v14

    .line 1043
    .line 1044
    const-string v14, "Invalid numbering system: "

    .line 1045
    .line 1046
    move-object/from16 v36, v3

    .line 1047
    .line 1048
    new-instance v3, Ljava/lang/StringBuilder;

    .line 1049
    .line 1050
    invoke-direct {v3}, Ljava/lang/StringBuilder;-><init>()V

    .line 1051
    .line 1052
    .line 1053
    move-object/from16 p0, v14

    .line 1054
    .line 1055
    sget-object v14, Lfa1;->W:Lfa1;

    .line 1056
    .line 1057
    move-object/from16 v38, v13

    .line 1058
    .line 1059
    sget-object v13, Loa1;->W:Loa1;

    .line 1060
    .line 1061
    if-ne v12, v14, :cond_42

    .line 1062
    .line 1063
    if-eq v0, v13, :cond_20

    .line 1064
    .line 1065
    invoke-static {v0}, Lnu0;->q(Loa1;)I

    .line 1066
    .line 1067
    .line 1068
    move-result v0

    .line 1069
    invoke-virtual {v4}, Lln1;->b()V

    .line 1070
    .line 1071
    .line 1072
    iget-object v12, v4, Lln1;->a:Landroid/icu/util/ULocale;

    .line 1073
    .line 1074
    invoke-static {v0, v12}, Landroid/icu/text/DateFormat;->getTimeInstance(ILandroid/icu/util/ULocale;)Landroid/icu/text/DateFormat;

    .line 1075
    .line 1076
    .line 1077
    move-result-object v0

    .line 1078
    check-cast v0, Landroid/icu/text/SimpleDateFormat;

    .line 1079
    .line 1080
    invoke-virtual {v0}, Landroid/icu/text/SimpleDateFormat;->toLocalizedPattern()Ljava/lang/String;

    .line 1081
    .line 1082
    .line 1083
    move-result-object v0

    .line 1084
    goto/16 :goto_1a

    .line 1085
    .line 1086
    :cond_20
    invoke-virtual/range {v35 .. v35}, Ljava/lang/Enum;->ordinal()I

    .line 1087
    .line 1088
    .line 1089
    move-result v0

    .line 1090
    if-eqz v0, :cond_24

    .line 1091
    .line 1092
    const/4 v12, 0x1

    .line 1093
    if-eq v0, v12, :cond_23

    .line 1094
    .line 1095
    const/4 v12, 0x2

    .line 1096
    if-eq v0, v12, :cond_22

    .line 1097
    .line 1098
    const/4 v2, 0x3

    .line 1099
    if-ne v0, v2, :cond_21

    .line 1100
    .line 1101
    move-object/from16 v0, p2

    .line 1102
    .line 1103
    goto :goto_f

    .line 1104
    :cond_21
    invoke-static {}, Lp42;->a()V

    .line 1105
    .line 1106
    .line 1107
    throw v17

    .line 1108
    :cond_22
    const-string v0, "EEEEE"

    .line 1109
    .line 1110
    goto :goto_f

    .line 1111
    :cond_23
    const-string v0, "EEE"

    .line 1112
    .line 1113
    goto :goto_f

    .line 1114
    :cond_24
    const-string v0, "EEEE"

    .line 1115
    .line 1116
    :goto_f
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1117
    .line 1118
    .line 1119
    invoke-virtual/range {v16 .. v16}, Ljava/lang/Enum;->ordinal()I

    .line 1120
    .line 1121
    .line 1122
    move-result v0

    .line 1123
    if-eqz v0, :cond_28

    .line 1124
    .line 1125
    const/4 v12, 0x1

    .line 1126
    if-eq v0, v12, :cond_27

    .line 1127
    .line 1128
    const/4 v12, 0x2

    .line 1129
    if-eq v0, v12, :cond_26

    .line 1130
    .line 1131
    const/4 v2, 0x3

    .line 1132
    if-ne v0, v2, :cond_25

    .line 1133
    .line 1134
    move-object/from16 v0, p2

    .line 1135
    .line 1136
    goto :goto_10

    .line 1137
    :cond_25
    invoke-static {}, Lp42;->a()V

    .line 1138
    .line 1139
    .line 1140
    throw v17

    .line 1141
    :cond_26
    const-string v0, "G5"

    .line 1142
    .line 1143
    goto :goto_10

    .line 1144
    :cond_27
    const-string v0, "GGG"

    .line 1145
    .line 1146
    goto :goto_10

    .line 1147
    :cond_28
    const-string v0, "GGGG"

    .line 1148
    .line 1149
    :goto_10
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1150
    .line 1151
    .line 1152
    invoke-virtual/range {v20 .. v20}, Ljava/lang/Enum;->ordinal()I

    .line 1153
    .line 1154
    .line 1155
    move-result v0

    .line 1156
    if-eqz v0, :cond_2b

    .line 1157
    .line 1158
    const/4 v12, 0x1

    .line 1159
    if-eq v0, v12, :cond_2a

    .line 1160
    .line 1161
    const/4 v12, 0x2

    .line 1162
    if-ne v0, v12, :cond_29

    .line 1163
    .line 1164
    move-object/from16 v0, p2

    .line 1165
    .line 1166
    goto :goto_11

    .line 1167
    :cond_29
    invoke-static {}, Lp42;->a()V

    .line 1168
    .line 1169
    .line 1170
    throw v17

    .line 1171
    :cond_2a
    const-string v0, "yy"

    .line 1172
    .line 1173
    goto :goto_11

    .line 1174
    :cond_2b
    const-string v0, "yyyy"

    .line 1175
    .line 1176
    :goto_11
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1177
    .line 1178
    .line 1179
    invoke-virtual/range {v23 .. v23}, Ljava/lang/Enum;->ordinal()I

    .line 1180
    .line 1181
    .line 1182
    move-result v0

    .line 1183
    if-eqz v0, :cond_31

    .line 1184
    .line 1185
    const/4 v12, 0x1

    .line 1186
    if-eq v0, v12, :cond_30

    .line 1187
    .line 1188
    const/4 v12, 0x2

    .line 1189
    if-eq v0, v12, :cond_2f

    .line 1190
    .line 1191
    const/4 v2, 0x3

    .line 1192
    if-eq v0, v2, :cond_2e

    .line 1193
    .line 1194
    const/4 v2, 0x4

    .line 1195
    if-eq v0, v2, :cond_2d

    .line 1196
    .line 1197
    const/4 v2, 0x5

    .line 1198
    if-ne v0, v2, :cond_2c

    .line 1199
    .line 1200
    move-object/from16 v0, p2

    .line 1201
    .line 1202
    goto :goto_12

    .line 1203
    :cond_2c
    invoke-static {}, Lp42;->a()V

    .line 1204
    .line 1205
    .line 1206
    throw v17

    .line 1207
    :cond_2d
    const-string v0, "MMMMM"

    .line 1208
    .line 1209
    goto :goto_12

    .line 1210
    :cond_2e
    const-string v0, "MMM"

    .line 1211
    .line 1212
    goto :goto_12

    .line 1213
    :cond_2f
    const-string v0, "MMMM"

    .line 1214
    .line 1215
    goto :goto_12

    .line 1216
    :cond_30
    const-string v0, "MM"

    .line 1217
    .line 1218
    goto :goto_12

    .line 1219
    :cond_31
    const-string v0, "M"

    .line 1220
    .line 1221
    :goto_12
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1222
    .line 1223
    .line 1224
    invoke-virtual/range {v24 .. v24}, Ljava/lang/Enum;->ordinal()I

    .line 1225
    .line 1226
    .line 1227
    move-result v0

    .line 1228
    if-eqz v0, :cond_34

    .line 1229
    .line 1230
    const/4 v12, 0x1

    .line 1231
    if-eq v0, v12, :cond_33

    .line 1232
    .line 1233
    const/4 v12, 0x2

    .line 1234
    if-ne v0, v12, :cond_32

    .line 1235
    .line 1236
    move-object/from16 v0, p2

    .line 1237
    .line 1238
    goto :goto_13

    .line 1239
    :cond_32
    invoke-static {}, Lp42;->a()V

    .line 1240
    .line 1241
    .line 1242
    throw v17

    .line 1243
    :cond_33
    const-string v0, "dd"

    .line 1244
    .line 1245
    goto :goto_13

    .line 1246
    :cond_34
    const-string v0, "d"

    .line 1247
    .line 1248
    :goto_13
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1249
    .line 1250
    .line 1251
    if-eq v1, v7, :cond_38

    .line 1252
    .line 1253
    if-eq v1, v8, :cond_38

    .line 1254
    .line 1255
    invoke-virtual/range {v25 .. v25}, Ljava/lang/Enum;->ordinal()I

    .line 1256
    .line 1257
    .line 1258
    move-result v0

    .line 1259
    if-eqz v0, :cond_37

    .line 1260
    .line 1261
    const/4 v12, 0x1

    .line 1262
    if-eq v0, v12, :cond_36

    .line 1263
    .line 1264
    const/4 v12, 0x2

    .line 1265
    if-ne v0, v12, :cond_35

    .line 1266
    .line 1267
    move-object/from16 v0, p2

    .line 1268
    .line 1269
    goto :goto_14

    .line 1270
    :cond_35
    invoke-static {}, Lp42;->a()V

    .line 1271
    .line 1272
    .line 1273
    throw v17

    .line 1274
    :cond_36
    const-string v0, "kk"

    .line 1275
    .line 1276
    goto :goto_14

    .line 1277
    :cond_37
    const-string v0, "k"

    .line 1278
    .line 1279
    :goto_14
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1280
    .line 1281
    .line 1282
    goto :goto_16

    .line 1283
    :cond_38
    invoke-virtual/range {v25 .. v25}, Ljava/lang/Enum;->ordinal()I

    .line 1284
    .line 1285
    .line 1286
    move-result v0

    .line 1287
    if-eqz v0, :cond_3b

    .line 1288
    .line 1289
    const/4 v12, 0x1

    .line 1290
    if-eq v0, v12, :cond_3a

    .line 1291
    .line 1292
    const/4 v12, 0x2

    .line 1293
    if-ne v0, v12, :cond_39

    .line 1294
    .line 1295
    move-object/from16 v0, p2

    .line 1296
    .line 1297
    goto :goto_15

    .line 1298
    :cond_39
    invoke-static {}, Lp42;->a()V

    .line 1299
    .line 1300
    .line 1301
    throw v17

    .line 1302
    :cond_3a
    const-string v0, "hh"

    .line 1303
    .line 1304
    goto :goto_15

    .line 1305
    :cond_3b
    const-string v0, "h"

    .line 1306
    .line 1307
    :goto_15
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1308
    .line 1309
    .line 1310
    :goto_16
    invoke-virtual/range {v26 .. v26}, Ljava/lang/Enum;->ordinal()I

    .line 1311
    .line 1312
    .line 1313
    move-result v0

    .line 1314
    if-eqz v0, :cond_3e

    .line 1315
    .line 1316
    const/4 v12, 0x1

    .line 1317
    if-eq v0, v12, :cond_3d

    .line 1318
    .line 1319
    const/4 v12, 0x2

    .line 1320
    if-ne v0, v12, :cond_3c

    .line 1321
    .line 1322
    move-object/from16 v0, p2

    .line 1323
    .line 1324
    goto :goto_17

    .line 1325
    :cond_3c
    invoke-static {}, Lp42;->a()V

    .line 1326
    .line 1327
    .line 1328
    throw v17

    .line 1329
    :cond_3d
    const-string v0, "mm"

    .line 1330
    .line 1331
    goto :goto_17

    .line 1332
    :cond_3e
    const-string v0, "m"

    .line 1333
    .line 1334
    :goto_17
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1335
    .line 1336
    .line 1337
    invoke-virtual/range {v28 .. v28}, Ljava/lang/Enum;->ordinal()I

    .line 1338
    .line 1339
    .line 1340
    move-result v0

    .line 1341
    if-eqz v0, :cond_41

    .line 1342
    .line 1343
    const/4 v8, 0x1

    .line 1344
    if-eq v0, v8, :cond_40

    .line 1345
    .line 1346
    const/4 v1, 0x2

    .line 1347
    if-ne v0, v1, :cond_3f

    .line 1348
    .line 1349
    move-object/from16 v0, p2

    .line 1350
    .line 1351
    goto :goto_18

    .line 1352
    :cond_3f
    invoke-static {}, Lp42;->a()V

    .line 1353
    .line 1354
    .line 1355
    throw v17

    .line 1356
    :cond_40
    const-string v0, "ss"

    .line 1357
    .line 1358
    goto :goto_18

    .line 1359
    :cond_41
    const-string v0, "s"

    .line 1360
    .line 1361
    :goto_18
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1362
    .line 1363
    .line 1364
    invoke-virtual/range {v29 .. v29}, Ljava/lang/Enum;->ordinal()I

    .line 1365
    .line 1366
    .line 1367
    move-result v0

    .line 1368
    packed-switch v0, :pswitch_data_0

    .line 1369
    .line 1370
    .line 1371
    invoke-static {}, Lp42;->a()V

    .line 1372
    .line 1373
    .line 1374
    throw v17

    .line 1375
    :pswitch_0
    move-object/from16 v12, p2

    .line 1376
    .line 1377
    goto :goto_19

    .line 1378
    :pswitch_1
    const-string v12, "v"

    .line 1379
    .line 1380
    goto :goto_19

    .line 1381
    :pswitch_2
    const-string v12, "O"

    .line 1382
    .line 1383
    goto :goto_19

    .line 1384
    :pswitch_3
    const-string v12, "z"

    .line 1385
    .line 1386
    goto :goto_19

    .line 1387
    :pswitch_4
    const-string v12, "vvvv"

    .line 1388
    .line 1389
    goto :goto_19

    .line 1390
    :pswitch_5
    const-string v12, "OOOO"

    .line 1391
    .line 1392
    goto :goto_19

    .line 1393
    :pswitch_6
    const-string v12, "zzzz"

    .line 1394
    .line 1395
    :goto_19
    invoke-virtual {v3, v12}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1396
    .line 1397
    .line 1398
    goto/16 :goto_1e

    .line 1399
    .line 1400
    :cond_42
    if-ne v0, v13, :cond_43

    .line 1401
    .line 1402
    invoke-static {v12}, Lnu0;->o(Lfa1;)I

    .line 1403
    .line 1404
    .line 1405
    move-result v0

    .line 1406
    invoke-virtual {v4}, Lln1;->b()V

    .line 1407
    .line 1408
    .line 1409
    iget-object v12, v4, Lln1;->a:Landroid/icu/util/ULocale;

    .line 1410
    .line 1411
    invoke-static {v0, v12}, Landroid/icu/text/DateFormat;->getDateInstance(ILandroid/icu/util/ULocale;)Landroid/icu/text/DateFormat;

    .line 1412
    .line 1413
    .line 1414
    move-result-object v0

    .line 1415
    check-cast v0, Landroid/icu/text/SimpleDateFormat;

    .line 1416
    .line 1417
    invoke-virtual {v0}, Landroid/icu/text/SimpleDateFormat;->toLocalizedPattern()Ljava/lang/String;

    .line 1418
    .line 1419
    .line 1420
    move-result-object v0

    .line 1421
    goto :goto_1a

    .line 1422
    :cond_43
    invoke-static {v12}, Lnu0;->o(Lfa1;)I

    .line 1423
    .line 1424
    .line 1425
    move-result v12

    .line 1426
    invoke-static {v0}, Lnu0;->q(Loa1;)I

    .line 1427
    .line 1428
    .line 1429
    move-result v0

    .line 1430
    invoke-virtual {v4}, Lln1;->b()V

    .line 1431
    .line 1432
    .line 1433
    iget-object v13, v4, Lln1;->a:Landroid/icu/util/ULocale;

    .line 1434
    .line 1435
    invoke-static {v12, v0, v13}, Landroid/icu/text/DateFormat;->getDateTimeInstance(IILandroid/icu/util/ULocale;)Landroid/icu/text/DateFormat;

    .line 1436
    .line 1437
    .line 1438
    move-result-object v0

    .line 1439
    check-cast v0, Landroid/icu/text/SimpleDateFormat;

    .line 1440
    .line 1441
    invoke-virtual {v0}, Landroid/icu/text/SimpleDateFormat;->toLocalizedPattern()Ljava/lang/String;

    .line 1442
    .line 1443
    .line 1444
    move-result-object v0

    .line 1445
    :goto_1a
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1446
    .line 1447
    .line 1448
    invoke-virtual {v4}, Lln1;->c()Ljava/util/HashMap;

    .line 1449
    .line 1450
    .line 1451
    move-result-object v0

    .line 1452
    invoke-virtual {v0, v6}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 1453
    .line 1454
    .line 1455
    move-result v12

    .line 1456
    const/16 v13, 0x6b

    .line 1457
    .line 1458
    if-eqz v12, :cond_46

    .line 1459
    .line 1460
    invoke-virtual {v0, v6}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 1461
    .line 1462
    .line 1463
    move-result-object v0

    .line 1464
    check-cast v0, Ljava/lang/String;

    .line 1465
    .line 1466
    if-eq v0, v15, :cond_45

    .line 1467
    .line 1468
    if-eq v0, v11, :cond_45

    .line 1469
    .line 1470
    move-object/from16 v6, v32

    .line 1471
    .line 1472
    if-eq v0, v6, :cond_44

    .line 1473
    .line 1474
    move-object/from16 v6, v33

    .line 1475
    .line 1476
    if-ne v0, v6, :cond_46

    .line 1477
    .line 1478
    :cond_44
    const/4 v0, 0x3

    .line 1479
    new-array v6, v0, [C

    .line 1480
    .line 1481
    fill-array-data v6, :array_0

    .line 1482
    .line 1483
    .line 1484
    invoke-static {v3, v6, v13}, Lnu0;->k(Ljava/lang/StringBuilder;[CC)V

    .line 1485
    .line 1486
    .line 1487
    goto :goto_1b

    .line 1488
    :cond_45
    const/4 v0, 0x3

    .line 1489
    new-array v6, v0, [C

    .line 1490
    .line 1491
    fill-array-data v6, :array_1

    .line 1492
    .line 1493
    .line 1494
    move/from16 v0, p1

    .line 1495
    .line 1496
    invoke-static {v3, v6, v0}, Lnu0;->k(Ljava/lang/StringBuilder;[CC)V

    .line 1497
    .line 1498
    .line 1499
    :cond_46
    :goto_1b
    if-eq v1, v7, :cond_48

    .line 1500
    .line 1501
    if-eq v1, v8, :cond_48

    .line 1502
    .line 1503
    if-eq v1, v10, :cond_47

    .line 1504
    .line 1505
    if-eq v1, v9, :cond_47

    .line 1506
    .line 1507
    const/4 v0, 0x3

    .line 1508
    :goto_1c
    const/16 v6, 0x68

    .line 1509
    .line 1510
    goto :goto_1d

    .line 1511
    :cond_47
    const/4 v0, 0x3

    .line 1512
    new-array v1, v0, [C

    .line 1513
    .line 1514
    fill-array-data v1, :array_2

    .line 1515
    .line 1516
    .line 1517
    invoke-static {v3, v1, v13}, Lnu0;->k(Ljava/lang/StringBuilder;[CC)V

    .line 1518
    .line 1519
    .line 1520
    goto :goto_1c

    .line 1521
    :cond_48
    const/4 v0, 0x3

    .line 1522
    new-array v1, v0, [C

    .line 1523
    .line 1524
    fill-array-data v1, :array_3

    .line 1525
    .line 1526
    .line 1527
    const/16 v6, 0x68

    .line 1528
    .line 1529
    invoke-static {v3, v1, v6}, Lnu0;->k(Ljava/lang/StringBuilder;[CC)V

    .line 1530
    .line 1531
    .line 1532
    :goto_1d
    if-nez v34, :cond_4a

    .line 1533
    .line 1534
    instance-of v1, v2, Lrg1;

    .line 1535
    .line 1536
    if-nez v1, :cond_4a

    .line 1537
    .line 1538
    check-cast v2, Ljava/lang/Boolean;

    .line 1539
    .line 1540
    invoke-virtual {v2}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1541
    .line 1542
    .line 1543
    move-result v1

    .line 1544
    if-eqz v1, :cond_49

    .line 1545
    .line 1546
    new-array v0, v0, [C

    .line 1547
    .line 1548
    fill-array-data v0, :array_4

    .line 1549
    .line 1550
    .line 1551
    invoke-static {v3, v0, v6}, Lnu0;->k(Ljava/lang/StringBuilder;[CC)V

    .line 1552
    .line 1553
    .line 1554
    goto :goto_1e

    .line 1555
    :cond_49
    new-array v0, v0, [C

    .line 1556
    .line 1557
    fill-array-data v0, :array_5

    .line 1558
    .line 1559
    .line 1560
    invoke-static {v3, v0, v13}, Lnu0;->k(Ljava/lang/StringBuilder;[CC)V

    .line 1561
    .line 1562
    .line 1563
    :cond_4a
    :goto_1e
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 1564
    .line 1565
    .line 1566
    move-result-object v0

    .line 1567
    invoke-virtual {v5}, Ljava/lang/String;->isEmpty()Z

    .line 1568
    .line 1569
    .line 1570
    move-result v1

    .line 1571
    if-nez v1, :cond_4b

    .line 1572
    .line 1573
    new-instance v1, Ljava/util/ArrayList;

    .line 1574
    .line 1575
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 1576
    .line 1577
    .line 1578
    invoke-virtual {v1, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1579
    .line 1580
    .line 1581
    invoke-virtual {v4}, Lln1;->b()V

    .line 1582
    .line 1583
    .line 1584
    new-instance v2, Lln1;

    .line 1585
    .line 1586
    iget-object v3, v4, Lln1;->a:Landroid/icu/util/ULocale;

    .line 1587
    .line 1588
    invoke-direct {v2, v3}, Lln1;-><init>(Landroid/icu/util/ULocale;)V

    .line 1589
    .line 1590
    .line 1591
    move-object/from16 v3, v31

    .line 1592
    .line 1593
    invoke-virtual {v2, v3, v1}, Lln1;->d(Ljava/lang/String;Ljava/util/ArrayList;)V

    .line 1594
    .line 1595
    .line 1596
    invoke-virtual {v2}, Lln1;->b()V

    .line 1597
    .line 1598
    .line 1599
    iget-object v1, v2, Lln1;->a:Landroid/icu/util/ULocale;

    .line 1600
    .line 1601
    invoke-static {v1}, Landroid/icu/util/Calendar;->getInstance(Landroid/icu/util/ULocale;)Landroid/icu/util/Calendar;

    .line 1602
    .line 1603
    .line 1604
    move-result-object v2

    .line 1605
    goto :goto_1f

    .line 1606
    :cond_4b
    move-object/from16 v2, v17

    .line 1607
    .line 1608
    :goto_1f
    invoke-virtual/range {v38 .. v38}, Ljava/lang/String;->isEmpty()Z

    .line 1609
    .line 1610
    .line 1611
    move-result v1

    .line 1612
    if-nez v1, :cond_4d

    .line 1613
    .line 1614
    :try_start_2
    invoke-static/range {v38 .. v38}, Landroid/icu/text/NumberingSystem;->getInstanceByName(Ljava/lang/String;)Landroid/icu/text/NumberingSystem;

    .line 1615
    .line 1616
    .line 1617
    move-result-object v1
    :try_end_2
    .catch Ljava/lang/RuntimeException; {:try_start_2 .. :try_end_2} :catch_2

    .line 1618
    if-eqz v1, :cond_4c

    .line 1619
    .line 1620
    new-instance v1, Ljava/util/ArrayList;

    .line 1621
    .line 1622
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 1623
    .line 1624
    .line 1625
    move-object/from16 v13, v38

    .line 1626
    .line 1627
    invoke-virtual {v1, v13}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1628
    .line 1629
    .line 1630
    move-object/from16 v3, v37

    .line 1631
    .line 1632
    invoke-virtual {v4, v3, v1}, Lln1;->d(Ljava/lang/String;Ljava/util/ArrayList;)V

    .line 1633
    .line 1634
    .line 1635
    goto :goto_20

    .line 1636
    :cond_4c
    move-object/from16 v13, v38

    .line 1637
    .line 1638
    new-instance v0, Ljr;

    .line 1639
    .line 1640
    move-object/from16 v1, p0

    .line 1641
    .line 1642
    invoke-virtual {v1, v13}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 1643
    .line 1644
    .line 1645
    move-result-object v1

    .line 1646
    const/4 v2, 0x5

    .line 1647
    invoke-direct {v0, v1, v2}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 1648
    .line 1649
    .line 1650
    throw v0

    .line 1651
    :catch_2
    move-object/from16 v1, p0

    .line 1652
    .line 1653
    move-object/from16 v13, v38

    .line 1654
    .line 1655
    const/4 v2, 0x5

    .line 1656
    new-instance v0, Ljr;

    .line 1657
    .line 1658
    invoke-virtual {v1, v13}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 1659
    .line 1660
    .line 1661
    move-result-object v1

    .line 1662
    invoke-direct {v0, v1, v2}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 1663
    .line 1664
    .line 1665
    throw v0

    .line 1666
    :cond_4d
    :goto_20
    if-eqz v2, :cond_4e

    .line 1667
    .line 1668
    invoke-virtual {v4}, Lln1;->b()V

    .line 1669
    .line 1670
    .line 1671
    iget-object v1, v4, Lln1;->a:Landroid/icu/util/ULocale;

    .line 1672
    .line 1673
    invoke-static {v2, v0, v1}, Landroid/icu/text/DateFormat;->getPatternInstance(Landroid/icu/util/Calendar;Ljava/lang/String;Landroid/icu/util/ULocale;)Landroid/icu/text/DateFormat;

    .line 1674
    .line 1675
    .line 1676
    move-result-object v0

    .line 1677
    move-object/from16 v1, v36

    .line 1678
    .line 1679
    iput-object v0, v1, Lnu0;->X:Ljava/lang/Object;

    .line 1680
    .line 1681
    goto :goto_21

    .line 1682
    :cond_4e
    move-object/from16 v1, v36

    .line 1683
    .line 1684
    invoke-virtual {v4}, Lln1;->b()V

    .line 1685
    .line 1686
    .line 1687
    iget-object v2, v4, Lln1;->a:Landroid/icu/util/ULocale;

    .line 1688
    .line 1689
    invoke-static {v0, v2}, Landroid/icu/text/DateFormat;->getPatternInstance(Ljava/lang/String;Landroid/icu/util/ULocale;)Landroid/icu/text/DateFormat;

    .line 1690
    .line 1691
    .line 1692
    move-result-object v0

    .line 1693
    iput-object v0, v1, Lnu0;->X:Ljava/lang/Object;

    .line 1694
    .line 1695
    :goto_21
    invoke-static/range {v30 .. v30}, Landroid/icu/util/TimeZone;->getTimeZone(Ljava/lang/String;)Landroid/icu/util/TimeZone;

    .line 1696
    .line 1697
    .line 1698
    move-result-object v0

    .line 1699
    iget-object v1, v1, Lnu0;->X:Ljava/lang/Object;

    .line 1700
    .line 1701
    check-cast v1, Landroid/icu/text/DateFormat;

    .line 1702
    .line 1703
    invoke-virtual {v1, v0}, Landroid/icu/text/DateFormat;->setTimeZone(Landroid/icu/util/TimeZone;)V

    .line 1704
    .line 1705
    .line 1706
    return-void

    .line 1707
    :cond_4f
    move-object/from16 v37, v4

    .line 1708
    .line 1709
    move/from16 v34, v9

    .line 1710
    .line 1711
    move-object/from16 v9, v31

    .line 1712
    .line 1713
    move-object/from16 v4, v32

    .line 1714
    .line 1715
    move-object/from16 v31, v3

    .line 1716
    .line 1717
    move-object/from16 v32, v10

    .line 1718
    .line 1719
    add-int/lit8 v20, v35, 0x1

    .line 1720
    .line 1721
    move/from16 v7, v20

    .line 1722
    .line 1723
    move-object/from16 v3, v31

    .line 1724
    .line 1725
    move-object/from16 v10, v32

    .line 1726
    .line 1727
    move-object/from16 v8, v36

    .line 1728
    .line 1729
    move-object/from16 v32, v4

    .line 1730
    .line 1731
    move-object/from16 v31, v9

    .line 1732
    .line 1733
    move/from16 v9, v34

    .line 1734
    .line 1735
    move-object/from16 v4, v37

    .line 1736
    .line 1737
    goto/16 :goto_5

    .line 1738
    .line 1739
    :cond_50
    new-instance v0, Ljr;

    .line 1740
    .line 1741
    const-string v1, "Invalid timezone name!"

    .line 1742
    .line 1743
    const/4 v2, 0x5

    .line 1744
    invoke-direct {v0, v1, v2}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 1745
    .line 1746
    .line 1747
    throw v0

    .line 1748
    :cond_51
    const/4 v2, 0x5

    .line 1749
    new-instance v0, Ljr;

    .line 1750
    .line 1751
    const-string v1, "Invalid options object !"

    .line 1752
    .line 1753
    invoke-direct {v0, v1, v2}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 1754
    .line 1755
    .line 1756
    throw v0

    .line 1757
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch

    .line 1758
    .line 1759
    .line 1760
    .line 1761
    .line 1762
    .line 1763
    .line 1764
    .line 1765
    .line 1766
    .line 1767
    .line 1768
    .line 1769
    .line 1770
    .line 1771
    .line 1772
    .line 1773
    .line 1774
    .line 1775
    :array_0
    .array-data 2
        0x68s
        0x48s
        0x4bs
    .end array-data

    .line 1776
    .line 1777
    .line 1778
    .line 1779
    .line 1780
    .line 1781
    .line 1782
    nop

    .line 1783
    :array_1
    .array-data 2
        0x48s
        0x4bs
        0x6bs
    .end array-data

    .line 1784
    .line 1785
    .line 1786
    .line 1787
    .line 1788
    .line 1789
    .line 1790
    nop

    .line 1791
    :array_2
    .array-data 2
        0x68s
        0x48s
        0x4bs
    .end array-data

    .line 1792
    .line 1793
    .line 1794
    .line 1795
    .line 1796
    .line 1797
    .line 1798
    nop

    .line 1799
    :array_3
    .array-data 2
        0x48s
        0x4bs
        0x6bs
    .end array-data

    .line 1800
    .line 1801
    .line 1802
    .line 1803
    .line 1804
    .line 1805
    .line 1806
    nop

    .line 1807
    :array_4
    .array-data 2
        0x48s
        0x4bs
        0x6bs
    .end array-data

    .line 1808
    .line 1809
    .line 1810
    .line 1811
    .line 1812
    .line 1813
    .line 1814
    nop

    .line 1815
    :array_5
    .array-data 2
        0x68s
        0x48s
        0x4bs
    .end array-data
.end method

.method public static a(Ljava/lang/String;)Ljava/lang/String;
    .locals 4

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(I)V

    .line 8
    .line 9
    .line 10
    const/4 v1, 0x0

    .line 11
    :goto_0
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    .line 12
    .line 13
    .line 14
    move-result v2

    .line 15
    if-ge v1, v2, :cond_1

    .line 16
    .line 17
    invoke-virtual {p0, v1}, Ljava/lang/String;->charAt(I)C

    .line 18
    .line 19
    .line 20
    move-result v2

    .line 21
    const/16 v3, 0x41

    .line 22
    .line 23
    if-lt v2, v3, :cond_0

    .line 24
    .line 25
    const/16 v3, 0x5a

    .line 26
    .line 27
    if-gt v2, v3, :cond_0

    .line 28
    .line 29
    add-int/lit8 v2, v2, 0x20

    .line 30
    .line 31
    int-to-char v2, v2

    .line 32
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    goto :goto_1

    .line 36
    :cond_0
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    :goto_1
    add-int/lit8 v1, v1, 0x1

    .line 40
    .line 41
    goto :goto_0

    .line 42
    :cond_1
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    return-object p0
.end method

.method public static supportedLocalesOf(Ljava/util/List;Ljava/util/Map;)Ljava/util/List;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Object;",
            ">;)",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    check-cast p1, Ljava/util/Map;

    .line 2
    .line 3
    const-string v0, "localeMatcher"

    .line 4
    .line 5
    const/4 v1, 0x2

    .line 6
    sget-object v2, Lif1;->c:[Ljava/lang/String;

    .line 7
    .line 8
    const-string v3, "best fit"

    .line 9
    .line 10
    invoke-static {p1, v0, v1, v2, v3}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    move-result-object p1

    .line 14
    check-cast p1, Ljava/lang/String;

    .line 15
    .line 16
    invoke-interface {p0}, Ljava/util/List;->size()I

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    new-array v0, v0, [Ljava/lang/String;

    .line 21
    .line 22
    invoke-virtual {p1, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 23
    .line 24
    .line 25
    move-result p1

    .line 26
    if-eqz p1, :cond_0

    .line 27
    .line 28
    invoke-interface {p0, v0}, Ljava/util/List;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    check-cast p0, [Ljava/lang/String;

    .line 33
    .line 34
    invoke-static {p0}, Lvi3;->d([Ljava/lang/String;)[Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    invoke-static {p0}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    return-object p0

    .line 43
    :cond_0
    invoke-interface {p0, v0}, Ljava/util/List;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    check-cast p0, [Ljava/lang/String;

    .line 48
    .line 49
    invoke-static {p0}, Lvi3;->g([Ljava/lang/String;)[Ljava/lang/String;

    .line 50
    .line 51
    .line 52
    move-result-object p0

    .line 53
    invoke-static {p0}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    .line 54
    .line 55
    .line 56
    move-result-object p0

    .line 57
    return-object p0
.end method


# virtual methods
.method public format(D)Ljava/lang/String;
    .locals 1

    .line 1
    iget-object p0, p0, Lcom/facebook/hermes/intl/DateTimeFormat;->a:Lnu0;

    .line 2
    .line 3
    iget-object p0, p0, Lnu0;->X:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast p0, Landroid/icu/text/DateFormat;

    .line 6
    .line 7
    new-instance v0, Ljava/util/Date;

    .line 8
    .line 9
    double-to-long p1, p1

    .line 10
    invoke-direct {v0, p1, p2}, Ljava/util/Date;-><init>(J)V

    .line 11
    .line 12
    .line 13
    invoke-virtual {p0, v0}, Landroid/icu/text/DateFormat;->format(Ljava/util/Date;)Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method public formatToParts(D)Ljava/util/List;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(D)",
            "Ljava/util/List<",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;>;"
        }
    .end annotation

    .line 1
    new-instance v0, Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lcom/facebook/hermes/intl/DateTimeFormat;->a:Lnu0;

    .line 7
    .line 8
    iget-object p0, p0, Lnu0;->X:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast p0, Landroid/icu/text/DateFormat;

    .line 11
    .line 12
    invoke-static {p1, p2}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 13
    .line 14
    .line 15
    move-result-object p1

    .line 16
    invoke-virtual {p0, p1}, Ljava/text/Format;->formatToCharacterIterator(Ljava/lang/Object;)Ljava/text/AttributedCharacterIterator;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    new-instance p1, Ljava/lang/StringBuilder;

    .line 21
    .line 22
    invoke-direct {p1}, Ljava/lang/StringBuilder;-><init>()V

    .line 23
    .line 24
    .line 25
    invoke-interface {p0}, Ljava/text/CharacterIterator;->first()C

    .line 26
    .line 27
    .line 28
    move-result p2

    .line 29
    :goto_0
    const v1, 0xffff

    .line 30
    .line 31
    .line 32
    if-eq p2, v1, :cond_d

    .line 33
    .line 34
    invoke-virtual {p1, p2}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 35
    .line 36
    .line 37
    invoke-interface {p0}, Ljava/text/CharacterIterator;->getIndex()I

    .line 38
    .line 39
    .line 40
    move-result p2

    .line 41
    add-int/lit8 p2, p2, 0x1

    .line 42
    .line 43
    invoke-interface {p0}, Ljava/text/AttributedCharacterIterator;->getRunLimit()I

    .line 44
    .line 45
    .line 46
    move-result v1

    .line 47
    if-ne p2, v1, :cond_c

    .line 48
    .line 49
    invoke-interface {p0}, Ljava/text/AttributedCharacterIterator;->getAttributes()Ljava/util/Map;

    .line 50
    .line 51
    .line 52
    move-result-object p2

    .line 53
    invoke-interface {p2}, Ljava/util/Map;->keySet()Ljava/util/Set;

    .line 54
    .line 55
    .line 56
    move-result-object p2

    .line 57
    invoke-interface {p2}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 58
    .line 59
    .line 60
    move-result-object p2

    .line 61
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 62
    .line 63
    .line 64
    move-result v1

    .line 65
    const-string v2, "literal"

    .line 66
    .line 67
    if-eqz v1, :cond_b

    .line 68
    .line 69
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 70
    .line 71
    .line 72
    move-result-object p2

    .line 73
    check-cast p2, Ljava/text/AttributedCharacterIterator$Attribute;

    .line 74
    .line 75
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 76
    .line 77
    .line 78
    move-result-object v1

    .line 79
    sget-object v3, Landroid/icu/text/DateFormat$Field;->DAY_OF_WEEK:Landroid/icu/text/DateFormat$Field;

    .line 80
    .line 81
    if-ne p2, v3, :cond_0

    .line 82
    .line 83
    const-string v2, "weekday"

    .line 84
    .line 85
    goto/16 :goto_1

    .line 86
    .line 87
    :cond_0
    sget-object v3, Landroid/icu/text/DateFormat$Field;->ERA:Landroid/icu/text/DateFormat$Field;

    .line 88
    .line 89
    if-ne p2, v3, :cond_1

    .line 90
    .line 91
    const-string v2, "era"

    .line 92
    .line 93
    goto :goto_1

    .line 94
    :cond_1
    sget-object v3, Landroid/icu/text/DateFormat$Field;->YEAR:Landroid/icu/text/DateFormat$Field;

    .line 95
    .line 96
    if-ne p2, v3, :cond_2

    .line 97
    .line 98
    :try_start_0
    invoke-static {v1}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 99
    .line 100
    .line 101
    const-string v2, "year"
    :try_end_0
    .catch Ljava/lang/NumberFormatException; {:try_start_0 .. :try_end_0} :catch_0

    .line 102
    .line 103
    goto :goto_1

    .line 104
    :catch_0
    const-string v2, "yearName"

    .line 105
    .line 106
    goto :goto_1

    .line 107
    :cond_2
    sget-object v1, Landroid/icu/text/DateFormat$Field;->MONTH:Landroid/icu/text/DateFormat$Field;

    .line 108
    .line 109
    if-ne p2, v1, :cond_3

    .line 110
    .line 111
    const-string v2, "month"

    .line 112
    .line 113
    goto :goto_1

    .line 114
    :cond_3
    sget-object v1, Landroid/icu/text/DateFormat$Field;->DAY_OF_MONTH:Landroid/icu/text/DateFormat$Field;

    .line 115
    .line 116
    if-ne p2, v1, :cond_4

    .line 117
    .line 118
    const-string v2, "day"

    .line 119
    .line 120
    goto :goto_1

    .line 121
    :cond_4
    sget-object v1, Landroid/icu/text/DateFormat$Field;->HOUR0:Landroid/icu/text/DateFormat$Field;

    .line 122
    .line 123
    const-string v3, "hour"

    .line 124
    .line 125
    if-eq p2, v1, :cond_5

    .line 126
    .line 127
    sget-object v1, Landroid/icu/text/DateFormat$Field;->HOUR1:Landroid/icu/text/DateFormat$Field;

    .line 128
    .line 129
    if-eq p2, v1, :cond_5

    .line 130
    .line 131
    sget-object v1, Landroid/icu/text/DateFormat$Field;->HOUR_OF_DAY0:Landroid/icu/text/DateFormat$Field;

    .line 132
    .line 133
    if-eq p2, v1, :cond_5

    .line 134
    .line 135
    sget-object v1, Landroid/icu/text/DateFormat$Field;->HOUR_OF_DAY1:Landroid/icu/text/DateFormat$Field;

    .line 136
    .line 137
    if-ne p2, v1, :cond_6

    .line 138
    .line 139
    :cond_5
    move-object v2, v3

    .line 140
    goto :goto_1

    .line 141
    :cond_6
    sget-object v1, Landroid/icu/text/DateFormat$Field;->MINUTE:Landroid/icu/text/DateFormat$Field;

    .line 142
    .line 143
    if-ne p2, v1, :cond_7

    .line 144
    .line 145
    const-string v2, "minute"

    .line 146
    .line 147
    goto :goto_1

    .line 148
    :cond_7
    sget-object v1, Landroid/icu/text/DateFormat$Field;->SECOND:Landroid/icu/text/DateFormat$Field;

    .line 149
    .line 150
    if-ne p2, v1, :cond_8

    .line 151
    .line 152
    const-string v2, "second"

    .line 153
    .line 154
    goto :goto_1

    .line 155
    :cond_8
    sget-object v1, Landroid/icu/text/DateFormat$Field;->TIME_ZONE:Landroid/icu/text/DateFormat$Field;

    .line 156
    .line 157
    if-ne p2, v1, :cond_9

    .line 158
    .line 159
    const-string v2, "timeZoneName"

    .line 160
    .line 161
    goto :goto_1

    .line 162
    :cond_9
    sget-object v1, Landroid/icu/text/DateFormat$Field;->AM_PM:Landroid/icu/text/DateFormat$Field;

    .line 163
    .line 164
    if-ne p2, v1, :cond_a

    .line 165
    .line 166
    const-string v2, "dayPeriod"

    .line 167
    .line 168
    goto :goto_1

    .line 169
    :cond_a
    invoke-virtual {p2}, Ljava/text/AttributedCharacterIterator$Attribute;->toString()Ljava/lang/String;

    .line 170
    .line 171
    .line 172
    move-result-object p2

    .line 173
    const-string v1, "android.icu.text.DateFormat$Field(related year)"

    .line 174
    .line 175
    invoke-virtual {p2, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 176
    .line 177
    .line 178
    move-result p2

    .line 179
    if-eqz p2, :cond_b

    .line 180
    .line 181
    const-string v2, "relatedYear"

    .line 182
    .line 183
    :cond_b
    :goto_1
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 184
    .line 185
    .line 186
    move-result-object p2

    .line 187
    const/4 v1, 0x0

    .line 188
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->setLength(I)V

    .line 189
    .line 190
    .line 191
    new-instance v1, Ljava/util/HashMap;

    .line 192
    .line 193
    invoke-direct {v1}, Ljava/util/HashMap;-><init>()V

    .line 194
    .line 195
    .line 196
    const-string v3, "type"

    .line 197
    .line 198
    invoke-virtual {v1, v3, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 199
    .line 200
    .line 201
    const-string v2, "value"

    .line 202
    .line 203
    invoke-virtual {v1, v2, p2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 204
    .line 205
    .line 206
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 207
    .line 208
    .line 209
    :cond_c
    invoke-interface {p0}, Ljava/text/CharacterIterator;->next()C

    .line 210
    .line 211
    .line 212
    move-result p2

    .line 213
    goto/16 :goto_0

    .line 214
    .line 215
    :cond_d
    return-object v0
.end method

.method public resolvedOptions()Ljava/util/Map;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Object;",
            ">;"
        }
    .end annotation

    .line 1
    new-instance v0, Ljava/util/LinkedHashMap;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/LinkedHashMap;-><init>()V

    .line 4
    .line 5
    .line 6
    iget-object v1, p0, Lcom/facebook/hermes/intl/DateTimeFormat;->c:Lln1;

    .line 7
    .line 8
    invoke-virtual {v1}, Lln1;->b()V

    .line 9
    .line 10
    .line 11
    iget-object v1, v1, Lln1;->a:Landroid/icu/util/ULocale;

    .line 12
    .line 13
    invoke-virtual {v1}, Landroid/icu/util/ULocale;->toLanguageTag()Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    const-string v2, "locale"

    .line 18
    .line 19
    invoke-virtual {v0, v2, v1}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    const-string v1, "numberingSystem"

    .line 23
    .line 24
    iget-object v2, p0, Lcom/facebook/hermes/intl/DateTimeFormat;->g:Ljava/lang/String;

    .line 25
    .line 26
    invoke-virtual {v0, v1, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    const-string v1, "calendar"

    .line 30
    .line 31
    iget-object v2, p0, Lcom/facebook/hermes/intl/DateTimeFormat;->e:Ljava/lang/String;

    .line 32
    .line 33
    invoke-virtual {v0, v1, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    const-string v1, "timeZone"

    .line 37
    .line 38
    iget-object v2, p0, Lcom/facebook/hermes/intl/DateTimeFormat;->u:Ljava/lang/String;

    .line 39
    .line 40
    invoke-virtual {v0, v1, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    sget-object v1, Lka1;->a0:Lka1;

    .line 44
    .line 45
    iget-object v2, p0, Lcom/facebook/hermes/intl/DateTimeFormat;->i:Lka1;

    .line 46
    .line 47
    if-eq v2, v1, :cond_1

    .line 48
    .line 49
    const-string v1, "hourCycle"

    .line 50
    .line 51
    invoke-virtual {v2}, Lka1;->toString()Ljava/lang/String;

    .line 52
    .line 53
    .line 54
    move-result-object v3

    .line 55
    invoke-virtual {v0, v1, v3}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 56
    .line 57
    .line 58
    sget-object v1, Lka1;->W:Lka1;

    .line 59
    .line 60
    const-string v3, "hour12"

    .line 61
    .line 62
    if-eq v2, v1, :cond_0

    .line 63
    .line 64
    sget-object v1, Lka1;->X:Lka1;

    .line 65
    .line 66
    if-eq v2, v1, :cond_0

    .line 67
    .line 68
    sget-object v1, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 69
    .line 70
    invoke-virtual {v0, v3, v1}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 71
    .line 72
    .line 73
    goto :goto_0

    .line 74
    :cond_0
    sget-object v1, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 75
    .line 76
    invoke-virtual {v0, v3, v1}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 77
    .line 78
    .line 79
    :cond_1
    :goto_0
    sget-object v1, Lqa1;->W:Lqa1;

    .line 80
    .line 81
    iget-object v2, p0, Lcom/facebook/hermes/intl/DateTimeFormat;->j:Lqa1;

    .line 82
    .line 83
    if-eq v2, v1, :cond_2

    .line 84
    .line 85
    const-string v1, "weekday"

    .line 86
    .line 87
    invoke-virtual {v2}, Lqa1;->toString()Ljava/lang/String;

    .line 88
    .line 89
    .line 90
    move-result-object v2

    .line 91
    invoke-virtual {v0, v1, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 92
    .line 93
    .line 94
    :cond_2
    sget-object v1, Lha1;->W:Lha1;

    .line 95
    .line 96
    iget-object v2, p0, Lcom/facebook/hermes/intl/DateTimeFormat;->k:Lha1;

    .line 97
    .line 98
    if-eq v2, v1, :cond_3

    .line 99
    .line 100
    const-string v1, "era"

    .line 101
    .line 102
    invoke-virtual {v2}, Lha1;->toString()Ljava/lang/String;

    .line 103
    .line 104
    .line 105
    move-result-object v2

    .line 106
    invoke-virtual {v0, v1, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 107
    .line 108
    .line 109
    :cond_3
    sget-object v1, Lra1;->W:Lra1;

    .line 110
    .line 111
    iget-object v2, p0, Lcom/facebook/hermes/intl/DateTimeFormat;->l:Lra1;

    .line 112
    .line 113
    if-eq v2, v1, :cond_4

    .line 114
    .line 115
    const-string v1, "year"

    .line 116
    .line 117
    invoke-virtual {v2}, Lra1;->toString()Ljava/lang/String;

    .line 118
    .line 119
    .line 120
    move-result-object v2

    .line 121
    invoke-virtual {v0, v1, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 122
    .line 123
    .line 124
    :cond_4
    sget-object v1, Lma1;->W:Lma1;

    .line 125
    .line 126
    iget-object v2, p0, Lcom/facebook/hermes/intl/DateTimeFormat;->m:Lma1;

    .line 127
    .line 128
    if-eq v2, v1, :cond_5

    .line 129
    .line 130
    const-string v1, "month"

    .line 131
    .line 132
    invoke-virtual {v2}, Lma1;->toString()Ljava/lang/String;

    .line 133
    .line 134
    .line 135
    move-result-object v2

    .line 136
    invoke-virtual {v0, v1, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 137
    .line 138
    .line 139
    :cond_5
    sget-object v1, Lga1;->W:Lga1;

    .line 140
    .line 141
    iget-object v2, p0, Lcom/facebook/hermes/intl/DateTimeFormat;->n:Lga1;

    .line 142
    .line 143
    if-eq v2, v1, :cond_6

    .line 144
    .line 145
    const-string v1, "day"

    .line 146
    .line 147
    invoke-virtual {v2}, Lga1;->toString()Ljava/lang/String;

    .line 148
    .line 149
    .line 150
    move-result-object v2

    .line 151
    invoke-virtual {v0, v1, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 152
    .line 153
    .line 154
    :cond_6
    sget-object v1, Lja1;->W:Lja1;

    .line 155
    .line 156
    iget-object v2, p0, Lcom/facebook/hermes/intl/DateTimeFormat;->o:Lja1;

    .line 157
    .line 158
    if-eq v2, v1, :cond_7

    .line 159
    .line 160
    const-string v1, "hour"

    .line 161
    .line 162
    invoke-virtual {v2}, Lja1;->toString()Ljava/lang/String;

    .line 163
    .line 164
    .line 165
    move-result-object v2

    .line 166
    invoke-virtual {v0, v1, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 167
    .line 168
    .line 169
    :cond_7
    sget-object v1, Lla1;->W:Lla1;

    .line 170
    .line 171
    iget-object v2, p0, Lcom/facebook/hermes/intl/DateTimeFormat;->p:Lla1;

    .line 172
    .line 173
    if-eq v2, v1, :cond_8

    .line 174
    .line 175
    const-string v1, "minute"

    .line 176
    .line 177
    invoke-virtual {v2}, Lla1;->toString()Ljava/lang/String;

    .line 178
    .line 179
    .line 180
    move-result-object v2

    .line 181
    invoke-virtual {v0, v1, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 182
    .line 183
    .line 184
    :cond_8
    sget-object v1, Lna1;->W:Lna1;

    .line 185
    .line 186
    iget-object v2, p0, Lcom/facebook/hermes/intl/DateTimeFormat;->q:Lna1;

    .line 187
    .line 188
    if-eq v2, v1, :cond_9

    .line 189
    .line 190
    const-string v1, "second"

    .line 191
    .line 192
    invoke-virtual {v2}, Lna1;->toString()Ljava/lang/String;

    .line 193
    .line 194
    .line 195
    move-result-object v2

    .line 196
    invoke-virtual {v0, v1, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 197
    .line 198
    .line 199
    :cond_9
    sget-object v1, Lpa1;->W:Lpa1;

    .line 200
    .line 201
    iget-object v2, p0, Lcom/facebook/hermes/intl/DateTimeFormat;->r:Lpa1;

    .line 202
    .line 203
    if-eq v2, v1, :cond_a

    .line 204
    .line 205
    const-string v1, "timeZoneName"

    .line 206
    .line 207
    invoke-virtual {v2}, Lpa1;->toString()Ljava/lang/String;

    .line 208
    .line 209
    .line 210
    move-result-object v2

    .line 211
    invoke-virtual {v0, v1, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 212
    .line 213
    .line 214
    :cond_a
    sget-object v1, Lfa1;->W:Lfa1;

    .line 215
    .line 216
    iget-object v2, p0, Lcom/facebook/hermes/intl/DateTimeFormat;->s:Lfa1;

    .line 217
    .line 218
    if-eq v2, v1, :cond_b

    .line 219
    .line 220
    const-string v1, "dateStyle"

    .line 221
    .line 222
    invoke-virtual {v2}, Lfa1;->toString()Ljava/lang/String;

    .line 223
    .line 224
    .line 225
    move-result-object v2

    .line 226
    invoke-virtual {v0, v1, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 227
    .line 228
    .line 229
    :cond_b
    sget-object v1, Loa1;->W:Loa1;

    .line 230
    .line 231
    iget-object p0, p0, Lcom/facebook/hermes/intl/DateTimeFormat;->t:Loa1;

    .line 232
    .line 233
    if-eq p0, v1, :cond_c

    .line 234
    .line 235
    const-string v1, "timeStyle"

    .line 236
    .line 237
    invoke-virtual {p0}, Loa1;->toString()Ljava/lang/String;

    .line 238
    .line 239
    .line 240
    move-result-object p0

    .line 241
    invoke-virtual {v0, v1, p0}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 242
    .line 243
    .line 244
    :cond_c
    return-object v0
.end method
