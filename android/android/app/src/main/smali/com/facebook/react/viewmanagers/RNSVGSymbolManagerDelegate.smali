.class public Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerDelegate;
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
        "Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface<",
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
    const/16 v3, 0x23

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
    const/16 v3, 0x22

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
    const/16 v3, 0x21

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
    const/16 v3, 0x20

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
    const/16 v3, 0x1f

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
    const/16 v3, 0x1e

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
    const/16 v3, 0x1d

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
    const/16 v3, 0x1c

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
    const/16 v3, 0x1b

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
    const/16 v3, 0x1a

    .line 133
    .line 134
    goto/16 :goto_0

    .line 135
    .line 136
    :sswitch_a
    const-string v0, "vbWidth"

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
    const/16 v3, 0x19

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
    const/16 v3, 0x18

    .line 157
    .line 158
    goto/16 :goto_0

    .line 159
    .line 160
    :sswitch_c
    const-string v0, "vectorEffect"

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
    const/16 v3, 0x17

    .line 169
    .line 170
    goto/16 :goto_0

    .line 171
    .line 172
    :sswitch_d
    const-string v0, "color"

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
    const/16 v3, 0x16

    .line 181
    .line 182
    goto/16 :goto_0

    .line 183
    .line 184
    :sswitch_e
    const-string v0, "align"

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
    const/16 v3, 0x15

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
    const/16 v3, 0x14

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
    const/16 v3, 0x13

    .line 217
    .line 218
    goto/16 :goto_0

    .line 219
    .line 220
    :sswitch_11
    const-string v0, "minY"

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
    const/16 v3, 0x12

    .line 229
    .line 230
    goto/16 :goto_0

    .line 231
    .line 232
    :sswitch_12
    const-string v0, "minX"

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
    const/16 v3, 0x11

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
    const/16 v3, 0x10

    .line 253
    .line 254
    goto/16 :goto_0

    .line 255
    .line 256
    :sswitch_14
    const-string v0, "font"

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
    const/16 v3, 0xf

    .line 265
    .line 266
    goto/16 :goto_0

    .line 267
    .line 268
    :sswitch_15
    const-string v0, "fill"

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
    const/16 v3, 0xe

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
    const/16 v3, 0xd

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
    const/16 v3, 0xc

    .line 301
    .line 302
    goto/16 :goto_0

    .line 303
    .line 304
    :sswitch_18
    const-string v0, "pointerEvents"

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
    const/16 v3, 0xb

    .line 313
    .line 314
    goto/16 :goto_0

    .line 315
    .line 316
    :sswitch_19
    const-string v0, "strokeOpacity"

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
    const/16 v3, 0xa

    .line 325
    .line 326
    goto/16 :goto_0

    .line 327
    .line 328
    :sswitch_1a
    const-string v0, "fillRule"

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
    const/16 v3, 0x9

    .line 337
    .line 338
    goto :goto_0

    .line 339
    :sswitch_1b
    const-string v0, "fontWeight"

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
    const/16 v3, 0x8

    .line 348
    .line 349
    goto :goto_0

    .line 350
    :sswitch_1c
    const-string v0, "stroke"

    .line 351
    .line 352
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 353
    .line 354
    .line 355
    move-result v0

    .line 356
    if-eqz v0, :cond_0

    .line 357
    .line 358
    const/4 v3, 0x7

    .line 359
    goto :goto_0

    .line 360
    :sswitch_1d
    const-string v0, "markerMid"

    .line 361
    .line 362
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 363
    .line 364
    .line 365
    move-result v0

    .line 366
    if-eqz v0, :cond_0

    .line 367
    .line 368
    const/4 v3, 0x6

    .line 369
    goto :goto_0

    .line 370
    :sswitch_1e
    const-string v0, "markerEnd"

    .line 371
    .line 372
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 373
    .line 374
    .line 375
    move-result v0

    .line 376
    if-eqz v0, :cond_0

    .line 377
    .line 378
    const/4 v3, 0x5

    .line 379
    goto :goto_0

    .line 380
    :sswitch_1f
    const-string v0, "propList"

    .line 381
    .line 382
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 383
    .line 384
    .line 385
    move-result v0

    .line 386
    if-eqz v0, :cond_0

    .line 387
    .line 388
    const/4 v3, 0x4

    .line 389
    goto :goto_0

    .line 390
    :sswitch_20
    const-string v0, "matrix"

    .line 391
    .line 392
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 393
    .line 394
    .line 395
    move-result v0

    .line 396
    if-eqz v0, :cond_0

    .line 397
    .line 398
    const/4 v3, 0x3

    .line 399
    goto :goto_0

    .line 400
    :sswitch_21
    const-string v0, "opacity"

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
    const/4 v3, 0x2

    .line 409
    goto :goto_0

    .line 410
    :sswitch_22
    const-string v0, "filter"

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
    move v3, v1

    .line 419
    goto :goto_0

    .line 420
    :sswitch_23
    const-string v0, "vbHeight"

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
    move v3, v2

    .line 429
    :cond_0
    :goto_0
    const/high16 v0, 0x3f800000    # 1.0f

    .line 430
    .line 431
    const/4 v4, 0x0

    .line 432
    const/4 v5, 0x0

    .line 433
    packed-switch v3, :pswitch_data_0

    .line 434
    .line 435
    .line 436
    invoke-super {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->setProperty(Landroid/view/View;Ljava/lang/String;Ljava/lang/Object;)V

    .line 437
    .line 438
    .line 439
    return-void

    .line 440
    :pswitch_0
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 441
    .line 442
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 443
    .line 444
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 445
    .line 446
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 447
    .line 448
    .line 449
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setStrokeWidth(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 450
    .line 451
    .line 452
    return-void

    .line 453
    :pswitch_1
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 454
    .line 455
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 456
    .line 457
    if-eqz p3, :cond_1

    .line 458
    .line 459
    check-cast p3, Ljava/lang/Double;

    .line 460
    .line 461
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 462
    .line 463
    .line 464
    move-result v2

    .line 465
    :cond_1
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setMeetOrSlice(Landroid/view/View;I)V

    .line 466
    .line 467
    .line 468
    return-void

    .line 469
    :pswitch_2
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 470
    .line 471
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 472
    .line 473
    if-eqz p3, :cond_2

    .line 474
    .line 475
    check-cast p3, Ljava/lang/Boolean;

    .line 476
    .line 477
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 478
    .line 479
    .line 480
    move-result v2

    .line 481
    :cond_2
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setResponsible(Landroid/view/View;Z)V

    .line 482
    .line 483
    .line 484
    return-void

    .line 485
    :pswitch_3
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 486
    .line 487
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 488
    .line 489
    if-eqz p3, :cond_3

    .line 490
    .line 491
    check-cast p3, Ljava/lang/Double;

    .line 492
    .line 493
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 494
    .line 495
    .line 496
    move-result v2

    .line 497
    :cond_3
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setStrokeLinejoin(Landroid/view/View;I)V

    .line 498
    .line 499
    .line 500
    return-void

    .line 501
    :pswitch_4
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 502
    .line 503
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 504
    .line 505
    if-eqz p3, :cond_4

    .line 506
    .line 507
    move-object v5, p3

    .line 508
    check-cast v5, Ljava/lang/String;

    .line 509
    .line 510
    :cond_4
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setDisplay(Landroid/view/View;Ljava/lang/String;)V

    .line 511
    .line 512
    .line 513
    return-void

    .line 514
    :pswitch_5
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 515
    .line 516
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 517
    .line 518
    if-eqz p3, :cond_5

    .line 519
    .line 520
    check-cast p3, Ljava/lang/Double;

    .line 521
    .line 522
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 523
    .line 524
    .line 525
    move-result v2

    .line 526
    :cond_5
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setStrokeLinecap(Landroid/view/View;I)V

    .line 527
    .line 528
    .line 529
    return-void

    .line 530
    :pswitch_6
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 531
    .line 532
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 533
    .line 534
    if-eqz p3, :cond_6

    .line 535
    .line 536
    check-cast p3, Ljava/lang/Double;

    .line 537
    .line 538
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 539
    .line 540
    .line 541
    move-result v2

    .line 542
    :cond_6
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setClipRule(Landroid/view/View;I)V

    .line 543
    .line 544
    .line 545
    return-void

    .line 546
    :pswitch_7
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 547
    .line 548
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 549
    .line 550
    if-eqz p3, :cond_7

    .line 551
    .line 552
    move-object v5, p3

    .line 553
    check-cast v5, Ljava/lang/String;

    .line 554
    .line 555
    :cond_7
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setClipPath(Landroid/view/View;Ljava/lang/String;)V

    .line 556
    .line 557
    .line 558
    return-void

    .line 559
    :pswitch_8
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 560
    .line 561
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 562
    .line 563
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 564
    .line 565
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 566
    .line 567
    .line 568
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setStrokeDasharray(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 569
    .line 570
    .line 571
    return-void

    .line 572
    :pswitch_9
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 573
    .line 574
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 575
    .line 576
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 577
    .line 578
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 579
    .line 580
    .line 581
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setFontSize(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 582
    .line 583
    .line 584
    return-void

    .line 585
    :pswitch_a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 586
    .line 587
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 588
    .line 589
    if-eqz p3, :cond_8

    .line 590
    .line 591
    check-cast p3, Ljava/lang/Double;

    .line 592
    .line 593
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 594
    .line 595
    .line 596
    move-result v4

    .line 597
    :cond_8
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setVbWidth(Landroid/view/View;F)V

    .line 598
    .line 599
    .line 600
    return-void

    .line 601
    :pswitch_b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 602
    .line 603
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 604
    .line 605
    if-eqz p3, :cond_9

    .line 606
    .line 607
    move-object v5, p3

    .line 608
    check-cast v5, Ljava/lang/String;

    .line 609
    .line 610
    :cond_9
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setMarkerStart(Landroid/view/View;Ljava/lang/String;)V

    .line 611
    .line 612
    .line 613
    return-void

    .line 614
    :pswitch_c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 615
    .line 616
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 617
    .line 618
    if-eqz p3, :cond_a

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
    :cond_a
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setVectorEffect(Landroid/view/View;I)V

    .line 627
    .line 628
    .line 629
    return-void

    .line 630
    :pswitch_d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 631
    .line 632
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 633
    .line 634
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 635
    .line 636
    .line 637
    move-result-object p2

    .line 638
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 639
    .line 640
    .line 641
    move-result-object p2

    .line 642
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 643
    .line 644
    .line 645
    return-void

    .line 646
    :pswitch_e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 647
    .line 648
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 649
    .line 650
    if-eqz p3, :cond_b

    .line 651
    .line 652
    move-object v5, p3

    .line 653
    check-cast v5, Ljava/lang/String;

    .line 654
    .line 655
    :cond_b
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setAlign(Landroid/view/View;Ljava/lang/String;)V

    .line 656
    .line 657
    .line 658
    return-void

    .line 659
    :pswitch_f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 660
    .line 661
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 662
    .line 663
    if-eqz p3, :cond_c

    .line 664
    .line 665
    check-cast p3, Ljava/lang/Double;

    .line 666
    .line 667
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 668
    .line 669
    .line 670
    move-result v4

    .line 671
    :cond_c
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setStrokeMiterlimit(Landroid/view/View;F)V

    .line 672
    .line 673
    .line 674
    return-void

    .line 675
    :pswitch_10
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 676
    .line 677
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 678
    .line 679
    if-eqz p3, :cond_d

    .line 680
    .line 681
    move-object v5, p3

    .line 682
    check-cast v5, Ljava/lang/String;

    .line 683
    .line 684
    :cond_d
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setName(Landroid/view/View;Ljava/lang/String;)V

    .line 685
    .line 686
    .line 687
    return-void

    .line 688
    :pswitch_11
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 689
    .line 690
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 691
    .line 692
    if-eqz p3, :cond_e

    .line 693
    .line 694
    check-cast p3, Ljava/lang/Double;

    .line 695
    .line 696
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 697
    .line 698
    .line 699
    move-result v4

    .line 700
    :cond_e
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setMinY(Landroid/view/View;F)V

    .line 701
    .line 702
    .line 703
    return-void

    .line 704
    :pswitch_12
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 705
    .line 706
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 707
    .line 708
    if-eqz p3, :cond_f

    .line 709
    .line 710
    check-cast p3, Ljava/lang/Double;

    .line 711
    .line 712
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 713
    .line 714
    .line 715
    move-result v4

    .line 716
    :cond_f
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setMinX(Landroid/view/View;F)V

    .line 717
    .line 718
    .line 719
    return-void

    .line 720
    :pswitch_13
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 721
    .line 722
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 723
    .line 724
    if-eqz p3, :cond_10

    .line 725
    .line 726
    move-object v5, p3

    .line 727
    check-cast v5, Ljava/lang/String;

    .line 728
    .line 729
    :cond_10
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setMask(Landroid/view/View;Ljava/lang/String;)V

    .line 730
    .line 731
    .line 732
    return-void

    .line 733
    :pswitch_14
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 734
    .line 735
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 736
    .line 737
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 738
    .line 739
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 740
    .line 741
    .line 742
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setFont(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 743
    .line 744
    .line 745
    return-void

    .line 746
    :pswitch_15
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 747
    .line 748
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 749
    .line 750
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 751
    .line 752
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 753
    .line 754
    .line 755
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setFill(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 756
    .line 757
    .line 758
    return-void

    .line 759
    :pswitch_16
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 760
    .line 761
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 762
    .line 763
    if-eqz p3, :cond_11

    .line 764
    .line 765
    check-cast p3, Ljava/lang/Double;

    .line 766
    .line 767
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 768
    .line 769
    .line 770
    move-result v4

    .line 771
    :cond_11
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setStrokeDashoffset(Landroid/view/View;F)V

    .line 772
    .line 773
    .line 774
    return-void

    .line 775
    :pswitch_17
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 776
    .line 777
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 778
    .line 779
    if-eqz p3, :cond_12

    .line 780
    .line 781
    check-cast p3, Ljava/lang/Double;

    .line 782
    .line 783
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 784
    .line 785
    .line 786
    move-result v0

    .line 787
    :cond_12
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setFillOpacity(Landroid/view/View;F)V

    .line 788
    .line 789
    .line 790
    return-void

    .line 791
    :pswitch_18
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 792
    .line 793
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 794
    .line 795
    if-eqz p3, :cond_13

    .line 796
    .line 797
    move-object v5, p3

    .line 798
    check-cast v5, Ljava/lang/String;

    .line 799
    .line 800
    :cond_13
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setPointerEvents(Landroid/view/View;Ljava/lang/String;)V

    .line 801
    .line 802
    .line 803
    return-void

    .line 804
    :pswitch_19
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 805
    .line 806
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 807
    .line 808
    if-eqz p3, :cond_14

    .line 809
    .line 810
    check-cast p3, Ljava/lang/Double;

    .line 811
    .line 812
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 813
    .line 814
    .line 815
    move-result v0

    .line 816
    :cond_14
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setStrokeOpacity(Landroid/view/View;F)V

    .line 817
    .line 818
    .line 819
    return-void

    .line 820
    :pswitch_1a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 821
    .line 822
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 823
    .line 824
    if-eqz p3, :cond_15

    .line 825
    .line 826
    check-cast p3, Ljava/lang/Double;

    .line 827
    .line 828
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 829
    .line 830
    .line 831
    move-result v1

    .line 832
    :cond_15
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setFillRule(Landroid/view/View;I)V

    .line 833
    .line 834
    .line 835
    return-void

    .line 836
    :pswitch_1b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 837
    .line 838
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 839
    .line 840
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 841
    .line 842
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 843
    .line 844
    .line 845
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setFontWeight(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 846
    .line 847
    .line 848
    return-void

    .line 849
    :pswitch_1c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 850
    .line 851
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 852
    .line 853
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 854
    .line 855
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 856
    .line 857
    .line 858
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setStroke(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 859
    .line 860
    .line 861
    return-void

    .line 862
    :pswitch_1d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 863
    .line 864
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 865
    .line 866
    if-eqz p3, :cond_16

    .line 867
    .line 868
    move-object v5, p3

    .line 869
    check-cast v5, Ljava/lang/String;

    .line 870
    .line 871
    :cond_16
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setMarkerMid(Landroid/view/View;Ljava/lang/String;)V

    .line 872
    .line 873
    .line 874
    return-void

    .line 875
    :pswitch_1e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 876
    .line 877
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 878
    .line 879
    if-eqz p3, :cond_17

    .line 880
    .line 881
    move-object v5, p3

    .line 882
    check-cast v5, Ljava/lang/String;

    .line 883
    .line 884
    :cond_17
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setMarkerEnd(Landroid/view/View;Ljava/lang/String;)V

    .line 885
    .line 886
    .line 887
    return-void

    .line 888
    :pswitch_1f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 889
    .line 890
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 891
    .line 892
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 893
    .line 894
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setPropList(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 895
    .line 896
    .line 897
    return-void

    .line 898
    :pswitch_20
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 899
    .line 900
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 901
    .line 902
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 903
    .line 904
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setMatrix(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 905
    .line 906
    .line 907
    return-void

    .line 908
    :pswitch_21
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 909
    .line 910
    if-eqz p3, :cond_18

    .line 911
    .line 912
    check-cast p3, Ljava/lang/Double;

    .line 913
    .line 914
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 915
    .line 916
    .line 917
    move-result v0

    .line 918
    :cond_18
    invoke-virtual {p0, p1, v0}, Lcom/facebook/react/uimanager/BaseViewManager;->setOpacity(Landroid/view/View;F)V

    .line 919
    .line 920
    .line 921
    return-void

    .line 922
    :pswitch_22
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 923
    .line 924
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 925
    .line 926
    if-eqz p3, :cond_19

    .line 927
    .line 928
    move-object v5, p3

    .line 929
    check-cast v5, Ljava/lang/String;

    .line 930
    .line 931
    :cond_19
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setFilter(Landroid/view/View;Ljava/lang/String;)V

    .line 932
    .line 933
    .line 934
    return-void

    .line 935
    :pswitch_23
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 936
    .line 937
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;

    .line 938
    .line 939
    if-eqz p3, :cond_1a

    .line 940
    .line 941
    check-cast p3, Ljava/lang/Double;

    .line 942
    .line 943
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 944
    .line 945
    .line 946
    move-result v4

    .line 947
    :cond_1a
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNSVGSymbolManagerInterface;->setVbHeight(Landroid/view/View;F)V

    .line 948
    .line 949
    .line 950
    return-void

    .line 951
    :sswitch_data_0
    .sparse-switch
        -0x5d75250d -> :sswitch_23
        -0x4bf73488 -> :sswitch_22
        -0x4b8807f5 -> :sswitch_21
        -0x4072683f -> :sswitch_20
        -0x3b3da15f -> :sswitch_1f
        -0x37a9a5bf -> :sswitch_1e
        -0x37a98852 -> :sswitch_1d
        -0x352a89c8 -> :sswitch_1c
        -0x2bc67c59 -> :sswitch_1b
        -0x2b7578e1 -> :sswitch_1a
        -0x18d3d54d -> :sswitch_19
        -0x117e564a -> :sswitch_18
        -0x3330ef8 -> :sswitch_17
        -0x2a83503 -> :sswitch_16
        0x2ff583 -> :sswitch_15
        0x300c4f -> :sswitch_14
        0x3306ec -> :sswitch_13
        0x332446 -> :sswitch_12
        0x332447 -> :sswitch_11
        0x337a8b -> :sswitch_10
        0x4b3162e -> :sswitch_f
        0x5899705 -> :sswitch_e
        0x5a72f63 -> :sswitch_d
        0x63a48b4 -> :sswitch_c
        0xcf0d448 -> :sswitch_b
        0xe557a7a -> :sswitch_a
        0x15caa0f0 -> :sswitch_9
        0x17f096af -> :sswitch_8
        0x36b25395 -> :sswitch_7
        0x36b3866c -> :sswitch_6
        0x3d3f8e06 -> :sswitch_5
        0x63a518c2 -> :sswitch_4
        0x6ab59576 -> :sswitch_3
        0x6e2146f6 -> :sswitch_2
        0x71baeb28 -> :sswitch_1
        0x72aeea6e -> :sswitch_0
    .end sparse-switch

    .line 952
    .line 953
    .line 954
    .line 955
    .line 956
    .line 957
    .line 958
    .line 959
    .line 960
    .line 961
    .line 962
    .line 963
    .line 964
    .line 965
    .line 966
    .line 967
    .line 968
    .line 969
    .line 970
    .line 971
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
    :pswitch_data_0
    .packed-switch 0x0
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
