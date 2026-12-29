.class public final Lrx1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Z

.field public final b:Z

.field public final c:I

.field public final d:I

.field public final e:I

.field public final f:Z

.field public final g:I

.field public final h:Z

.field public final i:Z

.field public final j:Z

.field public final k:Z

.field public final l:Z

.field public final m:I


# direct methods
.method public constructor <init>(Lqx1;)V
    .locals 12

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iget-byte v0, p1, Lqx1;->a:B

    .line 5
    .line 6
    iget-object p1, p1, Lqx1;->b:Ljava/nio/ByteBuffer;

    .line 7
    .line 8
    const/4 v1, 0x0

    .line 9
    const/4 v2, 0x1

    .line 10
    if-ne v0, v2, :cond_0

    .line 11
    .line 12
    move v0, v2

    .line 13
    goto :goto_0

    .line 14
    :cond_0
    move v0, v1

    .line 15
    :goto_0
    invoke-static {v0}, Lpv3;->c(Z)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {p1}, Ljava/nio/Buffer;->remaining()I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    new-array v3, v0, [B

    .line 23
    .line 24
    invoke-virtual {p1}, Ljava/nio/ByteBuffer;->asReadOnlyBuffer()Ljava/nio/ByteBuffer;

    .line 25
    .line 26
    .line 27
    move-result-object p1

    .line 28
    invoke-virtual {p1, v3}, Ljava/nio/ByteBuffer;->get([B)Ljava/nio/ByteBuffer;

    .line 29
    .line 30
    .line 31
    new-instance p1, Lk12;

    .line 32
    .line 33
    invoke-direct {p1}, Lk12;-><init>()V

    .line 34
    .line 35
    .line 36
    iput-object v3, p1, Lk12;->b:Ljava/lang/Object;

    .line 37
    .line 38
    iput v0, p1, Lk12;->e:I

    .line 39
    .line 40
    const/4 v0, 0x3

    .line 41
    invoke-virtual {p1, v0}, Lk12;->f(I)I

    .line 42
    .line 43
    .line 44
    move-result v3

    .line 45
    iput v3, p0, Lrx1;->c:I

    .line 46
    .line 47
    invoke-virtual {p1}, Lk12;->D()V

    .line 48
    .line 49
    .line 50
    invoke-virtual {p1}, Lk12;->e()Z

    .line 51
    .line 52
    .line 53
    move-result v3

    .line 54
    iput-boolean v3, p0, Lrx1;->a:Z

    .line 55
    .line 56
    const/4 v4, 0x5

    .line 57
    const/4 v5, 0x4

    .line 58
    if-eqz v3, :cond_1

    .line 59
    .line 60
    invoke-virtual {p1, v4}, Lk12;->f(I)I

    .line 61
    .line 62
    .line 63
    move-result v3

    .line 64
    iput-boolean v1, p0, Lrx1;->b:Z

    .line 65
    .line 66
    iput-boolean v1, p0, Lrx1;->f:Z

    .line 67
    .line 68
    move v8, v1

    .line 69
    move v9, v8

    .line 70
    goto/16 :goto_7

    .line 71
    .line 72
    :cond_1
    invoke-virtual {p1}, Lk12;->e()Z

    .line 73
    .line 74
    .line 75
    move-result v3

    .line 76
    if-eqz v3, :cond_4

    .line 77
    .line 78
    const/16 v3, 0x40

    .line 79
    .line 80
    invoke-virtual {p1, v3}, Lk12;->E(I)V

    .line 81
    .line 82
    .line 83
    invoke-virtual {p1}, Lk12;->e()Z

    .line 84
    .line 85
    .line 86
    move-result v3

    .line 87
    if-eqz v3, :cond_3

    .line 88
    .line 89
    move v3, v1

    .line 90
    :goto_1
    invoke-virtual {p1}, Lk12;->e()Z

    .line 91
    .line 92
    .line 93
    move-result v6

    .line 94
    if-eqz v6, :cond_2

    .line 95
    .line 96
    const/16 v6, 0x20

    .line 97
    .line 98
    if-ge v3, v6, :cond_3

    .line 99
    .line 100
    invoke-virtual {p1, v3}, Lk12;->E(I)V

    .line 101
    .line 102
    .line 103
    goto :goto_2

    .line 104
    :cond_2
    add-int/lit8 v3, v3, 0x1

    .line 105
    .line 106
    goto :goto_1

    .line 107
    :cond_3
    :goto_2
    invoke-virtual {p1}, Lk12;->e()Z

    .line 108
    .line 109
    .line 110
    move-result v3

    .line 111
    iput-boolean v3, p0, Lrx1;->b:Z

    .line 112
    .line 113
    if-eqz v3, :cond_5

    .line 114
    .line 115
    const/16 v3, 0x2f

    .line 116
    .line 117
    invoke-virtual {p1, v3}, Lk12;->E(I)V

    .line 118
    .line 119
    .line 120
    goto :goto_3

    .line 121
    :cond_4
    iput-boolean v1, p0, Lrx1;->b:Z

    .line 122
    .line 123
    :cond_5
    :goto_3
    invoke-virtual {p1}, Lk12;->e()Z

    .line 124
    .line 125
    .line 126
    move-result v3

    .line 127
    iput-boolean v3, p0, Lrx1;->f:Z

    .line 128
    .line 129
    invoke-virtual {p1, v4}, Lk12;->f(I)I

    .line 130
    .line 131
    .line 132
    move-result v3

    .line 133
    move v6, v1

    .line 134
    move v7, v6

    .line 135
    move v8, v7

    .line 136
    move v9, v8

    .line 137
    :goto_4
    if-gt v7, v3, :cond_b

    .line 138
    .line 139
    const/16 v10, 0xc

    .line 140
    .line 141
    invoke-virtual {p1, v10}, Lk12;->E(I)V

    .line 142
    .line 143
    .line 144
    const/4 v10, 0x7

    .line 145
    if-nez v7, :cond_6

    .line 146
    .line 147
    invoke-virtual {p1, v4}, Lk12;->f(I)I

    .line 148
    .line 149
    .line 150
    move-result v6

    .line 151
    if-le v6, v10, :cond_7

    .line 152
    .line 153
    invoke-virtual {p1}, Lk12;->e()Z

    .line 154
    .line 155
    .line 156
    move-result v8

    .line 157
    goto :goto_5

    .line 158
    :cond_6
    invoke-virtual {p1, v4}, Lk12;->f(I)I

    .line 159
    .line 160
    .line 161
    move-result v11

    .line 162
    if-le v11, v10, :cond_7

    .line 163
    .line 164
    invoke-virtual {p1}, Lk12;->D()V

    .line 165
    .line 166
    .line 167
    :cond_7
    :goto_5
    iget-boolean v10, p0, Lrx1;->b:Z

    .line 168
    .line 169
    if-eqz v10, :cond_8

    .line 170
    .line 171
    invoke-virtual {p1}, Lk12;->D()V

    .line 172
    .line 173
    .line 174
    :cond_8
    iget-boolean v10, p0, Lrx1;->f:Z

    .line 175
    .line 176
    if-eqz v10, :cond_a

    .line 177
    .line 178
    invoke-virtual {p1}, Lk12;->e()Z

    .line 179
    .line 180
    .line 181
    move-result v10

    .line 182
    if-eqz v10, :cond_a

    .line 183
    .line 184
    if-nez v7, :cond_9

    .line 185
    .line 186
    invoke-virtual {p1, v5}, Lk12;->f(I)I

    .line 187
    .line 188
    .line 189
    move-result v9

    .line 190
    goto :goto_6

    .line 191
    :cond_9
    invoke-virtual {p1, v5}, Lk12;->E(I)V

    .line 192
    .line 193
    .line 194
    :cond_a
    :goto_6
    add-int/lit8 v7, v7, 0x1

    .line 195
    .line 196
    goto :goto_4

    .line 197
    :cond_b
    move v3, v6

    .line 198
    :goto_7
    invoke-virtual {p1, v5}, Lk12;->f(I)I

    .line 199
    .line 200
    .line 201
    move-result v4

    .line 202
    invoke-virtual {p1, v5}, Lk12;->f(I)I

    .line 203
    .line 204
    .line 205
    move-result v6

    .line 206
    add-int/2addr v4, v2

    .line 207
    invoke-virtual {p1, v4}, Lk12;->E(I)V

    .line 208
    .line 209
    .line 210
    add-int/2addr v6, v2

    .line 211
    invoke-virtual {p1, v6}, Lk12;->E(I)V

    .line 212
    .line 213
    .line 214
    iget-boolean v4, p0, Lrx1;->a:Z

    .line 215
    .line 216
    if-nez v4, :cond_c

    .line 217
    .line 218
    invoke-virtual {p1}, Lk12;->e()Z

    .line 219
    .line 220
    .line 221
    move-result v4

    .line 222
    goto :goto_8

    .line 223
    :cond_c
    move v4, v1

    .line 224
    :goto_8
    if-eqz v4, :cond_d

    .line 225
    .line 226
    invoke-virtual {p1, v5}, Lk12;->E(I)V

    .line 227
    .line 228
    .line 229
    invoke-virtual {p1, v0}, Lk12;->E(I)V

    .line 230
    .line 231
    .line 232
    :cond_d
    invoke-virtual {p1, v0}, Lk12;->E(I)V

    .line 233
    .line 234
    .line 235
    iget-boolean v4, p0, Lrx1;->a:Z

    .line 236
    .line 237
    const/4 v6, 0x2

    .line 238
    if-nez v4, :cond_11

    .line 239
    .line 240
    invoke-virtual {p1, v5}, Lk12;->E(I)V

    .line 241
    .line 242
    .line 243
    invoke-virtual {p1}, Lk12;->e()Z

    .line 244
    .line 245
    .line 246
    move-result v4

    .line 247
    if-eqz v4, :cond_e

    .line 248
    .line 249
    invoke-virtual {p1, v6}, Lk12;->E(I)V

    .line 250
    .line 251
    .line 252
    :cond_e
    invoke-virtual {p1}, Lk12;->e()Z

    .line 253
    .line 254
    .line 255
    move-result v5

    .line 256
    if-eqz v5, :cond_f

    .line 257
    .line 258
    move v5, v2

    .line 259
    goto :goto_9

    .line 260
    :cond_f
    invoke-virtual {p1}, Lk12;->e()Z

    .line 261
    .line 262
    .line 263
    move-result v5

    .line 264
    :goto_9
    if-eqz v5, :cond_10

    .line 265
    .line 266
    invoke-virtual {p1}, Lk12;->e()Z

    .line 267
    .line 268
    .line 269
    move-result v5

    .line 270
    if-nez v5, :cond_10

    .line 271
    .line 272
    invoke-virtual {p1}, Lk12;->e()Z

    .line 273
    .line 274
    .line 275
    :cond_10
    if-eqz v4, :cond_11

    .line 276
    .line 277
    invoke-virtual {p1, v0}, Lk12;->f(I)I

    .line 278
    .line 279
    .line 280
    :cond_11
    iput v3, p0, Lrx1;->d:I

    .line 281
    .line 282
    iput v8, p0, Lrx1;->e:I

    .line 283
    .line 284
    iput v9, p0, Lrx1;->g:I

    .line 285
    .line 286
    invoke-virtual {p1, v0}, Lk12;->E(I)V

    .line 287
    .line 288
    .line 289
    invoke-virtual {p1}, Lk12;->e()Z

    .line 290
    .line 291
    .line 292
    move-result v0

    .line 293
    iput-boolean v0, p0, Lrx1;->h:Z

    .line 294
    .line 295
    iget v3, p0, Lrx1;->c:I

    .line 296
    .line 297
    if-ne v3, v6, :cond_12

    .line 298
    .line 299
    if-eqz v0, :cond_12

    .line 300
    .line 301
    invoke-virtual {p1}, Lk12;->e()Z

    .line 302
    .line 303
    .line 304
    move-result v0

    .line 305
    iput-boolean v0, p0, Lrx1;->i:Z

    .line 306
    .line 307
    goto :goto_a

    .line 308
    :cond_12
    iput-boolean v1, p0, Lrx1;->i:Z

    .line 309
    .line 310
    move v0, v1

    .line 311
    :goto_a
    iget v3, p0, Lrx1;->c:I

    .line 312
    .line 313
    if-eq v3, v2, :cond_13

    .line 314
    .line 315
    invoke-virtual {p1}, Lk12;->e()Z

    .line 316
    .line 317
    .line 318
    move-result v3

    .line 319
    iput-boolean v3, p0, Lrx1;->j:Z

    .line 320
    .line 321
    goto :goto_b

    .line 322
    :cond_13
    iput-boolean v1, p0, Lrx1;->j:Z

    .line 323
    .line 324
    move v3, v1

    .line 325
    :goto_b
    invoke-virtual {p1}, Lk12;->e()Z

    .line 326
    .line 327
    .line 328
    move-result v4

    .line 329
    if-eqz v4, :cond_14

    .line 330
    .line 331
    const/16 v4, 0x8

    .line 332
    .line 333
    invoke-virtual {p1, v4}, Lk12;->f(I)I

    .line 334
    .line 335
    .line 336
    move-result v5

    .line 337
    int-to-byte v5, v5

    .line 338
    invoke-virtual {p1, v4}, Lk12;->f(I)I

    .line 339
    .line 340
    .line 341
    move-result v7

    .line 342
    int-to-byte v7, v7

    .line 343
    invoke-virtual {p1, v4}, Lk12;->f(I)I

    .line 344
    .line 345
    .line 346
    move-result v4

    .line 347
    int-to-byte v4, v4

    .line 348
    goto :goto_c

    .line 349
    :cond_14
    move v4, v1

    .line 350
    move v5, v4

    .line 351
    move v7, v5

    .line 352
    :goto_c
    if-eqz v3, :cond_15

    .line 353
    .line 354
    invoke-virtual {p1}, Lk12;->D()V

    .line 355
    .line 356
    .line 357
    iput-boolean v1, p0, Lrx1;->k:Z

    .line 358
    .line 359
    iput-boolean v1, p0, Lrx1;->l:Z

    .line 360
    .line 361
    iput v1, p0, Lrx1;->m:I

    .line 362
    .line 363
    goto :goto_f

    .line 364
    :cond_15
    if-ne v5, v2, :cond_16

    .line 365
    .line 366
    const/16 v3, 0xd

    .line 367
    .line 368
    if-ne v7, v3, :cond_16

    .line 369
    .line 370
    if-nez v4, :cond_16

    .line 371
    .line 372
    iput-boolean v1, p0, Lrx1;->k:Z

    .line 373
    .line 374
    iput-boolean v1, p0, Lrx1;->l:Z

    .line 375
    .line 376
    iput v1, p0, Lrx1;->m:I

    .line 377
    .line 378
    goto :goto_f

    .line 379
    :cond_16
    invoke-virtual {p1}, Lk12;->D()V

    .line 380
    .line 381
    .line 382
    iget v3, p0, Lrx1;->c:I

    .line 383
    .line 384
    if-nez v3, :cond_17

    .line 385
    .line 386
    iput-boolean v2, p0, Lrx1;->k:Z

    .line 387
    .line 388
    iput-boolean v2, p0, Lrx1;->l:Z

    .line 389
    .line 390
    move v0, v2

    .line 391
    goto :goto_e

    .line 392
    :cond_17
    if-ne v3, v2, :cond_18

    .line 393
    .line 394
    iput-boolean v1, p0, Lrx1;->k:Z

    .line 395
    .line 396
    iput-boolean v1, p0, Lrx1;->l:Z

    .line 397
    .line 398
    move v0, v1

    .line 399
    move v2, v0

    .line 400
    goto :goto_e

    .line 401
    :cond_18
    if-eqz v0, :cond_1a

    .line 402
    .line 403
    invoke-virtual {p1}, Lk12;->e()Z

    .line 404
    .line 405
    .line 406
    move-result v2

    .line 407
    iput-boolean v2, p0, Lrx1;->k:Z

    .line 408
    .line 409
    if-eqz v2, :cond_19

    .line 410
    .line 411
    invoke-virtual {p1}, Lk12;->e()Z

    .line 412
    .line 413
    .line 414
    move-result v0

    .line 415
    iput-boolean v0, p0, Lrx1;->l:Z

    .line 416
    .line 417
    goto :goto_e

    .line 418
    :cond_19
    iput-boolean v1, p0, Lrx1;->l:Z

    .line 419
    .line 420
    :goto_d
    move v0, v1

    .line 421
    goto :goto_e

    .line 422
    :cond_1a
    iput-boolean v2, p0, Lrx1;->k:Z

    .line 423
    .line 424
    iput-boolean v1, p0, Lrx1;->l:Z

    .line 425
    .line 426
    goto :goto_d

    .line 427
    :goto_e
    if-eqz v2, :cond_1b

    .line 428
    .line 429
    if-eqz v0, :cond_1b

    .line 430
    .line 431
    invoke-virtual {p1, v6}, Lk12;->f(I)I

    .line 432
    .line 433
    .line 434
    move-result v0

    .line 435
    iput v0, p0, Lrx1;->m:I

    .line 436
    .line 437
    goto :goto_f

    .line 438
    :cond_1b
    iput v1, p0, Lrx1;->m:I

    .line 439
    .line 440
    :goto_f
    invoke-virtual {p1}, Lk12;->D()V

    .line 441
    .line 442
    .line 443
    return-void
.end method
