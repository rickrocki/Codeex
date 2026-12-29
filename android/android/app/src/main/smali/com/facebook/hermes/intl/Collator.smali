.class public Lcom/facebook/hermes/intl/Collator;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Lea1;

.field public final b:Lda1;

.field public final c:Z

.field public final d:Ljava/lang/String;

.field public final e:Z

.field public final f:Lca1;

.field public final g:Lln1;

.field public final h:Lln1;

.field public final i:Lcg2;


# direct methods
.method public constructor <init>(Ljava/util/List;Ljava/util/Map;)V
    .locals 10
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
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const-string v0, "default"

    .line 5
    .line 6
    iput-object v0, p0, Lcom/facebook/hermes/intl/Collator;->d:Ljava/lang/String;

    .line 7
    .line 8
    new-instance v1, Lcg2;

    .line 9
    .line 10
    const/16 v2, 0x17

    .line 11
    .line 12
    const/4 v3, 0x0

    .line 13
    invoke-direct {v1, v2, v3}, Lcg2;-><init>(BZ)V

    .line 14
    .line 15
    .line 16
    const/4 v2, 0x0

    .line 17
    iput-object v2, v1, Lcg2;->X:Ljava/lang/Object;

    .line 18
    .line 19
    iput-object v1, p0, Lcom/facebook/hermes/intl/Collator;->i:Lcg2;

    .line 20
    .line 21
    check-cast p2, Ljava/util/Map;

    .line 22
    .line 23
    const-string v1, "usage"

    .line 24
    .line 25
    const/4 v2, 0x2

    .line 26
    sget-object v4, Lif1;->f:[Ljava/lang/String;

    .line 27
    .line 28
    const-string v5, "sort"

    .line 29
    .line 30
    invoke-static {p2, v1, v2, v4, v5}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object v1

    .line 34
    const-class v4, Lea1;

    .line 35
    .line 36
    check-cast v1, Ljava/lang/String;

    .line 37
    .line 38
    invoke-static {v4, v1}, Lxu3;->d(Ljava/lang/Class;Ljava/lang/Object;)Ljava/lang/Enum;

    .line 39
    .line 40
    .line 41
    move-result-object v1

    .line 42
    check-cast v1, Lea1;

    .line 43
    .line 44
    iput-object v1, p0, Lcom/facebook/hermes/intl/Collator;->a:Lea1;

    .line 45
    .line 46
    new-instance v1, Ljava/util/HashMap;

    .line 47
    .line 48
    invoke-direct {v1}, Ljava/util/HashMap;-><init>()V

    .line 49
    .line 50
    .line 51
    sget-object v4, Lif1;->c:[Ljava/lang/String;

    .line 52
    .line 53
    const-string v5, "best fit"

    .line 54
    .line 55
    const-string v6, "localeMatcher"

    .line 56
    .line 57
    invoke-static {p2, v6, v2, v4, v5}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 58
    .line 59
    .line 60
    move-result-object v4

    .line 61
    invoke-virtual {v1, v6, v4}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 62
    .line 63
    .line 64
    const-string v4, "numeric"

    .line 65
    .line 66
    const/4 v5, 0x1

    .line 67
    sget-object v6, Lld3;->a:Lsg1;

    .line 68
    .line 69
    invoke-static {p2, v4, v5, v6, v6}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 70
    .line 71
    .line 72
    move-result-object v4

    .line 73
    instance-of v7, v4, Lsg1;

    .line 74
    .line 75
    if-nez v7, :cond_0

    .line 76
    .line 77
    check-cast v4, Ljava/lang/Boolean;

    .line 78
    .line 79
    invoke-virtual {v4}, Ljava/lang/Boolean;->booleanValue()Z

    .line 80
    .line 81
    .line 82
    move-result v4

    .line 83
    invoke-static {v4}, Ljava/lang/String;->valueOf(Z)Ljava/lang/String;

    .line 84
    .line 85
    .line 86
    move-result-object v4

    .line 87
    :cond_0
    const-string v7, "kn"

    .line 88
    .line 89
    invoke-virtual {v1, v7, v4}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 90
    .line 91
    .line 92
    const-string v4, "caseFirst"

    .line 93
    .line 94
    sget-object v8, Lif1;->e:[Ljava/lang/String;

    .line 95
    .line 96
    invoke-static {p2, v4, v2, v8, v6}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 97
    .line 98
    .line 99
    move-result-object v4

    .line 100
    const-string v8, "kf"

    .line 101
    .line 102
    invoke-virtual {v1, v8, v4}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 103
    .line 104
    .line 105
    const-string v4, "co"

    .line 106
    .line 107
    filled-new-array {v4, v8, v7}, [Ljava/lang/String;

    .line 108
    .line 109
    .line 110
    move-result-object v9

    .line 111
    invoke-static {v9}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    .line 112
    .line 113
    .line 114
    move-result-object v9

    .line 115
    invoke-static {p1, v1, v9}, Lwi3;->c(Ljava/util/List;Ljava/util/HashMap;Ljava/util/List;)Ljava/util/HashMap;

    .line 116
    .line 117
    .line 118
    move-result-object p1

    .line 119
    const-string v1, "locale"

    .line 120
    .line 121
    invoke-virtual {p1, v1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 122
    .line 123
    .line 124
    move-result-object v1

    .line 125
    check-cast v1, Lln1;

    .line 126
    .line 127
    iput-object v1, p0, Lcom/facebook/hermes/intl/Collator;->g:Lln1;

    .line 128
    .line 129
    invoke-virtual {v1}, Lln1;->b()V

    .line 130
    .line 131
    .line 132
    new-instance v9, Lln1;

    .line 133
    .line 134
    iget-object v1, v1, Lln1;->a:Landroid/icu/util/ULocale;

    .line 135
    .line 136
    invoke-direct {v9, v1}, Lln1;-><init>(Landroid/icu/util/ULocale;)V

    .line 137
    .line 138
    .line 139
    iput-object v9, p0, Lcom/facebook/hermes/intl/Collator;->h:Lln1;

    .line 140
    .line 141
    invoke-static {v4, p1}, Lld3;->a(Ljava/lang/String;Ljava/util/Map;)Ljava/lang/Object;

    .line 142
    .line 143
    .line 144
    move-result-object v1

    .line 145
    instance-of v9, v1, Lrg1;

    .line 146
    .line 147
    if-nez v9, :cond_1

    .line 148
    .line 149
    move-object v0, v1

    .line 150
    :cond_1
    check-cast v0, Ljava/lang/String;

    .line 151
    .line 152
    iput-object v0, p0, Lcom/facebook/hermes/intl/Collator;->d:Ljava/lang/String;

    .line 153
    .line 154
    invoke-static {v7, p1}, Lld3;->a(Ljava/lang/String;Ljava/util/Map;)Ljava/lang/Object;

    .line 155
    .line 156
    .line 157
    move-result-object v0

    .line 158
    instance-of v1, v0, Lrg1;

    .line 159
    .line 160
    if-eqz v1, :cond_2

    .line 161
    .line 162
    iput-boolean v3, p0, Lcom/facebook/hermes/intl/Collator;->e:Z

    .line 163
    .line 164
    goto :goto_0

    .line 165
    :cond_2
    check-cast v0, Ljava/lang/String;

    .line 166
    .line 167
    invoke-static {v0}, Ljava/lang/Boolean;->parseBoolean(Ljava/lang/String;)Z

    .line 168
    .line 169
    .line 170
    move-result v0

    .line 171
    iput-boolean v0, p0, Lcom/facebook/hermes/intl/Collator;->e:Z

    .line 172
    .line 173
    :goto_0
    invoke-static {v8, p1}, Lld3;->a(Ljava/lang/String;Ljava/util/Map;)Ljava/lang/Object;

    .line 174
    .line 175
    .line 176
    move-result-object p1

    .line 177
    instance-of v0, p1, Lrg1;

    .line 178
    .line 179
    if-eqz v0, :cond_3

    .line 180
    .line 181
    const-string p1, "false"

    .line 182
    .line 183
    :cond_3
    const-class v0, Lca1;

    .line 184
    .line 185
    check-cast p1, Ljava/lang/String;

    .line 186
    .line 187
    invoke-static {v0, p1}, Lxu3;->d(Ljava/lang/Class;Ljava/lang/Object;)Ljava/lang/Enum;

    .line 188
    .line 189
    .line 190
    move-result-object p1

    .line 191
    check-cast p1, Lca1;

    .line 192
    .line 193
    iput-object p1, p0, Lcom/facebook/hermes/intl/Collator;->f:Lca1;

    .line 194
    .line 195
    iget-object p1, p0, Lcom/facebook/hermes/intl/Collator;->a:Lea1;

    .line 196
    .line 197
    sget-object v0, Lea1;->X:Lea1;

    .line 198
    .line 199
    if-ne p1, v0, :cond_7

    .line 200
    .line 201
    iget-object p1, p0, Lcom/facebook/hermes/intl/Collator;->g:Lln1;

    .line 202
    .line 203
    invoke-virtual {p1}, Lln1;->b()V

    .line 204
    .line 205
    .line 206
    sget-object v0, Lk13;->a:Lri0;

    .line 207
    .line 208
    const-string v1, "collation"

    .line 209
    .line 210
    invoke-virtual {v0, v1}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 211
    .line 212
    .line 213
    move-result v7

    .line 214
    if-eqz v7, :cond_4

    .line 215
    .line 216
    invoke-virtual {v0, v1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 217
    .line 218
    .line 219
    move-result-object v0

    .line 220
    move-object v1, v0

    .line 221
    check-cast v1, Ljava/lang/String;

    .line 222
    .line 223
    :cond_4
    new-instance v0, Ljava/util/ArrayList;

    .line 224
    .line 225
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 226
    .line 227
    .line 228
    iget-object p1, p1, Lln1;->a:Landroid/icu/util/ULocale;

    .line 229
    .line 230
    invoke-virtual {p1, v1}, Landroid/icu/util/ULocale;->getKeywordValue(Ljava/lang/String;)Ljava/lang/String;

    .line 231
    .line 232
    .line 233
    move-result-object p1

    .line 234
    if-eqz p1, :cond_5

    .line 235
    .line 236
    invoke-virtual {p1}, Ljava/lang/String;->isEmpty()Z

    .line 237
    .line 238
    .line 239
    move-result v1

    .line 240
    if-nez v1, :cond_5

    .line 241
    .line 242
    const-string v1, "-|_"

    .line 243
    .line 244
    invoke-virtual {p1, v1}, Ljava/lang/String;->split(Ljava/lang/String;)[Ljava/lang/String;

    .line 245
    .line 246
    .line 247
    move-result-object p1

    .line 248
    invoke-static {v0, p1}, Ljava/util/Collections;->addAll(Ljava/util/Collection;[Ljava/lang/Object;)Z

    .line 249
    .line 250
    .line 251
    :cond_5
    new-instance p1, Ljava/util/ArrayList;

    .line 252
    .line 253
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 254
    .line 255
    .line 256
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 257
    .line 258
    .line 259
    move-result v1

    .line 260
    move v7, v3

    .line 261
    :goto_1
    if-ge v7, v1, :cond_6

    .line 262
    .line 263
    invoke-virtual {v0, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 264
    .line 265
    .line 266
    move-result-object v8

    .line 267
    add-int/lit8 v7, v7, 0x1

    .line 268
    .line 269
    check-cast v8, Ljava/lang/String;

    .line 270
    .line 271
    invoke-static {v8}, Lk13;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 272
    .line 273
    .line 274
    move-result-object v8

    .line 275
    invoke-virtual {p1, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 276
    .line 277
    .line 278
    goto :goto_1

    .line 279
    :cond_6
    const-string v0, "search"

    .line 280
    .line 281
    invoke-static {v0}, Lk13;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 282
    .line 283
    .line 284
    move-result-object v0

    .line 285
    invoke-virtual {p1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 286
    .line 287
    .line 288
    iget-object v0, p0, Lcom/facebook/hermes/intl/Collator;->g:Lln1;

    .line 289
    .line 290
    invoke-virtual {v0, v4, p1}, Lln1;->d(Ljava/lang/String;Ljava/util/ArrayList;)V

    .line 291
    .line 292
    .line 293
    :cond_7
    const-string p1, "sensitivity"

    .line 294
    .line 295
    sget-object v0, Lif1;->d:[Ljava/lang/String;

    .line 296
    .line 297
    invoke-static {p2, p1, v2, v0, v6}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 298
    .line 299
    .line 300
    move-result-object p1

    .line 301
    instance-of v0, p1, Lsg1;

    .line 302
    .line 303
    if-nez v0, :cond_8

    .line 304
    .line 305
    const-class v0, Lda1;

    .line 306
    .line 307
    check-cast p1, Ljava/lang/String;

    .line 308
    .line 309
    invoke-static {v0, p1}, Lxu3;->d(Ljava/lang/Class;Ljava/lang/Object;)Ljava/lang/Enum;

    .line 310
    .line 311
    .line 312
    move-result-object p1

    .line 313
    check-cast p1, Lda1;

    .line 314
    .line 315
    iput-object p1, p0, Lcom/facebook/hermes/intl/Collator;->b:Lda1;

    .line 316
    .line 317
    goto :goto_2

    .line 318
    :cond_8
    iget-object p1, p0, Lcom/facebook/hermes/intl/Collator;->a:Lea1;

    .line 319
    .line 320
    sget-object v0, Lea1;->W:Lea1;

    .line 321
    .line 322
    if-ne p1, v0, :cond_9

    .line 323
    .line 324
    sget-object p1, Lda1;->Z:Lda1;

    .line 325
    .line 326
    iput-object p1, p0, Lcom/facebook/hermes/intl/Collator;->b:Lda1;

    .line 327
    .line 328
    goto :goto_2

    .line 329
    :cond_9
    sget-object p1, Lda1;->a0:Lda1;

    .line 330
    .line 331
    iput-object p1, p0, Lcom/facebook/hermes/intl/Collator;->b:Lda1;

    .line 332
    .line 333
    :goto_2
    const-string p1, "ignorePunctuation"

    .line 334
    .line 335
    sget-object v0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 336
    .line 337
    invoke-static {p2, p1, v5, v6, v0}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 338
    .line 339
    .line 340
    move-result-object p1

    .line 341
    check-cast p1, Ljava/lang/Boolean;

    .line 342
    .line 343
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 344
    .line 345
    .line 346
    move-result p1

    .line 347
    iput-boolean p1, p0, Lcom/facebook/hermes/intl/Collator;->c:Z

    .line 348
    .line 349
    iget-object p1, p0, Lcom/facebook/hermes/intl/Collator;->i:Lcg2;

    .line 350
    .line 351
    iget-object p2, p0, Lcom/facebook/hermes/intl/Collator;->g:Lln1;

    .line 352
    .line 353
    invoke-virtual {p2}, Lln1;->b()V

    .line 354
    .line 355
    .line 356
    iget-object p2, p2, Lln1;->a:Landroid/icu/util/ULocale;

    .line 357
    .line 358
    invoke-static {p2}, Landroid/icu/text/Collator;->getInstance(Landroid/icu/util/ULocale;)Landroid/icu/text/Collator;

    .line 359
    .line 360
    .line 361
    move-result-object p2

    .line 362
    check-cast p2, Landroid/icu/text/RuleBasedCollator;

    .line 363
    .line 364
    iput-object p2, p1, Lcg2;->X:Ljava/lang/Object;

    .line 365
    .line 366
    const/16 v0, 0x11

    .line 367
    .line 368
    invoke-virtual {p2, v0}, Landroid/icu/text/RuleBasedCollator;->setDecomposition(I)V

    .line 369
    .line 370
    .line 371
    iget-boolean p2, p0, Lcom/facebook/hermes/intl/Collator;->e:Z

    .line 372
    .line 373
    if-eqz p2, :cond_a

    .line 374
    .line 375
    iget-object p2, p1, Lcg2;->X:Ljava/lang/Object;

    .line 376
    .line 377
    check-cast p2, Landroid/icu/text/RuleBasedCollator;

    .line 378
    .line 379
    invoke-virtual {p2, v5}, Landroid/icu/text/RuleBasedCollator;->setNumericCollation(Z)V

    .line 380
    .line 381
    .line 382
    :cond_a
    iget-object p2, p0, Lcom/facebook/hermes/intl/Collator;->f:Lca1;

    .line 383
    .line 384
    invoke-virtual {p2}, Ljava/lang/Enum;->ordinal()I

    .line 385
    .line 386
    .line 387
    move-result p2

    .line 388
    iget-object v0, p1, Lcg2;->X:Ljava/lang/Object;

    .line 389
    .line 390
    check-cast v0, Landroid/icu/text/RuleBasedCollator;

    .line 391
    .line 392
    if-eqz p2, :cond_c

    .line 393
    .line 394
    if-eq p2, v5, :cond_b

    .line 395
    .line 396
    invoke-virtual {v0}, Landroid/icu/text/RuleBasedCollator;->setCaseFirstDefault()V

    .line 397
    .line 398
    .line 399
    goto :goto_3

    .line 400
    :cond_b
    invoke-virtual {v0, v5}, Landroid/icu/text/RuleBasedCollator;->setLowerCaseFirst(Z)V

    .line 401
    .line 402
    .line 403
    goto :goto_3

    .line 404
    :cond_c
    invoke-virtual {v0, v5}, Landroid/icu/text/RuleBasedCollator;->setUpperCaseFirst(Z)V

    .line 405
    .line 406
    .line 407
    :goto_3
    iget-object p2, p0, Lcom/facebook/hermes/intl/Collator;->b:Lda1;

    .line 408
    .line 409
    invoke-virtual {p2}, Ljava/lang/Enum;->ordinal()I

    .line 410
    .line 411
    .line 412
    move-result p2

    .line 413
    if-eqz p2, :cond_f

    .line 414
    .line 415
    if-eq p2, v5, :cond_e

    .line 416
    .line 417
    if-eq p2, v2, :cond_d

    .line 418
    .line 419
    const/4 v0, 0x3

    .line 420
    if-ne p2, v0, :cond_10

    .line 421
    .line 422
    iget-object p2, p1, Lcg2;->X:Ljava/lang/Object;

    .line 423
    .line 424
    check-cast p2, Landroid/icu/text/RuleBasedCollator;

    .line 425
    .line 426
    invoke-virtual {p2, v2}, Landroid/icu/text/RuleBasedCollator;->setStrength(I)V

    .line 427
    .line 428
    .line 429
    goto :goto_4

    .line 430
    :cond_d
    iget-object p2, p1, Lcg2;->X:Ljava/lang/Object;

    .line 431
    .line 432
    check-cast p2, Landroid/icu/text/RuleBasedCollator;

    .line 433
    .line 434
    invoke-virtual {p2, v3}, Landroid/icu/text/RuleBasedCollator;->setStrength(I)V

    .line 435
    .line 436
    .line 437
    iget-object p2, p1, Lcg2;->X:Ljava/lang/Object;

    .line 438
    .line 439
    check-cast p2, Landroid/icu/text/RuleBasedCollator;

    .line 440
    .line 441
    invoke-virtual {p2, v5}, Landroid/icu/text/RuleBasedCollator;->setCaseLevel(Z)V

    .line 442
    .line 443
    .line 444
    goto :goto_4

    .line 445
    :cond_e
    iget-object p2, p1, Lcg2;->X:Ljava/lang/Object;

    .line 446
    .line 447
    check-cast p2, Landroid/icu/text/RuleBasedCollator;

    .line 448
    .line 449
    invoke-virtual {p2, v5}, Landroid/icu/text/RuleBasedCollator;->setStrength(I)V

    .line 450
    .line 451
    .line 452
    goto :goto_4

    .line 453
    :cond_f
    iget-object p2, p1, Lcg2;->X:Ljava/lang/Object;

    .line 454
    .line 455
    check-cast p2, Landroid/icu/text/RuleBasedCollator;

    .line 456
    .line 457
    invoke-virtual {p2, v3}, Landroid/icu/text/RuleBasedCollator;->setStrength(I)V

    .line 458
    .line 459
    .line 460
    :cond_10
    :goto_4
    iget-boolean p0, p0, Lcom/facebook/hermes/intl/Collator;->c:Z

    .line 461
    .line 462
    if-eqz p0, :cond_11

    .line 463
    .line 464
    iget-object p0, p1, Lcg2;->X:Ljava/lang/Object;

    .line 465
    .line 466
    check-cast p0, Landroid/icu/text/RuleBasedCollator;

    .line 467
    .line 468
    invoke-virtual {p0, v5}, Landroid/icu/text/RuleBasedCollator;->setAlternateHandlingShifted(Z)V

    .line 469
    .line 470
    .line 471
    :cond_11
    return-void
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
    invoke-virtual {p1, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 17
    .line 18
    .line 19
    move-result p1

    .line 20
    if-eqz p1, :cond_0

    .line 21
    .line 22
    invoke-interface {p0}, Ljava/util/List;->size()I

    .line 23
    .line 24
    .line 25
    move-result p1

    .line 26
    new-array p1, p1, [Ljava/lang/String;

    .line 27
    .line 28
    invoke-interface {p0, p1}, Ljava/util/List;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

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
    invoke-interface {p0}, Ljava/util/List;->size()I

    .line 44
    .line 45
    .line 46
    move-result p1

    .line 47
    new-array p1, p1, [Ljava/lang/String;

    .line 48
    .line 49
    invoke-interface {p0, p1}, Ljava/util/List;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 50
    .line 51
    .line 52
    move-result-object p0

    .line 53
    check-cast p0, [Ljava/lang/String;

    .line 54
    .line 55
    invoke-static {p0}, Lvi3;->g([Ljava/lang/String;)[Ljava/lang/String;

    .line 56
    .line 57
    .line 58
    move-result-object p0

    .line 59
    invoke-static {p0}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    .line 60
    .line 61
    .line 62
    move-result-object p0

    .line 63
    return-object p0
.end method


# virtual methods
.method public compare(Ljava/lang/String;Ljava/lang/String;)D
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/hermes/intl/Collator;->i:Lcg2;

    .line 2
    .line 3
    iget-object p0, p0, Lcg2;->X:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast p0, Landroid/icu/text/RuleBasedCollator;

    .line 6
    .line 7
    invoke-virtual {p0, p1, p2}, Landroid/icu/text/RuleBasedCollator;->compare(Ljava/lang/String;Ljava/lang/String;)I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    int-to-double p0, p0

    .line 12
    return-wide p0
.end method

.method public resolvedOptions()Ljava/util/Map;
    .locals 5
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
    iget-object v1, p0, Lcom/facebook/hermes/intl/Collator;->h:Lln1;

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
    const-string v2, "-kn-true"

    .line 18
    .line 19
    const-string v3, "-kn"

    .line 20
    .line 21
    invoke-virtual {v1, v2, v3}, Ljava/lang/String;->replace(Ljava/lang/CharSequence;Ljava/lang/CharSequence;)Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object v1

    .line 25
    const-string v2, "locale"

    .line 26
    .line 27
    invoke-virtual {v0, v2, v1}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    iget-object v1, p0, Lcom/facebook/hermes/intl/Collator;->a:Lea1;

    .line 31
    .line 32
    invoke-virtual {v1}, Lea1;->toString()Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object v1

    .line 36
    const-string v2, "usage"

    .line 37
    .line 38
    invoke-virtual {v0, v2, v1}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    const-string v1, "sensitivity"

    .line 42
    .line 43
    iget-object v2, p0, Lcom/facebook/hermes/intl/Collator;->b:Lda1;

    .line 44
    .line 45
    sget-object v3, Lda1;->a0:Lda1;

    .line 46
    .line 47
    if-ne v2, v3, :cond_4

    .line 48
    .line 49
    iget-object v2, p0, Lcom/facebook/hermes/intl/Collator;->i:Lcg2;

    .line 50
    .line 51
    iget-object v4, v2, Lcg2;->X:Ljava/lang/Object;

    .line 52
    .line 53
    check-cast v4, Landroid/icu/text/RuleBasedCollator;

    .line 54
    .line 55
    if-eqz v4, :cond_3

    .line 56
    .line 57
    invoke-virtual {v4}, Landroid/icu/text/RuleBasedCollator;->getStrength()I

    .line 58
    .line 59
    .line 60
    move-result v3

    .line 61
    if-nez v3, :cond_1

    .line 62
    .line 63
    iget-object v2, v2, Lcg2;->X:Ljava/lang/Object;

    .line 64
    .line 65
    check-cast v2, Landroid/icu/text/RuleBasedCollator;

    .line 66
    .line 67
    invoke-virtual {v2}, Landroid/icu/text/RuleBasedCollator;->isCaseLevel()Z

    .line 68
    .line 69
    .line 70
    move-result v2

    .line 71
    if-eqz v2, :cond_0

    .line 72
    .line 73
    sget-object v3, Lda1;->Y:Lda1;

    .line 74
    .line 75
    goto :goto_0

    .line 76
    :cond_0
    sget-object v3, Lda1;->W:Lda1;

    .line 77
    .line 78
    goto :goto_0

    .line 79
    :cond_1
    const/4 v2, 0x1

    .line 80
    if-ne v3, v2, :cond_2

    .line 81
    .line 82
    sget-object v3, Lda1;->X:Lda1;

    .line 83
    .line 84
    goto :goto_0

    .line 85
    :cond_2
    sget-object v3, Lda1;->Z:Lda1;

    .line 86
    .line 87
    :cond_3
    :goto_0
    invoke-virtual {v3}, Lda1;->toString()Ljava/lang/String;

    .line 88
    .line 89
    .line 90
    move-result-object v2

    .line 91
    invoke-virtual {v0, v1, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 92
    .line 93
    .line 94
    goto :goto_1

    .line 95
    :cond_4
    invoke-virtual {v2}, Lda1;->toString()Ljava/lang/String;

    .line 96
    .line 97
    .line 98
    move-result-object v2

    .line 99
    invoke-virtual {v0, v1, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 100
    .line 101
    .line 102
    :goto_1
    iget-boolean v1, p0, Lcom/facebook/hermes/intl/Collator;->c:Z

    .line 103
    .line 104
    invoke-static {v1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 105
    .line 106
    .line 107
    move-result-object v1

    .line 108
    const-string v2, "ignorePunctuation"

    .line 109
    .line 110
    invoke-virtual {v0, v2, v1}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 111
    .line 112
    .line 113
    const-string v1, "collation"

    .line 114
    .line 115
    iget-object v2, p0, Lcom/facebook/hermes/intl/Collator;->d:Ljava/lang/String;

    .line 116
    .line 117
    invoke-virtual {v0, v1, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 118
    .line 119
    .line 120
    iget-boolean v1, p0, Lcom/facebook/hermes/intl/Collator;->e:Z

    .line 121
    .line 122
    invoke-static {v1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 123
    .line 124
    .line 125
    move-result-object v1

    .line 126
    const-string v2, "numeric"

    .line 127
    .line 128
    invoke-virtual {v0, v2, v1}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 129
    .line 130
    .line 131
    iget-object p0, p0, Lcom/facebook/hermes/intl/Collator;->f:Lca1;

    .line 132
    .line 133
    invoke-virtual {p0}, Lca1;->toString()Ljava/lang/String;

    .line 134
    .line 135
    .line 136
    move-result-object p0

    .line 137
    const-string v1, "caseFirst"

    .line 138
    .line 139
    invoke-virtual {v0, v1, p0}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 140
    .line 141
    .line 142
    return-object v0
.end method
