.class public Lcom/facebook/react/viewmanagers/RNSVGRectManagerDelegate;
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
        "Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface<",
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
    const/16 v3, 0x20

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
    const/16 v3, 0x1f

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
    const/16 v3, 0x1e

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
    const/16 v3, 0x1d

    .line 61
    .line 62
    goto/16 :goto_0

    .line 63
    .line 64
    :sswitch_4
    const-string v0, "strokeLinecap"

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
    const/16 v3, 0x1c

    .line 73
    .line 74
    goto/16 :goto_0

    .line 75
    .line 76
    :sswitch_5
    const-string v0, "clipRule"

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
    const/16 v3, 0x1b

    .line 85
    .line 86
    goto/16 :goto_0

    .line 87
    .line 88
    :sswitch_6
    const-string v0, "clipPath"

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
    const/16 v3, 0x1a

    .line 97
    .line 98
    goto/16 :goto_0

    .line 99
    .line 100
    :sswitch_7
    const-string v0, "strokeDasharray"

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
    const/16 v3, 0x19

    .line 109
    .line 110
    goto/16 :goto_0

    .line 111
    .line 112
    :sswitch_8
    const-string v0, "markerStart"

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
    const/16 v3, 0x18

    .line 121
    .line 122
    goto/16 :goto_0

    .line 123
    .line 124
    :sswitch_9
    const-string v0, "width"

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
    const/16 v3, 0x17

    .line 133
    .line 134
    goto/16 :goto_0

    .line 135
    .line 136
    :sswitch_a
    const-string v0, "vectorEffect"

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
    const/16 v3, 0x16

    .line 145
    .line 146
    goto/16 :goto_0

    .line 147
    .line 148
    :sswitch_b
    const-string v0, "color"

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
    const/16 v3, 0x15

    .line 157
    .line 158
    goto/16 :goto_0

    .line 159
    .line 160
    :sswitch_c
    const-string v0, "strokeMiterlimit"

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
    const/16 v3, 0x14

    .line 169
    .line 170
    goto/16 :goto_0

    .line 171
    .line 172
    :sswitch_d
    const-string v0, "name"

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
    const/16 v3, 0x13

    .line 181
    .line 182
    goto/16 :goto_0

    .line 183
    .line 184
    :sswitch_e
    const-string v0, "mask"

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
    const/16 v3, 0x12

    .line 193
    .line 194
    goto/16 :goto_0

    .line 195
    .line 196
    :sswitch_f
    const-string v0, "fill"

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
    const/16 v3, 0x11

    .line 205
    .line 206
    goto/16 :goto_0

    .line 207
    .line 208
    :sswitch_10
    const-string v0, "ry"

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
    const/16 v3, 0x10

    .line 217
    .line 218
    goto/16 :goto_0

    .line 219
    .line 220
    :sswitch_11
    const-string v0, "rx"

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
    const/16 v3, 0xf

    .line 229
    .line 230
    goto/16 :goto_0

    .line 231
    .line 232
    :sswitch_12
    const-string v0, "y"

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
    const/16 v3, 0xe

    .line 241
    .line 242
    goto/16 :goto_0

    .line 243
    .line 244
    :sswitch_13
    const-string v0, "x"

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
    const/16 v3, 0xd

    .line 253
    .line 254
    goto/16 :goto_0

    .line 255
    .line 256
    :sswitch_14
    const-string v0, "strokeDashoffset"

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
    const/16 v3, 0xc

    .line 265
    .line 266
    goto/16 :goto_0

    .line 267
    .line 268
    :sswitch_15
    const-string v0, "fillOpacity"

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
    const/16 v3, 0xb

    .line 277
    .line 278
    goto/16 :goto_0

    .line 279
    .line 280
    :sswitch_16
    const-string v0, "pointerEvents"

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
    const/16 v3, 0xa

    .line 289
    .line 290
    goto/16 :goto_0

    .line 291
    .line 292
    :sswitch_17
    const-string v0, "strokeOpacity"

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
    const/16 v3, 0x9

    .line 301
    .line 302
    goto :goto_0

    .line 303
    :sswitch_18
    const-string v0, "fillRule"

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
    const/16 v3, 0x8

    .line 312
    .line 313
    goto :goto_0

    .line 314
    :sswitch_19
    const-string v0, "stroke"

    .line 315
    .line 316
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 317
    .line 318
    .line 319
    move-result v0

    .line 320
    if-eqz v0, :cond_0

    .line 321
    .line 322
    const/4 v3, 0x7

    .line 323
    goto :goto_0

    .line 324
    :sswitch_1a
    const-string v0, "markerMid"

    .line 325
    .line 326
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 327
    .line 328
    .line 329
    move-result v0

    .line 330
    if-eqz v0, :cond_0

    .line 331
    .line 332
    const/4 v3, 0x6

    .line 333
    goto :goto_0

    .line 334
    :sswitch_1b
    const-string v0, "markerEnd"

    .line 335
    .line 336
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 337
    .line 338
    .line 339
    move-result v0

    .line 340
    if-eqz v0, :cond_0

    .line 341
    .line 342
    const/4 v3, 0x5

    .line 343
    goto :goto_0

    .line 344
    :sswitch_1c
    const-string v0, "propList"

    .line 345
    .line 346
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 347
    .line 348
    .line 349
    move-result v0

    .line 350
    if-eqz v0, :cond_0

    .line 351
    .line 352
    const/4 v3, 0x4

    .line 353
    goto :goto_0

    .line 354
    :sswitch_1d
    const-string v0, "matrix"

    .line 355
    .line 356
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 357
    .line 358
    .line 359
    move-result v0

    .line 360
    if-eqz v0, :cond_0

    .line 361
    .line 362
    const/4 v3, 0x3

    .line 363
    goto :goto_0

    .line 364
    :sswitch_1e
    const-string v0, "height"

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
    const/4 v3, 0x2

    .line 373
    goto :goto_0

    .line 374
    :sswitch_1f
    const-string v0, "opacity"

    .line 375
    .line 376
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 377
    .line 378
    .line 379
    move-result v0

    .line 380
    if-eqz v0, :cond_0

    .line 381
    .line 382
    move v3, v1

    .line 383
    goto :goto_0

    .line 384
    :sswitch_20
    const-string v0, "filter"

    .line 385
    .line 386
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 387
    .line 388
    .line 389
    move-result v0

    .line 390
    if-eqz v0, :cond_0

    .line 391
    .line 392
    move v3, v2

    .line 393
    :cond_0
    :goto_0
    const/4 v0, 0x0

    .line 394
    const/high16 v4, 0x3f800000    # 1.0f

    .line 395
    .line 396
    const/4 v5, 0x0

    .line 397
    packed-switch v3, :pswitch_data_0

    .line 398
    .line 399
    .line 400
    invoke-super {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->setProperty(Landroid/view/View;Ljava/lang/String;Ljava/lang/Object;)V

    .line 401
    .line 402
    .line 403
    return-void

    .line 404
    :pswitch_0
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 405
    .line 406
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;

    .line 407
    .line 408
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 409
    .line 410
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 411
    .line 412
    .line 413
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;->setStrokeWidth(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 414
    .line 415
    .line 416
    return-void

    .line 417
    :pswitch_1
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 418
    .line 419
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;

    .line 420
    .line 421
    if-eqz p3, :cond_1

    .line 422
    .line 423
    check-cast p3, Ljava/lang/Boolean;

    .line 424
    .line 425
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 426
    .line 427
    .line 428
    move-result v2

    .line 429
    :cond_1
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;->setResponsible(Landroid/view/View;Z)V

    .line 430
    .line 431
    .line 432
    return-void

    .line 433
    :pswitch_2
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 434
    .line 435
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;

    .line 436
    .line 437
    if-eqz p3, :cond_2

    .line 438
    .line 439
    check-cast p3, Ljava/lang/Double;

    .line 440
    .line 441
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 442
    .line 443
    .line 444
    move-result v2

    .line 445
    :cond_2
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;->setStrokeLinejoin(Landroid/view/View;I)V

    .line 446
    .line 447
    .line 448
    return-void

    .line 449
    :pswitch_3
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 450
    .line 451
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;

    .line 452
    .line 453
    if-eqz p3, :cond_3

    .line 454
    .line 455
    move-object v5, p3

    .line 456
    check-cast v5, Ljava/lang/String;

    .line 457
    .line 458
    :cond_3
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;->setDisplay(Landroid/view/View;Ljava/lang/String;)V

    .line 459
    .line 460
    .line 461
    return-void

    .line 462
    :pswitch_4
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 463
    .line 464
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;

    .line 465
    .line 466
    if-eqz p3, :cond_4

    .line 467
    .line 468
    check-cast p3, Ljava/lang/Double;

    .line 469
    .line 470
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 471
    .line 472
    .line 473
    move-result v2

    .line 474
    :cond_4
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;->setStrokeLinecap(Landroid/view/View;I)V

    .line 475
    .line 476
    .line 477
    return-void

    .line 478
    :pswitch_5
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 479
    .line 480
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;

    .line 481
    .line 482
    if-eqz p3, :cond_5

    .line 483
    .line 484
    check-cast p3, Ljava/lang/Double;

    .line 485
    .line 486
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 487
    .line 488
    .line 489
    move-result v2

    .line 490
    :cond_5
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;->setClipRule(Landroid/view/View;I)V

    .line 491
    .line 492
    .line 493
    return-void

    .line 494
    :pswitch_6
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 495
    .line 496
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;

    .line 497
    .line 498
    if-eqz p3, :cond_6

    .line 499
    .line 500
    move-object v5, p3

    .line 501
    check-cast v5, Ljava/lang/String;

    .line 502
    .line 503
    :cond_6
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;->setClipPath(Landroid/view/View;Ljava/lang/String;)V

    .line 504
    .line 505
    .line 506
    return-void

    .line 507
    :pswitch_7
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 508
    .line 509
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;

    .line 510
    .line 511
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 512
    .line 513
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 514
    .line 515
    .line 516
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;->setStrokeDasharray(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 517
    .line 518
    .line 519
    return-void

    .line 520
    :pswitch_8
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 521
    .line 522
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;

    .line 523
    .line 524
    if-eqz p3, :cond_7

    .line 525
    .line 526
    move-object v5, p3

    .line 527
    check-cast v5, Ljava/lang/String;

    .line 528
    .line 529
    :cond_7
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;->setMarkerStart(Landroid/view/View;Ljava/lang/String;)V

    .line 530
    .line 531
    .line 532
    return-void

    .line 533
    :pswitch_9
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 534
    .line 535
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;

    .line 536
    .line 537
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 538
    .line 539
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 540
    .line 541
    .line 542
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;->setWidth(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 543
    .line 544
    .line 545
    return-void

    .line 546
    :pswitch_a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 547
    .line 548
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;

    .line 549
    .line 550
    if-eqz p3, :cond_8

    .line 551
    .line 552
    check-cast p3, Ljava/lang/Double;

    .line 553
    .line 554
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 555
    .line 556
    .line 557
    move-result v2

    .line 558
    :cond_8
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;->setVectorEffect(Landroid/view/View;I)V

    .line 559
    .line 560
    .line 561
    return-void

    .line 562
    :pswitch_b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 563
    .line 564
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;

    .line 565
    .line 566
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 567
    .line 568
    .line 569
    move-result-object p2

    .line 570
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 571
    .line 572
    .line 573
    move-result-object p2

    .line 574
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;->setColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 575
    .line 576
    .line 577
    return-void

    .line 578
    :pswitch_c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 579
    .line 580
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;

    .line 581
    .line 582
    if-eqz p3, :cond_9

    .line 583
    .line 584
    check-cast p3, Ljava/lang/Double;

    .line 585
    .line 586
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 587
    .line 588
    .line 589
    move-result v0

    .line 590
    :cond_9
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;->setStrokeMiterlimit(Landroid/view/View;F)V

    .line 591
    .line 592
    .line 593
    return-void

    .line 594
    :pswitch_d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 595
    .line 596
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;

    .line 597
    .line 598
    if-eqz p3, :cond_a

    .line 599
    .line 600
    move-object v5, p3

    .line 601
    check-cast v5, Ljava/lang/String;

    .line 602
    .line 603
    :cond_a
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;->setName(Landroid/view/View;Ljava/lang/String;)V

    .line 604
    .line 605
    .line 606
    return-void

    .line 607
    :pswitch_e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 608
    .line 609
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;

    .line 610
    .line 611
    if-eqz p3, :cond_b

    .line 612
    .line 613
    move-object v5, p3

    .line 614
    check-cast v5, Ljava/lang/String;

    .line 615
    .line 616
    :cond_b
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;->setMask(Landroid/view/View;Ljava/lang/String;)V

    .line 617
    .line 618
    .line 619
    return-void

    .line 620
    :pswitch_f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 621
    .line 622
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;

    .line 623
    .line 624
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 625
    .line 626
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 627
    .line 628
    .line 629
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;->setFill(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 630
    .line 631
    .line 632
    return-void

    .line 633
    :pswitch_10
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 634
    .line 635
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;

    .line 636
    .line 637
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 638
    .line 639
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 640
    .line 641
    .line 642
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;->setRy(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 643
    .line 644
    .line 645
    return-void

    .line 646
    :pswitch_11
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 647
    .line 648
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;

    .line 649
    .line 650
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 651
    .line 652
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 653
    .line 654
    .line 655
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;->setRx(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 656
    .line 657
    .line 658
    return-void

    .line 659
    :pswitch_12
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 660
    .line 661
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;

    .line 662
    .line 663
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 664
    .line 665
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 666
    .line 667
    .line 668
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;->setY(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 669
    .line 670
    .line 671
    return-void

    .line 672
    :pswitch_13
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 673
    .line 674
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;

    .line 675
    .line 676
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 677
    .line 678
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 679
    .line 680
    .line 681
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;->setX(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 682
    .line 683
    .line 684
    return-void

    .line 685
    :pswitch_14
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 686
    .line 687
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;

    .line 688
    .line 689
    if-eqz p3, :cond_c

    .line 690
    .line 691
    check-cast p3, Ljava/lang/Double;

    .line 692
    .line 693
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 694
    .line 695
    .line 696
    move-result v0

    .line 697
    :cond_c
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;->setStrokeDashoffset(Landroid/view/View;F)V

    .line 698
    .line 699
    .line 700
    return-void

    .line 701
    :pswitch_15
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 702
    .line 703
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;

    .line 704
    .line 705
    if-eqz p3, :cond_d

    .line 706
    .line 707
    check-cast p3, Ljava/lang/Double;

    .line 708
    .line 709
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 710
    .line 711
    .line 712
    move-result v4

    .line 713
    :cond_d
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;->setFillOpacity(Landroid/view/View;F)V

    .line 714
    .line 715
    .line 716
    return-void

    .line 717
    :pswitch_16
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 718
    .line 719
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;

    .line 720
    .line 721
    if-eqz p3, :cond_e

    .line 722
    .line 723
    move-object v5, p3

    .line 724
    check-cast v5, Ljava/lang/String;

    .line 725
    .line 726
    :cond_e
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;->setPointerEvents(Landroid/view/View;Ljava/lang/String;)V

    .line 727
    .line 728
    .line 729
    return-void

    .line 730
    :pswitch_17
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 731
    .line 732
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;

    .line 733
    .line 734
    if-eqz p3, :cond_f

    .line 735
    .line 736
    check-cast p3, Ljava/lang/Double;

    .line 737
    .line 738
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 739
    .line 740
    .line 741
    move-result v4

    .line 742
    :cond_f
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;->setStrokeOpacity(Landroid/view/View;F)V

    .line 743
    .line 744
    .line 745
    return-void

    .line 746
    :pswitch_18
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 747
    .line 748
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;

    .line 749
    .line 750
    if-eqz p3, :cond_10

    .line 751
    .line 752
    check-cast p3, Ljava/lang/Double;

    .line 753
    .line 754
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 755
    .line 756
    .line 757
    move-result v1

    .line 758
    :cond_10
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;->setFillRule(Landroid/view/View;I)V

    .line 759
    .line 760
    .line 761
    return-void

    .line 762
    :pswitch_19
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 763
    .line 764
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;

    .line 765
    .line 766
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 767
    .line 768
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 769
    .line 770
    .line 771
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;->setStroke(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 772
    .line 773
    .line 774
    return-void

    .line 775
    :pswitch_1a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 776
    .line 777
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;

    .line 778
    .line 779
    if-eqz p3, :cond_11

    .line 780
    .line 781
    move-object v5, p3

    .line 782
    check-cast v5, Ljava/lang/String;

    .line 783
    .line 784
    :cond_11
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;->setMarkerMid(Landroid/view/View;Ljava/lang/String;)V

    .line 785
    .line 786
    .line 787
    return-void

    .line 788
    :pswitch_1b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 789
    .line 790
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;

    .line 791
    .line 792
    if-eqz p3, :cond_12

    .line 793
    .line 794
    move-object v5, p3

    .line 795
    check-cast v5, Ljava/lang/String;

    .line 796
    .line 797
    :cond_12
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;->setMarkerEnd(Landroid/view/View;Ljava/lang/String;)V

    .line 798
    .line 799
    .line 800
    return-void

    .line 801
    :pswitch_1c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 802
    .line 803
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;

    .line 804
    .line 805
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 806
    .line 807
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;->setPropList(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 808
    .line 809
    .line 810
    return-void

    .line 811
    :pswitch_1d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 812
    .line 813
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;

    .line 814
    .line 815
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 816
    .line 817
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;->setMatrix(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 818
    .line 819
    .line 820
    return-void

    .line 821
    :pswitch_1e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 822
    .line 823
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;

    .line 824
    .line 825
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 826
    .line 827
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 828
    .line 829
    .line 830
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;->setHeight(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 831
    .line 832
    .line 833
    return-void

    .line 834
    :pswitch_1f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 835
    .line 836
    if-eqz p3, :cond_13

    .line 837
    .line 838
    check-cast p3, Ljava/lang/Double;

    .line 839
    .line 840
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 841
    .line 842
    .line 843
    move-result v4

    .line 844
    :cond_13
    invoke-virtual {p0, p1, v4}, Lcom/facebook/react/uimanager/BaseViewManager;->setOpacity(Landroid/view/View;F)V

    .line 845
    .line 846
    .line 847
    return-void

    .line 848
    :pswitch_20
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 849
    .line 850
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;

    .line 851
    .line 852
    if-eqz p3, :cond_14

    .line 853
    .line 854
    move-object v5, p3

    .line 855
    check-cast v5, Ljava/lang/String;

    .line 856
    .line 857
    :cond_14
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGRectManagerInterface;->setFilter(Landroid/view/View;Ljava/lang/String;)V

    .line 858
    .line 859
    .line 860
    return-void

    .line 861
    :sswitch_data_0
    .sparse-switch
        -0x4bf73488 -> :sswitch_20
        -0x4b8807f5 -> :sswitch_1f
        -0x48c76ed9 -> :sswitch_1e
        -0x4072683f -> :sswitch_1d
        -0x3b3da15f -> :sswitch_1c
        -0x37a9a5bf -> :sswitch_1b
        -0x37a98852 -> :sswitch_1a
        -0x352a89c8 -> :sswitch_19
        -0x2b7578e1 -> :sswitch_18
        -0x18d3d54d -> :sswitch_17
        -0x117e564a -> :sswitch_16
        -0x3330ef8 -> :sswitch_15
        -0x2a83503 -> :sswitch_14
        0x78 -> :sswitch_13
        0x79 -> :sswitch_12
        0xe46 -> :sswitch_11
        0xe47 -> :sswitch_10
        0x2ff583 -> :sswitch_f
        0x3306ec -> :sswitch_e
        0x337a8b -> :sswitch_d
        0x4b3162e -> :sswitch_c
        0x5a72f63 -> :sswitch_b
        0x63a48b4 -> :sswitch_a
        0x6be2dc6 -> :sswitch_9
        0xcf0d448 -> :sswitch_8
        0x17f096af -> :sswitch_7
        0x36b25395 -> :sswitch_6
        0x36b3866c -> :sswitch_5
        0x3d3f8e06 -> :sswitch_4
        0x63a518c2 -> :sswitch_3
        0x6ab59576 -> :sswitch_2
        0x6e2146f6 -> :sswitch_1
        0x72aeea6e -> :sswitch_0
    .end sparse-switch

    .line 862
    .line 863
    .line 864
    .line 865
    .line 866
    .line 867
    .line 868
    .line 869
    .line 870
    .line 871
    .line 872
    .line 873
    .line 874
    .line 875
    .line 876
    .line 877
    .line 878
    .line 879
    .line 880
    .line 881
    .line 882
    .line 883
    .line 884
    .line 885
    .line 886
    .line 887
    .line 888
    .line 889
    .line 890
    .line 891
    .line 892
    .line 893
    .line 894
    .line 895
    .line 896
    .line 897
    .line 898
    .line 899
    .line 900
    .line 901
    .line 902
    .line 903
    .line 904
    .line 905
    .line 906
    .line 907
    .line 908
    .line 909
    .line 910
    .line 911
    .line 912
    .line 913
    .line 914
    .line 915
    .line 916
    .line 917
    .line 918
    .line 919
    .line 920
    .line 921
    .line 922
    .line 923
    .line 924
    .line 925
    .line 926
    .line 927
    .line 928
    .line 929
    .line 930
    .line 931
    .line 932
    .line 933
    .line 934
    .line 935
    .line 936
    .line 937
    .line 938
    .line 939
    .line 940
    .line 941
    .line 942
    .line 943
    .line 944
    .line 945
    .line 946
    .line 947
    .line 948
    .line 949
    .line 950
    .line 951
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
    :pswitch_data_0
    .packed-switch 0x0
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
