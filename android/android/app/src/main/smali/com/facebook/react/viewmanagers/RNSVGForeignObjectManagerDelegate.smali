.class public Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerDelegate;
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
        "Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface<",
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
    const/16 v3, 0x21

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
    const/16 v3, 0x20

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
    const/16 v3, 0x1f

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
    const/16 v3, 0x1e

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
    const/16 v3, 0x1d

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
    const/16 v3, 0x1c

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
    const/16 v3, 0x1b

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
    const/16 v3, 0x1a

    .line 109
    .line 110
    goto/16 :goto_0

    .line 111
    .line 112
    :sswitch_8
    const-string v0, "fontSize"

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
    const/16 v3, 0x19

    .line 121
    .line 122
    goto/16 :goto_0

    .line 123
    .line 124
    :sswitch_9
    const-string v0, "markerStart"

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
    const/16 v3, 0x18

    .line 133
    .line 134
    goto/16 :goto_0

    .line 135
    .line 136
    :sswitch_a
    const-string v0, "width"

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
    const/16 v3, 0x17

    .line 145
    .line 146
    goto/16 :goto_0

    .line 147
    .line 148
    :sswitch_b
    const-string v0, "vectorEffect"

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
    const/16 v3, 0x16

    .line 157
    .line 158
    goto/16 :goto_0

    .line 159
    .line 160
    :sswitch_c
    const-string v0, "color"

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
    const/16 v3, 0x15

    .line 169
    .line 170
    goto/16 :goto_0

    .line 171
    .line 172
    :sswitch_d
    const-string v0, "strokeMiterlimit"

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
    const/16 v3, 0x14

    .line 181
    .line 182
    goto/16 :goto_0

    .line 183
    .line 184
    :sswitch_e
    const-string v0, "name"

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
    const/16 v3, 0x13

    .line 193
    .line 194
    goto/16 :goto_0

    .line 195
    .line 196
    :sswitch_f
    const-string v0, "mask"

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
    const/16 v3, 0x12

    .line 205
    .line 206
    goto/16 :goto_0

    .line 207
    .line 208
    :sswitch_10
    const-string v0, "font"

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
    const/16 v3, 0x11

    .line 217
    .line 218
    goto/16 :goto_0

    .line 219
    .line 220
    :sswitch_11
    const-string v0, "fill"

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
    const/16 v3, 0x10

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
    const/16 v3, 0xf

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
    const/16 v3, 0xe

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
    const/16 v3, 0xd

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
    const/16 v3, 0xc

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
    const/16 v3, 0xb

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
    const/16 v3, 0xa

    .line 301
    .line 302
    goto/16 :goto_0

    .line 303
    .line 304
    :sswitch_18
    const-string v0, "fillRule"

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
    const/16 v3, 0x9

    .line 313
    .line 314
    goto :goto_0

    .line 315
    :sswitch_19
    const-string v0, "fontWeight"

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
    const/16 v3, 0x8

    .line 324
    .line 325
    goto :goto_0

    .line 326
    :sswitch_1a
    const-string v0, "stroke"

    .line 327
    .line 328
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 329
    .line 330
    .line 331
    move-result v0

    .line 332
    if-eqz v0, :cond_0

    .line 333
    .line 334
    const/4 v3, 0x7

    .line 335
    goto :goto_0

    .line 336
    :sswitch_1b
    const-string v0, "markerMid"

    .line 337
    .line 338
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 339
    .line 340
    .line 341
    move-result v0

    .line 342
    if-eqz v0, :cond_0

    .line 343
    .line 344
    const/4 v3, 0x6

    .line 345
    goto :goto_0

    .line 346
    :sswitch_1c
    const-string v0, "markerEnd"

    .line 347
    .line 348
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 349
    .line 350
    .line 351
    move-result v0

    .line 352
    if-eqz v0, :cond_0

    .line 353
    .line 354
    const/4 v3, 0x5

    .line 355
    goto :goto_0

    .line 356
    :sswitch_1d
    const-string v0, "propList"

    .line 357
    .line 358
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 359
    .line 360
    .line 361
    move-result v0

    .line 362
    if-eqz v0, :cond_0

    .line 363
    .line 364
    const/4 v3, 0x4

    .line 365
    goto :goto_0

    .line 366
    :sswitch_1e
    const-string v0, "matrix"

    .line 367
    .line 368
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 369
    .line 370
    .line 371
    move-result v0

    .line 372
    if-eqz v0, :cond_0

    .line 373
    .line 374
    const/4 v3, 0x3

    .line 375
    goto :goto_0

    .line 376
    :sswitch_1f
    const-string v0, "height"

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
    const/4 v3, 0x2

    .line 385
    goto :goto_0

    .line 386
    :sswitch_20
    const-string v0, "opacity"

    .line 387
    .line 388
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 389
    .line 390
    .line 391
    move-result v0

    .line 392
    if-eqz v0, :cond_0

    .line 393
    .line 394
    move v3, v1

    .line 395
    goto :goto_0

    .line 396
    :sswitch_21
    const-string v0, "filter"

    .line 397
    .line 398
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 399
    .line 400
    .line 401
    move-result v0

    .line 402
    if-eqz v0, :cond_0

    .line 403
    .line 404
    move v3, v2

    .line 405
    :cond_0
    :goto_0
    const/4 v0, 0x0

    .line 406
    const/high16 v4, 0x3f800000    # 1.0f

    .line 407
    .line 408
    const/4 v5, 0x0

    .line 409
    packed-switch v3, :pswitch_data_0

    .line 410
    .line 411
    .line 412
    invoke-super {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->setProperty(Landroid/view/View;Ljava/lang/String;Ljava/lang/Object;)V

    .line 413
    .line 414
    .line 415
    return-void

    .line 416
    :pswitch_0
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 417
    .line 418
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 419
    .line 420
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 421
    .line 422
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 423
    .line 424
    .line 425
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setStrokeWidth(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 426
    .line 427
    .line 428
    return-void

    .line 429
    :pswitch_1
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 430
    .line 431
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 432
    .line 433
    if-eqz p3, :cond_1

    .line 434
    .line 435
    check-cast p3, Ljava/lang/Boolean;

    .line 436
    .line 437
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 438
    .line 439
    .line 440
    move-result v2

    .line 441
    :cond_1
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setResponsible(Landroid/view/View;Z)V

    .line 442
    .line 443
    .line 444
    return-void

    .line 445
    :pswitch_2
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 446
    .line 447
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 448
    .line 449
    if-eqz p3, :cond_2

    .line 450
    .line 451
    check-cast p3, Ljava/lang/Double;

    .line 452
    .line 453
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 454
    .line 455
    .line 456
    move-result v2

    .line 457
    :cond_2
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setStrokeLinejoin(Landroid/view/View;I)V

    .line 458
    .line 459
    .line 460
    return-void

    .line 461
    :pswitch_3
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 462
    .line 463
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 464
    .line 465
    if-eqz p3, :cond_3

    .line 466
    .line 467
    move-object v5, p3

    .line 468
    check-cast v5, Ljava/lang/String;

    .line 469
    .line 470
    :cond_3
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setDisplay(Landroid/view/View;Ljava/lang/String;)V

    .line 471
    .line 472
    .line 473
    return-void

    .line 474
    :pswitch_4
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 475
    .line 476
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 477
    .line 478
    if-eqz p3, :cond_4

    .line 479
    .line 480
    check-cast p3, Ljava/lang/Double;

    .line 481
    .line 482
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 483
    .line 484
    .line 485
    move-result v2

    .line 486
    :cond_4
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setStrokeLinecap(Landroid/view/View;I)V

    .line 487
    .line 488
    .line 489
    return-void

    .line 490
    :pswitch_5
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 491
    .line 492
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 493
    .line 494
    if-eqz p3, :cond_5

    .line 495
    .line 496
    check-cast p3, Ljava/lang/Double;

    .line 497
    .line 498
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 499
    .line 500
    .line 501
    move-result v2

    .line 502
    :cond_5
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setClipRule(Landroid/view/View;I)V

    .line 503
    .line 504
    .line 505
    return-void

    .line 506
    :pswitch_6
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 507
    .line 508
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 509
    .line 510
    if-eqz p3, :cond_6

    .line 511
    .line 512
    move-object v5, p3

    .line 513
    check-cast v5, Ljava/lang/String;

    .line 514
    .line 515
    :cond_6
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setClipPath(Landroid/view/View;Ljava/lang/String;)V

    .line 516
    .line 517
    .line 518
    return-void

    .line 519
    :pswitch_7
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 520
    .line 521
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 522
    .line 523
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 524
    .line 525
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 526
    .line 527
    .line 528
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setStrokeDasharray(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 529
    .line 530
    .line 531
    return-void

    .line 532
    :pswitch_8
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 533
    .line 534
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 535
    .line 536
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 537
    .line 538
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 539
    .line 540
    .line 541
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setFontSize(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 542
    .line 543
    .line 544
    return-void

    .line 545
    :pswitch_9
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 546
    .line 547
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 548
    .line 549
    if-eqz p3, :cond_7

    .line 550
    .line 551
    move-object v5, p3

    .line 552
    check-cast v5, Ljava/lang/String;

    .line 553
    .line 554
    :cond_7
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setMarkerStart(Landroid/view/View;Ljava/lang/String;)V

    .line 555
    .line 556
    .line 557
    return-void

    .line 558
    :pswitch_a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 559
    .line 560
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 561
    .line 562
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 563
    .line 564
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 565
    .line 566
    .line 567
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setWidth(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 568
    .line 569
    .line 570
    return-void

    .line 571
    :pswitch_b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 572
    .line 573
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 574
    .line 575
    if-eqz p3, :cond_8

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
    :cond_8
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setVectorEffect(Landroid/view/View;I)V

    .line 584
    .line 585
    .line 586
    return-void

    .line 587
    :pswitch_c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 588
    .line 589
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 590
    .line 591
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 592
    .line 593
    .line 594
    move-result-object p2

    .line 595
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 596
    .line 597
    .line 598
    move-result-object p2

    .line 599
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 600
    .line 601
    .line 602
    return-void

    .line 603
    :pswitch_d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 604
    .line 605
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 606
    .line 607
    if-eqz p3, :cond_9

    .line 608
    .line 609
    check-cast p3, Ljava/lang/Double;

    .line 610
    .line 611
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 612
    .line 613
    .line 614
    move-result v0

    .line 615
    :cond_9
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setStrokeMiterlimit(Landroid/view/View;F)V

    .line 616
    .line 617
    .line 618
    return-void

    .line 619
    :pswitch_e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 620
    .line 621
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 622
    .line 623
    if-eqz p3, :cond_a

    .line 624
    .line 625
    move-object v5, p3

    .line 626
    check-cast v5, Ljava/lang/String;

    .line 627
    .line 628
    :cond_a
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setName(Landroid/view/View;Ljava/lang/String;)V

    .line 629
    .line 630
    .line 631
    return-void

    .line 632
    :pswitch_f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 633
    .line 634
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 635
    .line 636
    if-eqz p3, :cond_b

    .line 637
    .line 638
    move-object v5, p3

    .line 639
    check-cast v5, Ljava/lang/String;

    .line 640
    .line 641
    :cond_b
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setMask(Landroid/view/View;Ljava/lang/String;)V

    .line 642
    .line 643
    .line 644
    return-void

    .line 645
    :pswitch_10
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 646
    .line 647
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 648
    .line 649
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 650
    .line 651
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 652
    .line 653
    .line 654
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setFont(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 655
    .line 656
    .line 657
    return-void

    .line 658
    :pswitch_11
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 659
    .line 660
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 661
    .line 662
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 663
    .line 664
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 665
    .line 666
    .line 667
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setFill(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 668
    .line 669
    .line 670
    return-void

    .line 671
    :pswitch_12
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 672
    .line 673
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 674
    .line 675
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 676
    .line 677
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 678
    .line 679
    .line 680
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setY(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 681
    .line 682
    .line 683
    return-void

    .line 684
    :pswitch_13
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 685
    .line 686
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 687
    .line 688
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 689
    .line 690
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 691
    .line 692
    .line 693
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setX(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 694
    .line 695
    .line 696
    return-void

    .line 697
    :pswitch_14
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 698
    .line 699
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 700
    .line 701
    if-eqz p3, :cond_c

    .line 702
    .line 703
    check-cast p3, Ljava/lang/Double;

    .line 704
    .line 705
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 706
    .line 707
    .line 708
    move-result v0

    .line 709
    :cond_c
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setStrokeDashoffset(Landroid/view/View;F)V

    .line 710
    .line 711
    .line 712
    return-void

    .line 713
    :pswitch_15
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 714
    .line 715
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 716
    .line 717
    if-eqz p3, :cond_d

    .line 718
    .line 719
    check-cast p3, Ljava/lang/Double;

    .line 720
    .line 721
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 722
    .line 723
    .line 724
    move-result v4

    .line 725
    :cond_d
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setFillOpacity(Landroid/view/View;F)V

    .line 726
    .line 727
    .line 728
    return-void

    .line 729
    :pswitch_16
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 730
    .line 731
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 732
    .line 733
    if-eqz p3, :cond_e

    .line 734
    .line 735
    move-object v5, p3

    .line 736
    check-cast v5, Ljava/lang/String;

    .line 737
    .line 738
    :cond_e
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setPointerEvents(Landroid/view/View;Ljava/lang/String;)V

    .line 739
    .line 740
    .line 741
    return-void

    .line 742
    :pswitch_17
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 743
    .line 744
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 745
    .line 746
    if-eqz p3, :cond_f

    .line 747
    .line 748
    check-cast p3, Ljava/lang/Double;

    .line 749
    .line 750
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 751
    .line 752
    .line 753
    move-result v4

    .line 754
    :cond_f
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setStrokeOpacity(Landroid/view/View;F)V

    .line 755
    .line 756
    .line 757
    return-void

    .line 758
    :pswitch_18
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 759
    .line 760
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 761
    .line 762
    if-eqz p3, :cond_10

    .line 763
    .line 764
    check-cast p3, Ljava/lang/Double;

    .line 765
    .line 766
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 767
    .line 768
    .line 769
    move-result v1

    .line 770
    :cond_10
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setFillRule(Landroid/view/View;I)V

    .line 771
    .line 772
    .line 773
    return-void

    .line 774
    :pswitch_19
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 775
    .line 776
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 777
    .line 778
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 779
    .line 780
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 781
    .line 782
    .line 783
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setFontWeight(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 784
    .line 785
    .line 786
    return-void

    .line 787
    :pswitch_1a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 788
    .line 789
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 790
    .line 791
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 792
    .line 793
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 794
    .line 795
    .line 796
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setStroke(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 797
    .line 798
    .line 799
    return-void

    .line 800
    :pswitch_1b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 801
    .line 802
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 803
    .line 804
    if-eqz p3, :cond_11

    .line 805
    .line 806
    move-object v5, p3

    .line 807
    check-cast v5, Ljava/lang/String;

    .line 808
    .line 809
    :cond_11
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setMarkerMid(Landroid/view/View;Ljava/lang/String;)V

    .line 810
    .line 811
    .line 812
    return-void

    .line 813
    :pswitch_1c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 814
    .line 815
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 816
    .line 817
    if-eqz p3, :cond_12

    .line 818
    .line 819
    move-object v5, p3

    .line 820
    check-cast v5, Ljava/lang/String;

    .line 821
    .line 822
    :cond_12
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setMarkerEnd(Landroid/view/View;Ljava/lang/String;)V

    .line 823
    .line 824
    .line 825
    return-void

    .line 826
    :pswitch_1d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 827
    .line 828
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 829
    .line 830
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 831
    .line 832
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setPropList(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 833
    .line 834
    .line 835
    return-void

    .line 836
    :pswitch_1e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 837
    .line 838
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 839
    .line 840
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 841
    .line 842
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setMatrix(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 843
    .line 844
    .line 845
    return-void

    .line 846
    :pswitch_1f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 847
    .line 848
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 849
    .line 850
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 851
    .line 852
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 853
    .line 854
    .line 855
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setHeight(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 856
    .line 857
    .line 858
    return-void

    .line 859
    :pswitch_20
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 860
    .line 861
    if-eqz p3, :cond_13

    .line 862
    .line 863
    check-cast p3, Ljava/lang/Double;

    .line 864
    .line 865
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 866
    .line 867
    .line 868
    move-result v4

    .line 869
    :cond_13
    invoke-virtual {p0, p1, v4}, Lcom/facebook/react/uimanager/BaseViewManager;->setOpacity(Landroid/view/View;F)V

    .line 870
    .line 871
    .line 872
    return-void

    .line 873
    :pswitch_21
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 874
    .line 875
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;

    .line 876
    .line 877
    if-eqz p3, :cond_14

    .line 878
    .line 879
    move-object v5, p3

    .line 880
    check-cast v5, Ljava/lang/String;

    .line 881
    .line 882
    :cond_14
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGForeignObjectManagerInterface;->setFilter(Landroid/view/View;Ljava/lang/String;)V

    .line 883
    .line 884
    .line 885
    return-void

    .line 886
    nop

    .line 887
    :sswitch_data_0
    .sparse-switch
        -0x4bf73488 -> :sswitch_21
        -0x4b8807f5 -> :sswitch_20
        -0x48c76ed9 -> :sswitch_1f
        -0x4072683f -> :sswitch_1e
        -0x3b3da15f -> :sswitch_1d
        -0x37a9a5bf -> :sswitch_1c
        -0x37a98852 -> :sswitch_1b
        -0x352a89c8 -> :sswitch_1a
        -0x2bc67c59 -> :sswitch_19
        -0x2b7578e1 -> :sswitch_18
        -0x18d3d54d -> :sswitch_17
        -0x117e564a -> :sswitch_16
        -0x3330ef8 -> :sswitch_15
        -0x2a83503 -> :sswitch_14
        0x78 -> :sswitch_13
        0x79 -> :sswitch_12
        0x2ff583 -> :sswitch_11
        0x300c4f -> :sswitch_10
        0x3306ec -> :sswitch_f
        0x337a8b -> :sswitch_e
        0x4b3162e -> :sswitch_d
        0x5a72f63 -> :sswitch_c
        0x63a48b4 -> :sswitch_b
        0x6be2dc6 -> :sswitch_a
        0xcf0d448 -> :sswitch_9
        0x15caa0f0 -> :sswitch_8
        0x17f096af -> :sswitch_7
        0x36b25395 -> :sswitch_6
        0x36b3866c -> :sswitch_5
        0x3d3f8e06 -> :sswitch_4
        0x63a518c2 -> :sswitch_3
        0x6ab59576 -> :sswitch_2
        0x6e2146f6 -> :sswitch_1
        0x72aeea6e -> :sswitch_0
    .end sparse-switch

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
    :pswitch_data_0
    .packed-switch 0x0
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
