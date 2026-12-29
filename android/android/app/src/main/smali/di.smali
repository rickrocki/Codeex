.class public final Ldi;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lnx1;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lki;


# direct methods
.method public synthetic constructor <init>(Lki;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Ldi;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Ldi;->X:Lki;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final i(Ljava/lang/Object;)V
    .locals 9

    .line 1
    iget-byte v0, p0, Ldi;->W:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x2

    .line 5
    const v3, 0x7f0f0062

    .line 6
    .line 7
    .line 8
    const/4 v4, 0x1

    .line 9
    const/4 v5, 0x0

    .line 10
    iget-object p0, p0, Ldi;->X:Lki;

    .line 11
    .line 12
    packed-switch v0, :pswitch_data_0

    .line 13
    .line 14
    .line 15
    check-cast p1, Ljava/lang/Boolean;

    .line 16
    .line 17
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 18
    .line 19
    .line 20
    move-result p1

    .line 21
    if-eqz p1, :cond_1

    .line 22
    .line 23
    invoke-virtual {p0, v4}, Lki;->i(I)V

    .line 24
    .line 25
    .line 26
    invoke-virtual {p0}, Lki;->dismiss()V

    .line 27
    .line 28
    .line 29
    iget-object p0, p0, Lki;->X:Lyi;

    .line 30
    .line 31
    iget-object p1, p0, Lyi;->x:Lbu1;

    .line 32
    .line 33
    if-nez p1, :cond_0

    .line 34
    .line 35
    new-instance p1, Lbu1;

    .line 36
    .line 37
    invoke-direct {p1}, Landroidx/lifecycle/b;-><init>()V

    .line 38
    .line 39
    .line 40
    iput-object p1, p0, Lyi;->x:Lbu1;

    .line 41
    .line 42
    :cond_0
    sget-object p0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 43
    .line 44
    invoke-static {p1, p0}, Lyi;->f(Lbu1;Ljava/lang/Object;)V

    .line 45
    .line 46
    .line 47
    :cond_1
    return-void

    .line 48
    :pswitch_0
    check-cast p1, Ljava/lang/Boolean;

    .line 49
    .line 50
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 51
    .line 52
    .line 53
    move-result p1

    .line 54
    if-eqz p1, :cond_6

    .line 55
    .line 56
    invoke-virtual {p0}, Lki;->k()Z

    .line 57
    .line 58
    .line 59
    move-result p1

    .line 60
    if-eqz p1, :cond_2

    .line 61
    .line 62
    invoke-virtual {p0}, Lki;->m()V

    .line 63
    .line 64
    .line 65
    goto :goto_1

    .line 66
    :cond_2
    iget-object p1, p0, Lki;->X:Lyi;

    .line 67
    .line 68
    iget-object v0, p1, Lyi;->k:Ljava/lang/String;

    .line 69
    .line 70
    if-eqz v0, :cond_3

    .line 71
    .line 72
    move-object v5, v0

    .line 73
    goto :goto_0

    .line 74
    :cond_3
    iget-object p1, p1, Lyi;->f:Lsi;

    .line 75
    .line 76
    if-eqz p1, :cond_4

    .line 77
    .line 78
    iget-object v5, p1, Lsi;->d:Ljava/lang/String;

    .line 79
    .line 80
    if-nez v5, :cond_4

    .line 81
    .line 82
    const-string v5, ""

    .line 83
    .line 84
    :cond_4
    :goto_0
    if-nez v5, :cond_5

    .line 85
    .line 86
    invoke-virtual {p0, v3}, Landroidx/fragment/app/Fragment;->getString(I)Ljava/lang/String;

    .line 87
    .line 88
    .line 89
    move-result-object v5

    .line 90
    :cond_5
    const/16 p1, 0xd

    .line 91
    .line 92
    invoke-virtual {p0, p1, v5}, Lki;->n(ILjava/lang/CharSequence;)V

    .line 93
    .line 94
    .line 95
    invoke-virtual {p0, v2}, Lki;->i(I)V

    .line 96
    .line 97
    .line 98
    :goto_1
    iget-object p0, p0, Lki;->X:Lyi;

    .line 99
    .line 100
    invoke-virtual {p0, v1}, Lyi;->e(Z)V

    .line 101
    .line 102
    .line 103
    :cond_6
    return-void

    .line 104
    :pswitch_1
    check-cast p1, Ljava/lang/Boolean;

    .line 105
    .line 106
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 107
    .line 108
    .line 109
    move-result p1

    .line 110
    if-eqz p1, :cond_b

    .line 111
    .line 112
    invoke-virtual {p0}, Lki;->l()Z

    .line 113
    .line 114
    .line 115
    move-result p1

    .line 116
    if-eqz p1, :cond_7

    .line 117
    .line 118
    const p1, 0x7f0f0072

    .line 119
    .line 120
    .line 121
    invoke-virtual {p0, p1}, Landroidx/fragment/app/Fragment;->getString(I)Ljava/lang/String;

    .line 122
    .line 123
    .line 124
    move-result-object p1

    .line 125
    invoke-virtual {p0, p1}, Lki;->q(Ljava/lang/CharSequence;)V

    .line 126
    .line 127
    .line 128
    :cond_7
    iget-object p1, p0, Lki;->X:Lyi;

    .line 129
    .line 130
    iget-boolean v0, p1, Lyi;->n:Z

    .line 131
    .line 132
    if-nez v0, :cond_8

    .line 133
    .line 134
    const-string p1, "BiometricFragment"

    .line 135
    .line 136
    const-string v0, "Failure not sent to client. Client is not awaiting a result."

    .line 137
    .line 138
    invoke-static {p1, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 139
    .line 140
    .line 141
    goto :goto_2

    .line 142
    :cond_8
    iget-object p1, p1, Lyi;->d:Ljava/util/concurrent/Executor;

    .line 143
    .line 144
    if-nez p1, :cond_9

    .line 145
    .line 146
    new-instance p1, Lwi;

    .line 147
    .line 148
    invoke-direct {p1}, Lwi;-><init>()V

    .line 149
    .line 150
    .line 151
    :cond_9
    new-instance v0, Ln4;

    .line 152
    .line 153
    invoke-direct {v0, p0, v2}, Ln4;-><init>(Ljava/lang/Object;B)V

    .line 154
    .line 155
    .line 156
    invoke-interface {p1, v0}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 157
    .line 158
    .line 159
    :goto_2
    iget-object p0, p0, Lki;->X:Lyi;

    .line 160
    .line 161
    iget-object p1, p0, Lyi;->u:Lbu1;

    .line 162
    .line 163
    if-nez p1, :cond_a

    .line 164
    .line 165
    new-instance p1, Lbu1;

    .line 166
    .line 167
    invoke-direct {p1}, Landroidx/lifecycle/b;-><init>()V

    .line 168
    .line 169
    .line 170
    iput-object p1, p0, Lyi;->u:Lbu1;

    .line 171
    .line 172
    :cond_a
    sget-object p0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 173
    .line 174
    invoke-static {p1, p0}, Lyi;->f(Lbu1;Ljava/lang/Object;)V

    .line 175
    .line 176
    .line 177
    :cond_b
    return-void

    .line 178
    :pswitch_2
    check-cast p1, Ljava/lang/CharSequence;

    .line 179
    .line 180
    if-eqz p1, :cond_e

    .line 181
    .line 182
    invoke-virtual {p0}, Lki;->l()Z

    .line 183
    .line 184
    .line 185
    move-result v0

    .line 186
    if-eqz v0, :cond_c

    .line 187
    .line 188
    invoke-virtual {p0, p1}, Lki;->q(Ljava/lang/CharSequence;)V

    .line 189
    .line 190
    .line 191
    :cond_c
    iget-object p0, p0, Lki;->X:Lyi;

    .line 192
    .line 193
    iget-object p1, p0, Lyi;->s:Lbu1;

    .line 194
    .line 195
    if-nez p1, :cond_d

    .line 196
    .line 197
    new-instance p1, Lbu1;

    .line 198
    .line 199
    invoke-direct {p1}, Landroidx/lifecycle/b;-><init>()V

    .line 200
    .line 201
    .line 202
    iput-object p1, p0, Lyi;->s:Lbu1;

    .line 203
    .line 204
    :cond_d
    invoke-static {p1, v5}, Lyi;->f(Lbu1;Ljava/lang/Object;)V

    .line 205
    .line 206
    .line 207
    :cond_e
    return-void

    .line 208
    :pswitch_3
    check-cast p1, Lbi;

    .line 209
    .line 210
    if-eqz p1, :cond_1c

    .line 211
    .line 212
    iget v0, p1, Lbi;->a:I

    .line 213
    .line 214
    iget-object p1, p1, Lbi;->b:Ljava/lang/CharSequence;

    .line 215
    .line 216
    packed-switch v0, :pswitch_data_1

    .line 217
    .line 218
    .line 219
    :pswitch_4
    const/16 v0, 0x8

    .line 220
    .line 221
    :pswitch_5
    invoke-virtual {p0}, Landroidx/fragment/app/Fragment;->getContext()Landroid/content/Context;

    .line 222
    .line 223
    .line 224
    move-result-object v2

    .line 225
    sget v6, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 226
    .line 227
    const/16 v7, 0x1d

    .line 228
    .line 229
    if-ge v6, v7, :cond_11

    .line 230
    .line 231
    const/4 v7, 0x7

    .line 232
    if-eq v0, v7, :cond_f

    .line 233
    .line 234
    const/16 v7, 0x9

    .line 235
    .line 236
    if-ne v0, v7, :cond_11

    .line 237
    .line 238
    :cond_f
    if-eqz v2, :cond_11

    .line 239
    .line 240
    invoke-static {v2}, Lyj1;->a(Landroid/content/Context;)Landroid/app/KeyguardManager;

    .line 241
    .line 242
    .line 243
    move-result-object v2

    .line 244
    if-nez v2, :cond_10

    .line 245
    .line 246
    move v2, v1

    .line 247
    goto :goto_3

    .line 248
    :cond_10
    invoke-static {v2}, Lyj1;->b(Landroid/app/KeyguardManager;)Z

    .line 249
    .line 250
    .line 251
    move-result v2

    .line 252
    :goto_3
    if-eqz v2, :cond_11

    .line 253
    .line 254
    iget-object v2, p0, Lki;->X:Lyi;

    .line 255
    .line 256
    invoke-virtual {v2}, Lyi;->c()I

    .line 257
    .line 258
    .line 259
    move-result v2

    .line 260
    invoke-static {v2}, Liv3;->b(I)Z

    .line 261
    .line 262
    .line 263
    move-result v2

    .line 264
    if-eqz v2, :cond_11

    .line 265
    .line 266
    invoke-virtual {p0}, Lki;->m()V

    .line 267
    .line 268
    .line 269
    goto/16 :goto_6

    .line 270
    .line 271
    :cond_11
    invoke-virtual {p0}, Lki;->l()Z

    .line 272
    .line 273
    .line 274
    move-result v2

    .line 275
    if-eqz v2, :cond_19

    .line 276
    .line 277
    if-nez p1, :cond_12

    .line 278
    .line 279
    invoke-virtual {p0}, Landroidx/fragment/app/Fragment;->getContext()Landroid/content/Context;

    .line 280
    .line 281
    .line 282
    move-result-object p1

    .line 283
    invoke-static {p1, v0}, Lh04;->a(Landroid/content/Context;I)Ljava/lang/String;

    .line 284
    .line 285
    .line 286
    move-result-object p1

    .line 287
    :cond_12
    iget-object v2, p0, Lki;->X:Lyi;

    .line 288
    .line 289
    const/4 v3, 0x5

    .line 290
    if-ne v0, v3, :cond_15

    .line 291
    .line 292
    iget-byte v1, v2, Lyi;->l:B

    .line 293
    .line 294
    if-eqz v1, :cond_13

    .line 295
    .line 296
    const/4 v2, 0x3

    .line 297
    if-ne v1, v2, :cond_14

    .line 298
    .line 299
    :cond_13
    invoke-virtual {p0, v0, p1}, Lki;->o(ILjava/lang/CharSequence;)V

    .line 300
    .line 301
    .line 302
    :cond_14
    invoke-virtual {p0}, Lki;->dismiss()V

    .line 303
    .line 304
    .line 305
    goto :goto_6

    .line 306
    :cond_15
    iget-boolean v2, v2, Lyi;->w:Z

    .line 307
    .line 308
    if-eqz v2, :cond_16

    .line 309
    .line 310
    invoke-virtual {p0, v0, p1}, Lki;->n(ILjava/lang/CharSequence;)V

    .line 311
    .line 312
    .line 313
    goto :goto_5

    .line 314
    :cond_16
    invoke-virtual {p0, p1}, Lki;->q(Ljava/lang/CharSequence;)V

    .line 315
    .line 316
    .line 317
    iget-object v2, p0, Lki;->W:Landroid/os/Handler;

    .line 318
    .line 319
    new-instance v3, Lci;

    .line 320
    .line 321
    invoke-direct {v3, p0, v0, p1, v4}, Lci;-><init>(Lki;ILjava/lang/CharSequence;B)V

    .line 322
    .line 323
    .line 324
    invoke-virtual {p0}, Landroidx/fragment/app/Fragment;->getContext()Landroid/content/Context;

    .line 325
    .line 326
    .line 327
    move-result-object p1

    .line 328
    if-eqz p1, :cond_17

    .line 329
    .line 330
    sget-object v0, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 331
    .line 332
    const/16 v7, 0x1c

    .line 333
    .line 334
    if-ne v6, v7, :cond_17

    .line 335
    .line 336
    if-eqz v0, :cond_17

    .line 337
    .line 338
    invoke-virtual {p1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 339
    .line 340
    .line 341
    move-result-object p1

    .line 342
    const v6, 0x7f030004

    .line 343
    .line 344
    .line 345
    invoke-virtual {p1, v6}, Landroid/content/res/Resources;->getStringArray(I)[Ljava/lang/String;

    .line 346
    .line 347
    .line 348
    move-result-object p1

    .line 349
    array-length v6, p1

    .line 350
    move v7, v1

    .line 351
    :goto_4
    if-ge v7, v6, :cond_17

    .line 352
    .line 353
    aget-object v8, p1, v7

    .line 354
    .line 355
    invoke-virtual {v0, v8}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    .line 356
    .line 357
    .line 358
    move-result v8

    .line 359
    if-nez v8, :cond_18

    .line 360
    .line 361
    add-int/lit8 v7, v7, 0x1

    .line 362
    .line 363
    goto :goto_4

    .line 364
    :cond_17
    const/16 v1, 0x7d0

    .line 365
    .line 366
    :cond_18
    int-to-long v0, v1

    .line 367
    invoke-virtual {v2, v3, v0, v1}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 368
    .line 369
    .line 370
    :goto_5
    iget-object p1, p0, Lki;->X:Lyi;

    .line 371
    .line 372
    iput-boolean v4, p1, Lyi;->w:Z

    .line 373
    .line 374
    goto :goto_6

    .line 375
    :cond_19
    if-nez p1, :cond_1a

    .line 376
    .line 377
    new-instance p1, Ljava/lang/StringBuilder;

    .line 378
    .line 379
    invoke-direct {p1}, Ljava/lang/StringBuilder;-><init>()V

    .line 380
    .line 381
    .line 382
    invoke-virtual {p0, v3}, Landroidx/fragment/app/Fragment;->getString(I)Ljava/lang/String;

    .line 383
    .line 384
    .line 385
    move-result-object v1

    .line 386
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 387
    .line 388
    .line 389
    const-string v1, " "

    .line 390
    .line 391
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 392
    .line 393
    .line 394
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 395
    .line 396
    .line 397
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 398
    .line 399
    .line 400
    move-result-object p1

    .line 401
    :cond_1a
    invoke-virtual {p0, v0, p1}, Lki;->n(ILjava/lang/CharSequence;)V

    .line 402
    .line 403
    .line 404
    :goto_6
    iget-object p0, p0, Lki;->X:Lyi;

    .line 405
    .line 406
    iget-object p1, p0, Lyi;->s:Lbu1;

    .line 407
    .line 408
    if-nez p1, :cond_1b

    .line 409
    .line 410
    new-instance p1, Lbu1;

    .line 411
    .line 412
    invoke-direct {p1}, Landroidx/lifecycle/b;-><init>()V

    .line 413
    .line 414
    .line 415
    iput-object p1, p0, Lyi;->s:Lbu1;

    .line 416
    .line 417
    :cond_1b
    invoke-static {p1, v5}, Lyi;->f(Lbu1;Ljava/lang/Object;)V

    .line 418
    .line 419
    .line 420
    :cond_1c
    return-void

    .line 421
    :pswitch_6
    check-cast p1, Lqi;

    .line 422
    .line 423
    if-eqz p1, :cond_1e

    .line 424
    .line 425
    invoke-virtual {p0, p1}, Lki;->p(Lqi;)V

    .line 426
    .line 427
    .line 428
    iget-object p0, p0, Lki;->X:Lyi;

    .line 429
    .line 430
    iget-object p1, p0, Lyi;->r:Lbu1;

    .line 431
    .line 432
    if-nez p1, :cond_1d

    .line 433
    .line 434
    new-instance p1, Lbu1;

    .line 435
    .line 436
    invoke-direct {p1}, Landroidx/lifecycle/b;-><init>()V

    .line 437
    .line 438
    .line 439
    iput-object p1, p0, Lyi;->r:Lbu1;

    .line 440
    .line 441
    :cond_1d
    invoke-static {p1, v5}, Lyi;->f(Lbu1;Ljava/lang/Object;)V

    .line 442
    .line 443
    .line 444
    :cond_1e
    return-void

    .line 445
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_6
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch

    .line 446
    .line 447
    .line 448
    .line 449
    .line 450
    .line 451
    .line 452
    .line 453
    .line 454
    .line 455
    .line 456
    .line 457
    .line 458
    .line 459
    :pswitch_data_1
    .packed-switch 0x1
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_4
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_5
    .end packed-switch
.end method
