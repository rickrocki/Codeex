.class public Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerDelegate;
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
        "Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface<",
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
    const/16 v3, 0x1e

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
    const/16 v3, 0x1d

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
    const/16 v3, 0x1c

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
    const/16 v3, 0x1b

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
    const/16 v3, 0x1a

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
    const/16 v3, 0x19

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
    const/16 v3, 0x18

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
    const/16 v3, 0x17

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
    const/16 v3, 0x16

    .line 121
    .line 122
    goto/16 :goto_0

    .line 123
    .line 124
    :sswitch_9
    const-string v0, "vectorEffect"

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
    const/16 v3, 0x15

    .line 133
    .line 134
    goto/16 :goto_0

    .line 135
    .line 136
    :sswitch_a
    const-string v0, "color"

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
    const/16 v3, 0x14

    .line 145
    .line 146
    goto/16 :goto_0

    .line 147
    .line 148
    :sswitch_b
    const-string v0, "strokeMiterlimit"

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
    const/16 v3, 0x13

    .line 157
    .line 158
    goto/16 :goto_0

    .line 159
    .line 160
    :sswitch_c
    const-string v0, "name"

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
    const/16 v3, 0x12

    .line 169
    .line 170
    goto/16 :goto_0

    .line 171
    .line 172
    :sswitch_d
    const-string v0, "mask"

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
    const/16 v3, 0x11

    .line 181
    .line 182
    goto/16 :goto_0

    .line 183
    .line 184
    :sswitch_e
    const-string v0, "fill"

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
    const/16 v3, 0x10

    .line 193
    .line 194
    goto/16 :goto_0

    .line 195
    .line 196
    :sswitch_f
    const-string v0, "ry"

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
    const/16 v3, 0xf

    .line 205
    .line 206
    goto/16 :goto_0

    .line 207
    .line 208
    :sswitch_10
    const-string v0, "rx"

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
    const/16 v3, 0xe

    .line 217
    .line 218
    goto/16 :goto_0

    .line 219
    .line 220
    :sswitch_11
    const-string v0, "cy"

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
    const/16 v3, 0xd

    .line 229
    .line 230
    goto/16 :goto_0

    .line 231
    .line 232
    :sswitch_12
    const-string v0, "cx"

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
    const/16 v3, 0xc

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
    const/16 v3, 0xb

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
    const/16 v3, 0xa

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
    const/16 v3, 0x9

    .line 277
    .line 278
    goto :goto_0

    .line 279
    :sswitch_16
    const-string v0, "strokeOpacity"

    .line 280
    .line 281
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 282
    .line 283
    .line 284
    move-result v0

    .line 285
    if-eqz v0, :cond_0

    .line 286
    .line 287
    const/16 v3, 0x8

    .line 288
    .line 289
    goto :goto_0

    .line 290
    :sswitch_17
    const-string v0, "fillRule"

    .line 291
    .line 292
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 293
    .line 294
    .line 295
    move-result v0

    .line 296
    if-eqz v0, :cond_0

    .line 297
    .line 298
    const/4 v3, 0x7

    .line 299
    goto :goto_0

    .line 300
    :sswitch_18
    const-string v0, "stroke"

    .line 301
    .line 302
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 303
    .line 304
    .line 305
    move-result v0

    .line 306
    if-eqz v0, :cond_0

    .line 307
    .line 308
    const/4 v3, 0x6

    .line 309
    goto :goto_0

    .line 310
    :sswitch_19
    const-string v0, "markerMid"

    .line 311
    .line 312
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 313
    .line 314
    .line 315
    move-result v0

    .line 316
    if-eqz v0, :cond_0

    .line 317
    .line 318
    const/4 v3, 0x5

    .line 319
    goto :goto_0

    .line 320
    :sswitch_1a
    const-string v0, "markerEnd"

    .line 321
    .line 322
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 323
    .line 324
    .line 325
    move-result v0

    .line 326
    if-eqz v0, :cond_0

    .line 327
    .line 328
    const/4 v3, 0x4

    .line 329
    goto :goto_0

    .line 330
    :sswitch_1b
    const-string v0, "propList"

    .line 331
    .line 332
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 333
    .line 334
    .line 335
    move-result v0

    .line 336
    if-eqz v0, :cond_0

    .line 337
    .line 338
    const/4 v3, 0x3

    .line 339
    goto :goto_0

    .line 340
    :sswitch_1c
    const-string v0, "matrix"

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
    const/4 v3, 0x2

    .line 349
    goto :goto_0

    .line 350
    :sswitch_1d
    const-string v0, "opacity"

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
    move v3, v1

    .line 359
    goto :goto_0

    .line 360
    :sswitch_1e
    const-string v0, "filter"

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
    move v3, v2

    .line 369
    :cond_0
    :goto_0
    const/4 v0, 0x0

    .line 370
    const/high16 v4, 0x3f800000    # 1.0f

    .line 371
    .line 372
    const/4 v5, 0x0

    .line 373
    packed-switch v3, :pswitch_data_0

    .line 374
    .line 375
    .line 376
    invoke-super {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->setProperty(Landroid/view/View;Ljava/lang/String;Ljava/lang/Object;)V

    .line 377
    .line 378
    .line 379
    return-void

    .line 380
    :pswitch_0
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 381
    .line 382
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;

    .line 383
    .line 384
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 385
    .line 386
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 387
    .line 388
    .line 389
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;->setStrokeWidth(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 390
    .line 391
    .line 392
    return-void

    .line 393
    :pswitch_1
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 394
    .line 395
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;

    .line 396
    .line 397
    if-eqz p3, :cond_1

    .line 398
    .line 399
    check-cast p3, Ljava/lang/Boolean;

    .line 400
    .line 401
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 402
    .line 403
    .line 404
    move-result v2

    .line 405
    :cond_1
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;->setResponsible(Landroid/view/View;Z)V

    .line 406
    .line 407
    .line 408
    return-void

    .line 409
    :pswitch_2
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 410
    .line 411
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;

    .line 412
    .line 413
    if-eqz p3, :cond_2

    .line 414
    .line 415
    check-cast p3, Ljava/lang/Double;

    .line 416
    .line 417
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 418
    .line 419
    .line 420
    move-result v2

    .line 421
    :cond_2
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;->setStrokeLinejoin(Landroid/view/View;I)V

    .line 422
    .line 423
    .line 424
    return-void

    .line 425
    :pswitch_3
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 426
    .line 427
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;

    .line 428
    .line 429
    if-eqz p3, :cond_3

    .line 430
    .line 431
    move-object v5, p3

    .line 432
    check-cast v5, Ljava/lang/String;

    .line 433
    .line 434
    :cond_3
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;->setDisplay(Landroid/view/View;Ljava/lang/String;)V

    .line 435
    .line 436
    .line 437
    return-void

    .line 438
    :pswitch_4
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 439
    .line 440
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;

    .line 441
    .line 442
    if-eqz p3, :cond_4

    .line 443
    .line 444
    check-cast p3, Ljava/lang/Double;

    .line 445
    .line 446
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 447
    .line 448
    .line 449
    move-result v2

    .line 450
    :cond_4
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;->setStrokeLinecap(Landroid/view/View;I)V

    .line 451
    .line 452
    .line 453
    return-void

    .line 454
    :pswitch_5
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 455
    .line 456
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;

    .line 457
    .line 458
    if-eqz p3, :cond_5

    .line 459
    .line 460
    check-cast p3, Ljava/lang/Double;

    .line 461
    .line 462
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 463
    .line 464
    .line 465
    move-result v2

    .line 466
    :cond_5
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;->setClipRule(Landroid/view/View;I)V

    .line 467
    .line 468
    .line 469
    return-void

    .line 470
    :pswitch_6
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 471
    .line 472
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;

    .line 473
    .line 474
    if-eqz p3, :cond_6

    .line 475
    .line 476
    move-object v5, p3

    .line 477
    check-cast v5, Ljava/lang/String;

    .line 478
    .line 479
    :cond_6
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;->setClipPath(Landroid/view/View;Ljava/lang/String;)V

    .line 480
    .line 481
    .line 482
    return-void

    .line 483
    :pswitch_7
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 484
    .line 485
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;

    .line 486
    .line 487
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 488
    .line 489
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 490
    .line 491
    .line 492
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;->setStrokeDasharray(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 493
    .line 494
    .line 495
    return-void

    .line 496
    :pswitch_8
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 497
    .line 498
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;

    .line 499
    .line 500
    if-eqz p3, :cond_7

    .line 501
    .line 502
    move-object v5, p3

    .line 503
    check-cast v5, Ljava/lang/String;

    .line 504
    .line 505
    :cond_7
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;->setMarkerStart(Landroid/view/View;Ljava/lang/String;)V

    .line 506
    .line 507
    .line 508
    return-void

    .line 509
    :pswitch_9
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 510
    .line 511
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;

    .line 512
    .line 513
    if-eqz p3, :cond_8

    .line 514
    .line 515
    check-cast p3, Ljava/lang/Double;

    .line 516
    .line 517
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 518
    .line 519
    .line 520
    move-result v2

    .line 521
    :cond_8
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;->setVectorEffect(Landroid/view/View;I)V

    .line 522
    .line 523
    .line 524
    return-void

    .line 525
    :pswitch_a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 526
    .line 527
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;

    .line 528
    .line 529
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 530
    .line 531
    .line 532
    move-result-object p2

    .line 533
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 534
    .line 535
    .line 536
    move-result-object p2

    .line 537
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;->setColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 538
    .line 539
    .line 540
    return-void

    .line 541
    :pswitch_b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 542
    .line 543
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;

    .line 544
    .line 545
    if-eqz p3, :cond_9

    .line 546
    .line 547
    check-cast p3, Ljava/lang/Double;

    .line 548
    .line 549
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 550
    .line 551
    .line 552
    move-result v0

    .line 553
    :cond_9
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;->setStrokeMiterlimit(Landroid/view/View;F)V

    .line 554
    .line 555
    .line 556
    return-void

    .line 557
    :pswitch_c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 558
    .line 559
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;

    .line 560
    .line 561
    if-eqz p3, :cond_a

    .line 562
    .line 563
    move-object v5, p3

    .line 564
    check-cast v5, Ljava/lang/String;

    .line 565
    .line 566
    :cond_a
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;->setName(Landroid/view/View;Ljava/lang/String;)V

    .line 567
    .line 568
    .line 569
    return-void

    .line 570
    :pswitch_d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 571
    .line 572
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;

    .line 573
    .line 574
    if-eqz p3, :cond_b

    .line 575
    .line 576
    move-object v5, p3

    .line 577
    check-cast v5, Ljava/lang/String;

    .line 578
    .line 579
    :cond_b
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;->setMask(Landroid/view/View;Ljava/lang/String;)V

    .line 580
    .line 581
    .line 582
    return-void

    .line 583
    :pswitch_e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 584
    .line 585
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;

    .line 586
    .line 587
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 588
    .line 589
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 590
    .line 591
    .line 592
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;->setFill(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 593
    .line 594
    .line 595
    return-void

    .line 596
    :pswitch_f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 597
    .line 598
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;

    .line 599
    .line 600
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 601
    .line 602
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 603
    .line 604
    .line 605
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;->setRy(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 606
    .line 607
    .line 608
    return-void

    .line 609
    :pswitch_10
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 610
    .line 611
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;

    .line 612
    .line 613
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 614
    .line 615
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 616
    .line 617
    .line 618
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;->setRx(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 619
    .line 620
    .line 621
    return-void

    .line 622
    :pswitch_11
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 623
    .line 624
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;

    .line 625
    .line 626
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 627
    .line 628
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 629
    .line 630
    .line 631
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;->setCy(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 632
    .line 633
    .line 634
    return-void

    .line 635
    :pswitch_12
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 636
    .line 637
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;

    .line 638
    .line 639
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 640
    .line 641
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 642
    .line 643
    .line 644
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;->setCx(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 645
    .line 646
    .line 647
    return-void

    .line 648
    :pswitch_13
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 649
    .line 650
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;

    .line 651
    .line 652
    if-eqz p3, :cond_c

    .line 653
    .line 654
    check-cast p3, Ljava/lang/Double;

    .line 655
    .line 656
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 657
    .line 658
    .line 659
    move-result v0

    .line 660
    :cond_c
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;->setStrokeDashoffset(Landroid/view/View;F)V

    .line 661
    .line 662
    .line 663
    return-void

    .line 664
    :pswitch_14
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 665
    .line 666
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;

    .line 667
    .line 668
    if-eqz p3, :cond_d

    .line 669
    .line 670
    check-cast p3, Ljava/lang/Double;

    .line 671
    .line 672
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 673
    .line 674
    .line 675
    move-result v4

    .line 676
    :cond_d
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;->setFillOpacity(Landroid/view/View;F)V

    .line 677
    .line 678
    .line 679
    return-void

    .line 680
    :pswitch_15
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 681
    .line 682
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;

    .line 683
    .line 684
    if-eqz p3, :cond_e

    .line 685
    .line 686
    move-object v5, p3

    .line 687
    check-cast v5, Ljava/lang/String;

    .line 688
    .line 689
    :cond_e
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;->setPointerEvents(Landroid/view/View;Ljava/lang/String;)V

    .line 690
    .line 691
    .line 692
    return-void

    .line 693
    :pswitch_16
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 694
    .line 695
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;

    .line 696
    .line 697
    if-eqz p3, :cond_f

    .line 698
    .line 699
    check-cast p3, Ljava/lang/Double;

    .line 700
    .line 701
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 702
    .line 703
    .line 704
    move-result v4

    .line 705
    :cond_f
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;->setStrokeOpacity(Landroid/view/View;F)V

    .line 706
    .line 707
    .line 708
    return-void

    .line 709
    :pswitch_17
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 710
    .line 711
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;

    .line 712
    .line 713
    if-eqz p3, :cond_10

    .line 714
    .line 715
    check-cast p3, Ljava/lang/Double;

    .line 716
    .line 717
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 718
    .line 719
    .line 720
    move-result v1

    .line 721
    :cond_10
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;->setFillRule(Landroid/view/View;I)V

    .line 722
    .line 723
    .line 724
    return-void

    .line 725
    :pswitch_18
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 726
    .line 727
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;

    .line 728
    .line 729
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 730
    .line 731
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 732
    .line 733
    .line 734
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;->setStroke(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 735
    .line 736
    .line 737
    return-void

    .line 738
    :pswitch_19
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 739
    .line 740
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;

    .line 741
    .line 742
    if-eqz p3, :cond_11

    .line 743
    .line 744
    move-object v5, p3

    .line 745
    check-cast v5, Ljava/lang/String;

    .line 746
    .line 747
    :cond_11
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;->setMarkerMid(Landroid/view/View;Ljava/lang/String;)V

    .line 748
    .line 749
    .line 750
    return-void

    .line 751
    :pswitch_1a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 752
    .line 753
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;

    .line 754
    .line 755
    if-eqz p3, :cond_12

    .line 756
    .line 757
    move-object v5, p3

    .line 758
    check-cast v5, Ljava/lang/String;

    .line 759
    .line 760
    :cond_12
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;->setMarkerEnd(Landroid/view/View;Ljava/lang/String;)V

    .line 761
    .line 762
    .line 763
    return-void

    .line 764
    :pswitch_1b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 765
    .line 766
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;

    .line 767
    .line 768
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 769
    .line 770
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;->setPropList(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 771
    .line 772
    .line 773
    return-void

    .line 774
    :pswitch_1c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 775
    .line 776
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;

    .line 777
    .line 778
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 779
    .line 780
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;->setMatrix(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 781
    .line 782
    .line 783
    return-void

    .line 784
    :pswitch_1d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 785
    .line 786
    if-eqz p3, :cond_13

    .line 787
    .line 788
    check-cast p3, Ljava/lang/Double;

    .line 789
    .line 790
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 791
    .line 792
    .line 793
    move-result v4

    .line 794
    :cond_13
    invoke-virtual {p0, p1, v4}, Lcom/facebook/react/uimanager/BaseViewManager;->setOpacity(Landroid/view/View;F)V

    .line 795
    .line 796
    .line 797
    return-void

    .line 798
    :pswitch_1e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 799
    .line 800
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;

    .line 801
    .line 802
    if-eqz p3, :cond_14

    .line 803
    .line 804
    move-object v5, p3

    .line 805
    check-cast v5, Ljava/lang/String;

    .line 806
    .line 807
    :cond_14
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGEllipseManagerInterface;->setFilter(Landroid/view/View;Ljava/lang/String;)V

    .line 808
    .line 809
    .line 810
    return-void

    .line 811
    :sswitch_data_0
    .sparse-switch
        -0x4bf73488 -> :sswitch_1e
        -0x4b8807f5 -> :sswitch_1d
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
        0xc75 -> :sswitch_12
        0xc76 -> :sswitch_11
        0xe46 -> :sswitch_10
        0xe47 -> :sswitch_f
        0x2ff583 -> :sswitch_e
        0x3306ec -> :sswitch_d
        0x337a8b -> :sswitch_c
        0x4b3162e -> :sswitch_b
        0x5a72f63 -> :sswitch_a
        0x63a48b4 -> :sswitch_9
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

    .line 812
    .line 813
    .line 814
    .line 815
    .line 816
    .line 817
    .line 818
    .line 819
    .line 820
    .line 821
    .line 822
    .line 823
    .line 824
    .line 825
    .line 826
    .line 827
    .line 828
    .line 829
    .line 830
    .line 831
    .line 832
    .line 833
    .line 834
    .line 835
    .line 836
    .line 837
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
    :pswitch_data_0
    .packed-switch 0x0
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
