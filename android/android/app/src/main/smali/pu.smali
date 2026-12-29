.class public final Lpu;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lhx1;


# instance fields
.field public final synthetic a:B

.field public final b:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lpu;->a:B

    .line 2
    .line 3
    iput-object p1, p0, Lpu;->b:Ljava/lang/Object;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final a(Ljava/lang/Object;)V
    .locals 10

    .line 1
    iget-byte v0, p0, Lpu;->a:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    check-cast p1, Lpf;

    .line 7
    .line 8
    iget-object p0, p0, Lpu;->b:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast p0, Lj53;

    .line 11
    .line 12
    if-eqz p1, :cond_6

    .line 13
    .line 14
    iget v0, p1, Lpf;->a:I

    .line 15
    .line 16
    iget-boolean v1, p0, Lk23;->a:Z

    .line 17
    .line 18
    if-eqz v1, :cond_7

    .line 19
    .line 20
    const-string v1, "VideoCapture"

    .line 21
    .line 22
    new-instance v2, Ljava/lang/StringBuilder;

    .line 23
    .line 24
    const-string v3, "Stream info update: old: "

    .line 25
    .line 26
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 27
    .line 28
    .line 29
    iget-object v3, p0, Lj53;->x:Lpf;

    .line 30
    .line 31
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    const-string v3, " new: "

    .line 35
    .line 36
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object v2

    .line 46
    invoke-static {v1, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 47
    .line 48
    .line 49
    iget-object v1, p0, Lj53;->x:Lpf;

    .line 50
    .line 51
    iput-object p1, p0, Lj53;->x:Lpf;

    .line 52
    .line 53
    iget-object v2, p0, Lk23;->j:Lqf;

    .line 54
    .line 55
    invoke-static {v2}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 56
    .line 57
    .line 58
    iget v3, v1, Lpf;->a:I

    .line 59
    .line 60
    sget-object v4, Lpf;->e:Ljava/util/Set;

    .line 61
    .line 62
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 63
    .line 64
    .line 65
    move-result-object v5

    .line 66
    invoke-interface {v4, v5}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 67
    .line 68
    .line 69
    move-result v5

    .line 70
    if-nez v5, :cond_0

    .line 71
    .line 72
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 73
    .line 74
    .line 75
    move-result-object v5

    .line 76
    invoke-interface {v4, v5}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 77
    .line 78
    .line 79
    move-result v4

    .line 80
    if-nez v4, :cond_0

    .line 81
    .line 82
    if-ne v3, v0, :cond_1

    .line 83
    .line 84
    :cond_0
    iget-boolean v3, p0, Lj53;->F:Z

    .line 85
    .line 86
    if-eqz v3, :cond_2

    .line 87
    .line 88
    iget-object v3, v1, Lpf;->c:Lvf;

    .line 89
    .line 90
    if-eqz v3, :cond_2

    .line 91
    .line 92
    iget-object v3, p1, Lpf;->c:Lvf;

    .line 93
    .line 94
    if-nez v3, :cond_2

    .line 95
    .line 96
    :cond_1
    invoke-virtual {p0, v2}, Lj53;->U(Lqf;)V

    .line 97
    .line 98
    .line 99
    invoke-virtual {p0}, Lk23;->s()V

    .line 100
    .line 101
    .line 102
    goto :goto_2

    .line 103
    :cond_2
    iget v3, v1, Lpf;->a:I

    .line 104
    .line 105
    const/4 v4, -0x1

    .line 106
    if-eq v3, v4, :cond_3

    .line 107
    .line 108
    if-eq v0, v4, :cond_4

    .line 109
    .line 110
    goto :goto_0

    .line 111
    :cond_3
    if-eq v0, v4, :cond_5

    .line 112
    .line 113
    :cond_4
    invoke-virtual {p0, v2}, Lj53;->L(Lqf;)V

    .line 114
    .line 115
    .line 116
    invoke-virtual {p0}, Lk23;->s()V

    .line 117
    .line 118
    .line 119
    goto :goto_2

    .line 120
    :cond_5
    :goto_0
    iget v0, v1, Lpf;->b:I

    .line 121
    .line 122
    iget p1, p1, Lpf;->b:I

    .line 123
    .line 124
    if-eq v0, p1, :cond_7

    .line 125
    .line 126
    invoke-virtual {p0, v2}, Lj53;->L(Lqf;)V

    .line 127
    .line 128
    .line 129
    iget-object p1, p0, Lk23;->b:Ljava/util/HashSet;

    .line 130
    .line 131
    invoke-virtual {p1}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 132
    .line 133
    .line 134
    move-result-object p1

    .line 135
    :goto_1
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 136
    .line 137
    .line 138
    move-result v0

    .line 139
    if-eqz v0, :cond_7

    .line 140
    .line 141
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 142
    .line 143
    .line 144
    move-result-object v0

    .line 145
    check-cast v0, Lj23;

    .line 146
    .line 147
    invoke-interface {v0, p0}, Lj23;->k(Lk23;)V

    .line 148
    .line 149
    .line 150
    goto :goto_1

    .line 151
    :cond_6
    const-string p0, "StreamInfo can\'t be null"

    .line 152
    .line 153
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 154
    .line 155
    .line 156
    :cond_7
    :goto_2
    return-void

    .line 157
    :pswitch_0
    check-cast p1, Ljava/lang/Boolean;

    .line 158
    .line 159
    iget-object p0, p0, Lpu;->b:Ljava/lang/Object;

    .line 160
    .line 161
    check-cast p0, Ldc2;

    .line 162
    .line 163
    iget-object p0, p0, Ldc2;->b:Lfu1;

    .line 164
    .line 165
    invoke-virtual {p0, p1}, Lfu1;->b(Ljava/lang/Object;)V

    .line 166
    .line 167
    .line 168
    return-void

    .line 169
    :pswitch_1
    iget-object p0, p0, Lpu;->b:Ljava/lang/Object;

    .line 170
    .line 171
    check-cast p0, Lz50;

    .line 172
    .line 173
    invoke-interface {p0, p1}, Lz50;->accept(Ljava/lang/Object;)V

    .line 174
    .line 175
    .line 176
    return-void

    .line 177
    :pswitch_2
    check-cast p1, Ljava/util/List;

    .line 178
    .line 179
    iget-object v0, p0, Lpu;->b:Ljava/lang/Object;

    .line 180
    .line 181
    check-cast v0, Lqu;

    .line 182
    .line 183
    iget-object v0, v0, Lqu;->l:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 184
    .line 185
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 186
    .line 187
    .line 188
    move-result v0

    .line 189
    if-eqz v0, :cond_17

    .line 190
    .line 191
    iget-object v0, p0, Lpu;->b:Ljava/lang/Object;

    .line 192
    .line 193
    check-cast v0, Lqu;

    .line 194
    .line 195
    iget-object v1, v0, Lqu;->f:Lag;

    .line 196
    .line 197
    if-eqz v1, :cond_17

    .line 198
    .line 199
    iget-object v2, v0, Lqu;->g:Lwu;

    .line 200
    .line 201
    if-eqz v2, :cond_17

    .line 202
    .line 203
    iget-object v0, v0, Lqu;->i:Lpw;

    .line 204
    .line 205
    if-eqz v0, :cond_17

    .line 206
    .line 207
    const/16 v3, 0xa

    .line 208
    .line 209
    if-eqz p1, :cond_8

    .line 210
    .line 211
    new-instance v4, Ljava/util/ArrayList;

    .line 212
    .line 213
    invoke-static {p1, v3}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 214
    .line 215
    .line 216
    move-result v5

    .line 217
    invoke-direct {v4, v5}, Ljava/util/ArrayList;-><init>(I)V

    .line 218
    .line 219
    .line 220
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 221
    .line 222
    .line 223
    move-result-object p1

    .line 224
    :goto_3
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 225
    .line 226
    .line 227
    move-result v5

    .line 228
    if-eqz v5, :cond_9

    .line 229
    .line 230
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 231
    .line 232
    .line 233
    move-result-object v5

    .line 234
    check-cast v5, Lys;

    .line 235
    .line 236
    invoke-virtual {v5}, Lys;->a()Ljava/lang/String;

    .line 237
    .line 238
    .line 239
    move-result-object v5

    .line 240
    invoke-virtual {v4, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 241
    .line 242
    .line 243
    goto :goto_3

    .line 244
    :cond_8
    sget-object v4, Lvk0;->W:Lvk0;

    .line 245
    .line 246
    :cond_9
    :try_start_0
    iget-object p1, p0, Lpu;->b:Ljava/lang/Object;

    .line 247
    .line 248
    check-cast p1, Lqu;

    .line 249
    .line 250
    iget-object p1, p1, Lqu;->k:Ljava/util/List;

    .line 251
    .line 252
    iget-object v5, v1, Lag;->j:Ljava/lang/Object;

    .line 253
    .line 254
    check-cast v5, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 255
    .line 256
    invoke-virtual {v5}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 257
    .line 258
    .line 259
    move-result v5

    .line 260
    if-eqz v5, :cond_a

    .line 261
    .line 262
    sget-object v5, Lvk0;->W:Lvk0;

    .line 263
    .line 264
    goto :goto_4

    .line 265
    :cond_a
    invoke-virtual {v1, v4}, Lag;->b(Ljava/util/List;)Ljava/util/LinkedHashSet;

    .line 266
    .line 267
    .line 268
    move-result-object v5

    .line 269
    invoke-static {v5}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 270
    .line 271
    .line 272
    move-result-object v5

    .line 273
    :goto_4
    new-instance v6, Ljava/util/ArrayList;

    .line 274
    .line 275
    invoke-static {v5, v3}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 276
    .line 277
    .line 278
    move-result v7

    .line 279
    invoke-direct {v6, v7}, Ljava/util/ArrayList;-><init>(I)V

    .line 280
    .line 281
    .line 282
    invoke-interface {v5}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 283
    .line 284
    .line 285
    move-result-object v5

    .line 286
    :goto_5
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 287
    .line 288
    .line 289
    move-result v7

    .line 290
    if-eqz v7, :cond_b

    .line 291
    .line 292
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 293
    .line 294
    .line 295
    move-result-object v7

    .line 296
    check-cast v7, Ljava/lang/String;

    .line 297
    .line 298
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 299
    .line 300
    .line 301
    invoke-static {v7}, Ljx3;->a(Ljava/lang/String;)Lys;

    .line 302
    .line 303
    .line 304
    move-result-object v7

    .line 305
    invoke-virtual {v6, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 306
    .line 307
    .line 308
    goto :goto_5

    .line 309
    :cond_b
    invoke-static {p1}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 310
    .line 311
    .line 312
    move-result-object p1

    .line 313
    invoke-static {v6}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 314
    .line 315
    .line 316
    move-result-object v5

    .line 317
    invoke-static {p1, v5}, Lwk2;->h(Ljava/util/Set;Ljava/lang/Iterable;)Ljava/util/Set;

    .line 318
    .line 319
    .line 320
    move-result-object p1

    .line 321
    invoke-interface {p1}, Ljava/util/Collection;->isEmpty()Z

    .line 322
    .line 323
    .line 324
    move-result v5

    .line 325
    if-nez v5, :cond_c

    .line 326
    .line 327
    invoke-virtual {v2}, Lwu;->c()Ljava/util/LinkedHashSet;

    .line 328
    .line 329
    .line 330
    move-result-object v2

    .line 331
    invoke-virtual {v0, v2, p1}, Lpw;->c(Ljava/util/LinkedHashSet;Ljava/util/Set;)Z

    .line 332
    .line 333
    .line 334
    move-result p1

    .line 335
    if-eqz p1, :cond_c

    .line 336
    .line 337
    const-string p1, "CameraPresencePrvdr"

    .line 338
    .line 339
    const-string v0, "Camera removal update invalid. Aborting."

    .line 340
    .line 341
    invoke-static {p1, v0}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 342
    .line 343
    .line 344
    goto/16 :goto_f

    .line 345
    .line 346
    :catch_0
    move-exception p1

    .line 347
    const-string v0, "CameraPresencePrvdr"

    .line 348
    .line 349
    const-string v2, "Failed to interrogate camera factory. Falling back to full update."

    .line 350
    .line 351
    invoke-static {v0, v2, p1}, Lzi3;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 352
    .line 353
    .line 354
    :cond_c
    :try_start_1
    invoke-virtual {v1, v4}, Lag;->e(Ljava/util/List;)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_3

    .line 355
    .line 356
    .line 357
    invoke-virtual {v1}, Lag;->c()Ljava/util/Set;

    .line 358
    .line 359
    .line 360
    move-result-object p1

    .line 361
    new-instance v0, Ljava/util/ArrayList;

    .line 362
    .line 363
    invoke-static {p1, v3}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 364
    .line 365
    .line 366
    move-result v1

    .line 367
    invoke-direct {v0, v1}, Ljava/util/ArrayList;-><init>(I)V

    .line 368
    .line 369
    .line 370
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 371
    .line 372
    .line 373
    move-result-object p1

    .line 374
    :goto_6
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 375
    .line 376
    .line 377
    move-result v1

    .line 378
    if-eqz v1, :cond_d

    .line 379
    .line 380
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 381
    .line 382
    .line 383
    move-result-object v1

    .line 384
    check-cast v1, Ljava/lang/String;

    .line 385
    .line 386
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 387
    .line 388
    .line 389
    invoke-static {v1}, Ljx3;->a(Ljava/lang/String;)Lys;

    .line 390
    .line 391
    .line 392
    move-result-object v1

    .line 393
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 394
    .line 395
    .line 396
    goto :goto_6

    .line 397
    :cond_d
    iget-object p1, p0, Lpu;->b:Ljava/lang/Object;

    .line 398
    .line 399
    check-cast p1, Lqu;

    .line 400
    .line 401
    iget-object p1, p1, Lqu;->k:Ljava/util/List;

    .line 402
    .line 403
    invoke-virtual {v0, p1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 404
    .line 405
    .line 406
    move-result p1

    .line 407
    if-nez p1, :cond_17

    .line 408
    .line 409
    iget-object p0, p0, Lpu;->b:Ljava/lang/Object;

    .line 410
    .line 411
    check-cast p0, Lqu;

    .line 412
    .line 413
    iget-object p1, p0, Lqu;->k:Ljava/util/List;

    .line 414
    .line 415
    invoke-static {p1}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 416
    .line 417
    .line 418
    move-result-object p1

    .line 419
    invoke-virtual {v0, p1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 420
    .line 421
    .line 422
    move-result v1

    .line 423
    if-nez v1, :cond_17

    .line 424
    .line 425
    iget-object v1, p0, Lqu;->d:Ljava/lang/Object;

    .line 426
    .line 427
    monitor-enter v1

    .line 428
    :try_start_2
    iget-object v2, p0, Lqu;->e:Ljava/util/concurrent/ScheduledFuture;

    .line 429
    .line 430
    const/4 v4, 0x0

    .line 431
    if-eqz v2, :cond_e

    .line 432
    .line 433
    const-string v2, "CameraPresencePrvdr"

    .line 434
    .line 435
    const-string v5, "Camera list updated. Cancelling any pending retries."

    .line 436
    .line 437
    invoke-static {v2, v5}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 438
    .line 439
    .line 440
    iget-object v2, p0, Lqu;->e:Ljava/util/concurrent/ScheduledFuture;

    .line 441
    .line 442
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 443
    .line 444
    .line 445
    invoke-interface {v2, v4}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 446
    .line 447
    .line 448
    const/4 v2, 0x0

    .line 449
    iput-object v2, p0, Lqu;->e:Ljava/util/concurrent/ScheduledFuture;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 450
    .line 451
    :cond_e
    monitor-exit v1

    .line 452
    invoke-static {p1}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 453
    .line 454
    .line 455
    move-result-object v1

    .line 456
    invoke-static {v0}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 457
    .line 458
    .line 459
    move-result-object v2

    .line 460
    invoke-static {v2, v1}, Lwk2;->h(Ljava/util/Set;Ljava/lang/Iterable;)Ljava/util/Set;

    .line 461
    .line 462
    .line 463
    move-result-object v5

    .line 464
    invoke-static {v1, v2}, Lwk2;->h(Ljava/util/Set;Ljava/lang/Iterable;)Ljava/util/Set;

    .line 465
    .line 466
    .line 467
    move-result-object v1

    .line 468
    new-instance v2, Ljava/util/ArrayList;

    .line 469
    .line 470
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 471
    .line 472
    .line 473
    new-instance v6, Ljava/util/ArrayList;

    .line 474
    .line 475
    invoke-static {v0, v3}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 476
    .line 477
    .line 478
    move-result v7

    .line 479
    invoke-direct {v6, v7}, Ljava/util/ArrayList;-><init>(I)V

    .line 480
    .line 481
    .line 482
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 483
    .line 484
    .line 485
    move-result v7

    .line 486
    :goto_7
    if-ge v4, v7, :cond_f

    .line 487
    .line 488
    invoke-virtual {v0, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 489
    .line 490
    .line 491
    move-result-object v8

    .line 492
    add-int/lit8 v4, v4, 0x1

    .line 493
    .line 494
    check-cast v8, Lys;

    .line 495
    .line 496
    invoke-virtual {v8}, Lys;->a()Ljava/lang/String;

    .line 497
    .line 498
    .line 499
    move-result-object v8

    .line 500
    invoke-virtual {v6, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 501
    .line 502
    .line 503
    goto :goto_7

    .line 504
    :cond_f
    :try_start_3
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 505
    .line 506
    .line 507
    move-result-object v4

    .line 508
    :goto_8
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 509
    .line 510
    .line 511
    move-result v7

    .line 512
    if-eqz v7, :cond_10

    .line 513
    .line 514
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 515
    .line 516
    .line 517
    move-result-object v7

    .line 518
    check-cast v7, Lys;

    .line 519
    .line 520
    invoke-virtual {v7}, Lys;->a()Ljava/lang/String;

    .line 521
    .line 522
    .line 523
    move-result-object v7

    .line 524
    invoke-virtual {p0, v7}, Lqu;->c(Ljava/lang/String;)V

    .line 525
    .line 526
    .line 527
    goto :goto_8

    .line 528
    :cond_10
    iget-object v4, p0, Lqu;->g:Lwu;

    .line 529
    .line 530
    if-eqz v4, :cond_11

    .line 531
    .line 532
    const-string v7, "CameraPresencePrvdr"

    .line 533
    .line 534
    const-string v8, "Updating CameraRepository..."

    .line 535
    .line 536
    invoke-static {v7, v8}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 537
    .line 538
    .line 539
    invoke-virtual {v4, v6}, Lwu;->a(Ljava/util/List;)V

    .line 540
    .line 541
    .line 542
    invoke-virtual {v2, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 543
    .line 544
    .line 545
    const-string v4, "CameraPresencePrvdr"

    .line 546
    .line 547
    const-string v7, "CameraRepository updated successfully."

    .line 548
    .line 549
    invoke-static {v4, v7}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 550
    .line 551
    .line 552
    :cond_11
    iget-object v4, p0, Lqu;->m:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 553
    .line 554
    invoke-virtual {v4}, Ljava/util/concurrent/CopyOnWriteArrayList;->isEmpty()Z

    .line 555
    .line 556
    .line 557
    move-result v4

    .line 558
    if-nez v4, :cond_12

    .line 559
    .line 560
    const-string v4, "CameraPresencePrvdr"

    .line 561
    .line 562
    iget-object v7, p0, Lqu;->m:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 563
    .line 564
    invoke-virtual {v7}, Ljava/util/concurrent/CopyOnWriteArrayList;->size()I

    .line 565
    .line 566
    .line 567
    move-result v7

    .line 568
    new-instance v8, Ljava/lang/StringBuilder;

    .line 569
    .line 570
    invoke-direct {v8}, Ljava/lang/StringBuilder;-><init>()V

    .line 571
    .line 572
    .line 573
    const-string v9, "Updating "

    .line 574
    .line 575
    invoke-virtual {v8, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 576
    .line 577
    .line 578
    invoke-virtual {v8, v7}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 579
    .line 580
    .line 581
    const-string v7, " dependent listeners..."

    .line 582
    .line 583
    invoke-virtual {v8, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 584
    .line 585
    .line 586
    invoke-virtual {v8}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 587
    .line 588
    .line 589
    move-result-object v7

    .line 590
    invoke-static {v4, v7}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 591
    .line 592
    .line 593
    iget-object v4, p0, Lqu;->m:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 594
    .line 595
    invoke-virtual {v4}, Ljava/util/concurrent/CopyOnWriteArrayList;->iterator()Ljava/util/Iterator;

    .line 596
    .line 597
    .line 598
    move-result-object v4

    .line 599
    :goto_9
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 600
    .line 601
    .line 602
    move-result v7

    .line 603
    if-eqz v7, :cond_12

    .line 604
    .line 605
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 606
    .line 607
    .line 608
    move-result-object v7

    .line 609
    check-cast v7, Lwf1;

    .line 610
    .line 611
    invoke-interface {v7, v6}, Lwf1;->a(Ljava/util/List;)V

    .line 612
    .line 613
    .line 614
    invoke-virtual {v2, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 615
    .line 616
    .line 617
    goto :goto_9

    .line 618
    :cond_12
    iput-object v0, p0, Lqu;->k:Ljava/util/List;

    .line 619
    .line 620
    invoke-interface {v5}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 621
    .line 622
    .line 623
    move-result-object v0

    .line 624
    :goto_a
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 625
    .line 626
    .line 627
    move-result v4

    .line 628
    if-eqz v4, :cond_13

    .line 629
    .line 630
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 631
    .line 632
    .line 633
    move-result-object v4

    .line 634
    check-cast v4, Lys;

    .line 635
    .line 636
    invoke-virtual {v4}, Lys;->a()Ljava/lang/String;

    .line 637
    .line 638
    .line 639
    move-result-object v4

    .line 640
    invoke-virtual {p0, v4}, Lqu;->a(Ljava/lang/String;)V

    .line 641
    .line 642
    .line 643
    goto :goto_a

    .line 644
    :cond_13
    invoke-virtual {p0, v5, v1}, Lqu;->b(Ljava/util/Set;Ljava/util/Set;)V
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_1

    .line 645
    .line 646
    .line 647
    goto/16 :goto_f

    .line 648
    .line 649
    :catch_1
    move-exception v0

    .line 650
    const-string v4, "CameraPresencePrvdr"

    .line 651
    .line 652
    const-string v6, "A core module failed to update. Rolling back changes."

    .line 653
    .line 654
    invoke-static {v4, v6, v0}, Lzi3;->d(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 655
    .line 656
    .line 657
    new-instance v0, Ljava/util/ArrayList;

    .line 658
    .line 659
    invoke-static {p1, v3}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 660
    .line 661
    .line 662
    move-result v3

    .line 663
    invoke-direct {v0, v3}, Ljava/util/ArrayList;-><init>(I)V

    .line 664
    .line 665
    .line 666
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 667
    .line 668
    .line 669
    move-result-object p1

    .line 670
    :goto_b
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 671
    .line 672
    .line 673
    move-result v3

    .line 674
    if-eqz v3, :cond_14

    .line 675
    .line 676
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 677
    .line 678
    .line 679
    move-result-object v3

    .line 680
    check-cast v3, Lys;

    .line 681
    .line 682
    invoke-virtual {v3}, Lys;->a()Ljava/lang/String;

    .line 683
    .line 684
    .line 685
    move-result-object v3

    .line 686
    invoke-virtual {v0, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 687
    .line 688
    .line 689
    goto :goto_b

    .line 690
    :cond_14
    new-instance p1, Lqf2;

    .line 691
    .line 692
    invoke-direct {p1, v2}, Lqf2;-><init>(Ljava/util/List;)V

    .line 693
    .line 694
    .line 695
    invoke-virtual {p1}, Lqf2;->iterator()Ljava/util/Iterator;

    .line 696
    .line 697
    .line 698
    move-result-object p1

    .line 699
    :goto_c
    move-object v2, p1

    .line 700
    check-cast v2, Lpf2;

    .line 701
    .line 702
    iget-object v3, v2, Lpf2;->X:Ljava/util/ListIterator;

    .line 703
    .line 704
    invoke-interface {v3}, Ljava/util/ListIterator;->hasPrevious()Z

    .line 705
    .line 706
    .line 707
    move-result v3

    .line 708
    if-eqz v3, :cond_15

    .line 709
    .line 710
    iget-object v2, v2, Lpf2;->X:Ljava/util/ListIterator;

    .line 711
    .line 712
    invoke-interface {v2}, Ljava/util/ListIterator;->previous()Ljava/lang/Object;

    .line 713
    .line 714
    .line 715
    move-result-object v2

    .line 716
    check-cast v2, Lwf1;

    .line 717
    .line 718
    :try_start_4
    invoke-interface {v2, v0}, Lwf1;->a(Ljava/util/List;)V
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_2

    .line 719
    .line 720
    .line 721
    goto :goto_c

    .line 722
    :catch_2
    move-exception v3

    .line 723
    const-string v4, "CameraPresencePrvdr"

    .line 724
    .line 725
    new-instance v6, Ljava/lang/StringBuilder;

    .line 726
    .line 727
    const-string v7, "Failed to rollback listener: "

    .line 728
    .line 729
    invoke-direct {v6, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 730
    .line 731
    .line 732
    invoke-virtual {v6, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 733
    .line 734
    .line 735
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 736
    .line 737
    .line 738
    move-result-object v2

    .line 739
    invoke-static {v4, v2, v3}, Lzi3;->d(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 740
    .line 741
    .line 742
    goto :goto_c

    .line 743
    :cond_15
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 744
    .line 745
    .line 746
    move-result-object p1

    .line 747
    :goto_d
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 748
    .line 749
    .line 750
    move-result v0

    .line 751
    if-eqz v0, :cond_16

    .line 752
    .line 753
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 754
    .line 755
    .line 756
    move-result-object v0

    .line 757
    check-cast v0, Lys;

    .line 758
    .line 759
    invoke-virtual {v0}, Lys;->a()Ljava/lang/String;

    .line 760
    .line 761
    .line 762
    move-result-object v0

    .line 763
    invoke-virtual {p0, v0}, Lqu;->a(Ljava/lang/String;)V

    .line 764
    .line 765
    .line 766
    goto :goto_d

    .line 767
    :cond_16
    invoke-interface {v5}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 768
    .line 769
    .line 770
    move-result-object p1

    .line 771
    :goto_e
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 772
    .line 773
    .line 774
    move-result v0

    .line 775
    if-eqz v0, :cond_17

    .line 776
    .line 777
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 778
    .line 779
    .line 780
    move-result-object v0

    .line 781
    check-cast v0, Lys;

    .line 782
    .line 783
    invoke-virtual {v0}, Lys;->a()Ljava/lang/String;

    .line 784
    .line 785
    .line 786
    move-result-object v0

    .line 787
    invoke-virtual {p0, v0}, Lqu;->c(Ljava/lang/String;)V

    .line 788
    .line 789
    .line 790
    goto :goto_e

    .line 791
    :catchall_0
    move-exception p0

    .line 792
    monitor-exit v1

    .line 793
    throw p0

    .line 794
    :catch_3
    move-exception p0

    .line 795
    const-string p1, "CameraPresencePrvdr"

    .line 796
    .line 797
    const-string v0, "CameraFactory failed to update. The camera list may be stale until the next update."

    .line 798
    .line 799
    invoke-static {p1, v0, p0}, Lzi3;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 800
    .line 801
    .line 802
    :cond_17
    :goto_f
    return-void

    .line 803
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final onError(Ljava/lang/Throwable;)V
    .locals 2

    .line 1
    iget-byte v0, p0, Lpu;->a:B

    .line 2
    .line 3
    iget-object p0, p0, Lpu;->b:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    const-string p0, "VideoCapture"

    .line 9
    .line 10
    const-string v0, "Receive onError from StreamState observer"

    .line 11
    .line 12
    invoke-static {p0, v0, p1}, Lzi3;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 13
    .line 14
    .line 15
    return-void

    .line 16
    :pswitch_0
    check-cast p0, Ldc2;

    .line 17
    .line 18
    iget-object p0, p0, Ldc2;->b:Lfu1;

    .line 19
    .line 20
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    new-instance v0, Lof;

    .line 24
    .line 25
    invoke-direct {v0, p1}, Lof;-><init>(Ljava/lang/Throwable;)V

    .line 26
    .line 27
    .line 28
    invoke-virtual {p0, v0}, Lfu1;->b(Ljava/lang/Object;)V

    .line 29
    .line 30
    .line 31
    return-void

    .line 32
    :pswitch_1
    const-string p0, "ObserverToConsumerAdapter"

    .line 33
    .line 34
    const-string v0, "Unexpected error in Observable"

    .line 35
    .line 36
    invoke-static {p0, v0, p1}, Lzi3;->d(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 37
    .line 38
    .line 39
    return-void

    .line 40
    :pswitch_2
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 41
    .line 42
    .line 43
    check-cast p0, Lqu;

    .line 44
    .line 45
    iget-object v0, p0, Lqu;->l:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 46
    .line 47
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 48
    .line 49
    .line 50
    move-result v0

    .line 51
    if-eqz v0, :cond_0

    .line 52
    .line 53
    const-string v0, "CameraPresencePrvdr"

    .line 54
    .line 55
    const-string v1, "Error from source camera presence observable. Triggering refresh."

    .line 56
    .line 57
    invoke-static {v0, v1, p1}, Lzi3;->d(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 58
    .line 59
    .line 60
    iget-object p0, p0, Lqu;->h:Lxz2;

    .line 61
    .line 62
    if-eqz p0, :cond_0

    .line 63
    .line 64
    invoke-virtual {p0}, Lxz2;->p()Lom1;

    .line 65
    .line 66
    .line 67
    :cond_0
    return-void

    .line 68
    nop

    .line 69
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
