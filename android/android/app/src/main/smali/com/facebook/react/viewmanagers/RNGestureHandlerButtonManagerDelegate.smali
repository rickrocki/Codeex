.class public Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerDelegate;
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
        "Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface<",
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
    .locals 9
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
    const/16 v1, 0x32

    .line 9
    .line 10
    const/4 v2, -0x1

    .line 11
    const/4 v3, 0x1

    .line 12
    const/4 v4, 0x0

    .line 13
    sparse-switch v0, :sswitch_data_0

    .line 14
    .line 15
    .line 16
    goto/16 :goto_0

    .line 17
    .line 18
    :sswitch_0
    const-string v0, "borderStartWidth"

    .line 19
    .line 20
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 21
    .line 22
    .line 23
    move-result v0

    .line 24
    if-eqz v0, :cond_0

    .line 25
    .line 26
    const/16 v0, 0x3f

    .line 27
    .line 28
    goto/16 :goto_1

    .line 29
    .line 30
    :sswitch_1
    const-string v0, "borderStartColor"

    .line 31
    .line 32
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 33
    .line 34
    .line 35
    move-result v0

    .line 36
    if-eqz v0, :cond_0

    .line 37
    .line 38
    const/16 v0, 0x3e

    .line 39
    .line 40
    goto/16 :goto_1

    .line 41
    .line 42
    :sswitch_2
    const-string v0, "handlerTag"

    .line 43
    .line 44
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 45
    .line 46
    .line 47
    move-result v0

    .line 48
    if-eqz v0, :cond_0

    .line 49
    .line 50
    const/16 v0, 0x3d

    .line 51
    .line 52
    goto/16 :goto_1

    .line 53
    .line 54
    :sswitch_3
    const-string v0, "foreground"

    .line 55
    .line 56
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 57
    .line 58
    .line 59
    move-result v0

    .line 60
    if-eqz v0, :cond_0

    .line 61
    .line 62
    const/16 v0, 0x3c

    .line 63
    .line 64
    goto/16 :goto_1

    .line 65
    .line 66
    :sswitch_4
    const-string v0, "activeOpacity"

    .line 67
    .line 68
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 69
    .line 70
    .line 71
    move-result v0

    .line 72
    if-eqz v0, :cond_0

    .line 73
    .line 74
    const/16 v0, 0x3b

    .line 75
    .line 76
    goto/16 :goto_1

    .line 77
    .line 78
    :sswitch_5
    const-string v0, "borderless"

    .line 79
    .line 80
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 81
    .line 82
    .line 83
    move-result v0

    .line 84
    if-eqz v0, :cond_0

    .line 85
    .line 86
    const/16 v0, 0x3a

    .line 87
    .line 88
    goto/16 :goto_1

    .line 89
    .line 90
    :sswitch_6
    const-string v0, "borderEndEndRadius"

    .line 91
    .line 92
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 93
    .line 94
    .line 95
    move-result v0

    .line 96
    if-eqz v0, :cond_0

    .line 97
    .line 98
    const/16 v0, 0x39

    .line 99
    .line 100
    goto/16 :goto_1

    .line 101
    .line 102
    :sswitch_7
    const-string v0, "exclusive"

    .line 103
    .line 104
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 105
    .line 106
    .line 107
    move-result v0

    .line 108
    if-eqz v0, :cond_0

    .line 109
    .line 110
    const/16 v0, 0x38

    .line 111
    .line 112
    goto/16 :goto_1

    .line 113
    .line 114
    :sswitch_8
    const-string v0, "needsOffscreenAlphaCompositing"

    .line 115
    .line 116
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 117
    .line 118
    .line 119
    move-result v0

    .line 120
    if-eqz v0, :cond_0

    .line 121
    .line 122
    const/16 v0, 0x37

    .line 123
    .line 124
    goto/16 :goto_1

    .line 125
    .line 126
    :sswitch_9
    const-string v0, "tapAnimationInDuration"

    .line 127
    .line 128
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 129
    .line 130
    .line 131
    move-result v0

    .line 132
    if-eqz v0, :cond_0

    .line 133
    .line 134
    const/16 v0, 0x36

    .line 135
    .line 136
    goto/16 :goto_1

    .line 137
    .line 138
    :sswitch_a
    const-string v0, "touchSoundDisabled"

    .line 139
    .line 140
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 141
    .line 142
    .line 143
    move-result v0

    .line 144
    if-eqz v0, :cond_0

    .line 145
    .line 146
    const/16 v0, 0x35

    .line 147
    .line 148
    goto/16 :goto_1

    .line 149
    .line 150
    :sswitch_b
    const-string v0, "borderRadius"

    .line 151
    .line 152
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 153
    .line 154
    .line 155
    move-result v0

    .line 156
    if-eqz v0, :cond_0

    .line 157
    .line 158
    const/16 v0, 0x34

    .line 159
    .line 160
    goto/16 :goto_1

    .line 161
    .line 162
    :sswitch_c
    const-string v0, "borderEndWidth"

    .line 163
    .line 164
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 165
    .line 166
    .line 167
    move-result v0

    .line 168
    if-eqz v0, :cond_0

    .line 169
    .line 170
    const/16 v0, 0x33

    .line 171
    .line 172
    goto/16 :goto_1

    .line 173
    .line 174
    :sswitch_d
    const-string v0, "borderEndColor"

    .line 175
    .line 176
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 177
    .line 178
    .line 179
    move-result v0

    .line 180
    if-eqz v0, :cond_0

    .line 181
    .line 182
    move v0, v1

    .line 183
    goto/16 :goto_1

    .line 184
    .line 185
    :sswitch_e
    const-string v0, "borderEndStartRadius"

    .line 186
    .line 187
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 188
    .line 189
    .line 190
    move-result v0

    .line 191
    if-eqz v0, :cond_0

    .line 192
    .line 193
    const/16 v0, 0x31

    .line 194
    .line 195
    goto/16 :goto_1

    .line 196
    .line 197
    :sswitch_f
    const-string v0, "borderBlockEndColor"

    .line 198
    .line 199
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 200
    .line 201
    .line 202
    move-result v0

    .line 203
    if-eqz v0, :cond_0

    .line 204
    .line 205
    const/16 v0, 0x30

    .line 206
    .line 207
    goto/16 :goto_1

    .line 208
    .line 209
    :sswitch_10
    const-string v0, "borderWidth"

    .line 210
    .line 211
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 212
    .line 213
    .line 214
    move-result v0

    .line 215
    if-eqz v0, :cond_0

    .line 216
    .line 217
    const/16 v0, 0x2f

    .line 218
    .line 219
    goto/16 :goto_1

    .line 220
    .line 221
    :sswitch_11
    const-string v0, "borderStyle"

    .line 222
    .line 223
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 224
    .line 225
    .line 226
    move-result v0

    .line 227
    if-eqz v0, :cond_0

    .line 228
    .line 229
    const/16 v0, 0x2e

    .line 230
    .line 231
    goto/16 :goto_1

    .line 232
    .line 233
    :sswitch_12
    const-string v0, "defaultOpacity"

    .line 234
    .line 235
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 236
    .line 237
    .line 238
    move-result v0

    .line 239
    if-eqz v0, :cond_0

    .line 240
    .line 241
    const/16 v0, 0x2d

    .line 242
    .line 243
    goto/16 :goto_1

    .line 244
    .line 245
    :sswitch_13
    const-string v0, "borderColor"

    .line 246
    .line 247
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 248
    .line 249
    .line 250
    move-result v0

    .line 251
    if-eqz v0, :cond_0

    .line 252
    .line 253
    const/16 v0, 0x2c

    .line 254
    .line 255
    goto/16 :goto_1

    .line 256
    .line 257
    :sswitch_14
    const-string v0, "activeUnderlayOpacity"

    .line 258
    .line 259
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 260
    .line 261
    .line 262
    move-result v0

    .line 263
    if-eqz v0, :cond_0

    .line 264
    .line 265
    const/16 v0, 0x2b

    .line 266
    .line 267
    goto/16 :goto_1

    .line 268
    .line 269
    :sswitch_15
    const-string v0, "borderBlockColor"

    .line 270
    .line 271
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 272
    .line 273
    .line 274
    move-result v0

    .line 275
    if-eqz v0, :cond_0

    .line 276
    .line 277
    const/16 v0, 0x2a

    .line 278
    .line 279
    goto/16 :goto_1

    .line 280
    .line 281
    :sswitch_16
    const-string v0, "gestureHitSlop"

    .line 282
    .line 283
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 284
    .line 285
    .line 286
    move-result v0

    .line 287
    if-eqz v0, :cond_0

    .line 288
    .line 289
    const/16 v0, 0x29

    .line 290
    .line 291
    goto/16 :goto_1

    .line 292
    .line 293
    :sswitch_17
    const-string v0, "immediatePressOut"

    .line 294
    .line 295
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 296
    .line 297
    .line 298
    move-result v0

    .line 299
    if-eqz v0, :cond_0

    .line 300
    .line 301
    const/16 v0, 0x28

    .line 302
    .line 303
    goto/16 :goto_1

    .line 304
    .line 305
    :sswitch_18
    const-string v0, "longPressAnimationOutDuration"

    .line 306
    .line 307
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 308
    .line 309
    .line 310
    move-result v0

    .line 311
    if-eqz v0, :cond_0

    .line 312
    .line 313
    const/16 v0, 0x27

    .line 314
    .line 315
    goto/16 :goto_1

    .line 316
    .line 317
    :sswitch_19
    const-string v0, "borderBottomRightRadius"

    .line 318
    .line 319
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 320
    .line 321
    .line 322
    move-result v0

    .line 323
    if-eqz v0, :cond_0

    .line 324
    .line 325
    const/16 v0, 0x26

    .line 326
    .line 327
    goto/16 :goto_1

    .line 328
    .line 329
    :sswitch_1a
    const-string v0, "borderBottomLeftRadius"

    .line 330
    .line 331
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 332
    .line 333
    .line 334
    move-result v0

    .line 335
    if-eqz v0, :cond_0

    .line 336
    .line 337
    const/16 v0, 0x25

    .line 338
    .line 339
    goto/16 :goto_1

    .line 340
    .line 341
    :sswitch_1b
    const-string v0, "tapAnimationOutDuration"

    .line 342
    .line 343
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 344
    .line 345
    .line 346
    move-result v0

    .line 347
    if-eqz v0, :cond_0

    .line 348
    .line 349
    const/16 v0, 0x24

    .line 350
    .line 351
    goto/16 :goto_1

    .line 352
    .line 353
    :sswitch_1c
    const-string v0, "hoverOpacity"

    .line 354
    .line 355
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 356
    .line 357
    .line 358
    move-result v0

    .line 359
    if-eqz v0, :cond_0

    .line 360
    .line 361
    const/16 v0, 0x23

    .line 362
    .line 363
    goto/16 :goto_1

    .line 364
    .line 365
    :sswitch_1d
    const-string v0, "overflow"

    .line 366
    .line 367
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 368
    .line 369
    .line 370
    move-result v0

    .line 371
    if-eqz v0, :cond_0

    .line 372
    .line 373
    const/16 v0, 0x22

    .line 374
    .line 375
    goto/16 :goto_1

    .line 376
    .line 377
    :sswitch_1e
    const-string v0, "hasLongPressHandler"

    .line 378
    .line 379
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 380
    .line 381
    .line 382
    move-result v0

    .line 383
    if-eqz v0, :cond_0

    .line 384
    .line 385
    const/16 v0, 0x21

    .line 386
    .line 387
    goto/16 :goto_1

    .line 388
    .line 389
    :sswitch_1f
    const-string v0, "borderTopRightRadius"

    .line 390
    .line 391
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 392
    .line 393
    .line 394
    move-result v0

    .line 395
    if-eqz v0, :cond_0

    .line 396
    .line 397
    const/16 v0, 0x20

    .line 398
    .line 399
    goto/16 :goto_1

    .line 400
    .line 401
    :sswitch_20
    const-string v0, "borderBlockStartColor"

    .line 402
    .line 403
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 404
    .line 405
    .line 406
    move-result v0

    .line 407
    if-eqz v0, :cond_0

    .line 408
    .line 409
    const/16 v0, 0x1f

    .line 410
    .line 411
    goto/16 :goto_1

    .line 412
    .line 413
    :sswitch_21
    const-string v0, "hoverScale"

    .line 414
    .line 415
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 416
    .line 417
    .line 418
    move-result v0

    .line 419
    if-eqz v0, :cond_0

    .line 420
    .line 421
    const/16 v0, 0x1e

    .line 422
    .line 423
    goto/16 :goto_1

    .line 424
    .line 425
    :sswitch_22
    const-string v0, "gestureTestID"

    .line 426
    .line 427
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 428
    .line 429
    .line 430
    move-result v0

    .line 431
    if-eqz v0, :cond_0

    .line 432
    .line 433
    const/16 v0, 0x1d

    .line 434
    .line 435
    goto/16 :goto_1

    .line 436
    .line 437
    :sswitch_23
    const-string v0, "cancelOnLeave"

    .line 438
    .line 439
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 440
    .line 441
    .line 442
    move-result v0

    .line 443
    if-eqz v0, :cond_0

    .line 444
    .line 445
    const/16 v0, 0x1c

    .line 446
    .line 447
    goto/16 :goto_1

    .line 448
    .line 449
    :sswitch_24
    const-string v0, "borderStartStartRadius"

    .line 450
    .line 451
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 452
    .line 453
    .line 454
    move-result v0

    .line 455
    if-eqz v0, :cond_0

    .line 456
    .line 457
    const/16 v0, 0x1b

    .line 458
    .line 459
    goto/16 :goto_1

    .line 460
    .line 461
    :sswitch_25
    const-string v0, "hoverUnderlayOpacity"

    .line 462
    .line 463
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 464
    .line 465
    .line 466
    move-result v0

    .line 467
    if-eqz v0, :cond_0

    .line 468
    .line 469
    const/16 v0, 0x1a

    .line 470
    .line 471
    goto/16 :goto_1

    .line 472
    .line 473
    :sswitch_26
    const-string v0, "borderBottomEndRadius"

    .line 474
    .line 475
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 476
    .line 477
    .line 478
    move-result v0

    .line 479
    if-eqz v0, :cond_0

    .line 480
    .line 481
    const/16 v0, 0x19

    .line 482
    .line 483
    goto/16 :goto_1

    .line 484
    .line 485
    :sswitch_27
    const-string v0, "borderStartEndRadius"

    .line 486
    .line 487
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 488
    .line 489
    .line 490
    move-result v0

    .line 491
    if-eqz v0, :cond_0

    .line 492
    .line 493
    const/16 v0, 0x18

    .line 494
    .line 495
    goto/16 :goto_1

    .line 496
    .line 497
    :sswitch_28
    const-string v0, "borderLeftWidth"

    .line 498
    .line 499
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 500
    .line 501
    .line 502
    move-result v0

    .line 503
    if-eqz v0, :cond_0

    .line 504
    .line 505
    const/16 v0, 0x17

    .line 506
    .line 507
    goto/16 :goto_1

    .line 508
    .line 509
    :sswitch_29
    const-string v0, "borderLeftColor"

    .line 510
    .line 511
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 512
    .line 513
    .line 514
    move-result v0

    .line 515
    if-eqz v0, :cond_0

    .line 516
    .line 517
    const/16 v0, 0x16

    .line 518
    .line 519
    goto/16 :goto_1

    .line 520
    .line 521
    :sswitch_2a
    const-string v0, "hoverAnimationInDuration"

    .line 522
    .line 523
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 524
    .line 525
    .line 526
    move-result v0

    .line 527
    if-eqz v0, :cond_0

    .line 528
    .line 529
    const/16 v0, 0x15

    .line 530
    .line 531
    goto/16 :goto_1

    .line 532
    .line 533
    :sswitch_2b
    const-string v0, "pointerEvents"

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
    const/16 v0, 0x14

    .line 542
    .line 543
    goto/16 :goto_1

    .line 544
    .line 545
    :sswitch_2c
    const-string v0, "longPressDuration"

    .line 546
    .line 547
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 548
    .line 549
    .line 550
    move-result v0

    .line 551
    if-eqz v0, :cond_0

    .line 552
    .line 553
    const/16 v0, 0x13

    .line 554
    .line 555
    goto/16 :goto_1

    .line 556
    .line 557
    :sswitch_2d
    const-string v0, "borderTopEndRadius"

    .line 558
    .line 559
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 560
    .line 561
    .line 562
    move-result v0

    .line 563
    if-eqz v0, :cond_0

    .line 564
    .line 565
    const/16 v0, 0x12

    .line 566
    .line 567
    goto/16 :goto_1

    .line 568
    .line 569
    :sswitch_2e
    const-string v0, "hoverAnimationOutDuration"

    .line 570
    .line 571
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 572
    .line 573
    .line 574
    move-result v0

    .line 575
    if-eqz v0, :cond_0

    .line 576
    .line 577
    const/16 v0, 0x11

    .line 578
    .line 579
    goto/16 :goto_1

    .line 580
    .line 581
    :sswitch_2f
    const-string v0, "moduleId"

    .line 582
    .line 583
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 584
    .line 585
    .line 586
    move-result v0

    .line 587
    if-eqz v0, :cond_0

    .line 588
    .line 589
    const/16 v0, 0x10

    .line 590
    .line 591
    goto/16 :goto_1

    .line 592
    .line 593
    :sswitch_30
    const-string v0, "defaultScale"

    .line 594
    .line 595
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 596
    .line 597
    .line 598
    move-result v0

    .line 599
    if-eqz v0, :cond_0

    .line 600
    .line 601
    const/16 v0, 0xf

    .line 602
    .line 603
    goto/16 :goto_1

    .line 604
    .line 605
    :sswitch_31
    const-string v0, "rippleColor"

    .line 606
    .line 607
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 608
    .line 609
    .line 610
    move-result v0

    .line 611
    if-eqz v0, :cond_0

    .line 612
    .line 613
    const/16 v0, 0xe

    .line 614
    .line 615
    goto/16 :goto_1

    .line 616
    .line 617
    :sswitch_32
    const-string v0, "borderBottomStartRadius"

    .line 618
    .line 619
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 620
    .line 621
    .line 622
    move-result v0

    .line 623
    if-eqz v0, :cond_0

    .line 624
    .line 625
    const/16 v0, 0xd

    .line 626
    .line 627
    goto/16 :goto_1

    .line 628
    .line 629
    :sswitch_33
    const-string v0, "activeScale"

    .line 630
    .line 631
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 632
    .line 633
    .line 634
    move-result v0

    .line 635
    if-eqz v0, :cond_0

    .line 636
    .line 637
    const/16 v0, 0xc

    .line 638
    .line 639
    goto/16 :goto_1

    .line 640
    .line 641
    :sswitch_34
    const-string v0, "borderTopStartRadius"

    .line 642
    .line 643
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 644
    .line 645
    .line 646
    move-result v0

    .line 647
    if-eqz v0, :cond_0

    .line 648
    .line 649
    const/16 v0, 0xb

    .line 650
    .line 651
    goto/16 :goto_1

    .line 652
    .line 653
    :sswitch_35
    const-string v0, "borderTopLeftRadius"

    .line 654
    .line 655
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 656
    .line 657
    .line 658
    move-result v0

    .line 659
    if-eqz v0, :cond_0

    .line 660
    .line 661
    const/16 v0, 0xa

    .line 662
    .line 663
    goto/16 :goto_1

    .line 664
    .line 665
    :sswitch_36
    const-string v0, "borderBottomWidth"

    .line 666
    .line 667
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 668
    .line 669
    .line 670
    move-result v0

    .line 671
    if-eqz v0, :cond_0

    .line 672
    .line 673
    const/16 v0, 0x9

    .line 674
    .line 675
    goto/16 :goto_1

    .line 676
    .line 677
    :sswitch_37
    const-string v0, "borderBottomColor"

    .line 678
    .line 679
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 680
    .line 681
    .line 682
    move-result v0

    .line 683
    if-eqz v0, :cond_0

    .line 684
    .line 685
    const/16 v0, 0x8

    .line 686
    .line 687
    goto :goto_1

    .line 688
    :sswitch_38
    const-string v0, "borderTopWidth"

    .line 689
    .line 690
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 691
    .line 692
    .line 693
    move-result v0

    .line 694
    if-eqz v0, :cond_0

    .line 695
    .line 696
    const/4 v0, 0x7

    .line 697
    goto :goto_1

    .line 698
    :sswitch_39
    const-string v0, "borderTopColor"

    .line 699
    .line 700
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 701
    .line 702
    .line 703
    move-result v0

    .line 704
    if-eqz v0, :cond_0

    .line 705
    .line 706
    const/4 v0, 0x6

    .line 707
    goto :goto_1

    .line 708
    :sswitch_3a
    const-string v0, "defaultUnderlayOpacity"

    .line 709
    .line 710
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 711
    .line 712
    .line 713
    move-result v0

    .line 714
    if-eqz v0, :cond_0

    .line 715
    .line 716
    const/4 v0, 0x5

    .line 717
    goto :goto_1

    .line 718
    :sswitch_3b
    const-string v0, "enabled"

    .line 719
    .line 720
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 721
    .line 722
    .line 723
    move-result v0

    .line 724
    if-eqz v0, :cond_0

    .line 725
    .line 726
    const/4 v0, 0x4

    .line 727
    goto :goto_1

    .line 728
    :sswitch_3c
    const-string v0, "underlayColor"

    .line 729
    .line 730
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 731
    .line 732
    .line 733
    move-result v0

    .line 734
    if-eqz v0, :cond_0

    .line 735
    .line 736
    const/4 v0, 0x3

    .line 737
    goto :goto_1

    .line 738
    :sswitch_3d
    const-string v0, "borderRightWidth"

    .line 739
    .line 740
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 741
    .line 742
    .line 743
    move-result v0

    .line 744
    if-eqz v0, :cond_0

    .line 745
    .line 746
    const/4 v0, 0x2

    .line 747
    goto :goto_1

    .line 748
    :sswitch_3e
    const-string v0, "borderRightColor"

    .line 749
    .line 750
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 751
    .line 752
    .line 753
    move-result v0

    .line 754
    if-eqz v0, :cond_0

    .line 755
    .line 756
    move v0, v3

    .line 757
    goto :goto_1

    .line 758
    :sswitch_3f
    const-string v0, "rippleRadius"

    .line 759
    .line 760
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 761
    .line 762
    .line 763
    move-result v0

    .line 764
    if-nez v0, :cond_1

    .line 765
    .line 766
    :cond_0
    :goto_0
    move v0, v2

    .line 767
    goto :goto_1

    .line 768
    :cond_1
    move v0, v4

    .line 769
    :goto_1
    const/16 v5, 0x64

    .line 770
    .line 771
    const/high16 v6, -0x40800000    # -1.0f

    .line 772
    .line 773
    const/high16 v7, 0x3f800000    # 1.0f

    .line 774
    .line 775
    const/4 v8, 0x0

    .line 776
    packed-switch v0, :pswitch_data_0

    .line 777
    .line 778
    .line 779
    invoke-super {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->setProperty(Landroid/view/View;Ljava/lang/String;Ljava/lang/Object;)V

    .line 780
    .line 781
    .line 782
    return-void

    .line 783
    :pswitch_0
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 784
    .line 785
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 786
    .line 787
    if-eqz p3, :cond_2

    .line 788
    .line 789
    check-cast p3, Ljava/lang/Double;

    .line 790
    .line 791
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 792
    .line 793
    .line 794
    move-result v8

    .line 795
    :cond_2
    invoke-interface {p0, p1, v8}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setBorderStartWidth(Landroid/view/View;F)V

    .line 796
    .line 797
    .line 798
    return-void

    .line 799
    :pswitch_1
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 800
    .line 801
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 802
    .line 803
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 804
    .line 805
    .line 806
    move-result-object p2

    .line 807
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 808
    .line 809
    .line 810
    move-result-object p2

    .line 811
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setBorderStartColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 812
    .line 813
    .line 814
    return-void

    .line 815
    :pswitch_2
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 816
    .line 817
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 818
    .line 819
    if-nez p3, :cond_3

    .line 820
    .line 821
    const-wide/16 p2, 0x0

    .line 822
    .line 823
    goto :goto_2

    .line 824
    :cond_3
    check-cast p3, Ljava/lang/Double;

    .line 825
    .line 826
    invoke-virtual {p3}, Ljava/lang/Double;->doubleValue()D

    .line 827
    .line 828
    .line 829
    move-result-wide p2

    .line 830
    :goto_2
    invoke-interface {p0, p1, p2, p3}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setHandlerTag(Landroid/view/View;D)V

    .line 831
    .line 832
    .line 833
    return-void

    .line 834
    :pswitch_3
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 835
    .line 836
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 837
    .line 838
    if-eqz p3, :cond_4

    .line 839
    .line 840
    check-cast p3, Ljava/lang/Boolean;

    .line 841
    .line 842
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 843
    .line 844
    .line 845
    move-result v4

    .line 846
    :cond_4
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setForeground(Landroid/view/View;Z)V

    .line 847
    .line 848
    .line 849
    return-void

    .line 850
    :pswitch_4
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 851
    .line 852
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 853
    .line 854
    if-eqz p3, :cond_5

    .line 855
    .line 856
    check-cast p3, Ljava/lang/Double;

    .line 857
    .line 858
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 859
    .line 860
    .line 861
    move-result v7

    .line 862
    :cond_5
    invoke-interface {p0, p1, v7}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setActiveOpacity(Landroid/view/View;F)V

    .line 863
    .line 864
    .line 865
    return-void

    .line 866
    :pswitch_5
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 867
    .line 868
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 869
    .line 870
    if-eqz p3, :cond_6

    .line 871
    .line 872
    check-cast p3, Ljava/lang/Boolean;

    .line 873
    .line 874
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 875
    .line 876
    .line 877
    move-result v4

    .line 878
    :cond_6
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setBorderless(Landroid/view/View;Z)V

    .line 879
    .line 880
    .line 881
    return-void

    .line 882
    :pswitch_6
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 883
    .line 884
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 885
    .line 886
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 887
    .line 888
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 889
    .line 890
    .line 891
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setBorderEndEndRadius(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 892
    .line 893
    .line 894
    return-void

    .line 895
    :pswitch_7
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 896
    .line 897
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 898
    .line 899
    if-eqz p3, :cond_7

    .line 900
    .line 901
    check-cast p3, Ljava/lang/Boolean;

    .line 902
    .line 903
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 904
    .line 905
    .line 906
    move-result v3

    .line 907
    :cond_7
    invoke-interface {p0, p1, v3}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setExclusive(Landroid/view/View;Z)V

    .line 908
    .line 909
    .line 910
    return-void

    .line 911
    :pswitch_8
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 912
    .line 913
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 914
    .line 915
    if-eqz p3, :cond_8

    .line 916
    .line 917
    check-cast p3, Ljava/lang/Boolean;

    .line 918
    .line 919
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 920
    .line 921
    .line 922
    move-result v4

    .line 923
    :cond_8
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setNeedsOffscreenAlphaCompositing(Landroid/view/View;Z)V

    .line 924
    .line 925
    .line 926
    return-void

    .line 927
    :pswitch_9
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 928
    .line 929
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 930
    .line 931
    if-eqz p3, :cond_9

    .line 932
    .line 933
    check-cast p3, Ljava/lang/Double;

    .line 934
    .line 935
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 936
    .line 937
    .line 938
    move-result v1

    .line 939
    :cond_9
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setTapAnimationInDuration(Landroid/view/View;I)V

    .line 940
    .line 941
    .line 942
    return-void

    .line 943
    :pswitch_a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 944
    .line 945
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 946
    .line 947
    if-eqz p3, :cond_a

    .line 948
    .line 949
    check-cast p3, Ljava/lang/Boolean;

    .line 950
    .line 951
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 952
    .line 953
    .line 954
    move-result v4

    .line 955
    :cond_a
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setTouchSoundDisabled(Landroid/view/View;Z)V

    .line 956
    .line 957
    .line 958
    return-void

    .line 959
    :pswitch_b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 960
    .line 961
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 962
    .line 963
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 964
    .line 965
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 966
    .line 967
    .line 968
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setBorderRadius(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 969
    .line 970
    .line 971
    return-void

    .line 972
    :pswitch_c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 973
    .line 974
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 975
    .line 976
    if-eqz p3, :cond_b

    .line 977
    .line 978
    check-cast p3, Ljava/lang/Double;

    .line 979
    .line 980
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 981
    .line 982
    .line 983
    move-result v8

    .line 984
    :cond_b
    invoke-interface {p0, p1, v8}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setBorderEndWidth(Landroid/view/View;F)V

    .line 985
    .line 986
    .line 987
    return-void

    .line 988
    :pswitch_d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 989
    .line 990
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 991
    .line 992
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 993
    .line 994
    .line 995
    move-result-object p2

    .line 996
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 997
    .line 998
    .line 999
    move-result-object p2

    .line 1000
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setBorderEndColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 1001
    .line 1002
    .line 1003
    return-void

    .line 1004
    :pswitch_e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1005
    .line 1006
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1007
    .line 1008
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 1009
    .line 1010
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 1011
    .line 1012
    .line 1013
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setBorderEndStartRadius(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 1014
    .line 1015
    .line 1016
    return-void

    .line 1017
    :pswitch_f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1018
    .line 1019
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1020
    .line 1021
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 1022
    .line 1023
    .line 1024
    move-result-object p2

    .line 1025
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 1026
    .line 1027
    .line 1028
    move-result-object p2

    .line 1029
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setBorderBlockEndColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 1030
    .line 1031
    .line 1032
    return-void

    .line 1033
    :pswitch_10
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1034
    .line 1035
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1036
    .line 1037
    if-eqz p3, :cond_c

    .line 1038
    .line 1039
    check-cast p3, Ljava/lang/Double;

    .line 1040
    .line 1041
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 1042
    .line 1043
    .line 1044
    move-result v8

    .line 1045
    :cond_c
    invoke-interface {p0, p1, v8}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setBorderWidth(Landroid/view/View;F)V

    .line 1046
    .line 1047
    .line 1048
    return-void

    .line 1049
    :pswitch_11
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1050
    .line 1051
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1052
    .line 1053
    if-nez p3, :cond_d

    .line 1054
    .line 1055
    const-string p2, "solid"

    .line 1056
    .line 1057
    goto :goto_3

    .line 1058
    :cond_d
    move-object p2, p3

    .line 1059
    check-cast p2, Ljava/lang/String;

    .line 1060
    .line 1061
    :goto_3
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setBorderStyle(Landroid/view/View;Ljava/lang/String;)V

    .line 1062
    .line 1063
    .line 1064
    return-void

    .line 1065
    :pswitch_12
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1066
    .line 1067
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1068
    .line 1069
    if-eqz p3, :cond_e

    .line 1070
    .line 1071
    check-cast p3, Ljava/lang/Double;

    .line 1072
    .line 1073
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 1074
    .line 1075
    .line 1076
    move-result v7

    .line 1077
    :cond_e
    invoke-interface {p0, p1, v7}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setDefaultOpacity(Landroid/view/View;F)V

    .line 1078
    .line 1079
    .line 1080
    return-void

    .line 1081
    :pswitch_13
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1082
    .line 1083
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1084
    .line 1085
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 1086
    .line 1087
    .line 1088
    move-result-object p2

    .line 1089
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 1090
    .line 1091
    .line 1092
    move-result-object p2

    .line 1093
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setBorderColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 1094
    .line 1095
    .line 1096
    return-void

    .line 1097
    :pswitch_14
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1098
    .line 1099
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1100
    .line 1101
    if-eqz p3, :cond_f

    .line 1102
    .line 1103
    check-cast p3, Ljava/lang/Double;

    .line 1104
    .line 1105
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 1106
    .line 1107
    .line 1108
    move-result v8

    .line 1109
    :cond_f
    invoke-interface {p0, p1, v8}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setActiveUnderlayOpacity(Landroid/view/View;F)V

    .line 1110
    .line 1111
    .line 1112
    return-void

    .line 1113
    :pswitch_15
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1114
    .line 1115
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1116
    .line 1117
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 1118
    .line 1119
    .line 1120
    move-result-object p2

    .line 1121
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 1122
    .line 1123
    .line 1124
    move-result-object p2

    .line 1125
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setBorderBlockColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 1126
    .line 1127
    .line 1128
    return-void

    .line 1129
    :pswitch_16
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1130
    .line 1131
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1132
    .line 1133
    check-cast p3, Lcom/facebook/react/bridge/ReadableMap;

    .line 1134
    .line 1135
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setGestureHitSlop(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 1136
    .line 1137
    .line 1138
    return-void

    .line 1139
    :pswitch_17
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1140
    .line 1141
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1142
    .line 1143
    if-eqz p3, :cond_10

    .line 1144
    .line 1145
    check-cast p3, Ljava/lang/Boolean;

    .line 1146
    .line 1147
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1148
    .line 1149
    .line 1150
    move-result v3

    .line 1151
    :cond_10
    invoke-interface {p0, p1, v3}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setImmediatePressOut(Landroid/view/View;Z)V

    .line 1152
    .line 1153
    .line 1154
    return-void

    .line 1155
    :pswitch_18
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1156
    .line 1157
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1158
    .line 1159
    if-eqz p3, :cond_11

    .line 1160
    .line 1161
    check-cast p3, Ljava/lang/Double;

    .line 1162
    .line 1163
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 1164
    .line 1165
    .line 1166
    move-result v2

    .line 1167
    :cond_11
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setLongPressAnimationOutDuration(Landroid/view/View;I)V

    .line 1168
    .line 1169
    .line 1170
    return-void

    .line 1171
    :pswitch_19
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1172
    .line 1173
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1174
    .line 1175
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 1176
    .line 1177
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 1178
    .line 1179
    .line 1180
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setBorderBottomRightRadius(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 1181
    .line 1182
    .line 1183
    return-void

    .line 1184
    :pswitch_1a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1185
    .line 1186
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1187
    .line 1188
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 1189
    .line 1190
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 1191
    .line 1192
    .line 1193
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setBorderBottomLeftRadius(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 1194
    .line 1195
    .line 1196
    return-void

    .line 1197
    :pswitch_1b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1198
    .line 1199
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1200
    .line 1201
    if-eqz p3, :cond_12

    .line 1202
    .line 1203
    check-cast p3, Ljava/lang/Double;

    .line 1204
    .line 1205
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 1206
    .line 1207
    .line 1208
    move-result v5

    .line 1209
    :cond_12
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setTapAnimationOutDuration(Landroid/view/View;I)V

    .line 1210
    .line 1211
    .line 1212
    return-void

    .line 1213
    :pswitch_1c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1214
    .line 1215
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1216
    .line 1217
    if-eqz p3, :cond_13

    .line 1218
    .line 1219
    check-cast p3, Ljava/lang/Double;

    .line 1220
    .line 1221
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 1222
    .line 1223
    .line 1224
    move-result v6

    .line 1225
    :cond_13
    invoke-interface {p0, p1, v6}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setHoverOpacity(Landroid/view/View;F)V

    .line 1226
    .line 1227
    .line 1228
    return-void

    .line 1229
    :pswitch_1d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1230
    .line 1231
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1232
    .line 1233
    if-nez p3, :cond_14

    .line 1234
    .line 1235
    const-string p2, "visible"

    .line 1236
    .line 1237
    goto :goto_4

    .line 1238
    :cond_14
    move-object p2, p3

    .line 1239
    check-cast p2, Ljava/lang/String;

    .line 1240
    .line 1241
    :goto_4
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setOverflow(Landroid/view/View;Ljava/lang/String;)V

    .line 1242
    .line 1243
    .line 1244
    return-void

    .line 1245
    :pswitch_1e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1246
    .line 1247
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1248
    .line 1249
    if-eqz p3, :cond_15

    .line 1250
    .line 1251
    check-cast p3, Ljava/lang/Boolean;

    .line 1252
    .line 1253
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1254
    .line 1255
    .line 1256
    move-result v4

    .line 1257
    :cond_15
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setHasLongPressHandler(Landroid/view/View;Z)V

    .line 1258
    .line 1259
    .line 1260
    return-void

    .line 1261
    :pswitch_1f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1262
    .line 1263
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1264
    .line 1265
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 1266
    .line 1267
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 1268
    .line 1269
    .line 1270
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setBorderTopRightRadius(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 1271
    .line 1272
    .line 1273
    return-void

    .line 1274
    :pswitch_20
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1275
    .line 1276
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1277
    .line 1278
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 1279
    .line 1280
    .line 1281
    move-result-object p2

    .line 1282
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 1283
    .line 1284
    .line 1285
    move-result-object p2

    .line 1286
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setBorderBlockStartColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 1287
    .line 1288
    .line 1289
    return-void

    .line 1290
    :pswitch_21
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1291
    .line 1292
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1293
    .line 1294
    if-eqz p3, :cond_16

    .line 1295
    .line 1296
    check-cast p3, Ljava/lang/Double;

    .line 1297
    .line 1298
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 1299
    .line 1300
    .line 1301
    move-result v6

    .line 1302
    :cond_16
    invoke-interface {p0, p1, v6}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setHoverScale(Landroid/view/View;F)V

    .line 1303
    .line 1304
    .line 1305
    return-void

    .line 1306
    :pswitch_22
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1307
    .line 1308
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1309
    .line 1310
    if-nez p3, :cond_17

    .line 1311
    .line 1312
    const/4 p2, 0x0

    .line 1313
    goto :goto_5

    .line 1314
    :cond_17
    move-object p2, p3

    .line 1315
    check-cast p2, Ljava/lang/String;

    .line 1316
    .line 1317
    :goto_5
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setGestureTestID(Landroid/view/View;Ljava/lang/String;)V

    .line 1318
    .line 1319
    .line 1320
    return-void

    .line 1321
    :pswitch_23
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1322
    .line 1323
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1324
    .line 1325
    if-eqz p3, :cond_18

    .line 1326
    .line 1327
    check-cast p3, Ljava/lang/Boolean;

    .line 1328
    .line 1329
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1330
    .line 1331
    .line 1332
    move-result v3

    .line 1333
    :cond_18
    invoke-interface {p0, p1, v3}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setCancelOnLeave(Landroid/view/View;Z)V

    .line 1334
    .line 1335
    .line 1336
    return-void

    .line 1337
    :pswitch_24
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1338
    .line 1339
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1340
    .line 1341
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 1342
    .line 1343
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 1344
    .line 1345
    .line 1346
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setBorderStartStartRadius(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 1347
    .line 1348
    .line 1349
    return-void

    .line 1350
    :pswitch_25
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1351
    .line 1352
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1353
    .line 1354
    if-eqz p3, :cond_19

    .line 1355
    .line 1356
    check-cast p3, Ljava/lang/Double;

    .line 1357
    .line 1358
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 1359
    .line 1360
    .line 1361
    move-result v6

    .line 1362
    :cond_19
    invoke-interface {p0, p1, v6}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setHoverUnderlayOpacity(Landroid/view/View;F)V

    .line 1363
    .line 1364
    .line 1365
    return-void

    .line 1366
    :pswitch_26
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1367
    .line 1368
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1369
    .line 1370
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 1371
    .line 1372
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 1373
    .line 1374
    .line 1375
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setBorderBottomEndRadius(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 1376
    .line 1377
    .line 1378
    return-void

    .line 1379
    :pswitch_27
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1380
    .line 1381
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1382
    .line 1383
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 1384
    .line 1385
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 1386
    .line 1387
    .line 1388
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setBorderStartEndRadius(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 1389
    .line 1390
    .line 1391
    return-void

    .line 1392
    :pswitch_28
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1393
    .line 1394
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1395
    .line 1396
    if-eqz p3, :cond_1a

    .line 1397
    .line 1398
    check-cast p3, Ljava/lang/Double;

    .line 1399
    .line 1400
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 1401
    .line 1402
    .line 1403
    move-result v8

    .line 1404
    :cond_1a
    invoke-interface {p0, p1, v8}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setBorderLeftWidth(Landroid/view/View;F)V

    .line 1405
    .line 1406
    .line 1407
    return-void

    .line 1408
    :pswitch_29
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1409
    .line 1410
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1411
    .line 1412
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 1413
    .line 1414
    .line 1415
    move-result-object p2

    .line 1416
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 1417
    .line 1418
    .line 1419
    move-result-object p2

    .line 1420
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setBorderLeftColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 1421
    .line 1422
    .line 1423
    return-void

    .line 1424
    :pswitch_2a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1425
    .line 1426
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1427
    .line 1428
    if-eqz p3, :cond_1b

    .line 1429
    .line 1430
    check-cast p3, Ljava/lang/Double;

    .line 1431
    .line 1432
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 1433
    .line 1434
    .line 1435
    move-result v1

    .line 1436
    :cond_1b
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setHoverAnimationInDuration(Landroid/view/View;I)V

    .line 1437
    .line 1438
    .line 1439
    return-void

    .line 1440
    :pswitch_2b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1441
    .line 1442
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1443
    .line 1444
    check-cast p3, Ljava/lang/String;

    .line 1445
    .line 1446
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setPointerEvents(Landroid/view/View;Ljava/lang/String;)V

    .line 1447
    .line 1448
    .line 1449
    return-void

    .line 1450
    :pswitch_2c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1451
    .line 1452
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1453
    .line 1454
    if-eqz p3, :cond_1c

    .line 1455
    .line 1456
    check-cast p3, Ljava/lang/Double;

    .line 1457
    .line 1458
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 1459
    .line 1460
    .line 1461
    move-result v2

    .line 1462
    :cond_1c
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setLongPressDuration(Landroid/view/View;I)V

    .line 1463
    .line 1464
    .line 1465
    return-void

    .line 1466
    :pswitch_2d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1467
    .line 1468
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1469
    .line 1470
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 1471
    .line 1472
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 1473
    .line 1474
    .line 1475
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setBorderTopEndRadius(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 1476
    .line 1477
    .line 1478
    return-void

    .line 1479
    :pswitch_2e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1480
    .line 1481
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1482
    .line 1483
    if-eqz p3, :cond_1d

    .line 1484
    .line 1485
    check-cast p3, Ljava/lang/Double;

    .line 1486
    .line 1487
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 1488
    .line 1489
    .line 1490
    move-result v5

    .line 1491
    :cond_1d
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setHoverAnimationOutDuration(Landroid/view/View;I)V

    .line 1492
    .line 1493
    .line 1494
    return-void

    .line 1495
    :pswitch_2f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1496
    .line 1497
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1498
    .line 1499
    if-eqz p3, :cond_1e

    .line 1500
    .line 1501
    check-cast p3, Ljava/lang/Double;

    .line 1502
    .line 1503
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 1504
    .line 1505
    .line 1506
    move-result v2

    .line 1507
    :cond_1e
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setModuleId(Landroid/view/View;I)V

    .line 1508
    .line 1509
    .line 1510
    return-void

    .line 1511
    :pswitch_30
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1512
    .line 1513
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1514
    .line 1515
    if-eqz p3, :cond_1f

    .line 1516
    .line 1517
    check-cast p3, Ljava/lang/Double;

    .line 1518
    .line 1519
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 1520
    .line 1521
    .line 1522
    move-result v7

    .line 1523
    :cond_1f
    invoke-interface {p0, p1, v7}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setDefaultScale(Landroid/view/View;F)V

    .line 1524
    .line 1525
    .line 1526
    return-void

    .line 1527
    :pswitch_31
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1528
    .line 1529
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1530
    .line 1531
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 1532
    .line 1533
    .line 1534
    move-result-object p2

    .line 1535
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 1536
    .line 1537
    .line 1538
    move-result-object p2

    .line 1539
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setRippleColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 1540
    .line 1541
    .line 1542
    return-void

    .line 1543
    :pswitch_32
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1544
    .line 1545
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1546
    .line 1547
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 1548
    .line 1549
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 1550
    .line 1551
    .line 1552
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setBorderBottomStartRadius(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 1553
    .line 1554
    .line 1555
    return-void

    .line 1556
    :pswitch_33
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1557
    .line 1558
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1559
    .line 1560
    if-eqz p3, :cond_20

    .line 1561
    .line 1562
    check-cast p3, Ljava/lang/Double;

    .line 1563
    .line 1564
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 1565
    .line 1566
    .line 1567
    move-result v7

    .line 1568
    :cond_20
    invoke-interface {p0, p1, v7}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setActiveScale(Landroid/view/View;F)V

    .line 1569
    .line 1570
    .line 1571
    return-void

    .line 1572
    :pswitch_34
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1573
    .line 1574
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1575
    .line 1576
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 1577
    .line 1578
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 1579
    .line 1580
    .line 1581
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setBorderTopStartRadius(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 1582
    .line 1583
    .line 1584
    return-void

    .line 1585
    :pswitch_35
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1586
    .line 1587
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1588
    .line 1589
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 1590
    .line 1591
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 1592
    .line 1593
    .line 1594
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setBorderTopLeftRadius(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 1595
    .line 1596
    .line 1597
    return-void

    .line 1598
    :pswitch_36
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1599
    .line 1600
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1601
    .line 1602
    if-eqz p3, :cond_21

    .line 1603
    .line 1604
    check-cast p3, Ljava/lang/Double;

    .line 1605
    .line 1606
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 1607
    .line 1608
    .line 1609
    move-result v8

    .line 1610
    :cond_21
    invoke-interface {p0, p1, v8}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setBorderBottomWidth(Landroid/view/View;F)V

    .line 1611
    .line 1612
    .line 1613
    return-void

    .line 1614
    :pswitch_37
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1615
    .line 1616
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1617
    .line 1618
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 1619
    .line 1620
    .line 1621
    move-result-object p2

    .line 1622
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 1623
    .line 1624
    .line 1625
    move-result-object p2

    .line 1626
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setBorderBottomColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 1627
    .line 1628
    .line 1629
    return-void

    .line 1630
    :pswitch_38
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1631
    .line 1632
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1633
    .line 1634
    if-eqz p3, :cond_22

    .line 1635
    .line 1636
    check-cast p3, Ljava/lang/Double;

    .line 1637
    .line 1638
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 1639
    .line 1640
    .line 1641
    move-result v8

    .line 1642
    :cond_22
    invoke-interface {p0, p1, v8}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setBorderTopWidth(Landroid/view/View;F)V

    .line 1643
    .line 1644
    .line 1645
    return-void

    .line 1646
    :pswitch_39
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1647
    .line 1648
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1649
    .line 1650
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 1651
    .line 1652
    .line 1653
    move-result-object p2

    .line 1654
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 1655
    .line 1656
    .line 1657
    move-result-object p2

    .line 1658
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setBorderTopColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 1659
    .line 1660
    .line 1661
    return-void

    .line 1662
    :pswitch_3a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1663
    .line 1664
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1665
    .line 1666
    if-eqz p3, :cond_23

    .line 1667
    .line 1668
    check-cast p3, Ljava/lang/Double;

    .line 1669
    .line 1670
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 1671
    .line 1672
    .line 1673
    move-result v8

    .line 1674
    :cond_23
    invoke-interface {p0, p1, v8}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setDefaultUnderlayOpacity(Landroid/view/View;F)V

    .line 1675
    .line 1676
    .line 1677
    return-void

    .line 1678
    :pswitch_3b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1679
    .line 1680
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1681
    .line 1682
    if-eqz p3, :cond_24

    .line 1683
    .line 1684
    check-cast p3, Ljava/lang/Boolean;

    .line 1685
    .line 1686
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1687
    .line 1688
    .line 1689
    move-result v3

    .line 1690
    :cond_24
    invoke-interface {p0, p1, v3}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setEnabled(Landroid/view/View;Z)V

    .line 1691
    .line 1692
    .line 1693
    return-void

    .line 1694
    :pswitch_3c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1695
    .line 1696
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1697
    .line 1698
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 1699
    .line 1700
    .line 1701
    move-result-object p2

    .line 1702
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 1703
    .line 1704
    .line 1705
    move-result-object p2

    .line 1706
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setUnderlayColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 1707
    .line 1708
    .line 1709
    return-void

    .line 1710
    :pswitch_3d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1711
    .line 1712
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1713
    .line 1714
    if-eqz p3, :cond_25

    .line 1715
    .line 1716
    check-cast p3, Ljava/lang/Double;

    .line 1717
    .line 1718
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 1719
    .line 1720
    .line 1721
    move-result v8

    .line 1722
    :cond_25
    invoke-interface {p0, p1, v8}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setBorderRightWidth(Landroid/view/View;F)V

    .line 1723
    .line 1724
    .line 1725
    return-void

    .line 1726
    :pswitch_3e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1727
    .line 1728
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1729
    .line 1730
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 1731
    .line 1732
    .line 1733
    move-result-object p2

    .line 1734
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 1735
    .line 1736
    .line 1737
    move-result-object p2

    .line 1738
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setBorderRightColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 1739
    .line 1740
    .line 1741
    return-void

    .line 1742
    :pswitch_3f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1743
    .line 1744
    check-cast p0, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;

    .line 1745
    .line 1746
    if-eqz p3, :cond_26

    .line 1747
    .line 1748
    check-cast p3, Ljava/lang/Double;

    .line 1749
    .line 1750
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 1751
    .line 1752
    .line 1753
    move-result v4

    .line 1754
    :cond_26
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNGestureHandlerButtonManagerInterface;->setRippleRadius(Landroid/view/View;I)V

    .line 1755
    .line 1756
    .line 1757
    return-void

    .line 1758
    nop

    .line 1759
    :sswitch_data_0
    .sparse-switch
        -0x7fbd551e -> :sswitch_3f
        -0x7696880d -> :sswitch_3e
        -0x757f89aa -> :sswitch_3d
        -0x6e661109 -> :sswitch_3c
        -0x5ff074bf -> :sswitch_3b
        -0x5ba565e2 -> :sswitch_3a
        -0x57ab08a6 -> :sswitch_39
        -0x56940a43 -> :sswitch_38
        -0x4e0397d4 -> :sswitch_37
        -0x4cec9971 -> :sswitch_36
        -0x4932ce1e -> :sswitch_35
        -0x42e281b5 -> :sswitch_34
        -0x3f5af21c -> :sswitch_33
        -0x33b27663 -> :sswitch_32
        -0x2e3618ed -> :sswitch_31
        -0x2772fc77 -> :sswitch_30
        -0x24043b59 -> :sswitch_2f
        -0x1d6dd3c6 -> :sswitch_2e
        -0x1cd17a3c -> :sswitch_2d
        -0x1470ca25 -> :sswitch_2c
        -0x117e564a -> :sswitch_2b
        -0xff1365f -> :sswitch_2a
        -0xe70d730 -> :sswitch_29
        -0xd59d8cd -> :sswitch_28
        -0xd4cc1a9 -> :sswitch_27
        -0x8d2c26a -> :sswitch_26
        -0x4dd0e3d -> :sswitch_25
        -0x1a9a1e2 -> :sswitch_24
        -0x13acfc2 -> :sswitch_23
        0xd4fdfd6 -> :sswitch_22
        0xf6ab56e -> :sswitch_21
        0x124be2c2 -> :sswitch_20
        0x13dfc885 -> :sswitch_1f
        0x1e002cdd -> :sswitch_1e
        0x1f91b402 -> :sswitch_1d
        0x22252b2f -> :sswitch_1c
        0x2299e921 -> :sswitch_1b
        0x22a57450 -> :sswitch_1a
        0x230fd3d7 -> :sswitch_19
        0x2449daa5 -> :sswitch_18
        0x257662dc -> :sswitch_17
        0x28b456a4 -> :sswitch_16
        0x28ce5422 -> :sswitch_15
        0x2ab9aeb9 -> :sswitch_14
        0x2b158697 -> :sswitch_13
        0x2bec5e8a -> :sswitch_12
        0x2bf974e5 -> :sswitch_11
        0x2c2c84fa -> :sswitch_10
        0x2d7a3629 -> :sswitch_f
        0x3647e705 -> :sswitch_e
        0x48c2f394 -> :sswitch_d
        0x49d9f1f7 -> :sswitch_c
        0x506afbde -> :sswitch_b
        0x52b237ac -> :sswitch_a
        0x553853da -> :sswitch_9
        0x636835e4 -> :sswitch_8
        0x6487be9e -> :sswitch_7
        0x676fd4fe -> :sswitch_6
        0x6cd11fc5 -> :sswitch_5
        0x6e2b3e25 -> :sswitch_4
        0x76486943 -> :sswitch_3
        0x768433f0 -> :sswitch_2
        0x7e5af16d -> :sswitch_1
        0x7f71efd0 -> :sswitch_0
    .end sparse-switch

    .line 1760
    .line 1761
    .line 1762
    .line 1763
    .line 1764
    .line 1765
    .line 1766
    .line 1767
    .line 1768
    .line 1769
    .line 1770
    .line 1771
    .line 1772
    .line 1773
    .line 1774
    .line 1775
    .line 1776
    .line 1777
    .line 1778
    .line 1779
    .line 1780
    .line 1781
    .line 1782
    .line 1783
    .line 1784
    .line 1785
    .line 1786
    .line 1787
    .line 1788
    .line 1789
    .line 1790
    .line 1791
    .line 1792
    .line 1793
    .line 1794
    .line 1795
    .line 1796
    .line 1797
    .line 1798
    .line 1799
    .line 1800
    .line 1801
    .line 1802
    .line 1803
    .line 1804
    .line 1805
    .line 1806
    .line 1807
    .line 1808
    .line 1809
    .line 1810
    .line 1811
    .line 1812
    .line 1813
    .line 1814
    .line 1815
    .line 1816
    .line 1817
    .line 1818
    .line 1819
    .line 1820
    .line 1821
    .line 1822
    .line 1823
    .line 1824
    .line 1825
    .line 1826
    .line 1827
    .line 1828
    .line 1829
    .line 1830
    .line 1831
    .line 1832
    .line 1833
    .line 1834
    .line 1835
    .line 1836
    .line 1837
    .line 1838
    .line 1839
    .line 1840
    .line 1841
    .line 1842
    .line 1843
    .line 1844
    .line 1845
    .line 1846
    .line 1847
    .line 1848
    .line 1849
    .line 1850
    .line 1851
    .line 1852
    .line 1853
    .line 1854
    .line 1855
    .line 1856
    .line 1857
    .line 1858
    .line 1859
    .line 1860
    .line 1861
    .line 1862
    .line 1863
    .line 1864
    .line 1865
    .line 1866
    .line 1867
    .line 1868
    .line 1869
    .line 1870
    .line 1871
    .line 1872
    .line 1873
    .line 1874
    .line 1875
    .line 1876
    .line 1877
    .line 1878
    .line 1879
    .line 1880
    .line 1881
    .line 1882
    .line 1883
    .line 1884
    .line 1885
    .line 1886
    .line 1887
    .line 1888
    .line 1889
    .line 1890
    .line 1891
    .line 1892
    .line 1893
    .line 1894
    .line 1895
    .line 1896
    .line 1897
    .line 1898
    .line 1899
    .line 1900
    .line 1901
    .line 1902
    .line 1903
    .line 1904
    .line 1905
    .line 1906
    .line 1907
    .line 1908
    .line 1909
    .line 1910
    .line 1911
    .line 1912
    .line 1913
    .line 1914
    .line 1915
    .line 1916
    .line 1917
    .line 1918
    .line 1919
    .line 1920
    .line 1921
    .line 1922
    .line 1923
    .line 1924
    .line 1925
    .line 1926
    .line 1927
    .line 1928
    .line 1929
    .line 1930
    .line 1931
    .line 1932
    .line 1933
    .line 1934
    .line 1935
    .line 1936
    .line 1937
    .line 1938
    .line 1939
    .line 1940
    .line 1941
    .line 1942
    .line 1943
    .line 1944
    .line 1945
    .line 1946
    .line 1947
    .line 1948
    .line 1949
    .line 1950
    .line 1951
    .line 1952
    .line 1953
    .line 1954
    .line 1955
    .line 1956
    .line 1957
    .line 1958
    .line 1959
    .line 1960
    .line 1961
    .line 1962
    .line 1963
    .line 1964
    .line 1965
    .line 1966
    .line 1967
    .line 1968
    .line 1969
    .line 1970
    .line 1971
    .line 1972
    .line 1973
    .line 1974
    .line 1975
    .line 1976
    .line 1977
    .line 1978
    .line 1979
    .line 1980
    .line 1981
    .line 1982
    .line 1983
    .line 1984
    .line 1985
    .line 1986
    .line 1987
    .line 1988
    .line 1989
    .line 1990
    .line 1991
    .line 1992
    .line 1993
    .line 1994
    .line 1995
    .line 1996
    .line 1997
    .line 1998
    .line 1999
    .line 2000
    .line 2001
    .line 2002
    .line 2003
    .line 2004
    .line 2005
    .line 2006
    .line 2007
    .line 2008
    .line 2009
    .line 2010
    .line 2011
    .line 2012
    .line 2013
    .line 2014
    .line 2015
    .line 2016
    .line 2017
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_3f
        :pswitch_3e
        :pswitch_3d
        :pswitch_3c
        :pswitch_3b
        :pswitch_3a
        :pswitch_39
        :pswitch_38
        :pswitch_37
        :pswitch_36
        :pswitch_35
        :pswitch_34
        :pswitch_33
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
