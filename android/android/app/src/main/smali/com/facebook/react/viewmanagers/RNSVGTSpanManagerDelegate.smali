.class public Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerDelegate;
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
        "Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface<",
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
    const/16 v3, 0x29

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
    const/16 v3, 0x28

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
    const/16 v3, 0x27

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
    const/16 v3, 0x26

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
    const/16 v3, 0x25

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
    const/16 v3, 0x24

    .line 85
    .line 86
    goto/16 :goto_0

    .line 87
    .line 88
    :sswitch_6
    const-string v0, "content"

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
    const/16 v3, 0x23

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
    const/16 v3, 0x22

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
    const/16 v3, 0x21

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
    const/16 v3, 0x20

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
    const/16 v3, 0x1f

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
    const/16 v3, 0x1e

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
    const/16 v3, 0x1d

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
    const/16 v3, 0x1c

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
    const/16 v3, 0x1b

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
    const/16 v3, 0x1a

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
    const/16 v3, 0x19

    .line 217
    .line 218
    goto/16 :goto_0

    .line 219
    .line 220
    :sswitch_11
    const-string v0, "name"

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
    const/16 v3, 0x18

    .line 229
    .line 230
    goto/16 :goto_0

    .line 231
    .line 232
    :sswitch_12
    const-string v0, "mask"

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
    const/16 v3, 0x17

    .line 241
    .line 242
    goto/16 :goto_0

    .line 243
    .line 244
    :sswitch_13
    const-string v0, "font"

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
    const/16 v3, 0x16

    .line 253
    .line 254
    goto/16 :goto_0

    .line 255
    .line 256
    :sswitch_14
    const-string v0, "fill"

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
    const/16 v3, 0x15

    .line 265
    .line 266
    goto/16 :goto_0

    .line 267
    .line 268
    :sswitch_15
    const-string v0, "dy"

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
    const/16 v3, 0x14

    .line 277
    .line 278
    goto/16 :goto_0

    .line 279
    .line 280
    :sswitch_16
    const-string v0, "dx"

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
    const/16 v3, 0x13

    .line 289
    .line 290
    goto/16 :goto_0

    .line 291
    .line 292
    :sswitch_17
    const-string v0, "y"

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
    const/16 v3, 0x12

    .line 301
    .line 302
    goto/16 :goto_0

    .line 303
    .line 304
    :sswitch_18
    const-string v0, "x"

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
    const/16 v3, 0x11

    .line 313
    .line 314
    goto/16 :goto_0

    .line 315
    .line 316
    :sswitch_19
    const-string v0, "strokeDashoffset"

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
    const/16 v3, 0x10

    .line 325
    .line 326
    goto/16 :goto_0

    .line 327
    .line 328
    :sswitch_1a
    const-string v0, "fillOpacity"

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
    const/16 v3, 0xf

    .line 337
    .line 338
    goto/16 :goto_0

    .line 339
    .line 340
    :sswitch_1b
    const-string v0, "pointerEvents"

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
    const/16 v3, 0xe

    .line 349
    .line 350
    goto/16 :goto_0

    .line 351
    .line 352
    :sswitch_1c
    const-string v0, "strokeOpacity"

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
    const/16 v3, 0xd

    .line 361
    .line 362
    goto/16 :goto_0

    .line 363
    .line 364
    :sswitch_1d
    const-string v0, "fillRule"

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
    const/16 v3, 0xc

    .line 373
    .line 374
    goto/16 :goto_0

    .line 375
    .line 376
    :sswitch_1e
    const-string v0, "fontWeight"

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
    const/16 v3, 0xb

    .line 385
    .line 386
    goto/16 :goto_0

    .line 387
    .line 388
    :sswitch_1f
    const-string v0, "stroke"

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
    const/16 v3, 0xa

    .line 397
    .line 398
    goto/16 :goto_0

    .line 399
    .line 400
    :sswitch_20
    const-string v0, "rotate"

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
    const/16 v3, 0x9

    .line 409
    .line 410
    goto :goto_0

    .line 411
    :sswitch_21
    const-string v0, "markerMid"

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
    const/16 v3, 0x8

    .line 420
    .line 421
    goto :goto_0

    .line 422
    :sswitch_22
    const-string v0, "markerEnd"

    .line 423
    .line 424
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 425
    .line 426
    .line 427
    move-result v0

    .line 428
    if-eqz v0, :cond_0

    .line 429
    .line 430
    const/4 v3, 0x7

    .line 431
    goto :goto_0

    .line 432
    :sswitch_23
    const-string v0, "propList"

    .line 433
    .line 434
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 435
    .line 436
    .line 437
    move-result v0

    .line 438
    if-eqz v0, :cond_0

    .line 439
    .line 440
    const/4 v3, 0x6

    .line 441
    goto :goto_0

    .line 442
    :sswitch_24
    const-string v0, "matrix"

    .line 443
    .line 444
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 445
    .line 446
    .line 447
    move-result v0

    .line 448
    if-eqz v0, :cond_0

    .line 449
    .line 450
    const/4 v3, 0x5

    .line 451
    goto :goto_0

    .line 452
    :sswitch_25
    const-string v0, "verticalAlign"

    .line 453
    .line 454
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 455
    .line 456
    .line 457
    move-result v0

    .line 458
    if-eqz v0, :cond_0

    .line 459
    .line 460
    const/4 v3, 0x4

    .line 461
    goto :goto_0

    .line 462
    :sswitch_26
    const-string v0, "alignmentBaseline"

    .line 463
    .line 464
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 465
    .line 466
    .line 467
    move-result v0

    .line 468
    if-eqz v0, :cond_0

    .line 469
    .line 470
    const/4 v3, 0x3

    .line 471
    goto :goto_0

    .line 472
    :sswitch_27
    const-string v0, "opacity"

    .line 473
    .line 474
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 475
    .line 476
    .line 477
    move-result v0

    .line 478
    if-eqz v0, :cond_0

    .line 479
    .line 480
    const/4 v3, 0x2

    .line 481
    goto :goto_0

    .line 482
    :sswitch_28
    const-string v0, "filter"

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
    move v3, v1

    .line 491
    goto :goto_0

    .line 492
    :sswitch_29
    const-string v0, "lengthAdjust"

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
    move v3, v2

    .line 501
    :cond_0
    :goto_0
    const/4 v0, 0x0

    .line 502
    const/high16 v4, 0x3f800000    # 1.0f

    .line 503
    .line 504
    const/4 v5, 0x0

    .line 505
    packed-switch v3, :pswitch_data_0

    .line 506
    .line 507
    .line 508
    invoke-super {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->setProperty(Landroid/view/View;Ljava/lang/String;Ljava/lang/Object;)V

    .line 509
    .line 510
    .line 511
    return-void

    .line 512
    :pswitch_0
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 513
    .line 514
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 515
    .line 516
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 517
    .line 518
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 519
    .line 520
    .line 521
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setStrokeWidth(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 522
    .line 523
    .line 524
    return-void

    .line 525
    :pswitch_1
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 526
    .line 527
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 528
    .line 529
    if-eqz p3, :cond_1

    .line 530
    .line 531
    check-cast p3, Ljava/lang/Boolean;

    .line 532
    .line 533
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 534
    .line 535
    .line 536
    move-result v2

    .line 537
    :cond_1
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setResponsible(Landroid/view/View;Z)V

    .line 538
    .line 539
    .line 540
    return-void

    .line 541
    :pswitch_2
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 542
    .line 543
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 544
    .line 545
    if-eqz p3, :cond_2

    .line 546
    .line 547
    check-cast p3, Ljava/lang/Double;

    .line 548
    .line 549
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 550
    .line 551
    .line 552
    move-result v2

    .line 553
    :cond_2
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setStrokeLinejoin(Landroid/view/View;I)V

    .line 554
    .line 555
    .line 556
    return-void

    .line 557
    :pswitch_3
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 558
    .line 559
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 560
    .line 561
    if-eqz p3, :cond_3

    .line 562
    .line 563
    move-object v5, p3

    .line 564
    check-cast v5, Ljava/lang/String;

    .line 565
    .line 566
    :cond_3
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setDisplay(Landroid/view/View;Ljava/lang/String;)V

    .line 567
    .line 568
    .line 569
    return-void

    .line 570
    :pswitch_4
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 571
    .line 572
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 573
    .line 574
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 575
    .line 576
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 577
    .line 578
    .line 579
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setTextLength(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 580
    .line 581
    .line 582
    return-void

    .line 583
    :pswitch_5
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 584
    .line 585
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 586
    .line 587
    if-eqz p3, :cond_4

    .line 588
    .line 589
    check-cast p3, Ljava/lang/Double;

    .line 590
    .line 591
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 592
    .line 593
    .line 594
    move-result v2

    .line 595
    :cond_4
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setStrokeLinecap(Landroid/view/View;I)V

    .line 596
    .line 597
    .line 598
    return-void

    .line 599
    :pswitch_6
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 600
    .line 601
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 602
    .line 603
    if-eqz p3, :cond_5

    .line 604
    .line 605
    move-object v5, p3

    .line 606
    check-cast v5, Ljava/lang/String;

    .line 607
    .line 608
    :cond_5
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setContent(Landroid/view/View;Ljava/lang/String;)V

    .line 609
    .line 610
    .line 611
    return-void

    .line 612
    :pswitch_7
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 613
    .line 614
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 615
    .line 616
    if-eqz p3, :cond_6

    .line 617
    .line 618
    check-cast p3, Ljava/lang/Double;

    .line 619
    .line 620
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 621
    .line 622
    .line 623
    move-result v2

    .line 624
    :cond_6
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setClipRule(Landroid/view/View;I)V

    .line 625
    .line 626
    .line 627
    return-void

    .line 628
    :pswitch_8
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 629
    .line 630
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 631
    .line 632
    if-eqz p3, :cond_7

    .line 633
    .line 634
    move-object v5, p3

    .line 635
    check-cast v5, Ljava/lang/String;

    .line 636
    .line 637
    :cond_7
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setClipPath(Landroid/view/View;Ljava/lang/String;)V

    .line 638
    .line 639
    .line 640
    return-void

    .line 641
    :pswitch_9
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 642
    .line 643
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 644
    .line 645
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 646
    .line 647
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 648
    .line 649
    .line 650
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setInlineSize(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 651
    .line 652
    .line 653
    return-void

    .line 654
    :pswitch_a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 655
    .line 656
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 657
    .line 658
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 659
    .line 660
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 661
    .line 662
    .line 663
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setStrokeDasharray(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 664
    .line 665
    .line 666
    return-void

    .line 667
    :pswitch_b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 668
    .line 669
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 670
    .line 671
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 672
    .line 673
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 674
    .line 675
    .line 676
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setFontSize(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 677
    .line 678
    .line 679
    return-void

    .line 680
    :pswitch_c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 681
    .line 682
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 683
    .line 684
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 685
    .line 686
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 687
    .line 688
    .line 689
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setBaselineShift(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 690
    .line 691
    .line 692
    return-void

    .line 693
    :pswitch_d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 694
    .line 695
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 696
    .line 697
    if-eqz p3, :cond_8

    .line 698
    .line 699
    move-object v5, p3

    .line 700
    check-cast v5, Ljava/lang/String;

    .line 701
    .line 702
    :cond_8
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setMarkerStart(Landroid/view/View;Ljava/lang/String;)V

    .line 703
    .line 704
    .line 705
    return-void

    .line 706
    :pswitch_e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 707
    .line 708
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 709
    .line 710
    if-eqz p3, :cond_9

    .line 711
    .line 712
    check-cast p3, Ljava/lang/Double;

    .line 713
    .line 714
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 715
    .line 716
    .line 717
    move-result v2

    .line 718
    :cond_9
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setVectorEffect(Landroid/view/View;I)V

    .line 719
    .line 720
    .line 721
    return-void

    .line 722
    :pswitch_f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 723
    .line 724
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 725
    .line 726
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 727
    .line 728
    .line 729
    move-result-object p2

    .line 730
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 731
    .line 732
    .line 733
    move-result-object p2

    .line 734
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 735
    .line 736
    .line 737
    return-void

    .line 738
    :pswitch_10
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 739
    .line 740
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 741
    .line 742
    if-eqz p3, :cond_a

    .line 743
    .line 744
    check-cast p3, Ljava/lang/Double;

    .line 745
    .line 746
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 747
    .line 748
    .line 749
    move-result v0

    .line 750
    :cond_a
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setStrokeMiterlimit(Landroid/view/View;F)V

    .line 751
    .line 752
    .line 753
    return-void

    .line 754
    :pswitch_11
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 755
    .line 756
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 757
    .line 758
    if-eqz p3, :cond_b

    .line 759
    .line 760
    move-object v5, p3

    .line 761
    check-cast v5, Ljava/lang/String;

    .line 762
    .line 763
    :cond_b
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setName(Landroid/view/View;Ljava/lang/String;)V

    .line 764
    .line 765
    .line 766
    return-void

    .line 767
    :pswitch_12
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 768
    .line 769
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 770
    .line 771
    if-eqz p3, :cond_c

    .line 772
    .line 773
    move-object v5, p3

    .line 774
    check-cast v5, Ljava/lang/String;

    .line 775
    .line 776
    :cond_c
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setMask(Landroid/view/View;Ljava/lang/String;)V

    .line 777
    .line 778
    .line 779
    return-void

    .line 780
    :pswitch_13
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 781
    .line 782
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 783
    .line 784
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 785
    .line 786
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 787
    .line 788
    .line 789
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setFont(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 790
    .line 791
    .line 792
    return-void

    .line 793
    :pswitch_14
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 794
    .line 795
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 796
    .line 797
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 798
    .line 799
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 800
    .line 801
    .line 802
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setFill(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 803
    .line 804
    .line 805
    return-void

    .line 806
    :pswitch_15
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 807
    .line 808
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 809
    .line 810
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 811
    .line 812
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 813
    .line 814
    .line 815
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setDy(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 816
    .line 817
    .line 818
    return-void

    .line 819
    :pswitch_16
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 820
    .line 821
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 822
    .line 823
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 824
    .line 825
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 826
    .line 827
    .line 828
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setDx(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 829
    .line 830
    .line 831
    return-void

    .line 832
    :pswitch_17
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 833
    .line 834
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 835
    .line 836
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 837
    .line 838
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 839
    .line 840
    .line 841
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setY(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 842
    .line 843
    .line 844
    return-void

    .line 845
    :pswitch_18
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 846
    .line 847
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 848
    .line 849
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 850
    .line 851
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 852
    .line 853
    .line 854
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setX(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 855
    .line 856
    .line 857
    return-void

    .line 858
    :pswitch_19
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 859
    .line 860
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 861
    .line 862
    if-eqz p3, :cond_d

    .line 863
    .line 864
    check-cast p3, Ljava/lang/Double;

    .line 865
    .line 866
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 867
    .line 868
    .line 869
    move-result v0

    .line 870
    :cond_d
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setStrokeDashoffset(Landroid/view/View;F)V

    .line 871
    .line 872
    .line 873
    return-void

    .line 874
    :pswitch_1a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 875
    .line 876
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 877
    .line 878
    if-eqz p3, :cond_e

    .line 879
    .line 880
    check-cast p3, Ljava/lang/Double;

    .line 881
    .line 882
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 883
    .line 884
    .line 885
    move-result v4

    .line 886
    :cond_e
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setFillOpacity(Landroid/view/View;F)V

    .line 887
    .line 888
    .line 889
    return-void

    .line 890
    :pswitch_1b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 891
    .line 892
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 893
    .line 894
    if-eqz p3, :cond_f

    .line 895
    .line 896
    move-object v5, p3

    .line 897
    check-cast v5, Ljava/lang/String;

    .line 898
    .line 899
    :cond_f
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setPointerEvents(Landroid/view/View;Ljava/lang/String;)V

    .line 900
    .line 901
    .line 902
    return-void

    .line 903
    :pswitch_1c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 904
    .line 905
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 906
    .line 907
    if-eqz p3, :cond_10

    .line 908
    .line 909
    check-cast p3, Ljava/lang/Double;

    .line 910
    .line 911
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 912
    .line 913
    .line 914
    move-result v4

    .line 915
    :cond_10
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setStrokeOpacity(Landroid/view/View;F)V

    .line 916
    .line 917
    .line 918
    return-void

    .line 919
    :pswitch_1d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 920
    .line 921
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 922
    .line 923
    if-eqz p3, :cond_11

    .line 924
    .line 925
    check-cast p3, Ljava/lang/Double;

    .line 926
    .line 927
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 928
    .line 929
    .line 930
    move-result v1

    .line 931
    :cond_11
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setFillRule(Landroid/view/View;I)V

    .line 932
    .line 933
    .line 934
    return-void

    .line 935
    :pswitch_1e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 936
    .line 937
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 938
    .line 939
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 940
    .line 941
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 942
    .line 943
    .line 944
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setFontWeight(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 945
    .line 946
    .line 947
    return-void

    .line 948
    :pswitch_1f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 949
    .line 950
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 951
    .line 952
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 953
    .line 954
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 955
    .line 956
    .line 957
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setStroke(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 958
    .line 959
    .line 960
    return-void

    .line 961
    :pswitch_20
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 962
    .line 963
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 964
    .line 965
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 966
    .line 967
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 968
    .line 969
    .line 970
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setRotate(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 971
    .line 972
    .line 973
    return-void

    .line 974
    :pswitch_21
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 975
    .line 976
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 977
    .line 978
    if-eqz p3, :cond_12

    .line 979
    .line 980
    move-object v5, p3

    .line 981
    check-cast v5, Ljava/lang/String;

    .line 982
    .line 983
    :cond_12
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setMarkerMid(Landroid/view/View;Ljava/lang/String;)V

    .line 984
    .line 985
    .line 986
    return-void

    .line 987
    :pswitch_22
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 988
    .line 989
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 990
    .line 991
    if-eqz p3, :cond_13

    .line 992
    .line 993
    move-object v5, p3

    .line 994
    check-cast v5, Ljava/lang/String;

    .line 995
    .line 996
    :cond_13
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setMarkerEnd(Landroid/view/View;Ljava/lang/String;)V

    .line 997
    .line 998
    .line 999
    return-void

    .line 1000
    :pswitch_23
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1001
    .line 1002
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 1003
    .line 1004
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 1005
    .line 1006
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setPropList(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 1007
    .line 1008
    .line 1009
    return-void

    .line 1010
    :pswitch_24
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1011
    .line 1012
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 1013
    .line 1014
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 1015
    .line 1016
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setMatrix(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 1017
    .line 1018
    .line 1019
    return-void

    .line 1020
    :pswitch_25
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1021
    .line 1022
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 1023
    .line 1024
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 1025
    .line 1026
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 1027
    .line 1028
    .line 1029
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setVerticalAlign(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 1030
    .line 1031
    .line 1032
    return-void

    .line 1033
    :pswitch_26
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1034
    .line 1035
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 1036
    .line 1037
    if-eqz p3, :cond_14

    .line 1038
    .line 1039
    move-object v5, p3

    .line 1040
    check-cast v5, Ljava/lang/String;

    .line 1041
    .line 1042
    :cond_14
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setAlignmentBaseline(Landroid/view/View;Ljava/lang/String;)V

    .line 1043
    .line 1044
    .line 1045
    return-void

    .line 1046
    :pswitch_27
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1047
    .line 1048
    if-eqz p3, :cond_15

    .line 1049
    .line 1050
    check-cast p3, Ljava/lang/Double;

    .line 1051
    .line 1052
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 1053
    .line 1054
    .line 1055
    move-result v4

    .line 1056
    :cond_15
    invoke-virtual {p0, p1, v4}, Lcom/facebook/react/uimanager/BaseViewManager;->setOpacity(Landroid/view/View;F)V

    .line 1057
    .line 1058
    .line 1059
    return-void

    .line 1060
    :pswitch_28
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1061
    .line 1062
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 1063
    .line 1064
    if-eqz p3, :cond_16

    .line 1065
    .line 1066
    move-object v5, p3

    .line 1067
    check-cast v5, Ljava/lang/String;

    .line 1068
    .line 1069
    :cond_16
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setFilter(Landroid/view/View;Ljava/lang/String;)V

    .line 1070
    .line 1071
    .line 1072
    return-void

    .line 1073
    :pswitch_29
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1074
    .line 1075
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;

    .line 1076
    .line 1077
    if-eqz p3, :cond_17

    .line 1078
    .line 1079
    move-object v5, p3

    .line 1080
    check-cast v5, Ljava/lang/String;

    .line 1081
    .line 1082
    :cond_17
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTSpanManagerInterface;->setLengthAdjust(Landroid/view/View;Ljava/lang/String;)V

    .line 1083
    .line 1084
    .line 1085
    return-void

    .line 1086
    nop

    .line 1087
    :sswitch_data_0
    .sparse-switch
        -0x5f8de5eb -> :sswitch_29
        -0x4bf73488 -> :sswitch_28
        -0x4b8807f5 -> :sswitch_27
        -0x45d9a6b8 -> :sswitch_26
        -0x43f186d1 -> :sswitch_25
        -0x4072683f -> :sswitch_24
        -0x3b3da15f -> :sswitch_23
        -0x37a9a5bf -> :sswitch_22
        -0x37a98852 -> :sswitch_21
        -0x372522a5 -> :sswitch_20
        -0x352a89c8 -> :sswitch_1f
        -0x2bc67c59 -> :sswitch_1e
        -0x2b7578e1 -> :sswitch_1d
        -0x18d3d54d -> :sswitch_1c
        -0x117e564a -> :sswitch_1b
        -0x3330ef8 -> :sswitch_1a
        -0x2a83503 -> :sswitch_19
        0x78 -> :sswitch_18
        0x79 -> :sswitch_17
        0xc94 -> :sswitch_16
        0xc95 -> :sswitch_15
        0x2ff583 -> :sswitch_14
        0x300c4f -> :sswitch_13
        0x3306ec -> :sswitch_12
        0x337a8b -> :sswitch_11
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
        0x38b73479 -> :sswitch_6
        0x3d3f8e06 -> :sswitch_5
        0x619a1673 -> :sswitch_4
        0x63a518c2 -> :sswitch_3
        0x6ab59576 -> :sswitch_2
        0x6e2146f6 -> :sswitch_1
        0x72aeea6e -> :sswitch_0
    .end sparse-switch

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
    :pswitch_data_0
    .packed-switch 0x0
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
