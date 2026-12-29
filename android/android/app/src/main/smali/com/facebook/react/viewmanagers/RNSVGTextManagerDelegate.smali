.class public Lcom/facebook/react/viewmanagers/RNSVGTextManagerDelegate;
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
        "Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface<",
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
    const/16 v3, 0x28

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
    const/16 v3, 0x27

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
    const/16 v3, 0x26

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
    const/16 v3, 0x25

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
    const/16 v3, 0x24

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
    const/16 v3, 0x23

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
    const/16 v3, 0x22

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
    const/16 v3, 0x21

    .line 109
    .line 110
    goto/16 :goto_0

    .line 111
    .line 112
    :sswitch_8
    const-string v0, "inlineSize"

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
    const/16 v3, 0x20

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
    const/16 v3, 0x1f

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
    const/16 v3, 0x1e

    .line 145
    .line 146
    goto/16 :goto_0

    .line 147
    .line 148
    :sswitch_b
    const-string v0, "baselineShift"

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
    const/16 v3, 0x1d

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
    const/16 v3, 0x1c

    .line 169
    .line 170
    goto/16 :goto_0

    .line 171
    .line 172
    :sswitch_d
    const-string v0, "vectorEffect"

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
    const/16 v3, 0x1b

    .line 181
    .line 182
    goto/16 :goto_0

    .line 183
    .line 184
    :sswitch_e
    const-string v0, "color"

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
    const/16 v3, 0x1a

    .line 193
    .line 194
    goto/16 :goto_0

    .line 195
    .line 196
    :sswitch_f
    const-string v0, "strokeMiterlimit"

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
    const/16 v3, 0x19

    .line 205
    .line 206
    goto/16 :goto_0

    .line 207
    .line 208
    :sswitch_10
    const-string v0, "name"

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
    const/16 v3, 0x18

    .line 217
    .line 218
    goto/16 :goto_0

    .line 219
    .line 220
    :sswitch_11
    const-string v0, "mask"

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
    const/16 v3, 0x17

    .line 229
    .line 230
    goto/16 :goto_0

    .line 231
    .line 232
    :sswitch_12
    const-string v0, "font"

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
    const/16 v3, 0x16

    .line 241
    .line 242
    goto/16 :goto_0

    .line 243
    .line 244
    :sswitch_13
    const-string v0, "fill"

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
    const/16 v3, 0x15

    .line 253
    .line 254
    goto/16 :goto_0

    .line 255
    .line 256
    :sswitch_14
    const-string v0, "dy"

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
    const/16 v3, 0x14

    .line 265
    .line 266
    goto/16 :goto_0

    .line 267
    .line 268
    :sswitch_15
    const-string v0, "dx"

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
    const/16 v3, 0x13

    .line 277
    .line 278
    goto/16 :goto_0

    .line 279
    .line 280
    :sswitch_16
    const-string v0, "y"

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
    const/16 v3, 0x12

    .line 289
    .line 290
    goto/16 :goto_0

    .line 291
    .line 292
    :sswitch_17
    const-string v0, "x"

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
    const/16 v3, 0x11

    .line 301
    .line 302
    goto/16 :goto_0

    .line 303
    .line 304
    :sswitch_18
    const-string v0, "strokeDashoffset"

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
    const/16 v3, 0x10

    .line 313
    .line 314
    goto/16 :goto_0

    .line 315
    .line 316
    :sswitch_19
    const-string v0, "fillOpacity"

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
    const/16 v3, 0xf

    .line 325
    .line 326
    goto/16 :goto_0

    .line 327
    .line 328
    :sswitch_1a
    const-string v0, "pointerEvents"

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
    const/16 v3, 0xe

    .line 337
    .line 338
    goto/16 :goto_0

    .line 339
    .line 340
    :sswitch_1b
    const-string v0, "strokeOpacity"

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
    const/16 v3, 0xd

    .line 349
    .line 350
    goto/16 :goto_0

    .line 351
    .line 352
    :sswitch_1c
    const-string v0, "fillRule"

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
    const/16 v3, 0xc

    .line 361
    .line 362
    goto/16 :goto_0

    .line 363
    .line 364
    :sswitch_1d
    const-string v0, "fontWeight"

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
    const/16 v3, 0xb

    .line 373
    .line 374
    goto/16 :goto_0

    .line 375
    .line 376
    :sswitch_1e
    const-string v0, "stroke"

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
    const/16 v3, 0xa

    .line 385
    .line 386
    goto/16 :goto_0

    .line 387
    .line 388
    :sswitch_1f
    const-string v0, "rotate"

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
    const/16 v3, 0x9

    .line 397
    .line 398
    goto :goto_0

    .line 399
    :sswitch_20
    const-string v0, "markerMid"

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
    const/16 v3, 0x8

    .line 408
    .line 409
    goto :goto_0

    .line 410
    :sswitch_21
    const-string v0, "markerEnd"

    .line 411
    .line 412
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 413
    .line 414
    .line 415
    move-result v0

    .line 416
    if-eqz v0, :cond_0

    .line 417
    .line 418
    const/4 v3, 0x7

    .line 419
    goto :goto_0

    .line 420
    :sswitch_22
    const-string v0, "propList"

    .line 421
    .line 422
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 423
    .line 424
    .line 425
    move-result v0

    .line 426
    if-eqz v0, :cond_0

    .line 427
    .line 428
    const/4 v3, 0x6

    .line 429
    goto :goto_0

    .line 430
    :sswitch_23
    const-string v0, "matrix"

    .line 431
    .line 432
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 433
    .line 434
    .line 435
    move-result v0

    .line 436
    if-eqz v0, :cond_0

    .line 437
    .line 438
    const/4 v3, 0x5

    .line 439
    goto :goto_0

    .line 440
    :sswitch_24
    const-string v0, "verticalAlign"

    .line 441
    .line 442
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 443
    .line 444
    .line 445
    move-result v0

    .line 446
    if-eqz v0, :cond_0

    .line 447
    .line 448
    const/4 v3, 0x4

    .line 449
    goto :goto_0

    .line 450
    :sswitch_25
    const-string v0, "alignmentBaseline"

    .line 451
    .line 452
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 453
    .line 454
    .line 455
    move-result v0

    .line 456
    if-eqz v0, :cond_0

    .line 457
    .line 458
    const/4 v3, 0x3

    .line 459
    goto :goto_0

    .line 460
    :sswitch_26
    const-string v0, "opacity"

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
    const/4 v3, 0x2

    .line 469
    goto :goto_0

    .line 470
    :sswitch_27
    const-string v0, "filter"

    .line 471
    .line 472
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 473
    .line 474
    .line 475
    move-result v0

    .line 476
    if-eqz v0, :cond_0

    .line 477
    .line 478
    move v3, v1

    .line 479
    goto :goto_0

    .line 480
    :sswitch_28
    const-string v0, "lengthAdjust"

    .line 481
    .line 482
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 483
    .line 484
    .line 485
    move-result v0

    .line 486
    if-eqz v0, :cond_0

    .line 487
    .line 488
    move v3, v2

    .line 489
    :cond_0
    :goto_0
    const/4 v0, 0x0

    .line 490
    const/high16 v4, 0x3f800000    # 1.0f

    .line 491
    .line 492
    const/4 v5, 0x0

    .line 493
    packed-switch v3, :pswitch_data_0

    .line 494
    .line 495
    .line 496
    invoke-super {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->setProperty(Landroid/view/View;Ljava/lang/String;Ljava/lang/Object;)V

    .line 497
    .line 498
    .line 499
    return-void

    .line 500
    :pswitch_0
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 501
    .line 502
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 503
    .line 504
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 505
    .line 506
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 507
    .line 508
    .line 509
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setStrokeWidth(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 510
    .line 511
    .line 512
    return-void

    .line 513
    :pswitch_1
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 514
    .line 515
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 516
    .line 517
    if-eqz p3, :cond_1

    .line 518
    .line 519
    check-cast p3, Ljava/lang/Boolean;

    .line 520
    .line 521
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 522
    .line 523
    .line 524
    move-result v2

    .line 525
    :cond_1
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setResponsible(Landroid/view/View;Z)V

    .line 526
    .line 527
    .line 528
    return-void

    .line 529
    :pswitch_2
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 530
    .line 531
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 532
    .line 533
    if-eqz p3, :cond_2

    .line 534
    .line 535
    check-cast p3, Ljava/lang/Double;

    .line 536
    .line 537
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 538
    .line 539
    .line 540
    move-result v2

    .line 541
    :cond_2
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setStrokeLinejoin(Landroid/view/View;I)V

    .line 542
    .line 543
    .line 544
    return-void

    .line 545
    :pswitch_3
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 546
    .line 547
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 548
    .line 549
    if-eqz p3, :cond_3

    .line 550
    .line 551
    move-object v5, p3

    .line 552
    check-cast v5, Ljava/lang/String;

    .line 553
    .line 554
    :cond_3
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setDisplay(Landroid/view/View;Ljava/lang/String;)V

    .line 555
    .line 556
    .line 557
    return-void

    .line 558
    :pswitch_4
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 559
    .line 560
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 561
    .line 562
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 563
    .line 564
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 565
    .line 566
    .line 567
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setTextLength(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 568
    .line 569
    .line 570
    return-void

    .line 571
    :pswitch_5
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 572
    .line 573
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 574
    .line 575
    if-eqz p3, :cond_4

    .line 576
    .line 577
    check-cast p3, Ljava/lang/Double;

    .line 578
    .line 579
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 580
    .line 581
    .line 582
    move-result v2

    .line 583
    :cond_4
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setStrokeLinecap(Landroid/view/View;I)V

    .line 584
    .line 585
    .line 586
    return-void

    .line 587
    :pswitch_6
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 588
    .line 589
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 590
    .line 591
    if-eqz p3, :cond_5

    .line 592
    .line 593
    check-cast p3, Ljava/lang/Double;

    .line 594
    .line 595
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 596
    .line 597
    .line 598
    move-result v2

    .line 599
    :cond_5
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setClipRule(Landroid/view/View;I)V

    .line 600
    .line 601
    .line 602
    return-void

    .line 603
    :pswitch_7
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 604
    .line 605
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 606
    .line 607
    if-eqz p3, :cond_6

    .line 608
    .line 609
    move-object v5, p3

    .line 610
    check-cast v5, Ljava/lang/String;

    .line 611
    .line 612
    :cond_6
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setClipPath(Landroid/view/View;Ljava/lang/String;)V

    .line 613
    .line 614
    .line 615
    return-void

    .line 616
    :pswitch_8
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 617
    .line 618
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 619
    .line 620
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 621
    .line 622
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 623
    .line 624
    .line 625
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setInlineSize(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 626
    .line 627
    .line 628
    return-void

    .line 629
    :pswitch_9
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 630
    .line 631
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 632
    .line 633
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 634
    .line 635
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 636
    .line 637
    .line 638
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setStrokeDasharray(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 639
    .line 640
    .line 641
    return-void

    .line 642
    :pswitch_a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 643
    .line 644
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 645
    .line 646
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 647
    .line 648
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 649
    .line 650
    .line 651
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setFontSize(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 652
    .line 653
    .line 654
    return-void

    .line 655
    :pswitch_b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 656
    .line 657
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 658
    .line 659
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 660
    .line 661
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 662
    .line 663
    .line 664
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setBaselineShift(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 665
    .line 666
    .line 667
    return-void

    .line 668
    :pswitch_c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 669
    .line 670
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 671
    .line 672
    if-eqz p3, :cond_7

    .line 673
    .line 674
    move-object v5, p3

    .line 675
    check-cast v5, Ljava/lang/String;

    .line 676
    .line 677
    :cond_7
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setMarkerStart(Landroid/view/View;Ljava/lang/String;)V

    .line 678
    .line 679
    .line 680
    return-void

    .line 681
    :pswitch_d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 682
    .line 683
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 684
    .line 685
    if-eqz p3, :cond_8

    .line 686
    .line 687
    check-cast p3, Ljava/lang/Double;

    .line 688
    .line 689
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 690
    .line 691
    .line 692
    move-result v2

    .line 693
    :cond_8
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setVectorEffect(Landroid/view/View;I)V

    .line 694
    .line 695
    .line 696
    return-void

    .line 697
    :pswitch_e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 698
    .line 699
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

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
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 710
    .line 711
    .line 712
    return-void

    .line 713
    :pswitch_f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 714
    .line 715
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 716
    .line 717
    if-eqz p3, :cond_9

    .line 718
    .line 719
    check-cast p3, Ljava/lang/Double;

    .line 720
    .line 721
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 722
    .line 723
    .line 724
    move-result v0

    .line 725
    :cond_9
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setStrokeMiterlimit(Landroid/view/View;F)V

    .line 726
    .line 727
    .line 728
    return-void

    .line 729
    :pswitch_10
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 730
    .line 731
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 732
    .line 733
    if-eqz p3, :cond_a

    .line 734
    .line 735
    move-object v5, p3

    .line 736
    check-cast v5, Ljava/lang/String;

    .line 737
    .line 738
    :cond_a
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setName(Landroid/view/View;Ljava/lang/String;)V

    .line 739
    .line 740
    .line 741
    return-void

    .line 742
    :pswitch_11
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 743
    .line 744
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 745
    .line 746
    if-eqz p3, :cond_b

    .line 747
    .line 748
    move-object v5, p3

    .line 749
    check-cast v5, Ljava/lang/String;

    .line 750
    .line 751
    :cond_b
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setMask(Landroid/view/View;Ljava/lang/String;)V

    .line 752
    .line 753
    .line 754
    return-void

    .line 755
    :pswitch_12
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 756
    .line 757
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 758
    .line 759
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 760
    .line 761
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 762
    .line 763
    .line 764
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setFont(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 765
    .line 766
    .line 767
    return-void

    .line 768
    :pswitch_13
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 769
    .line 770
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 771
    .line 772
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 773
    .line 774
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 775
    .line 776
    .line 777
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setFill(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 778
    .line 779
    .line 780
    return-void

    .line 781
    :pswitch_14
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 782
    .line 783
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 784
    .line 785
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 786
    .line 787
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 788
    .line 789
    .line 790
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setDy(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 791
    .line 792
    .line 793
    return-void

    .line 794
    :pswitch_15
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 795
    .line 796
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 797
    .line 798
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 799
    .line 800
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 801
    .line 802
    .line 803
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setDx(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 804
    .line 805
    .line 806
    return-void

    .line 807
    :pswitch_16
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 808
    .line 809
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 810
    .line 811
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 812
    .line 813
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 814
    .line 815
    .line 816
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setY(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 817
    .line 818
    .line 819
    return-void

    .line 820
    :pswitch_17
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 821
    .line 822
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 823
    .line 824
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 825
    .line 826
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 827
    .line 828
    .line 829
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setX(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 830
    .line 831
    .line 832
    return-void

    .line 833
    :pswitch_18
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 834
    .line 835
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 836
    .line 837
    if-eqz p3, :cond_c

    .line 838
    .line 839
    check-cast p3, Ljava/lang/Double;

    .line 840
    .line 841
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 842
    .line 843
    .line 844
    move-result v0

    .line 845
    :cond_c
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setStrokeDashoffset(Landroid/view/View;F)V

    .line 846
    .line 847
    .line 848
    return-void

    .line 849
    :pswitch_19
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 850
    .line 851
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 852
    .line 853
    if-eqz p3, :cond_d

    .line 854
    .line 855
    check-cast p3, Ljava/lang/Double;

    .line 856
    .line 857
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 858
    .line 859
    .line 860
    move-result v4

    .line 861
    :cond_d
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setFillOpacity(Landroid/view/View;F)V

    .line 862
    .line 863
    .line 864
    return-void

    .line 865
    :pswitch_1a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 866
    .line 867
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 868
    .line 869
    if-eqz p3, :cond_e

    .line 870
    .line 871
    move-object v5, p3

    .line 872
    check-cast v5, Ljava/lang/String;

    .line 873
    .line 874
    :cond_e
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setPointerEvents(Landroid/view/View;Ljava/lang/String;)V

    .line 875
    .line 876
    .line 877
    return-void

    .line 878
    :pswitch_1b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 879
    .line 880
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 881
    .line 882
    if-eqz p3, :cond_f

    .line 883
    .line 884
    check-cast p3, Ljava/lang/Double;

    .line 885
    .line 886
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 887
    .line 888
    .line 889
    move-result v4

    .line 890
    :cond_f
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setStrokeOpacity(Landroid/view/View;F)V

    .line 891
    .line 892
    .line 893
    return-void

    .line 894
    :pswitch_1c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 895
    .line 896
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 897
    .line 898
    if-eqz p3, :cond_10

    .line 899
    .line 900
    check-cast p3, Ljava/lang/Double;

    .line 901
    .line 902
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 903
    .line 904
    .line 905
    move-result v1

    .line 906
    :cond_10
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setFillRule(Landroid/view/View;I)V

    .line 907
    .line 908
    .line 909
    return-void

    .line 910
    :pswitch_1d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 911
    .line 912
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 913
    .line 914
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 915
    .line 916
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 917
    .line 918
    .line 919
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setFontWeight(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 920
    .line 921
    .line 922
    return-void

    .line 923
    :pswitch_1e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 924
    .line 925
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 926
    .line 927
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 928
    .line 929
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 930
    .line 931
    .line 932
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setStroke(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 933
    .line 934
    .line 935
    return-void

    .line 936
    :pswitch_1f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 937
    .line 938
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 939
    .line 940
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 941
    .line 942
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 943
    .line 944
    .line 945
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setRotate(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 946
    .line 947
    .line 948
    return-void

    .line 949
    :pswitch_20
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 950
    .line 951
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 952
    .line 953
    if-eqz p3, :cond_11

    .line 954
    .line 955
    move-object v5, p3

    .line 956
    check-cast v5, Ljava/lang/String;

    .line 957
    .line 958
    :cond_11
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setMarkerMid(Landroid/view/View;Ljava/lang/String;)V

    .line 959
    .line 960
    .line 961
    return-void

    .line 962
    :pswitch_21
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 963
    .line 964
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 965
    .line 966
    if-eqz p3, :cond_12

    .line 967
    .line 968
    move-object v5, p3

    .line 969
    check-cast v5, Ljava/lang/String;

    .line 970
    .line 971
    :cond_12
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setMarkerEnd(Landroid/view/View;Ljava/lang/String;)V

    .line 972
    .line 973
    .line 974
    return-void

    .line 975
    :pswitch_22
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 976
    .line 977
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 978
    .line 979
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 980
    .line 981
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setPropList(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 982
    .line 983
    .line 984
    return-void

    .line 985
    :pswitch_23
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 986
    .line 987
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 988
    .line 989
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 990
    .line 991
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setMatrix(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 992
    .line 993
    .line 994
    return-void

    .line 995
    :pswitch_24
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 996
    .line 997
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 998
    .line 999
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 1000
    .line 1001
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 1002
    .line 1003
    .line 1004
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setVerticalAlign(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 1005
    .line 1006
    .line 1007
    return-void

    .line 1008
    :pswitch_25
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1009
    .line 1010
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 1011
    .line 1012
    if-eqz p3, :cond_13

    .line 1013
    .line 1014
    move-object v5, p3

    .line 1015
    check-cast v5, Ljava/lang/String;

    .line 1016
    .line 1017
    :cond_13
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setAlignmentBaseline(Landroid/view/View;Ljava/lang/String;)V

    .line 1018
    .line 1019
    .line 1020
    return-void

    .line 1021
    :pswitch_26
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1022
    .line 1023
    if-eqz p3, :cond_14

    .line 1024
    .line 1025
    check-cast p3, Ljava/lang/Double;

    .line 1026
    .line 1027
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 1028
    .line 1029
    .line 1030
    move-result v4

    .line 1031
    :cond_14
    invoke-virtual {p0, p1, v4}, Lcom/facebook/react/uimanager/BaseViewManager;->setOpacity(Landroid/view/View;F)V

    .line 1032
    .line 1033
    .line 1034
    return-void

    .line 1035
    :pswitch_27
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1036
    .line 1037
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 1038
    .line 1039
    if-eqz p3, :cond_15

    .line 1040
    .line 1041
    move-object v5, p3

    .line 1042
    check-cast v5, Ljava/lang/String;

    .line 1043
    .line 1044
    :cond_15
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setFilter(Landroid/view/View;Ljava/lang/String;)V

    .line 1045
    .line 1046
    .line 1047
    return-void

    .line 1048
    :pswitch_28
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1049
    .line 1050
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;

    .line 1051
    .line 1052
    if-eqz p3, :cond_16

    .line 1053
    .line 1054
    move-object v5, p3

    .line 1055
    check-cast v5, Ljava/lang/String;

    .line 1056
    .line 1057
    :cond_16
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGTextManagerInterface;->setLengthAdjust(Landroid/view/View;Ljava/lang/String;)V

    .line 1058
    .line 1059
    .line 1060
    return-void

    .line 1061
    :sswitch_data_0
    .sparse-switch
        -0x5f8de5eb -> :sswitch_28
        -0x4bf73488 -> :sswitch_27
        -0x4b8807f5 -> :sswitch_26
        -0x45d9a6b8 -> :sswitch_25
        -0x43f186d1 -> :sswitch_24
        -0x4072683f -> :sswitch_23
        -0x3b3da15f -> :sswitch_22
        -0x37a9a5bf -> :sswitch_21
        -0x37a98852 -> :sswitch_20
        -0x372522a5 -> :sswitch_1f
        -0x352a89c8 -> :sswitch_1e
        -0x2bc67c59 -> :sswitch_1d
        -0x2b7578e1 -> :sswitch_1c
        -0x18d3d54d -> :sswitch_1b
        -0x117e564a -> :sswitch_1a
        -0x3330ef8 -> :sswitch_19
        -0x2a83503 -> :sswitch_18
        0x78 -> :sswitch_17
        0x79 -> :sswitch_16
        0xc94 -> :sswitch_15
        0xc95 -> :sswitch_14
        0x2ff583 -> :sswitch_13
        0x300c4f -> :sswitch_12
        0x3306ec -> :sswitch_11
        0x337a8b -> :sswitch_10
        0x4b3162e -> :sswitch_f
        0x5a72f63 -> :sswitch_e
        0x63a48b4 -> :sswitch_d
        0xcf0d448 -> :sswitch_c
        0x1071b93d -> :sswitch_b
        0x15caa0f0 -> :sswitch_a
        0x17f096af -> :sswitch_9
        0x2e60023a -> :sswitch_8
        0x36b25395 -> :sswitch_7
        0x36b3866c -> :sswitch_6
        0x3d3f8e06 -> :sswitch_5
        0x619a1673 -> :sswitch_4
        0x63a518c2 -> :sswitch_3
        0x6ab59576 -> :sswitch_2
        0x6e2146f6 -> :sswitch_1
        0x72aeea6e -> :sswitch_0
    .end sparse-switch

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
    :pswitch_data_0
    .packed-switch 0x0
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
