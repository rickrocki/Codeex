.class public final Le3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/os/Parcelable$Creator;


# instance fields
.field public final synthetic a:B


# direct methods
.method public synthetic constructor <init>(B)V
    .locals 0

    .line 1
    iput-byte p1, p0, Le3;->a:B

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final createFromParcel(Landroid/os/Parcel;)Ljava/lang/Object;
    .locals 21

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    iget-byte v0, v0, Le3;->a:B

    .line 6
    .line 7
    const/4 v2, 0x3

    .line 8
    const/4 v3, 0x2

    .line 9
    const/4 v4, 0x1

    .line 10
    const/4 v5, 0x0

    .line 11
    const/4 v6, 0x0

    .line 12
    packed-switch v0, :pswitch_data_0

    .line 13
    .line 14
    .line 15
    invoke-static {v1}, Lgx3;->o(Landroid/os/Parcel;)I

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    move v8, v5

    .line 20
    move v11, v8

    .line 21
    move v12, v11

    .line 22
    move v13, v12

    .line 23
    move-object v9, v6

    .line 24
    move-object v10, v9

    .line 25
    move-object v14, v10

    .line 26
    move-object v15, v14

    .line 27
    move-object/from16 v17, v15

    .line 28
    .line 29
    :goto_0
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 30
    .line 31
    .line 32
    move-result v2

    .line 33
    if-ge v2, v0, :cond_0

    .line 34
    .line 35
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 36
    .line 37
    .line 38
    move-result v2

    .line 39
    int-to-char v3, v2

    .line 40
    packed-switch v3, :pswitch_data_1

    .line 41
    .line 42
    .line 43
    invoke-static {v2, v1}, Lgx3;->n(ILandroid/os/Parcel;)V

    .line 44
    .line 45
    .line 46
    goto :goto_0

    .line 47
    :pswitch_0
    invoke-static {v2, v1}, Lgx3;->d(ILandroid/os/Parcel;)Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object v17

    .line 51
    goto :goto_0

    .line 52
    :pswitch_1
    sget-object v3, Lm11;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 53
    .line 54
    invoke-static {v1, v2, v3}, Lgx3;->g(Landroid/os/Parcel;ILandroid/os/Parcelable$Creator;)Ljava/util/ArrayList;

    .line 55
    .line 56
    .line 57
    move-result-object v6

    .line 58
    goto :goto_0

    .line 59
    :pswitch_2
    invoke-static {v2, v1}, Lgx3;->d(ILandroid/os/Parcel;)Ljava/lang/String;

    .line 60
    .line 61
    .line 62
    move-result-object v15

    .line 63
    goto :goto_0

    .line 64
    :pswitch_3
    invoke-static {v2, v1}, Lgx3;->d(ILandroid/os/Parcel;)Ljava/lang/String;

    .line 65
    .line 66
    .line 67
    move-result-object v14

    .line 68
    goto :goto_0

    .line 69
    :pswitch_4
    invoke-static {v2, v1}, Lgx3;->i(ILandroid/os/Parcel;)Z

    .line 70
    .line 71
    .line 72
    move-result v13

    .line 73
    goto :goto_0

    .line 74
    :pswitch_5
    invoke-static {v2, v1}, Lgx3;->i(ILandroid/os/Parcel;)Z

    .line 75
    .line 76
    .line 77
    move-result v12

    .line 78
    goto :goto_0

    .line 79
    :pswitch_6
    invoke-static {v2, v1}, Lgx3;->i(ILandroid/os/Parcel;)Z

    .line 80
    .line 81
    .line 82
    move-result v11

    .line 83
    goto :goto_0

    .line 84
    :pswitch_7
    sget-object v3, Landroid/accounts/Account;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 85
    .line 86
    invoke-static {v1, v2, v3}, Lgx3;->c(Landroid/os/Parcel;ILandroid/os/Parcelable$Creator;)Landroid/os/Parcelable;

    .line 87
    .line 88
    .line 89
    move-result-object v2

    .line 90
    move-object v10, v2

    .line 91
    check-cast v10, Landroid/accounts/Account;

    .line 92
    .line 93
    goto :goto_0

    .line 94
    :pswitch_8
    sget-object v3, Lcom/google/android/gms/common/api/Scope;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 95
    .line 96
    invoke-static {v1, v2, v3}, Lgx3;->g(Landroid/os/Parcel;ILandroid/os/Parcelable$Creator;)Ljava/util/ArrayList;

    .line 97
    .line 98
    .line 99
    move-result-object v9

    .line 100
    goto :goto_0

    .line 101
    :pswitch_9
    invoke-static {v2, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 102
    .line 103
    .line 104
    move-result v8

    .line 105
    goto :goto_0

    .line 106
    :cond_0
    invoke-static {v0, v1}, Lgx3;->h(ILandroid/os/Parcel;)V

    .line 107
    .line 108
    .line 109
    new-instance v7, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;

    .line 110
    .line 111
    invoke-static {v6}, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;->c(Ljava/util/ArrayList;)Ljava/util/HashMap;

    .line 112
    .line 113
    .line 114
    move-result-object v16

    .line 115
    invoke-direct/range {v7 .. v17}, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;-><init>(ILjava/util/ArrayList;Landroid/accounts/Account;ZZZLjava/lang/String;Ljava/lang/String;Ljava/util/HashMap;Ljava/lang/String;)V

    .line 116
    .line 117
    .line 118
    return-object v7

    .line 119
    :pswitch_a
    invoke-static {v1}, Lgx3;->o(Landroid/os/Parcel;)I

    .line 120
    .line 121
    .line 122
    move-result v0

    .line 123
    move v2, v5

    .line 124
    :goto_1
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 125
    .line 126
    .line 127
    move-result v6

    .line 128
    if-ge v6, v0, :cond_3

    .line 129
    .line 130
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 131
    .line 132
    .line 133
    move-result v6

    .line 134
    int-to-char v7, v6

    .line 135
    if-eq v7, v4, :cond_2

    .line 136
    .line 137
    if-eq v7, v3, :cond_1

    .line 138
    .line 139
    invoke-static {v6, v1}, Lgx3;->n(ILandroid/os/Parcel;)V

    .line 140
    .line 141
    .line 142
    goto :goto_1

    .line 143
    :cond_1
    invoke-static {v6, v1}, Lgx3;->i(ILandroid/os/Parcel;)Z

    .line 144
    .line 145
    .line 146
    move-result v2

    .line 147
    goto :goto_1

    .line 148
    :cond_2
    invoke-static {v6, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 149
    .line 150
    .line 151
    move-result v5

    .line 152
    goto :goto_1

    .line 153
    :cond_3
    invoke-static {v0, v1}, Lgx3;->h(ILandroid/os/Parcel;)V

    .line 154
    .line 155
    .line 156
    new-instance v0, Lht1;

    .line 157
    .line 158
    invoke-direct {v0, v5, v2}, Lht1;-><init>(IZ)V

    .line 159
    .line 160
    .line 161
    return-object v0

    .line 162
    :pswitch_b
    invoke-static {v1}, Lgx3;->o(Landroid/os/Parcel;)I

    .line 163
    .line 164
    .line 165
    move-result v0

    .line 166
    move-object v7, v6

    .line 167
    move-object v8, v7

    .line 168
    :goto_2
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 169
    .line 170
    .line 171
    move-result v9

    .line 172
    if-ge v9, v0, :cond_8

    .line 173
    .line 174
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 175
    .line 176
    .line 177
    move-result v9

    .line 178
    int-to-char v10, v9

    .line 179
    if-eq v10, v4, :cond_7

    .line 180
    .line 181
    if-eq v10, v3, :cond_6

    .line 182
    .line 183
    if-eq v10, v2, :cond_5

    .line 184
    .line 185
    const/4 v11, 0x4

    .line 186
    if-eq v10, v11, :cond_4

    .line 187
    .line 188
    invoke-static {v9, v1}, Lgx3;->n(ILandroid/os/Parcel;)V

    .line 189
    .line 190
    .line 191
    goto :goto_2

    .line 192
    :cond_4
    invoke-static {v9, v1}, Lgx3;->d(ILandroid/os/Parcel;)Ljava/lang/String;

    .line 193
    .line 194
    .line 195
    move-result-object v8

    .line 196
    goto :goto_2

    .line 197
    :cond_5
    invoke-static {v9, v1}, Lgx3;->d(ILandroid/os/Parcel;)Ljava/lang/String;

    .line 198
    .line 199
    .line 200
    move-result-object v7

    .line 201
    goto :goto_2

    .line 202
    :cond_6
    invoke-static {v9, v1}, Lgx3;->i(ILandroid/os/Parcel;)Z

    .line 203
    .line 204
    .line 205
    move-result v5

    .line 206
    goto :goto_2

    .line 207
    :cond_7
    sget-object v6, Lrq0;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 208
    .line 209
    invoke-static {v1, v9, v6}, Lgx3;->g(Landroid/os/Parcel;ILandroid/os/Parcelable$Creator;)Ljava/util/ArrayList;

    .line 210
    .line 211
    .line 212
    move-result-object v6

    .line 213
    goto :goto_2

    .line 214
    :cond_8
    invoke-static {v0, v1}, Lgx3;->h(ILandroid/os/Parcel;)V

    .line 215
    .line 216
    .line 217
    new-instance v0, Lg7;

    .line 218
    .line 219
    invoke-direct {v0, v6, v5, v7, v8}, Lg7;-><init>(Ljava/util/ArrayList;ZLjava/lang/String;Ljava/lang/String;)V

    .line 220
    .line 221
    .line 222
    return-object v0

    .line 223
    :pswitch_c
    invoke-static {v1}, Lgx3;->o(Landroid/os/Parcel;)I

    .line 224
    .line 225
    .line 226
    move-result v0

    .line 227
    const-wide/16 v2, 0x0

    .line 228
    .line 229
    move-wide v15, v2

    .line 230
    move v8, v5

    .line 231
    move-object v9, v6

    .line 232
    move-object v10, v9

    .line 233
    move-object v11, v10

    .line 234
    move-object v12, v11

    .line 235
    move-object v13, v12

    .line 236
    move-object v14, v13

    .line 237
    move-object/from16 v17, v14

    .line 238
    .line 239
    move-object/from16 v18, v17

    .line 240
    .line 241
    move-object/from16 v19, v18

    .line 242
    .line 243
    move-object/from16 v20, v19

    .line 244
    .line 245
    :goto_3
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 246
    .line 247
    .line 248
    move-result v2

    .line 249
    if-ge v2, v0, :cond_9

    .line 250
    .line 251
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 252
    .line 253
    .line 254
    move-result v2

    .line 255
    int-to-char v3, v2

    .line 256
    packed-switch v3, :pswitch_data_2

    .line 257
    .line 258
    .line 259
    invoke-static {v2, v1}, Lgx3;->n(ILandroid/os/Parcel;)V

    .line 260
    .line 261
    .line 262
    goto :goto_3

    .line 263
    :pswitch_d
    invoke-static {v2, v1}, Lgx3;->d(ILandroid/os/Parcel;)Ljava/lang/String;

    .line 264
    .line 265
    .line 266
    move-result-object v2

    .line 267
    move-object/from16 v20, v2

    .line 268
    .line 269
    goto :goto_3

    .line 270
    :pswitch_e
    invoke-static {v2, v1}, Lgx3;->d(ILandroid/os/Parcel;)Ljava/lang/String;

    .line 271
    .line 272
    .line 273
    move-result-object v2

    .line 274
    move-object/from16 v19, v2

    .line 275
    .line 276
    goto :goto_3

    .line 277
    :pswitch_f
    sget-object v3, Lcom/google/android/gms/common/api/Scope;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 278
    .line 279
    invoke-static {v1, v2, v3}, Lgx3;->g(Landroid/os/Parcel;ILandroid/os/Parcelable$Creator;)Ljava/util/ArrayList;

    .line 280
    .line 281
    .line 282
    move-result-object v2

    .line 283
    move-object/from16 v18, v2

    .line 284
    .line 285
    goto :goto_3

    .line 286
    :pswitch_10
    invoke-static {v2, v1}, Lgx3;->d(ILandroid/os/Parcel;)Ljava/lang/String;

    .line 287
    .line 288
    .line 289
    move-result-object v2

    .line 290
    move-object/from16 v17, v2

    .line 291
    .line 292
    goto :goto_3

    .line 293
    :pswitch_11
    invoke-static {v2, v1}, Lgx3;->l(ILandroid/os/Parcel;)J

    .line 294
    .line 295
    .line 296
    move-result-wide v2

    .line 297
    move-wide v15, v2

    .line 298
    goto :goto_3

    .line 299
    :pswitch_12
    invoke-static {v2, v1}, Lgx3;->d(ILandroid/os/Parcel;)Ljava/lang/String;

    .line 300
    .line 301
    .line 302
    move-result-object v2

    .line 303
    move-object v14, v2

    .line 304
    goto :goto_3

    .line 305
    :pswitch_13
    sget-object v3, Landroid/net/Uri;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 306
    .line 307
    invoke-static {v1, v2, v3}, Lgx3;->c(Landroid/os/Parcel;ILandroid/os/Parcelable$Creator;)Landroid/os/Parcelable;

    .line 308
    .line 309
    .line 310
    move-result-object v2

    .line 311
    check-cast v2, Landroid/net/Uri;

    .line 312
    .line 313
    move-object v13, v2

    .line 314
    goto :goto_3

    .line 315
    :pswitch_14
    invoke-static {v2, v1}, Lgx3;->d(ILandroid/os/Parcel;)Ljava/lang/String;

    .line 316
    .line 317
    .line 318
    move-result-object v2

    .line 319
    move-object v12, v2

    .line 320
    goto :goto_3

    .line 321
    :pswitch_15
    invoke-static {v2, v1}, Lgx3;->d(ILandroid/os/Parcel;)Ljava/lang/String;

    .line 322
    .line 323
    .line 324
    move-result-object v2

    .line 325
    move-object v11, v2

    .line 326
    goto :goto_3

    .line 327
    :pswitch_16
    invoke-static {v2, v1}, Lgx3;->d(ILandroid/os/Parcel;)Ljava/lang/String;

    .line 328
    .line 329
    .line 330
    move-result-object v2

    .line 331
    move-object v10, v2

    .line 332
    goto :goto_3

    .line 333
    :pswitch_17
    invoke-static {v2, v1}, Lgx3;->d(ILandroid/os/Parcel;)Ljava/lang/String;

    .line 334
    .line 335
    .line 336
    move-result-object v2

    .line 337
    move-object v9, v2

    .line 338
    goto :goto_3

    .line 339
    :pswitch_18
    invoke-static {v2, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 340
    .line 341
    .line 342
    move-result v2

    .line 343
    move v8, v2

    .line 344
    goto :goto_3

    .line 345
    :cond_9
    invoke-static {v0, v1}, Lgx3;->h(ILandroid/os/Parcel;)V

    .line 346
    .line 347
    .line 348
    new-instance v7, Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;

    .line 349
    .line 350
    invoke-direct/range {v7 .. v20}, Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;-><init>(ILjava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Landroid/net/Uri;Ljava/lang/String;JLjava/lang/String;Ljava/util/ArrayList;Ljava/lang/String;Ljava/lang/String;)V

    .line 351
    .line 352
    .line 353
    return-object v7

    .line 354
    :pswitch_19
    invoke-static {v1}, Lgx3;->o(Landroid/os/Parcel;)I

    .line 355
    .line 356
    .line 357
    move-result v0

    .line 358
    move-object v7, v6

    .line 359
    move v6, v5

    .line 360
    :goto_4
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 361
    .line 362
    .line 363
    move-result v8

    .line 364
    if-ge v8, v0, :cond_d

    .line 365
    .line 366
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 367
    .line 368
    .line 369
    move-result v8

    .line 370
    int-to-char v9, v8

    .line 371
    if-eq v9, v4, :cond_c

    .line 372
    .line 373
    if-eq v9, v3, :cond_b

    .line 374
    .line 375
    if-eq v9, v2, :cond_a

    .line 376
    .line 377
    invoke-static {v8, v1}, Lgx3;->n(ILandroid/os/Parcel;)V

    .line 378
    .line 379
    .line 380
    goto :goto_4

    .line 381
    :cond_a
    sget-object v7, Landroid/content/Intent;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 382
    .line 383
    invoke-static {v1, v8, v7}, Lgx3;->c(Landroid/os/Parcel;ILandroid/os/Parcelable$Creator;)Landroid/os/Parcelable;

    .line 384
    .line 385
    .line 386
    move-result-object v7

    .line 387
    check-cast v7, Landroid/content/Intent;

    .line 388
    .line 389
    goto :goto_4

    .line 390
    :cond_b
    invoke-static {v8, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 391
    .line 392
    .line 393
    move-result v6

    .line 394
    goto :goto_4

    .line 395
    :cond_c
    invoke-static {v8, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 396
    .line 397
    .line 398
    move-result v5

    .line 399
    goto :goto_4

    .line 400
    :cond_d
    invoke-static {v0, v1}, Lgx3;->h(ILandroid/os/Parcel;)V

    .line 401
    .line 402
    .line 403
    new-instance v0, Lod3;

    .line 404
    .line 405
    invoke-direct {v0, v5, v6, v7}, Lod3;-><init>(IILandroid/content/Intent;)V

    .line 406
    .line 407
    .line 408
    return-object v0

    .line 409
    :pswitch_1a
    invoke-static {v1}, Lgx3;->o(Landroid/os/Parcel;)I

    .line 410
    .line 411
    .line 412
    move-result v0

    .line 413
    :goto_5
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 414
    .line 415
    .line 416
    move-result v2

    .line 417
    if-ge v2, v0, :cond_f

    .line 418
    .line 419
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 420
    .line 421
    .line 422
    move-result v2

    .line 423
    int-to-char v3, v2

    .line 424
    if-eq v3, v4, :cond_e

    .line 425
    .line 426
    invoke-static {v2, v1}, Lgx3;->n(ILandroid/os/Parcel;)V

    .line 427
    .line 428
    .line 429
    goto :goto_5

    .line 430
    :cond_e
    sget-object v3, Landroid/app/PendingIntent;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 431
    .line 432
    invoke-static {v1, v2, v3}, Lgx3;->c(Landroid/os/Parcel;ILandroid/os/Parcelable$Creator;)Landroid/os/Parcelable;

    .line 433
    .line 434
    .line 435
    move-result-object v2

    .line 436
    move-object v6, v2

    .line 437
    check-cast v6, Landroid/app/PendingIntent;

    .line 438
    .line 439
    goto :goto_5

    .line 440
    :cond_f
    invoke-static {v0, v1}, Lgx3;->h(ILandroid/os/Parcel;)V

    .line 441
    .line 442
    .line 443
    new-instance v0, Lgt1;

    .line 444
    .line 445
    invoke-direct {v0, v6}, Lgt1;-><init>(Landroid/app/PendingIntent;)V

    .line 446
    .line 447
    .line 448
    return-object v0

    .line 449
    :pswitch_1b
    invoke-static {v1}, Lgx3;->o(Landroid/os/Parcel;)I

    .line 450
    .line 451
    .line 452
    move-result v0

    .line 453
    :goto_6
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 454
    .line 455
    .line 456
    move-result v2

    .line 457
    if-ge v2, v0, :cond_12

    .line 458
    .line 459
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 460
    .line 461
    .line 462
    move-result v2

    .line 463
    int-to-char v7, v2

    .line 464
    if-eq v7, v4, :cond_11

    .line 465
    .line 466
    if-eq v7, v3, :cond_10

    .line 467
    .line 468
    invoke-static {v2, v1}, Lgx3;->n(ILandroid/os/Parcel;)V

    .line 469
    .line 470
    .line 471
    goto :goto_6

    .line 472
    :cond_10
    sget-object v6, Lts1;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 473
    .line 474
    invoke-static {v1, v2, v6}, Lgx3;->g(Landroid/os/Parcel;ILandroid/os/Parcelable$Creator;)Ljava/util/ArrayList;

    .line 475
    .line 476
    .line 477
    move-result-object v6

    .line 478
    goto :goto_6

    .line 479
    :cond_11
    invoke-static {v2, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 480
    .line 481
    .line 482
    move-result v5

    .line 483
    goto :goto_6

    .line 484
    :cond_12
    invoke-static {v0, v1}, Lgx3;->h(ILandroid/os/Parcel;)V

    .line 485
    .line 486
    .line 487
    new-instance v0, Lfw2;

    .line 488
    .line 489
    invoke-direct {v0, v5, v6}, Lfw2;-><init>(ILjava/util/List;)V

    .line 490
    .line 491
    .line 492
    return-object v0

    .line 493
    :pswitch_1c
    invoke-static {v1}, Lgx3;->o(Landroid/os/Parcel;)I

    .line 494
    .line 495
    .line 496
    move-result v0

    .line 497
    move v2, v5

    .line 498
    :goto_7
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 499
    .line 500
    .line 501
    move-result v6

    .line 502
    if-ge v6, v0, :cond_15

    .line 503
    .line 504
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 505
    .line 506
    .line 507
    move-result v6

    .line 508
    int-to-char v7, v6

    .line 509
    if-eq v7, v4, :cond_14

    .line 510
    .line 511
    if-eq v7, v3, :cond_13

    .line 512
    .line 513
    invoke-static {v6, v1}, Lgx3;->n(ILandroid/os/Parcel;)V

    .line 514
    .line 515
    .line 516
    goto :goto_7

    .line 517
    :cond_13
    invoke-static {v6, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 518
    .line 519
    .line 520
    move-result v2

    .line 521
    goto :goto_7

    .line 522
    :cond_14
    invoke-static {v6, v1}, Lgx3;->i(ILandroid/os/Parcel;)Z

    .line 523
    .line 524
    .line 525
    move-result v5

    .line 526
    goto :goto_7

    .line 527
    :cond_15
    invoke-static {v0, v1}, Lgx3;->h(ILandroid/os/Parcel;)V

    .line 528
    .line 529
    .line 530
    new-instance v0, Lft1;

    .line 531
    .line 532
    invoke-direct {v0, v2, v5}, Lft1;-><init>(IZ)V

    .line 533
    .line 534
    .line 535
    return-object v0

    .line 536
    :pswitch_1d
    invoke-static {v1}, Lgx3;->o(Landroid/os/Parcel;)I

    .line 537
    .line 538
    .line 539
    move-result v0

    .line 540
    move-object v7, v6

    .line 541
    move v6, v5

    .line 542
    :goto_8
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 543
    .line 544
    .line 545
    move-result v8

    .line 546
    if-ge v8, v0, :cond_19

    .line 547
    .line 548
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 549
    .line 550
    .line 551
    move-result v8

    .line 552
    int-to-char v9, v8

    .line 553
    if-eq v9, v4, :cond_18

    .line 554
    .line 555
    if-eq v9, v3, :cond_17

    .line 556
    .line 557
    if-eq v9, v2, :cond_16

    .line 558
    .line 559
    invoke-static {v8, v1}, Lgx3;->n(ILandroid/os/Parcel;)V

    .line 560
    .line 561
    .line 562
    goto :goto_8

    .line 563
    :cond_16
    invoke-static {v8, v1}, Lgx3;->a(ILandroid/os/Parcel;)Landroid/os/Bundle;

    .line 564
    .line 565
    .line 566
    move-result-object v7

    .line 567
    goto :goto_8

    .line 568
    :cond_17
    invoke-static {v8, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 569
    .line 570
    .line 571
    move-result v6

    .line 572
    goto :goto_8

    .line 573
    :cond_18
    invoke-static {v8, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 574
    .line 575
    .line 576
    move-result v5

    .line 577
    goto :goto_8

    .line 578
    :cond_19
    invoke-static {v0, v1}, Lgx3;->h(ILandroid/os/Parcel;)V

    .line 579
    .line 580
    .line 581
    new-instance v0, Lm11;

    .line 582
    .line 583
    invoke-direct {v0, v5, v6, v7}, Lm11;-><init>(IILandroid/os/Bundle;)V

    .line 584
    .line 585
    .line 586
    return-object v0

    .line 587
    :pswitch_1e
    new-instance v0, Lpt2;

    .line 588
    .line 589
    invoke-direct {v0, v1}, Lpt2;-><init>(Landroid/os/Parcel;)V

    .line 590
    .line 591
    .line 592
    return-object v0

    .line 593
    :pswitch_1f
    new-instance v0, Lgf2;

    .line 594
    .line 595
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 596
    .line 597
    .line 598
    invoke-virtual {v1}, Landroid/os/Parcel;->readStrongBinder()Landroid/os/IBinder;

    .line 599
    .line 600
    .line 601
    move-result-object v1

    .line 602
    sget v2, Lff2;->e:I

    .line 603
    .line 604
    if-eqz v1, :cond_1b

    .line 605
    .line 606
    sget-object v2, Lab1;->c:Ljava/lang/String;

    .line 607
    .line 608
    invoke-interface {v1, v2}, Landroid/os/IBinder;->queryLocalInterface(Ljava/lang/String;)Landroid/os/IInterface;

    .line 609
    .line 610
    .line 611
    move-result-object v2

    .line 612
    if-eqz v2, :cond_1a

    .line 613
    .line 614
    instance-of v3, v2, Lab1;

    .line 615
    .line 616
    if-eqz v3, :cond_1a

    .line 617
    .line 618
    move-object v6, v2

    .line 619
    check-cast v6, Lab1;

    .line 620
    .line 621
    goto :goto_9

    .line 622
    :cond_1a
    new-instance v6, Lza1;

    .line 623
    .line 624
    invoke-direct {v6}, Ljava/lang/Object;-><init>()V

    .line 625
    .line 626
    .line 627
    iput-object v1, v6, Lza1;->d:Landroid/os/IBinder;

    .line 628
    .line 629
    :cond_1b
    :goto_9
    iput-object v6, v0, Lgf2;->W:Lab1;

    .line 630
    .line 631
    return-object v0

    .line 632
    :pswitch_20
    new-instance v0, Landroid/support/v4/media/RatingCompat;

    .line 633
    .line 634
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 635
    .line 636
    .line 637
    move-result v2

    .line 638
    invoke-virtual {v1}, Landroid/os/Parcel;->readFloat()F

    .line 639
    .line 640
    .line 641
    move-result v1

    .line 642
    invoke-direct {v0, v2, v1}, Landroid/support/v4/media/RatingCompat;-><init>(IF)V

    .line 643
    .line 644
    .line 645
    return-object v0

    .line 646
    :pswitch_21
    new-instance v0, Landroid/support/v4/media/session/PlaybackStateCompat;

    .line 647
    .line 648
    invoke-direct {v0, v1}, Landroid/support/v4/media/session/PlaybackStateCompat;-><init>(Landroid/os/Parcel;)V

    .line 649
    .line 650
    .line 651
    return-object v0

    .line 652
    :pswitch_22
    new-instance v0, Landroid/support/v4/media/session/ParcelableVolumeInfo;

    .line 653
    .line 654
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 655
    .line 656
    .line 657
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 658
    .line 659
    .line 660
    move-result v2

    .line 661
    iput v2, v0, Landroid/support/v4/media/session/ParcelableVolumeInfo;->W:I

    .line 662
    .line 663
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 664
    .line 665
    .line 666
    move-result v2

    .line 667
    iput v2, v0, Landroid/support/v4/media/session/ParcelableVolumeInfo;->Y:I

    .line 668
    .line 669
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 670
    .line 671
    .line 672
    move-result v2

    .line 673
    iput v2, v0, Landroid/support/v4/media/session/ParcelableVolumeInfo;->Z:I

    .line 674
    .line 675
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 676
    .line 677
    .line 678
    move-result v2

    .line 679
    iput v2, v0, Landroid/support/v4/media/session/ParcelableVolumeInfo;->a0:I

    .line 680
    .line 681
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 682
    .line 683
    .line 684
    move-result v1

    .line 685
    iput v1, v0, Landroid/support/v4/media/session/ParcelableVolumeInfo;->X:I

    .line 686
    .line 687
    return-object v0

    .line 688
    :pswitch_23
    new-instance v0, Landroidx/versionedparcelable/ParcelImpl;

    .line 689
    .line 690
    invoke-direct {v0, v1}, Landroidx/versionedparcelable/ParcelImpl;-><init>(Landroid/os/Parcel;)V

    .line 691
    .line 692
    .line 693
    return-object v0

    .line 694
    :pswitch_24
    new-instance v0, Liv1;

    .line 695
    .line 696
    invoke-direct {v0, v1}, Landroid/view/View$BaseSavedState;-><init>(Landroid/os/Parcel;)V

    .line 697
    .line 698
    .line 699
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 700
    .line 701
    .line 702
    move-result v1

    .line 703
    iput v1, v0, Liv1;->W:I

    .line 704
    .line 705
    return-object v0

    .line 706
    :pswitch_25
    invoke-virtual {v1, v6}, Landroid/os/Parcel;->readParcelable(Ljava/lang/ClassLoader;)Landroid/os/Parcelable;

    .line 707
    .line 708
    .line 709
    move-result-object v0

    .line 710
    new-instance v1, Landroid/support/v4/media/session/MediaSessionCompat$Token;

    .line 711
    .line 712
    invoke-direct {v1, v0}, Landroid/support/v4/media/session/MediaSessionCompat$Token;-><init>(Landroid/os/Parcelable;)V

    .line 713
    .line 714
    .line 715
    return-object v1

    .line 716
    :pswitch_26
    new-instance v0, Landroid/support/v4/media/session/MediaSessionCompat$ResultReceiverWrapper;

    .line 717
    .line 718
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 719
    .line 720
    .line 721
    sget-object v2, Landroid/os/ResultReceiver;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 722
    .line 723
    invoke-interface {v2, v1}, Landroid/os/Parcelable$Creator;->createFromParcel(Landroid/os/Parcel;)Ljava/lang/Object;

    .line 724
    .line 725
    .line 726
    move-result-object v1

    .line 727
    check-cast v1, Landroid/os/ResultReceiver;

    .line 728
    .line 729
    iput-object v1, v0, Landroid/support/v4/media/session/MediaSessionCompat$ResultReceiverWrapper;->W:Landroid/os/ResultReceiver;

    .line 730
    .line 731
    return-object v0

    .line 732
    :pswitch_27
    new-instance v0, Landroid/support/v4/media/session/MediaSessionCompat$QueueItem;

    .line 733
    .line 734
    invoke-direct {v0, v1}, Landroid/support/v4/media/session/MediaSessionCompat$QueueItem;-><init>(Landroid/os/Parcel;)V

    .line 735
    .line 736
    .line 737
    return-object v0

    .line 738
    :pswitch_28
    new-instance v0, Landroid/support/v4/media/MediaMetadataCompat;

    .line 739
    .line 740
    invoke-direct {v0, v1}, Landroid/support/v4/media/MediaMetadataCompat;-><init>(Landroid/os/Parcel;)V

    .line 741
    .line 742
    .line 743
    return-object v0

    .line 744
    :pswitch_29
    sget-object v0, Landroid/media/MediaDescription;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 745
    .line 746
    invoke-interface {v0, v1}, Landroid/os/Parcelable$Creator;->createFromParcel(Landroid/os/Parcel;)Ljava/lang/Object;

    .line 747
    .line 748
    .line 749
    move-result-object v0

    .line 750
    if-eqz v0, :cond_20

    .line 751
    .line 752
    move-object v1, v0

    .line 753
    check-cast v1, Landroid/media/MediaDescription;

    .line 754
    .line 755
    invoke-virtual {v1}, Landroid/media/MediaDescription;->getMediaId()Ljava/lang/String;

    .line 756
    .line 757
    .line 758
    move-result-object v8

    .line 759
    invoke-virtual {v1}, Landroid/media/MediaDescription;->getTitle()Ljava/lang/CharSequence;

    .line 760
    .line 761
    .line 762
    move-result-object v9

    .line 763
    invoke-virtual {v1}, Landroid/media/MediaDescription;->getSubtitle()Ljava/lang/CharSequence;

    .line 764
    .line 765
    .line 766
    move-result-object v10

    .line 767
    invoke-virtual {v1}, Landroid/media/MediaDescription;->getDescription()Ljava/lang/CharSequence;

    .line 768
    .line 769
    .line 770
    move-result-object v11

    .line 771
    invoke-virtual {v1}, Landroid/media/MediaDescription;->getIconBitmap()Landroid/graphics/Bitmap;

    .line 772
    .line 773
    .line 774
    move-result-object v12

    .line 775
    invoke-virtual {v1}, Landroid/media/MediaDescription;->getIconUri()Landroid/net/Uri;

    .line 776
    .line 777
    .line 778
    move-result-object v13

    .line 779
    invoke-virtual {v1}, Landroid/media/MediaDescription;->getExtras()Landroid/os/Bundle;

    .line 780
    .line 781
    .line 782
    move-result-object v2

    .line 783
    const-string v4, "android.support.v4.media.description.MEDIA_URI"

    .line 784
    .line 785
    if-eqz v2, :cond_1c

    .line 786
    .line 787
    const-class v5, Leq1;

    .line 788
    .line 789
    invoke-virtual {v5}, Ljava/lang/Class;->getClassLoader()Ljava/lang/ClassLoader;

    .line 790
    .line 791
    .line 792
    move-result-object v5

    .line 793
    invoke-virtual {v2, v5}, Landroid/os/Bundle;->setClassLoader(Ljava/lang/ClassLoader;)V

    .line 794
    .line 795
    .line 796
    invoke-virtual {v2, v4}, Landroid/os/Bundle;->getParcelable(Ljava/lang/String;)Landroid/os/Parcelable;

    .line 797
    .line 798
    .line 799
    move-result-object v5

    .line 800
    check-cast v5, Landroid/net/Uri;

    .line 801
    .line 802
    goto :goto_a

    .line 803
    :cond_1c
    move-object v5, v6

    .line 804
    :goto_a
    if-eqz v5, :cond_1e

    .line 805
    .line 806
    const-string v7, "android.support.v4.media.description.NULL_BUNDLE_FLAG"

    .line 807
    .line 808
    invoke-virtual {v2, v7}, Landroid/os/BaseBundle;->containsKey(Ljava/lang/String;)Z

    .line 809
    .line 810
    .line 811
    move-result v14

    .line 812
    if-eqz v14, :cond_1d

    .line 813
    .line 814
    invoke-virtual {v2}, Landroid/os/BaseBundle;->size()I

    .line 815
    .line 816
    .line 817
    move-result v14

    .line 818
    if-ne v14, v3, :cond_1d

    .line 819
    .line 820
    move-object v14, v6

    .line 821
    goto :goto_b

    .line 822
    :cond_1d
    invoke-virtual {v2, v4}, Landroid/os/Bundle;->remove(Ljava/lang/String;)V

    .line 823
    .line 824
    .line 825
    invoke-virtual {v2, v7}, Landroid/os/Bundle;->remove(Ljava/lang/String;)V

    .line 826
    .line 827
    .line 828
    :cond_1e
    move-object v14, v2

    .line 829
    :goto_b
    if-eqz v5, :cond_1f

    .line 830
    .line 831
    :goto_c
    move-object v15, v5

    .line 832
    goto :goto_d

    .line 833
    :cond_1f
    invoke-virtual {v1}, Landroid/media/MediaDescription;->getMediaUri()Landroid/net/Uri;

    .line 834
    .line 835
    .line 836
    move-result-object v5

    .line 837
    goto :goto_c

    .line 838
    :goto_d
    new-instance v7, Landroid/support/v4/media/MediaDescriptionCompat;

    .line 839
    .line 840
    invoke-direct/range {v7 .. v15}, Landroid/support/v4/media/MediaDescriptionCompat;-><init>(Ljava/lang/String;Ljava/lang/CharSequence;Ljava/lang/CharSequence;Ljava/lang/CharSequence;Landroid/graphics/Bitmap;Landroid/net/Uri;Landroid/os/Bundle;Landroid/net/Uri;)V

    .line 841
    .line 842
    .line 843
    iput-object v0, v7, Landroid/support/v4/media/MediaDescriptionCompat;->e0:Ljava/lang/Object;

    .line 844
    .line 845
    move-object v6, v7

    .line 846
    :cond_20
    return-object v6

    .line 847
    :pswitch_2a
    new-instance v0, Landroid/support/v4/media/MediaBrowserCompat$MediaItem;

    .line 848
    .line 849
    invoke-direct {v0, v1}, Landroid/support/v4/media/MediaBrowserCompat$MediaItem;-><init>(Landroid/os/Parcel;)V

    .line 850
    .line 851
    .line 852
    return-object v0

    .line 853
    :pswitch_2b
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 854
    .line 855
    .line 856
    new-instance v0, Lrf1;

    .line 857
    .line 858
    const-class v2, Landroid/content/IntentSender;

    .line 859
    .line 860
    invoke-virtual {v2}, Ljava/lang/Class;->getClassLoader()Ljava/lang/ClassLoader;

    .line 861
    .line 862
    .line 863
    move-result-object v2

    .line 864
    invoke-virtual {v1, v2}, Landroid/os/Parcel;->readParcelable(Ljava/lang/ClassLoader;)Landroid/os/Parcelable;

    .line 865
    .line 866
    .line 867
    move-result-object v2

    .line 868
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 869
    .line 870
    .line 871
    check-cast v2, Landroid/content/IntentSender;

    .line 872
    .line 873
    const-class v3, Landroid/content/Intent;

    .line 874
    .line 875
    invoke-virtual {v3}, Ljava/lang/Class;->getClassLoader()Ljava/lang/ClassLoader;

    .line 876
    .line 877
    .line 878
    move-result-object v3

    .line 879
    invoke-virtual {v1, v3}, Landroid/os/Parcel;->readParcelable(Ljava/lang/ClassLoader;)Landroid/os/Parcelable;

    .line 880
    .line 881
    .line 882
    move-result-object v3

    .line 883
    check-cast v3, Landroid/content/Intent;

    .line 884
    .line 885
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 886
    .line 887
    .line 888
    move-result v4

    .line 889
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 890
    .line 891
    .line 892
    move-result v1

    .line 893
    invoke-direct {v0, v2, v3, v4, v1}, Lrf1;-><init>(Landroid/content/IntentSender;Landroid/content/Intent;II)V

    .line 894
    .line 895
    .line 896
    return-object v0

    .line 897
    :pswitch_2c
    new-instance v0, Landroidx/fragment/app/z;

    .line 898
    .line 899
    invoke-direct {v0, v1}, Landroidx/fragment/app/z;-><init>(Landroid/os/Parcel;)V

    .line 900
    .line 901
    .line 902
    return-object v0

    .line 903
    :pswitch_2d
    new-instance v0, Lrw0;

    .line 904
    .line 905
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 906
    .line 907
    .line 908
    iput-object v6, v0, Lrw0;->a0:Ljava/lang/String;

    .line 909
    .line 910
    new-instance v2, Ljava/util/ArrayList;

    .line 911
    .line 912
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 913
    .line 914
    .line 915
    iput-object v2, v0, Lrw0;->b0:Ljava/util/ArrayList;

    .line 916
    .line 917
    new-instance v2, Ljava/util/ArrayList;

    .line 918
    .line 919
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 920
    .line 921
    .line 922
    iput-object v2, v0, Lrw0;->c0:Ljava/util/ArrayList;

    .line 923
    .line 924
    invoke-virtual {v1}, Landroid/os/Parcel;->createStringArrayList()Ljava/util/ArrayList;

    .line 925
    .line 926
    .line 927
    move-result-object v2

    .line 928
    iput-object v2, v0, Lrw0;->W:Ljava/util/ArrayList;

    .line 929
    .line 930
    invoke-virtual {v1}, Landroid/os/Parcel;->createStringArrayList()Ljava/util/ArrayList;

    .line 931
    .line 932
    .line 933
    move-result-object v2

    .line 934
    iput-object v2, v0, Lrw0;->X:Ljava/util/ArrayList;

    .line 935
    .line 936
    sget-object v2, Landroidx/fragment/app/b;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 937
    .line 938
    invoke-virtual {v1, v2}, Landroid/os/Parcel;->createTypedArray(Landroid/os/Parcelable$Creator;)[Ljava/lang/Object;

    .line 939
    .line 940
    .line 941
    move-result-object v2

    .line 942
    check-cast v2, [Landroidx/fragment/app/b;

    .line 943
    .line 944
    iput-object v2, v0, Lrw0;->Y:[Landroidx/fragment/app/b;

    .line 945
    .line 946
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 947
    .line 948
    .line 949
    move-result v2

    .line 950
    iput v2, v0, Lrw0;->Z:I

    .line 951
    .line 952
    invoke-virtual {v1}, Landroid/os/Parcel;->readString()Ljava/lang/String;

    .line 953
    .line 954
    .line 955
    move-result-object v2

    .line 956
    iput-object v2, v0, Lrw0;->a0:Ljava/lang/String;

    .line 957
    .line 958
    invoke-virtual {v1}, Landroid/os/Parcel;->createStringArrayList()Ljava/util/ArrayList;

    .line 959
    .line 960
    .line 961
    move-result-object v2

    .line 962
    iput-object v2, v0, Lrw0;->b0:Ljava/util/ArrayList;

    .line 963
    .line 964
    sget-object v2, Llg;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 965
    .line 966
    invoke-virtual {v1, v2}, Landroid/os/Parcel;->createTypedArrayList(Landroid/os/Parcelable$Creator;)Ljava/util/ArrayList;

    .line 967
    .line 968
    .line 969
    move-result-object v2

    .line 970
    iput-object v2, v0, Lrw0;->c0:Ljava/util/ArrayList;

    .line 971
    .line 972
    sget-object v2, Lnw0;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 973
    .line 974
    invoke-virtual {v1, v2}, Landroid/os/Parcel;->createTypedArrayList(Landroid/os/Parcelable$Creator;)Ljava/util/ArrayList;

    .line 975
    .line 976
    .line 977
    move-result-object v1

    .line 978
    iput-object v1, v0, Lrw0;->d0:Ljava/util/ArrayList;

    .line 979
    .line 980
    return-object v0

    .line 981
    :pswitch_2e
    new-instance v0, Lnw0;

    .line 982
    .line 983
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 984
    .line 985
    .line 986
    invoke-virtual {v1}, Landroid/os/Parcel;->readString()Ljava/lang/String;

    .line 987
    .line 988
    .line 989
    move-result-object v2

    .line 990
    iput-object v2, v0, Lnw0;->W:Ljava/lang/String;

    .line 991
    .line 992
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 993
    .line 994
    .line 995
    move-result v1

    .line 996
    iput v1, v0, Lnw0;->X:I

    .line 997
    .line 998
    return-object v0

    .line 999
    :pswitch_2f
    new-instance v0, Llg;

    .line 1000
    .line 1001
    invoke-direct {v0, v1}, Llg;-><init>(Landroid/os/Parcel;)V

    .line 1002
    .line 1003
    .line 1004
    return-object v0

    .line 1005
    :pswitch_30
    new-instance v0, Landroidx/fragment/app/b;

    .line 1006
    .line 1007
    invoke-direct {v0, v1}, Landroidx/fragment/app/b;-><init>(Landroid/os/Parcel;)V

    .line 1008
    .line 1009
    .line 1010
    return-object v0

    .line 1011
    :pswitch_31
    new-instance v0, Lj9;

    .line 1012
    .line 1013
    invoke-direct {v0, v1}, Landroid/view/View$BaseSavedState;-><init>(Landroid/os/Parcel;)V

    .line 1014
    .line 1015
    .line 1016
    invoke-virtual {v1}, Landroid/os/Parcel;->readByte()B

    .line 1017
    .line 1018
    .line 1019
    move-result v1

    .line 1020
    if-nez v1, :cond_21

    .line 1021
    .line 1022
    move v4, v5

    .line 1023
    :cond_21
    iput-boolean v4, v0, Lj9;->W:Z

    .line 1024
    .line 1025
    return-object v0

    .line 1026
    :pswitch_32
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1027
    .line 1028
    .line 1029
    new-instance v0, Lf3;

    .line 1030
    .line 1031
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 1032
    .line 1033
    .line 1034
    move-result v2

    .line 1035
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 1036
    .line 1037
    .line 1038
    move-result v3

    .line 1039
    if-eqz v3, :cond_22

    .line 1040
    .line 1041
    sget-object v3, Landroid/content/Intent;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 1042
    .line 1043
    invoke-interface {v3, v1}, Landroid/os/Parcelable$Creator;->createFromParcel(Landroid/os/Parcel;)Ljava/lang/Object;

    .line 1044
    .line 1045
    .line 1046
    move-result-object v1

    .line 1047
    move-object v6, v1

    .line 1048
    check-cast v6, Landroid/content/Intent;

    .line 1049
    .line 1050
    :cond_22
    invoke-direct {v0, v2, v6}, Lf3;-><init>(ILandroid/content/Intent;)V

    .line 1051
    .line 1052
    .line 1053
    return-object v0

    .line 1054
    nop

    .line 1055
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_32
        :pswitch_31
        :pswitch_30
        :pswitch_2f
        :pswitch_2e
        :pswitch_2d
        :pswitch_2c
        :pswitch_2b
        :pswitch_2a
        :pswitch_29
        :pswitch_28
        :pswitch_27
        :pswitch_26
        :pswitch_25
        :pswitch_24
        :pswitch_23
        :pswitch_22
        :pswitch_21
        :pswitch_20
        :pswitch_1f
        :pswitch_1e
        :pswitch_1d
        :pswitch_1c
        :pswitch_1b
        :pswitch_1a
        :pswitch_19
        :pswitch_c
        :pswitch_b
        :pswitch_a
    .end packed-switch

    .line 1056
    .line 1057
    .line 1058
    .line 1059
    .line 1060
    .line 1061
    .line 1062
    .line 1063
    .line 1064
    .line 1065
    .line 1066
    .line 1067
    .line 1068
    .line 1069
    .line 1070
    .line 1071
    .line 1072
    .line 1073
    .line 1074
    .line 1075
    .line 1076
    .line 1077
    .line 1078
    .line 1079
    .line 1080
    .line 1081
    .line 1082
    .line 1083
    .line 1084
    .line 1085
    .line 1086
    .line 1087
    .line 1088
    .line 1089
    .line 1090
    .line 1091
    .line 1092
    .line 1093
    .line 1094
    .line 1095
    .line 1096
    .line 1097
    .line 1098
    .line 1099
    .line 1100
    .line 1101
    .line 1102
    .line 1103
    .line 1104
    .line 1105
    .line 1106
    .line 1107
    .line 1108
    .line 1109
    .line 1110
    .line 1111
    .line 1112
    .line 1113
    .line 1114
    .line 1115
    .line 1116
    .line 1117
    :pswitch_data_1
    .packed-switch 0x1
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

    .line 1118
    .line 1119
    .line 1120
    .line 1121
    .line 1122
    .line 1123
    .line 1124
    .line 1125
    .line 1126
    .line 1127
    .line 1128
    .line 1129
    .line 1130
    .line 1131
    .line 1132
    .line 1133
    .line 1134
    .line 1135
    .line 1136
    .line 1137
    .line 1138
    .line 1139
    .line 1140
    .line 1141
    :pswitch_data_2
    .packed-switch 0x1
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
    .end packed-switch
.end method

.method public final newArray(I)[Ljava/lang/Object;
    .locals 0

    .line 1
    iget-byte p0, p0, Le3;->a:B

    .line 2
    .line 3
    packed-switch p0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    new-array p0, p1, [Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;

    .line 7
    .line 8
    return-object p0

    .line 9
    :pswitch_0
    new-array p0, p1, [Lht1;

    .line 10
    .line 11
    return-object p0

    .line 12
    :pswitch_1
    new-array p0, p1, [Lg7;

    .line 13
    .line 14
    return-object p0

    .line 15
    :pswitch_2
    new-array p0, p1, [Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;

    .line 16
    .line 17
    return-object p0

    .line 18
    :pswitch_3
    new-array p0, p1, [Lod3;

    .line 19
    .line 20
    return-object p0

    .line 21
    :pswitch_4
    new-array p0, p1, [Lgt1;

    .line 22
    .line 23
    return-object p0

    .line 24
    :pswitch_5
    new-array p0, p1, [Lfw2;

    .line 25
    .line 26
    return-object p0

    .line 27
    :pswitch_6
    new-array p0, p1, [Lft1;

    .line 28
    .line 29
    return-object p0

    .line 30
    :pswitch_7
    new-array p0, p1, [Lm11;

    .line 31
    .line 32
    return-object p0

    .line 33
    :pswitch_8
    new-array p0, p1, [Lpt2;

    .line 34
    .line 35
    return-object p0

    .line 36
    :pswitch_9
    new-array p0, p1, [Lgf2;

    .line 37
    .line 38
    return-object p0

    .line 39
    :pswitch_a
    new-array p0, p1, [Landroid/support/v4/media/RatingCompat;

    .line 40
    .line 41
    return-object p0

    .line 42
    :pswitch_b
    new-array p0, p1, [Landroid/support/v4/media/session/PlaybackStateCompat;

    .line 43
    .line 44
    return-object p0

    .line 45
    :pswitch_c
    new-array p0, p1, [Landroid/support/v4/media/session/ParcelableVolumeInfo;

    .line 46
    .line 47
    return-object p0

    .line 48
    :pswitch_d
    new-array p0, p1, [Landroidx/versionedparcelable/ParcelImpl;

    .line 49
    .line 50
    return-object p0

    .line 51
    :pswitch_e
    new-array p0, p1, [Liv1;

    .line 52
    .line 53
    return-object p0

    .line 54
    :pswitch_f
    new-array p0, p1, [Landroid/support/v4/media/session/MediaSessionCompat$Token;

    .line 55
    .line 56
    return-object p0

    .line 57
    :pswitch_10
    new-array p0, p1, [Landroid/support/v4/media/session/MediaSessionCompat$ResultReceiverWrapper;

    .line 58
    .line 59
    return-object p0

    .line 60
    :pswitch_11
    new-array p0, p1, [Landroid/support/v4/media/session/MediaSessionCompat$QueueItem;

    .line 61
    .line 62
    return-object p0

    .line 63
    :pswitch_12
    new-array p0, p1, [Landroid/support/v4/media/MediaMetadataCompat;

    .line 64
    .line 65
    return-object p0

    .line 66
    :pswitch_13
    new-array p0, p1, [Landroid/support/v4/media/MediaDescriptionCompat;

    .line 67
    .line 68
    return-object p0

    .line 69
    :pswitch_14
    new-array p0, p1, [Landroid/support/v4/media/MediaBrowserCompat$MediaItem;

    .line 70
    .line 71
    return-object p0

    .line 72
    :pswitch_15
    new-array p0, p1, [Lrf1;

    .line 73
    .line 74
    return-object p0

    .line 75
    :pswitch_16
    new-array p0, p1, [Landroidx/fragment/app/z;

    .line 76
    .line 77
    return-object p0

    .line 78
    :pswitch_17
    new-array p0, p1, [Lrw0;

    .line 79
    .line 80
    return-object p0

    .line 81
    :pswitch_18
    new-array p0, p1, [Lnw0;

    .line 82
    .line 83
    return-object p0

    .line 84
    :pswitch_19
    new-array p0, p1, [Llg;

    .line 85
    .line 86
    return-object p0

    .line 87
    :pswitch_1a
    new-array p0, p1, [Landroidx/fragment/app/b;

    .line 88
    .line 89
    return-object p0

    .line 90
    :pswitch_1b
    new-array p0, p1, [Lj9;

    .line 91
    .line 92
    return-object p0

    .line 93
    :pswitch_1c
    new-array p0, p1, [Lf3;

    .line 94
    .line 95
    return-object p0

    .line 96
    nop

    .line 97
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1c
        :pswitch_1b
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
