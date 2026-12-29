.class public final synthetic Lm62;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ln62;


# direct methods
.method public synthetic constructor <init>(Ln62;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lm62;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lm62;->X:Ln62;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 14

    .line 1
    iget-byte v0, p0, Lm62;->W:B

    .line 2
    .line 3
    const/4 v1, 0x2

    .line 4
    const/4 v2, 0x1

    .line 5
    const/4 v3, 0x0

    .line 6
    packed-switch v0, :pswitch_data_0

    .line 7
    .line 8
    .line 9
    iget-object p0, p0, Lm62;->X:Ln62;

    .line 10
    .line 11
    invoke-static {}, Lqy0;->c()V

    .line 12
    .line 13
    .line 14
    new-instance v0, Lx3;

    .line 15
    .line 16
    iget-object p0, p0, Ln62;->t:Lxt2;

    .line 17
    .line 18
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    check-cast p0, Lh62;

    .line 23
    .line 24
    invoke-direct {v0, p0}, Lx3;-><init>(Lh62;)V

    .line 25
    .line 26
    .line 27
    return-object v0

    .line 28
    :pswitch_0
    iget-object p0, p0, Lm62;->X:Ln62;

    .line 29
    .line 30
    iget-object v0, p0, Ln62;->b:Lk62;

    .line 31
    .line 32
    new-instance v1, Lm90;

    .line 33
    .line 34
    iget-object v4, v0, Lk62;->j:Ltl0;

    .line 35
    .line 36
    sget-object v5, Lgn;->W:Lgn;

    .line 37
    .line 38
    invoke-direct {v1, v5, v4, v3}, Lm90;-><init>(Ljava/util/concurrent/ExecutorService;Ltl0;B)V

    .line 39
    .line 40
    .line 41
    new-instance v4, Lx3;

    .line 42
    .line 43
    invoke-direct {v4, v1, v3}, Lx3;-><init>(Lh62;B)V

    .line 44
    .line 45
    .line 46
    iget-object v1, p0, Ln62;->h:Lpt1;

    .line 47
    .line 48
    invoke-virtual {v0, v4, v2, v1}, Lk62;->a(Lh62;ZLpt1;)Lae2;

    .line 49
    .line 50
    .line 51
    move-result-object v12

    .line 52
    invoke-static {}, Lqy0;->c()V

    .line 53
    .line 54
    .line 55
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 56
    .line 57
    .line 58
    new-instance v5, Ldb0;

    .line 59
    .line 60
    iget-object v6, v0, Lk62;->a:Ll01;

    .line 61
    .line 62
    iget-object v1, v0, Lk62;->f:Lpe;

    .line 63
    .line 64
    iget-object v1, v1, Lpe;->X:Ljava/lang/Object;

    .line 65
    .line 66
    move-object v7, v1

    .line 67
    check-cast v7, Ljava/util/concurrent/ExecutorService;

    .line 68
    .line 69
    iget-object v8, v0, Lk62;->b:Lxb0;

    .line 70
    .line 71
    iget-object v9, v0, Lk62;->c:La93;

    .line 72
    .line 73
    iget-object v10, v0, Lk62;->d:Lhh0;

    .line 74
    .line 75
    iget-boolean v11, v0, Lk62;->e:Z

    .line 76
    .line 77
    iget-object v13, v0, Lk62;->p:La93;

    .line 78
    .line 79
    invoke-direct/range {v5 .. v13}, Ldb0;-><init>(Ll01;Ljava/util/concurrent/ExecutorService;Lxb0;La93;Lhh0;ZLh62;La93;)V

    .line 80
    .line 81
    .line 82
    invoke-virtual {p0, v5}, Ln62;->e(Lh62;)Lh62;

    .line 83
    .line 84
    .line 85
    move-result-object p0

    .line 86
    return-object p0

    .line 87
    :pswitch_1
    iget-object p0, p0, Lm62;->X:Ln62;

    .line 88
    .line 89
    iget-object v0, p0, Ln62;->b:Lk62;

    .line 90
    .line 91
    new-instance v1, Lan1;

    .line 92
    .line 93
    iget-object v4, v0, Lk62;->f:Lpe;

    .line 94
    .line 95
    iget-object v4, v4, Lpe;->W:Ljava/lang/Object;

    .line 96
    .line 97
    check-cast v4, Ljava/util/concurrent/ExecutorService;

    .line 98
    .line 99
    iget-object v5, v0, Lk62;->j:Ltl0;

    .line 100
    .line 101
    iget-object v6, v0, Lk62;->i:Landroid/content/res/AssetManager;

    .line 102
    .line 103
    invoke-direct {v1, v4, v5, v6, v3}, Lan1;-><init>(Ljava/util/concurrent/ExecutorService;Ltl0;Ljava/lang/Object;B)V

    .line 104
    .line 105
    .line 106
    new-instance v6, Len1;

    .line 107
    .line 108
    iget-object v0, v0, Lk62;->g:Landroid/content/ContentResolver;

    .line 109
    .line 110
    invoke-direct {v6, v4, v5, v0}, Len1;-><init>(Ljava/util/concurrent/ExecutorService;Ltl0;Landroid/content/ContentResolver;)V

    .line 111
    .line 112
    .line 113
    new-array v0, v2, [Lix2;

    .line 114
    .line 115
    aput-object v6, v0, v3

    .line 116
    .line 117
    invoke-virtual {p0, v1, v0}, Ln62;->f(Lgn1;[Lix2;)Lh62;

    .line 118
    .line 119
    .line 120
    move-result-object p0

    .line 121
    return-object p0

    .line 122
    :pswitch_2
    iget-object p0, p0, Lm62;->X:Ln62;

    .line 123
    .line 124
    iget-object v0, p0, Ln62;->b:Lk62;

    .line 125
    .line 126
    new-instance v1, Lan1;

    .line 127
    .line 128
    iget-object v4, v0, Lk62;->f:Lpe;

    .line 129
    .line 130
    iget-object v4, v4, Lpe;->W:Ljava/lang/Object;

    .line 131
    .line 132
    check-cast v4, Ljava/util/concurrent/ExecutorService;

    .line 133
    .line 134
    iget-object v5, v0, Lk62;->j:Ltl0;

    .line 135
    .line 136
    iget-object v6, v0, Lk62;->h:Landroid/content/res/Resources;

    .line 137
    .line 138
    invoke-direct {v1, v4, v5, v6, v2}, Lan1;-><init>(Ljava/util/concurrent/ExecutorService;Ltl0;Ljava/lang/Object;B)V

    .line 139
    .line 140
    .line 141
    new-instance v6, Len1;

    .line 142
    .line 143
    iget-object v0, v0, Lk62;->g:Landroid/content/ContentResolver;

    .line 144
    .line 145
    invoke-direct {v6, v4, v5, v0}, Len1;-><init>(Ljava/util/concurrent/ExecutorService;Ltl0;Landroid/content/ContentResolver;)V

    .line 146
    .line 147
    .line 148
    new-array v0, v2, [Lix2;

    .line 149
    .line 150
    aput-object v6, v0, v3

    .line 151
    .line 152
    invoke-virtual {p0, v1, v0}, Ln62;->f(Lgn1;[Lix2;)Lh62;

    .line 153
    .line 154
    .line 155
    move-result-object p0

    .line 156
    return-object p0

    .line 157
    :pswitch_3
    iget-object p0, p0, Lm62;->X:Ln62;

    .line 158
    .line 159
    iget-object v0, p0, Ln62;->b:Lk62;

    .line 160
    .line 161
    new-instance v1, Lbn1;

    .line 162
    .line 163
    iget-object v4, v0, Lk62;->f:Lpe;

    .line 164
    .line 165
    iget-object v4, v4, Lpe;->W:Ljava/lang/Object;

    .line 166
    .line 167
    check-cast v4, Ljava/util/concurrent/ExecutorService;

    .line 168
    .line 169
    iget-object v5, v0, Lk62;->j:Ltl0;

    .line 170
    .line 171
    iget-object v0, v0, Lk62;->g:Landroid/content/ContentResolver;

    .line 172
    .line 173
    invoke-direct {v1, v4, v5, v0, v2}, Lbn1;-><init>(Ljava/util/concurrent/ExecutorService;Ltl0;Landroid/content/ContentResolver;B)V

    .line 174
    .line 175
    .line 176
    new-instance v6, Len1;

    .line 177
    .line 178
    invoke-direct {v6, v4, v5, v0}, Len1;-><init>(Ljava/util/concurrent/ExecutorService;Ltl0;Landroid/content/ContentResolver;)V

    .line 179
    .line 180
    .line 181
    new-array v0, v2, [Lix2;

    .line 182
    .line 183
    aput-object v6, v0, v3

    .line 184
    .line 185
    invoke-virtual {p0, v1, v0}, Ln62;->f(Lgn1;[Lix2;)Lh62;

    .line 186
    .line 187
    .line 188
    move-result-object p0

    .line 189
    return-object p0

    .line 190
    :pswitch_4
    iget-object p0, p0, Lm62;->X:Ln62;

    .line 191
    .line 192
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 193
    .line 194
    const/16 v1, 0x1d

    .line 195
    .line 196
    if-lt v0, v1, :cond_0

    .line 197
    .line 198
    iget-object v0, p0, Ln62;->b:Lk62;

    .line 199
    .line 200
    sget-object v1, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 201
    .line 202
    new-instance v2, Lin1;

    .line 203
    .line 204
    iget-object v3, v0, Lk62;->f:Lpe;

    .line 205
    .line 206
    iget-object v3, v3, Lpe;->Y:Ljava/lang/Object;

    .line 207
    .line 208
    check-cast v3, Ljava/util/concurrent/ExecutorService;

    .line 209
    .line 210
    iget-object v0, v0, Lk62;->g:Landroid/content/ContentResolver;

    .line 211
    .line 212
    invoke-direct {v2, v3, v0, v1, v1}, Lin1;-><init>(Ljava/util/concurrent/ExecutorService;Landroid/content/ContentResolver;Ljava/lang/Boolean;Ljava/lang/Boolean;)V

    .line 213
    .line 214
    .line 215
    invoke-virtual {p0, v2}, Ln62;->e(Lh62;)Lh62;

    .line 216
    .line 217
    .line 218
    move-result-object p0

    .line 219
    return-object p0

    .line 220
    :cond_0
    new-instance p0, Ljava/lang/Throwable;

    .line 221
    .line 222
    const-string v0, "Unreachable exception. Just to make linter happy for the lazy block."

    .line 223
    .line 224
    invoke-direct {p0, v0}, Ljava/lang/Throwable;-><init>(Ljava/lang/String;)V

    .line 225
    .line 226
    .line 227
    throw p0

    .line 228
    :pswitch_5
    iget-object p0, p0, Lm62;->X:Ln62;

    .line 229
    .line 230
    iget-object v0, p0, Ln62;->b:Lk62;

    .line 231
    .line 232
    new-instance v4, Lbn1;

    .line 233
    .line 234
    iget-object v5, v0, Lk62;->f:Lpe;

    .line 235
    .line 236
    iget-object v5, v5, Lpe;->W:Ljava/lang/Object;

    .line 237
    .line 238
    check-cast v5, Ljava/util/concurrent/ExecutorService;

    .line 239
    .line 240
    iget-object v6, v0, Lk62;->j:Ltl0;

    .line 241
    .line 242
    iget-object v7, v0, Lk62;->g:Landroid/content/ContentResolver;

    .line 243
    .line 244
    invoke-direct {v4, v5, v6, v7, v3}, Lbn1;-><init>(Ljava/util/concurrent/ExecutorService;Ltl0;Landroid/content/ContentResolver;B)V

    .line 245
    .line 246
    .line 247
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 248
    .line 249
    .line 250
    new-instance v5, Lcn1;

    .line 251
    .line 252
    iget-object v6, v0, Lk62;->f:Lpe;

    .line 253
    .line 254
    iget-object v6, v6, Lpe;->W:Ljava/lang/Object;

    .line 255
    .line 256
    check-cast v6, Ljava/util/concurrent/ExecutorService;

    .line 257
    .line 258
    iget-object v7, v0, Lk62;->j:Ltl0;

    .line 259
    .line 260
    iget-object v0, v0, Lk62;->g:Landroid/content/ContentResolver;

    .line 261
    .line 262
    invoke-direct {v5, v6, v7, v0}, Lcn1;-><init>(Ljava/util/concurrent/ExecutorService;Ltl0;Landroid/content/ContentResolver;)V

    .line 263
    .line 264
    .line 265
    new-instance v8, Len1;

    .line 266
    .line 267
    invoke-direct {v8, v6, v7, v0}, Len1;-><init>(Ljava/util/concurrent/ExecutorService;Ltl0;Landroid/content/ContentResolver;)V

    .line 268
    .line 269
    .line 270
    new-array v0, v1, [Lix2;

    .line 271
    .line 272
    aput-object v5, v0, v3

    .line 273
    .line 274
    aput-object v8, v0, v2

    .line 275
    .line 276
    invoke-virtual {p0, v4, v0}, Ln62;->f(Lgn1;[Lix2;)Lh62;

    .line 277
    .line 278
    .line 279
    move-result-object p0

    .line 280
    return-object p0

    .line 281
    :pswitch_6
    iget-object p0, p0, Lm62;->X:Ln62;

    .line 282
    .line 283
    iget-object v0, p0, Ln62;->b:Lk62;

    .line 284
    .line 285
    new-instance v1, Lnk;

    .line 286
    .line 287
    iget-object v3, v0, Lk62;->f:Lpe;

    .line 288
    .line 289
    iget-object v3, v3, Lpe;->W:Ljava/lang/Object;

    .line 290
    .line 291
    check-cast v3, Ljava/util/concurrent/ExecutorService;

    .line 292
    .line 293
    iget-object v0, v0, Lk62;->g:Landroid/content/ContentResolver;

    .line 294
    .line 295
    invoke-direct {v1, v3, v0, v2}, Lnk;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 296
    .line 297
    .line 298
    invoke-virtual {p0, v1}, Ln62;->e(Lh62;)Lh62;

    .line 299
    .line 300
    .line 301
    move-result-object p0

    .line 302
    return-object p0

    .line 303
    :pswitch_7
    iget-object p0, p0, Lm62;->X:Ln62;

    .line 304
    .line 305
    iget-object v0, p0, Ln62;->b:Lk62;

    .line 306
    .line 307
    new-instance v1, Lm90;

    .line 308
    .line 309
    iget-object v4, v0, Lk62;->f:Lpe;

    .line 310
    .line 311
    iget-object v4, v4, Lpe;->W:Ljava/lang/Object;

    .line 312
    .line 313
    check-cast v4, Ljava/util/concurrent/ExecutorService;

    .line 314
    .line 315
    iget-object v5, v0, Lk62;->j:Ltl0;

    .line 316
    .line 317
    invoke-direct {v1, v4, v5, v2}, Lm90;-><init>(Ljava/util/concurrent/ExecutorService;Ltl0;B)V

    .line 318
    .line 319
    .line 320
    new-instance v6, Len1;

    .line 321
    .line 322
    iget-object v0, v0, Lk62;->g:Landroid/content/ContentResolver;

    .line 323
    .line 324
    invoke-direct {v6, v4, v5, v0}, Len1;-><init>(Ljava/util/concurrent/ExecutorService;Ltl0;Landroid/content/ContentResolver;)V

    .line 325
    .line 326
    .line 327
    new-array v0, v2, [Lix2;

    .line 328
    .line 329
    aput-object v6, v0, v3

    .line 330
    .line 331
    invoke-virtual {p0, v1, v0}, Ln62;->f(Lgn1;[Lix2;)Lh62;

    .line 332
    .line 333
    .line 334
    move-result-object p0

    .line 335
    return-object p0

    .line 336
    :pswitch_8
    iget-object p0, p0, Lm62;->X:Ln62;

    .line 337
    .line 338
    invoke-static {}, Lqy0;->c()V

    .line 339
    .line 340
    .line 341
    iget-object v0, p0, Ln62;->b:Lk62;

    .line 342
    .line 343
    new-instance v1, Lbn1;

    .line 344
    .line 345
    iget-object v2, v0, Lk62;->f:Lpe;

    .line 346
    .line 347
    iget-object v2, v2, Lpe;->W:Ljava/lang/Object;

    .line 348
    .line 349
    check-cast v2, Ljava/util/concurrent/ExecutorService;

    .line 350
    .line 351
    iget-object v4, v0, Lk62;->j:Ltl0;

    .line 352
    .line 353
    iget-object v5, v0, Lk62;->g:Landroid/content/ContentResolver;

    .line 354
    .line 355
    invoke-direct {v1, v2, v4, v5, v3}, Lbn1;-><init>(Ljava/util/concurrent/ExecutorService;Ltl0;Landroid/content/ContentResolver;B)V

    .line 356
    .line 357
    .line 358
    invoke-virtual {p0, v1}, Ln62;->g(Lh62;)Lcj;

    .line 359
    .line 360
    .line 361
    move-result-object v1

    .line 362
    iget-object p0, p0, Ln62;->e:Ltk2;

    .line 363
    .line 364
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 365
    .line 366
    .line 367
    new-instance v0, Lnk;

    .line 368
    .line 369
    invoke-direct {v0, v1, p0}, Lnk;-><init>(Lh62;Ltk2;)V

    .line 370
    .line 371
    .line 372
    return-object v0

    .line 373
    :pswitch_9
    iget-object p0, p0, Lm62;->X:Ln62;

    .line 374
    .line 375
    invoke-static {}, Lqy0;->c()V

    .line 376
    .line 377
    .line 378
    iget-object v0, p0, Ln62;->b:Lk62;

    .line 379
    .line 380
    new-instance v1, Lm90;

    .line 381
    .line 382
    iget-object v3, v0, Lk62;->f:Lpe;

    .line 383
    .line 384
    iget-object v3, v3, Lpe;->W:Ljava/lang/Object;

    .line 385
    .line 386
    check-cast v3, Ljava/util/concurrent/ExecutorService;

    .line 387
    .line 388
    iget-object v4, v0, Lk62;->j:Ltl0;

    .line 389
    .line 390
    invoke-direct {v1, v3, v4, v2}, Lm90;-><init>(Ljava/util/concurrent/ExecutorService;Ltl0;B)V

    .line 391
    .line 392
    .line 393
    invoke-virtual {p0, v1}, Ln62;->g(Lh62;)Lcj;

    .line 394
    .line 395
    .line 396
    move-result-object v1

    .line 397
    iget-object p0, p0, Ln62;->e:Ltk2;

    .line 398
    .line 399
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 400
    .line 401
    .line 402
    new-instance v0, Lnk;

    .line 403
    .line 404
    invoke-direct {v0, v1, p0}, Lnk;-><init>(Lh62;Ltk2;)V

    .line 405
    .line 406
    .line 407
    return-object v0

    .line 408
    :pswitch_a
    iget-object p0, p0, Lm62;->X:Ln62;

    .line 409
    .line 410
    invoke-static {}, Lqy0;->c()V

    .line 411
    .line 412
    .line 413
    iget-object v0, p0, Ln62;->b:Lk62;

    .line 414
    .line 415
    iget-object p0, p0, Ln62;->t:Lxt2;

    .line 416
    .line 417
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 418
    .line 419
    .line 420
    move-result-object p0

    .line 421
    check-cast p0, Lh62;

    .line 422
    .line 423
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 424
    .line 425
    .line 426
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 427
    .line 428
    .line 429
    new-instance v0, Lx3;

    .line 430
    .line 431
    invoke-direct {v0, p0, v1}, Lx3;-><init>(Lh62;B)V

    .line 432
    .line 433
    .line 434
    return-object v0

    .line 435
    :pswitch_b
    iget-object v4, p0, Lm62;->X:Ln62;

    .line 436
    .line 437
    invoke-static {}, Lqy0;->c()V

    .line 438
    .line 439
    .line 440
    iget-object p0, v4, Ln62;->c:Lnh;

    .line 441
    .line 442
    monitor-enter v4

    .line 443
    :try_start_0
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 444
    .line 445
    .line 446
    invoke-static {}, Lqy0;->c()V

    .line 447
    .line 448
    .line 449
    iget-object v0, v4, Ln62;->b:Lk62;

    .line 450
    .line 451
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 452
    .line 453
    .line 454
    new-instance v1, Lej;

    .line 455
    .line 456
    iget-object v5, v0, Lk62;->j:Ltl0;

    .line 457
    .line 458
    iget-object v0, v0, Lk62;->a:Ll01;

    .line 459
    .line 460
    const/4 v6, 0x4

    .line 461
    invoke-direct {v1, v5, v0, p0, v6}, Lej;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 462
    .line 463
    .line 464
    invoke-virtual {v4, v1}, Ln62;->g(Lh62;)Lcj;

    .line 465
    .line 466
    .line 467
    move-result-object p0

    .line 468
    new-instance v0, Lx3;

    .line 469
    .line 470
    invoke-direct {v0, p0, v3}, Lx3;-><init>(Lh62;B)V

    .line 471
    .line 472
    .line 473
    iget-object p0, v4, Ln62;->b:Lk62;

    .line 474
    .line 475
    iget-boolean v1, v4, Ln62;->d:Z

    .line 476
    .line 477
    if-eqz v1, :cond_1

    .line 478
    .line 479
    iget-object v1, v4, Ln62;->f:Lhh0;

    .line 480
    .line 481
    sget-object v5, Lhh0;->Y:Lhh0;

    .line 482
    .line 483
    if-ne v1, v5, :cond_2

    .line 484
    .line 485
    :cond_1
    move v2, v3

    .line 486
    :cond_2
    iget-object v1, v4, Ln62;->h:Lpt1;

    .line 487
    .line 488
    invoke-virtual {p0, v0, v2, v1}, Lk62;->a(Lh62;ZLpt1;)Lae2;

    .line 489
    .line 490
    .line 491
    move-result-object p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 492
    monitor-exit v4

    .line 493
    return-object p0

    .line 494
    :goto_0
    :try_start_1
    monitor-exit v4
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 495
    throw p0

    .line 496
    :catchall_0
    move-exception v0

    .line 497
    move-object p0, v0

    .line 498
    goto :goto_0

    .line 499
    :pswitch_c
    iget-object p0, p0, Lm62;->X:Ln62;

    .line 500
    .line 501
    invoke-static {}, Lqy0;->c()V

    .line 502
    .line 503
    .line 504
    iget-object v0, p0, Ln62;->b:Lk62;

    .line 505
    .line 506
    iget-object p0, p0, Ln62;->p:Lxt2;

    .line 507
    .line 508
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 509
    .line 510
    .line 511
    move-result-object p0

    .line 512
    check-cast p0, Lh62;

    .line 513
    .line 514
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 515
    .line 516
    .line 517
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 518
    .line 519
    .line 520
    new-instance v0, Lx3;

    .line 521
    .line 522
    invoke-direct {v0, p0, v1}, Lx3;-><init>(Lh62;B)V

    .line 523
    .line 524
    .line 525
    return-object v0

    .line 526
    :pswitch_d
    iget-object p0, p0, Lm62;->X:Ln62;

    .line 527
    .line 528
    invoke-static {}, Lqy0;->c()V

    .line 529
    .line 530
    .line 531
    iget-object v0, p0, Ln62;->b:Lk62;

    .line 532
    .line 533
    iget-object v1, p0, Ln62;->r:Lxt2;

    .line 534
    .line 535
    invoke-virtual {v1}, Lxt2;->getValue()Ljava/lang/Object;

    .line 536
    .line 537
    .line 538
    move-result-object v1

    .line 539
    check-cast v1, Lh62;

    .line 540
    .line 541
    iget-object p0, p0, Ln62;->e:Ltk2;

    .line 542
    .line 543
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 544
    .line 545
    .line 546
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 547
    .line 548
    .line 549
    new-instance v0, Lnk;

    .line 550
    .line 551
    invoke-direct {v0, v1, p0}, Lnk;-><init>(Lh62;Ltk2;)V

    .line 552
    .line 553
    .line 554
    return-object v0

    .line 555
    :pswitch_e
    iget-object p0, p0, Lm62;->X:Ln62;

    .line 556
    .line 557
    invoke-static {}, Lqy0;->c()V

    .line 558
    .line 559
    .line 560
    iget-object v0, p0, Ln62;->r:Lxt2;

    .line 561
    .line 562
    invoke-virtual {v0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 563
    .line 564
    .line 565
    move-result-object v0

    .line 566
    move-object v8, v0

    .line 567
    check-cast v8, Lh62;

    .line 568
    .line 569
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 570
    .line 571
    .line 572
    invoke-static {}, Lqy0;->c()V

    .line 573
    .line 574
    .line 575
    iget-object v0, p0, Ln62;->b:Lk62;

    .line 576
    .line 577
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 578
    .line 579
    .line 580
    new-instance v1, Ldb0;

    .line 581
    .line 582
    iget-object v2, v0, Lk62;->a:Ll01;

    .line 583
    .line 584
    iget-object v3, v0, Lk62;->f:Lpe;

    .line 585
    .line 586
    iget-object v3, v3, Lpe;->X:Ljava/lang/Object;

    .line 587
    .line 588
    check-cast v3, Ljava/util/concurrent/ExecutorService;

    .line 589
    .line 590
    iget-object v4, v0, Lk62;->b:Lxb0;

    .line 591
    .line 592
    iget-object v5, v0, Lk62;->c:La93;

    .line 593
    .line 594
    iget-object v6, v0, Lk62;->d:Lhh0;

    .line 595
    .line 596
    iget-boolean v7, v0, Lk62;->e:Z

    .line 597
    .line 598
    iget-object v9, v0, Lk62;->p:La93;

    .line 599
    .line 600
    invoke-direct/range {v1 .. v9}, Ldb0;-><init>(Ll01;Ljava/util/concurrent/ExecutorService;Lxb0;La93;Lhh0;ZLh62;La93;)V

    .line 601
    .line 602
    .line 603
    invoke-virtual {p0, v1}, Ln62;->e(Lh62;)Lh62;

    .line 604
    .line 605
    .line 606
    move-result-object p0

    .line 607
    return-object p0

    .line 608
    :pswitch_f
    iget-object p0, p0, Lm62;->X:Ln62;

    .line 609
    .line 610
    invoke-static {}, Lqy0;->c()V

    .line 611
    .line 612
    .line 613
    new-instance v0, Lx3;

    .line 614
    .line 615
    iget-object p0, p0, Ln62;->u:Lxt2;

    .line 616
    .line 617
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 618
    .line 619
    .line 620
    move-result-object p0

    .line 621
    check-cast p0, Lh62;

    .line 622
    .line 623
    invoke-direct {v0, p0}, Lx3;-><init>(Lh62;)V

    .line 624
    .line 625
    .line 626
    return-object v0

    .line 627
    :pswitch_10
    iget-object p0, p0, Lm62;->X:Ln62;

    .line 628
    .line 629
    invoke-static {}, Lqy0;->c()V

    .line 630
    .line 631
    .line 632
    new-instance v0, Lx3;

    .line 633
    .line 634
    iget-object p0, p0, Ln62;->p:Lxt2;

    .line 635
    .line 636
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 637
    .line 638
    .line 639
    move-result-object p0

    .line 640
    check-cast p0, Lh62;

    .line 641
    .line 642
    invoke-direct {v0, p0}, Lx3;-><init>(Lh62;)V

    .line 643
    .line 644
    .line 645
    return-object v0

    .line 646
    nop

    .line 647
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_10
        :pswitch_f
        :pswitch_e
        :pswitch_d
        :pswitch_c
        :pswitch_b
        :pswitch_a
        :pswitch_9
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
