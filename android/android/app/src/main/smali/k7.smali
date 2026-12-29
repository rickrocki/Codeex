.class public abstract Lk7;
.super Landroidx/fragment/app/r;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lo7;


# static fields
.field private static final DELEGATE_TAG:Ljava/lang/String; = "androidx:appcompat"


# instance fields
.field private mDelegate:Lw7;

.field private mResources:Landroid/content/res/Resources;


# virtual methods
.method public addContentView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V
    .locals 2

    .line 1
    invoke-virtual {p0}, Lk7;->e()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lk7;->getDelegate()Lw7;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    check-cast p0, Lj8;

    .line 9
    .line 10
    invoke-virtual {p0}, Lj8;->x()V

    .line 11
    .line 12
    .line 13
    iget-object v0, p0, Lj8;->w0:Landroid/view/ViewGroup;

    .line 14
    .line 15
    const v1, 0x1020002

    .line 16
    .line 17
    .line 18
    invoke-virtual {v0, v1}, Landroid/view/View;->findViewById(I)Landroid/view/View;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    check-cast v0, Landroid/view/ViewGroup;

    .line 23
    .line 24
    invoke-virtual {v0, p1, p2}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 25
    .line 26
    .line 27
    iget-object p1, p0, Lj8;->i0:Ld8;

    .line 28
    .line 29
    iget-object p0, p0, Lj8;->h0:Landroid/view/Window;

    .line 30
    .line 31
    invoke-virtual {p0}, Landroid/view/Window;->getCallback()Landroid/view/Window$Callback;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    invoke-virtual {p1, p0}, Ld8;->a(Landroid/view/Window$Callback;)V

    .line 36
    .line 37
    .line 38
    return-void
.end method

.method public attachBaseContext(Landroid/content/Context;)V
    .locals 9

    .line 1
    invoke-virtual {p0}, Lk7;->getDelegate()Lw7;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    check-cast v0, Lj8;

    .line 6
    .line 7
    const/4 v1, 0x1

    .line 8
    iput-boolean v1, v0, Lj8;->K0:Z

    .line 9
    .line 10
    iget v2, v0, Lj8;->O0:I

    .line 11
    .line 12
    const/16 v3, -0x64

    .line 13
    .line 14
    if-ne v2, v3, :cond_0

    .line 15
    .line 16
    sget v2, Lw7;->X:I

    .line 17
    .line 18
    :cond_0
    invoke-virtual {v0, p1, v2}, Lj8;->E(Landroid/content/Context;I)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    invoke-static {p1}, Lw7;->c(Landroid/content/Context;)Z

    .line 23
    .line 24
    .line 25
    move-result v2

    .line 26
    const/4 v3, 0x0

    .line 27
    if-eqz v2, :cond_6

    .line 28
    .line 29
    invoke-static {p1}, Lw7;->c(Landroid/content/Context;)Z

    .line 30
    .line 31
    .line 32
    move-result v2

    .line 33
    if-eqz v2, :cond_6

    .line 34
    .line 35
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 36
    .line 37
    const/16 v4, 0x21

    .line 38
    .line 39
    if-lt v2, v4, :cond_1

    .line 40
    .line 41
    sget-boolean v2, Lw7;->b0:Z

    .line 42
    .line 43
    if-nez v2, :cond_6

    .line 44
    .line 45
    sget-object v2, Lw7;->W:Lv7;

    .line 46
    .line 47
    new-instance v4, Ls7;

    .line 48
    .line 49
    invoke-direct {v4, p1, v3}, Ls7;-><init>(Landroid/content/Context;B)V

    .line 50
    .line 51
    .line 52
    invoke-virtual {v2, v4}, Lv7;->execute(Ljava/lang/Runnable;)V

    .line 53
    .line 54
    .line 55
    goto :goto_2

    .line 56
    :cond_1
    sget-object v2, Lw7;->e0:Ljava/lang/Object;

    .line 57
    .line 58
    monitor-enter v2

    .line 59
    :try_start_0
    sget-object v4, Lw7;->Y:Ljn1;

    .line 60
    .line 61
    sget-object v5, Lw7;->Z:Ljn1;

    .line 62
    .line 63
    if-nez v4, :cond_4

    .line 64
    .line 65
    if-nez v5, :cond_2

    .line 66
    .line 67
    invoke-static {p1}, Llr;->c(Landroid/content/Context;)Ljava/lang/String;

    .line 68
    .line 69
    .line 70
    move-result-object v4

    .line 71
    invoke-static {v4}, Ljn1;->a(Ljava/lang/String;)Ljn1;

    .line 72
    .line 73
    .line 74
    move-result-object v5

    .line 75
    sput-object v5, Lw7;->Z:Ljn1;

    .line 76
    .line 77
    :cond_2
    iget-object v4, v5, Ljn1;->a:Lkn1;

    .line 78
    .line 79
    iget-object v4, v4, Lkn1;->a:Landroid/os/LocaleList;

    .line 80
    .line 81
    invoke-virtual {v4}, Landroid/os/LocaleList;->isEmpty()Z

    .line 82
    .line 83
    .line 84
    move-result v4

    .line 85
    if-eqz v4, :cond_3

    .line 86
    .line 87
    monitor-exit v2

    .line 88
    goto :goto_2

    .line 89
    :cond_3
    sget-object v4, Lw7;->Z:Ljn1;

    .line 90
    .line 91
    sput-object v4, Lw7;->Y:Ljn1;

    .line 92
    .line 93
    goto :goto_0

    .line 94
    :cond_4
    invoke-virtual {v4, v5}, Ljn1;->equals(Ljava/lang/Object;)Z

    .line 95
    .line 96
    .line 97
    move-result v4

    .line 98
    if-nez v4, :cond_5

    .line 99
    .line 100
    sget-object v4, Lw7;->Y:Ljn1;

    .line 101
    .line 102
    sput-object v4, Lw7;->Z:Ljn1;

    .line 103
    .line 104
    iget-object v4, v4, Ljn1;->a:Lkn1;

    .line 105
    .line 106
    iget-object v4, v4, Lkn1;->a:Landroid/os/LocaleList;

    .line 107
    .line 108
    invoke-virtual {v4}, Landroid/os/LocaleList;->toLanguageTags()Ljava/lang/String;

    .line 109
    .line 110
    .line 111
    move-result-object v4

    .line 112
    invoke-static {p1, v4}, Llr;->b(Landroid/content/Context;Ljava/lang/String;)V

    .line 113
    .line 114
    .line 115
    :cond_5
    :goto_0
    monitor-exit v2

    .line 116
    goto :goto_2

    .line 117
    :goto_1
    monitor-exit v2
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 118
    throw p0

    .line 119
    :catchall_0
    move-exception p0

    .line 120
    goto :goto_1

    .line 121
    :cond_6
    :goto_2
    invoke-static {p1}, Lj8;->q(Landroid/content/Context;)Ljn1;

    .line 122
    .line 123
    .line 124
    move-result-object v2

    .line 125
    instance-of v4, p1, Landroid/view/ContextThemeWrapper;

    .line 126
    .line 127
    const/4 v5, 0x0

    .line 128
    if-eqz v4, :cond_7

    .line 129
    .line 130
    invoke-static {p1, v0, v2, v5, v3}, Lj8;->u(Landroid/content/Context;ILjn1;Landroid/content/res/Configuration;Z)Landroid/content/res/Configuration;

    .line 131
    .line 132
    .line 133
    move-result-object v4

    .line 134
    :try_start_1
    move-object v6, p1

    .line 135
    check-cast v6, Landroid/view/ContextThemeWrapper;

    .line 136
    .line 137
    invoke-virtual {v6, v4}, Landroid/view/ContextThemeWrapper;->applyOverrideConfiguration(Landroid/content/res/Configuration;)V
    :try_end_1
    .catch Ljava/lang/IllegalStateException; {:try_start_1 .. :try_end_1} :catch_0

    .line 138
    .line 139
    .line 140
    goto/16 :goto_9

    .line 141
    .line 142
    :catch_0
    :cond_7
    instance-of v4, p1, Lo60;

    .line 143
    .line 144
    if-eqz v4, :cond_8

    .line 145
    .line 146
    invoke-static {p1, v0, v2, v5, v3}, Lj8;->u(Landroid/content/Context;ILjn1;Landroid/content/res/Configuration;Z)Landroid/content/res/Configuration;

    .line 147
    .line 148
    .line 149
    move-result-object v3

    .line 150
    :try_start_2
    move-object v4, p1

    .line 151
    check-cast v4, Lo60;

    .line 152
    .line 153
    invoke-virtual {v4, v3}, Lo60;->a(Landroid/content/res/Configuration;)V
    :try_end_2
    .catch Ljava/lang/IllegalStateException; {:try_start_2 .. :try_end_2} :catch_1

    .line 154
    .line 155
    .line 156
    goto/16 :goto_9

    .line 157
    .line 158
    :catch_1
    :cond_8
    sget-boolean v3, Lj8;->f1:Z

    .line 159
    .line 160
    if-eqz v3, :cond_23

    .line 161
    .line 162
    new-instance v3, Landroid/content/res/Configuration;

    .line 163
    .line 164
    invoke-direct {v3}, Landroid/content/res/Configuration;-><init>()V

    .line 165
    .line 166
    .line 167
    const/4 v4, -0x1

    .line 168
    iput v4, v3, Landroid/content/res/Configuration;->uiMode:I

    .line 169
    .line 170
    const/4 v4, 0x0

    .line 171
    iput v4, v3, Landroid/content/res/Configuration;->fontScale:F

    .line 172
    .line 173
    invoke-virtual {p1, v3}, Landroid/content/Context;->createConfigurationContext(Landroid/content/res/Configuration;)Landroid/content/Context;

    .line 174
    .line 175
    .line 176
    move-result-object v3

    .line 177
    invoke-virtual {v3}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 178
    .line 179
    .line 180
    move-result-object v3

    .line 181
    invoke-virtual {v3}, Landroid/content/res/Resources;->getConfiguration()Landroid/content/res/Configuration;

    .line 182
    .line 183
    .line 184
    move-result-object v3

    .line 185
    invoke-virtual {p1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 186
    .line 187
    .line 188
    move-result-object v6

    .line 189
    invoke-virtual {v6}, Landroid/content/res/Resources;->getConfiguration()Landroid/content/res/Configuration;

    .line 190
    .line 191
    .line 192
    move-result-object v6

    .line 193
    iget v7, v6, Landroid/content/res/Configuration;->uiMode:I

    .line 194
    .line 195
    iput v7, v3, Landroid/content/res/Configuration;->uiMode:I

    .line 196
    .line 197
    invoke-virtual {v3, v6}, Landroid/content/res/Configuration;->equals(Landroid/content/res/Configuration;)Z

    .line 198
    .line 199
    .line 200
    move-result v7

    .line 201
    if-nez v7, :cond_1d

    .line 202
    .line 203
    new-instance v7, Landroid/content/res/Configuration;

    .line 204
    .line 205
    invoke-direct {v7}, Landroid/content/res/Configuration;-><init>()V

    .line 206
    .line 207
    .line 208
    iput v4, v7, Landroid/content/res/Configuration;->fontScale:F

    .line 209
    .line 210
    invoke-virtual {v3, v6}, Landroid/content/res/Configuration;->diff(Landroid/content/res/Configuration;)I

    .line 211
    .line 212
    .line 213
    move-result v4

    .line 214
    if-eqz v4, :cond_1e

    .line 215
    .line 216
    iget v4, v3, Landroid/content/res/Configuration;->fontScale:F

    .line 217
    .line 218
    iget v8, v6, Landroid/content/res/Configuration;->fontScale:F

    .line 219
    .line 220
    cmpl-float v4, v4, v8

    .line 221
    .line 222
    if-eqz v4, :cond_9

    .line 223
    .line 224
    iput v8, v7, Landroid/content/res/Configuration;->fontScale:F

    .line 225
    .line 226
    :cond_9
    iget v4, v3, Landroid/content/res/Configuration;->mcc:I

    .line 227
    .line 228
    iget v8, v6, Landroid/content/res/Configuration;->mcc:I

    .line 229
    .line 230
    if-eq v4, v8, :cond_a

    .line 231
    .line 232
    iput v8, v7, Landroid/content/res/Configuration;->mcc:I

    .line 233
    .line 234
    :cond_a
    iget v4, v3, Landroid/content/res/Configuration;->mnc:I

    .line 235
    .line 236
    iget v8, v6, Landroid/content/res/Configuration;->mnc:I

    .line 237
    .line 238
    if-eq v4, v8, :cond_b

    .line 239
    .line 240
    iput v8, v7, Landroid/content/res/Configuration;->mnc:I

    .line 241
    .line 242
    :cond_b
    invoke-static {v3, v6, v7}, La8;->a(Landroid/content/res/Configuration;Landroid/content/res/Configuration;Landroid/content/res/Configuration;)V

    .line 243
    .line 244
    .line 245
    iget v4, v3, Landroid/content/res/Configuration;->touchscreen:I

    .line 246
    .line 247
    iget v8, v6, Landroid/content/res/Configuration;->touchscreen:I

    .line 248
    .line 249
    if-eq v4, v8, :cond_c

    .line 250
    .line 251
    iput v8, v7, Landroid/content/res/Configuration;->touchscreen:I

    .line 252
    .line 253
    :cond_c
    iget v4, v3, Landroid/content/res/Configuration;->keyboard:I

    .line 254
    .line 255
    iget v8, v6, Landroid/content/res/Configuration;->keyboard:I

    .line 256
    .line 257
    if-eq v4, v8, :cond_d

    .line 258
    .line 259
    iput v8, v7, Landroid/content/res/Configuration;->keyboard:I

    .line 260
    .line 261
    :cond_d
    iget v4, v3, Landroid/content/res/Configuration;->keyboardHidden:I

    .line 262
    .line 263
    iget v8, v6, Landroid/content/res/Configuration;->keyboardHidden:I

    .line 264
    .line 265
    if-eq v4, v8, :cond_e

    .line 266
    .line 267
    iput v8, v7, Landroid/content/res/Configuration;->keyboardHidden:I

    .line 268
    .line 269
    :cond_e
    iget v4, v3, Landroid/content/res/Configuration;->navigation:I

    .line 270
    .line 271
    iget v8, v6, Landroid/content/res/Configuration;->navigation:I

    .line 272
    .line 273
    if-eq v4, v8, :cond_f

    .line 274
    .line 275
    iput v8, v7, Landroid/content/res/Configuration;->navigation:I

    .line 276
    .line 277
    :cond_f
    iget v4, v3, Landroid/content/res/Configuration;->navigationHidden:I

    .line 278
    .line 279
    iget v8, v6, Landroid/content/res/Configuration;->navigationHidden:I

    .line 280
    .line 281
    if-eq v4, v8, :cond_10

    .line 282
    .line 283
    iput v8, v7, Landroid/content/res/Configuration;->navigationHidden:I

    .line 284
    .line 285
    :cond_10
    iget v4, v3, Landroid/content/res/Configuration;->orientation:I

    .line 286
    .line 287
    iget v8, v6, Landroid/content/res/Configuration;->orientation:I

    .line 288
    .line 289
    if-eq v4, v8, :cond_11

    .line 290
    .line 291
    iput v8, v7, Landroid/content/res/Configuration;->orientation:I

    .line 292
    .line 293
    :cond_11
    iget v4, v3, Landroid/content/res/Configuration;->screenLayout:I

    .line 294
    .line 295
    and-int/lit8 v4, v4, 0xf

    .line 296
    .line 297
    iget v8, v6, Landroid/content/res/Configuration;->screenLayout:I

    .line 298
    .line 299
    and-int/lit8 v8, v8, 0xf

    .line 300
    .line 301
    if-eq v4, v8, :cond_12

    .line 302
    .line 303
    iget v4, v7, Landroid/content/res/Configuration;->screenLayout:I

    .line 304
    .line 305
    or-int/2addr v4, v8

    .line 306
    iput v4, v7, Landroid/content/res/Configuration;->screenLayout:I

    .line 307
    .line 308
    :cond_12
    iget v4, v3, Landroid/content/res/Configuration;->screenLayout:I

    .line 309
    .line 310
    and-int/lit16 v4, v4, 0xc0

    .line 311
    .line 312
    iget v8, v6, Landroid/content/res/Configuration;->screenLayout:I

    .line 313
    .line 314
    and-int/lit16 v8, v8, 0xc0

    .line 315
    .line 316
    if-eq v4, v8, :cond_13

    .line 317
    .line 318
    iget v4, v7, Landroid/content/res/Configuration;->screenLayout:I

    .line 319
    .line 320
    or-int/2addr v4, v8

    .line 321
    iput v4, v7, Landroid/content/res/Configuration;->screenLayout:I

    .line 322
    .line 323
    :cond_13
    iget v4, v3, Landroid/content/res/Configuration;->screenLayout:I

    .line 324
    .line 325
    and-int/lit8 v4, v4, 0x30

    .line 326
    .line 327
    iget v8, v6, Landroid/content/res/Configuration;->screenLayout:I

    .line 328
    .line 329
    and-int/lit8 v8, v8, 0x30

    .line 330
    .line 331
    if-eq v4, v8, :cond_14

    .line 332
    .line 333
    iget v4, v7, Landroid/content/res/Configuration;->screenLayout:I

    .line 334
    .line 335
    or-int/2addr v4, v8

    .line 336
    iput v4, v7, Landroid/content/res/Configuration;->screenLayout:I

    .line 337
    .line 338
    :cond_14
    iget v4, v3, Landroid/content/res/Configuration;->screenLayout:I

    .line 339
    .line 340
    and-int/lit16 v4, v4, 0x300

    .line 341
    .line 342
    iget v8, v6, Landroid/content/res/Configuration;->screenLayout:I

    .line 343
    .line 344
    and-int/lit16 v8, v8, 0x300

    .line 345
    .line 346
    if-eq v4, v8, :cond_15

    .line 347
    .line 348
    iget v4, v7, Landroid/content/res/Configuration;->screenLayout:I

    .line 349
    .line 350
    or-int/2addr v4, v8

    .line 351
    iput v4, v7, Landroid/content/res/Configuration;->screenLayout:I

    .line 352
    .line 353
    :cond_15
    sget v4, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 354
    .line 355
    const/16 v8, 0x1a

    .line 356
    .line 357
    if-lt v4, v8, :cond_17

    .line 358
    .line 359
    invoke-static {v3}, Lw0;->a(Landroid/content/res/Configuration;)I

    .line 360
    .line 361
    .line 362
    move-result v4

    .line 363
    and-int/lit8 v4, v4, 0x3

    .line 364
    .line 365
    invoke-static {v6}, Lw0;->a(Landroid/content/res/Configuration;)I

    .line 366
    .line 367
    .line 368
    move-result v8

    .line 369
    and-int/lit8 v8, v8, 0x3

    .line 370
    .line 371
    if-eq v4, v8, :cond_16

    .line 372
    .line 373
    invoke-static {v7}, Lw0;->a(Landroid/content/res/Configuration;)I

    .line 374
    .line 375
    .line 376
    move-result v4

    .line 377
    invoke-static {v6}, Lw0;->a(Landroid/content/res/Configuration;)I

    .line 378
    .line 379
    .line 380
    move-result v8

    .line 381
    and-int/lit8 v8, v8, 0x3

    .line 382
    .line 383
    or-int/2addr v4, v8

    .line 384
    invoke-static {v7, v4}, Lw0;->k(Landroid/content/res/Configuration;I)V

    .line 385
    .line 386
    .line 387
    :cond_16
    invoke-static {v3}, Lw0;->a(Landroid/content/res/Configuration;)I

    .line 388
    .line 389
    .line 390
    move-result v4

    .line 391
    and-int/lit8 v4, v4, 0xc

    .line 392
    .line 393
    invoke-static {v6}, Lw0;->a(Landroid/content/res/Configuration;)I

    .line 394
    .line 395
    .line 396
    move-result v8

    .line 397
    and-int/lit8 v8, v8, 0xc

    .line 398
    .line 399
    if-eq v4, v8, :cond_17

    .line 400
    .line 401
    invoke-static {v7}, Lw0;->a(Landroid/content/res/Configuration;)I

    .line 402
    .line 403
    .line 404
    move-result v4

    .line 405
    invoke-static {v6}, Lw0;->a(Landroid/content/res/Configuration;)I

    .line 406
    .line 407
    .line 408
    move-result v8

    .line 409
    and-int/lit8 v8, v8, 0xc

    .line 410
    .line 411
    or-int/2addr v4, v8

    .line 412
    invoke-static {v7, v4}, Lw0;->k(Landroid/content/res/Configuration;I)V

    .line 413
    .line 414
    .line 415
    :cond_17
    iget v4, v3, Landroid/content/res/Configuration;->uiMode:I

    .line 416
    .line 417
    and-int/lit8 v4, v4, 0xf

    .line 418
    .line 419
    iget v8, v6, Landroid/content/res/Configuration;->uiMode:I

    .line 420
    .line 421
    and-int/lit8 v8, v8, 0xf

    .line 422
    .line 423
    if-eq v4, v8, :cond_18

    .line 424
    .line 425
    iget v4, v7, Landroid/content/res/Configuration;->uiMode:I

    .line 426
    .line 427
    or-int/2addr v4, v8

    .line 428
    iput v4, v7, Landroid/content/res/Configuration;->uiMode:I

    .line 429
    .line 430
    :cond_18
    iget v4, v3, Landroid/content/res/Configuration;->uiMode:I

    .line 431
    .line 432
    and-int/lit8 v4, v4, 0x30

    .line 433
    .line 434
    iget v8, v6, Landroid/content/res/Configuration;->uiMode:I

    .line 435
    .line 436
    and-int/lit8 v8, v8, 0x30

    .line 437
    .line 438
    if-eq v4, v8, :cond_19

    .line 439
    .line 440
    iget v4, v7, Landroid/content/res/Configuration;->uiMode:I

    .line 441
    .line 442
    or-int/2addr v4, v8

    .line 443
    iput v4, v7, Landroid/content/res/Configuration;->uiMode:I

    .line 444
    .line 445
    :cond_19
    iget v4, v3, Landroid/content/res/Configuration;->screenWidthDp:I

    .line 446
    .line 447
    iget v8, v6, Landroid/content/res/Configuration;->screenWidthDp:I

    .line 448
    .line 449
    if-eq v4, v8, :cond_1a

    .line 450
    .line 451
    iput v8, v7, Landroid/content/res/Configuration;->screenWidthDp:I

    .line 452
    .line 453
    :cond_1a
    iget v4, v3, Landroid/content/res/Configuration;->screenHeightDp:I

    .line 454
    .line 455
    iget v8, v6, Landroid/content/res/Configuration;->screenHeightDp:I

    .line 456
    .line 457
    if-eq v4, v8, :cond_1b

    .line 458
    .line 459
    iput v8, v7, Landroid/content/res/Configuration;->screenHeightDp:I

    .line 460
    .line 461
    :cond_1b
    iget v4, v3, Landroid/content/res/Configuration;->smallestScreenWidthDp:I

    .line 462
    .line 463
    iget v8, v6, Landroid/content/res/Configuration;->smallestScreenWidthDp:I

    .line 464
    .line 465
    if-eq v4, v8, :cond_1c

    .line 466
    .line 467
    iput v8, v7, Landroid/content/res/Configuration;->smallestScreenWidthDp:I

    .line 468
    .line 469
    :cond_1c
    iget v3, v3, Landroid/content/res/Configuration;->densityDpi:I

    .line 470
    .line 471
    iget v4, v6, Landroid/content/res/Configuration;->densityDpi:I

    .line 472
    .line 473
    if-eq v3, v4, :cond_1e

    .line 474
    .line 475
    iput v4, v7, Landroid/content/res/Configuration;->densityDpi:I

    .line 476
    .line 477
    goto :goto_3

    .line 478
    :cond_1d
    move-object v7, v5

    .line 479
    :cond_1e
    :goto_3
    invoke-static {p1, v0, v2, v7, v1}, Lj8;->u(Landroid/content/Context;ILjn1;Landroid/content/res/Configuration;Z)Landroid/content/res/Configuration;

    .line 480
    .line 481
    .line 482
    move-result-object v0

    .line 483
    new-instance v2, Lo60;

    .line 484
    .line 485
    const v3, 0x7f100111

    .line 486
    .line 487
    .line 488
    invoke-direct {v2, p1, v3}, Lo60;-><init>(Landroid/content/Context;I)V

    .line 489
    .line 490
    .line 491
    invoke-virtual {v2, v0}, Lo60;->a(Landroid/content/res/Configuration;)V

    .line 492
    .line 493
    .line 494
    :try_start_3
    invoke-virtual {p1}, Landroid/content/Context;->getTheme()Landroid/content/res/Resources$Theme;

    .line 495
    .line 496
    .line 497
    move-result-object p1
    :try_end_3
    .catch Ljava/lang/NullPointerException; {:try_start_3 .. :try_end_3} :catch_5

    .line 498
    if-eqz p1, :cond_22

    .line 499
    .line 500
    invoke-virtual {v2}, Lo60;->getTheme()Landroid/content/res/Resources$Theme;

    .line 501
    .line 502
    .line 503
    move-result-object p1

    .line 504
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 505
    .line 506
    const/16 v3, 0x1d

    .line 507
    .line 508
    if-lt v0, v3, :cond_1f

    .line 509
    .line 510
    invoke-static {p1}, Ly6;->i(Landroid/content/res/Resources$Theme;)V

    .line 511
    .line 512
    .line 513
    goto :goto_8

    .line 514
    :cond_1f
    sget-object v0, Lji3;->a:Ljava/lang/Object;

    .line 515
    .line 516
    monitor-enter v0

    .line 517
    :try_start_4
    sget-boolean v3, Lji3;->c:Z
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 518
    .line 519
    if-nez v3, :cond_20

    .line 520
    .line 521
    :try_start_5
    const-class v3, Landroid/content/res/Resources$Theme;

    .line 522
    .line 523
    const-string v4, "rebase"

    .line 524
    .line 525
    invoke-virtual {v3, v4, v5}, Ljava/lang/Class;->getDeclaredMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 526
    .line 527
    .line 528
    move-result-object v3

    .line 529
    sput-object v3, Lji3;->b:Ljava/lang/reflect/Method;

    .line 530
    .line 531
    invoke-virtual {v3, v1}, Ljava/lang/reflect/AccessibleObject;->setAccessible(Z)V
    :try_end_5
    .catch Ljava/lang/NoSuchMethodException; {:try_start_5 .. :try_end_5} :catch_2
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 532
    .line 533
    .line 534
    goto :goto_4

    .line 535
    :catch_2
    move-exception v3

    .line 536
    :try_start_6
    const-string v4, "ResourcesCompat"

    .line 537
    .line 538
    const-string v6, "Failed to retrieve rebase() method"

    .line 539
    .line 540
    invoke-static {v4, v6, v3}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 541
    .line 542
    .line 543
    :goto_4
    sput-boolean v1, Lji3;->c:Z

    .line 544
    .line 545
    :cond_20
    sget-object v1, Lji3;->b:Ljava/lang/reflect/Method;
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_1

    .line 546
    .line 547
    if-eqz v1, :cond_21

    .line 548
    .line 549
    :try_start_7
    invoke-virtual {v1, p1, v5}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_7
    .catch Ljava/lang/IllegalAccessException; {:try_start_7 .. :try_end_7} :catch_4
    .catch Ljava/lang/reflect/InvocationTargetException; {:try_start_7 .. :try_end_7} :catch_3
    .catchall {:try_start_7 .. :try_end_7} :catchall_1

    .line 550
    .line 551
    .line 552
    goto :goto_6

    .line 553
    :catch_3
    move-exception p1

    .line 554
    goto :goto_5

    .line 555
    :catch_4
    move-exception p1

    .line 556
    :goto_5
    :try_start_8
    const-string v1, "ResourcesCompat"

    .line 557
    .line 558
    const-string v3, "Failed to invoke rebase() method via reflection"

    .line 559
    .line 560
    invoke-static {v1, v3, p1}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 561
    .line 562
    .line 563
    sput-object v5, Lji3;->b:Ljava/lang/reflect/Method;

    .line 564
    .line 565
    :cond_21
    :goto_6
    monitor-exit v0

    .line 566
    goto :goto_8

    .line 567
    :goto_7
    monitor-exit v0
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_1

    .line 568
    throw p0

    .line 569
    :catchall_1
    move-exception p0

    .line 570
    goto :goto_7

    .line 571
    :catch_5
    :cond_22
    :goto_8
    move-object p1, v2

    .line 572
    :cond_23
    :goto_9
    invoke-super {p0, p1}, Landroid/content/ContextWrapper;->attachBaseContext(Landroid/content/Context;)V

    .line 573
    .line 574
    .line 575
    return-void
.end method

.method public closeOptionsMenu()V
    .locals 3

    .line 1
    invoke-virtual {p0}, Lk7;->getSupportActionBar()Ls1;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {p0}, Landroid/app/Activity;->getWindow()Landroid/view/Window;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    const/4 v2, 0x0

    .line 10
    invoke-virtual {v1, v2}, Landroid/view/Window;->hasFeature(I)Z

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    if-eqz v1, :cond_1

    .line 15
    .line 16
    if-eqz v0, :cond_0

    .line 17
    .line 18
    invoke-virtual {v0}, Ls1;->a()Z

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    if-nez v0, :cond_1

    .line 23
    .line 24
    :cond_0
    invoke-super {p0}, Landroid/app/Activity;->closeOptionsMenu()V

    .line 25
    .line 26
    .line 27
    :cond_1
    return-void
.end method

.method public dispatchKeyEvent(Landroid/view/KeyEvent;)Z
    .locals 3

    .line 1
    invoke-virtual {p1}, Landroid/view/KeyEvent;->getKeyCode()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    invoke-virtual {p0}, Lk7;->getSupportActionBar()Ls1;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    const/16 v2, 0x52

    .line 10
    .line 11
    if-ne v0, v2, :cond_0

    .line 12
    .line 13
    if-eqz v1, :cond_0

    .line 14
    .line 15
    invoke-virtual {v1, p1}, Ls1;->j(Landroid/view/KeyEvent;)Z

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    if-eqz v0, :cond_0

    .line 20
    .line 21
    const/4 p0, 0x1

    .line 22
    return p0

    .line 23
    :cond_0
    invoke-super {p0, p1}, Lg40;->dispatchKeyEvent(Landroid/view/KeyEvent;)Z

    .line 24
    .line 25
    .line 26
    move-result p0

    .line 27
    return p0
.end method

.method public final e()V
    .locals 2

    .line 1
    invoke-virtual {p0}, Landroid/app/Activity;->getWindow()Landroid/view/Window;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    const v1, 0x7f090125

    .line 13
    .line 14
    .line 15
    invoke-virtual {v0, v1, p0}, Landroid/view/View;->setTag(ILjava/lang/Object;)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {p0}, Landroid/app/Activity;->getWindow()Landroid/view/Window;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    invoke-virtual {v0}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    const v1, 0x7f090128

    .line 30
    .line 31
    .line 32
    invoke-virtual {v0, v1, p0}, Landroid/view/View;->setTag(ILjava/lang/Object;)V

    .line 33
    .line 34
    .line 35
    invoke-virtual {p0}, Landroid/app/Activity;->getWindow()Landroid/view/Window;

    .line 36
    .line 37
    .line 38
    move-result-object v0

    .line 39
    invoke-virtual {v0}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    .line 40
    .line 41
    .line 42
    move-result-object v0

    .line 43
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 44
    .line 45
    .line 46
    const v1, 0x7f090127

    .line 47
    .line 48
    .line 49
    invoke-virtual {v0, v1, p0}, Landroid/view/View;->setTag(ILjava/lang/Object;)V

    .line 50
    .line 51
    .line 52
    invoke-virtual {p0}, Landroid/app/Activity;->getWindow()Landroid/view/Window;

    .line 53
    .line 54
    .line 55
    move-result-object v0

    .line 56
    invoke-virtual {v0}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    .line 57
    .line 58
    .line 59
    move-result-object v0

    .line 60
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 61
    .line 62
    .line 63
    const v1, 0x7f090126

    .line 64
    .line 65
    .line 66
    invoke-virtual {v0, v1, p0}, Landroid/view/View;->setTag(ILjava/lang/Object;)V

    .line 67
    .line 68
    .line 69
    return-void
.end method

.method public findViewById(I)Landroid/view/View;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<T:",
            "Landroid/view/View;",
            ">(I)TT;"
        }
    .end annotation

    .line 1
    invoke-virtual {p0}, Lk7;->getDelegate()Lw7;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Lj8;

    .line 6
    .line 7
    invoke-virtual {p0}, Lj8;->x()V

    .line 8
    .line 9
    .line 10
    iget-object p0, p0, Lj8;->h0:Landroid/view/Window;

    .line 11
    .line 12
    invoke-virtual {p0, p1}, Landroid/view/Window;->findViewById(I)Landroid/view/View;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0
.end method

.method public getDelegate()Lw7;
    .locals 2

    .line 1
    iget-object v0, p0, Lk7;->mDelegate:Lw7;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    sget-object v0, Lw7;->W:Lv7;

    .line 6
    .line 7
    new-instance v0, Lj8;

    .line 8
    .line 9
    const/4 v1, 0x0

    .line 10
    invoke-direct {v0, p0, v1, p0, p0}, Lj8;-><init>(Landroid/content/Context;Landroid/view/Window;Lo7;Ljava/lang/Object;)V

    .line 11
    .line 12
    .line 13
    iput-object v0, p0, Lk7;->mDelegate:Lw7;

    .line 14
    .line 15
    :cond_0
    return-object v0
.end method

.method public getDrawerToggleDelegate()Lv1;
    .locals 1

    .line 1
    invoke-virtual {p0}, Lk7;->getDelegate()Lw7;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Lj8;

    .line 6
    .line 7
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    new-instance p0, Liw1;

    .line 11
    .line 12
    const/16 v0, 0x8

    .line 13
    .line 14
    invoke-direct {p0, v0}, Liw1;-><init>(B)V

    .line 15
    .line 16
    .line 17
    return-object p0
.end method

.method public getMenuInflater()Landroid/view/MenuInflater;
    .locals 2

    .line 1
    invoke-virtual {p0}, Lk7;->getDelegate()Lw7;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Lj8;

    .line 6
    .line 7
    iget-object v0, p0, Lj8;->l0:Lpr2;

    .line 8
    .line 9
    if-nez v0, :cond_1

    .line 10
    .line 11
    invoke-virtual {p0}, Lj8;->B()V

    .line 12
    .line 13
    .line 14
    new-instance v0, Lpr2;

    .line 15
    .line 16
    iget-object v1, p0, Lj8;->k0:Ls1;

    .line 17
    .line 18
    if-eqz v1, :cond_0

    .line 19
    .line 20
    invoke-virtual {v1}, Ls1;->e()Landroid/content/Context;

    .line 21
    .line 22
    .line 23
    move-result-object v1

    .line 24
    goto :goto_0

    .line 25
    :cond_0
    iget-object v1, p0, Lj8;->g0:Landroid/content/Context;

    .line 26
    .line 27
    :goto_0
    invoke-direct {v0, v1}, Lpr2;-><init>(Landroid/content/Context;)V

    .line 28
    .line 29
    .line 30
    iput-object v0, p0, Lj8;->l0:Lpr2;

    .line 31
    .line 32
    :cond_1
    return-object v0
.end method

.method public getResources()Landroid/content/res/Resources;
    .locals 2

    .line 1
    iget-object v0, p0, Lk7;->mResources:Landroid/content/res/Resources;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    sget v1, Lp43;->a:I

    .line 6
    .line 7
    :cond_0
    if-nez v0, :cond_1

    .line 8
    .line 9
    invoke-super {p0}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0

    .line 14
    :cond_1
    return-object v0
.end method

.method public getSupportActionBar()Ls1;
    .locals 0

    .line 1
    invoke-virtual {p0}, Lk7;->getDelegate()Lw7;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Lj8;

    .line 6
    .line 7
    invoke-virtual {p0}, Lj8;->B()V

    .line 8
    .line 9
    .line 10
    iget-object p0, p0, Lj8;->k0:Ls1;

    .line 11
    .line 12
    return-object p0
.end method

.method public getSupportParentActivityIntent()Landroid/content/Intent;
    .locals 0

    .line 1
    invoke-static {p0}, Lzj3;->a(Lk7;)Landroid/content/Intent;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public invalidateOptionsMenu()V
    .locals 0

    .line 1
    invoke-virtual {p0}, Lk7;->getDelegate()Lw7;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Lw7;->b()V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public onConfigurationChanged(Landroid/content/res/Configuration;)V
    .locals 4

    .line 1
    invoke-super {p0, p1}, Lh40;->onConfigurationChanged(Landroid/content/res/Configuration;)V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lk7;->getDelegate()Lw7;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    check-cast p1, Lj8;

    .line 9
    .line 10
    iget-boolean v0, p1, Lj8;->B0:Z

    .line 11
    .line 12
    if-eqz v0, :cond_0

    .line 13
    .line 14
    iget-boolean v0, p1, Lj8;->v0:Z

    .line 15
    .line 16
    if-eqz v0, :cond_0

    .line 17
    .line 18
    invoke-virtual {p1}, Lj8;->B()V

    .line 19
    .line 20
    .line 21
    iget-object v0, p1, Lj8;->k0:Ls1;

    .line 22
    .line 23
    if-eqz v0, :cond_0

    .line 24
    .line 25
    invoke-virtual {v0}, Ls1;->g()V

    .line 26
    .line 27
    .line 28
    :cond_0
    invoke-static {}, Lm8;->a()Lm8;

    .line 29
    .line 30
    .line 31
    move-result-object v0

    .line 32
    iget-object v1, p1, Lj8;->g0:Landroid/content/Context;

    .line 33
    .line 34
    monitor-enter v0

    .line 35
    :try_start_0
    iget-object v2, v0, Lm8;->a:Lje2;

    .line 36
    .line 37
    monitor-enter v2
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 38
    :try_start_1
    iget-object v3, v2, Lje2;->b:Ljava/util/WeakHashMap;

    .line 39
    .line 40
    invoke-virtual {v3, v1}, Ljava/util/WeakHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    move-result-object v1

    .line 44
    check-cast v1, Lio1;

    .line 45
    .line 46
    if-eqz v1, :cond_1

    .line 47
    .line 48
    invoke-virtual {v1}, Lio1;->a()V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 49
    .line 50
    .line 51
    :cond_1
    :try_start_2
    monitor-exit v2
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 52
    monitor-exit v0

    .line 53
    new-instance v0, Landroid/content/res/Configuration;

    .line 54
    .line 55
    iget-object v1, p1, Lj8;->g0:Landroid/content/Context;

    .line 56
    .line 57
    invoke-virtual {v1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 58
    .line 59
    .line 60
    move-result-object v1

    .line 61
    invoke-virtual {v1}, Landroid/content/res/Resources;->getConfiguration()Landroid/content/res/Configuration;

    .line 62
    .line 63
    .line 64
    move-result-object v1

    .line 65
    invoke-direct {v0, v1}, Landroid/content/res/Configuration;-><init>(Landroid/content/res/Configuration;)V

    .line 66
    .line 67
    .line 68
    iput-object v0, p1, Lj8;->N0:Landroid/content/res/Configuration;

    .line 69
    .line 70
    const/4 v0, 0x0

    .line 71
    invoke-virtual {p1, v0, v0}, Lj8;->o(ZZ)Z

    .line 72
    .line 73
    .line 74
    iget-object p1, p0, Lk7;->mResources:Landroid/content/res/Resources;

    .line 75
    .line 76
    if-eqz p1, :cond_2

    .line 77
    .line 78
    invoke-super {p0}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 79
    .line 80
    .line 81
    move-result-object p1

    .line 82
    invoke-virtual {p1}, Landroid/content/res/Resources;->getConfiguration()Landroid/content/res/Configuration;

    .line 83
    .line 84
    .line 85
    move-result-object p1

    .line 86
    invoke-super {p0}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 87
    .line 88
    .line 89
    move-result-object v0

    .line 90
    invoke-virtual {v0}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 91
    .line 92
    .line 93
    move-result-object v0

    .line 94
    iget-object p0, p0, Lk7;->mResources:Landroid/content/res/Resources;

    .line 95
    .line 96
    invoke-virtual {p0, p1, v0}, Landroid/content/res/Resources;->updateConfiguration(Landroid/content/res/Configuration;Landroid/util/DisplayMetrics;)V

    .line 97
    .line 98
    .line 99
    :cond_2
    return-void

    .line 100
    :goto_0
    :try_start_3
    monitor-exit v2
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 101
    :try_start_4
    throw p0

    .line 102
    :catchall_0
    move-exception p0

    .line 103
    goto :goto_0

    .line 104
    :goto_1
    monitor-exit v0
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 105
    throw p0

    .line 106
    :catchall_1
    move-exception p0

    .line 107
    goto :goto_1
.end method

.method public onContentChanged()V
    .locals 0

    .line 1
    invoke-virtual {p0}, Lk7;->onSupportContentChanged()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public onCreateSupportNavigateUpTaskStack(Ldw2;)V
    .locals 3

    .line 1
    iget-object v0, p1, Ldw2;->W:Ljava/util/ArrayList;

    .line 2
    .line 3
    iget-object p1, p1, Ldw2;->X:Lk7;

    .line 4
    .line 5
    invoke-virtual {p0}, Lk7;->getSupportParentActivityIntent()Landroid/content/Intent;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    if-nez v1, :cond_0

    .line 10
    .line 11
    invoke-static {p0}, Lzj3;->a(Lk7;)Landroid/content/Intent;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    :cond_0
    if-eqz v1, :cond_3

    .line 16
    .line 17
    invoke-virtual {v1}, Landroid/content/Intent;->getComponent()Landroid/content/ComponentName;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    if-nez p0, :cond_1

    .line 22
    .line 23
    invoke-virtual {p1}, Landroid/content/Context;->getPackageManager()Landroid/content/pm/PackageManager;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    invoke-virtual {v1, p0}, Landroid/content/Intent;->resolveActivity(Landroid/content/pm/PackageManager;)Landroid/content/ComponentName;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    :cond_1
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 32
    .line 33
    .line 34
    move-result v2

    .line 35
    :try_start_0
    invoke-static {p1, p0}, Lzj3;->b(Lk7;Landroid/content/ComponentName;)Landroid/content/Intent;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    :goto_0
    if-eqz p0, :cond_2

    .line 40
    .line 41
    invoke-virtual {v0, v2, p0}, Ljava/util/ArrayList;->add(ILjava/lang/Object;)V

    .line 42
    .line 43
    .line 44
    invoke-virtual {p0}, Landroid/content/Intent;->getComponent()Landroid/content/ComponentName;

    .line 45
    .line 46
    .line 47
    move-result-object p0

    .line 48
    invoke-static {p1, p0}, Lzj3;->b(Lk7;Landroid/content/ComponentName;)Landroid/content/Intent;

    .line 49
    .line 50
    .line 51
    move-result-object p0
    :try_end_0
    .catch Landroid/content/pm/PackageManager$NameNotFoundException; {:try_start_0 .. :try_end_0} :catch_0

    .line 52
    goto :goto_0

    .line 53
    :cond_2
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 54
    .line 55
    .line 56
    return-void

    .line 57
    :catch_0
    move-exception p0

    .line 58
    const-string p1, "TaskStackBuilder"

    .line 59
    .line 60
    const-string v0, "Bad ComponentName while traversing activity parent metadata"

    .line 61
    .line 62
    invoke-static {p1, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 63
    .line 64
    .line 65
    new-instance p1, Ljava/lang/IllegalArgumentException;

    .line 66
    .line 67
    invoke-direct {p1, p0}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/Throwable;)V

    .line 68
    .line 69
    .line 70
    throw p1

    .line 71
    :cond_3
    return-void
.end method

.method public onDestroy()V
    .locals 0

    .line 1
    invoke-super {p0}, Landroidx/fragment/app/r;->onDestroy()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lk7;->getDelegate()Lw7;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    invoke-virtual {p0}, Lw7;->e()V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public onKeyDown(ILandroid/view/KeyEvent;)Z
    .locals 2

    .line 1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 v1, 0x1a

    .line 4
    .line 5
    if-ge v0, v1, :cond_0

    .line 6
    .line 7
    invoke-virtual {p2}, Landroid/view/KeyEvent;->isCtrlPressed()Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-nez v0, :cond_0

    .line 12
    .line 13
    invoke-virtual {p2}, Landroid/view/KeyEvent;->getMetaState()I

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    invoke-static {v0}, Landroid/view/KeyEvent;->metaStateHasNoModifiers(I)Z

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    if-nez v0, :cond_0

    .line 22
    .line 23
    invoke-virtual {p2}, Landroid/view/KeyEvent;->getRepeatCount()I

    .line 24
    .line 25
    .line 26
    move-result v0

    .line 27
    if-nez v0, :cond_0

    .line 28
    .line 29
    invoke-virtual {p2}, Landroid/view/KeyEvent;->getKeyCode()I

    .line 30
    .line 31
    .line 32
    move-result v0

    .line 33
    invoke-static {v0}, Landroid/view/KeyEvent;->isModifierKey(I)Z

    .line 34
    .line 35
    .line 36
    move-result v0

    .line 37
    if-nez v0, :cond_0

    .line 38
    .line 39
    invoke-virtual {p0}, Landroid/app/Activity;->getWindow()Landroid/view/Window;

    .line 40
    .line 41
    .line 42
    move-result-object v0

    .line 43
    if-eqz v0, :cond_0

    .line 44
    .line 45
    invoke-virtual {v0}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    .line 46
    .line 47
    .line 48
    move-result-object v1

    .line 49
    if-eqz v1, :cond_0

    .line 50
    .line 51
    invoke-virtual {v0}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    .line 52
    .line 53
    .line 54
    move-result-object v0

    .line 55
    invoke-virtual {v0, p2}, Landroid/view/View;->dispatchKeyShortcutEvent(Landroid/view/KeyEvent;)Z

    .line 56
    .line 57
    .line 58
    move-result v0

    .line 59
    if-eqz v0, :cond_0

    .line 60
    .line 61
    const/4 p0, 0x1

    .line 62
    return p0

    .line 63
    :cond_0
    invoke-super {p0, p1, p2}, Landroid/app/Activity;->onKeyDown(ILandroid/view/KeyEvent;)Z

    .line 64
    .line 65
    .line 66
    move-result p0

    .line 67
    return p0
.end method

.method public onLocalesChanged(Ljn1;)V
    .locals 0

    .line 1
    return-void
.end method

.method public final onMenuItemSelected(ILandroid/view/MenuItem;)Z
    .locals 1

    .line 1
    invoke-super {p0, p1, p2}, Landroidx/fragment/app/r;->onMenuItemSelected(ILandroid/view/MenuItem;)Z

    .line 2
    .line 3
    .line 4
    move-result p1

    .line 5
    if-eqz p1, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x1

    .line 8
    return p0

    .line 9
    :cond_0
    invoke-virtual {p0}, Lk7;->getSupportActionBar()Ls1;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    invoke-interface {p2}, Landroid/view/MenuItem;->getItemId()I

    .line 14
    .line 15
    .line 16
    move-result p2

    .line 17
    const v0, 0x102002c

    .line 18
    .line 19
    .line 20
    if-ne p2, v0, :cond_1

    .line 21
    .line 22
    if-eqz p1, :cond_1

    .line 23
    .line 24
    invoke-virtual {p1}, Ls1;->d()I

    .line 25
    .line 26
    .line 27
    move-result p1

    .line 28
    and-int/lit8 p1, p1, 0x4

    .line 29
    .line 30
    if-eqz p1, :cond_1

    .line 31
    .line 32
    invoke-virtual {p0}, Lk7;->onSupportNavigateUp()Z

    .line 33
    .line 34
    .line 35
    move-result p0

    .line 36
    return p0

    .line 37
    :cond_1
    const/4 p0, 0x0

    .line 38
    return p0
.end method

.method public onMenuOpened(ILandroid/view/Menu;)Z
    .locals 0

    .line 1
    invoke-super {p0, p1, p2}, Landroid/app/Activity;->onMenuOpened(ILandroid/view/Menu;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public onNightModeChanged(I)V
    .locals 0

    .line 1
    return-void
.end method

.method public onPanelClosed(ILandroid/view/Menu;)V
    .locals 0

    .line 1
    invoke-super {p0, p1, p2}, Lh40;->onPanelClosed(ILandroid/view/Menu;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public onPostCreate(Landroid/os/Bundle;)V
    .locals 0

    .line 1
    invoke-super {p0, p1}, Landroid/app/Activity;->onPostCreate(Landroid/os/Bundle;)V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lk7;->getDelegate()Lw7;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    check-cast p0, Lj8;

    .line 9
    .line 10
    invoke-virtual {p0}, Lj8;->x()V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public onPostResume()V
    .locals 1

    .line 1
    invoke-super {p0}, Landroidx/fragment/app/r;->onPostResume()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lk7;->getDelegate()Lw7;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    check-cast p0, Lj8;

    .line 9
    .line 10
    invoke-virtual {p0}, Lj8;->B()V

    .line 11
    .line 12
    .line 13
    iget-object p0, p0, Lj8;->k0:Ls1;

    .line 14
    .line 15
    if-eqz p0, :cond_0

    .line 16
    .line 17
    const/4 v0, 0x1

    .line 18
    invoke-virtual {p0, v0}, Ls1;->m(Z)V

    .line 19
    .line 20
    .line 21
    :cond_0
    return-void
.end method

.method public onPrepareSupportNavigateUpTaskStack(Ldw2;)V
    .locals 0

    .line 1
    return-void
.end method

.method public onStart()V
    .locals 2

    .line 1
    invoke-super {p0}, Landroidx/fragment/app/r;->onStart()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lk7;->getDelegate()Lw7;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    check-cast p0, Lj8;

    .line 9
    .line 10
    const/4 v0, 0x1

    .line 11
    const/4 v1, 0x0

    .line 12
    invoke-virtual {p0, v0, v1}, Lj8;->o(ZZ)Z

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public onStop()V
    .locals 1

    .line 1
    invoke-super {p0}, Landroidx/fragment/app/r;->onStop()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lk7;->getDelegate()Lw7;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    check-cast p0, Lj8;

    .line 9
    .line 10
    invoke-virtual {p0}, Lj8;->B()V

    .line 11
    .line 12
    .line 13
    iget-object p0, p0, Lj8;->k0:Ls1;

    .line 14
    .line 15
    if-eqz p0, :cond_0

    .line 16
    .line 17
    const/4 v0, 0x0

    .line 18
    invoke-virtual {p0, v0}, Ls1;->m(Z)V

    .line 19
    .line 20
    .line 21
    :cond_0
    return-void
.end method

.method public onSupportActionModeFinished(Lm2;)V
    .locals 0

    .line 1
    return-void
.end method

.method public onSupportActionModeStarted(Lm2;)V
    .locals 0

    .line 1
    return-void
.end method

.method public onSupportContentChanged()V
    .locals 0
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation

    .line 1
    return-void
.end method

.method public onSupportNavigateUp()Z
    .locals 5

    .line 1
    invoke-virtual {p0}, Lk7;->getSupportParentActivityIntent()Landroid/content/Intent;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const/4 v1, 0x0

    .line 6
    if-eqz v0, :cond_2

    .line 7
    .line 8
    invoke-virtual {p0, v0}, Lk7;->supportShouldUpRecreateTask(Landroid/content/Intent;)Z

    .line 9
    .line 10
    .line 11
    move-result v2

    .line 12
    if-eqz v2, :cond_1

    .line 13
    .line 14
    new-instance v0, Ldw2;

    .line 15
    .line 16
    invoke-direct {v0, p0}, Ldw2;-><init>(Lk7;)V

    .line 17
    .line 18
    .line 19
    invoke-virtual {p0, v0}, Lk7;->onCreateSupportNavigateUpTaskStack(Ldw2;)V

    .line 20
    .line 21
    .line 22
    invoke-virtual {p0, v0}, Lk7;->onPrepareSupportNavigateUpTaskStack(Ldw2;)V

    .line 23
    .line 24
    .line 25
    iget-object v2, v0, Ldw2;->W:Ljava/util/ArrayList;

    .line 26
    .line 27
    invoke-virtual {v2}, Ljava/util/ArrayList;->isEmpty()Z

    .line 28
    .line 29
    .line 30
    move-result v3

    .line 31
    if-nez v3, :cond_0

    .line 32
    .line 33
    new-array v3, v1, [Landroid/content/Intent;

    .line 34
    .line 35
    invoke-virtual {v2, v3}, Ljava/util/ArrayList;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-result-object v2

    .line 39
    check-cast v2, [Landroid/content/Intent;

    .line 40
    .line 41
    new-instance v3, Landroid/content/Intent;

    .line 42
    .line 43
    aget-object v4, v2, v1

    .line 44
    .line 45
    invoke-direct {v3, v4}, Landroid/content/Intent;-><init>(Landroid/content/Intent;)V

    .line 46
    .line 47
    .line 48
    const v4, 0x1000c000

    .line 49
    .line 50
    .line 51
    invoke-virtual {v3, v4}, Landroid/content/Intent;->addFlags(I)Landroid/content/Intent;

    .line 52
    .line 53
    .line 54
    move-result-object v3

    .line 55
    aput-object v3, v2, v1

    .line 56
    .line 57
    iget-object v0, v0, Ldw2;->X:Lk7;

    .line 58
    .line 59
    const/4 v1, 0x0

    .line 60
    invoke-virtual {v0, v2, v1}, Landroid/content/Context;->startActivities([Landroid/content/Intent;Landroid/os/Bundle;)V

    .line 61
    .line 62
    .line 63
    :try_start_0
    invoke-virtual {p0}, Landroid/app/Activity;->finishAffinity()V
    :try_end_0
    .catch Ljava/lang/IllegalStateException; {:try_start_0 .. :try_end_0} :catch_0

    .line 64
    .line 65
    .line 66
    goto :goto_0

    .line 67
    :catch_0
    invoke-virtual {p0}, Landroid/app/Activity;->finish()V

    .line 68
    .line 69
    .line 70
    goto :goto_0

    .line 71
    :cond_0
    const-string p0, "No intents added to TaskStackBuilder; cannot startActivities"

    .line 72
    .line 73
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 74
    .line 75
    .line 76
    return v1

    .line 77
    :cond_1
    invoke-virtual {p0, v0}, Lk7;->supportNavigateUpTo(Landroid/content/Intent;)V

    .line 78
    .line 79
    .line 80
    :goto_0
    const/4 p0, 0x1

    .line 81
    return p0

    .line 82
    :cond_2
    return v1
.end method

.method public onTitleChanged(Ljava/lang/CharSequence;I)V
    .locals 0

    .line 1
    invoke-super {p0, p1, p2}, Landroid/app/Activity;->onTitleChanged(Ljava/lang/CharSequence;I)V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lk7;->getDelegate()Lw7;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    invoke-virtual {p0, p1}, Lw7;->l(Ljava/lang/CharSequence;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public onWindowStartingSupportActionMode(Ll2;)Lm2;
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return-object p0
.end method

.method public openOptionsMenu()V
    .locals 3

    .line 1
    invoke-virtual {p0}, Lk7;->getSupportActionBar()Ls1;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {p0}, Landroid/app/Activity;->getWindow()Landroid/view/Window;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    const/4 v2, 0x0

    .line 10
    invoke-virtual {v1, v2}, Landroid/view/Window;->hasFeature(I)Z

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    if-eqz v1, :cond_1

    .line 15
    .line 16
    if-eqz v0, :cond_0

    .line 17
    .line 18
    invoke-virtual {v0}, Ls1;->k()Z

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    if-nez v0, :cond_1

    .line 23
    .line 24
    :cond_0
    invoke-super {p0}, Landroid/app/Activity;->openOptionsMenu()V

    .line 25
    .line 26
    .line 27
    :cond_1
    return-void
.end method

.method public setContentView(I)V
    .locals 0

    .line 1
    invoke-virtual {p0}, Lk7;->e()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lk7;->getDelegate()Lw7;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    invoke-virtual {p0, p1}, Lw7;->h(I)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public setContentView(Landroid/view/View;)V
    .locals 0

    .line 12
    invoke-virtual {p0}, Lk7;->e()V

    .line 13
    invoke-virtual {p0}, Lk7;->getDelegate()Lw7;

    move-result-object p0

    invoke-virtual {p0, p1}, Lw7;->i(Landroid/view/View;)V

    return-void
.end method

.method public setContentView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V
    .locals 0

    .line 14
    invoke-virtual {p0}, Lk7;->e()V

    .line 15
    invoke-virtual {p0}, Lk7;->getDelegate()Lw7;

    move-result-object p0

    invoke-virtual {p0, p1, p2}, Lw7;->j(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    return-void
.end method

.method public setSupportActionBar(Landroidx/appcompat/widget/Toolbar;)V
    .locals 3

    .line 1
    invoke-virtual {p0}, Lk7;->getDelegate()Lw7;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Lj8;

    .line 6
    .line 7
    iget-object v0, p0, Lj8;->f0:Ljava/lang/Object;

    .line 8
    .line 9
    instance-of v0, v0, Landroid/app/Activity;

    .line 10
    .line 11
    if-nez v0, :cond_0

    .line 12
    .line 13
    return-void

    .line 14
    :cond_0
    invoke-virtual {p0}, Lj8;->B()V

    .line 15
    .line 16
    .line 17
    iget-object v0, p0, Lj8;->k0:Ls1;

    .line 18
    .line 19
    instance-of v1, v0, Lz93;

    .line 20
    .line 21
    if-nez v1, :cond_4

    .line 22
    .line 23
    const/4 v1, 0x0

    .line 24
    iput-object v1, p0, Lj8;->l0:Lpr2;

    .line 25
    .line 26
    if-eqz v0, :cond_1

    .line 27
    .line 28
    invoke-virtual {v0}, Ls1;->h()V

    .line 29
    .line 30
    .line 31
    :cond_1
    iput-object v1, p0, Lj8;->k0:Ls1;

    .line 32
    .line 33
    if-eqz p1, :cond_3

    .line 34
    .line 35
    new-instance v0, Lcy2;

    .line 36
    .line 37
    iget-object v1, p0, Lj8;->f0:Ljava/lang/Object;

    .line 38
    .line 39
    instance-of v2, v1, Landroid/app/Activity;

    .line 40
    .line 41
    if-eqz v2, :cond_2

    .line 42
    .line 43
    check-cast v1, Landroid/app/Activity;

    .line 44
    .line 45
    invoke-virtual {v1}, Landroid/app/Activity;->getTitle()Ljava/lang/CharSequence;

    .line 46
    .line 47
    .line 48
    move-result-object v1

    .line 49
    goto :goto_0

    .line 50
    :cond_2
    iget-object v1, p0, Lj8;->m0:Ljava/lang/CharSequence;

    .line 51
    .line 52
    :goto_0
    iget-object v2, p0, Lj8;->i0:Ld8;

    .line 53
    .line 54
    invoke-direct {v0, p1, v1, v2}, Lcy2;-><init>(Landroidx/appcompat/widget/Toolbar;Ljava/lang/CharSequence;Ld8;)V

    .line 55
    .line 56
    .line 57
    iput-object v0, p0, Lj8;->k0:Ls1;

    .line 58
    .line 59
    iget-object v1, p0, Lj8;->i0:Ld8;

    .line 60
    .line 61
    iget-object v0, v0, Lcy2;->c:Lsr2;

    .line 62
    .line 63
    iput-object v0, v1, Ld8;->X:Lsr2;

    .line 64
    .line 65
    const/4 v0, 0x1

    .line 66
    invoke-virtual {p1, v0}, Landroidx/appcompat/widget/Toolbar;->setBackInvokedCallbackEnabled(Z)V

    .line 67
    .line 68
    .line 69
    goto :goto_1

    .line 70
    :cond_3
    iget-object p1, p0, Lj8;->i0:Ld8;

    .line 71
    .line 72
    iput-object v1, p1, Ld8;->X:Lsr2;

    .line 73
    .line 74
    :goto_1
    invoke-virtual {p0}, Lj8;->b()V

    .line 75
    .line 76
    .line 77
    return-void

    .line 78
    :cond_4
    const-string p0, "This Activity already has an action bar supplied by the window decor. Do not request Window.FEATURE_SUPPORT_ACTION_BAR and set windowActionBar to false in your theme to use a Toolbar instead."

    .line 79
    .line 80
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 81
    .line 82
    .line 83
    return-void
.end method

.method public setSupportProgress(I)V
    .locals 0
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation

    .line 1
    return-void
.end method

.method public setSupportProgressBarIndeterminate(Z)V
    .locals 0
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation

    .line 1
    return-void
.end method

.method public setSupportProgressBarIndeterminateVisibility(Z)V
    .locals 0
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation

    .line 1
    return-void
.end method

.method public setSupportProgressBarVisibility(Z)V
    .locals 0
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation

    .line 1
    return-void
.end method

.method public setTheme(I)V
    .locals 0

    .line 1
    invoke-super {p0, p1}, Landroid/content/Context;->setTheme(I)V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lk7;->getDelegate()Lw7;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    check-cast p0, Lj8;

    .line 9
    .line 10
    iput p1, p0, Lj8;->P0:I

    .line 11
    .line 12
    return-void
.end method

.method public startSupportActionMode(Ll2;)Lm2;
    .locals 0

    .line 1
    invoke-virtual {p0}, Lk7;->getDelegate()Lw7;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0, p1}, Lw7;->n(Ll2;)Lm2;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method

.method public supportInvalidateOptionsMenu()V
    .locals 0

    .line 1
    invoke-virtual {p0}, Lk7;->getDelegate()Lw7;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Lw7;->b()V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public supportNavigateUpTo(Landroid/content/Intent;)V
    .locals 0

    .line 1
    invoke-virtual {p0, p1}, Landroid/app/Activity;->navigateUpTo(Landroid/content/Intent;)Z

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public supportRequestWindowFeature(I)Z
    .locals 0

    .line 1
    invoke-virtual {p0}, Lk7;->getDelegate()Lw7;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0, p1}, Lw7;->g(I)Z

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    return p0
.end method

.method public supportShouldUpRecreateTask(Landroid/content/Intent;)Z
    .locals 0

    .line 1
    invoke-virtual {p0, p1}, Landroid/app/Activity;->shouldUpRecreateTask(Landroid/content/Intent;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method
