.class public final synthetic Lhm0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:Lzs;

.field public final synthetic X:B

.field public final synthetic Y:I

.field public final synthetic Z:Lq53;


# direct methods
.method public synthetic constructor <init>(Lzs;IILq53;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lhm0;->W:Lzs;

    .line 5
    .line 6
    iput-byte p2, p0, Lhm0;->X:B

    .line 7
    .line 8
    iput p3, p0, Lhm0;->Y:I

    .line 9
    .line 10
    iput-object p4, p0, Lhm0;->Z:Lq53;

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 25

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-object v1, v0, Lhm0;->W:Lzs;

    .line 4
    .line 5
    iget-byte v2, v0, Lhm0;->X:B

    .line 6
    .line 7
    iget v3, v0, Lhm0;->Y:I

    .line 8
    .line 9
    iget-object v9, v0, Lhm0;->Z:Lq53;

    .line 10
    .line 11
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    check-cast v1, Ldt;

    .line 15
    .line 16
    const/4 v0, 0x1

    .line 17
    const/4 v4, 0x2

    .line 18
    if-ne v2, v4, :cond_0

    .line 19
    .line 20
    move v2, v4

    .line 21
    goto :goto_0

    .line 22
    :cond_0
    move v2, v0

    .line 23
    :goto_0
    const/4 v5, 0x0

    .line 24
    if-eqz v3, :cond_1

    .line 25
    .line 26
    if-eq v3, v0, :cond_1

    .line 27
    .line 28
    const-string v0, "Not a supported video capabilities source: "

    .line 29
    .line 30
    invoke-static {v3, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object v0

    .line 34
    invoke-static {v0}, Lkk;->e(Ljava/lang/Object;)V

    .line 35
    .line 36
    .line 37
    return-object v5

    .line 38
    :cond_1
    invoke-interface {v1}, Ldt;->q0()Ldm0;

    .line 39
    .line 40
    .line 41
    move-result-object v6

    .line 42
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 43
    .line 44
    .line 45
    if-ne v2, v4, :cond_2

    .line 46
    .line 47
    invoke-interface {v1}, Ldt;->P()Z

    .line 48
    .line 49
    .line 50
    move-result v0

    .line 51
    if-nez v0, :cond_e

    .line 52
    .line 53
    sget-object v6, Ldm0;->a:Lcm0;

    .line 54
    .line 55
    goto/16 :goto_7

    .line 56
    .line 57
    :cond_2
    new-instance v4, Ljava/util/LinkedHashMap;

    .line 58
    .line 59
    invoke-direct {v4}, Ljava/util/LinkedHashMap;-><init>()V

    .line 60
    .line 61
    .line 62
    new-instance v7, Ljava/util/TreeMap;

    .line 63
    .line 64
    new-instance v8, Lo30;

    .line 65
    .line 66
    const/4 v10, 0x0

    .line 67
    invoke-direct {v8, v10}, Lo30;-><init>(Z)V

    .line 68
    .line 69
    .line 70
    invoke-direct {v7, v8}, Ljava/util/TreeMap;-><init>(Ljava/util/Comparator;)V

    .line 71
    .line 72
    .line 73
    invoke-static {}, Lgf;->b()Ljava/util/ArrayList;

    .line 74
    .line 75
    .line 76
    move-result-object v8

    .line 77
    invoke-virtual {v8}, Ljava/util/ArrayList;->size()I

    .line 78
    .line 79
    .line 80
    move-result v11

    .line 81
    move v12, v10

    .line 82
    :cond_3
    :goto_1
    const-string v13, "CapabilitiesByQuality"

    .line 83
    .line 84
    if-ge v12, v11, :cond_7

    .line 85
    .line 86
    invoke-virtual {v8, v12}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 87
    .line 88
    .line 89
    move-result-object v14

    .line 90
    add-int/lit8 v12, v12, 0x1

    .line 91
    .line 92
    check-cast v14, Lgf;

    .line 93
    .line 94
    instance-of v15, v14, Lgf;

    .line 95
    .line 96
    const-string v5, "Currently only support ConstantQuality"

    .line 97
    .line 98
    invoke-static {v5, v15}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 99
    .line 100
    .line 101
    invoke-virtual {v14, v2}, Lgf;->a(I)I

    .line 102
    .line 103
    .line 104
    move-result v5

    .line 105
    invoke-interface {v6, v5}, Ldm0;->b(I)Lfm0;

    .line 106
    .line 107
    .line 108
    move-result-object v5

    .line 109
    if-eqz v5, :cond_3

    .line 110
    .line 111
    new-instance v15, Ljava/lang/StringBuilder;

    .line 112
    .line 113
    move/from16 v16, v0

    .line 114
    .line 115
    const-string v0, "profiles = "

    .line 116
    .line 117
    invoke-direct {v15, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 118
    .line 119
    .line 120
    invoke-virtual {v15, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 121
    .line 122
    .line 123
    invoke-virtual {v15}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 124
    .line 125
    .line 126
    move-result-object v0

    .line 127
    invoke-static {v13, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 128
    .line 129
    .line 130
    invoke-interface {v5}, Lfm0;->d()Ljava/util/List;

    .line 131
    .line 132
    .line 133
    move-result-object v0

    .line 134
    invoke-interface {v0}, Ljava/util/List;->isEmpty()Z

    .line 135
    .line 136
    .line 137
    move-result v0

    .line 138
    if-eqz v0, :cond_4

    .line 139
    .line 140
    move-object/from16 v24, v6

    .line 141
    .line 142
    const/4 v0, 0x0

    .line 143
    goto :goto_3

    .line 144
    :cond_4
    invoke-interface {v5}, Lfm0;->a()I

    .line 145
    .line 146
    .line 147
    move-result v18

    .line 148
    invoke-interface {v5}, Lfm0;->b()I

    .line 149
    .line 150
    .line 151
    move-result v19

    .line 152
    invoke-interface {v5}, Lfm0;->c()Ljava/util/List;

    .line 153
    .line 154
    .line 155
    move-result-object v0

    .line 156
    invoke-interface {v5}, Lfm0;->d()Ljava/util/List;

    .line 157
    .line 158
    .line 159
    move-result-object v5

    .line 160
    invoke-interface {v5}, Ljava/util/List;->isEmpty()Z

    .line 161
    .line 162
    .line 163
    move-result v15

    .line 164
    xor-int/lit8 v15, v15, 0x1

    .line 165
    .line 166
    move-object/from16 v24, v6

    .line 167
    .line 168
    const-string v6, "Should contain at least one VideoProfile."

    .line 169
    .line 170
    invoke-static {v6, v15}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 171
    .line 172
    .line 173
    invoke-interface {v5, v10}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 174
    .line 175
    .line 176
    move-result-object v6

    .line 177
    move-object/from16 v23, v6

    .line 178
    .line 179
    check-cast v23, Lje;

    .line 180
    .line 181
    invoke-interface {v0}, Ljava/util/List;->isEmpty()Z

    .line 182
    .line 183
    .line 184
    move-result v6

    .line 185
    if-nez v6, :cond_5

    .line 186
    .line 187
    invoke-interface {v0, v10}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 188
    .line 189
    .line 190
    move-result-object v6

    .line 191
    check-cast v6, Lhe;

    .line 192
    .line 193
    move-object/from16 v22, v6

    .line 194
    .line 195
    goto :goto_2

    .line 196
    :cond_5
    const/16 v22, 0x0

    .line 197
    .line 198
    :goto_2
    new-instance v17, Ldg;

    .line 199
    .line 200
    new-instance v6, Ljava/util/ArrayList;

    .line 201
    .line 202
    invoke-direct {v6, v0}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 203
    .line 204
    .line 205
    invoke-static {v6}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    .line 206
    .line 207
    .line 208
    move-result-object v20

    .line 209
    new-instance v0, Ljava/util/ArrayList;

    .line 210
    .line 211
    invoke-direct {v0, v5}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 212
    .line 213
    .line 214
    invoke-static {v0}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    .line 215
    .line 216
    .line 217
    move-result-object v21

    .line 218
    invoke-direct/range {v17 .. v23}, Ldg;-><init>(IILjava/util/List;Ljava/util/List;Lhe;Lje;)V

    .line 219
    .line 220
    .line 221
    move-object/from16 v0, v17

    .line 222
    .line 223
    :goto_3
    if-nez v0, :cond_6

    .line 224
    .line 225
    new-instance v0, Ljava/lang/StringBuilder;

    .line 226
    .line 227
    const-string v5, "EncoderProfiles of quality "

    .line 228
    .line 229
    invoke-direct {v0, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 230
    .line 231
    .line 232
    invoke-virtual {v0, v14}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 233
    .line 234
    .line 235
    const-string v5, " has no video validated profiles."

    .line 236
    .line 237
    invoke-virtual {v0, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 238
    .line 239
    .line 240
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 241
    .line 242
    .line 243
    move-result-object v0

    .line 244
    invoke-static {v13, v0}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 245
    .line 246
    .line 247
    :goto_4
    move/from16 v0, v16

    .line 248
    .line 249
    move-object/from16 v6, v24

    .line 250
    .line 251
    goto/16 :goto_1

    .line 252
    .line 253
    :cond_6
    iget-object v5, v0, Ldg;->f:Lje;

    .line 254
    .line 255
    invoke-virtual {v5}, Lje;->a()Landroid/util/Size;

    .line 256
    .line 257
    .line 258
    move-result-object v5

    .line 259
    invoke-virtual {v7, v5, v14}, Ljava/util/TreeMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 260
    .line 261
    .line 262
    invoke-interface {v4, v14, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 263
    .line 264
    .line 265
    goto :goto_4

    .line 266
    :cond_7
    move/from16 v16, v0

    .line 267
    .line 268
    move-object/from16 v24, v6

    .line 269
    .line 270
    invoke-interface {v4}, Ljava/util/Map;->isEmpty()Z

    .line 271
    .line 272
    .line 273
    move-result v0

    .line 274
    if-eqz v0, :cond_8

    .line 275
    .line 276
    const-string v0, "No supported EncoderProfiles"

    .line 277
    .line 278
    invoke-static {v13, v0}, Lzi3;->c(Ljava/lang/String;Ljava/lang/String;)V

    .line 279
    .line 280
    .line 281
    goto :goto_5

    .line 282
    :cond_8
    new-instance v0, Ljava/util/ArrayDeque;

    .line 283
    .line 284
    invoke-virtual {v4}, Ljava/util/LinkedHashMap;->values()Ljava/util/Collection;

    .line 285
    .line 286
    .line 287
    move-result-object v5

    .line 288
    invoke-direct {v0, v5}, Ljava/util/ArrayDeque;-><init>(Ljava/util/Collection;)V

    .line 289
    .line 290
    .line 291
    invoke-virtual {v0}, Ljava/util/ArrayDeque;->peekFirst()Ljava/lang/Object;

    .line 292
    .line 293
    .line 294
    move-result-object v5

    .line 295
    check-cast v5, Ldg;

    .line 296
    .line 297
    invoke-virtual {v0}, Ljava/util/ArrayDeque;->peekLast()Ljava/lang/Object;

    .line 298
    .line 299
    .line 300
    move-result-object v0

    .line 301
    check-cast v0, Ldg;

    .line 302
    .line 303
    :goto_5
    new-instance v0, Ljava/util/ArrayList;

    .line 304
    .line 305
    invoke-virtual {v4}, Ljava/util/LinkedHashMap;->keySet()Ljava/util/Set;

    .line 306
    .line 307
    .line 308
    move-result-object v4

    .line 309
    invoke-direct {v0, v4}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 310
    .line 311
    .line 312
    invoke-virtual {v0}, Ljava/util/ArrayList;->isEmpty()Z

    .line 313
    .line 314
    .line 315
    move-result v0

    .line 316
    if-eqz v0, :cond_9

    .line 317
    .line 318
    const-string v0, "EncoderProfilesResolver"

    .line 319
    .line 320
    const-string v4, "Camera EncoderProfilesProvider doesn\'t contain any supported Quality."

    .line 321
    .line 322
    invoke-static {v0, v4}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 323
    .line 324
    .line 325
    sget-object v0, Lgf;->g:Lgf;

    .line 326
    .line 327
    sget-object v4, Lgf;->f:Lgf;

    .line 328
    .line 329
    sget-object v5, Lgf;->e:Lgf;

    .line 330
    .line 331
    filled-new-array {v0, v4, v5}, [Lgf;

    .line 332
    .line 333
    .line 334
    move-result-object v0

    .line 335
    invoke-static {v0}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 336
    .line 337
    .line 338
    move-result-object v0

    .line 339
    new-instance v6, Lrb0;

    .line 340
    .line 341
    invoke-direct {v6, v1, v0, v9}, Lrb0;-><init>(Ldt;Ljava/util/List;Lq53;)V

    .line 342
    .line 343
    .line 344
    goto :goto_6

    .line 345
    :cond_9
    move-object/from16 v6, v24

    .line 346
    .line 347
    :goto_6
    sget-object v0, Lve0;->a:Lf82;

    .line 348
    .line 349
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 350
    .line 351
    .line 352
    new-instance v5, Log;

    .line 353
    .line 354
    invoke-direct {v5, v1, v6, v0}, Log;-><init>(Ldt;Ldm0;Lf82;)V

    .line 355
    .line 356
    .line 357
    move/from16 v4, v16

    .line 358
    .line 359
    if-ne v3, v4, :cond_a

    .line 360
    .line 361
    new-instance v4, Lv72;

    .line 362
    .line 363
    invoke-static {}, Lgf;->b()Ljava/util/ArrayList;

    .line 364
    .line 365
    .line 366
    move-result-object v6

    .line 367
    sget-object v3, Lzi0;->d:Lzi0;

    .line 368
    .line 369
    invoke-static {v3}, Ljava/util/Collections;->singleton(Ljava/lang/Object;)Ljava/util/Set;

    .line 370
    .line 371
    .line 372
    move-result-object v7

    .line 373
    const/16 v3, 0x22

    .line 374
    .line 375
    invoke-interface {v1, v3}, Ldt;->u0(I)Ljava/util/List;

    .line 376
    .line 377
    .line 378
    move-result-object v8

    .line 379
    invoke-direct/range {v4 .. v9}, Lv72;-><init>(Log;Ljava/util/ArrayList;Ljava/util/Set;Ljava/util/List;Lq53;)V

    .line 380
    .line 381
    .line 382
    move-object v5, v4

    .line 383
    :cond_a
    new-instance v3, Lej0;

    .line 384
    .line 385
    invoke-direct {v3, v5, v0}, Lej0;-><init>(Ldm0;Lf82;)V

    .line 386
    .line 387
    .line 388
    invoke-interface {v1}, Ldt;->d()Ljava/util/Set;

    .line 389
    .line 390
    .line 391
    move-result-object v4

    .line 392
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 393
    .line 394
    .line 395
    invoke-interface {v4}, Ljava/util/Collection;->isEmpty()Z

    .line 396
    .line 397
    .line 398
    move-result v5

    .line 399
    if-nez v5, :cond_d

    .line 400
    .line 401
    invoke-interface {v4}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 402
    .line 403
    .line 404
    move-result-object v4

    .line 405
    :cond_b
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 406
    .line 407
    .line 408
    move-result v5

    .line 409
    if-eqz v5, :cond_d

    .line 410
    .line 411
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 412
    .line 413
    .line 414
    move-result-object v5

    .line 415
    check-cast v5, Lzi0;

    .line 416
    .line 417
    iget v6, v5, Lzi0;->a:I

    .line 418
    .line 419
    const/4 v7, 0x3

    .line 420
    if-eq v6, v7, :cond_c

    .line 421
    .line 422
    const/4 v7, 0x7

    .line 423
    if-ne v6, v7, :cond_b

    .line 424
    .line 425
    :cond_c
    iget v5, v5, Lzi0;->b:I

    .line 426
    .line 427
    const/16 v6, 0xa

    .line 428
    .line 429
    if-ne v5, v6, :cond_b

    .line 430
    .line 431
    new-instance v4, Log;

    .line 432
    .line 433
    invoke-direct {v4, v3, v9}, Log;-><init>(Lej0;Lq53;)V

    .line 434
    .line 435
    .line 436
    move-object v3, v4

    .line 437
    :cond_d
    new-instance v6, Lej0;

    .line 438
    .line 439
    invoke-direct {v6, v1, v3, v0}, Lej0;-><init>(Ldt;Ldm0;Lf82;)V

    .line 440
    .line 441
    .line 442
    :cond_e
    :goto_7
    new-instance v0, Lgm0;

    .line 443
    .line 444
    invoke-interface {v1}, Ldt;->d()Ljava/util/Set;

    .line 445
    .line 446
    .line 447
    move-result-object v1

    .line 448
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 449
    .line 450
    .line 451
    invoke-direct {v0, v6, v2, v1}, Lgm0;-><init>(Ldm0;ILjava/util/Set;)V

    .line 452
    .line 453
    .line 454
    return-object v0
.end method
