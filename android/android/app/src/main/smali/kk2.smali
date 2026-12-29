.class public final Lkk2;
.super Lgk2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final j:Lub1;

.field public k:Z

.field public final l:Ljava/lang/StringBuilder;

.field public m:Z

.field public final n:Ljava/util/ArrayList;


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Lgk2;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lub1;

    .line 5
    .line 6
    invoke-direct {v0}, Lub1;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lkk2;->j:Lub1;

    .line 10
    .line 11
    const/4 v0, 0x1

    .line 12
    iput-boolean v0, p0, Lkk2;->k:Z

    .line 13
    .line 14
    new-instance v0, Ljava/lang/StringBuilder;

    .line 15
    .line 16
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 17
    .line 18
    .line 19
    iput-object v0, p0, Lkk2;->l:Ljava/lang/StringBuilder;

    .line 20
    .line 21
    const/4 v0, 0x0

    .line 22
    iput-boolean v0, p0, Lkk2;->m:Z

    .line 23
    .line 24
    new-instance v0, Ljava/util/ArrayList;

    .line 25
    .line 26
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 27
    .line 28
    .line 29
    iput-object v0, p0, Lkk2;->n:Ljava/util/ArrayList;

    .line 30
    .line 31
    return-void
.end method


# virtual methods
.method public final a(Llk2;)V
    .locals 13

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 3
    .line 4
    .line 5
    move-result-object v1

    .line 6
    iget-object v2, p0, Lgk2;->b:Lhx;

    .line 7
    .line 8
    iget-object v3, v2, Lhx;->Z:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast v3, Ljava/util/HashSet;

    .line 11
    .line 12
    iget-object v4, p1, Llk2;->g:Lix;

    .line 13
    .line 14
    iget-object v5, v4, Lix;->b:Li02;

    .line 15
    .line 16
    iget v6, v4, Lix;->c:I

    .line 17
    .line 18
    const/4 v7, -0x1

    .line 19
    if-eq v6, v7, :cond_1

    .line 20
    .line 21
    const/4 v7, 0x1

    .line 22
    iput-boolean v7, p0, Lkk2;->m:Z

    .line 23
    .line 24
    iget v7, v2, Lhx;->X:I

    .line 25
    .line 26
    sget-object v8, Llk2;->j:Ljava/util/List;

    .line 27
    .line 28
    invoke-static {v6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 29
    .line 30
    .line 31
    move-result-object v9

    .line 32
    invoke-interface {v8, v9}, Ljava/util/List;->indexOf(Ljava/lang/Object;)I

    .line 33
    .line 34
    .line 35
    move-result v9

    .line 36
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 37
    .line 38
    .line 39
    move-result-object v10

    .line 40
    invoke-interface {v8, v10}, Ljava/util/List;->indexOf(Ljava/lang/Object;)I

    .line 41
    .line 42
    .line 43
    move-result v8

    .line 44
    if-ge v9, v8, :cond_0

    .line 45
    .line 46
    move v6, v7

    .line 47
    :cond_0
    iput v6, v2, Lhx;->X:I

    .line 48
    .line 49
    :cond_1
    invoke-virtual {v4}, Lix;->a()Landroid/util/Range;

    .line 50
    .line 51
    .line 52
    move-result-object v6

    .line 53
    sget-object v7, Lqf;->h:Landroid/util/Range;

    .line 54
    .line 55
    invoke-virtual {v6, v7}, Landroid/util/Range;->equals(Ljava/lang/Object;)Z

    .line 56
    .line 57
    .line 58
    move-result v8

    .line 59
    iget-object v9, p0, Lkk2;->l:Ljava/lang/StringBuilder;

    .line 60
    .line 61
    const-string v10, "ValidatingBuilder"

    .line 62
    .line 63
    if-nez v8, :cond_3

    .line 64
    .line 65
    iget-object v8, v2, Lhx;->a0:Ljava/lang/Object;

    .line 66
    .line 67
    check-cast v8, Lcu1;

    .line 68
    .line 69
    sget-object v11, Lix;->h:Lce;

    .line 70
    .line 71
    invoke-virtual {v8, v11, v7}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 72
    .line 73
    .line 74
    move-result-object v8

    .line 75
    check-cast v8, Landroid/util/Range;

    .line 76
    .line 77
    invoke-virtual {v8, v7}, Landroid/util/Range;->equals(Ljava/lang/Object;)Z

    .line 78
    .line 79
    .line 80
    move-result v8

    .line 81
    if-eqz v8, :cond_2

    .line 82
    .line 83
    invoke-virtual {v2, v11, v6}, Lhx;->d(Lce;Ljava/lang/Object;)V

    .line 84
    .line 85
    .line 86
    goto :goto_0

    .line 87
    :cond_2
    iget-object v8, v2, Lhx;->a0:Ljava/lang/Object;

    .line 88
    .line 89
    check-cast v8, Lcu1;

    .line 90
    .line 91
    invoke-virtual {v8, v11, v7}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 92
    .line 93
    .line 94
    move-result-object v8

    .line 95
    check-cast v8, Landroid/util/Range;

    .line 96
    .line 97
    invoke-virtual {v8, v6}, Landroid/util/Range;->equals(Ljava/lang/Object;)Z

    .line 98
    .line 99
    .line 100
    move-result v8

    .line 101
    if-nez v8, :cond_3

    .line 102
    .line 103
    iput-boolean v0, p0, Lkk2;->k:Z

    .line 104
    .line 105
    new-instance v8, Ljava/lang/StringBuilder;

    .line 106
    .line 107
    const-string v12, "Different ExpectedFrameRateRange values; current = "

    .line 108
    .line 109
    invoke-direct {v8, v12}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 110
    .line 111
    .line 112
    iget-object v12, v2, Lhx;->a0:Ljava/lang/Object;

    .line 113
    .line 114
    check-cast v12, Lcu1;

    .line 115
    .line 116
    invoke-virtual {v12, v11, v7}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 117
    .line 118
    .line 119
    move-result-object v7

    .line 120
    check-cast v7, Landroid/util/Range;

    .line 121
    .line 122
    invoke-virtual {v8, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 123
    .line 124
    .line 125
    const-string v7, ", new = "

    .line 126
    .line 127
    invoke-virtual {v8, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 128
    .line 129
    .line 130
    invoke-virtual {v8, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 131
    .line 132
    .line 133
    invoke-virtual {v8}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 134
    .line 135
    .line 136
    move-result-object v6

    .line 137
    invoke-static {v10, v6}, Lzi3;->c(Ljava/lang/String;Ljava/lang/String;)V

    .line 138
    .line 139
    .line 140
    invoke-virtual {v9, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 141
    .line 142
    .line 143
    :cond_3
    :goto_0
    sget-object v6, Lm33;->Q:Lce;

    .line 144
    .line 145
    invoke-virtual {v5, v6, v1}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 146
    .line 147
    .line 148
    move-result-object v7

    .line 149
    check-cast v7, Ljava/lang/Integer;

    .line 150
    .line 151
    invoke-static {v7}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 152
    .line 153
    .line 154
    invoke-virtual {v7}, Ljava/lang/Integer;->intValue()I

    .line 155
    .line 156
    .line 157
    move-result v8

    .line 158
    if-eqz v8, :cond_4

    .line 159
    .line 160
    if-eqz v8, :cond_4

    .line 161
    .line 162
    invoke-virtual {v2, v6, v7}, Lhx;->d(Lce;Ljava/lang/Object;)V

    .line 163
    .line 164
    .line 165
    :cond_4
    sget-object v6, Lm33;->R:Lce;

    .line 166
    .line 167
    invoke-virtual {v5, v6, v1}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 168
    .line 169
    .line 170
    move-result-object v1

    .line 171
    check-cast v1, Ljava/lang/Integer;

    .line 172
    .line 173
    invoke-static {v1}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 174
    .line 175
    .line 176
    invoke-virtual {v1}, Ljava/lang/Integer;->intValue()I

    .line 177
    .line 178
    .line 179
    move-result v7

    .line 180
    if-eqz v7, :cond_5

    .line 181
    .line 182
    if-eqz v7, :cond_5

    .line 183
    .line 184
    invoke-virtual {v2, v6, v1}, Lhx;->d(Lce;Ljava/lang/Object;)V

    .line 185
    .line 186
    .line 187
    :cond_5
    iget-object v1, v4, Lix;->e:Lmu2;

    .line 188
    .line 189
    iget-object v6, v2, Lhx;->b0:Ljava/lang/Object;

    .line 190
    .line 191
    check-cast v6, Lgu1;

    .line 192
    .line 193
    iget-object v6, v6, Lmu2;->a:Landroid/util/ArrayMap;

    .line 194
    .line 195
    iget-object v1, v1, Lmu2;->a:Landroid/util/ArrayMap;

    .line 196
    .line 197
    invoke-virtual {v6, v1}, Landroid/util/ArrayMap;->putAll(Ljava/util/Map;)V

    .line 198
    .line 199
    .line 200
    iget-object v1, p0, Lgk2;->c:Ljava/util/ArrayList;

    .line 201
    .line 202
    iget-object v6, p1, Llk2;->c:Ljava/util/List;

    .line 203
    .line 204
    invoke-virtual {v1, v6}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 205
    .line 206
    .line 207
    iget-object v1, p0, Lgk2;->d:Ljava/util/ArrayList;

    .line 208
    .line 209
    iget-object v6, p1, Llk2;->d:Ljava/util/List;

    .line 210
    .line 211
    invoke-virtual {v1, v6}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 212
    .line 213
    .line 214
    iget-object v1, v4, Lix;->d:Ljava/util/List;

    .line 215
    .line 216
    invoke-virtual {v2, v1}, Lhx;->b(Ljava/util/Collection;)V

    .line 217
    .line 218
    .line 219
    iget-object v1, p0, Lgk2;->e:Ljava/util/ArrayList;

    .line 220
    .line 221
    iget-object v6, p1, Llk2;->e:Ljava/util/List;

    .line 222
    .line 223
    invoke-virtual {v1, v6}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 224
    .line 225
    .line 226
    iget-object v1, p1, Llk2;->f:Ljk2;

    .line 227
    .line 228
    if-eqz v1, :cond_6

    .line 229
    .line 230
    iget-object v6, p0, Lkk2;->n:Ljava/util/ArrayList;

    .line 231
    .line 232
    invoke-virtual {v6, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 233
    .line 234
    .line 235
    :cond_6
    iget-object v1, p1, Llk2;->i:Landroid/hardware/camera2/params/InputConfiguration;

    .line 236
    .line 237
    if-eqz v1, :cond_7

    .line 238
    .line 239
    iput-object v1, p0, Lgk2;->g:Landroid/hardware/camera2/params/InputConfiguration;

    .line 240
    .line 241
    :cond_7
    iget-object v1, p1, Llk2;->a:Ljava/util/ArrayList;

    .line 242
    .line 243
    iget-object v6, p0, Lgk2;->a:Ljava/util/LinkedHashSet;

    .line 244
    .line 245
    invoke-interface {v6, v1}, Ljava/util/Set;->addAll(Ljava/util/Collection;)Z

    .line 246
    .line 247
    .line 248
    iget-object v1, v4, Lix;->a:Ljava/util/ArrayList;

    .line 249
    .line 250
    invoke-static {v1}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    .line 251
    .line 252
    .line 253
    move-result-object v1

    .line 254
    invoke-interface {v3, v1}, Ljava/util/Set;->addAll(Ljava/util/Collection;)Z

    .line 255
    .line 256
    .line 257
    new-instance v1, Ljava/util/ArrayList;

    .line 258
    .line 259
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 260
    .line 261
    .line 262
    invoke-interface {v6}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 263
    .line 264
    .line 265
    move-result-object v4

    .line 266
    :cond_8
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 267
    .line 268
    .line 269
    move-result v6

    .line 270
    if-eqz v6, :cond_9

    .line 271
    .line 272
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 273
    .line 274
    .line 275
    move-result-object v6

    .line 276
    check-cast v6, Lnf;

    .line 277
    .line 278
    iget-object v7, v6, Lnf;->a:Lzc0;

    .line 279
    .line 280
    invoke-virtual {v1, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 281
    .line 282
    .line 283
    iget-object v6, v6, Lnf;->b:Ljava/util/List;

    .line 284
    .line 285
    invoke-interface {v6}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 286
    .line 287
    .line 288
    move-result-object v6

    .line 289
    :goto_1
    invoke-interface {v6}, Ljava/util/Iterator;->hasNext()Z

    .line 290
    .line 291
    .line 292
    move-result v7

    .line 293
    if-eqz v7, :cond_8

    .line 294
    .line 295
    invoke-interface {v6}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 296
    .line 297
    .line 298
    move-result-object v7

    .line 299
    check-cast v7, Lzc0;

    .line 300
    .line 301
    invoke-virtual {v1, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 302
    .line 303
    .line 304
    goto :goto_1

    .line 305
    :cond_9
    invoke-interface {v1, v3}, Ljava/util/List;->containsAll(Ljava/util/Collection;)Z

    .line 306
    .line 307
    .line 308
    move-result v1

    .line 309
    if-nez v1, :cond_a

    .line 310
    .line 311
    const-string v1, "Invalid configuration due to capture request surfaces are not a subset of surfaces"

    .line 312
    .line 313
    invoke-static {v10, v1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 314
    .line 315
    .line 316
    iput-boolean v0, p0, Lkk2;->k:Z

    .line 317
    .line 318
    invoke-virtual {v9, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 319
    .line 320
    .line 321
    :cond_a
    iget v1, p1, Llk2;->h:I

    .line 322
    .line 323
    iget v3, p0, Lgk2;->h:I

    .line 324
    .line 325
    if-eq v1, v3, :cond_b

    .line 326
    .line 327
    if-eqz v1, :cond_b

    .line 328
    .line 329
    if-eqz v3, :cond_b

    .line 330
    .line 331
    const-string v1, "Invalid configuration due to that two non-default session types are set"

    .line 332
    .line 333
    invoke-static {v10, v1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 334
    .line 335
    .line 336
    iput-boolean v0, p0, Lkk2;->k:Z

    .line 337
    .line 338
    invoke-virtual {v9, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 339
    .line 340
    .line 341
    goto :goto_2

    .line 342
    :cond_b
    if-eqz v1, :cond_c

    .line 343
    .line 344
    iput v1, p0, Lgk2;->h:I

    .line 345
    .line 346
    :cond_c
    :goto_2
    iget-object p1, p1, Llk2;->b:Lnf;

    .line 347
    .line 348
    if-eqz p1, :cond_e

    .line 349
    .line 350
    iget-object v1, p0, Lgk2;->i:Lnf;

    .line 351
    .line 352
    if-eq v1, p1, :cond_d

    .line 353
    .line 354
    if-eqz v1, :cond_d

    .line 355
    .line 356
    const-string p1, "Invalid configuration due to that two different postview output configs are set"

    .line 357
    .line 358
    invoke-static {v10, p1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 359
    .line 360
    .line 361
    iput-boolean v0, p0, Lkk2;->k:Z

    .line 362
    .line 363
    invoke-virtual {v9, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 364
    .line 365
    .line 366
    goto :goto_3

    .line 367
    :cond_d
    iput-object p1, p0, Lgk2;->i:Lnf;

    .line 368
    .line 369
    :cond_e
    :goto_3
    invoke-virtual {v2, v5}, Lhx;->e(Lb50;)V

    .line 370
    .line 371
    .line 372
    return-void
.end method

.method public final b()Llk2;
    .locals 12

    .line 1
    iget-boolean v0, p0, Lkk2;->k:Z

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_8

    .line 5
    .line 6
    new-instance v3, Ljava/util/ArrayList;

    .line 7
    .line 8
    iget-object v0, p0, Lgk2;->a:Ljava/util/LinkedHashSet;

    .line 9
    .line 10
    invoke-direct {v3, v0}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 11
    .line 12
    .line 13
    iget-object v0, p0, Lkk2;->j:Lub1;

    .line 14
    .line 15
    iget-boolean v2, v0, Lub1;->X:Z

    .line 16
    .line 17
    if-eqz v2, :cond_0

    .line 18
    .line 19
    new-instance v2, Lpu0;

    .line 20
    .line 21
    invoke-direct {v2, v0}, Lpu0;-><init>(Lub1;)V

    .line 22
    .line 23
    .line 24
    invoke-static {v3, v2}, Ljava/util/Collections;->sort(Ljava/util/List;Ljava/util/Comparator;)V

    .line 25
    .line 26
    .line 27
    :cond_0
    iget v0, p0, Lgk2;->h:I

    .line 28
    .line 29
    const/4 v2, 0x2

    .line 30
    iget-object v4, p0, Lgk2;->b:Lhx;

    .line 31
    .line 32
    const/4 v5, 0x1

    .line 33
    if-ne v0, v5, :cond_6

    .line 34
    .line 35
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 36
    .line 37
    .line 38
    move-result v0

    .line 39
    if-ne v0, v2, :cond_6

    .line 40
    .line 41
    invoke-virtual {v3}, Ljava/util/ArrayList;->isEmpty()Z

    .line 42
    .line 43
    .line 44
    move-result v0

    .line 45
    if-nez v0, :cond_6

    .line 46
    .line 47
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 48
    .line 49
    .line 50
    move-result v0

    .line 51
    const/4 v5, 0x0

    .line 52
    :cond_1
    if-ge v5, v0, :cond_6

    .line 53
    .line 54
    invoke-virtual {v3, v5}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 55
    .line 56
    .line 57
    move-result-object v6

    .line 58
    add-int/lit8 v5, v5, 0x1

    .line 59
    .line 60
    check-cast v6, Lnf;

    .line 61
    .line 62
    iget-object v6, v6, Lnf;->a:Lzc0;

    .line 63
    .line 64
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 65
    .line 66
    .line 67
    iget-object v6, v6, Lzc0;->j:Ljava/lang/Class;

    .line 68
    .line 69
    const-class v7, Landroid/media/MediaCodec;

    .line 70
    .line 71
    invoke-static {v6, v7}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 72
    .line 73
    .line 74
    move-result v6

    .line 75
    if-eqz v6, :cond_1

    .line 76
    .line 77
    iget-object v0, v4, Lhx;->Z:Ljava/lang/Object;

    .line 78
    .line 79
    check-cast v0, Ljava/util/HashSet;

    .line 80
    .line 81
    invoke-virtual {v0}, Ljava/util/HashSet;->isEmpty()Z

    .line 82
    .line 83
    .line 84
    move-result v5

    .line 85
    if-nez v5, :cond_3

    .line 86
    .line 87
    invoke-virtual {v0}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 88
    .line 89
    .line 90
    move-result-object v0

    .line 91
    :cond_2
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 92
    .line 93
    .line 94
    move-result v5

    .line 95
    if-eqz v5, :cond_3

    .line 96
    .line 97
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 98
    .line 99
    .line 100
    move-result-object v5

    .line 101
    check-cast v5, Lzc0;

    .line 102
    .line 103
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 104
    .line 105
    .line 106
    iget-object v5, v5, Lzc0;->j:Ljava/lang/Class;

    .line 107
    .line 108
    invoke-static {v5, v7}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 109
    .line 110
    .line 111
    move-result v5

    .line 112
    if-eqz v5, :cond_2

    .line 113
    .line 114
    goto :goto_0

    .line 115
    :cond_3
    iget-object v0, v4, Lhx;->a0:Ljava/lang/Object;

    .line 116
    .line 117
    check-cast v0, Lcu1;

    .line 118
    .line 119
    sget-object v5, Lix;->h:Lce;

    .line 120
    .line 121
    sget-object v6, Lqf;->h:Landroid/util/Range;

    .line 122
    .line 123
    invoke-virtual {v0, v5, v6}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 124
    .line 125
    .line 126
    move-result-object v0

    .line 127
    check-cast v0, Landroid/util/Range;

    .line 128
    .line 129
    if-eqz v0, :cond_6

    .line 130
    .line 131
    invoke-virtual {v0}, Landroid/util/Range;->getUpper()Ljava/lang/Comparable;

    .line 132
    .line 133
    .line 134
    move-result-object v6

    .line 135
    check-cast v6, Ljava/lang/Number;

    .line 136
    .line 137
    invoke-virtual {v6}, Ljava/lang/Number;->intValue()I

    .line 138
    .line 139
    .line 140
    move-result v6

    .line 141
    const/16 v7, 0x78

    .line 142
    .line 143
    if-lt v6, v7, :cond_4

    .line 144
    .line 145
    invoke-virtual {v0}, Landroid/util/Range;->getLower()Ljava/lang/Comparable;

    .line 146
    .line 147
    .line 148
    move-result-object v6

    .line 149
    invoke-virtual {v0}, Landroid/util/Range;->getUpper()Ljava/lang/Comparable;

    .line 150
    .line 151
    .line 152
    move-result-object v7

    .line 153
    invoke-static {v6, v7}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 154
    .line 155
    .line 156
    move-result v6

    .line 157
    if-nez v6, :cond_5

    .line 158
    .line 159
    :cond_4
    move-object v0, v1

    .line 160
    :cond_5
    if-eqz v0, :cond_6

    .line 161
    .line 162
    new-instance v6, Landroid/util/Range;

    .line 163
    .line 164
    const/16 v7, 0x1e

    .line 165
    .line 166
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 167
    .line 168
    .line 169
    move-result-object v7

    .line 170
    invoke-virtual {v0}, Landroid/util/Range;->getUpper()Ljava/lang/Comparable;

    .line 171
    .line 172
    .line 173
    move-result-object v8

    .line 174
    invoke-direct {v6, v7, v8}, Landroid/util/Range;-><init>(Ljava/lang/Comparable;Ljava/lang/Comparable;)V

    .line 175
    .line 176
    .line 177
    new-instance v7, Ljava/lang/StringBuilder;

    .line 178
    .line 179
    const-string v8, "Modified high-speed FPS range from "

    .line 180
    .line 181
    invoke-direct {v7, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 182
    .line 183
    .line 184
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 185
    .line 186
    .line 187
    const-string v0, " to "

    .line 188
    .line 189
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 190
    .line 191
    .line 192
    invoke-virtual {v7, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 193
    .line 194
    .line 195
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 196
    .line 197
    .line 198
    move-result-object v0

    .line 199
    const-string v7, "HighSpeedFpsModifier"

    .line 200
    .line 201
    invoke-static {v7, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 202
    .line 203
    .line 204
    invoke-virtual {v4, v5, v6}, Lhx;->d(Lce;Ljava/lang/Object;)V

    .line 205
    .line 206
    .line 207
    :cond_6
    :goto_0
    iget-object v0, p0, Lkk2;->n:Ljava/util/ArrayList;

    .line 208
    .line 209
    invoke-virtual {v0}, Ljava/util/ArrayList;->isEmpty()Z

    .line 210
    .line 211
    .line 212
    move-result v0

    .line 213
    if-nez v0, :cond_7

    .line 214
    .line 215
    new-instance v1, Lrb1;

    .line 216
    .line 217
    invoke-direct {v1, p0, v2}, Lrb1;-><init>(Ljava/lang/Object;B)V

    .line 218
    .line 219
    .line 220
    :cond_7
    move-object v8, v1

    .line 221
    new-instance v2, Llk2;

    .line 222
    .line 223
    move-object v0, v4

    .line 224
    new-instance v4, Ljava/util/ArrayList;

    .line 225
    .line 226
    iget-object v1, p0, Lgk2;->c:Ljava/util/ArrayList;

    .line 227
    .line 228
    invoke-direct {v4, v1}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 229
    .line 230
    .line 231
    new-instance v5, Ljava/util/ArrayList;

    .line 232
    .line 233
    iget-object v1, p0, Lgk2;->d:Ljava/util/ArrayList;

    .line 234
    .line 235
    invoke-direct {v5, v1}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 236
    .line 237
    .line 238
    new-instance v6, Ljava/util/ArrayList;

    .line 239
    .line 240
    iget-object v1, p0, Lgk2;->e:Ljava/util/ArrayList;

    .line 241
    .line 242
    invoke-direct {v6, v1}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 243
    .line 244
    .line 245
    invoke-virtual {v0}, Lhx;->g()Lix;

    .line 246
    .line 247
    .line 248
    move-result-object v7

    .line 249
    iget-object v9, p0, Lgk2;->g:Landroid/hardware/camera2/params/InputConfiguration;

    .line 250
    .line 251
    iget v10, p0, Lgk2;->h:I

    .line 252
    .line 253
    iget-object v11, p0, Lgk2;->i:Lnf;

    .line 254
    .line 255
    invoke-direct/range {v2 .. v11}, Llk2;-><init>(Ljava/util/ArrayList;Ljava/util/ArrayList;Ljava/util/ArrayList;Ljava/util/ArrayList;Lix;Ljk2;Landroid/hardware/camera2/params/InputConfiguration;ILnf;)V

    .line 256
    .line 257
    .line 258
    return-object v2

    .line 259
    :cond_8
    const-string p0, "Unsupported session configuration combination"

    .line 260
    .line 261
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 262
    .line 263
    .line 264
    return-object v1
.end method

.method public final c()Z
    .locals 1

    .line 1
    iget-boolean v0, p0, Lkk2;->m:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-boolean p0, p0, Lkk2;->k:Z

    .line 6
    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    const/4 p0, 0x1

    .line 10
    return p0

    .line 11
    :cond_0
    const/4 p0, 0x0

    .line 12
    return p0
.end method
