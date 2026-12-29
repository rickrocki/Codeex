.class public Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerDelegate;
.super Lcom/facebook/react/uimanager/BaseViewManagerDelegate;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "<T:",
        "Landroid/view/View;",
        "U:",
        "Lcom/facebook/react/uimanager/BaseViewManager<",
        "TT;+",
        "Lcom/facebook/react/uimanager/LayoutShadowNode;",
        ">;:",
        "Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface<",
        "TT;>;>",
        "Lcom/facebook/react/uimanager/BaseViewManagerDelegate<",
        "TT;TU;>;"
    }
.end annotation


# direct methods
.method public constructor <init>(Lcom/facebook/react/uimanager/BaseViewManager;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(TU;)V"
        }
    .end annotation

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;-><init>(Lcom/facebook/react/uimanager/BaseViewManager;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public setProperty(Landroid/view/View;Ljava/lang/String;Ljava/lang/Object;)V
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(TT;",
            "Ljava/lang/String;",
            "Ljava/lang/Object;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/String;->hashCode()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    const/4 v1, 0x0

    .line 9
    const/4 v2, -0x1

    .line 10
    sparse-switch v0, :sswitch_data_0

    .line 11
    .line 12
    .line 13
    goto/16 :goto_0

    .line 14
    .line 15
    :sswitch_0
    const-string v0, "borderStartColor"

    .line 16
    .line 17
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    if-eqz v0, :cond_0

    .line 22
    .line 23
    const/16 v2, 0x2f

    .line 24
    .line 25
    goto/16 :goto_0

    .line 26
    .line 27
    :sswitch_1
    const-string v0, "nextFocusRight"

    .line 28
    .line 29
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 30
    .line 31
    .line 32
    move-result v0

    .line 33
    if-eqz v0, :cond_0

    .line 34
    .line 35
    const/16 v2, 0x2e

    .line 36
    .line 37
    goto/16 :goto_0

    .line 38
    .line 39
    :sswitch_2
    const-string v0, "meetOrSlice"

    .line 40
    .line 41
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 42
    .line 43
    .line 44
    move-result v0

    .line 45
    if-eqz v0, :cond_0

    .line 46
    .line 47
    const/16 v2, 0x2d

    .line 48
    .line 49
    goto/16 :goto_0

    .line 50
    .line 51
    :sswitch_3
    const-string v0, "nativeBackgroundAndroid"

    .line 52
    .line 53
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 54
    .line 55
    .line 56
    move-result v0

    .line 57
    if-eqz v0, :cond_0

    .line 58
    .line 59
    const/16 v2, 0x2c

    .line 60
    .line 61
    goto/16 :goto_0

    .line 62
    .line 63
    :sswitch_4
    const-string v0, "borderEndEndRadius"

    .line 64
    .line 65
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 66
    .line 67
    .line 68
    move-result v0

    .line 69
    if-eqz v0, :cond_0

    .line 70
    .line 71
    const/16 v2, 0x2b

    .line 72
    .line 73
    goto/16 :goto_0

    .line 74
    .line 75
    :sswitch_5
    const-string v0, "needsOffscreenAlphaCompositing"

    .line 76
    .line 77
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 78
    .line 79
    .line 80
    move-result v0

    .line 81
    if-eqz v0, :cond_0

    .line 82
    .line 83
    const/16 v2, 0x2a

    .line 84
    .line 85
    goto/16 :goto_0

    .line 86
    .line 87
    :sswitch_6
    const-string v0, "focusable"

    .line 88
    .line 89
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 90
    .line 91
    .line 92
    move-result v0

    .line 93
    if-eqz v0, :cond_0

    .line 94
    .line 95
    const/16 v2, 0x29

    .line 96
    .line 97
    goto/16 :goto_0

    .line 98
    .line 99
    :sswitch_7
    const-string v0, "borderRadius"

    .line 100
    .line 101
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 102
    .line 103
    .line 104
    move-result v0

    .line 105
    if-eqz v0, :cond_0

    .line 106
    .line 107
    const/16 v2, 0x28

    .line 108
    .line 109
    goto/16 :goto_0

    .line 110
    .line 111
    :sswitch_8
    const-string v0, "borderEndColor"

    .line 112
    .line 113
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 114
    .line 115
    .line 116
    move-result v0

    .line 117
    if-eqz v0, :cond_0

    .line 118
    .line 119
    const/16 v2, 0x27

    .line 120
    .line 121
    goto/16 :goto_0

    .line 122
    .line 123
    :sswitch_9
    const-string v0, "hitSlop"

    .line 124
    .line 125
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 126
    .line 127
    .line 128
    move-result v0

    .line 129
    if-eqz v0, :cond_0

    .line 130
    .line 131
    const/16 v2, 0x26

    .line 132
    .line 133
    goto/16 :goto_0

    .line 134
    .line 135
    :sswitch_a
    const-string v0, "borderEndStartRadius"

    .line 136
    .line 137
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 138
    .line 139
    .line 140
    move-result v0

    .line 141
    if-eqz v0, :cond_0

    .line 142
    .line 143
    const/16 v2, 0x25

    .line 144
    .line 145
    goto/16 :goto_0

    .line 146
    .line 147
    :sswitch_b
    const-string v0, "borderBlockEndColor"

    .line 148
    .line 149
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 150
    .line 151
    .line 152
    move-result v0

    .line 153
    if-eqz v0, :cond_0

    .line 154
    .line 155
    const/16 v2, 0x24

    .line 156
    .line 157
    goto/16 :goto_0

    .line 158
    .line 159
    :sswitch_c
    const-string v0, "borderStyle"

    .line 160
    .line 161
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 162
    .line 163
    .line 164
    move-result v0

    .line 165
    if-eqz v0, :cond_0

    .line 166
    .line 167
    const/16 v2, 0x23

    .line 168
    .line 169
    goto/16 :goto_0

    .line 170
    .line 171
    :sswitch_d
    const-string v0, "borderColor"

    .line 172
    .line 173
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 174
    .line 175
    .line 176
    move-result v0

    .line 177
    if-eqz v0, :cond_0

    .line 178
    .line 179
    const/16 v2, 0x22

    .line 180
    .line 181
    goto/16 :goto_0

    .line 182
    .line 183
    :sswitch_e
    const-string v0, "borderBlockColor"

    .line 184
    .line 185
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 186
    .line 187
    .line 188
    move-result v0

    .line 189
    if-eqz v0, :cond_0

    .line 190
    .line 191
    const/16 v2, 0x21

    .line 192
    .line 193
    goto/16 :goto_0

    .line 194
    .line 195
    :sswitch_f
    const-string v0, "nextFocusUp"

    .line 196
    .line 197
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 198
    .line 199
    .line 200
    move-result v0

    .line 201
    if-eqz v0, :cond_0

    .line 202
    .line 203
    const/16 v2, 0x20

    .line 204
    .line 205
    goto/16 :goto_0

    .line 206
    .line 207
    :sswitch_10
    const-string v0, "borderBottomRightRadius"

    .line 208
    .line 209
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 210
    .line 211
    .line 212
    move-result v0

    .line 213
    if-eqz v0, :cond_0

    .line 214
    .line 215
    const/16 v2, 0x1f

    .line 216
    .line 217
    goto/16 :goto_0

    .line 218
    .line 219
    :sswitch_11
    const-string v0, "borderBottomLeftRadius"

    .line 220
    .line 221
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 222
    .line 223
    .line 224
    move-result v0

    .line 225
    if-eqz v0, :cond_0

    .line 226
    .line 227
    const/16 v2, 0x1e

    .line 228
    .line 229
    goto/16 :goto_0

    .line 230
    .line 231
    :sswitch_12
    const-string v0, "nextFocusForward"

    .line 232
    .line 233
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 234
    .line 235
    .line 236
    move-result v0

    .line 237
    if-eqz v0, :cond_0

    .line 238
    .line 239
    const/16 v2, 0x1d

    .line 240
    .line 241
    goto/16 :goto_0

    .line 242
    .line 243
    :sswitch_13
    const-string v0, "borderTopRightRadius"

    .line 244
    .line 245
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 246
    .line 247
    .line 248
    move-result v0

    .line 249
    if-eqz v0, :cond_0

    .line 250
    .line 251
    const/16 v2, 0x1c

    .line 252
    .line 253
    goto/16 :goto_0

    .line 254
    .line 255
    :sswitch_14
    const-string v0, "borderBlockStartColor"

    .line 256
    .line 257
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 258
    .line 259
    .line 260
    move-result v0

    .line 261
    if-eqz v0, :cond_0

    .line 262
    .line 263
    const/16 v2, 0x1b

    .line 264
    .line 265
    goto/16 :goto_0

    .line 266
    .line 267
    :sswitch_15
    const-string v0, "vbWidth"

    .line 268
    .line 269
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 270
    .line 271
    .line 272
    move-result v0

    .line 273
    if-eqz v0, :cond_0

    .line 274
    .line 275
    const/16 v2, 0x1a

    .line 276
    .line 277
    goto/16 :goto_0

    .line 278
    .line 279
    :sswitch_16
    const-string v0, "color"

    .line 280
    .line 281
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 282
    .line 283
    .line 284
    move-result v0

    .line 285
    if-eqz v0, :cond_0

    .line 286
    .line 287
    const/16 v2, 0x19

    .line 288
    .line 289
    goto/16 :goto_0

    .line 290
    .line 291
    :sswitch_17
    const-string v0, "align"

    .line 292
    .line 293
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 294
    .line 295
    .line 296
    move-result v0

    .line 297
    if-eqz v0, :cond_0

    .line 298
    .line 299
    const/16 v2, 0x18

    .line 300
    .line 301
    goto/16 :goto_0

    .line 302
    .line 303
    :sswitch_18
    const-string v0, "minY"

    .line 304
    .line 305
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 306
    .line 307
    .line 308
    move-result v0

    .line 309
    if-eqz v0, :cond_0

    .line 310
    .line 311
    const/16 v2, 0x17

    .line 312
    .line 313
    goto/16 :goto_0

    .line 314
    .line 315
    :sswitch_19
    const-string v0, "minX"

    .line 316
    .line 317
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 318
    .line 319
    .line 320
    move-result v0

    .line 321
    if-eqz v0, :cond_0

    .line 322
    .line 323
    const/16 v2, 0x16

    .line 324
    .line 325
    goto/16 :goto_0

    .line 326
    .line 327
    :sswitch_1a
    const-string v0, "borderStartStartRadius"

    .line 328
    .line 329
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 330
    .line 331
    .line 332
    move-result v0

    .line 333
    if-eqz v0, :cond_0

    .line 334
    .line 335
    const/16 v2, 0x15

    .line 336
    .line 337
    goto/16 :goto_0

    .line 338
    .line 339
    :sswitch_1b
    const-string v0, "nativeForegroundAndroid"

    .line 340
    .line 341
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 342
    .line 343
    .line 344
    move-result v0

    .line 345
    if-eqz v0, :cond_0

    .line 346
    .line 347
    const/16 v2, 0x14

    .line 348
    .line 349
    goto/16 :goto_0

    .line 350
    .line 351
    :sswitch_1c
    const-string v0, "borderBottomEndRadius"

    .line 352
    .line 353
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 354
    .line 355
    .line 356
    move-result v0

    .line 357
    if-eqz v0, :cond_0

    .line 358
    .line 359
    const/16 v2, 0x13

    .line 360
    .line 361
    goto/16 :goto_0

    .line 362
    .line 363
    :sswitch_1d
    const-string v0, "borderStartEndRadius"

    .line 364
    .line 365
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 366
    .line 367
    .line 368
    move-result v0

    .line 369
    if-eqz v0, :cond_0

    .line 370
    .line 371
    const/16 v2, 0x12

    .line 372
    .line 373
    goto/16 :goto_0

    .line 374
    .line 375
    :sswitch_1e
    const-string v0, "borderLeftColor"

    .line 376
    .line 377
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 378
    .line 379
    .line 380
    move-result v0

    .line 381
    if-eqz v0, :cond_0

    .line 382
    .line 383
    const/16 v2, 0x11

    .line 384
    .line 385
    goto/16 :goto_0

    .line 386
    .line 387
    :sswitch_1f
    const-string v0, "removeClippedSubviews"

    .line 388
    .line 389
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 390
    .line 391
    .line 392
    move-result v0

    .line 393
    if-eqz v0, :cond_0

    .line 394
    .line 395
    const/16 v2, 0x10

    .line 396
    .line 397
    goto/16 :goto_0

    .line 398
    .line 399
    :sswitch_20
    const-string v0, "pointerEvents"

    .line 400
    .line 401
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 402
    .line 403
    .line 404
    move-result v0

    .line 405
    if-eqz v0, :cond_0

    .line 406
    .line 407
    const/16 v2, 0xf

    .line 408
    .line 409
    goto/16 :goto_0

    .line 410
    .line 411
    :sswitch_21
    const-string v0, "bbWidth"

    .line 412
    .line 413
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 414
    .line 415
    .line 416
    move-result v0

    .line 417
    if-eqz v0, :cond_0

    .line 418
    .line 419
    const/16 v2, 0xe

    .line 420
    .line 421
    goto/16 :goto_0

    .line 422
    .line 423
    :sswitch_22
    const-string v0, "borderTopEndRadius"

    .line 424
    .line 425
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 426
    .line 427
    .line 428
    move-result v0

    .line 429
    if-eqz v0, :cond_0

    .line 430
    .line 431
    const/16 v2, 0xd

    .line 432
    .line 433
    goto/16 :goto_0

    .line 434
    .line 435
    :sswitch_23
    const-string v0, "nextFocusLeft"

    .line 436
    .line 437
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 438
    .line 439
    .line 440
    move-result v0

    .line 441
    if-eqz v0, :cond_0

    .line 442
    .line 443
    const/16 v2, 0xc

    .line 444
    .line 445
    goto/16 :goto_0

    .line 446
    .line 447
    :sswitch_24
    const-string v0, "nextFocusDown"

    .line 448
    .line 449
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 450
    .line 451
    .line 452
    move-result v0

    .line 453
    if-eqz v0, :cond_0

    .line 454
    .line 455
    const/16 v2, 0xb

    .line 456
    .line 457
    goto/16 :goto_0

    .line 458
    .line 459
    :sswitch_25
    const-string v0, "hasTVPreferredFocus"

    .line 460
    .line 461
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 462
    .line 463
    .line 464
    move-result v0

    .line 465
    if-eqz v0, :cond_0

    .line 466
    .line 467
    const/16 v2, 0xa

    .line 468
    .line 469
    goto/16 :goto_0

    .line 470
    .line 471
    :sswitch_26
    const-string v0, "borderBottomStartRadius"

    .line 472
    .line 473
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 474
    .line 475
    .line 476
    move-result v0

    .line 477
    if-eqz v0, :cond_0

    .line 478
    .line 479
    const/16 v2, 0x9

    .line 480
    .line 481
    goto :goto_0

    .line 482
    :sswitch_27
    const-string v0, "borderTopStartRadius"

    .line 483
    .line 484
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 485
    .line 486
    .line 487
    move-result v0

    .line 488
    if-eqz v0, :cond_0

    .line 489
    .line 490
    const/16 v2, 0x8

    .line 491
    .line 492
    goto :goto_0

    .line 493
    :sswitch_28
    const-string v0, "accessible"

    .line 494
    .line 495
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 496
    .line 497
    .line 498
    move-result v0

    .line 499
    if-eqz v0, :cond_0

    .line 500
    .line 501
    const/4 v2, 0x7

    .line 502
    goto :goto_0

    .line 503
    :sswitch_29
    const-string v0, "borderTopLeftRadius"

    .line 504
    .line 505
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 506
    .line 507
    .line 508
    move-result v0

    .line 509
    if-eqz v0, :cond_0

    .line 510
    .line 511
    const/4 v2, 0x6

    .line 512
    goto :goto_0

    .line 513
    :sswitch_2a
    const-string v0, "borderBottomColor"

    .line 514
    .line 515
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 516
    .line 517
    .line 518
    move-result v0

    .line 519
    if-eqz v0, :cond_0

    .line 520
    .line 521
    const/4 v2, 0x5

    .line 522
    goto :goto_0

    .line 523
    :sswitch_2b
    const-string v0, "borderTopColor"

    .line 524
    .line 525
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 526
    .line 527
    .line 528
    move-result v0

    .line 529
    if-eqz v0, :cond_0

    .line 530
    .line 531
    const/4 v2, 0x4

    .line 532
    goto :goto_0

    .line 533
    :sswitch_2c
    const-string v0, "vbHeight"

    .line 534
    .line 535
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 536
    .line 537
    .line 538
    move-result v0

    .line 539
    if-eqz v0, :cond_0

    .line 540
    .line 541
    const/4 v2, 0x3

    .line 542
    goto :goto_0

    .line 543
    :sswitch_2d
    const-string v0, "backfaceVisibility"

    .line 544
    .line 545
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 546
    .line 547
    .line 548
    move-result v0

    .line 549
    if-eqz v0, :cond_0

    .line 550
    .line 551
    const/4 v2, 0x2

    .line 552
    goto :goto_0

    .line 553
    :sswitch_2e
    const-string v0, "borderRightColor"

    .line 554
    .line 555
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 556
    .line 557
    .line 558
    move-result v0

    .line 559
    if-eqz v0, :cond_0

    .line 560
    .line 561
    const/4 v2, 0x1

    .line 562
    goto :goto_0

    .line 563
    :sswitch_2f
    const-string v0, "bbHeight"

    .line 564
    .line 565
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 566
    .line 567
    .line 568
    move-result v0

    .line 569
    if-eqz v0, :cond_0

    .line 570
    .line 571
    move v2, v1

    .line 572
    :cond_0
    :goto_0
    const/4 v0, 0x0

    .line 573
    const/4 v3, 0x0

    .line 574
    packed-switch v2, :pswitch_data_0

    .line 575
    .line 576
    .line 577
    invoke-super {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->setProperty(Landroid/view/View;Ljava/lang/String;Ljava/lang/Object;)V

    .line 578
    .line 579
    .line 580
    return-void

    .line 581
    :pswitch_0
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 582
    .line 583
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 584
    .line 585
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 586
    .line 587
    .line 588
    move-result-object p2

    .line 589
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 590
    .line 591
    .line 592
    move-result-object p2

    .line 593
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setBorderStartColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 594
    .line 595
    .line 596
    return-void

    .line 597
    :pswitch_1
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 598
    .line 599
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 600
    .line 601
    if-eqz p3, :cond_1

    .line 602
    .line 603
    check-cast p3, Ljava/lang/Double;

    .line 604
    .line 605
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 606
    .line 607
    .line 608
    move-result v1

    .line 609
    :cond_1
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setNextFocusRight(Landroid/view/View;I)V

    .line 610
    .line 611
    .line 612
    return-void

    .line 613
    :pswitch_2
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 614
    .line 615
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 616
    .line 617
    if-eqz p3, :cond_2

    .line 618
    .line 619
    check-cast p3, Ljava/lang/Double;

    .line 620
    .line 621
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 622
    .line 623
    .line 624
    move-result v1

    .line 625
    :cond_2
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setMeetOrSlice(Landroid/view/View;I)V

    .line 626
    .line 627
    .line 628
    return-void

    .line 629
    :pswitch_3
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 630
    .line 631
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 632
    .line 633
    check-cast p3, Lcom/facebook/react/bridge/ReadableMap;

    .line 634
    .line 635
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setNativeBackgroundAndroid(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 636
    .line 637
    .line 638
    return-void

    .line 639
    :pswitch_4
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 640
    .line 641
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 642
    .line 643
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 644
    .line 645
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 646
    .line 647
    .line 648
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setBorderEndEndRadius(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 649
    .line 650
    .line 651
    return-void

    .line 652
    :pswitch_5
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 653
    .line 654
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 655
    .line 656
    if-eqz p3, :cond_3

    .line 657
    .line 658
    check-cast p3, Ljava/lang/Boolean;

    .line 659
    .line 660
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 661
    .line 662
    .line 663
    move-result v1

    .line 664
    :cond_3
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setNeedsOffscreenAlphaCompositing(Landroid/view/View;Z)V

    .line 665
    .line 666
    .line 667
    return-void

    .line 668
    :pswitch_6
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 669
    .line 670
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 671
    .line 672
    if-eqz p3, :cond_4

    .line 673
    .line 674
    check-cast p3, Ljava/lang/Boolean;

    .line 675
    .line 676
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 677
    .line 678
    .line 679
    move-result v1

    .line 680
    :cond_4
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setFocusable(Landroid/view/View;Z)V

    .line 681
    .line 682
    .line 683
    return-void

    .line 684
    :pswitch_7
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 685
    .line 686
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 687
    .line 688
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 689
    .line 690
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 691
    .line 692
    .line 693
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setBorderRadius(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 694
    .line 695
    .line 696
    return-void

    .line 697
    :pswitch_8
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 698
    .line 699
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 700
    .line 701
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 702
    .line 703
    .line 704
    move-result-object p2

    .line 705
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 706
    .line 707
    .line 708
    move-result-object p2

    .line 709
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setBorderEndColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 710
    .line 711
    .line 712
    return-void

    .line 713
    :pswitch_9
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 714
    .line 715
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 716
    .line 717
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 718
    .line 719
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 720
    .line 721
    .line 722
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setHitSlop(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 723
    .line 724
    .line 725
    return-void

    .line 726
    :pswitch_a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 727
    .line 728
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 729
    .line 730
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 731
    .line 732
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 733
    .line 734
    .line 735
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setBorderEndStartRadius(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 736
    .line 737
    .line 738
    return-void

    .line 739
    :pswitch_b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 740
    .line 741
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 742
    .line 743
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 744
    .line 745
    .line 746
    move-result-object p2

    .line 747
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 748
    .line 749
    .line 750
    move-result-object p2

    .line 751
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setBorderBlockEndColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 752
    .line 753
    .line 754
    return-void

    .line 755
    :pswitch_c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 756
    .line 757
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 758
    .line 759
    if-eqz p3, :cond_5

    .line 760
    .line 761
    move-object v3, p3

    .line 762
    check-cast v3, Ljava/lang/String;

    .line 763
    .line 764
    :cond_5
    invoke-interface {p0, p1, v3}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setBorderStyle(Landroid/view/View;Ljava/lang/String;)V

    .line 765
    .line 766
    .line 767
    return-void

    .line 768
    :pswitch_d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 769
    .line 770
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 771
    .line 772
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 773
    .line 774
    .line 775
    move-result-object p2

    .line 776
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 777
    .line 778
    .line 779
    move-result-object p2

    .line 780
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setBorderColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 781
    .line 782
    .line 783
    return-void

    .line 784
    :pswitch_e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 785
    .line 786
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 787
    .line 788
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 789
    .line 790
    .line 791
    move-result-object p2

    .line 792
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 793
    .line 794
    .line 795
    move-result-object p2

    .line 796
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setBorderBlockColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 797
    .line 798
    .line 799
    return-void

    .line 800
    :pswitch_f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 801
    .line 802
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 803
    .line 804
    if-eqz p3, :cond_6

    .line 805
    .line 806
    check-cast p3, Ljava/lang/Double;

    .line 807
    .line 808
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 809
    .line 810
    .line 811
    move-result v1

    .line 812
    :cond_6
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setNextFocusUp(Landroid/view/View;I)V

    .line 813
    .line 814
    .line 815
    return-void

    .line 816
    :pswitch_10
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 817
    .line 818
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 819
    .line 820
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 821
    .line 822
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 823
    .line 824
    .line 825
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setBorderBottomRightRadius(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 826
    .line 827
    .line 828
    return-void

    .line 829
    :pswitch_11
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 830
    .line 831
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 832
    .line 833
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 834
    .line 835
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 836
    .line 837
    .line 838
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setBorderBottomLeftRadius(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 839
    .line 840
    .line 841
    return-void

    .line 842
    :pswitch_12
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 843
    .line 844
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 845
    .line 846
    if-eqz p3, :cond_7

    .line 847
    .line 848
    check-cast p3, Ljava/lang/Double;

    .line 849
    .line 850
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 851
    .line 852
    .line 853
    move-result v1

    .line 854
    :cond_7
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setNextFocusForward(Landroid/view/View;I)V

    .line 855
    .line 856
    .line 857
    return-void

    .line 858
    :pswitch_13
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 859
    .line 860
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 861
    .line 862
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 863
    .line 864
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 865
    .line 866
    .line 867
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setBorderTopRightRadius(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 868
    .line 869
    .line 870
    return-void

    .line 871
    :pswitch_14
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 872
    .line 873
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 874
    .line 875
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 876
    .line 877
    .line 878
    move-result-object p2

    .line 879
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 880
    .line 881
    .line 882
    move-result-object p2

    .line 883
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setBorderBlockStartColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 884
    .line 885
    .line 886
    return-void

    .line 887
    :pswitch_15
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 888
    .line 889
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 890
    .line 891
    if-eqz p3, :cond_8

    .line 892
    .line 893
    check-cast p3, Ljava/lang/Double;

    .line 894
    .line 895
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 896
    .line 897
    .line 898
    move-result v0

    .line 899
    :cond_8
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setVbWidth(Landroid/view/View;F)V

    .line 900
    .line 901
    .line 902
    return-void

    .line 903
    :pswitch_16
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 904
    .line 905
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 906
    .line 907
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 908
    .line 909
    .line 910
    move-result-object p2

    .line 911
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 912
    .line 913
    .line 914
    move-result-object p2

    .line 915
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 916
    .line 917
    .line 918
    return-void

    .line 919
    :pswitch_17
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 920
    .line 921
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 922
    .line 923
    if-eqz p3, :cond_9

    .line 924
    .line 925
    move-object v3, p3

    .line 926
    check-cast v3, Ljava/lang/String;

    .line 927
    .line 928
    :cond_9
    invoke-interface {p0, p1, v3}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setAlign(Landroid/view/View;Ljava/lang/String;)V

    .line 929
    .line 930
    .line 931
    return-void

    .line 932
    :pswitch_18
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 933
    .line 934
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 935
    .line 936
    if-eqz p3, :cond_a

    .line 937
    .line 938
    check-cast p3, Ljava/lang/Double;

    .line 939
    .line 940
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 941
    .line 942
    .line 943
    move-result v0

    .line 944
    :cond_a
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setMinY(Landroid/view/View;F)V

    .line 945
    .line 946
    .line 947
    return-void

    .line 948
    :pswitch_19
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 949
    .line 950
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 951
    .line 952
    if-eqz p3, :cond_b

    .line 953
    .line 954
    check-cast p3, Ljava/lang/Double;

    .line 955
    .line 956
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 957
    .line 958
    .line 959
    move-result v0

    .line 960
    :cond_b
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setMinX(Landroid/view/View;F)V

    .line 961
    .line 962
    .line 963
    return-void

    .line 964
    :pswitch_1a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 965
    .line 966
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 967
    .line 968
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 969
    .line 970
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 971
    .line 972
    .line 973
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setBorderStartStartRadius(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 974
    .line 975
    .line 976
    return-void

    .line 977
    :pswitch_1b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 978
    .line 979
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 980
    .line 981
    check-cast p3, Lcom/facebook/react/bridge/ReadableMap;

    .line 982
    .line 983
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setNativeForegroundAndroid(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 984
    .line 985
    .line 986
    return-void

    .line 987
    :pswitch_1c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 988
    .line 989
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 990
    .line 991
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 992
    .line 993
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 994
    .line 995
    .line 996
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setBorderBottomEndRadius(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 997
    .line 998
    .line 999
    return-void

    .line 1000
    :pswitch_1d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1001
    .line 1002
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 1003
    .line 1004
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 1005
    .line 1006
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 1007
    .line 1008
    .line 1009
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setBorderStartEndRadius(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 1010
    .line 1011
    .line 1012
    return-void

    .line 1013
    :pswitch_1e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1014
    .line 1015
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 1016
    .line 1017
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 1018
    .line 1019
    .line 1020
    move-result-object p2

    .line 1021
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 1022
    .line 1023
    .line 1024
    move-result-object p2

    .line 1025
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setBorderLeftColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 1026
    .line 1027
    .line 1028
    return-void

    .line 1029
    :pswitch_1f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1030
    .line 1031
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 1032
    .line 1033
    if-eqz p3, :cond_c

    .line 1034
    .line 1035
    check-cast p3, Ljava/lang/Boolean;

    .line 1036
    .line 1037
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1038
    .line 1039
    .line 1040
    move-result v1

    .line 1041
    :cond_c
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setRemoveClippedSubviews(Landroid/view/View;Z)V

    .line 1042
    .line 1043
    .line 1044
    return-void

    .line 1045
    :pswitch_20
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1046
    .line 1047
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 1048
    .line 1049
    if-eqz p3, :cond_d

    .line 1050
    .line 1051
    move-object v3, p3

    .line 1052
    check-cast v3, Ljava/lang/String;

    .line 1053
    .line 1054
    :cond_d
    invoke-interface {p0, p1, v3}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setPointerEvents(Landroid/view/View;Ljava/lang/String;)V

    .line 1055
    .line 1056
    .line 1057
    return-void

    .line 1058
    :pswitch_21
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1059
    .line 1060
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 1061
    .line 1062
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 1063
    .line 1064
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 1065
    .line 1066
    .line 1067
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setBbWidth(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 1068
    .line 1069
    .line 1070
    return-void

    .line 1071
    :pswitch_22
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1072
    .line 1073
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 1074
    .line 1075
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 1076
    .line 1077
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 1078
    .line 1079
    .line 1080
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setBorderTopEndRadius(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 1081
    .line 1082
    .line 1083
    return-void

    .line 1084
    :pswitch_23
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1085
    .line 1086
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 1087
    .line 1088
    if-eqz p3, :cond_e

    .line 1089
    .line 1090
    check-cast p3, Ljava/lang/Double;

    .line 1091
    .line 1092
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 1093
    .line 1094
    .line 1095
    move-result v1

    .line 1096
    :cond_e
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setNextFocusLeft(Landroid/view/View;I)V

    .line 1097
    .line 1098
    .line 1099
    return-void

    .line 1100
    :pswitch_24
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1101
    .line 1102
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 1103
    .line 1104
    if-eqz p3, :cond_f

    .line 1105
    .line 1106
    check-cast p3, Ljava/lang/Double;

    .line 1107
    .line 1108
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 1109
    .line 1110
    .line 1111
    move-result v1

    .line 1112
    :cond_f
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setNextFocusDown(Landroid/view/View;I)V

    .line 1113
    .line 1114
    .line 1115
    return-void

    .line 1116
    :pswitch_25
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1117
    .line 1118
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 1119
    .line 1120
    if-eqz p3, :cond_10

    .line 1121
    .line 1122
    check-cast p3, Ljava/lang/Boolean;

    .line 1123
    .line 1124
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1125
    .line 1126
    .line 1127
    move-result v1

    .line 1128
    :cond_10
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setHasTVPreferredFocus(Landroid/view/View;Z)V

    .line 1129
    .line 1130
    .line 1131
    return-void

    .line 1132
    :pswitch_26
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1133
    .line 1134
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 1135
    .line 1136
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 1137
    .line 1138
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 1139
    .line 1140
    .line 1141
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setBorderBottomStartRadius(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 1142
    .line 1143
    .line 1144
    return-void

    .line 1145
    :pswitch_27
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1146
    .line 1147
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 1148
    .line 1149
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 1150
    .line 1151
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 1152
    .line 1153
    .line 1154
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setBorderTopStartRadius(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 1155
    .line 1156
    .line 1157
    return-void

    .line 1158
    :pswitch_28
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1159
    .line 1160
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 1161
    .line 1162
    if-eqz p3, :cond_11

    .line 1163
    .line 1164
    check-cast p3, Ljava/lang/Boolean;

    .line 1165
    .line 1166
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1167
    .line 1168
    .line 1169
    move-result v1

    .line 1170
    :cond_11
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setAccessible(Landroid/view/View;Z)V

    .line 1171
    .line 1172
    .line 1173
    return-void

    .line 1174
    :pswitch_29
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1175
    .line 1176
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 1177
    .line 1178
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 1179
    .line 1180
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 1181
    .line 1182
    .line 1183
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setBorderTopLeftRadius(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 1184
    .line 1185
    .line 1186
    return-void

    .line 1187
    :pswitch_2a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1188
    .line 1189
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 1190
    .line 1191
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 1192
    .line 1193
    .line 1194
    move-result-object p2

    .line 1195
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 1196
    .line 1197
    .line 1198
    move-result-object p2

    .line 1199
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setBorderBottomColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 1200
    .line 1201
    .line 1202
    return-void

    .line 1203
    :pswitch_2b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1204
    .line 1205
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 1206
    .line 1207
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 1208
    .line 1209
    .line 1210
    move-result-object p2

    .line 1211
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 1212
    .line 1213
    .line 1214
    move-result-object p2

    .line 1215
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setBorderTopColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 1216
    .line 1217
    .line 1218
    return-void

    .line 1219
    :pswitch_2c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1220
    .line 1221
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 1222
    .line 1223
    if-eqz p3, :cond_12

    .line 1224
    .line 1225
    check-cast p3, Ljava/lang/Double;

    .line 1226
    .line 1227
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 1228
    .line 1229
    .line 1230
    move-result v0

    .line 1231
    :cond_12
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setVbHeight(Landroid/view/View;F)V

    .line 1232
    .line 1233
    .line 1234
    return-void

    .line 1235
    :pswitch_2d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1236
    .line 1237
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 1238
    .line 1239
    if-eqz p3, :cond_13

    .line 1240
    .line 1241
    move-object v3, p3

    .line 1242
    check-cast v3, Ljava/lang/String;

    .line 1243
    .line 1244
    :cond_13
    invoke-interface {p0, p1, v3}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setBackfaceVisibility(Landroid/view/View;Ljava/lang/String;)V

    .line 1245
    .line 1246
    .line 1247
    return-void

    .line 1248
    :pswitch_2e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1249
    .line 1250
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 1251
    .line 1252
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 1253
    .line 1254
    .line 1255
    move-result-object p2

    .line 1256
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 1257
    .line 1258
    .line 1259
    move-result-object p2

    .line 1260
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setBorderRightColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 1261
    .line 1262
    .line 1263
    return-void

    .line 1264
    :pswitch_2f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1265
    .line 1266
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;

    .line 1267
    .line 1268
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 1269
    .line 1270
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 1271
    .line 1272
    .line 1273
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSvgViewAndroidManagerInterface;->setBbHeight(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 1274
    .line 1275
    .line 1276
    return-void

    .line 1277
    :sswitch_data_0
    .sparse-switch
        -0x7b0ca679 -> :sswitch_2f
        -0x7696880d -> :sswitch_2e
        -0x6532960a -> :sswitch_2d
        -0x5d75250d -> :sswitch_2c
        -0x57ab08a6 -> :sswitch_2b
        -0x4e0397d4 -> :sswitch_2a
        -0x4932ce1e -> :sswitch_29
        -0x4408644a -> :sswitch_28
        -0x42e281b5 -> :sswitch_27
        -0x33b27663 -> :sswitch_26
        -0x2881956d -> :sswitch_25
        -0x25a40819 -> :sswitch_24
        -0x25a08cb4 -> :sswitch_23
        -0x1cd17a3c -> :sswitch_22
        -0x13a7269a -> :sswitch_21
        -0x117e564a -> :sswitch_20
        -0xf06d417 -> :sswitch_1f
        -0xe70d730 -> :sswitch_1e
        -0xd4cc1a9 -> :sswitch_1d
        -0x8d2c26a -> :sswitch_1c
        -0x689bbab -> :sswitch_1b
        -0x1a9a1e2 -> :sswitch_1a
        0x332446 -> :sswitch_19
        0x332447 -> :sswitch_18
        0x5899705 -> :sswitch_17
        0x5a72f63 -> :sswitch_16
        0xe557a7a -> :sswitch_15
        0x124be2c2 -> :sswitch_14
        0x13dfc885 -> :sswitch_13
        0x1e013d60 -> :sswitch_12
        0x22a57450 -> :sswitch_11
        0x230fd3d7 -> :sswitch_10
        0x2762ef20 -> :sswitch_f
        0x28ce5422 -> :sswitch_e
        0x2b158697 -> :sswitch_d
        0x2bf974e5 -> :sswitch_c
        0x2d7a3629 -> :sswitch_b
        0x3647e705 -> :sswitch_a
        0x373ef02d -> :sswitch_9
        0x48c2f394 -> :sswitch_8
        0x506afbde -> :sswitch_7
        0x6118be32 -> :sswitch_6
        0x636835e4 -> :sswitch_5
        0x676fd4fe -> :sswitch_4
        0x682c2a0a -> :sswitch_3
        0x71baeb28 -> :sswitch_2
        0x71e55777 -> :sswitch_1
        0x7e5af16d -> :sswitch_0
    .end sparse-switch

    .line 1278
    .line 1279
    .line 1280
    .line 1281
    .line 1282
    .line 1283
    .line 1284
    .line 1285
    .line 1286
    .line 1287
    .line 1288
    .line 1289
    .line 1290
    .line 1291
    .line 1292
    .line 1293
    .line 1294
    .line 1295
    .line 1296
    .line 1297
    .line 1298
    .line 1299
    .line 1300
    .line 1301
    .line 1302
    .line 1303
    .line 1304
    .line 1305
    .line 1306
    .line 1307
    .line 1308
    .line 1309
    .line 1310
    .line 1311
    .line 1312
    .line 1313
    .line 1314
    .line 1315
    .line 1316
    .line 1317
    .line 1318
    .line 1319
    .line 1320
    .line 1321
    .line 1322
    .line 1323
    .line 1324
    .line 1325
    .line 1326
    .line 1327
    .line 1328
    .line 1329
    .line 1330
    .line 1331
    .line 1332
    .line 1333
    .line 1334
    .line 1335
    .line 1336
    .line 1337
    .line 1338
    .line 1339
    .line 1340
    .line 1341
    .line 1342
    .line 1343
    .line 1344
    .line 1345
    .line 1346
    .line 1347
    .line 1348
    .line 1349
    .line 1350
    .line 1351
    .line 1352
    .line 1353
    .line 1354
    .line 1355
    .line 1356
    .line 1357
    .line 1358
    .line 1359
    .line 1360
    .line 1361
    .line 1362
    .line 1363
    .line 1364
    .line 1365
    .line 1366
    .line 1367
    .line 1368
    .line 1369
    .line 1370
    .line 1371
    .line 1372
    .line 1373
    .line 1374
    .line 1375
    .line 1376
    .line 1377
    .line 1378
    .line 1379
    .line 1380
    .line 1381
    .line 1382
    .line 1383
    .line 1384
    .line 1385
    .line 1386
    .line 1387
    .line 1388
    .line 1389
    .line 1390
    .line 1391
    .line 1392
    .line 1393
    .line 1394
    .line 1395
    .line 1396
    .line 1397
    .line 1398
    .line 1399
    .line 1400
    .line 1401
    .line 1402
    .line 1403
    .line 1404
    .line 1405
    .line 1406
    .line 1407
    .line 1408
    .line 1409
    .line 1410
    .line 1411
    .line 1412
    .line 1413
    .line 1414
    .line 1415
    .line 1416
    .line 1417
    .line 1418
    .line 1419
    .line 1420
    .line 1421
    .line 1422
    .line 1423
    .line 1424
    .line 1425
    .line 1426
    .line 1427
    .line 1428
    .line 1429
    .line 1430
    .line 1431
    .line 1432
    .line 1433
    .line 1434
    .line 1435
    .line 1436
    .line 1437
    .line 1438
    .line 1439
    .line 1440
    .line 1441
    .line 1442
    .line 1443
    .line 1444
    .line 1445
    .line 1446
    .line 1447
    .line 1448
    .line 1449
    .line 1450
    .line 1451
    .line 1452
    .line 1453
    .line 1454
    .line 1455
    .line 1456
    .line 1457
    .line 1458
    .line 1459
    .line 1460
    .line 1461
    .line 1462
    .line 1463
    .line 1464
    .line 1465
    .line 1466
    .line 1467
    .line 1468
    .line 1469
    .line 1470
    .line 1471
    :pswitch_data_0
    .packed-switch 0x0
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
