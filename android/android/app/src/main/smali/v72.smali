.class public final Lv72;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ldm0;


# instance fields
.field public final c:Log;

.field public final d:Ljava/util/HashSet;

.field public final e:Ljava/util/HashSet;

.field public final f:Ljava/util/HashSet;

.field public final g:Ljava/util/HashMap;

.field public final h:Ljava/util/HashMap;


# direct methods
.method public constructor <init>(Log;Ljava/util/ArrayList;Ljava/util/Set;Ljava/util/List;Lq53;)V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance p5, Ljava/util/HashMap;

    .line 5
    .line 6
    invoke-direct {p5}, Ljava/util/HashMap;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object p5, p0, Lv72;->g:Ljava/util/HashMap;

    .line 10
    .line 11
    new-instance p5, Ljava/util/HashMap;

    .line 12
    .line 13
    invoke-direct {p5}, Ljava/util/HashMap;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object p5, p0, Lv72;->h:Ljava/util/HashMap;

    .line 17
    .line 18
    invoke-interface {p3}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 19
    .line 20
    .line 21
    move-result-object p5

    .line 22
    :cond_0
    invoke-interface {p5}, Ljava/util/Iterator;->hasNext()Z

    .line 23
    .line 24
    .line 25
    move-result v0

    .line 26
    if-eqz v0, :cond_1

    .line 27
    .line 28
    invoke-interface {p5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    move-result-object v0

    .line 32
    check-cast v0, Lzi0;

    .line 33
    .line 34
    invoke-virtual {v0}, Lzi0;->b()Z

    .line 35
    .line 36
    .line 37
    move-result v1

    .line 38
    if-nez v1, :cond_0

    .line 39
    .line 40
    const-string p0, "Contains non-fully specified DynamicRange: "

    .line 41
    .line 42
    invoke-static {v0, p0}, Lp42;->k(Ljava/lang/Object;Ljava/lang/String;)V

    .line 43
    .line 44
    .line 45
    const/4 p0, 0x0

    .line 46
    throw p0

    .line 47
    :cond_1
    iput-object p1, p0, Lv72;->c:Log;

    .line 48
    .line 49
    new-instance p1, Ljava/util/HashSet;

    .line 50
    .line 51
    invoke-direct {p1, p2}, Ljava/util/HashSet;-><init>(Ljava/util/Collection;)V

    .line 52
    .line 53
    .line 54
    iput-object p1, p0, Lv72;->d:Ljava/util/HashSet;

    .line 55
    .line 56
    new-instance p1, Ljava/util/HashSet;

    .line 57
    .line 58
    invoke-direct {p1, p3}, Ljava/util/HashSet;-><init>(Ljava/util/Collection;)V

    .line 59
    .line 60
    .line 61
    iput-object p1, p0, Lv72;->f:Ljava/util/HashSet;

    .line 62
    .line 63
    new-instance p1, Ljava/util/HashSet;

    .line 64
    .line 65
    invoke-direct {p1, p4}, Ljava/util/HashSet;-><init>(Ljava/util/Collection;)V

    .line 66
    .line 67
    .line 68
    iput-object p1, p0, Lv72;->e:Ljava/util/HashSet;

    .line 69
    .line 70
    return-void
.end method


# virtual methods
.method public final a(I)Z
    .locals 0

    .line 1
    invoke-virtual {p0, p1}, Lv72;->c(I)Lfm0;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x1

    .line 8
    return p0

    .line 9
    :cond_0
    const/4 p0, 0x0

    .line 10
    return p0
.end method

.method public final b(I)Lfm0;
    .locals 0

    .line 1
    invoke-virtual {p0, p1}, Lv72;->c(I)Lfm0;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public final c(I)Lfm0;
    .locals 16

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move/from16 v1, p1

    .line 4
    .line 5
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 6
    .line 7
    .line 8
    move-result-object v2

    .line 9
    iget-object v3, v0, Lv72;->g:Ljava/util/HashMap;

    .line 10
    .line 11
    invoke-virtual {v3, v2}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 12
    .line 13
    .line 14
    move-result v2

    .line 15
    if-eqz v2, :cond_0

    .line 16
    .line 17
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    invoke-virtual {v3, v0}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    check-cast v0, Lfm0;

    .line 26
    .line 27
    return-object v0

    .line 28
    :cond_0
    iget-object v2, v0, Lv72;->c:Log;

    .line 29
    .line 30
    invoke-virtual {v2, v1}, Log;->d(I)Lfm0;

    .line 31
    .line 32
    .line 33
    move-result-object v4

    .line 34
    iget-object v5, v0, Lv72;->d:Ljava/util/HashSet;

    .line 35
    .line 36
    invoke-virtual {v5}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 37
    .line 38
    .line 39
    move-result-object v6

    .line 40
    :cond_1
    invoke-interface {v6}, Ljava/util/Iterator;->hasNext()Z

    .line 41
    .line 42
    .line 43
    move-result v7

    .line 44
    if-eqz v7, :cond_2

    .line 45
    .line 46
    invoke-interface {v6}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object v7

    .line 50
    check-cast v7, Lgf;

    .line 51
    .line 52
    iget v9, v7, Lgf;->a:I

    .line 53
    .line 54
    if-ne v9, v1, :cond_1

    .line 55
    .line 56
    goto :goto_0

    .line 57
    :cond_2
    const/4 v7, 0x0

    .line 58
    :goto_0
    if-eqz v7, :cond_13

    .line 59
    .line 60
    iget-object v6, v0, Lv72;->f:Ljava/util/HashSet;

    .line 61
    .line 62
    if-eqz v4, :cond_4

    .line 63
    .line 64
    invoke-virtual {v6}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 65
    .line 66
    .line 67
    move-result-object v9

    .line 68
    :goto_1
    invoke-interface {v9}, Ljava/util/Iterator;->hasNext()Z

    .line 69
    .line 70
    .line 71
    move-result v10

    .line 72
    if-eqz v10, :cond_13

    .line 73
    .line 74
    invoke-interface {v9}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 75
    .line 76
    .line 77
    move-result-object v10

    .line 78
    check-cast v10, Lzi0;

    .line 79
    .line 80
    invoke-interface {v4}, Lfm0;->d()Ljava/util/List;

    .line 81
    .line 82
    .line 83
    move-result-object v11

    .line 84
    invoke-interface {v11}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 85
    .line 86
    .line 87
    move-result-object v11

    .line 88
    :cond_3
    invoke-interface {v11}, Ljava/util/Iterator;->hasNext()Z

    .line 89
    .line 90
    .line 91
    move-result v12

    .line 92
    if-eqz v12, :cond_4

    .line 93
    .line 94
    invoke-interface {v11}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 95
    .line 96
    .line 97
    move-result-object v12

    .line 98
    check-cast v12, Lje;

    .line 99
    .line 100
    invoke-static {v12, v10}, Lij0;->a(Lje;Lzi0;)Z

    .line 101
    .line 102
    .line 103
    move-result v12

    .line 104
    if-eqz v12, :cond_3

    .line 105
    .line 106
    goto :goto_1

    .line 107
    :cond_4
    invoke-virtual {v5, v7}, Ljava/util/HashSet;->contains(Ljava/lang/Object;)Z

    .line 108
    .line 109
    .line 110
    move-result v5

    .line 111
    invoke-static {v5}, Lsv3;->b(Z)V

    .line 112
    .line 113
    .line 114
    iget v5, v7, Lgf;->a:I

    .line 115
    .line 116
    invoke-virtual {v2, v5}, Log;->d(I)Lfm0;

    .line 117
    .line 118
    .line 119
    move-result-object v5

    .line 120
    iget-object v7, v7, Lgf;->d:Ljava/util/List;

    .line 121
    .line 122
    invoke-interface {v7}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 123
    .line 124
    .line 125
    move-result-object v7

    .line 126
    :cond_5
    :goto_2
    invoke-interface {v7}, Ljava/util/Iterator;->hasNext()Z

    .line 127
    .line 128
    .line 129
    move-result v9

    .line 130
    if-eqz v9, :cond_e

    .line 131
    .line 132
    invoke-interface {v7}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 133
    .line 134
    .line 135
    move-result-object v9

    .line 136
    check-cast v9, Landroid/util/Size;

    .line 137
    .line 138
    iget-object v10, v0, Lv72;->e:Ljava/util/HashSet;

    .line 139
    .line 140
    invoke-virtual {v10, v9}, Ljava/util/HashSet;->contains(Ljava/lang/Object;)Z

    .line 141
    .line 142
    .line 143
    move-result v10

    .line 144
    if-eqz v10, :cond_5

    .line 145
    .line 146
    new-instance v10, Ljava/util/TreeMap;

    .line 147
    .line 148
    new-instance v11, Lo30;

    .line 149
    .line 150
    const/4 v12, 0x0

    .line 151
    invoke-direct {v11, v12}, Lo30;-><init>(Z)V

    .line 152
    .line 153
    .line 154
    invoke-direct {v10, v11}, Ljava/util/TreeMap;-><init>(Ljava/util/Comparator;)V

    .line 155
    .line 156
    .line 157
    new-instance v11, Ljava/util/ArrayList;

    .line 158
    .line 159
    invoke-direct {v11}, Ljava/util/ArrayList;-><init>()V

    .line 160
    .line 161
    .line 162
    invoke-virtual {v6}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 163
    .line 164
    .line 165
    move-result-object v12

    .line 166
    :goto_3
    invoke-interface {v12}, Ljava/util/Iterator;->hasNext()Z

    .line 167
    .line 168
    .line 169
    move-result v13

    .line 170
    if-eqz v13, :cond_a

    .line 171
    .line 172
    invoke-interface {v12}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 173
    .line 174
    .line 175
    move-result-object v13

    .line 176
    check-cast v13, Lzi0;

    .line 177
    .line 178
    if-eqz v5, :cond_7

    .line 179
    .line 180
    invoke-interface {v5}, Lfm0;->d()Ljava/util/List;

    .line 181
    .line 182
    .line 183
    move-result-object v14

    .line 184
    invoke-interface {v14}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 185
    .line 186
    .line 187
    move-result-object v14

    .line 188
    :cond_6
    invoke-interface {v14}, Ljava/util/Iterator;->hasNext()Z

    .line 189
    .line 190
    .line 191
    move-result v15

    .line 192
    if-eqz v15, :cond_7

    .line 193
    .line 194
    invoke-interface {v14}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 195
    .line 196
    .line 197
    move-result-object v15

    .line 198
    check-cast v15, Lje;

    .line 199
    .line 200
    invoke-static {v15, v13}, Lij0;->a(Lje;Lzi0;)Z

    .line 201
    .line 202
    .line 203
    move-result v15

    .line 204
    if-eqz v15, :cond_6

    .line 205
    .line 206
    goto :goto_3

    .line 207
    :cond_7
    iget-object v14, v0, Lv72;->h:Ljava/util/HashMap;

    .line 208
    .line 209
    invoke-virtual {v14, v13}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 210
    .line 211
    .line 212
    move-result v15

    .line 213
    if-eqz v15, :cond_8

    .line 214
    .line 215
    invoke-virtual {v14, v13}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 216
    .line 217
    .line 218
    move-result-object v13

    .line 219
    check-cast v13, Lfx;

    .line 220
    .line 221
    invoke-static {v13}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 222
    .line 223
    .line 224
    goto :goto_4

    .line 225
    :cond_8
    new-instance v15, Lej0;

    .line 226
    .line 227
    invoke-direct {v15, v2, v13}, Lej0;-><init>(Ldm0;Lzi0;)V

    .line 228
    .line 229
    .line 230
    new-instance v8, Lfx;

    .line 231
    .line 232
    const/4 v0, 0x1

    .line 233
    invoke-direct {v8, v15, v0}, Lfx;-><init>(Lej0;I)V

    .line 234
    .line 235
    .line 236
    invoke-virtual {v14, v13, v8}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 237
    .line 238
    .line 239
    move-object v13, v8

    .line 240
    :goto_4
    invoke-virtual {v13, v9}, Lfx;->a(Landroid/util/Size;)Ldg;

    .line 241
    .line 242
    .line 243
    move-result-object v0

    .line 244
    if-eqz v0, :cond_9

    .line 245
    .line 246
    iget-object v8, v0, Ldg;->f:Lje;

    .line 247
    .line 248
    iget-object v13, v8, Lje;->b:Ljava/lang/String;

    .line 249
    .line 250
    invoke-static {v13}, Lq53;->a(Ljava/lang/String;)Lq62;

    .line 251
    .line 252
    .line 253
    move-result-object v13

    .line 254
    if-eqz v13, :cond_9

    .line 255
    .line 256
    invoke-virtual {v9}, Landroid/util/Size;->getWidth()I

    .line 257
    .line 258
    .line 259
    move-result v14

    .line 260
    invoke-virtual {v9}, Landroid/util/Size;->getHeight()I

    .line 261
    .line 262
    .line 263
    move-result v15

    .line 264
    invoke-interface {v13, v14, v15}, Lp53;->a(II)Z

    .line 265
    .line 266
    .line 267
    move-result v14

    .line 268
    if-eqz v14, :cond_9

    .line 269
    .line 270
    invoke-virtual {v8}, Lje;->a()Landroid/util/Size;

    .line 271
    .line 272
    .line 273
    move-result-object v14

    .line 274
    invoke-virtual {v10, v14, v0}, Ljava/util/TreeMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 275
    .line 276
    .line 277
    iget-object v0, v13, Lq62;->a:Lr53;

    .line 278
    .line 279
    invoke-virtual {v0}, Lr53;->d()Landroid/util/Range;

    .line 280
    .line 281
    .line 282
    move-result-object v0

    .line 283
    invoke-static {v8, v9, v0}, Ld04;->a(Lje;Landroid/util/Size;Landroid/util/Range;)Lje;

    .line 284
    .line 285
    .line 286
    move-result-object v0

    .line 287
    invoke-virtual {v11, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 288
    .line 289
    .line 290
    :cond_9
    move-object/from16 v0, p0

    .line 291
    .line 292
    goto :goto_3

    .line 293
    :cond_a
    invoke-virtual {v11}, Ljava/util/ArrayList;->isEmpty()Z

    .line 294
    .line 295
    .line 296
    move-result v0

    .line 297
    if-nez v0, :cond_d

    .line 298
    .line 299
    sget-object v0, Ldn2;->a:Landroid/util/Size;

    .line 300
    .line 301
    invoke-virtual {v10, v9}, Ljava/util/TreeMap;->ceilingEntry(Ljava/lang/Object;)Ljava/util/Map$Entry;

    .line 302
    .line 303
    .line 304
    move-result-object v0

    .line 305
    if-eqz v0, :cond_b

    .line 306
    .line 307
    invoke-interface {v0}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 308
    .line 309
    .line 310
    move-result-object v0

    .line 311
    goto :goto_5

    .line 312
    :cond_b
    invoke-virtual {v10, v9}, Ljava/util/TreeMap;->floorEntry(Ljava/lang/Object;)Ljava/util/Map$Entry;

    .line 313
    .line 314
    .line 315
    move-result-object v0

    .line 316
    if-eqz v0, :cond_c

    .line 317
    .line 318
    invoke-interface {v0}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 319
    .line 320
    .line 321
    move-result-object v0

    .line 322
    goto :goto_5

    .line 323
    :cond_c
    const/4 v0, 0x0

    .line 324
    :goto_5
    check-cast v0, Lfm0;

    .line 325
    .line 326
    invoke-static {v0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 327
    .line 328
    .line 329
    invoke-interface {v0}, Lfm0;->a()I

    .line 330
    .line 331
    .line 332
    move-result v2

    .line 333
    invoke-interface {v0}, Lfm0;->b()I

    .line 334
    .line 335
    .line 336
    move-result v5

    .line 337
    invoke-interface {v0}, Lfm0;->c()Ljava/util/List;

    .line 338
    .line 339
    .line 340
    move-result-object v0

    .line 341
    invoke-static {v2, v5, v0, v11}, Lie;->f(IILjava/util/List;Ljava/util/List;)Lie;

    .line 342
    .line 343
    .line 344
    move-result-object v0

    .line 345
    goto :goto_6

    .line 346
    :cond_d
    move-object/from16 v0, p0

    .line 347
    .line 348
    goto/16 :goto_2

    .line 349
    .line 350
    :cond_e
    const/4 v0, 0x0

    .line 351
    :goto_6
    if-nez v4, :cond_10

    .line 352
    .line 353
    if-nez v0, :cond_f

    .line 354
    .line 355
    const/4 v4, 0x0

    .line 356
    goto :goto_8

    .line 357
    :cond_f
    iget v2, v0, Lie;->a:I

    .line 358
    .line 359
    iget v5, v0, Lie;->b:I

    .line 360
    .line 361
    iget-object v6, v0, Lie;->c:Ljava/util/List;

    .line 362
    .line 363
    goto :goto_7

    .line 364
    :cond_10
    invoke-interface {v4}, Lfm0;->a()I

    .line 365
    .line 366
    .line 367
    move-result v2

    .line 368
    invoke-interface {v4}, Lfm0;->b()I

    .line 369
    .line 370
    .line 371
    move-result v5

    .line 372
    invoke-interface {v4}, Lfm0;->c()Ljava/util/List;

    .line 373
    .line 374
    .line 375
    move-result-object v6

    .line 376
    :goto_7
    new-instance v7, Ljava/util/ArrayList;

    .line 377
    .line 378
    invoke-direct {v7}, Ljava/util/ArrayList;-><init>()V

    .line 379
    .line 380
    .line 381
    if-eqz v4, :cond_11

    .line 382
    .line 383
    invoke-interface {v4}, Lfm0;->d()Ljava/util/List;

    .line 384
    .line 385
    .line 386
    move-result-object v4

    .line 387
    invoke-virtual {v7, v4}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 388
    .line 389
    .line 390
    :cond_11
    if-eqz v0, :cond_12

    .line 391
    .line 392
    iget-object v0, v0, Lie;->d:Ljava/util/List;

    .line 393
    .line 394
    invoke-virtual {v7, v0}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 395
    .line 396
    .line 397
    :cond_12
    invoke-static {v2, v5, v6, v7}, Lie;->f(IILjava/util/List;Ljava/util/List;)Lie;

    .line 398
    .line 399
    .line 400
    move-result-object v0

    .line 401
    move-object v4, v0

    .line 402
    :cond_13
    :goto_8
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 403
    .line 404
    .line 405
    move-result-object v0

    .line 406
    invoke-virtual {v3, v0, v4}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 407
    .line 408
    .line 409
    return-object v4
.end method
