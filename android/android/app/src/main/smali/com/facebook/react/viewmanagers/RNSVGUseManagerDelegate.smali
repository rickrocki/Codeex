.class public Lcom/facebook/react/viewmanagers/RNSVGUseManagerDelegate;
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
        "Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface<",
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
    const/16 v3, 0x1f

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
    const/16 v3, 0x1e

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
    const/16 v3, 0x1d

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
    const/16 v3, 0x1c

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
    const/16 v3, 0x1b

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
    const/16 v3, 0x1a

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
    const/16 v3, 0x19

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
    const/16 v3, 0x18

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
    const/16 v3, 0x17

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
    const/16 v3, 0x16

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
    const/16 v3, 0x15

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
    const/16 v3, 0x14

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
    const/16 v3, 0x13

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
    const/16 v3, 0x12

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
    const/16 v3, 0x11

    .line 193
    .line 194
    goto/16 :goto_0

    .line 195
    .line 196
    :sswitch_f
    const-string v0, "href"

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
    const/16 v3, 0x10

    .line 205
    .line 206
    goto/16 :goto_0

    .line 207
    .line 208
    :sswitch_10
    const-string v0, "fill"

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
    const/16 v3, 0xf

    .line 217
    .line 218
    goto/16 :goto_0

    .line 219
    .line 220
    :sswitch_11
    const-string v0, "y"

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
    const/16 v3, 0xe

    .line 229
    .line 230
    goto/16 :goto_0

    .line 231
    .line 232
    :sswitch_12
    const-string v0, "x"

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
    const/16 v3, 0xd

    .line 241
    .line 242
    goto/16 :goto_0

    .line 243
    .line 244
    :sswitch_13
    const-string v0, "strokeDashoffset"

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
    const/16 v3, 0xc

    .line 253
    .line 254
    goto/16 :goto_0

    .line 255
    .line 256
    :sswitch_14
    const-string v0, "fillOpacity"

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
    const/16 v3, 0xb

    .line 265
    .line 266
    goto/16 :goto_0

    .line 267
    .line 268
    :sswitch_15
    const-string v0, "pointerEvents"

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
    const/16 v3, 0xa

    .line 277
    .line 278
    goto/16 :goto_0

    .line 279
    .line 280
    :sswitch_16
    const-string v0, "strokeOpacity"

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
    const/16 v3, 0x9

    .line 289
    .line 290
    goto :goto_0

    .line 291
    :sswitch_17
    const-string v0, "fillRule"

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
    const/16 v3, 0x8

    .line 300
    .line 301
    goto :goto_0

    .line 302
    :sswitch_18
    const-string v0, "stroke"

    .line 303
    .line 304
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 305
    .line 306
    .line 307
    move-result v0

    .line 308
    if-eqz v0, :cond_0

    .line 309
    .line 310
    const/4 v3, 0x7

    .line 311
    goto :goto_0

    .line 312
    :sswitch_19
    const-string v0, "markerMid"

    .line 313
    .line 314
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 315
    .line 316
    .line 317
    move-result v0

    .line 318
    if-eqz v0, :cond_0

    .line 319
    .line 320
    const/4 v3, 0x6

    .line 321
    goto :goto_0

    .line 322
    :sswitch_1a
    const-string v0, "markerEnd"

    .line 323
    .line 324
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 325
    .line 326
    .line 327
    move-result v0

    .line 328
    if-eqz v0, :cond_0

    .line 329
    .line 330
    const/4 v3, 0x5

    .line 331
    goto :goto_0

    .line 332
    :sswitch_1b
    const-string v0, "propList"

    .line 333
    .line 334
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 335
    .line 336
    .line 337
    move-result v0

    .line 338
    if-eqz v0, :cond_0

    .line 339
    .line 340
    const/4 v3, 0x4

    .line 341
    goto :goto_0

    .line 342
    :sswitch_1c
    const-string v0, "matrix"

    .line 343
    .line 344
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 345
    .line 346
    .line 347
    move-result v0

    .line 348
    if-eqz v0, :cond_0

    .line 349
    .line 350
    const/4 v3, 0x3

    .line 351
    goto :goto_0

    .line 352
    :sswitch_1d
    const-string v0, "height"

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
    const/4 v3, 0x2

    .line 361
    goto :goto_0

    .line 362
    :sswitch_1e
    const-string v0, "opacity"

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
    move v3, v1

    .line 371
    goto :goto_0

    .line 372
    :sswitch_1f
    const-string v0, "filter"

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
    move v3, v2

    .line 381
    :cond_0
    :goto_0
    const/4 v0, 0x0

    .line 382
    const/high16 v4, 0x3f800000    # 1.0f

    .line 383
    .line 384
    const/4 v5, 0x0

    .line 385
    packed-switch v3, :pswitch_data_0

    .line 386
    .line 387
    .line 388
    invoke-super {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->setProperty(Landroid/view/View;Ljava/lang/String;Ljava/lang/Object;)V

    .line 389
    .line 390
    .line 391
    return-void

    .line 392
    :pswitch_0
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 393
    .line 394
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;

    .line 395
    .line 396
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 397
    .line 398
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 399
    .line 400
    .line 401
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;->setStrokeWidth(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 402
    .line 403
    .line 404
    return-void

    .line 405
    :pswitch_1
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 406
    .line 407
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;

    .line 408
    .line 409
    if-eqz p3, :cond_1

    .line 410
    .line 411
    check-cast p3, Ljava/lang/Boolean;

    .line 412
    .line 413
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 414
    .line 415
    .line 416
    move-result v2

    .line 417
    :cond_1
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;->setResponsible(Landroid/view/View;Z)V

    .line 418
    .line 419
    .line 420
    return-void

    .line 421
    :pswitch_2
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 422
    .line 423
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;

    .line 424
    .line 425
    if-eqz p3, :cond_2

    .line 426
    .line 427
    check-cast p3, Ljava/lang/Double;

    .line 428
    .line 429
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 430
    .line 431
    .line 432
    move-result v2

    .line 433
    :cond_2
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;->setStrokeLinejoin(Landroid/view/View;I)V

    .line 434
    .line 435
    .line 436
    return-void

    .line 437
    :pswitch_3
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 438
    .line 439
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;

    .line 440
    .line 441
    if-eqz p3, :cond_3

    .line 442
    .line 443
    move-object v5, p3

    .line 444
    check-cast v5, Ljava/lang/String;

    .line 445
    .line 446
    :cond_3
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;->setDisplay(Landroid/view/View;Ljava/lang/String;)V

    .line 447
    .line 448
    .line 449
    return-void

    .line 450
    :pswitch_4
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 451
    .line 452
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;

    .line 453
    .line 454
    if-eqz p3, :cond_4

    .line 455
    .line 456
    check-cast p3, Ljava/lang/Double;

    .line 457
    .line 458
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 459
    .line 460
    .line 461
    move-result v2

    .line 462
    :cond_4
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;->setStrokeLinecap(Landroid/view/View;I)V

    .line 463
    .line 464
    .line 465
    return-void

    .line 466
    :pswitch_5
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 467
    .line 468
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;

    .line 469
    .line 470
    if-eqz p3, :cond_5

    .line 471
    .line 472
    check-cast p3, Ljava/lang/Double;

    .line 473
    .line 474
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 475
    .line 476
    .line 477
    move-result v2

    .line 478
    :cond_5
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;->setClipRule(Landroid/view/View;I)V

    .line 479
    .line 480
    .line 481
    return-void

    .line 482
    :pswitch_6
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 483
    .line 484
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;

    .line 485
    .line 486
    if-eqz p3, :cond_6

    .line 487
    .line 488
    move-object v5, p3

    .line 489
    check-cast v5, Ljava/lang/String;

    .line 490
    .line 491
    :cond_6
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;->setClipPath(Landroid/view/View;Ljava/lang/String;)V

    .line 492
    .line 493
    .line 494
    return-void

    .line 495
    :pswitch_7
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 496
    .line 497
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;

    .line 498
    .line 499
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 500
    .line 501
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 502
    .line 503
    .line 504
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;->setStrokeDasharray(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 505
    .line 506
    .line 507
    return-void

    .line 508
    :pswitch_8
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 509
    .line 510
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;

    .line 511
    .line 512
    if-eqz p3, :cond_7

    .line 513
    .line 514
    move-object v5, p3

    .line 515
    check-cast v5, Ljava/lang/String;

    .line 516
    .line 517
    :cond_7
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;->setMarkerStart(Landroid/view/View;Ljava/lang/String;)V

    .line 518
    .line 519
    .line 520
    return-void

    .line 521
    :pswitch_9
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 522
    .line 523
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;

    .line 524
    .line 525
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 526
    .line 527
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 528
    .line 529
    .line 530
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;->setWidth(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 531
    .line 532
    .line 533
    return-void

    .line 534
    :pswitch_a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 535
    .line 536
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;

    .line 537
    .line 538
    if-eqz p3, :cond_8

    .line 539
    .line 540
    check-cast p3, Ljava/lang/Double;

    .line 541
    .line 542
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 543
    .line 544
    .line 545
    move-result v2

    .line 546
    :cond_8
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;->setVectorEffect(Landroid/view/View;I)V

    .line 547
    .line 548
    .line 549
    return-void

    .line 550
    :pswitch_b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 551
    .line 552
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;

    .line 553
    .line 554
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 555
    .line 556
    .line 557
    move-result-object p2

    .line 558
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 559
    .line 560
    .line 561
    move-result-object p2

    .line 562
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;->setColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 563
    .line 564
    .line 565
    return-void

    .line 566
    :pswitch_c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 567
    .line 568
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;

    .line 569
    .line 570
    if-eqz p3, :cond_9

    .line 571
    .line 572
    check-cast p3, Ljava/lang/Double;

    .line 573
    .line 574
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 575
    .line 576
    .line 577
    move-result v0

    .line 578
    :cond_9
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;->setStrokeMiterlimit(Landroid/view/View;F)V

    .line 579
    .line 580
    .line 581
    return-void

    .line 582
    :pswitch_d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 583
    .line 584
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;

    .line 585
    .line 586
    if-eqz p3, :cond_a

    .line 587
    .line 588
    move-object v5, p3

    .line 589
    check-cast v5, Ljava/lang/String;

    .line 590
    .line 591
    :cond_a
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;->setName(Landroid/view/View;Ljava/lang/String;)V

    .line 592
    .line 593
    .line 594
    return-void

    .line 595
    :pswitch_e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 596
    .line 597
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;

    .line 598
    .line 599
    if-eqz p3, :cond_b

    .line 600
    .line 601
    move-object v5, p3

    .line 602
    check-cast v5, Ljava/lang/String;

    .line 603
    .line 604
    :cond_b
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;->setMask(Landroid/view/View;Ljava/lang/String;)V

    .line 605
    .line 606
    .line 607
    return-void

    .line 608
    :pswitch_f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 609
    .line 610
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;

    .line 611
    .line 612
    if-eqz p3, :cond_c

    .line 613
    .line 614
    move-object v5, p3

    .line 615
    check-cast v5, Ljava/lang/String;

    .line 616
    .line 617
    :cond_c
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;->setHref(Landroid/view/View;Ljava/lang/String;)V

    .line 618
    .line 619
    .line 620
    return-void

    .line 621
    :pswitch_10
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 622
    .line 623
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;

    .line 624
    .line 625
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 626
    .line 627
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 628
    .line 629
    .line 630
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;->setFill(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 631
    .line 632
    .line 633
    return-void

    .line 634
    :pswitch_11
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 635
    .line 636
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;

    .line 637
    .line 638
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 639
    .line 640
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 641
    .line 642
    .line 643
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;->setY(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 644
    .line 645
    .line 646
    return-void

    .line 647
    :pswitch_12
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 648
    .line 649
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;

    .line 650
    .line 651
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 652
    .line 653
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 654
    .line 655
    .line 656
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;->setX(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 657
    .line 658
    .line 659
    return-void

    .line 660
    :pswitch_13
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 661
    .line 662
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;

    .line 663
    .line 664
    if-eqz p3, :cond_d

    .line 665
    .line 666
    check-cast p3, Ljava/lang/Double;

    .line 667
    .line 668
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 669
    .line 670
    .line 671
    move-result v0

    .line 672
    :cond_d
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;->setStrokeDashoffset(Landroid/view/View;F)V

    .line 673
    .line 674
    .line 675
    return-void

    .line 676
    :pswitch_14
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 677
    .line 678
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;

    .line 679
    .line 680
    if-eqz p3, :cond_e

    .line 681
    .line 682
    check-cast p3, Ljava/lang/Double;

    .line 683
    .line 684
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 685
    .line 686
    .line 687
    move-result v4

    .line 688
    :cond_e
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;->setFillOpacity(Landroid/view/View;F)V

    .line 689
    .line 690
    .line 691
    return-void

    .line 692
    :pswitch_15
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 693
    .line 694
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;

    .line 695
    .line 696
    if-eqz p3, :cond_f

    .line 697
    .line 698
    move-object v5, p3

    .line 699
    check-cast v5, Ljava/lang/String;

    .line 700
    .line 701
    :cond_f
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;->setPointerEvents(Landroid/view/View;Ljava/lang/String;)V

    .line 702
    .line 703
    .line 704
    return-void

    .line 705
    :pswitch_16
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 706
    .line 707
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;

    .line 708
    .line 709
    if-eqz p3, :cond_10

    .line 710
    .line 711
    check-cast p3, Ljava/lang/Double;

    .line 712
    .line 713
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 714
    .line 715
    .line 716
    move-result v4

    .line 717
    :cond_10
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;->setStrokeOpacity(Landroid/view/View;F)V

    .line 718
    .line 719
    .line 720
    return-void

    .line 721
    :pswitch_17
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 722
    .line 723
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;

    .line 724
    .line 725
    if-eqz p3, :cond_11

    .line 726
    .line 727
    check-cast p3, Ljava/lang/Double;

    .line 728
    .line 729
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 730
    .line 731
    .line 732
    move-result v1

    .line 733
    :cond_11
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;->setFillRule(Landroid/view/View;I)V

    .line 734
    .line 735
    .line 736
    return-void

    .line 737
    :pswitch_18
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 738
    .line 739
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;

    .line 740
    .line 741
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 742
    .line 743
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 744
    .line 745
    .line 746
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;->setStroke(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 747
    .line 748
    .line 749
    return-void

    .line 750
    :pswitch_19
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 751
    .line 752
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;

    .line 753
    .line 754
    if-eqz p3, :cond_12

    .line 755
    .line 756
    move-object v5, p3

    .line 757
    check-cast v5, Ljava/lang/String;

    .line 758
    .line 759
    :cond_12
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;->setMarkerMid(Landroid/view/View;Ljava/lang/String;)V

    .line 760
    .line 761
    .line 762
    return-void

    .line 763
    :pswitch_1a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 764
    .line 765
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;

    .line 766
    .line 767
    if-eqz p3, :cond_13

    .line 768
    .line 769
    move-object v5, p3

    .line 770
    check-cast v5, Ljava/lang/String;

    .line 771
    .line 772
    :cond_13
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;->setMarkerEnd(Landroid/view/View;Ljava/lang/String;)V

    .line 773
    .line 774
    .line 775
    return-void

    .line 776
    :pswitch_1b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 777
    .line 778
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;

    .line 779
    .line 780
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 781
    .line 782
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;->setPropList(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 783
    .line 784
    .line 785
    return-void

    .line 786
    :pswitch_1c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 787
    .line 788
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;

    .line 789
    .line 790
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 791
    .line 792
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;->setMatrix(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 793
    .line 794
    .line 795
    return-void

    .line 796
    :pswitch_1d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 797
    .line 798
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;

    .line 799
    .line 800
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 801
    .line 802
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 803
    .line 804
    .line 805
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;->setHeight(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 806
    .line 807
    .line 808
    return-void

    .line 809
    :pswitch_1e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 810
    .line 811
    if-eqz p3, :cond_14

    .line 812
    .line 813
    check-cast p3, Ljava/lang/Double;

    .line 814
    .line 815
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 816
    .line 817
    .line 818
    move-result v4

    .line 819
    :cond_14
    invoke-virtual {p0, p1, v4}, Lcom/facebook/react/uimanager/BaseViewManager;->setOpacity(Landroid/view/View;F)V

    .line 820
    .line 821
    .line 822
    return-void

    .line 823
    :pswitch_1f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 824
    .line 825
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;

    .line 826
    .line 827
    if-eqz p3, :cond_15

    .line 828
    .line 829
    move-object v5, p3

    .line 830
    check-cast v5, Ljava/lang/String;

    .line 831
    .line 832
    :cond_15
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGUseManagerInterface;->setFilter(Landroid/view/View;Ljava/lang/String;)V

    .line 833
    .line 834
    .line 835
    return-void

    .line 836
    nop

    .line 837
    :sswitch_data_0
    .sparse-switch
        -0x4bf73488 -> :sswitch_1f
        -0x4b8807f5 -> :sswitch_1e
        -0x48c76ed9 -> :sswitch_1d
        -0x4072683f -> :sswitch_1c
        -0x3b3da15f -> :sswitch_1b
        -0x37a9a5bf -> :sswitch_1a
        -0x37a98852 -> :sswitch_19
        -0x352a89c8 -> :sswitch_18
        -0x2b7578e1 -> :sswitch_17
        -0x18d3d54d -> :sswitch_16
        -0x117e564a -> :sswitch_15
        -0x3330ef8 -> :sswitch_14
        -0x2a83503 -> :sswitch_13
        0x78 -> :sswitch_12
        0x79 -> :sswitch_11
        0x2ff583 -> :sswitch_10
        0x30ff2b -> :sswitch_f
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

    .line 838
    .line 839
    .line 840
    .line 841
    .line 842
    .line 843
    .line 844
    .line 845
    .line 846
    .line 847
    .line 848
    .line 849
    .line 850
    .line 851
    .line 852
    .line 853
    .line 854
    .line 855
    .line 856
    .line 857
    .line 858
    .line 859
    .line 860
    .line 861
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
    :pswitch_data_0
    .packed-switch 0x0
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
