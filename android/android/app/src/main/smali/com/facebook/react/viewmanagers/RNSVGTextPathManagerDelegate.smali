.class public Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerDelegate;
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
        "Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface<",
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
    const/16 v3, 0x2e

    .line 25
    .line 26
    goto/16 :goto_0

    .line 27
    .line 28
    :sswitch_1
    const-string v0, "responsible"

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
    const/16 v3, 0x2d

    .line 37
    .line 38
    goto/16 :goto_0

    .line 39
    .line 40
    :sswitch_2
    const-string v0, "strokeLinejoin"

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
    const/16 v3, 0x2c

    .line 49
    .line 50
    goto/16 :goto_0

    .line 51
    .line 52
    :sswitch_3
    const-string v0, "display"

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
    const/16 v3, 0x2b

    .line 61
    .line 62
    goto/16 :goto_0

    .line 63
    .line 64
    :sswitch_4
    const-string v0, "textLength"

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
    const/16 v3, 0x2a

    .line 73
    .line 74
    goto/16 :goto_0

    .line 75
    .line 76
    :sswitch_5
    const-string v0, "midLine"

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
    const/16 v3, 0x29

    .line 85
    .line 86
    goto/16 :goto_0

    .line 87
    .line 88
    :sswitch_6
    const-string v0, "strokeLinecap"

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
    const/16 v3, 0x28

    .line 97
    .line 98
    goto/16 :goto_0

    .line 99
    .line 100
    :sswitch_7
    const-string v0, "clipRule"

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
    const/16 v3, 0x27

    .line 109
    .line 110
    goto/16 :goto_0

    .line 111
    .line 112
    :sswitch_8
    const-string v0, "clipPath"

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
    const/16 v3, 0x26

    .line 121
    .line 122
    goto/16 :goto_0

    .line 123
    .line 124
    :sswitch_9
    const-string v0, "inlineSize"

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
    const/16 v3, 0x25

    .line 133
    .line 134
    goto/16 :goto_0

    .line 135
    .line 136
    :sswitch_a
    const-string v0, "strokeDasharray"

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
    const/16 v3, 0x24

    .line 145
    .line 146
    goto/16 :goto_0

    .line 147
    .line 148
    :sswitch_b
    const-string v0, "fontSize"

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
    const/16 v3, 0x23

    .line 157
    .line 158
    goto/16 :goto_0

    .line 159
    .line 160
    :sswitch_c
    const-string v0, "baselineShift"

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
    const/16 v3, 0x22

    .line 169
    .line 170
    goto/16 :goto_0

    .line 171
    .line 172
    :sswitch_d
    const-string v0, "markerStart"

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
    const/16 v3, 0x21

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
    const/16 v3, 0x20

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
    const/16 v3, 0x1f

    .line 205
    .line 206
    goto/16 :goto_0

    .line 207
    .line 208
    :sswitch_10
    const-string v0, "strokeMiterlimit"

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
    const/16 v3, 0x1e

    .line 217
    .line 218
    goto/16 :goto_0

    .line 219
    .line 220
    :sswitch_11
    const-string v0, "side"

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
    const/16 v3, 0x1d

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
    const/16 v3, 0x1c

    .line 241
    .line 242
    goto/16 :goto_0

    .line 243
    .line 244
    :sswitch_13
    const-string v0, "mask"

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
    const/16 v3, 0x1b

    .line 253
    .line 254
    goto/16 :goto_0

    .line 255
    .line 256
    :sswitch_14
    const-string v0, "href"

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
    const/16 v3, 0x1a

    .line 265
    .line 266
    goto/16 :goto_0

    .line 267
    .line 268
    :sswitch_15
    const-string v0, "font"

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
    const/16 v3, 0x19

    .line 277
    .line 278
    goto/16 :goto_0

    .line 279
    .line 280
    :sswitch_16
    const-string v0, "fill"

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
    const/16 v3, 0x18

    .line 289
    .line 290
    goto/16 :goto_0

    .line 291
    .line 292
    :sswitch_17
    const-string v0, "dy"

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
    const/16 v3, 0x17

    .line 301
    .line 302
    goto/16 :goto_0

    .line 303
    .line 304
    :sswitch_18
    const-string v0, "dx"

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
    const/16 v3, 0x16

    .line 313
    .line 314
    goto/16 :goto_0

    .line 315
    .line 316
    :sswitch_19
    const-string v0, "y"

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
    const/16 v3, 0x15

    .line 325
    .line 326
    goto/16 :goto_0

    .line 327
    .line 328
    :sswitch_1a
    const-string v0, "x"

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
    const/16 v3, 0x14

    .line 337
    .line 338
    goto/16 :goto_0

    .line 339
    .line 340
    :sswitch_1b
    const-string v0, "strokeDashoffset"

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
    const/16 v3, 0x13

    .line 349
    .line 350
    goto/16 :goto_0

    .line 351
    .line 352
    :sswitch_1c
    const-string v0, "fillOpacity"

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
    const/16 v3, 0x12

    .line 361
    .line 362
    goto/16 :goto_0

    .line 363
    .line 364
    :sswitch_1d
    const-string v0, "pointerEvents"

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
    const/16 v3, 0x11

    .line 373
    .line 374
    goto/16 :goto_0

    .line 375
    .line 376
    :sswitch_1e
    const-string v0, "strokeOpacity"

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
    const/16 v3, 0x10

    .line 385
    .line 386
    goto/16 :goto_0

    .line 387
    .line 388
    :sswitch_1f
    const-string v0, "fillRule"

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
    const/16 v3, 0xf

    .line 397
    .line 398
    goto/16 :goto_0

    .line 399
    .line 400
    :sswitch_20
    const-string v0, "fontWeight"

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
    const/16 v3, 0xe

    .line 409
    .line 410
    goto/16 :goto_0

    .line 411
    .line 412
    :sswitch_21
    const-string v0, "stroke"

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
    const/16 v3, 0xd

    .line 421
    .line 422
    goto/16 :goto_0

    .line 423
    .line 424
    :sswitch_22
    const-string v0, "rotate"

    .line 425
    .line 426
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 427
    .line 428
    .line 429
    move-result v0

    .line 430
    if-eqz v0, :cond_0

    .line 431
    .line 432
    const/16 v3, 0xc

    .line 433
    .line 434
    goto/16 :goto_0

    .line 435
    .line 436
    :sswitch_23
    const-string v0, "markerMid"

    .line 437
    .line 438
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 439
    .line 440
    .line 441
    move-result v0

    .line 442
    if-eqz v0, :cond_0

    .line 443
    .line 444
    const/16 v3, 0xb

    .line 445
    .line 446
    goto/16 :goto_0

    .line 447
    .line 448
    :sswitch_24
    const-string v0, "markerEnd"

    .line 449
    .line 450
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 451
    .line 452
    .line 453
    move-result v0

    .line 454
    if-eqz v0, :cond_0

    .line 455
    .line 456
    const/16 v3, 0xa

    .line 457
    .line 458
    goto/16 :goto_0

    .line 459
    .line 460
    :sswitch_25
    const-string v0, "propList"

    .line 461
    .line 462
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 463
    .line 464
    .line 465
    move-result v0

    .line 466
    if-eqz v0, :cond_0

    .line 467
    .line 468
    const/16 v3, 0x9

    .line 469
    .line 470
    goto :goto_0

    .line 471
    :sswitch_26
    const-string v0, "method"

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
    const/16 v3, 0x8

    .line 480
    .line 481
    goto :goto_0

    .line 482
    :sswitch_27
    const-string v0, "matrix"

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
    const/4 v3, 0x7

    .line 491
    goto :goto_0

    .line 492
    :sswitch_28
    const-string v0, "verticalAlign"

    .line 493
    .line 494
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 495
    .line 496
    .line 497
    move-result v0

    .line 498
    if-eqz v0, :cond_0

    .line 499
    .line 500
    const/4 v3, 0x6

    .line 501
    goto :goto_0

    .line 502
    :sswitch_29
    const-string v0, "alignmentBaseline"

    .line 503
    .line 504
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 505
    .line 506
    .line 507
    move-result v0

    .line 508
    if-eqz v0, :cond_0

    .line 509
    .line 510
    const/4 v3, 0x5

    .line 511
    goto :goto_0

    .line 512
    :sswitch_2a
    const-string v0, "opacity"

    .line 513
    .line 514
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 515
    .line 516
    .line 517
    move-result v0

    .line 518
    if-eqz v0, :cond_0

    .line 519
    .line 520
    const/4 v3, 0x4

    .line 521
    goto :goto_0

    .line 522
    :sswitch_2b
    const-string v0, "filter"

    .line 523
    .line 524
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 525
    .line 526
    .line 527
    move-result v0

    .line 528
    if-eqz v0, :cond_0

    .line 529
    .line 530
    const/4 v3, 0x3

    .line 531
    goto :goto_0

    .line 532
    :sswitch_2c
    const-string v0, "lengthAdjust"

    .line 533
    .line 534
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 535
    .line 536
    .line 537
    move-result v0

    .line 538
    if-eqz v0, :cond_0

    .line 539
    .line 540
    const/4 v3, 0x2

    .line 541
    goto :goto_0

    .line 542
    :sswitch_2d
    const-string v0, "startOffset"

    .line 543
    .line 544
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 545
    .line 546
    .line 547
    move-result v0

    .line 548
    if-eqz v0, :cond_0

    .line 549
    .line 550
    move v3, v1

    .line 551
    goto :goto_0

    .line 552
    :sswitch_2e
    const-string v0, "spacing"

    .line 553
    .line 554
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 555
    .line 556
    .line 557
    move-result v0

    .line 558
    if-eqz v0, :cond_0

    .line 559
    .line 560
    move v3, v2

    .line 561
    :cond_0
    :goto_0
    const/4 v0, 0x0

    .line 562
    const/high16 v4, 0x3f800000    # 1.0f

    .line 563
    .line 564
    const/4 v5, 0x0

    .line 565
    packed-switch v3, :pswitch_data_0

    .line 566
    .line 567
    .line 568
    invoke-super {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->setProperty(Landroid/view/View;Ljava/lang/String;Ljava/lang/Object;)V

    .line 569
    .line 570
    .line 571
    return-void

    .line 572
    :pswitch_0
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 573
    .line 574
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 575
    .line 576
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 577
    .line 578
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 579
    .line 580
    .line 581
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setStrokeWidth(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 582
    .line 583
    .line 584
    return-void

    .line 585
    :pswitch_1
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 586
    .line 587
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 588
    .line 589
    if-eqz p3, :cond_1

    .line 590
    .line 591
    check-cast p3, Ljava/lang/Boolean;

    .line 592
    .line 593
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 594
    .line 595
    .line 596
    move-result v2

    .line 597
    :cond_1
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setResponsible(Landroid/view/View;Z)V

    .line 598
    .line 599
    .line 600
    return-void

    .line 601
    :pswitch_2
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 602
    .line 603
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 604
    .line 605
    if-eqz p3, :cond_2

    .line 606
    .line 607
    check-cast p3, Ljava/lang/Double;

    .line 608
    .line 609
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 610
    .line 611
    .line 612
    move-result v2

    .line 613
    :cond_2
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setStrokeLinejoin(Landroid/view/View;I)V

    .line 614
    .line 615
    .line 616
    return-void

    .line 617
    :pswitch_3
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 618
    .line 619
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 620
    .line 621
    if-eqz p3, :cond_3

    .line 622
    .line 623
    move-object v5, p3

    .line 624
    check-cast v5, Ljava/lang/String;

    .line 625
    .line 626
    :cond_3
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setDisplay(Landroid/view/View;Ljava/lang/String;)V

    .line 627
    .line 628
    .line 629
    return-void

    .line 630
    :pswitch_4
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 631
    .line 632
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 633
    .line 634
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 635
    .line 636
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 637
    .line 638
    .line 639
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setTextLength(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 640
    .line 641
    .line 642
    return-void

    .line 643
    :pswitch_5
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 644
    .line 645
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 646
    .line 647
    if-eqz p3, :cond_4

    .line 648
    .line 649
    move-object v5, p3

    .line 650
    check-cast v5, Ljava/lang/String;

    .line 651
    .line 652
    :cond_4
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setMidLine(Landroid/view/View;Ljava/lang/String;)V

    .line 653
    .line 654
    .line 655
    return-void

    .line 656
    :pswitch_6
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 657
    .line 658
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 659
    .line 660
    if-eqz p3, :cond_5

    .line 661
    .line 662
    check-cast p3, Ljava/lang/Double;

    .line 663
    .line 664
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 665
    .line 666
    .line 667
    move-result v2

    .line 668
    :cond_5
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setStrokeLinecap(Landroid/view/View;I)V

    .line 669
    .line 670
    .line 671
    return-void

    .line 672
    :pswitch_7
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 673
    .line 674
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 675
    .line 676
    if-eqz p3, :cond_6

    .line 677
    .line 678
    check-cast p3, Ljava/lang/Double;

    .line 679
    .line 680
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 681
    .line 682
    .line 683
    move-result v2

    .line 684
    :cond_6
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setClipRule(Landroid/view/View;I)V

    .line 685
    .line 686
    .line 687
    return-void

    .line 688
    :pswitch_8
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 689
    .line 690
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 691
    .line 692
    if-eqz p3, :cond_7

    .line 693
    .line 694
    move-object v5, p3

    .line 695
    check-cast v5, Ljava/lang/String;

    .line 696
    .line 697
    :cond_7
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setClipPath(Landroid/view/View;Ljava/lang/String;)V

    .line 698
    .line 699
    .line 700
    return-void

    .line 701
    :pswitch_9
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 702
    .line 703
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 704
    .line 705
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 706
    .line 707
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 708
    .line 709
    .line 710
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setInlineSize(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 711
    .line 712
    .line 713
    return-void

    .line 714
    :pswitch_a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 715
    .line 716
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 717
    .line 718
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 719
    .line 720
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 721
    .line 722
    .line 723
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setStrokeDasharray(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 724
    .line 725
    .line 726
    return-void

    .line 727
    :pswitch_b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 728
    .line 729
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 730
    .line 731
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 732
    .line 733
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 734
    .line 735
    .line 736
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setFontSize(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 737
    .line 738
    .line 739
    return-void

    .line 740
    :pswitch_c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 741
    .line 742
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 743
    .line 744
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 745
    .line 746
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 747
    .line 748
    .line 749
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setBaselineShift(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 750
    .line 751
    .line 752
    return-void

    .line 753
    :pswitch_d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 754
    .line 755
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 756
    .line 757
    if-eqz p3, :cond_8

    .line 758
    .line 759
    move-object v5, p3

    .line 760
    check-cast v5, Ljava/lang/String;

    .line 761
    .line 762
    :cond_8
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setMarkerStart(Landroid/view/View;Ljava/lang/String;)V

    .line 763
    .line 764
    .line 765
    return-void

    .line 766
    :pswitch_e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 767
    .line 768
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 769
    .line 770
    if-eqz p3, :cond_9

    .line 771
    .line 772
    check-cast p3, Ljava/lang/Double;

    .line 773
    .line 774
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 775
    .line 776
    .line 777
    move-result v2

    .line 778
    :cond_9
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setVectorEffect(Landroid/view/View;I)V

    .line 779
    .line 780
    .line 781
    return-void

    .line 782
    :pswitch_f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 783
    .line 784
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 785
    .line 786
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 787
    .line 788
    .line 789
    move-result-object p2

    .line 790
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 791
    .line 792
    .line 793
    move-result-object p2

    .line 794
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 795
    .line 796
    .line 797
    return-void

    .line 798
    :pswitch_10
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 799
    .line 800
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 801
    .line 802
    if-eqz p3, :cond_a

    .line 803
    .line 804
    check-cast p3, Ljava/lang/Double;

    .line 805
    .line 806
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 807
    .line 808
    .line 809
    move-result v0

    .line 810
    :cond_a
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setStrokeMiterlimit(Landroid/view/View;F)V

    .line 811
    .line 812
    .line 813
    return-void

    .line 814
    :pswitch_11
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 815
    .line 816
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 817
    .line 818
    if-eqz p3, :cond_b

    .line 819
    .line 820
    move-object v5, p3

    .line 821
    check-cast v5, Ljava/lang/String;

    .line 822
    .line 823
    :cond_b
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setSide(Landroid/view/View;Ljava/lang/String;)V

    .line 824
    .line 825
    .line 826
    return-void

    .line 827
    :pswitch_12
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 828
    .line 829
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 830
    .line 831
    if-eqz p3, :cond_c

    .line 832
    .line 833
    move-object v5, p3

    .line 834
    check-cast v5, Ljava/lang/String;

    .line 835
    .line 836
    :cond_c
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setName(Landroid/view/View;Ljava/lang/String;)V

    .line 837
    .line 838
    .line 839
    return-void

    .line 840
    :pswitch_13
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 841
    .line 842
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 843
    .line 844
    if-eqz p3, :cond_d

    .line 845
    .line 846
    move-object v5, p3

    .line 847
    check-cast v5, Ljava/lang/String;

    .line 848
    .line 849
    :cond_d
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setMask(Landroid/view/View;Ljava/lang/String;)V

    .line 850
    .line 851
    .line 852
    return-void

    .line 853
    :pswitch_14
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 854
    .line 855
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 856
    .line 857
    if-eqz p3, :cond_e

    .line 858
    .line 859
    move-object v5, p3

    .line 860
    check-cast v5, Ljava/lang/String;

    .line 861
    .line 862
    :cond_e
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setHref(Landroid/view/View;Ljava/lang/String;)V

    .line 863
    .line 864
    .line 865
    return-void

    .line 866
    :pswitch_15
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 867
    .line 868
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 869
    .line 870
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 871
    .line 872
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 873
    .line 874
    .line 875
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setFont(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 876
    .line 877
    .line 878
    return-void

    .line 879
    :pswitch_16
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 880
    .line 881
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 882
    .line 883
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 884
    .line 885
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 886
    .line 887
    .line 888
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setFill(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 889
    .line 890
    .line 891
    return-void

    .line 892
    :pswitch_17
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 893
    .line 894
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 895
    .line 896
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 897
    .line 898
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 899
    .line 900
    .line 901
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setDy(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 902
    .line 903
    .line 904
    return-void

    .line 905
    :pswitch_18
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 906
    .line 907
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 908
    .line 909
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 910
    .line 911
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 912
    .line 913
    .line 914
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setDx(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 915
    .line 916
    .line 917
    return-void

    .line 918
    :pswitch_19
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 919
    .line 920
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 921
    .line 922
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 923
    .line 924
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 925
    .line 926
    .line 927
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setY(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 928
    .line 929
    .line 930
    return-void

    .line 931
    :pswitch_1a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 932
    .line 933
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 934
    .line 935
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 936
    .line 937
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 938
    .line 939
    .line 940
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setX(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 941
    .line 942
    .line 943
    return-void

    .line 944
    :pswitch_1b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 945
    .line 946
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 947
    .line 948
    if-eqz p3, :cond_f

    .line 949
    .line 950
    check-cast p3, Ljava/lang/Double;

    .line 951
    .line 952
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 953
    .line 954
    .line 955
    move-result v0

    .line 956
    :cond_f
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setStrokeDashoffset(Landroid/view/View;F)V

    .line 957
    .line 958
    .line 959
    return-void

    .line 960
    :pswitch_1c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 961
    .line 962
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 963
    .line 964
    if-eqz p3, :cond_10

    .line 965
    .line 966
    check-cast p3, Ljava/lang/Double;

    .line 967
    .line 968
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 969
    .line 970
    .line 971
    move-result v4

    .line 972
    :cond_10
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setFillOpacity(Landroid/view/View;F)V

    .line 973
    .line 974
    .line 975
    return-void

    .line 976
    :pswitch_1d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 977
    .line 978
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 979
    .line 980
    if-eqz p3, :cond_11

    .line 981
    .line 982
    move-object v5, p3

    .line 983
    check-cast v5, Ljava/lang/String;

    .line 984
    .line 985
    :cond_11
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setPointerEvents(Landroid/view/View;Ljava/lang/String;)V

    .line 986
    .line 987
    .line 988
    return-void

    .line 989
    :pswitch_1e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 990
    .line 991
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 992
    .line 993
    if-eqz p3, :cond_12

    .line 994
    .line 995
    check-cast p3, Ljava/lang/Double;

    .line 996
    .line 997
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 998
    .line 999
    .line 1000
    move-result v4

    .line 1001
    :cond_12
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setStrokeOpacity(Landroid/view/View;F)V

    .line 1002
    .line 1003
    .line 1004
    return-void

    .line 1005
    :pswitch_1f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1006
    .line 1007
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 1008
    .line 1009
    if-eqz p3, :cond_13

    .line 1010
    .line 1011
    check-cast p3, Ljava/lang/Double;

    .line 1012
    .line 1013
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 1014
    .line 1015
    .line 1016
    move-result v1

    .line 1017
    :cond_13
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setFillRule(Landroid/view/View;I)V

    .line 1018
    .line 1019
    .line 1020
    return-void

    .line 1021
    :pswitch_20
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1022
    .line 1023
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 1024
    .line 1025
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 1026
    .line 1027
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 1028
    .line 1029
    .line 1030
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setFontWeight(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 1031
    .line 1032
    .line 1033
    return-void

    .line 1034
    :pswitch_21
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1035
    .line 1036
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 1037
    .line 1038
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 1039
    .line 1040
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 1041
    .line 1042
    .line 1043
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setStroke(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 1044
    .line 1045
    .line 1046
    return-void

    .line 1047
    :pswitch_22
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1048
    .line 1049
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 1050
    .line 1051
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 1052
    .line 1053
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 1054
    .line 1055
    .line 1056
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setRotate(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 1057
    .line 1058
    .line 1059
    return-void

    .line 1060
    :pswitch_23
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1061
    .line 1062
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 1063
    .line 1064
    if-eqz p3, :cond_14

    .line 1065
    .line 1066
    move-object v5, p3

    .line 1067
    check-cast v5, Ljava/lang/String;

    .line 1068
    .line 1069
    :cond_14
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setMarkerMid(Landroid/view/View;Ljava/lang/String;)V

    .line 1070
    .line 1071
    .line 1072
    return-void

    .line 1073
    :pswitch_24
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1074
    .line 1075
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 1076
    .line 1077
    if-eqz p3, :cond_15

    .line 1078
    .line 1079
    move-object v5, p3

    .line 1080
    check-cast v5, Ljava/lang/String;

    .line 1081
    .line 1082
    :cond_15
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setMarkerEnd(Landroid/view/View;Ljava/lang/String;)V

    .line 1083
    .line 1084
    .line 1085
    return-void

    .line 1086
    :pswitch_25
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1087
    .line 1088
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 1089
    .line 1090
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 1091
    .line 1092
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setPropList(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 1093
    .line 1094
    .line 1095
    return-void

    .line 1096
    :pswitch_26
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1097
    .line 1098
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 1099
    .line 1100
    if-eqz p3, :cond_16

    .line 1101
    .line 1102
    move-object v5, p3

    .line 1103
    check-cast v5, Ljava/lang/String;

    .line 1104
    .line 1105
    :cond_16
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setMethod(Landroid/view/View;Ljava/lang/String;)V

    .line 1106
    .line 1107
    .line 1108
    return-void

    .line 1109
    :pswitch_27
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1110
    .line 1111
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 1112
    .line 1113
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 1114
    .line 1115
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setMatrix(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 1116
    .line 1117
    .line 1118
    return-void

    .line 1119
    :pswitch_28
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1120
    .line 1121
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 1122
    .line 1123
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 1124
    .line 1125
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 1126
    .line 1127
    .line 1128
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setVerticalAlign(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 1129
    .line 1130
    .line 1131
    return-void

    .line 1132
    :pswitch_29
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1133
    .line 1134
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 1135
    .line 1136
    if-eqz p3, :cond_17

    .line 1137
    .line 1138
    move-object v5, p3

    .line 1139
    check-cast v5, Ljava/lang/String;

    .line 1140
    .line 1141
    :cond_17
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setAlignmentBaseline(Landroid/view/View;Ljava/lang/String;)V

    .line 1142
    .line 1143
    .line 1144
    return-void

    .line 1145
    :pswitch_2a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1146
    .line 1147
    if-eqz p3, :cond_18

    .line 1148
    .line 1149
    check-cast p3, Ljava/lang/Double;

    .line 1150
    .line 1151
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 1152
    .line 1153
    .line 1154
    move-result v4

    .line 1155
    :cond_18
    invoke-virtual {p0, p1, v4}, Lcom/facebook/react/uimanager/BaseViewManager;->setOpacity(Landroid/view/View;F)V

    .line 1156
    .line 1157
    .line 1158
    return-void

    .line 1159
    :pswitch_2b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1160
    .line 1161
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 1162
    .line 1163
    if-eqz p3, :cond_19

    .line 1164
    .line 1165
    move-object v5, p3

    .line 1166
    check-cast v5, Ljava/lang/String;

    .line 1167
    .line 1168
    :cond_19
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setFilter(Landroid/view/View;Ljava/lang/String;)V

    .line 1169
    .line 1170
    .line 1171
    return-void

    .line 1172
    :pswitch_2c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1173
    .line 1174
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 1175
    .line 1176
    if-eqz p3, :cond_1a

    .line 1177
    .line 1178
    move-object v5, p3

    .line 1179
    check-cast v5, Ljava/lang/String;

    .line 1180
    .line 1181
    :cond_1a
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setLengthAdjust(Landroid/view/View;Ljava/lang/String;)V

    .line 1182
    .line 1183
    .line 1184
    return-void

    .line 1185
    :pswitch_2d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1186
    .line 1187
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 1188
    .line 1189
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 1190
    .line 1191
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 1192
    .line 1193
    .line 1194
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setStartOffset(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 1195
    .line 1196
    .line 1197
    return-void

    .line 1198
    :pswitch_2e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1199
    .line 1200
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;

    .line 1201
    .line 1202
    if-eqz p3, :cond_1b

    .line 1203
    .line 1204
    move-object v5, p3

    .line 1205
    check-cast v5, Ljava/lang/String;

    .line 1206
    .line 1207
    :cond_1b
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTextPathManagerInterface;->setSpacing(Landroid/view/View;Ljava/lang/String;)V

    .line 1208
    .line 1209
    .line 1210
    return-void

    .line 1211
    :sswitch_data_0
    .sparse-switch
        -0x77ef1bbd -> :sswitch_2e
        -0x76d93c6b -> :sswitch_2d
        -0x5f8de5eb -> :sswitch_2c
        -0x4bf73488 -> :sswitch_2b
        -0x4b8807f5 -> :sswitch_2a
        -0x45d9a6b8 -> :sswitch_29
        -0x43f186d1 -> :sswitch_28
        -0x4072683f -> :sswitch_27
        -0x403a2f1f -> :sswitch_26
        -0x3b3da15f -> :sswitch_25
        -0x37a9a5bf -> :sswitch_24
        -0x37a98852 -> :sswitch_23
        -0x372522a5 -> :sswitch_22
        -0x352a89c8 -> :sswitch_21
        -0x2bc67c59 -> :sswitch_20
        -0x2b7578e1 -> :sswitch_1f
        -0x18d3d54d -> :sswitch_1e
        -0x117e564a -> :sswitch_1d
        -0x3330ef8 -> :sswitch_1c
        -0x2a83503 -> :sswitch_1b
        0x78 -> :sswitch_1a
        0x79 -> :sswitch_19
        0xc94 -> :sswitch_18
        0xc95 -> :sswitch_17
        0x2ff583 -> :sswitch_16
        0x300c4f -> :sswitch_15
        0x30ff2b -> :sswitch_14
        0x3306ec -> :sswitch_13
        0x337a8b -> :sswitch_12
        0x35dd57 -> :sswitch_11
        0x4b3162e -> :sswitch_10
        0x5a72f63 -> :sswitch_f
        0x63a48b4 -> :sswitch_e
        0xcf0d448 -> :sswitch_d
        0x1071b93d -> :sswitch_c
        0x15caa0f0 -> :sswitch_b
        0x17f096af -> :sswitch_a
        0x2e60023a -> :sswitch_9
        0x36b25395 -> :sswitch_8
        0x36b3866c -> :sswitch_7
        0x3d3f8e06 -> :sswitch_6
        0x3ed9665c -> :sswitch_5
        0x619a1673 -> :sswitch_4
        0x63a518c2 -> :sswitch_3
        0x6ab59576 -> :sswitch_2
        0x6e2146f6 -> :sswitch_1
        0x72aeea6e -> :sswitch_0
    .end sparse-switch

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
    :pswitch_data_0
    .packed-switch 0x0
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
