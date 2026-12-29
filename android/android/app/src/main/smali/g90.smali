.class public final Lg90;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ld72;


# instance fields
.field public final synthetic W:B

.field public final X:B

.field public final Y:Ljava/lang/Object;


# direct methods
.method public constructor <init>(ILjc1;)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-byte v0, p0, Lg90;->W:B

    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-byte p1, p0, Lg90;->X:B

    .line 11
    .line 12
    iput-object p2, p0, Lg90;->Y:Ljava/lang/Object;

    .line 13
    .line 14
    return-void
.end method

.method public constructor <init>(I[Lu43;)V
    .locals 1

    const/4 v0, 0x2

    iput-byte v0, p0, Lg90;->W:B

    .line 15
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 16
    iput-byte p1, p0, Lg90;->X:B

    .line 17
    iput-object p2, p0, Lg90;->Y:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Lh90;I)V
    .locals 1

    const/4 v0, 0x0

    iput-byte v0, p0, Lg90;->W:B

    .line 18
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 19
    iput-object p1, p0, Lg90;->Y:Ljava/lang/Object;

    .line 20
    iput-byte p2, p0, Lg90;->X:B

    return-void
.end method


# virtual methods
.method public final get()Ljava/lang/Object;
    .locals 20

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-object v1, v0, Lg90;->Y:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast v1, Lh90;

    .line 6
    .line 7
    const/16 v2, 0x9

    .line 8
    .line 9
    const/4 v3, 0x0

    .line 10
    const/4 v4, 0x0

    .line 11
    iget-byte v0, v0, Lg90;->X:B

    .line 12
    .line 13
    packed-switch v0, :pswitch_data_0

    .line 14
    .line 15
    .line 16
    new-instance v1, Ljava/lang/AssertionError;

    .line 17
    .line 18
    invoke-direct {v1, v0}, Ljava/lang/AssertionError;-><init>(I)V

    .line 19
    .line 20
    .line 21
    throw v1

    .line 22
    :pswitch_0
    new-instance v0, Lgu;

    .line 23
    .line 24
    iget-object v2, v1, Lh90;->C:Ld72;

    .line 25
    .line 26
    invoke-interface {v2}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    move-result-object v2

    .line 30
    check-cast v2, Loq1;

    .line 31
    .line 32
    iget-object v3, v1, Lh90;->f:Ld72;

    .line 33
    .line 34
    invoke-interface {v3}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    move-result-object v3

    .line 38
    check-cast v3, Lbx2;

    .line 39
    .line 40
    iget-object v4, v1, Lh90;->e:Ld72;

    .line 41
    .line 42
    invoke-interface {v4}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 43
    .line 44
    .line 45
    move-result-object v4

    .line 46
    check-cast v4, Ldu;

    .line 47
    .line 48
    iget-object v1, v1, Lh90;->d:Ld72;

    .line 49
    .line 50
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 51
    .line 52
    .line 53
    move-result-object v1

    .line 54
    check-cast v1, Lzg1;

    .line 55
    .line 56
    invoke-direct {v0, v2, v3, v4, v1}, Lgu;-><init>(Loq1;Lbx2;Ldu;Lzg1;)V

    .line 57
    .line 58
    .line 59
    return-object v0

    .line 60
    :pswitch_1
    iget-object v0, v1, Lh90;->a:Lnu0;

    .line 61
    .line 62
    iget-object v0, v0, Lnu0;->X:Ljava/lang/Object;

    .line 63
    .line 64
    check-cast v0, Lut;

    .line 65
    .line 66
    iget-object v0, v0, Lut;->f:Loq1;

    .line 67
    .line 68
    return-object v0

    .line 69
    :pswitch_2
    new-instance v0, Lz40;

    .line 70
    .line 71
    invoke-direct {v0}, Lz40;-><init>()V

    .line 72
    .line 73
    .line 74
    return-object v0

    .line 75
    :pswitch_3
    new-instance v0, Lbw;

    .line 76
    .line 77
    invoke-direct {v0}, Lbw;-><init>()V

    .line 78
    .line 79
    .line 80
    return-object v0

    .line 81
    :pswitch_4
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 82
    .line 83
    .line 84
    iget-object v0, v1, Lh90;->f:Ld72;

    .line 85
    .line 86
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 87
    .line 88
    .line 89
    move-result-object v0

    .line 90
    check-cast v0, Lbx2;

    .line 91
    .line 92
    iget-object v1, v1, Lh90;->x:Ld72;

    .line 93
    .line 94
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 95
    .line 96
    .line 97
    move-result-object v1

    .line 98
    check-cast v1, Lhq;

    .line 99
    .line 100
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 101
    .line 102
    .line 103
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 104
    .line 105
    .line 106
    new-instance v0, Lfu;

    .line 107
    .line 108
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 109
    .line 110
    .line 111
    return-object v0

    .line 112
    :pswitch_5
    new-instance v0, Lcp;

    .line 113
    .line 114
    iget-object v2, v1, Lh90;->f:Ld72;

    .line 115
    .line 116
    invoke-interface {v2}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 117
    .line 118
    .line 119
    move-result-object v2

    .line 120
    check-cast v2, Lbx2;

    .line 121
    .line 122
    iget-object v3, v1, Lh90;->p:Ld72;

    .line 123
    .line 124
    invoke-interface {v3}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 125
    .line 126
    .line 127
    move-result-object v3

    .line 128
    check-cast v3, Laq;

    .line 129
    .line 130
    iget-object v1, v1, Lh90;->t:Ld72;

    .line 131
    .line 132
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 133
    .line 134
    .line 135
    move-result-object v1

    .line 136
    check-cast v1, Lnf2;

    .line 137
    .line 138
    invoke-direct {v0, v2, v3, v1}, Lcp;-><init>(Lbx2;Laq;Lnf2;)V

    .line 139
    .line 140
    .line 141
    return-object v0

    .line 142
    :pswitch_6
    new-instance v0, Lmc;

    .line 143
    .line 144
    iget-object v2, v1, Lh90;->f:Ld72;

    .line 145
    .line 146
    invoke-interface {v2}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 147
    .line 148
    .line 149
    move-result-object v2

    .line 150
    check-cast v2, Lbx2;

    .line 151
    .line 152
    iget-object v3, v1, Lh90;->e:Ld72;

    .line 153
    .line 154
    invoke-interface {v3}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 155
    .line 156
    .line 157
    move-result-object v3

    .line 158
    check-cast v3, Ldu;

    .line 159
    .line 160
    iget-object v1, v1, Lh90;->d:Ld72;

    .line 161
    .line 162
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 163
    .line 164
    .line 165
    move-result-object v1

    .line 166
    check-cast v1, Lzg1;

    .line 167
    .line 168
    invoke-direct {v0, v2, v3, v1}, Lmc;-><init>(Lbx2;Ldu;Lzg1;)V

    .line 169
    .line 170
    .line 171
    return-object v0

    .line 172
    :pswitch_7
    invoke-virtual {v1}, Lh90;->a()Landroid/content/Context;

    .line 173
    .line 174
    .line 175
    move-result-object v0

    .line 176
    const-string v1, "device_policy"

    .line 177
    .line 178
    invoke-virtual {v0, v1}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 179
    .line 180
    .line 181
    move-result-object v0

    .line 182
    new-instance v1, Lg5;

    .line 183
    .line 184
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 185
    .line 186
    .line 187
    check-cast v0, Landroid/app/admin/DevicePolicyManager;

    .line 188
    .line 189
    invoke-direct {v1, v0}, Lg5;-><init>(Landroid/app/admin/DevicePolicyManager;)V

    .line 190
    .line 191
    .line 192
    return-object v1

    .line 193
    :pswitch_8
    new-instance v0, Leq;

    .line 194
    .line 195
    iget-object v2, v1, Lh90;->a:Lnu0;

    .line 196
    .line 197
    iget-object v2, v2, Lnu0;->X:Ljava/lang/Object;

    .line 198
    .line 199
    check-cast v2, Lut;

    .line 200
    .line 201
    iget-object v2, v2, Lut;->d:Ltt;

    .line 202
    .line 203
    iget-object v1, v1, Lh90;->f:Ld72;

    .line 204
    .line 205
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 206
    .line 207
    .line 208
    move-result-object v1

    .line 209
    check-cast v1, Lbx2;

    .line 210
    .line 211
    invoke-direct {v0, v2, v1}, Leq;-><init>(Ltt;Lbx2;)V

    .line 212
    .line 213
    .line 214
    return-object v0

    .line 215
    :pswitch_9
    iget-object v0, v1, Lh90;->a:Lnu0;

    .line 216
    .line 217
    new-instance v0, Lnq2;

    .line 218
    .line 219
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 220
    .line 221
    .line 222
    return-object v0

    .line 223
    :pswitch_a
    new-instance v0, Laq;

    .line 224
    .line 225
    iget-object v2, v1, Lh90;->j:Ld72;

    .line 226
    .line 227
    invoke-interface {v2}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 228
    .line 229
    .line 230
    move-result-object v2

    .line 231
    check-cast v2, Lzp;

    .line 232
    .line 233
    iget-object v1, v1, Lh90;->o:Ld72;

    .line 234
    .line 235
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 236
    .line 237
    .line 238
    move-result-object v1

    .line 239
    check-cast v1, Lnq2;

    .line 240
    .line 241
    invoke-direct {v0, v2, v1}, Laq;-><init>(Lzp;Lnq2;)V

    .line 242
    .line 243
    .line 244
    return-object v0

    .line 245
    :pswitch_b
    new-instance v0, Lnf2;

    .line 246
    .line 247
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 248
    .line 249
    .line 250
    iget-object v2, v1, Lh90;->a:Lnu0;

    .line 251
    .line 252
    new-instance v5, Lpv;

    .line 253
    .line 254
    new-instance v6, Lmj3;

    .line 255
    .line 256
    iget-object v7, v1, Lh90;->g:Ld72;

    .line 257
    .line 258
    iget-object v8, v1, Lh90;->f:Ld72;

    .line 259
    .line 260
    invoke-interface {v8}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 261
    .line 262
    .line 263
    move-result-object v8

    .line 264
    check-cast v8, Lbx2;

    .line 265
    .line 266
    invoke-direct {v6, v7, v8}, Lmj3;-><init>(Ljavax/inject/Provider;Lbx2;)V

    .line 267
    .line 268
    .line 269
    iget-object v7, v1, Lh90;->j:Ld72;

    .line 270
    .line 271
    invoke-interface {v7}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 272
    .line 273
    .line 274
    move-result-object v7

    .line 275
    check-cast v7, Lzp;

    .line 276
    .line 277
    iget-object v8, v1, Lh90;->m:Ld72;

    .line 278
    .line 279
    invoke-interface {v8}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 280
    .line 281
    .line 282
    move-result-object v8

    .line 283
    check-cast v8, Lvp;

    .line 284
    .line 285
    iget-object v9, v1, Lh90;->p:Ld72;

    .line 286
    .line 287
    invoke-interface {v9}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 288
    .line 289
    .line 290
    move-result-object v9

    .line 291
    check-cast v9, Laq;

    .line 292
    .line 293
    iget-object v10, v1, Lh90;->q:Ld72;

    .line 294
    .line 295
    invoke-interface {v10}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 296
    .line 297
    .line 298
    move-result-object v10

    .line 299
    check-cast v10, Leq;

    .line 300
    .line 301
    iget-object v11, v1, Lh90;->i:Ld72;

    .line 302
    .line 303
    invoke-interface {v11}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 304
    .line 305
    .line 306
    move-result-object v11

    .line 307
    check-cast v11, Leu2;

    .line 308
    .line 309
    iget-object v12, v2, Lnu0;->X:Ljava/lang/Object;

    .line 310
    .line 311
    check-cast v12, Lut;

    .line 312
    .line 313
    iget-object v12, v12, Lut;->d:Ltt;

    .line 314
    .line 315
    iget-object v13, v1, Lh90;->f:Ld72;

    .line 316
    .line 317
    invoke-interface {v13}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 318
    .line 319
    .line 320
    move-result-object v13

    .line 321
    check-cast v13, Lbx2;

    .line 322
    .line 323
    invoke-direct/range {v5 .. v13}, Lpv;-><init>(Lmj3;Lzp;Lvp;Laq;Leq;Leu2;Ltt;Lbx2;)V

    .line 324
    .line 325
    .line 326
    iget-object v6, v1, Lh90;->m:Ld72;

    .line 327
    .line 328
    invoke-interface {v6}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 329
    .line 330
    .line 331
    move-result-object v6

    .line 332
    check-cast v6, Lvp;

    .line 333
    .line 334
    move-object v7, v5

    .line 335
    move-object v5, v6

    .line 336
    new-instance v6, Lpe;

    .line 337
    .line 338
    iget-object v8, v1, Lh90;->g:Ld72;

    .line 339
    .line 340
    iget-object v9, v1, Lh90;->f:Ld72;

    .line 341
    .line 342
    invoke-interface {v9}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 343
    .line 344
    .line 345
    move-result-object v9

    .line 346
    check-cast v9, Lbx2;

    .line 347
    .line 348
    iget-object v10, v1, Lh90;->d:Ld72;

    .line 349
    .line 350
    invoke-interface {v10}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 351
    .line 352
    .line 353
    move-result-object v10

    .line 354
    check-cast v10, Lzg1;

    .line 355
    .line 356
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 357
    .line 358
    .line 359
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 360
    .line 361
    .line 362
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 363
    .line 364
    .line 365
    invoke-direct {v6}, Ljava/lang/Object;-><init>()V

    .line 366
    .line 367
    .line 368
    iput-object v8, v6, Lpe;->W:Ljava/lang/Object;

    .line 369
    .line 370
    iput-object v9, v6, Lpe;->X:Ljava/lang/Object;

    .line 371
    .line 372
    iput-object v10, v6, Lpe;->Y:Ljava/lang/Object;

    .line 373
    .line 374
    new-instance v8, Lmn;

    .line 375
    .line 376
    invoke-direct {v8, v6, v4, v3}, Lmn;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 377
    .line 378
    .line 379
    new-instance v3, Lbn;

    .line 380
    .line 381
    const/4 v4, -0x2

    .line 382
    sget-object v9, Lyk;->W:Lyk;

    .line 383
    .line 384
    sget-object v10, Ltk0;->W:Ltk0;

    .line 385
    .line 386
    invoke-direct {v3, v8, v10, v4, v9}, Lbn;-><init>(Lkotlin/jvm/functions/Function2;Lg70;ILyk;)V

    .line 387
    .line 388
    .line 389
    iput-object v3, v6, Lpe;->Z:Ljava/lang/Object;

    .line 390
    .line 391
    iget-object v3, v1, Lh90;->i:Ld72;

    .line 392
    .line 393
    invoke-interface {v3}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 394
    .line 395
    .line 396
    move-result-object v3

    .line 397
    check-cast v3, Leu2;

    .line 398
    .line 399
    iget-object v4, v1, Lh90;->r:Ld72;

    .line 400
    .line 401
    invoke-interface {v4}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 402
    .line 403
    .line 404
    move-result-object v4

    .line 405
    move-object v8, v4

    .line 406
    check-cast v8, Lg5;

    .line 407
    .line 408
    iget-object v4, v1, Lh90;->s:Ld72;

    .line 409
    .line 410
    invoke-interface {v4}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 411
    .line 412
    .line 413
    move-result-object v4

    .line 414
    move-object v9, v4

    .line 415
    check-cast v9, Lmc;

    .line 416
    .line 417
    iget-object v2, v2, Lnu0;->X:Ljava/lang/Object;

    .line 418
    .line 419
    check-cast v2, Lut;

    .line 420
    .line 421
    iget-object v10, v2, Lut;->d:Ltt;

    .line 422
    .line 423
    iget-object v1, v1, Lh90;->f:Ld72;

    .line 424
    .line 425
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 426
    .line 427
    .line 428
    move-result-object v1

    .line 429
    move-object v11, v1

    .line 430
    check-cast v11, Lbx2;

    .line 431
    .line 432
    move-object v4, v7

    .line 433
    move-object v7, v3

    .line 434
    move-object v3, v0

    .line 435
    invoke-direct/range {v3 .. v11}, Lnf2;-><init>(Lpv;Lvp;Lpe;Leu2;Lg5;Lmc;Ltt;Lbx2;)V

    .line 436
    .line 437
    .line 438
    return-object v3

    .line 439
    :pswitch_c
    new-instance v4, Ltp;

    .line 440
    .line 441
    iget-object v0, v1, Lh90;->h:Ld72;

    .line 442
    .line 443
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 444
    .line 445
    .line 446
    move-result-object v0

    .line 447
    move-object v5, v0

    .line 448
    check-cast v5, Lc22;

    .line 449
    .line 450
    iget-object v0, v1, Lh90;->t:Ld72;

    .line 451
    .line 452
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 453
    .line 454
    .line 455
    move-result-object v0

    .line 456
    move-object v6, v0

    .line 457
    check-cast v6, Lnf2;

    .line 458
    .line 459
    iget-object v0, v1, Lh90;->u:Ld72;

    .line 460
    .line 461
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 462
    .line 463
    .line 464
    move-result-object v0

    .line 465
    move-object v7, v0

    .line 466
    check-cast v7, Lcp;

    .line 467
    .line 468
    iget-object v0, v1, Lh90;->m:Ld72;

    .line 469
    .line 470
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 471
    .line 472
    .line 473
    move-result-object v0

    .line 474
    move-object v8, v0

    .line 475
    check-cast v8, Lvp;

    .line 476
    .line 477
    iget-object v0, v1, Lh90;->q:Ld72;

    .line 478
    .line 479
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 480
    .line 481
    .line 482
    move-result-object v0

    .line 483
    move-object v9, v0

    .line 484
    check-cast v9, Leq;

    .line 485
    .line 486
    iget-object v0, v1, Lh90;->a:Lnu0;

    .line 487
    .line 488
    iget-object v0, v0, Lnu0;->X:Ljava/lang/Object;

    .line 489
    .line 490
    check-cast v0, Lut;

    .line 491
    .line 492
    iget-object v10, v0, Lut;->e:Lvt;

    .line 493
    .line 494
    iget-object v0, v1, Lh90;->f:Ld72;

    .line 495
    .line 496
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 497
    .line 498
    .line 499
    move-result-object v0

    .line 500
    move-object v11, v0

    .line 501
    check-cast v11, Lbx2;

    .line 502
    .line 503
    invoke-direct/range {v4 .. v11}, Ltp;-><init>(Lc22;Lnf2;Lcp;Lvp;Leq;Lvt;Lbx2;)V

    .line 504
    .line 505
    .line 506
    return-object v4

    .line 507
    :pswitch_d
    invoke-virtual {v1}, Lh90;->a()Landroid/content/Context;

    .line 508
    .line 509
    .line 510
    move-result-object v0

    .line 511
    new-instance v1, Lyr;

    .line 512
    .line 513
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 514
    .line 515
    .line 516
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 517
    .line 518
    const/16 v5, 0x23

    .line 519
    .line 520
    if-lt v2, v5, :cond_0

    .line 521
    .line 522
    new-instance v2, Lco;

    .line 523
    .line 524
    invoke-direct {v2, v0}, Lco;-><init>(Landroid/content/Context;)V

    .line 525
    .line 526
    .line 527
    iput-object v2, v1, Lyr;->b:Lco;

    .line 528
    .line 529
    :cond_0
    :try_start_0
    invoke-virtual {v0}, Landroid/content/Context;->getPackageManager()Landroid/content/pm/PackageManager;

    .line 530
    .line 531
    .line 532
    move-result-object v2

    .line 533
    invoke-virtual {v0}, Landroid/content/Context;->getPackageName()Ljava/lang/String;

    .line 534
    .line 535
    .line 536
    move-result-object v5

    .line 537
    const/16 v6, 0x84

    .line 538
    .line 539
    invoke-virtual {v2, v5, v6}, Landroid/content/pm/PackageManager;->getPackageInfo(Ljava/lang/String;I)Landroid/content/pm/PackageInfo;

    .line 540
    .line 541
    .line 542
    move-result-object v2
    :try_end_0
    .catch Landroid/content/pm/PackageManager$NameNotFoundException; {:try_start_0 .. :try_end_0} :catch_1

    .line 543
    iget-object v2, v2, Landroid/content/pm/PackageInfo;->services:[Landroid/content/pm/ServiceInfo;

    .line 544
    .line 545
    if-eqz v2, :cond_4

    .line 546
    .line 547
    array-length v5, v2

    .line 548
    move-object v6, v4

    .line 549
    :goto_0
    if-ge v3, v5, :cond_3

    .line 550
    .line 551
    aget-object v7, v2, v3

    .line 552
    .line 553
    iget-object v7, v7, Landroid/content/pm/ServiceInfo;->metaData:Landroid/os/Bundle;

    .line 554
    .line 555
    if-eqz v7, :cond_2

    .line 556
    .line 557
    const-string v8, "androidx.camera.featurecombinationquery.PLAY_SERVICES_IMPL_PROVIDER_KEY"

    .line 558
    .line 559
    invoke-virtual {v7, v8}, Landroid/os/BaseBundle;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 560
    .line 561
    .line 562
    move-result-object v7

    .line 563
    if-eqz v7, :cond_2

    .line 564
    .line 565
    if-nez v6, :cond_1

    .line 566
    .line 567
    move-object v6, v7

    .line 568
    goto :goto_1

    .line 569
    :cond_1
    const-string v0, "Multiple Play Services CameraDeviceSetupCompat implementations found in the manifest."

    .line 570
    .line 571
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 572
    .line 573
    .line 574
    return-object v4

    .line 575
    :cond_2
    :goto_1
    add-int/lit8 v3, v3, 0x1

    .line 576
    .line 577
    goto :goto_0

    .line 578
    :cond_3
    if-eqz v6, :cond_4

    .line 579
    .line 580
    :try_start_1
    invoke-static {v6}, Ljava/lang/Class;->forName(Ljava/lang/String;)Ljava/lang/Class;

    .line 581
    .line 582
    .line 583
    move-result-object v2

    .line 584
    const-class v3, Landroid/content/Context;

    .line 585
    .line 586
    filled-new-array {v3}, [Ljava/lang/Class;

    .line 587
    .line 588
    .line 589
    move-result-object v3

    .line 590
    invoke-virtual {v2, v3}, Ljava/lang/Class;->getConstructor([Ljava/lang/Class;)Ljava/lang/reflect/Constructor;

    .line 591
    .line 592
    .line 593
    move-result-object v2

    .line 594
    filled-new-array {v0}, [Ljava/lang/Object;

    .line 595
    .line 596
    .line 597
    move-result-object v0

    .line 598
    invoke-virtual {v2, v0}, Ljava/lang/reflect/Constructor;->newInstance([Ljava/lang/Object;)Ljava/lang/Object;

    .line 599
    .line 600
    .line 601
    move-result-object v0

    .line 602
    move-object v4, v0

    .line 603
    check-cast v4, Lco;
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 604
    .line 605
    goto :goto_2

    .line 606
    :catch_0
    move-exception v0

    .line 607
    new-instance v1, Ljava/lang/IllegalStateException;

    .line 608
    .line 609
    const-string v2, "Failed to instantiate Play Services CameraDeviceSetupCompat implementation"

    .line 610
    .line 611
    invoke-direct {v1, v2, v0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 612
    .line 613
    .line 614
    throw v1

    .line 615
    :catch_1
    :cond_4
    :goto_2
    iput-object v4, v1, Lyr;->a:Lco;

    .line 616
    .line 617
    return-object v1

    .line 618
    :pswitch_e
    new-instance v0, Lvp;

    .line 619
    .line 620
    iget-object v1, v1, Lh90;->l:Leo2;

    .line 621
    .line 622
    invoke-direct {v0, v1}, Lvp;-><init>(Leo2;)V

    .line 623
    .line 624
    .line 625
    return-object v0

    .line 626
    :pswitch_f
    invoke-virtual {v1}, Lh90;->a()Landroid/content/Context;

    .line 627
    .line 628
    .line 629
    move-result-object v0

    .line 630
    invoke-virtual {v0}, Landroid/content/Context;->getPackageManager()Landroid/content/pm/PackageManager;

    .line 631
    .line 632
    .line 633
    move-result-object v0

    .line 634
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 635
    .line 636
    .line 637
    return-object v0

    .line 638
    :pswitch_10
    new-instance v0, Leu2;

    .line 639
    .line 640
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 641
    .line 642
    .line 643
    return-object v0

    .line 644
    :pswitch_11
    new-instance v0, Lc22;

    .line 645
    .line 646
    invoke-virtual {v1}, Lh90;->a()Landroid/content/Context;

    .line 647
    .line 648
    .line 649
    move-result-object v1

    .line 650
    invoke-direct {v0, v1}, Lc22;-><init>(Landroid/content/Context;)V

    .line 651
    .line 652
    .line 653
    return-object v0

    .line 654
    :pswitch_12
    new-instance v0, Lzp;

    .line 655
    .line 656
    invoke-virtual {v1}, Lh90;->a()Landroid/content/Context;

    .line 657
    .line 658
    .line 659
    move-result-object v2

    .line 660
    iget-object v3, v1, Lh90;->f:Ld72;

    .line 661
    .line 662
    invoke-interface {v3}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 663
    .line 664
    .line 665
    move-result-object v3

    .line 666
    check-cast v3, Lbx2;

    .line 667
    .line 668
    iget-object v4, v1, Lh90;->h:Ld72;

    .line 669
    .line 670
    invoke-interface {v4}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 671
    .line 672
    .line 673
    move-result-object v4

    .line 674
    check-cast v4, Lc22;

    .line 675
    .line 676
    iget-object v1, v1, Lh90;->i:Ld72;

    .line 677
    .line 678
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 679
    .line 680
    .line 681
    move-result-object v1

    .line 682
    check-cast v1, Leu2;

    .line 683
    .line 684
    invoke-direct {v0, v2, v3, v4, v1}, Lzp;-><init>(Landroid/content/Context;Lbx2;Lc22;Leu2;)V

    .line 685
    .line 686
    .line 687
    return-object v0

    .line 688
    :pswitch_13
    invoke-virtual {v1}, Lh90;->a()Landroid/content/Context;

    .line 689
    .line 690
    .line 691
    move-result-object v0

    .line 692
    const-string v1, "camera"

    .line 693
    .line 694
    invoke-virtual {v0, v1}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 695
    .line 696
    .line 697
    move-result-object v0

    .line 698
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 699
    .line 700
    .line 701
    check-cast v0, Landroid/hardware/camera2/CameraManager;

    .line 702
    .line 703
    return-object v0

    .line 704
    :pswitch_14
    new-instance v0, Lzo;

    .line 705
    .line 706
    iget-object v2, v1, Lh90;->g:Ld72;

    .line 707
    .line 708
    iget-object v3, v1, Lh90;->j:Ld72;

    .line 709
    .line 710
    invoke-interface {v3}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 711
    .line 712
    .line 713
    move-result-object v3

    .line 714
    check-cast v3, Lzp;

    .line 715
    .line 716
    iget-object v4, v1, Lh90;->f:Ld72;

    .line 717
    .line 718
    invoke-interface {v4}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 719
    .line 720
    .line 721
    move-result-object v4

    .line 722
    check-cast v4, Lbx2;

    .line 723
    .line 724
    invoke-virtual {v1}, Lh90;->a()Landroid/content/Context;

    .line 725
    .line 726
    .line 727
    move-result-object v5

    .line 728
    iget-object v6, v1, Lh90;->k:Ld72;

    .line 729
    .line 730
    invoke-interface {v6}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 731
    .line 732
    .line 733
    move-result-object v6

    .line 734
    check-cast v6, Landroid/content/pm/PackageManager;

    .line 735
    .line 736
    iget-object v7, v1, Lh90;->m:Ld72;

    .line 737
    .line 738
    invoke-interface {v7}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 739
    .line 740
    .line 741
    move-result-object v7

    .line 742
    check-cast v7, Lvp;

    .line 743
    .line 744
    iget-object v8, v1, Lh90;->n:Ld72;

    .line 745
    .line 746
    iget-object v9, v1, Lh90;->e:Ld72;

    .line 747
    .line 748
    invoke-interface {v9}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 749
    .line 750
    .line 751
    move-result-object v9

    .line 752
    check-cast v9, Ldu;

    .line 753
    .line 754
    iget-object v1, v1, Lh90;->d:Ld72;

    .line 755
    .line 756
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 757
    .line 758
    .line 759
    move-result-object v1

    .line 760
    move-object v10, v1

    .line 761
    check-cast v10, Lzg1;

    .line 762
    .line 763
    move-object v1, v0

    .line 764
    invoke-direct/range {v1 .. v10}, Lzo;-><init>(Ljavax/inject/Provider;Lzp;Lbx2;Landroid/content/Context;Landroid/content/pm/PackageManager;Lvp;Ljavax/inject/Provider;Ldu;Lzg1;)V

    .line 765
    .line 766
    .line 767
    return-object v1

    .line 768
    :pswitch_15
    iget-object v0, v1, Lh90;->b:Lk4;

    .line 769
    .line 770
    iget-object v3, v1, Lh90;->e:Ld72;

    .line 771
    .line 772
    invoke-interface {v3}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 773
    .line 774
    .line 775
    move-result-object v3

    .line 776
    check-cast v3, Ldu;

    .line 777
    .line 778
    iget-object v1, v1, Lh90;->d:Ld72;

    .line 779
    .line 780
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 781
    .line 782
    .line 783
    move-result-object v1

    .line 784
    check-cast v1, Lzg1;

    .line 785
    .line 786
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 787
    .line 788
    .line 789
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 790
    .line 791
    .line 792
    new-instance v4, Ljava/util/ArrayList;

    .line 793
    .line 794
    invoke-direct {v4}, Ljava/util/ArrayList;-><init>()V

    .line 795
    .line 796
    .line 797
    sget-object v5, Ll6;->b:Ljava/util/concurrent/ThreadFactory;

    .line 798
    .line 799
    const-string v6, "CXCP-IO-"

    .line 800
    .line 801
    invoke-static {v5, v6}, Ll6;->b(Ljava/util/concurrent/ThreadFactory;Ljava/lang/String;)Lj6;

    .line 802
    .line 803
    .line 804
    move-result-object v6

    .line 805
    new-instance v7, Li6;

    .line 806
    .line 807
    const/4 v8, -0x1

    .line 808
    invoke-direct {v7, v8, v6}, Li6;-><init>(ILj6;)V

    .line 809
    .line 810
    .line 811
    const/16 v6, 0x8

    .line 812
    .line 813
    invoke-static {v7, v6}, Ll6;->a(Li6;I)Ljava/util/concurrent/ScheduledExecutorService;

    .line 814
    .line 815
    .line 816
    move-result-object v12

    .line 817
    invoke-virtual {v4, v12}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 818
    .line 819
    .line 820
    invoke-static {v12}, Ll04;->b(Ljava/util/concurrent/Executor;)Li70;

    .line 821
    .line 822
    .line 823
    move-result-object v13

    .line 824
    const-string v6, "CXCP-BG-"

    .line 825
    .line 826
    invoke-static {v5, v6}, Ll6;->b(Ljava/util/concurrent/ThreadFactory;Ljava/lang/String;)Lj6;

    .line 827
    .line 828
    .line 829
    move-result-object v6

    .line 830
    new-instance v7, Li6;

    .line 831
    .line 832
    invoke-direct {v7, v8, v6}, Li6;-><init>(ILj6;)V

    .line 833
    .line 834
    .line 835
    const/4 v6, 0x4

    .line 836
    invoke-static {v7, v6}, Ll6;->a(Li6;I)Ljava/util/concurrent/ScheduledExecutorService;

    .line 837
    .line 838
    .line 839
    move-result-object v14

    .line 840
    invoke-virtual {v4, v14}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 841
    .line 842
    .line 843
    invoke-static {v14}, Ll04;->b(Ljava/util/concurrent/Executor;)Li70;

    .line 844
    .line 845
    .line 846
    move-result-object v15

    .line 847
    const-string v6, "CXCP-"

    .line 848
    .line 849
    invoke-static {v5, v6}, Ll6;->b(Ljava/util/concurrent/ThreadFactory;Ljava/lang/String;)Lj6;

    .line 850
    .line 851
    .line 852
    move-result-object v5

    .line 853
    new-instance v6, Li6;

    .line 854
    .line 855
    const/4 v7, -0x3

    .line 856
    invoke-direct {v6, v7, v5}, Li6;-><init>(ILj6;)V

    .line 857
    .line 858
    .line 859
    iget v5, v0, Lk4;->W:I

    .line 860
    .line 861
    invoke-static {v6, v5}, Ll6;->a(Li6;I)Ljava/util/concurrent/ScheduledExecutorService;

    .line 862
    .line 863
    .line 864
    move-result-object v5

    .line 865
    invoke-virtual {v4, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 866
    .line 867
    .line 868
    invoke-static {v5}, Ll04;->b(Ljava/util/concurrent/Executor;)Li70;

    .line 869
    .line 870
    .line 871
    move-result-object v6

    .line 872
    new-instance v7, Lnc0;

    .line 873
    .line 874
    const/4 v8, 0x1

    .line 875
    invoke-direct {v7, v4, v8}, Lnc0;-><init>(Ljava/util/ArrayList;B)V

    .line 876
    .line 877
    .line 878
    sget-object v4, Lbu;->Y:Lbu;

    .line 879
    .line 880
    invoke-virtual {v3, v4, v7}, Ldu;->a(Lbu;Ljava/lang/Runnable;)V

    .line 881
    .line 882
    .line 883
    new-instance v4, Lh32;

    .line 884
    .line 885
    invoke-direct {v4, v0, v3}, Lh32;-><init>(Lk4;Ldu;)V

    .line 886
    .line 887
    .line 888
    new-instance v7, Lca3;

    .line 889
    .line 890
    invoke-direct {v7, v0, v3, v8}, Lca3;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 891
    .line 892
    .line 893
    new-instance v0, Lir2;

    .line 894
    .line 895
    invoke-direct {v0, v1}, Lbh1;-><init>(Lzg1;)V

    .line 896
    .line 897
    .line 898
    invoke-static {v0, v6}, Lqy3;->e(Le70;Lg70;)Lg70;

    .line 899
    .line 900
    .line 901
    move-result-object v0

    .line 902
    new-instance v8, Ll70;

    .line 903
    .line 904
    const-string v9, "CXCP"

    .line 905
    .line 906
    invoke-direct {v8, v9}, Ll70;-><init>(Ljava/lang/String;)V

    .line 907
    .line 908
    .line 909
    invoke-interface {v0, v8}, Lg70;->E(Lg70;)Lg70;

    .line 910
    .line 911
    .line 912
    move-result-object v0

    .line 913
    invoke-static {v0}, Lyy3;->a(Lg70;)Ln60;

    .line 914
    .line 915
    .line 916
    move-result-object v10

    .line 917
    new-instance v0, Lir2;

    .line 918
    .line 919
    invoke-direct {v0, v1}, Lbh1;-><init>(Lzg1;)V

    .line 920
    .line 921
    .line 922
    new-instance v1, Ll70;

    .line 923
    .line 924
    const-string v8, "CXCP-Dispatch"

    .line 925
    .line 926
    invoke-direct {v1, v8}, Ll70;-><init>(Ljava/lang/String;)V

    .line 927
    .line 928
    .line 929
    invoke-static {v0, v1}, Lqy3;->e(Le70;Lg70;)Lg70;

    .line 930
    .line 931
    .line 932
    move-result-object v0

    .line 933
    invoke-static {v0}, Lyy3;->a(Lg70;)Ln60;

    .line 934
    .line 935
    .line 936
    move-result-object v11

    .line 937
    new-instance v0, Lsu2;

    .line 938
    .line 939
    invoke-direct {v0, v10, v11, v2}, Lsu2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 940
    .line 941
    .line 942
    sget-object v1, Lbu;->X:Lbu;

    .line 943
    .line 944
    invoke-virtual {v3, v1, v0}, Ldu;->a(Lbu;Ljava/lang/Runnable;)V

    .line 945
    .line 946
    .line 947
    new-instance v9, Lbx2;

    .line 948
    .line 949
    move-object/from16 v18, v4

    .line 950
    .line 951
    move-object/from16 v16, v5

    .line 952
    .line 953
    move-object/from16 v17, v6

    .line 954
    .line 955
    move-object/from16 v19, v7

    .line 956
    .line 957
    invoke-direct/range {v9 .. v19}, Lbx2;-><init>(Ln60;Ln60;Ljava/util/concurrent/ScheduledExecutorService;Li70;Ljava/util/concurrent/ScheduledExecutorService;Li70;Ljava/util/concurrent/ScheduledExecutorService;Li70;Lh32;Lca3;)V

    .line 958
    .line 959
    .line 960
    return-object v9

    .line 961
    :pswitch_16
    new-instance v0, Lkn;

    .line 962
    .line 963
    iget-object v3, v1, Lh90;->f:Ld72;

    .line 964
    .line 965
    invoke-interface {v3}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 966
    .line 967
    .line 968
    move-result-object v3

    .line 969
    check-cast v3, Lbx2;

    .line 970
    .line 971
    iget-object v4, v1, Lh90;->l:Leo2;

    .line 972
    .line 973
    invoke-virtual {v4}, Leo2;->get()Ljava/lang/Object;

    .line 974
    .line 975
    .line 976
    move-result-object v4

    .line 977
    check-cast v4, Lzo;

    .line 978
    .line 979
    iget-object v5, v1, Lh90;->j:Ld72;

    .line 980
    .line 981
    invoke-interface {v5}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 982
    .line 983
    .line 984
    move-result-object v5

    .line 985
    check-cast v5, Lzp;

    .line 986
    .line 987
    iget-object v6, v1, Lh90;->v:Ld72;

    .line 988
    .line 989
    invoke-interface {v6}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 990
    .line 991
    .line 992
    move-result-object v6

    .line 993
    check-cast v6, Ltp;

    .line 994
    .line 995
    move-object v7, v3

    .line 996
    move-object v3, v5

    .line 997
    new-instance v5, Lnu0;

    .line 998
    .line 999
    invoke-direct {v5, v1, v2}, Lnu0;-><init>(Ljava/lang/Object;B)V

    .line 1000
    .line 1001
    .line 1002
    move-object v2, v4

    .line 1003
    move-object v4, v6

    .line 1004
    invoke-virtual {v1}, Lh90;->a()Landroid/content/Context;

    .line 1005
    .line 1006
    .line 1007
    move-result-object v6

    .line 1008
    move-object v1, v7

    .line 1009
    invoke-direct/range {v0 .. v6}, Lkn;-><init>(Lbx2;Lzo;Lzp;Ltp;Lnu0;Landroid/content/Context;)V

    .line 1010
    .line 1011
    .line 1012
    return-object v0

    .line 1013
    :pswitch_17
    iget-object v0, v1, Lh90;->a:Lnu0;

    .line 1014
    .line 1015
    iget-object v0, v0, Lnu0;->X:Ljava/lang/Object;

    .line 1016
    .line 1017
    check-cast v0, Lut;

    .line 1018
    .line 1019
    iget-object v2, v1, Lh90;->w:Lg90;

    .line 1020
    .line 1021
    invoke-virtual {v1}, Lh90;->a()Landroid/content/Context;

    .line 1022
    .line 1023
    .line 1024
    move-result-object v8

    .line 1025
    iget-object v3, v1, Lh90;->f:Ld72;

    .line 1026
    .line 1027
    invoke-interface {v3}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1028
    .line 1029
    .line 1030
    move-result-object v3

    .line 1031
    move-object v9, v3

    .line 1032
    check-cast v9, Lbx2;

    .line 1033
    .line 1034
    iget-object v1, v1, Lh90;->e:Ld72;

    .line 1035
    .line 1036
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1037
    .line 1038
    .line 1039
    move-result-object v1

    .line 1040
    move-object v10, v1

    .line 1041
    check-cast v10, Ldu;

    .line 1042
    .line 1043
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1044
    .line 1045
    .line 1046
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1047
    .line 1048
    .line 1049
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1050
    .line 1051
    .line 1052
    iget-object v0, v0, Lut;->c:Lcg2;

    .line 1053
    .line 1054
    iget-object v0, v0, Lcg2;->X:Ljava/lang/Object;

    .line 1055
    .line 1056
    check-cast v0, Ljava/util/Map;

    .line 1057
    .line 1058
    const-string v1, "Initialize defaultCameraBackend"

    .line 1059
    .line 1060
    :try_start_2
    invoke-static {v1}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 1061
    .line 1062
    .line 1063
    invoke-virtual {v2}, Lg90;->get()Ljava/lang/Object;

    .line 1064
    .line 1065
    .line 1066
    move-result-object v1

    .line 1067
    check-cast v1, Lkn;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 1068
    .line 1069
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 1070
    .line 1071
    .line 1072
    new-instance v2, Lgq;

    .line 1073
    .line 1074
    const-string v6, "CXCP-Camera2"

    .line 1075
    .line 1076
    invoke-direct {v2, v6}, Lgq;-><init>(Ljava/lang/String;)V

    .line 1077
    .line 1078
    .line 1079
    invoke-interface {v0, v2}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 1080
    .line 1081
    .line 1082
    move-result v2

    .line 1083
    if-nez v2, :cond_7

    .line 1084
    .line 1085
    new-instance v2, Lgq;

    .line 1086
    .line 1087
    invoke-direct {v2, v6}, Lgq;-><init>(Ljava/lang/String;)V

    .line 1088
    .line 1089
    .line 1090
    new-instance v3, Leu;

    .line 1091
    .line 1092
    invoke-direct {v3, v1}, Leu;-><init>(Lkn;)V

    .line 1093
    .line 1094
    .line 1095
    invoke-interface {v0}, Ljava/util/Map;->isEmpty()Z

    .line 1096
    .line 1097
    .line 1098
    move-result v1

    .line 1099
    if-eqz v1, :cond_5

    .line 1100
    .line 1101
    invoke-static {v2, v3}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 1102
    .line 1103
    .line 1104
    move-result-object v0

    .line 1105
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1106
    .line 1107
    .line 1108
    move-object v7, v0

    .line 1109
    goto :goto_3

    .line 1110
    :cond_5
    new-instance v1, Ljava/util/LinkedHashMap;

    .line 1111
    .line 1112
    invoke-direct {v1, v0}, Ljava/util/LinkedHashMap;-><init>(Ljava/util/Map;)V

    .line 1113
    .line 1114
    .line 1115
    invoke-virtual {v1, v2, v3}, Ljava/util/AbstractMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 1116
    .line 1117
    .line 1118
    move-object v7, v1

    .line 1119
    :goto_3
    new-instance v0, Lgq;

    .line 1120
    .line 1121
    invoke-direct {v0, v6}, Lgq;-><init>(Ljava/lang/String;)V

    .line 1122
    .line 1123
    .line 1124
    invoke-interface {v7, v0}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 1125
    .line 1126
    .line 1127
    move-result v0

    .line 1128
    if-eqz v0, :cond_6

    .line 1129
    .line 1130
    new-instance v5, Lhq;

    .line 1131
    .line 1132
    invoke-direct/range {v5 .. v10}, Lhq;-><init>(Ljava/lang/String;Ljava/util/Map;Landroid/content/Context;Lbx2;Ldu;)V

    .line 1133
    .line 1134
    .line 1135
    return-object v5

    .line 1136
    :cond_6
    invoke-static {v6}, Lgq;->a(Ljava/lang/String;)Ljava/lang/String;

    .line 1137
    .line 1138
    .line 1139
    move-result-object v0

    .line 1140
    invoke-interface {v7}, Ljava/util/Map;->keySet()Ljava/util/Set;

    .line 1141
    .line 1142
    .line 1143
    move-result-object v1

    .line 1144
    const-string v2, "Failed to find "

    .line 1145
    .line 1146
    const-string v3, " in the list of available CameraPipe backends! Available values are "

    .line 1147
    .line 1148
    invoke-static {v2, v0, v3, v1}, Lkk;->i(Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)V

    .line 1149
    .line 1150
    .line 1151
    return-object v4

    .line 1152
    :cond_7
    invoke-static {v6}, Lgq;->a(Ljava/lang/String;)Ljava/lang/String;

    .line 1153
    .line 1154
    .line 1155
    move-result-object v0

    .line 1156
    const-string v1, "CameraBackendConfig#cameraBackends should not contain a backend with "

    .line 1157
    .line 1158
    const-string v2, ". Use CameraBackendConfig#internalBackend field instead."

    .line 1159
    .line 1160
    invoke-static {v1, v0, v2}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 1161
    .line 1162
    .line 1163
    move-result-object v0

    .line 1164
    invoke-static {v0}, Lyt2;->b(Ljava/lang/Object;)V

    .line 1165
    .line 1166
    .line 1167
    return-object v4

    .line 1168
    :catchall_0
    move-exception v0

    .line 1169
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 1170
    .line 1171
    .line 1172
    throw v0

    .line 1173
    :pswitch_18
    new-instance v0, Las;

    .line 1174
    .line 1175
    iget-object v1, v1, Lh90;->x:Ld72;

    .line 1176
    .line 1177
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1178
    .line 1179
    .line 1180
    move-result-object v1

    .line 1181
    check-cast v1, Lhq;

    .line 1182
    .line 1183
    invoke-direct {v0, v1}, Las;-><init>(Lhq;)V

    .line 1184
    .line 1185
    .line 1186
    return-object v0

    .line 1187
    :pswitch_19
    new-instance v0, Lbh1;

    .line 1188
    .line 1189
    invoke-direct {v0, v4}, Lbh1;-><init>(Lzg1;)V

    .line 1190
    .line 1191
    .line 1192
    return-object v0

    .line 1193
    :pswitch_1a
    new-instance v0, Ldu;

    .line 1194
    .line 1195
    iget-object v1, v1, Lh90;->d:Ld72;

    .line 1196
    .line 1197
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1198
    .line 1199
    .line 1200
    move-result-object v1

    .line 1201
    check-cast v1, Lzg1;

    .line 1202
    .line 1203
    invoke-direct {v0, v1}, Ldu;-><init>(Lzg1;)V

    .line 1204
    .line 1205
    .line 1206
    return-object v0

    .line 1207
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1a
        :pswitch_19
        :pswitch_18
        :pswitch_17
        :pswitch_16
        :pswitch_15
        :pswitch_14
        :pswitch_13
        :pswitch_12
        :pswitch_11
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

.method public final toString()Ljava/lang/String;
    .locals 2

    .line 1
    iget-byte v0, p0, Lg90;->W:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    invoke-super {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0

    .line 11
    :pswitch_0
    iget-byte p0, p0, Lg90;->X:B

    .line 12
    .line 13
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    filled-new-array {p0}, [Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    const/4 v0, 0x1

    .line 22
    invoke-static {p0, v0}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    const/4 v0, 0x0

    .line 27
    const-string v1, "Status: %d"

    .line 28
    .line 29
    invoke-static {v0, v1, p0}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    return-object p0

    .line 34
    nop

    .line 35
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_0
    .end packed-switch
.end method
