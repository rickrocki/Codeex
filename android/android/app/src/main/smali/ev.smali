.class public final Lev;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Lav;

.field public final b:Ljava/lang/Object;

.field public final c:Lag3;

.field public final d:Lbu1;

.field public e:Lrs;

.field public f:Lrs;

.field public g:Lft;

.field public h:Lyd;

.field public i:Z

.field public final j:Ljava/util/LinkedHashMap;


# direct methods
.method public constructor <init>(Lav;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lev;->a:Lav;

    .line 8
    .line 9
    new-instance p1, Ljava/lang/Object;

    .line 10
    .line 11
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 12
    .line 13
    .line 14
    iput-object p1, p0, Lev;->b:Ljava/lang/Object;

    .line 15
    .line 16
    new-instance p1, Lag3;

    .line 17
    .line 18
    const/16 v0, 0x11

    .line 19
    .line 20
    invoke-direct {p1, v0}, Lag3;-><init>(B)V

    .line 21
    .line 22
    .line 23
    iput-object p1, p0, Lev;->c:Lag3;

    .line 24
    .line 25
    new-instance p1, Lbu1;

    .line 26
    .line 27
    invoke-direct {p1}, Landroidx/lifecycle/b;-><init>()V

    .line 28
    .line 29
    .line 30
    iput-object p1, p0, Lev;->d:Lbu1;

    .line 31
    .line 32
    sget-object p1, Lft;->Y:Lft;

    .line 33
    .line 34
    iput-object p1, p0, Lev;->g:Lft;

    .line 35
    .line 36
    new-instance v0, Ljava/util/LinkedHashMap;

    .line 37
    .line 38
    invoke-direct {v0}, Ljava/util/LinkedHashMap;-><init>()V

    .line 39
    .line 40
    .line 41
    iput-object v0, p0, Lev;->j:Ljava/util/LinkedHashMap;

    .line 42
    .line 43
    const/4 v0, 0x0

    .line 44
    invoke-virtual {p0, p1, v0}, Lev;->c(Lft;Lyd;)V

    .line 45
    .line 46
    .line 47
    return-void
.end method


# virtual methods
.method public final a(Lrs;Lo21;)V
    .locals 12

    .line 1
    sget-object v0, Lk21;->c:Lk21;

    .line 2
    .line 3
    sget-object v1, Lk21;->b:Lk21;

    .line 4
    .line 5
    iget-object v2, p0, Lev;->e:Lrs;

    .line 6
    .line 7
    const-string v3, "CXCP"

    .line 8
    .line 9
    if-eq p1, v2, :cond_0

    .line 10
    .line 11
    invoke-static {v3}, Lzi3;->f(Ljava/lang/String;)Z

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    if-eqz p0, :cond_14

    .line 16
    .line 17
    new-instance p0, Ljava/lang/StringBuilder;

    .line 18
    .line 19
    const-string v0, "Ignored stale transition "

    .line 20
    .line 21
    invoke-direct {p0, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    invoke-virtual {p0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    const-string p2, " for "

    .line 28
    .line 29
    invoke-virtual {p0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 30
    .line 31
    .line 32
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    invoke-static {v3, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 40
    .line 41
    .line 42
    return-void

    .line 43
    :cond_0
    if-eqz v2, :cond_1

    .line 44
    .line 45
    iget-object p1, p0, Lev;->f:Lrs;

    .line 46
    .line 47
    if-eq v2, p1, :cond_1

    .line 48
    .line 49
    const/4 p1, 0x1

    .line 50
    goto :goto_0

    .line 51
    :cond_1
    const/4 p1, 0x0

    .line 52
    :goto_0
    iget-object v2, p0, Lev;->g:Lft;

    .line 53
    .line 54
    iget-object v4, p0, Lev;->h:Lyd;

    .line 55
    .line 56
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 57
    .line 58
    .line 59
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 60
    .line 61
    .line 62
    sget-object v5, Lft;->Z:Lft;

    .line 63
    .line 64
    const/4 v6, 0x0

    .line 65
    sget-object v7, Lft;->c0:Lft;

    .line 66
    .line 67
    sget-object v8, Lft;->b0:Lft;

    .line 68
    .line 69
    if-nez p1, :cond_2

    .line 70
    .line 71
    instance-of v9, p2, Lj21;

    .line 72
    .line 73
    if-eqz v9, :cond_2

    .line 74
    .line 75
    move-object v9, p2

    .line 76
    check-cast v9, Lj21;

    .line 77
    .line 78
    iget v9, v9, Lj21;->b:I

    .line 79
    .line 80
    const/16 v10, 0xd

    .line 81
    .line 82
    if-ne v9, v10, :cond_2

    .line 83
    .line 84
    new-instance p1, Ldv;

    .line 85
    .line 86
    invoke-direct {p1, v2, v4}, Ldv;-><init>(Lft;Lyd;)V

    .line 87
    .line 88
    .line 89
    goto/16 :goto_1

    .line 90
    .line 91
    :cond_2
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 92
    .line 93
    .line 94
    move-result v2

    .line 95
    const/4 v9, 0x2

    .line 96
    if-eq v2, v9, :cond_11

    .line 97
    .line 98
    const/4 v9, 0x3

    .line 99
    sget-object v10, Lm21;->b:Lm21;

    .line 100
    .line 101
    sget-object v11, Ll21;->b:Ll21;

    .line 102
    .line 103
    if-eq v2, v9, :cond_c

    .line 104
    .line 105
    const/4 v9, 0x4

    .line 106
    if-eq v2, v9, :cond_8

    .line 107
    .line 108
    const/4 v0, 0x5

    .line 109
    if-eq v2, v0, :cond_4

    .line 110
    .line 111
    const/4 v0, 0x6

    .line 112
    if-ne v2, v0, :cond_13

    .line 113
    .line 114
    invoke-virtual {p2, v10}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 115
    .line 116
    .line 117
    move-result v0

    .line 118
    if-nez v0, :cond_3

    .line 119
    .line 120
    invoke-virtual {p2, v11}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 121
    .line 122
    .line 123
    move-result v0

    .line 124
    if-nez v0, :cond_3

    .line 125
    .line 126
    instance-of p1, p2, Lj21;

    .line 127
    .line 128
    if-eqz p1, :cond_13

    .line 129
    .line 130
    move-object p1, p2

    .line 131
    check-cast p1, Lj21;

    .line 132
    .line 133
    invoke-static {p1}, Lux3;->c(Lj21;)Ldv;

    .line 134
    .line 135
    .line 136
    move-result-object p1

    .line 137
    goto/16 :goto_1

    .line 138
    .line 139
    :cond_3
    invoke-static {p2, p1, v4}, Lux3;->b(Lo21;ZLyd;)Ldv;

    .line 140
    .line 141
    .line 142
    move-result-object p1

    .line 143
    goto/16 :goto_1

    .line 144
    .line 145
    :cond_4
    invoke-virtual {p2, v1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 146
    .line 147
    .line 148
    move-result v0

    .line 149
    if-eqz v0, :cond_5

    .line 150
    .line 151
    new-instance p1, Ldv;

    .line 152
    .line 153
    invoke-direct {p1, v7, v6}, Ldv;-><init>(Lft;Lyd;)V

    .line 154
    .line 155
    .line 156
    goto/16 :goto_1

    .line 157
    .line 158
    :cond_5
    instance-of v0, p2, Lj21;

    .line 159
    .line 160
    if-eqz v0, :cond_6

    .line 161
    .line 162
    move-object p1, p2

    .line 163
    check-cast p1, Lj21;

    .line 164
    .line 165
    invoke-static {p1}, Lux3;->c(Lj21;)Ldv;

    .line 166
    .line 167
    .line 168
    move-result-object p1

    .line 169
    goto/16 :goto_1

    .line 170
    .line 171
    :cond_6
    invoke-virtual {p2, v10}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 172
    .line 173
    .line 174
    move-result v0

    .line 175
    if-nez v0, :cond_7

    .line 176
    .line 177
    invoke-virtual {p2, v11}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 178
    .line 179
    .line 180
    move-result v0

    .line 181
    if-eqz v0, :cond_13

    .line 182
    .line 183
    :cond_7
    invoke-static {p2, p1, v4}, Lux3;->b(Lo21;ZLyd;)Ldv;

    .line 184
    .line 185
    .line 186
    move-result-object p1

    .line 187
    goto/16 :goto_1

    .line 188
    .line 189
    :cond_8
    invoke-virtual {p2, v11}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 190
    .line 191
    .line 192
    move-result v1

    .line 193
    if-eqz v1, :cond_9

    .line 194
    .line 195
    invoke-static {p2, p1, v4}, Lux3;->b(Lo21;ZLyd;)Ldv;

    .line 196
    .line 197
    .line 198
    move-result-object p1

    .line 199
    goto/16 :goto_1

    .line 200
    .line 201
    :cond_9
    invoke-virtual {p2, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 202
    .line 203
    .line 204
    move-result v0

    .line 205
    if-eqz v0, :cond_a

    .line 206
    .line 207
    new-instance p1, Ldv;

    .line 208
    .line 209
    invoke-direct {p1, v8, v6}, Ldv;-><init>(Lft;Lyd;)V

    .line 210
    .line 211
    .line 212
    goto/16 :goto_1

    .line 213
    .line 214
    :cond_a
    instance-of v0, p2, Lj21;

    .line 215
    .line 216
    if-eqz v0, :cond_13

    .line 217
    .line 218
    if-eqz p1, :cond_b

    .line 219
    .line 220
    move-object p1, p2

    .line 221
    check-cast p1, Lj21;

    .line 222
    .line 223
    iget-boolean v0, p1, Lj21;->c:Z

    .line 224
    .line 225
    if-eqz v0, :cond_b

    .line 226
    .line 227
    invoke-static {p1}, Lux3;->c(Lj21;)Ldv;

    .line 228
    .line 229
    .line 230
    move-result-object p1

    .line 231
    goto/16 :goto_1

    .line 232
    .line 233
    :cond_b
    new-instance p1, Ldv;

    .line 234
    .line 235
    move-object v0, p2

    .line 236
    check-cast v0, Lj21;

    .line 237
    .line 238
    iget v0, v0, Lj21;->b:I

    .line 239
    .line 240
    invoke-static {v0}, Lux3;->d(I)Lyd;

    .line 241
    .line 242
    .line 243
    move-result-object v0

    .line 244
    sget-object v1, Lft;->a0:Lft;

    .line 245
    .line 246
    invoke-direct {p1, v1, v0}, Ldv;-><init>(Lft;Lyd;)V

    .line 247
    .line 248
    .line 249
    goto :goto_1

    .line 250
    :cond_c
    invoke-virtual {p2, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 251
    .line 252
    .line 253
    move-result v0

    .line 254
    if-eqz v0, :cond_d

    .line 255
    .line 256
    new-instance p1, Ldv;

    .line 257
    .line 258
    invoke-direct {p1, v8, v6}, Ldv;-><init>(Lft;Lyd;)V

    .line 259
    .line 260
    .line 261
    goto :goto_1

    .line 262
    :cond_d
    invoke-virtual {p2, v1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 263
    .line 264
    .line 265
    move-result v0

    .line 266
    if-eqz v0, :cond_e

    .line 267
    .line 268
    new-instance p1, Ldv;

    .line 269
    .line 270
    invoke-direct {p1, v7, v6}, Ldv;-><init>(Lft;Lyd;)V

    .line 271
    .line 272
    .line 273
    goto :goto_1

    .line 274
    :cond_e
    instance-of v0, p2, Lj21;

    .line 275
    .line 276
    if-eqz v0, :cond_f

    .line 277
    .line 278
    move-object p1, p2

    .line 279
    check-cast p1, Lj21;

    .line 280
    .line 281
    invoke-static {p1}, Lux3;->c(Lj21;)Ldv;

    .line 282
    .line 283
    .line 284
    move-result-object p1

    .line 285
    iget-object p1, p1, Ldv;->b:Lyd;

    .line 286
    .line 287
    new-instance v0, Ldv;

    .line 288
    .line 289
    invoke-direct {v0, v5, p1}, Ldv;-><init>(Lft;Lyd;)V

    .line 290
    .line 291
    .line 292
    move-object p1, v0

    .line 293
    goto :goto_1

    .line 294
    :cond_f
    invoke-virtual {p2, v10}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 295
    .line 296
    .line 297
    move-result v0

    .line 298
    if-nez v0, :cond_10

    .line 299
    .line 300
    invoke-virtual {p2, v11}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 301
    .line 302
    .line 303
    move-result v0

    .line 304
    if-eqz v0, :cond_13

    .line 305
    .line 306
    :cond_10
    invoke-static {p2, p1, v4}, Lux3;->b(Lo21;ZLyd;)Ldv;

    .line 307
    .line 308
    .line 309
    move-result-object p1

    .line 310
    goto :goto_1

    .line 311
    :cond_11
    invoke-virtual {p2, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 312
    .line 313
    .line 314
    move-result p1

    .line 315
    if-eqz p1, :cond_12

    .line 316
    .line 317
    new-instance p1, Ldv;

    .line 318
    .line 319
    invoke-direct {p1, v8, v6}, Ldv;-><init>(Lft;Lyd;)V

    .line 320
    .line 321
    .line 322
    goto :goto_1

    .line 323
    :cond_12
    invoke-virtual {p2, v1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 324
    .line 325
    .line 326
    move-result p1

    .line 327
    if-eqz p1, :cond_13

    .line 328
    .line 329
    new-instance p1, Ldv;

    .line 330
    .line 331
    invoke-direct {p1, v7, v6}, Ldv;-><init>(Lft;Lyd;)V

    .line 332
    .line 333
    .line 334
    goto :goto_1

    .line 335
    :cond_13
    move-object p1, v6

    .line 336
    :goto_1
    if-nez p1, :cond_15

    .line 337
    .line 338
    invoke-static {}, Lzi3;->j()Z

    .line 339
    .line 340
    .line 341
    move-result p1

    .line 342
    if-eqz p1, :cond_14

    .line 343
    .line 344
    iget-object p0, p0, Lev;->g:Lft;

    .line 345
    .line 346
    new-instance p1, Ljava/lang/StringBuilder;

    .line 347
    .line 348
    const-string v0, "Impermissible state transition: current camera internal state: "

    .line 349
    .line 350
    invoke-direct {p1, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 351
    .line 352
    .line 353
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 354
    .line 355
    .line 356
    const-string p0, ", received graph state: "

    .line 357
    .line 358
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 359
    .line 360
    .line 361
    invoke-virtual {p1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 362
    .line 363
    .line 364
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 365
    .line 366
    .line 367
    move-result-object p0

    .line 368
    invoke-static {v3, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 369
    .line 370
    .line 371
    :cond_14
    return-void

    .line 372
    :cond_15
    iget-object p2, p1, Ldv;->a:Lft;

    .line 373
    .line 374
    if-ne p2, v7, :cond_17

    .line 375
    .line 376
    iget-object v0, p0, Lev;->g:Lft;

    .line 377
    .line 378
    sget-object v1, Lft;->Y:Lft;

    .line 379
    .line 380
    if-eq v0, v1, :cond_16

    .line 381
    .line 382
    if-ne v0, v5, :cond_17

    .line 383
    .line 384
    :cond_16
    invoke-virtual {p0, v8, v6}, Lev;->c(Lft;Lyd;)V

    .line 385
    .line 386
    .line 387
    :cond_17
    iput-object p2, p0, Lev;->g:Lft;

    .line 388
    .line 389
    iget-object p2, p1, Ldv;->b:Lyd;

    .line 390
    .line 391
    iput-object p2, p0, Lev;->h:Lyd;

    .line 392
    .line 393
    invoke-static {v3}, Lzi3;->f(Ljava/lang/String;)Z

    .line 394
    .line 395
    .line 396
    move-result p2

    .line 397
    if-eqz p2, :cond_18

    .line 398
    .line 399
    iget-object p2, p0, Lev;->g:Lft;

    .line 400
    .line 401
    new-instance v0, Ljava/lang/StringBuilder;

    .line 402
    .line 403
    const-string v1, "Updated current camera internal state: "

    .line 404
    .line 405
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 406
    .line 407
    .line 408
    invoke-virtual {v0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 409
    .line 410
    .line 411
    const-string p2, " to "

    .line 412
    .line 413
    invoke-virtual {v0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 414
    .line 415
    .line 416
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 417
    .line 418
    .line 419
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 420
    .line 421
    .line 422
    move-result-object p1

    .line 423
    invoke-static {v3, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 424
    .line 425
    .line 426
    :cond_18
    iget-object p1, p0, Lev;->g:Lft;

    .line 427
    .line 428
    iget-object p2, p0, Lev;->h:Lyd;

    .line 429
    .line 430
    invoke-virtual {p0, p1, p2}, Lev;->c(Lft;Lyd;)V

    .line 431
    .line 432
    .line 433
    return-void
.end method

.method public final b(Lrs;Lo21;)V
    .locals 5

    .line 1
    const-string v0, "Graph "

    .line 2
    .line 3
    const-string v1, "Ignoring graph state update "

    .line 4
    .line 5
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    iget-object v2, p0, Lev;->b:Ljava/lang/Object;

    .line 9
    .line 10
    monitor-enter v2

    .line 11
    :try_start_0
    iget-boolean v3, p0, Lev;->i:Z

    .line 12
    .line 13
    if-eqz v3, :cond_0

    .line 14
    .line 15
    invoke-static {}, Lzi3;->j()Z

    .line 16
    .line 17
    .line 18
    move-result p0

    .line 19
    if-eqz p0, :cond_5

    .line 20
    .line 21
    const-string p0, "CXCP"

    .line 22
    .line 23
    new-instance p1, Ljava/lang/StringBuilder;

    .line 24
    .line 25
    invoke-direct {p1, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    invoke-virtual {p1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 29
    .line 30
    .line 31
    const-string p2, " on removed camera."

    .line 32
    .line 33
    invoke-virtual {p1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 34
    .line 35
    .line 36
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 37
    .line 38
    .line 39
    move-result-object p1

    .line 40
    invoke-static {p0, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 41
    .line 42
    .line 43
    goto :goto_0

    .line 44
    :cond_0
    const-string v1, "CXCP"

    .line 45
    .line 46
    invoke-static {v1}, Lzi3;->f(Ljava/lang/String;)Z

    .line 47
    .line 48
    .line 49
    move-result v1

    .line 50
    if-eqz v1, :cond_1

    .line 51
    .line 52
    const-string v1, "CXCP"

    .line 53
    .line 54
    new-instance v3, Ljava/lang/StringBuilder;

    .line 55
    .line 56
    invoke-direct {v3}, Ljava/lang/StringBuilder;-><init>()V

    .line 57
    .line 58
    .line 59
    invoke-virtual {v3, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 60
    .line 61
    .line 62
    const-string v4, " state updated to "

    .line 63
    .line 64
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 65
    .line 66
    .line 67
    invoke-virtual {v3, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 68
    .line 69
    .line 70
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 71
    .line 72
    .line 73
    move-result-object v3

    .line 74
    invoke-static {v1, v3}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 75
    .line 76
    .line 77
    :cond_1
    invoke-virtual {p0, p1, p2}, Lev;->a(Lrs;Lo21;)V

    .line 78
    .line 79
    .line 80
    iget-object v1, p0, Lev;->e:Lrs;

    .line 81
    .line 82
    invoke-virtual {p1, v1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 83
    .line 84
    .line 85
    move-result v1

    .line 86
    if-eqz v1, :cond_2

    .line 87
    .line 88
    iget-object v1, p0, Lev;->a:Lav;

    .line 89
    .line 90
    invoke-virtual {v1, p2}, Lav;->a(Lo21;)V

    .line 91
    .line 92
    .line 93
    :cond_2
    sget-object v1, Ll21;->b:Ll21;

    .line 94
    .line 95
    invoke-virtual {p2, v1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 96
    .line 97
    .line 98
    move-result p2

    .line 99
    if-eqz p2, :cond_5

    .line 100
    .line 101
    iget-object p2, p0, Lev;->f:Lrs;

    .line 102
    .line 103
    invoke-virtual {p1, p2}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 104
    .line 105
    .line 106
    move-result p2

    .line 107
    if-eqz p2, :cond_5

    .line 108
    .line 109
    const-string p2, "CXCP"

    .line 110
    .line 111
    invoke-static {p2}, Lzi3;->f(Ljava/lang/String;)Z

    .line 112
    .line 113
    .line 114
    move-result p2

    .line 115
    if-eqz p2, :cond_3

    .line 116
    .line 117
    const-string p2, "CXCP"

    .line 118
    .line 119
    new-instance v1, Ljava/lang/StringBuilder;

    .line 120
    .line 121
    invoke-direct {v1, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 122
    .line 123
    .line 124
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 125
    .line 126
    .line 127
    const-string v0, " is stopped and closed, clearing references."

    .line 128
    .line 129
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 130
    .line 131
    .line 132
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 133
    .line 134
    .line 135
    move-result-object v0

    .line 136
    invoke-static {p2, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 137
    .line 138
    .line 139
    :cond_3
    iget-object p2, p0, Lev;->e:Lrs;

    .line 140
    .line 141
    invoke-static {p2, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 142
    .line 143
    .line 144
    move-result p1

    .line 145
    const/4 p2, 0x0

    .line 146
    if-eqz p1, :cond_4

    .line 147
    .line 148
    iput-object p2, p0, Lev;->e:Lrs;

    .line 149
    .line 150
    :cond_4
    iput-object p2, p0, Lev;->f:Lrs;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 151
    .line 152
    :cond_5
    :goto_0
    monitor-exit v2

    .line 153
    return-void

    .line 154
    :catchall_0
    move-exception p0

    .line 155
    monitor-exit v2

    .line 156
    throw p0
.end method

.method public final c(Lft;Lyd;)V
    .locals 5

    .line 1
    iget-object v0, p0, Lev;->c:Lag3;

    .line 2
    .line 3
    iget-object v0, v0, Lag3;->X:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast v0, Lbu1;

    .line 6
    .line 7
    new-instance v1, Lum1;

    .line 8
    .line 9
    invoke-direct {v1, p1}, Lum1;-><init>(Lft;)V

    .line 10
    .line 11
    .line 12
    invoke-virtual {v0, v1}, Lbu1;->k(Ljava/lang/Object;)V

    .line 13
    .line 14
    .line 15
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    const/4 v1, 0x5

    .line 23
    const/4 v2, 0x2

    .line 24
    if-eq v0, v2, :cond_4

    .line 25
    .line 26
    const/4 v3, 0x3

    .line 27
    if-eq v0, v3, :cond_3

    .line 28
    .line 29
    const/4 v4, 0x4

    .line 30
    if-eq v0, v4, :cond_2

    .line 31
    .line 32
    if-eq v0, v1, :cond_1

    .line 33
    .line 34
    const/4 v1, 0x6

    .line 35
    if-ne v0, v1, :cond_0

    .line 36
    .line 37
    move v1, v3

    .line 38
    goto :goto_0

    .line 39
    :cond_0
    const-string p0, "Unexpected CameraInternal state: "

    .line 40
    .line 41
    invoke-static {p1, p0}, Lp42;->k(Ljava/lang/Object;Ljava/lang/String;)V

    .line 42
    .line 43
    .line 44
    return-void

    .line 45
    :cond_1
    move v1, v2

    .line 46
    goto :goto_0

    .line 47
    :cond_2
    move v1, v4

    .line 48
    goto :goto_0

    .line 49
    :cond_3
    const/4 v1, 0x1

    .line 50
    :cond_4
    :goto_0
    new-instance p1, Lxd;

    .line 51
    .line 52
    invoke-direct {p1, v1, p2}, Lxd;-><init>(ILyd;)V

    .line 53
    .line 54
    .line 55
    iget-object p2, p0, Lev;->d:Lbu1;

    .line 56
    .line 57
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 58
    .line 59
    .line 60
    invoke-static {}, Landroid/os/Looper;->myLooper()Landroid/os/Looper;

    .line 61
    .line 62
    .line 63
    move-result-object v0

    .line 64
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 65
    .line 66
    .line 67
    move-result-object v1

    .line 68
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 69
    .line 70
    .line 71
    move-result v0

    .line 72
    if-eqz v0, :cond_5

    .line 73
    .line 74
    invoke-virtual {p2, p1}, Landroidx/lifecycle/b;->j(Ljava/lang/Object;)V

    .line 75
    .line 76
    .line 77
    goto :goto_1

    .line 78
    :cond_5
    invoke-virtual {p2, p1}, Lbu1;->k(Ljava/lang/Object;)V

    .line 79
    .line 80
    .line 81
    :goto_1
    iget-object p2, p0, Lev;->b:Ljava/lang/Object;

    .line 82
    .line 83
    monitor-enter p2

    .line 84
    :try_start_0
    iget-object p0, p0, Lev;->j:Ljava/util/LinkedHashMap;

    .line 85
    .line 86
    invoke-virtual {p0}, Ljava/util/LinkedHashMap;->entrySet()Ljava/util/Set;

    .line 87
    .line 88
    .line 89
    move-result-object p0

    .line 90
    invoke-static {p0}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 91
    .line 92
    .line 93
    move-result-object p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 94
    monitor-exit p2

    .line 95
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 96
    .line 97
    .line 98
    move-result-object p0

    .line 99
    :goto_2
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 100
    .line 101
    .line 102
    move-result p2

    .line 103
    if-eqz p2, :cond_6

    .line 104
    .line 105
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 106
    .line 107
    .line 108
    move-result-object p2

    .line 109
    check-cast p2, Ljava/util/Map$Entry;

    .line 110
    .line 111
    invoke-interface {p2}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 112
    .line 113
    .line 114
    move-result-object v0

    .line 115
    check-cast v0, Lz50;

    .line 116
    .line 117
    invoke-interface {p2}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 118
    .line 119
    .line 120
    move-result-object p2

    .line 121
    check-cast p2, Ljava/util/concurrent/Executor;

    .line 122
    .line 123
    new-instance v1, Lv5;

    .line 124
    .line 125
    const/16 v2, 0x9

    .line 126
    .line 127
    invoke-direct {v1, v0, p1, v2}, Lv5;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 128
    .line 129
    .line 130
    invoke-interface {p2, v1}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 131
    .line 132
    .line 133
    goto :goto_2

    .line 134
    :cond_6
    return-void

    .line 135
    :catchall_0
    move-exception p0

    .line 136
    monitor-exit p2

    .line 137
    throw p0
.end method
