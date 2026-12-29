.class public Lcom/facebook/react/viewmanagers/RNSVGPatternManagerDelegate;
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
        "Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface<",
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
    .locals 6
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
    const/4 v1, 0x1

    .line 9
    const/4 v2, 0x0

    .line 10
    const/4 v3, -0x1

    .line 11
    sparse-switch v0, :sswitch_data_0

    .line 12
    .line 13
    .line 14
    goto/16 :goto_0

    .line 15
    .line 16
    :sswitch_0
    const-string v0, "strokeWidth"

    .line 17
    .line 18
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    if-eqz v0, :cond_0

    .line 23
    .line 24
    const/16 v3, 0x2a

    .line 25
    .line 26
    goto/16 :goto_0

    .line 27
    .line 28
    :sswitch_1
    const-string v0, "meetOrSlice"

    .line 29
    .line 30
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    if-eqz v0, :cond_0

    .line 35
    .line 36
    const/16 v3, 0x29

    .line 37
    .line 38
    goto/16 :goto_0

    .line 39
    .line 40
    :sswitch_2
    const-string v0, "responsible"

    .line 41
    .line 42
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 43
    .line 44
    .line 45
    move-result v0

    .line 46
    if-eqz v0, :cond_0

    .line 47
    .line 48
    const/16 v3, 0x28

    .line 49
    .line 50
    goto/16 :goto_0

    .line 51
    .line 52
    :sswitch_3
    const-string v0, "strokeLinejoin"

    .line 53
    .line 54
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 55
    .line 56
    .line 57
    move-result v0

    .line 58
    if-eqz v0, :cond_0

    .line 59
    .line 60
    const/16 v3, 0x27

    .line 61
    .line 62
    goto/16 :goto_0

    .line 63
    .line 64
    :sswitch_4
    const-string v0, "display"

    .line 65
    .line 66
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 67
    .line 68
    .line 69
    move-result v0

    .line 70
    if-eqz v0, :cond_0

    .line 71
    .line 72
    const/16 v3, 0x26

    .line 73
    .line 74
    goto/16 :goto_0

    .line 75
    .line 76
    :sswitch_5
    const-string v0, "strokeLinecap"

    .line 77
    .line 78
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 79
    .line 80
    .line 81
    move-result v0

    .line 82
    if-eqz v0, :cond_0

    .line 83
    .line 84
    const/16 v3, 0x25

    .line 85
    .line 86
    goto/16 :goto_0

    .line 87
    .line 88
    :sswitch_6
    const-string v0, "clipRule"

    .line 89
    .line 90
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 91
    .line 92
    .line 93
    move-result v0

    .line 94
    if-eqz v0, :cond_0

    .line 95
    .line 96
    const/16 v3, 0x24

    .line 97
    .line 98
    goto/16 :goto_0

    .line 99
    .line 100
    :sswitch_7
    const-string v0, "clipPath"

    .line 101
    .line 102
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 103
    .line 104
    .line 105
    move-result v0

    .line 106
    if-eqz v0, :cond_0

    .line 107
    .line 108
    const/16 v3, 0x23

    .line 109
    .line 110
    goto/16 :goto_0

    .line 111
    .line 112
    :sswitch_8
    const-string v0, "patternTransform"

    .line 113
    .line 114
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 115
    .line 116
    .line 117
    move-result v0

    .line 118
    if-eqz v0, :cond_0

    .line 119
    .line 120
    const/16 v3, 0x22

    .line 121
    .line 122
    goto/16 :goto_0

    .line 123
    .line 124
    :sswitch_9
    const-string v0, "strokeDasharray"

    .line 125
    .line 126
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 127
    .line 128
    .line 129
    move-result v0

    .line 130
    if-eqz v0, :cond_0

    .line 131
    .line 132
    const/16 v3, 0x21

    .line 133
    .line 134
    goto/16 :goto_0

    .line 135
    .line 136
    :sswitch_a
    const-string v0, "fontSize"

    .line 137
    .line 138
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 139
    .line 140
    .line 141
    move-result v0

    .line 142
    if-eqz v0, :cond_0

    .line 143
    .line 144
    const/16 v3, 0x20

    .line 145
    .line 146
    goto/16 :goto_0

    .line 147
    .line 148
    :sswitch_b
    const-string v0, "vbWidth"

    .line 149
    .line 150
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 151
    .line 152
    .line 153
    move-result v0

    .line 154
    if-eqz v0, :cond_0

    .line 155
    .line 156
    const/16 v3, 0x1f

    .line 157
    .line 158
    goto/16 :goto_0

    .line 159
    .line 160
    :sswitch_c
    const-string v0, "markerStart"

    .line 161
    .line 162
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 163
    .line 164
    .line 165
    move-result v0

    .line 166
    if-eqz v0, :cond_0

    .line 167
    .line 168
    const/16 v3, 0x1e

    .line 169
    .line 170
    goto/16 :goto_0

    .line 171
    .line 172
    :sswitch_d
    const-string v0, "width"

    .line 173
    .line 174
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 175
    .line 176
    .line 177
    move-result v0

    .line 178
    if-eqz v0, :cond_0

    .line 179
    .line 180
    const/16 v3, 0x1d

    .line 181
    .line 182
    goto/16 :goto_0

    .line 183
    .line 184
    :sswitch_e
    const-string v0, "vectorEffect"

    .line 185
    .line 186
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 187
    .line 188
    .line 189
    move-result v0

    .line 190
    if-eqz v0, :cond_0

    .line 191
    .line 192
    const/16 v3, 0x1c

    .line 193
    .line 194
    goto/16 :goto_0

    .line 195
    .line 196
    :sswitch_f
    const-string v0, "color"

    .line 197
    .line 198
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 199
    .line 200
    .line 201
    move-result v0

    .line 202
    if-eqz v0, :cond_0

    .line 203
    .line 204
    const/16 v3, 0x1b

    .line 205
    .line 206
    goto/16 :goto_0

    .line 207
    .line 208
    :sswitch_10
    const-string v0, "align"

    .line 209
    .line 210
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 211
    .line 212
    .line 213
    move-result v0

    .line 214
    if-eqz v0, :cond_0

    .line 215
    .line 216
    const/16 v3, 0x1a

    .line 217
    .line 218
    goto/16 :goto_0

    .line 219
    .line 220
    :sswitch_11
    const-string v0, "strokeMiterlimit"

    .line 221
    .line 222
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 223
    .line 224
    .line 225
    move-result v0

    .line 226
    if-eqz v0, :cond_0

    .line 227
    .line 228
    const/16 v3, 0x19

    .line 229
    .line 230
    goto/16 :goto_0

    .line 231
    .line 232
    :sswitch_12
    const-string v0, "name"

    .line 233
    .line 234
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 235
    .line 236
    .line 237
    move-result v0

    .line 238
    if-eqz v0, :cond_0

    .line 239
    .line 240
    const/16 v3, 0x18

    .line 241
    .line 242
    goto/16 :goto_0

    .line 243
    .line 244
    :sswitch_13
    const-string v0, "minY"

    .line 245
    .line 246
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 247
    .line 248
    .line 249
    move-result v0

    .line 250
    if-eqz v0, :cond_0

    .line 251
    .line 252
    const/16 v3, 0x17

    .line 253
    .line 254
    goto/16 :goto_0

    .line 255
    .line 256
    :sswitch_14
    const-string v0, "minX"

    .line 257
    .line 258
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 259
    .line 260
    .line 261
    move-result v0

    .line 262
    if-eqz v0, :cond_0

    .line 263
    .line 264
    const/16 v3, 0x16

    .line 265
    .line 266
    goto/16 :goto_0

    .line 267
    .line 268
    :sswitch_15
    const-string v0, "mask"

    .line 269
    .line 270
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 271
    .line 272
    .line 273
    move-result v0

    .line 274
    if-eqz v0, :cond_0

    .line 275
    .line 276
    const/16 v3, 0x15

    .line 277
    .line 278
    goto/16 :goto_0

    .line 279
    .line 280
    :sswitch_16
    const-string v0, "font"

    .line 281
    .line 282
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 283
    .line 284
    .line 285
    move-result v0

    .line 286
    if-eqz v0, :cond_0

    .line 287
    .line 288
    const/16 v3, 0x14

    .line 289
    .line 290
    goto/16 :goto_0

    .line 291
    .line 292
    :sswitch_17
    const-string v0, "fill"

    .line 293
    .line 294
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 295
    .line 296
    .line 297
    move-result v0

    .line 298
    if-eqz v0, :cond_0

    .line 299
    .line 300
    const/16 v3, 0x13

    .line 301
    .line 302
    goto/16 :goto_0

    .line 303
    .line 304
    :sswitch_18
    const-string v0, "y"

    .line 305
    .line 306
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 307
    .line 308
    .line 309
    move-result v0

    .line 310
    if-eqz v0, :cond_0

    .line 311
    .line 312
    const/16 v3, 0x12

    .line 313
    .line 314
    goto/16 :goto_0

    .line 315
    .line 316
    :sswitch_19
    const-string v0, "x"

    .line 317
    .line 318
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 319
    .line 320
    .line 321
    move-result v0

    .line 322
    if-eqz v0, :cond_0

    .line 323
    .line 324
    const/16 v3, 0x11

    .line 325
    .line 326
    goto/16 :goto_0

    .line 327
    .line 328
    :sswitch_1a
    const-string v0, "strokeDashoffset"

    .line 329
    .line 330
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 331
    .line 332
    .line 333
    move-result v0

    .line 334
    if-eqz v0, :cond_0

    .line 335
    .line 336
    const/16 v3, 0x10

    .line 337
    .line 338
    goto/16 :goto_0

    .line 339
    .line 340
    :sswitch_1b
    const-string v0, "fillOpacity"

    .line 341
    .line 342
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 343
    .line 344
    .line 345
    move-result v0

    .line 346
    if-eqz v0, :cond_0

    .line 347
    .line 348
    const/16 v3, 0xf

    .line 349
    .line 350
    goto/16 :goto_0

    .line 351
    .line 352
    :sswitch_1c
    const-string v0, "patternContentUnits"

    .line 353
    .line 354
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 355
    .line 356
    .line 357
    move-result v0

    .line 358
    if-eqz v0, :cond_0

    .line 359
    .line 360
    const/16 v3, 0xe

    .line 361
    .line 362
    goto/16 :goto_0

    .line 363
    .line 364
    :sswitch_1d
    const-string v0, "patternUnits"

    .line 365
    .line 366
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 367
    .line 368
    .line 369
    move-result v0

    .line 370
    if-eqz v0, :cond_0

    .line 371
    .line 372
    const/16 v3, 0xd

    .line 373
    .line 374
    goto/16 :goto_0

    .line 375
    .line 376
    :sswitch_1e
    const-string v0, "pointerEvents"

    .line 377
    .line 378
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 379
    .line 380
    .line 381
    move-result v0

    .line 382
    if-eqz v0, :cond_0

    .line 383
    .line 384
    const/16 v3, 0xc

    .line 385
    .line 386
    goto/16 :goto_0

    .line 387
    .line 388
    :sswitch_1f
    const-string v0, "strokeOpacity"

    .line 389
    .line 390
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 391
    .line 392
    .line 393
    move-result v0

    .line 394
    if-eqz v0, :cond_0

    .line 395
    .line 396
    const/16 v3, 0xb

    .line 397
    .line 398
    goto/16 :goto_0

    .line 399
    .line 400
    :sswitch_20
    const-string v0, "fillRule"

    .line 401
    .line 402
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 403
    .line 404
    .line 405
    move-result v0

    .line 406
    if-eqz v0, :cond_0

    .line 407
    .line 408
    const/16 v3, 0xa

    .line 409
    .line 410
    goto/16 :goto_0

    .line 411
    .line 412
    :sswitch_21
    const-string v0, "fontWeight"

    .line 413
    .line 414
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 415
    .line 416
    .line 417
    move-result v0

    .line 418
    if-eqz v0, :cond_0

    .line 419
    .line 420
    const/16 v3, 0x9

    .line 421
    .line 422
    goto :goto_0

    .line 423
    :sswitch_22
    const-string v0, "stroke"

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
    const/16 v3, 0x8

    .line 432
    .line 433
    goto :goto_0

    .line 434
    :sswitch_23
    const-string v0, "markerMid"

    .line 435
    .line 436
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 437
    .line 438
    .line 439
    move-result v0

    .line 440
    if-eqz v0, :cond_0

    .line 441
    .line 442
    const/4 v3, 0x7

    .line 443
    goto :goto_0

    .line 444
    :sswitch_24
    const-string v0, "markerEnd"

    .line 445
    .line 446
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 447
    .line 448
    .line 449
    move-result v0

    .line 450
    if-eqz v0, :cond_0

    .line 451
    .line 452
    const/4 v3, 0x6

    .line 453
    goto :goto_0

    .line 454
    :sswitch_25
    const-string v0, "propList"

    .line 455
    .line 456
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 457
    .line 458
    .line 459
    move-result v0

    .line 460
    if-eqz v0, :cond_0

    .line 461
    .line 462
    const/4 v3, 0x5

    .line 463
    goto :goto_0

    .line 464
    :sswitch_26
    const-string v0, "matrix"

    .line 465
    .line 466
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 467
    .line 468
    .line 469
    move-result v0

    .line 470
    if-eqz v0, :cond_0

    .line 471
    .line 472
    const/4 v3, 0x4

    .line 473
    goto :goto_0

    .line 474
    :sswitch_27
    const-string v0, "height"

    .line 475
    .line 476
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 477
    .line 478
    .line 479
    move-result v0

    .line 480
    if-eqz v0, :cond_0

    .line 481
    .line 482
    const/4 v3, 0x3

    .line 483
    goto :goto_0

    .line 484
    :sswitch_28
    const-string v0, "opacity"

    .line 485
    .line 486
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 487
    .line 488
    .line 489
    move-result v0

    .line 490
    if-eqz v0, :cond_0

    .line 491
    .line 492
    const/4 v3, 0x2

    .line 493
    goto :goto_0

    .line 494
    :sswitch_29
    const-string v0, "filter"

    .line 495
    .line 496
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 497
    .line 498
    .line 499
    move-result v0

    .line 500
    if-eqz v0, :cond_0

    .line 501
    .line 502
    move v3, v1

    .line 503
    goto :goto_0

    .line 504
    :sswitch_2a
    const-string v0, "vbHeight"

    .line 505
    .line 506
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 507
    .line 508
    .line 509
    move-result v0

    .line 510
    if-eqz v0, :cond_0

    .line 511
    .line 512
    move v3, v2

    .line 513
    :cond_0
    :goto_0
    const/high16 v0, 0x3f800000    # 1.0f

    .line 514
    .line 515
    const/4 v4, 0x0

    .line 516
    const/4 v5, 0x0

    .line 517
    packed-switch v3, :pswitch_data_0

    .line 518
    .line 519
    .line 520
    invoke-super {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->setProperty(Landroid/view/View;Ljava/lang/String;Ljava/lang/Object;)V

    .line 521
    .line 522
    .line 523
    return-void

    .line 524
    :pswitch_0
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 525
    .line 526
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 527
    .line 528
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 529
    .line 530
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 531
    .line 532
    .line 533
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setStrokeWidth(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 534
    .line 535
    .line 536
    return-void

    .line 537
    :pswitch_1
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 538
    .line 539
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 540
    .line 541
    if-eqz p3, :cond_1

    .line 542
    .line 543
    check-cast p3, Ljava/lang/Double;

    .line 544
    .line 545
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 546
    .line 547
    .line 548
    move-result v2

    .line 549
    :cond_1
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setMeetOrSlice(Landroid/view/View;I)V

    .line 550
    .line 551
    .line 552
    return-void

    .line 553
    :pswitch_2
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 554
    .line 555
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 556
    .line 557
    if-eqz p3, :cond_2

    .line 558
    .line 559
    check-cast p3, Ljava/lang/Boolean;

    .line 560
    .line 561
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 562
    .line 563
    .line 564
    move-result v2

    .line 565
    :cond_2
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setResponsible(Landroid/view/View;Z)V

    .line 566
    .line 567
    .line 568
    return-void

    .line 569
    :pswitch_3
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 570
    .line 571
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 572
    .line 573
    if-eqz p3, :cond_3

    .line 574
    .line 575
    check-cast p3, Ljava/lang/Double;

    .line 576
    .line 577
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 578
    .line 579
    .line 580
    move-result v2

    .line 581
    :cond_3
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setStrokeLinejoin(Landroid/view/View;I)V

    .line 582
    .line 583
    .line 584
    return-void

    .line 585
    :pswitch_4
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 586
    .line 587
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 588
    .line 589
    if-eqz p3, :cond_4

    .line 590
    .line 591
    move-object v5, p3

    .line 592
    check-cast v5, Ljava/lang/String;

    .line 593
    .line 594
    :cond_4
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setDisplay(Landroid/view/View;Ljava/lang/String;)V

    .line 595
    .line 596
    .line 597
    return-void

    .line 598
    :pswitch_5
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 599
    .line 600
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 601
    .line 602
    if-eqz p3, :cond_5

    .line 603
    .line 604
    check-cast p3, Ljava/lang/Double;

    .line 605
    .line 606
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 607
    .line 608
    .line 609
    move-result v2

    .line 610
    :cond_5
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setStrokeLinecap(Landroid/view/View;I)V

    .line 611
    .line 612
    .line 613
    return-void

    .line 614
    :pswitch_6
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 615
    .line 616
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 617
    .line 618
    if-eqz p3, :cond_6

    .line 619
    .line 620
    check-cast p3, Ljava/lang/Double;

    .line 621
    .line 622
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 623
    .line 624
    .line 625
    move-result v2

    .line 626
    :cond_6
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setClipRule(Landroid/view/View;I)V

    .line 627
    .line 628
    .line 629
    return-void

    .line 630
    :pswitch_7
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 631
    .line 632
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 633
    .line 634
    if-eqz p3, :cond_7

    .line 635
    .line 636
    move-object v5, p3

    .line 637
    check-cast v5, Ljava/lang/String;

    .line 638
    .line 639
    :cond_7
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setClipPath(Landroid/view/View;Ljava/lang/String;)V

    .line 640
    .line 641
    .line 642
    return-void

    .line 643
    :pswitch_8
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 644
    .line 645
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 646
    .line 647
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 648
    .line 649
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setPatternTransform(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 650
    .line 651
    .line 652
    return-void

    .line 653
    :pswitch_9
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 654
    .line 655
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 656
    .line 657
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 658
    .line 659
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 660
    .line 661
    .line 662
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setStrokeDasharray(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 663
    .line 664
    .line 665
    return-void

    .line 666
    :pswitch_a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 667
    .line 668
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 669
    .line 670
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 671
    .line 672
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 673
    .line 674
    .line 675
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setFontSize(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 676
    .line 677
    .line 678
    return-void

    .line 679
    :pswitch_b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 680
    .line 681
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 682
    .line 683
    if-eqz p3, :cond_8

    .line 684
    .line 685
    check-cast p3, Ljava/lang/Double;

    .line 686
    .line 687
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 688
    .line 689
    .line 690
    move-result v4

    .line 691
    :cond_8
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setVbWidth(Landroid/view/View;F)V

    .line 692
    .line 693
    .line 694
    return-void

    .line 695
    :pswitch_c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 696
    .line 697
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 698
    .line 699
    if-eqz p3, :cond_9

    .line 700
    .line 701
    move-object v5, p3

    .line 702
    check-cast v5, Ljava/lang/String;

    .line 703
    .line 704
    :cond_9
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setMarkerStart(Landroid/view/View;Ljava/lang/String;)V

    .line 705
    .line 706
    .line 707
    return-void

    .line 708
    :pswitch_d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 709
    .line 710
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 711
    .line 712
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 713
    .line 714
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 715
    .line 716
    .line 717
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setWidth(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 718
    .line 719
    .line 720
    return-void

    .line 721
    :pswitch_e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 722
    .line 723
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 724
    .line 725
    if-eqz p3, :cond_a

    .line 726
    .line 727
    check-cast p3, Ljava/lang/Double;

    .line 728
    .line 729
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 730
    .line 731
    .line 732
    move-result v2

    .line 733
    :cond_a
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setVectorEffect(Landroid/view/View;I)V

    .line 734
    .line 735
    .line 736
    return-void

    .line 737
    :pswitch_f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 738
    .line 739
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 740
    .line 741
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 742
    .line 743
    .line 744
    move-result-object p2

    .line 745
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 746
    .line 747
    .line 748
    move-result-object p2

    .line 749
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 750
    .line 751
    .line 752
    return-void

    .line 753
    :pswitch_10
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 754
    .line 755
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 756
    .line 757
    if-eqz p3, :cond_b

    .line 758
    .line 759
    move-object v5, p3

    .line 760
    check-cast v5, Ljava/lang/String;

    .line 761
    .line 762
    :cond_b
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setAlign(Landroid/view/View;Ljava/lang/String;)V

    .line 763
    .line 764
    .line 765
    return-void

    .line 766
    :pswitch_11
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 767
    .line 768
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 769
    .line 770
    if-eqz p3, :cond_c

    .line 771
    .line 772
    check-cast p3, Ljava/lang/Double;

    .line 773
    .line 774
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 775
    .line 776
    .line 777
    move-result v4

    .line 778
    :cond_c
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setStrokeMiterlimit(Landroid/view/View;F)V

    .line 779
    .line 780
    .line 781
    return-void

    .line 782
    :pswitch_12
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 783
    .line 784
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 785
    .line 786
    if-eqz p3, :cond_d

    .line 787
    .line 788
    move-object v5, p3

    .line 789
    check-cast v5, Ljava/lang/String;

    .line 790
    .line 791
    :cond_d
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setName(Landroid/view/View;Ljava/lang/String;)V

    .line 792
    .line 793
    .line 794
    return-void

    .line 795
    :pswitch_13
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 796
    .line 797
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 798
    .line 799
    if-eqz p3, :cond_e

    .line 800
    .line 801
    check-cast p3, Ljava/lang/Double;

    .line 802
    .line 803
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 804
    .line 805
    .line 806
    move-result v4

    .line 807
    :cond_e
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setMinY(Landroid/view/View;F)V

    .line 808
    .line 809
    .line 810
    return-void

    .line 811
    :pswitch_14
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 812
    .line 813
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 814
    .line 815
    if-eqz p3, :cond_f

    .line 816
    .line 817
    check-cast p3, Ljava/lang/Double;

    .line 818
    .line 819
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 820
    .line 821
    .line 822
    move-result v4

    .line 823
    :cond_f
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setMinX(Landroid/view/View;F)V

    .line 824
    .line 825
    .line 826
    return-void

    .line 827
    :pswitch_15
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 828
    .line 829
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 830
    .line 831
    if-eqz p3, :cond_10

    .line 832
    .line 833
    move-object v5, p3

    .line 834
    check-cast v5, Ljava/lang/String;

    .line 835
    .line 836
    :cond_10
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setMask(Landroid/view/View;Ljava/lang/String;)V

    .line 837
    .line 838
    .line 839
    return-void

    .line 840
    :pswitch_16
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 841
    .line 842
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 843
    .line 844
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 845
    .line 846
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 847
    .line 848
    .line 849
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setFont(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 850
    .line 851
    .line 852
    return-void

    .line 853
    :pswitch_17
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 854
    .line 855
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 856
    .line 857
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 858
    .line 859
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 860
    .line 861
    .line 862
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setFill(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 863
    .line 864
    .line 865
    return-void

    .line 866
    :pswitch_18
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 867
    .line 868
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 869
    .line 870
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 871
    .line 872
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 873
    .line 874
    .line 875
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setY(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 876
    .line 877
    .line 878
    return-void

    .line 879
    :pswitch_19
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 880
    .line 881
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 882
    .line 883
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 884
    .line 885
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 886
    .line 887
    .line 888
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setX(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 889
    .line 890
    .line 891
    return-void

    .line 892
    :pswitch_1a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 893
    .line 894
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 895
    .line 896
    if-eqz p3, :cond_11

    .line 897
    .line 898
    check-cast p3, Ljava/lang/Double;

    .line 899
    .line 900
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 901
    .line 902
    .line 903
    move-result v4

    .line 904
    :cond_11
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setStrokeDashoffset(Landroid/view/View;F)V

    .line 905
    .line 906
    .line 907
    return-void

    .line 908
    :pswitch_1b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 909
    .line 910
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 911
    .line 912
    if-eqz p3, :cond_12

    .line 913
    .line 914
    check-cast p3, Ljava/lang/Double;

    .line 915
    .line 916
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 917
    .line 918
    .line 919
    move-result v0

    .line 920
    :cond_12
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setFillOpacity(Landroid/view/View;F)V

    .line 921
    .line 922
    .line 923
    return-void

    .line 924
    :pswitch_1c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 925
    .line 926
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 927
    .line 928
    if-eqz p3, :cond_13

    .line 929
    .line 930
    check-cast p3, Ljava/lang/Double;

    .line 931
    .line 932
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 933
    .line 934
    .line 935
    move-result v2

    .line 936
    :cond_13
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setPatternContentUnits(Landroid/view/View;I)V

    .line 937
    .line 938
    .line 939
    return-void

    .line 940
    :pswitch_1d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 941
    .line 942
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 943
    .line 944
    if-eqz p3, :cond_14

    .line 945
    .line 946
    check-cast p3, Ljava/lang/Double;

    .line 947
    .line 948
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 949
    .line 950
    .line 951
    move-result v2

    .line 952
    :cond_14
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setPatternUnits(Landroid/view/View;I)V

    .line 953
    .line 954
    .line 955
    return-void

    .line 956
    :pswitch_1e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 957
    .line 958
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 959
    .line 960
    if-eqz p3, :cond_15

    .line 961
    .line 962
    move-object v5, p3

    .line 963
    check-cast v5, Ljava/lang/String;

    .line 964
    .line 965
    :cond_15
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setPointerEvents(Landroid/view/View;Ljava/lang/String;)V

    .line 966
    .line 967
    .line 968
    return-void

    .line 969
    :pswitch_1f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 970
    .line 971
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 972
    .line 973
    if-eqz p3, :cond_16

    .line 974
    .line 975
    check-cast p3, Ljava/lang/Double;

    .line 976
    .line 977
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 978
    .line 979
    .line 980
    move-result v0

    .line 981
    :cond_16
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setStrokeOpacity(Landroid/view/View;F)V

    .line 982
    .line 983
    .line 984
    return-void

    .line 985
    :pswitch_20
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 986
    .line 987
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 988
    .line 989
    if-eqz p3, :cond_17

    .line 990
    .line 991
    check-cast p3, Ljava/lang/Double;

    .line 992
    .line 993
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 994
    .line 995
    .line 996
    move-result v1

    .line 997
    :cond_17
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setFillRule(Landroid/view/View;I)V

    .line 998
    .line 999
    .line 1000
    return-void

    .line 1001
    :pswitch_21
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1002
    .line 1003
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 1004
    .line 1005
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 1006
    .line 1007
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 1008
    .line 1009
    .line 1010
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setFontWeight(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 1011
    .line 1012
    .line 1013
    return-void

    .line 1014
    :pswitch_22
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1015
    .line 1016
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 1017
    .line 1018
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 1019
    .line 1020
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 1021
    .line 1022
    .line 1023
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setStroke(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 1024
    .line 1025
    .line 1026
    return-void

    .line 1027
    :pswitch_23
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1028
    .line 1029
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 1030
    .line 1031
    if-eqz p3, :cond_18

    .line 1032
    .line 1033
    move-object v5, p3

    .line 1034
    check-cast v5, Ljava/lang/String;

    .line 1035
    .line 1036
    :cond_18
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setMarkerMid(Landroid/view/View;Ljava/lang/String;)V

    .line 1037
    .line 1038
    .line 1039
    return-void

    .line 1040
    :pswitch_24
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1041
    .line 1042
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 1043
    .line 1044
    if-eqz p3, :cond_19

    .line 1045
    .line 1046
    move-object v5, p3

    .line 1047
    check-cast v5, Ljava/lang/String;

    .line 1048
    .line 1049
    :cond_19
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setMarkerEnd(Landroid/view/View;Ljava/lang/String;)V

    .line 1050
    .line 1051
    .line 1052
    return-void

    .line 1053
    :pswitch_25
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1054
    .line 1055
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 1056
    .line 1057
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 1058
    .line 1059
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setPropList(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 1060
    .line 1061
    .line 1062
    return-void

    .line 1063
    :pswitch_26
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1064
    .line 1065
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 1066
    .line 1067
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 1068
    .line 1069
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setMatrix(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 1070
    .line 1071
    .line 1072
    return-void

    .line 1073
    :pswitch_27
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1074
    .line 1075
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 1076
    .line 1077
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 1078
    .line 1079
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 1080
    .line 1081
    .line 1082
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setHeight(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 1083
    .line 1084
    .line 1085
    return-void

    .line 1086
    :pswitch_28
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1087
    .line 1088
    if-eqz p3, :cond_1a

    .line 1089
    .line 1090
    check-cast p3, Ljava/lang/Double;

    .line 1091
    .line 1092
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 1093
    .line 1094
    .line 1095
    move-result v0

    .line 1096
    :cond_1a
    invoke-virtual {p0, p1, v0}, Lcom/facebook/react/uimanager/BaseViewManager;->setOpacity(Landroid/view/View;F)V

    .line 1097
    .line 1098
    .line 1099
    return-void

    .line 1100
    :pswitch_29
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1101
    .line 1102
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 1103
    .line 1104
    if-eqz p3, :cond_1b

    .line 1105
    .line 1106
    move-object v5, p3

    .line 1107
    check-cast v5, Ljava/lang/String;

    .line 1108
    .line 1109
    :cond_1b
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setFilter(Landroid/view/View;Ljava/lang/String;)V

    .line 1110
    .line 1111
    .line 1112
    return-void

    .line 1113
    :pswitch_2a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1114
    .line 1115
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;

    .line 1116
    .line 1117
    if-eqz p3, :cond_1c

    .line 1118
    .line 1119
    check-cast p3, Ljava/lang/Double;

    .line 1120
    .line 1121
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 1122
    .line 1123
    .line 1124
    move-result v4

    .line 1125
    :cond_1c
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNSVGPatternManagerInterface;->setVbHeight(Landroid/view/View;F)V

    .line 1126
    .line 1127
    .line 1128
    return-void

    .line 1129
    :sswitch_data_0
    .sparse-switch
        -0x5d75250d -> :sswitch_2a
        -0x4bf73488 -> :sswitch_29
        -0x4b8807f5 -> :sswitch_28
        -0x48c76ed9 -> :sswitch_27
        -0x4072683f -> :sswitch_26
        -0x3b3da15f -> :sswitch_25
        -0x37a9a5bf -> :sswitch_24
        -0x37a98852 -> :sswitch_23
        -0x352a89c8 -> :sswitch_22
        -0x2bc67c59 -> :sswitch_21
        -0x2b7578e1 -> :sswitch_20
        -0x18d3d54d -> :sswitch_1f
        -0x117e564a -> :sswitch_1e
        -0xc62ca41 -> :sswitch_1d
        -0x7ab81da -> :sswitch_1c
        -0x3330ef8 -> :sswitch_1b
        -0x2a83503 -> :sswitch_1a
        0x78 -> :sswitch_19
        0x79 -> :sswitch_18
        0x2ff583 -> :sswitch_17
        0x300c4f -> :sswitch_16
        0x3306ec -> :sswitch_15
        0x332446 -> :sswitch_14
        0x332447 -> :sswitch_13
        0x337a8b -> :sswitch_12
        0x4b3162e -> :sswitch_11
        0x5899705 -> :sswitch_10
        0x5a72f63 -> :sswitch_f
        0x63a48b4 -> :sswitch_e
        0x6be2dc6 -> :sswitch_d
        0xcf0d448 -> :sswitch_c
        0xe557a7a -> :sswitch_b
        0x15caa0f0 -> :sswitch_a
        0x17f096af -> :sswitch_9
        0x2c7fa1bc -> :sswitch_8
        0x36b25395 -> :sswitch_7
        0x36b3866c -> :sswitch_6
        0x3d3f8e06 -> :sswitch_5
        0x63a518c2 -> :sswitch_4
        0x6ab59576 -> :sswitch_3
        0x6e2146f6 -> :sswitch_2
        0x71baeb28 -> :sswitch_1
        0x72aeea6e -> :sswitch_0
    .end sparse-switch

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
    .line 1142
    .line 1143
    .line 1144
    .line 1145
    .line 1146
    .line 1147
    .line 1148
    .line 1149
    .line 1150
    .line 1151
    .line 1152
    .line 1153
    .line 1154
    .line 1155
    .line 1156
    .line 1157
    .line 1158
    .line 1159
    .line 1160
    .line 1161
    .line 1162
    .line 1163
    .line 1164
    .line 1165
    .line 1166
    .line 1167
    .line 1168
    .line 1169
    .line 1170
    .line 1171
    .line 1172
    .line 1173
    .line 1174
    .line 1175
    .line 1176
    .line 1177
    .line 1178
    .line 1179
    .line 1180
    .line 1181
    .line 1182
    .line 1183
    .line 1184
    .line 1185
    .line 1186
    .line 1187
    .line 1188
    .line 1189
    .line 1190
    .line 1191
    .line 1192
    .line 1193
    .line 1194
    .line 1195
    .line 1196
    .line 1197
    .line 1198
    .line 1199
    .line 1200
    .line 1201
    .line 1202
    .line 1203
    .line 1204
    .line 1205
    .line 1206
    .line 1207
    .line 1208
    .line 1209
    .line 1210
    .line 1211
    .line 1212
    .line 1213
    .line 1214
    .line 1215
    .line 1216
    .line 1217
    .line 1218
    .line 1219
    .line 1220
    .line 1221
    .line 1222
    .line 1223
    .line 1224
    .line 1225
    .line 1226
    .line 1227
    .line 1228
    .line 1229
    .line 1230
    .line 1231
    .line 1232
    .line 1233
    .line 1234
    .line 1235
    .line 1236
    .line 1237
    .line 1238
    .line 1239
    .line 1240
    .line 1241
    .line 1242
    .line 1243
    .line 1244
    .line 1245
    .line 1246
    .line 1247
    .line 1248
    .line 1249
    .line 1250
    .line 1251
    .line 1252
    .line 1253
    .line 1254
    .line 1255
    .line 1256
    .line 1257
    .line 1258
    .line 1259
    .line 1260
    .line 1261
    .line 1262
    .line 1263
    .line 1264
    .line 1265
    .line 1266
    .line 1267
    .line 1268
    .line 1269
    .line 1270
    .line 1271
    .line 1272
    .line 1273
    .line 1274
    .line 1275
    .line 1276
    .line 1277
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
    :pswitch_data_0
    .packed-switch 0x0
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
