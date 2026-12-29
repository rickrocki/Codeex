.class public Lcom/facebook/react/viewmanagers/RNSVGMaskManagerDelegate;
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
        "Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface<",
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
    const-string v0, "maskContentUnits"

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
    const/16 v3, 0x24

    .line 25
    .line 26
    goto/16 :goto_0

    .line 27
    .line 28
    :sswitch_1
    const-string v0, "strokeWidth"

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
    const/16 v3, 0x23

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
    const/16 v3, 0x22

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
    const/16 v3, 0x21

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
    const/16 v3, 0x20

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
    const/16 v3, 0x1f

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
    const/16 v3, 0x1e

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
    const/16 v3, 0x1d

    .line 109
    .line 110
    goto/16 :goto_0

    .line 111
    .line 112
    :sswitch_8
    const-string v0, "strokeDasharray"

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
    const/16 v3, 0x1c

    .line 121
    .line 122
    goto/16 :goto_0

    .line 123
    .line 124
    :sswitch_9
    const-string v0, "fontSize"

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
    const/16 v3, 0x1b

    .line 133
    .line 134
    goto/16 :goto_0

    .line 135
    .line 136
    :sswitch_a
    const-string v0, "maskType"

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
    const/16 v3, 0x1a

    .line 145
    .line 146
    goto/16 :goto_0

    .line 147
    .line 148
    :sswitch_b
    const-string v0, "markerStart"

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
    const/16 v3, 0x19

    .line 157
    .line 158
    goto/16 :goto_0

    .line 159
    .line 160
    :sswitch_c
    const-string v0, "width"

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
    const/16 v3, 0x18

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
    const/16 v3, 0x17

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
    const/16 v3, 0x16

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
    const/16 v3, 0x15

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
    const/16 v3, 0x14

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
    const/16 v3, 0x13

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
    const/16 v3, 0x12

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
    const/16 v3, 0x11

    .line 253
    .line 254
    goto/16 :goto_0

    .line 255
    .line 256
    :sswitch_14
    const-string v0, "y"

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
    const/16 v3, 0x10

    .line 265
    .line 266
    goto/16 :goto_0

    .line 267
    .line 268
    :sswitch_15
    const-string v0, "x"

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
    const/16 v3, 0xf

    .line 277
    .line 278
    goto/16 :goto_0

    .line 279
    .line 280
    :sswitch_16
    const-string v0, "strokeDashoffset"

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
    const/16 v3, 0xe

    .line 289
    .line 290
    goto/16 :goto_0

    .line 291
    .line 292
    :sswitch_17
    const-string v0, "fillOpacity"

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
    const/16 v3, 0xd

    .line 301
    .line 302
    goto/16 :goto_0

    .line 303
    .line 304
    :sswitch_18
    const-string v0, "maskUnits"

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
    const/16 v3, 0xc

    .line 313
    .line 314
    goto/16 :goto_0

    .line 315
    .line 316
    :sswitch_19
    const-string v0, "pointerEvents"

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
    const/16 v3, 0xb

    .line 325
    .line 326
    goto/16 :goto_0

    .line 327
    .line 328
    :sswitch_1a
    const-string v0, "strokeOpacity"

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
    const/16 v3, 0xa

    .line 337
    .line 338
    goto/16 :goto_0

    .line 339
    .line 340
    :sswitch_1b
    const-string v0, "fillRule"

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
    const/16 v3, 0x9

    .line 349
    .line 350
    goto :goto_0

    .line 351
    :sswitch_1c
    const-string v0, "fontWeight"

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
    const/16 v3, 0x8

    .line 360
    .line 361
    goto :goto_0

    .line 362
    :sswitch_1d
    const-string v0, "stroke"

    .line 363
    .line 364
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 365
    .line 366
    .line 367
    move-result v0

    .line 368
    if-eqz v0, :cond_0

    .line 369
    .line 370
    const/4 v3, 0x7

    .line 371
    goto :goto_0

    .line 372
    :sswitch_1e
    const-string v0, "markerMid"

    .line 373
    .line 374
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 375
    .line 376
    .line 377
    move-result v0

    .line 378
    if-eqz v0, :cond_0

    .line 379
    .line 380
    const/4 v3, 0x6

    .line 381
    goto :goto_0

    .line 382
    :sswitch_1f
    const-string v0, "markerEnd"

    .line 383
    .line 384
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 385
    .line 386
    .line 387
    move-result v0

    .line 388
    if-eqz v0, :cond_0

    .line 389
    .line 390
    const/4 v3, 0x5

    .line 391
    goto :goto_0

    .line 392
    :sswitch_20
    const-string v0, "propList"

    .line 393
    .line 394
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 395
    .line 396
    .line 397
    move-result v0

    .line 398
    if-eqz v0, :cond_0

    .line 399
    .line 400
    const/4 v3, 0x4

    .line 401
    goto :goto_0

    .line 402
    :sswitch_21
    const-string v0, "matrix"

    .line 403
    .line 404
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 405
    .line 406
    .line 407
    move-result v0

    .line 408
    if-eqz v0, :cond_0

    .line 409
    .line 410
    const/4 v3, 0x3

    .line 411
    goto :goto_0

    .line 412
    :sswitch_22
    const-string v0, "height"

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
    const/4 v3, 0x2

    .line 421
    goto :goto_0

    .line 422
    :sswitch_23
    const-string v0, "opacity"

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
    move v3, v1

    .line 431
    goto :goto_0

    .line 432
    :sswitch_24
    const-string v0, "filter"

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
    move v3, v2

    .line 441
    :cond_0
    :goto_0
    const/4 v0, 0x0

    .line 442
    const/high16 v4, 0x3f800000    # 1.0f

    .line 443
    .line 444
    const/4 v5, 0x0

    .line 445
    packed-switch v3, :pswitch_data_0

    .line 446
    .line 447
    .line 448
    invoke-super {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->setProperty(Landroid/view/View;Ljava/lang/String;Ljava/lang/Object;)V

    .line 449
    .line 450
    .line 451
    return-void

    .line 452
    :pswitch_0
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 453
    .line 454
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 455
    .line 456
    if-eqz p3, :cond_1

    .line 457
    .line 458
    check-cast p3, Ljava/lang/Double;

    .line 459
    .line 460
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 461
    .line 462
    .line 463
    move-result v2

    .line 464
    :cond_1
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setMaskContentUnits(Landroid/view/View;I)V

    .line 465
    .line 466
    .line 467
    return-void

    .line 468
    :pswitch_1
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 469
    .line 470
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 471
    .line 472
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 473
    .line 474
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 475
    .line 476
    .line 477
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setStrokeWidth(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 478
    .line 479
    .line 480
    return-void

    .line 481
    :pswitch_2
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 482
    .line 483
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 484
    .line 485
    if-eqz p3, :cond_2

    .line 486
    .line 487
    check-cast p3, Ljava/lang/Boolean;

    .line 488
    .line 489
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 490
    .line 491
    .line 492
    move-result v2

    .line 493
    :cond_2
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setResponsible(Landroid/view/View;Z)V

    .line 494
    .line 495
    .line 496
    return-void

    .line 497
    :pswitch_3
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 498
    .line 499
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 500
    .line 501
    if-eqz p3, :cond_3

    .line 502
    .line 503
    check-cast p3, Ljava/lang/Double;

    .line 504
    .line 505
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 506
    .line 507
    .line 508
    move-result v2

    .line 509
    :cond_3
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setStrokeLinejoin(Landroid/view/View;I)V

    .line 510
    .line 511
    .line 512
    return-void

    .line 513
    :pswitch_4
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 514
    .line 515
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 516
    .line 517
    if-eqz p3, :cond_4

    .line 518
    .line 519
    move-object v5, p3

    .line 520
    check-cast v5, Ljava/lang/String;

    .line 521
    .line 522
    :cond_4
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setDisplay(Landroid/view/View;Ljava/lang/String;)V

    .line 523
    .line 524
    .line 525
    return-void

    .line 526
    :pswitch_5
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 527
    .line 528
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 529
    .line 530
    if-eqz p3, :cond_5

    .line 531
    .line 532
    check-cast p3, Ljava/lang/Double;

    .line 533
    .line 534
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 535
    .line 536
    .line 537
    move-result v2

    .line 538
    :cond_5
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setStrokeLinecap(Landroid/view/View;I)V

    .line 539
    .line 540
    .line 541
    return-void

    .line 542
    :pswitch_6
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 543
    .line 544
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 545
    .line 546
    if-eqz p3, :cond_6

    .line 547
    .line 548
    check-cast p3, Ljava/lang/Double;

    .line 549
    .line 550
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 551
    .line 552
    .line 553
    move-result v2

    .line 554
    :cond_6
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setClipRule(Landroid/view/View;I)V

    .line 555
    .line 556
    .line 557
    return-void

    .line 558
    :pswitch_7
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 559
    .line 560
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 561
    .line 562
    if-eqz p3, :cond_7

    .line 563
    .line 564
    move-object v5, p3

    .line 565
    check-cast v5, Ljava/lang/String;

    .line 566
    .line 567
    :cond_7
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setClipPath(Landroid/view/View;Ljava/lang/String;)V

    .line 568
    .line 569
    .line 570
    return-void

    .line 571
    :pswitch_8
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 572
    .line 573
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 574
    .line 575
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 576
    .line 577
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 578
    .line 579
    .line 580
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setStrokeDasharray(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 581
    .line 582
    .line 583
    return-void

    .line 584
    :pswitch_9
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 585
    .line 586
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 587
    .line 588
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 589
    .line 590
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 591
    .line 592
    .line 593
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setFontSize(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 594
    .line 595
    .line 596
    return-void

    .line 597
    :pswitch_a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 598
    .line 599
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 600
    .line 601
    if-eqz p3, :cond_8

    .line 602
    .line 603
    check-cast p3, Ljava/lang/Double;

    .line 604
    .line 605
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 606
    .line 607
    .line 608
    move-result v2

    .line 609
    :cond_8
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setMaskType(Landroid/view/View;I)V

    .line 610
    .line 611
    .line 612
    return-void

    .line 613
    :pswitch_b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 614
    .line 615
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 616
    .line 617
    if-eqz p3, :cond_9

    .line 618
    .line 619
    move-object v5, p3

    .line 620
    check-cast v5, Ljava/lang/String;

    .line 621
    .line 622
    :cond_9
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setMarkerStart(Landroid/view/View;Ljava/lang/String;)V

    .line 623
    .line 624
    .line 625
    return-void

    .line 626
    :pswitch_c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 627
    .line 628
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 629
    .line 630
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 631
    .line 632
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 633
    .line 634
    .line 635
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setWidth(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 636
    .line 637
    .line 638
    return-void

    .line 639
    :pswitch_d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 640
    .line 641
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 642
    .line 643
    if-eqz p3, :cond_a

    .line 644
    .line 645
    check-cast p3, Ljava/lang/Double;

    .line 646
    .line 647
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 648
    .line 649
    .line 650
    move-result v2

    .line 651
    :cond_a
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setVectorEffect(Landroid/view/View;I)V

    .line 652
    .line 653
    .line 654
    return-void

    .line 655
    :pswitch_e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 656
    .line 657
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 658
    .line 659
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 660
    .line 661
    .line 662
    move-result-object p2

    .line 663
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 664
    .line 665
    .line 666
    move-result-object p2

    .line 667
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 668
    .line 669
    .line 670
    return-void

    .line 671
    :pswitch_f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 672
    .line 673
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 674
    .line 675
    if-eqz p3, :cond_b

    .line 676
    .line 677
    check-cast p3, Ljava/lang/Double;

    .line 678
    .line 679
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 680
    .line 681
    .line 682
    move-result v0

    .line 683
    :cond_b
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setStrokeMiterlimit(Landroid/view/View;F)V

    .line 684
    .line 685
    .line 686
    return-void

    .line 687
    :pswitch_10
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 688
    .line 689
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 690
    .line 691
    if-eqz p3, :cond_c

    .line 692
    .line 693
    move-object v5, p3

    .line 694
    check-cast v5, Ljava/lang/String;

    .line 695
    .line 696
    :cond_c
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setName(Landroid/view/View;Ljava/lang/String;)V

    .line 697
    .line 698
    .line 699
    return-void

    .line 700
    :pswitch_11
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 701
    .line 702
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 703
    .line 704
    if-eqz p3, :cond_d

    .line 705
    .line 706
    move-object v5, p3

    .line 707
    check-cast v5, Ljava/lang/String;

    .line 708
    .line 709
    :cond_d
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setMask(Landroid/view/View;Ljava/lang/String;)V

    .line 710
    .line 711
    .line 712
    return-void

    .line 713
    :pswitch_12
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 714
    .line 715
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 716
    .line 717
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 718
    .line 719
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 720
    .line 721
    .line 722
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setFont(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 723
    .line 724
    .line 725
    return-void

    .line 726
    :pswitch_13
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 727
    .line 728
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 729
    .line 730
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 731
    .line 732
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 733
    .line 734
    .line 735
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setFill(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 736
    .line 737
    .line 738
    return-void

    .line 739
    :pswitch_14
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 740
    .line 741
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 742
    .line 743
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 744
    .line 745
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 746
    .line 747
    .line 748
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setY(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 749
    .line 750
    .line 751
    return-void

    .line 752
    :pswitch_15
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 753
    .line 754
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 755
    .line 756
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 757
    .line 758
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 759
    .line 760
    .line 761
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setX(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 762
    .line 763
    .line 764
    return-void

    .line 765
    :pswitch_16
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 766
    .line 767
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 768
    .line 769
    if-eqz p3, :cond_e

    .line 770
    .line 771
    check-cast p3, Ljava/lang/Double;

    .line 772
    .line 773
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 774
    .line 775
    .line 776
    move-result v0

    .line 777
    :cond_e
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setStrokeDashoffset(Landroid/view/View;F)V

    .line 778
    .line 779
    .line 780
    return-void

    .line 781
    :pswitch_17
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 782
    .line 783
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 784
    .line 785
    if-eqz p3, :cond_f

    .line 786
    .line 787
    check-cast p3, Ljava/lang/Double;

    .line 788
    .line 789
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 790
    .line 791
    .line 792
    move-result v4

    .line 793
    :cond_f
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setFillOpacity(Landroid/view/View;F)V

    .line 794
    .line 795
    .line 796
    return-void

    .line 797
    :pswitch_18
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 798
    .line 799
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 800
    .line 801
    if-eqz p3, :cond_10

    .line 802
    .line 803
    check-cast p3, Ljava/lang/Double;

    .line 804
    .line 805
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 806
    .line 807
    .line 808
    move-result v2

    .line 809
    :cond_10
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setMaskUnits(Landroid/view/View;I)V

    .line 810
    .line 811
    .line 812
    return-void

    .line 813
    :pswitch_19
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 814
    .line 815
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 816
    .line 817
    if-eqz p3, :cond_11

    .line 818
    .line 819
    move-object v5, p3

    .line 820
    check-cast v5, Ljava/lang/String;

    .line 821
    .line 822
    :cond_11
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setPointerEvents(Landroid/view/View;Ljava/lang/String;)V

    .line 823
    .line 824
    .line 825
    return-void

    .line 826
    :pswitch_1a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 827
    .line 828
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 829
    .line 830
    if-eqz p3, :cond_12

    .line 831
    .line 832
    check-cast p3, Ljava/lang/Double;

    .line 833
    .line 834
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 835
    .line 836
    .line 837
    move-result v4

    .line 838
    :cond_12
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setStrokeOpacity(Landroid/view/View;F)V

    .line 839
    .line 840
    .line 841
    return-void

    .line 842
    :pswitch_1b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 843
    .line 844
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 845
    .line 846
    if-eqz p3, :cond_13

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
    :cond_13
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setFillRule(Landroid/view/View;I)V

    .line 855
    .line 856
    .line 857
    return-void

    .line 858
    :pswitch_1c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 859
    .line 860
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 861
    .line 862
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 863
    .line 864
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 865
    .line 866
    .line 867
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setFontWeight(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 868
    .line 869
    .line 870
    return-void

    .line 871
    :pswitch_1d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 872
    .line 873
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 874
    .line 875
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 876
    .line 877
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 878
    .line 879
    .line 880
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setStroke(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 881
    .line 882
    .line 883
    return-void

    .line 884
    :pswitch_1e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 885
    .line 886
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 887
    .line 888
    if-eqz p3, :cond_14

    .line 889
    .line 890
    move-object v5, p3

    .line 891
    check-cast v5, Ljava/lang/String;

    .line 892
    .line 893
    :cond_14
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setMarkerMid(Landroid/view/View;Ljava/lang/String;)V

    .line 894
    .line 895
    .line 896
    return-void

    .line 897
    :pswitch_1f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 898
    .line 899
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 900
    .line 901
    if-eqz p3, :cond_15

    .line 902
    .line 903
    move-object v5, p3

    .line 904
    check-cast v5, Ljava/lang/String;

    .line 905
    .line 906
    :cond_15
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setMarkerEnd(Landroid/view/View;Ljava/lang/String;)V

    .line 907
    .line 908
    .line 909
    return-void

    .line 910
    :pswitch_20
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 911
    .line 912
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 913
    .line 914
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 915
    .line 916
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setPropList(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 917
    .line 918
    .line 919
    return-void

    .line 920
    :pswitch_21
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 921
    .line 922
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 923
    .line 924
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 925
    .line 926
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setMatrix(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 927
    .line 928
    .line 929
    return-void

    .line 930
    :pswitch_22
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 931
    .line 932
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 933
    .line 934
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 935
    .line 936
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 937
    .line 938
    .line 939
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setHeight(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 940
    .line 941
    .line 942
    return-void

    .line 943
    :pswitch_23
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 944
    .line 945
    if-eqz p3, :cond_16

    .line 946
    .line 947
    check-cast p3, Ljava/lang/Double;

    .line 948
    .line 949
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 950
    .line 951
    .line 952
    move-result v4

    .line 953
    :cond_16
    invoke-virtual {p0, p1, v4}, Lcom/facebook/react/uimanager/BaseViewManager;->setOpacity(Landroid/view/View;F)V

    .line 954
    .line 955
    .line 956
    return-void

    .line 957
    :pswitch_24
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 958
    .line 959
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;

    .line 960
    .line 961
    if-eqz p3, :cond_17

    .line 962
    .line 963
    move-object v5, p3

    .line 964
    check-cast v5, Ljava/lang/String;

    .line 965
    .line 966
    :cond_17
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGMaskManagerInterface;->setFilter(Landroid/view/View;Ljava/lang/String;)V

    .line 967
    .line 968
    .line 969
    return-void

    .line 970
    nop

    .line 971
    :sswitch_data_0
    .sparse-switch
        -0x4bf73488 -> :sswitch_24
        -0x4b8807f5 -> :sswitch_23
        -0x48c76ed9 -> :sswitch_22
        -0x4072683f -> :sswitch_21
        -0x3b3da15f -> :sswitch_20
        -0x37a9a5bf -> :sswitch_1f
        -0x37a98852 -> :sswitch_1e
        -0x352a89c8 -> :sswitch_1d
        -0x2bc67c59 -> :sswitch_1c
        -0x2b7578e1 -> :sswitch_1b
        -0x18d3d54d -> :sswitch_1a
        -0x117e564a -> :sswitch_19
        -0x3a62c1d -> :sswitch_18
        -0x3330ef8 -> :sswitch_17
        -0x2a83503 -> :sswitch_16
        0x78 -> :sswitch_15
        0x79 -> :sswitch_14
        0x2ff583 -> :sswitch_13
        0x300c4f -> :sswitch_12
        0x3306ec -> :sswitch_11
        0x337a8b -> :sswitch_10
        0x4b3162e -> :sswitch_f
        0x5a72f63 -> :sswitch_e
        0x63a48b4 -> :sswitch_d
        0x6be2dc6 -> :sswitch_c
        0xcf0d448 -> :sswitch_b
        0x1065b446 -> :sswitch_a
        0x15caa0f0 -> :sswitch_9
        0x17f096af -> :sswitch_8
        0x36b25395 -> :sswitch_7
        0x36b3866c -> :sswitch_6
        0x3d3f8e06 -> :sswitch_5
        0x63a518c2 -> :sswitch_4
        0x6ab59576 -> :sswitch_3
        0x6e2146f6 -> :sswitch_2
        0x72aeea6e -> :sswitch_1
        0x79746f82 -> :sswitch_0
    .end sparse-switch

    .line 972
    .line 973
    .line 974
    .line 975
    .line 976
    .line 977
    .line 978
    .line 979
    .line 980
    .line 981
    .line 982
    .line 983
    .line 984
    .line 985
    .line 986
    .line 987
    .line 988
    .line 989
    .line 990
    .line 991
    .line 992
    .line 993
    .line 994
    .line 995
    .line 996
    .line 997
    .line 998
    .line 999
    .line 1000
    .line 1001
    .line 1002
    .line 1003
    .line 1004
    .line 1005
    .line 1006
    .line 1007
    .line 1008
    .line 1009
    .line 1010
    .line 1011
    .line 1012
    .line 1013
    .line 1014
    .line 1015
    .line 1016
    .line 1017
    .line 1018
    .line 1019
    .line 1020
    .line 1021
    .line 1022
    .line 1023
    .line 1024
    .line 1025
    .line 1026
    .line 1027
    .line 1028
    .line 1029
    .line 1030
    .line 1031
    .line 1032
    .line 1033
    .line 1034
    .line 1035
    .line 1036
    .line 1037
    .line 1038
    .line 1039
    .line 1040
    .line 1041
    .line 1042
    .line 1043
    .line 1044
    .line 1045
    .line 1046
    .line 1047
    .line 1048
    .line 1049
    .line 1050
    .line 1051
    .line 1052
    .line 1053
    .line 1054
    .line 1055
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
    .line 1118
    .line 1119
    .line 1120
    .line 1121
    :pswitch_data_0
    .packed-switch 0x0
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
