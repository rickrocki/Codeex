.class public Lcom/facebook/react/viewmanagers/RNSVGPathManagerDelegate;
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
        "Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface<",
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
    const/16 v3, 0x1b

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
    const/16 v3, 0x1a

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
    const/16 v3, 0x19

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
    const/16 v3, 0x18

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
    const/16 v3, 0x17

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
    const/16 v3, 0x16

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
    const/16 v3, 0x15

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
    const/16 v3, 0x14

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
    const/16 v3, 0x13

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
    const/16 v3, 0x12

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
    const/16 v3, 0x11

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
    const/16 v3, 0x10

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
    const/16 v3, 0xf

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
    const/16 v3, 0xe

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
    const/16 v3, 0xd

    .line 193
    .line 194
    goto/16 :goto_0

    .line 195
    .line 196
    :sswitch_f
    const-string v0, "d"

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
    const/16 v3, 0xc

    .line 205
    .line 206
    goto/16 :goto_0

    .line 207
    .line 208
    :sswitch_10
    const-string v0, "strokeDashoffset"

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
    const/16 v3, 0xb

    .line 217
    .line 218
    goto/16 :goto_0

    .line 219
    .line 220
    :sswitch_11
    const-string v0, "fillOpacity"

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
    const/16 v3, 0xa

    .line 229
    .line 230
    goto/16 :goto_0

    .line 231
    .line 232
    :sswitch_12
    const-string v0, "pointerEvents"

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
    const/16 v3, 0x9

    .line 241
    .line 242
    goto :goto_0

    .line 243
    :sswitch_13
    const-string v0, "strokeOpacity"

    .line 244
    .line 245
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 246
    .line 247
    .line 248
    move-result v0

    .line 249
    if-eqz v0, :cond_0

    .line 250
    .line 251
    const/16 v3, 0x8

    .line 252
    .line 253
    goto :goto_0

    .line 254
    :sswitch_14
    const-string v0, "fillRule"

    .line 255
    .line 256
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 257
    .line 258
    .line 259
    move-result v0

    .line 260
    if-eqz v0, :cond_0

    .line 261
    .line 262
    const/4 v3, 0x7

    .line 263
    goto :goto_0

    .line 264
    :sswitch_15
    const-string v0, "stroke"

    .line 265
    .line 266
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 267
    .line 268
    .line 269
    move-result v0

    .line 270
    if-eqz v0, :cond_0

    .line 271
    .line 272
    const/4 v3, 0x6

    .line 273
    goto :goto_0

    .line 274
    :sswitch_16
    const-string v0, "markerMid"

    .line 275
    .line 276
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 277
    .line 278
    .line 279
    move-result v0

    .line 280
    if-eqz v0, :cond_0

    .line 281
    .line 282
    const/4 v3, 0x5

    .line 283
    goto :goto_0

    .line 284
    :sswitch_17
    const-string v0, "markerEnd"

    .line 285
    .line 286
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 287
    .line 288
    .line 289
    move-result v0

    .line 290
    if-eqz v0, :cond_0

    .line 291
    .line 292
    const/4 v3, 0x4

    .line 293
    goto :goto_0

    .line 294
    :sswitch_18
    const-string v0, "propList"

    .line 295
    .line 296
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 297
    .line 298
    .line 299
    move-result v0

    .line 300
    if-eqz v0, :cond_0

    .line 301
    .line 302
    const/4 v3, 0x3

    .line 303
    goto :goto_0

    .line 304
    :sswitch_19
    const-string v0, "matrix"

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
    const/4 v3, 0x2

    .line 313
    goto :goto_0

    .line 314
    :sswitch_1a
    const-string v0, "opacity"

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
    move v3, v1

    .line 323
    goto :goto_0

    .line 324
    :sswitch_1b
    const-string v0, "filter"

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
    move v3, v2

    .line 333
    :cond_0
    :goto_0
    const/4 v0, 0x0

    .line 334
    const/high16 v4, 0x3f800000    # 1.0f

    .line 335
    .line 336
    const/4 v5, 0x0

    .line 337
    packed-switch v3, :pswitch_data_0

    .line 338
    .line 339
    .line 340
    invoke-super {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->setProperty(Landroid/view/View;Ljava/lang/String;Ljava/lang/Object;)V

    .line 341
    .line 342
    .line 343
    return-void

    .line 344
    :pswitch_0
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 345
    .line 346
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;

    .line 347
    .line 348
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 349
    .line 350
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 351
    .line 352
    .line 353
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;->setStrokeWidth(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 354
    .line 355
    .line 356
    return-void

    .line 357
    :pswitch_1
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 358
    .line 359
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;

    .line 360
    .line 361
    if-eqz p3, :cond_1

    .line 362
    .line 363
    check-cast p3, Ljava/lang/Boolean;

    .line 364
    .line 365
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 366
    .line 367
    .line 368
    move-result v2

    .line 369
    :cond_1
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;->setResponsible(Landroid/view/View;Z)V

    .line 370
    .line 371
    .line 372
    return-void

    .line 373
    :pswitch_2
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 374
    .line 375
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;

    .line 376
    .line 377
    if-eqz p3, :cond_2

    .line 378
    .line 379
    check-cast p3, Ljava/lang/Double;

    .line 380
    .line 381
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 382
    .line 383
    .line 384
    move-result v2

    .line 385
    :cond_2
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;->setStrokeLinejoin(Landroid/view/View;I)V

    .line 386
    .line 387
    .line 388
    return-void

    .line 389
    :pswitch_3
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 390
    .line 391
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;

    .line 392
    .line 393
    if-eqz p3, :cond_3

    .line 394
    .line 395
    move-object v5, p3

    .line 396
    check-cast v5, Ljava/lang/String;

    .line 397
    .line 398
    :cond_3
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;->setDisplay(Landroid/view/View;Ljava/lang/String;)V

    .line 399
    .line 400
    .line 401
    return-void

    .line 402
    :pswitch_4
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 403
    .line 404
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;

    .line 405
    .line 406
    if-eqz p3, :cond_4

    .line 407
    .line 408
    check-cast p3, Ljava/lang/Double;

    .line 409
    .line 410
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 411
    .line 412
    .line 413
    move-result v2

    .line 414
    :cond_4
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;->setStrokeLinecap(Landroid/view/View;I)V

    .line 415
    .line 416
    .line 417
    return-void

    .line 418
    :pswitch_5
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 419
    .line 420
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;

    .line 421
    .line 422
    if-eqz p3, :cond_5

    .line 423
    .line 424
    check-cast p3, Ljava/lang/Double;

    .line 425
    .line 426
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 427
    .line 428
    .line 429
    move-result v2

    .line 430
    :cond_5
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;->setClipRule(Landroid/view/View;I)V

    .line 431
    .line 432
    .line 433
    return-void

    .line 434
    :pswitch_6
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 435
    .line 436
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;

    .line 437
    .line 438
    if-eqz p3, :cond_6

    .line 439
    .line 440
    move-object v5, p3

    .line 441
    check-cast v5, Ljava/lang/String;

    .line 442
    .line 443
    :cond_6
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;->setClipPath(Landroid/view/View;Ljava/lang/String;)V

    .line 444
    .line 445
    .line 446
    return-void

    .line 447
    :pswitch_7
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 448
    .line 449
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;

    .line 450
    .line 451
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 452
    .line 453
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 454
    .line 455
    .line 456
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;->setStrokeDasharray(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 457
    .line 458
    .line 459
    return-void

    .line 460
    :pswitch_8
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 461
    .line 462
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;

    .line 463
    .line 464
    if-eqz p3, :cond_7

    .line 465
    .line 466
    move-object v5, p3

    .line 467
    check-cast v5, Ljava/lang/String;

    .line 468
    .line 469
    :cond_7
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;->setMarkerStart(Landroid/view/View;Ljava/lang/String;)V

    .line 470
    .line 471
    .line 472
    return-void

    .line 473
    :pswitch_9
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 474
    .line 475
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;

    .line 476
    .line 477
    if-eqz p3, :cond_8

    .line 478
    .line 479
    check-cast p3, Ljava/lang/Double;

    .line 480
    .line 481
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 482
    .line 483
    .line 484
    move-result v2

    .line 485
    :cond_8
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;->setVectorEffect(Landroid/view/View;I)V

    .line 486
    .line 487
    .line 488
    return-void

    .line 489
    :pswitch_a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 490
    .line 491
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;

    .line 492
    .line 493
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 494
    .line 495
    .line 496
    move-result-object p2

    .line 497
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 498
    .line 499
    .line 500
    move-result-object p2

    .line 501
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;->setColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 502
    .line 503
    .line 504
    return-void

    .line 505
    :pswitch_b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 506
    .line 507
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;

    .line 508
    .line 509
    if-eqz p3, :cond_9

    .line 510
    .line 511
    check-cast p3, Ljava/lang/Double;

    .line 512
    .line 513
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 514
    .line 515
    .line 516
    move-result v0

    .line 517
    :cond_9
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;->setStrokeMiterlimit(Landroid/view/View;F)V

    .line 518
    .line 519
    .line 520
    return-void

    .line 521
    :pswitch_c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 522
    .line 523
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;

    .line 524
    .line 525
    if-eqz p3, :cond_a

    .line 526
    .line 527
    move-object v5, p3

    .line 528
    check-cast v5, Ljava/lang/String;

    .line 529
    .line 530
    :cond_a
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;->setName(Landroid/view/View;Ljava/lang/String;)V

    .line 531
    .line 532
    .line 533
    return-void

    .line 534
    :pswitch_d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 535
    .line 536
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;

    .line 537
    .line 538
    if-eqz p3, :cond_b

    .line 539
    .line 540
    move-object v5, p3

    .line 541
    check-cast v5, Ljava/lang/String;

    .line 542
    .line 543
    :cond_b
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;->setMask(Landroid/view/View;Ljava/lang/String;)V

    .line 544
    .line 545
    .line 546
    return-void

    .line 547
    :pswitch_e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 548
    .line 549
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;

    .line 550
    .line 551
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 552
    .line 553
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 554
    .line 555
    .line 556
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;->setFill(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 557
    .line 558
    .line 559
    return-void

    .line 560
    :pswitch_f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 561
    .line 562
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;

    .line 563
    .line 564
    if-eqz p3, :cond_c

    .line 565
    .line 566
    move-object v5, p3

    .line 567
    check-cast v5, Ljava/lang/String;

    .line 568
    .line 569
    :cond_c
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;->setD(Landroid/view/View;Ljava/lang/String;)V

    .line 570
    .line 571
    .line 572
    return-void

    .line 573
    :pswitch_10
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 574
    .line 575
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;

    .line 576
    .line 577
    if-eqz p3, :cond_d

    .line 578
    .line 579
    check-cast p3, Ljava/lang/Double;

    .line 580
    .line 581
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 582
    .line 583
    .line 584
    move-result v0

    .line 585
    :cond_d
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;->setStrokeDashoffset(Landroid/view/View;F)V

    .line 586
    .line 587
    .line 588
    return-void

    .line 589
    :pswitch_11
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 590
    .line 591
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;

    .line 592
    .line 593
    if-eqz p3, :cond_e

    .line 594
    .line 595
    check-cast p3, Ljava/lang/Double;

    .line 596
    .line 597
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 598
    .line 599
    .line 600
    move-result v4

    .line 601
    :cond_e
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;->setFillOpacity(Landroid/view/View;F)V

    .line 602
    .line 603
    .line 604
    return-void

    .line 605
    :pswitch_12
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 606
    .line 607
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;

    .line 608
    .line 609
    if-eqz p3, :cond_f

    .line 610
    .line 611
    move-object v5, p3

    .line 612
    check-cast v5, Ljava/lang/String;

    .line 613
    .line 614
    :cond_f
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;->setPointerEvents(Landroid/view/View;Ljava/lang/String;)V

    .line 615
    .line 616
    .line 617
    return-void

    .line 618
    :pswitch_13
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 619
    .line 620
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;

    .line 621
    .line 622
    if-eqz p3, :cond_10

    .line 623
    .line 624
    check-cast p3, Ljava/lang/Double;

    .line 625
    .line 626
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 627
    .line 628
    .line 629
    move-result v4

    .line 630
    :cond_10
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;->setStrokeOpacity(Landroid/view/View;F)V

    .line 631
    .line 632
    .line 633
    return-void

    .line 634
    :pswitch_14
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 635
    .line 636
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;

    .line 637
    .line 638
    if-eqz p3, :cond_11

    .line 639
    .line 640
    check-cast p3, Ljava/lang/Double;

    .line 641
    .line 642
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 643
    .line 644
    .line 645
    move-result v1

    .line 646
    :cond_11
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;->setFillRule(Landroid/view/View;I)V

    .line 647
    .line 648
    .line 649
    return-void

    .line 650
    :pswitch_15
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 651
    .line 652
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;

    .line 653
    .line 654
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 655
    .line 656
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 657
    .line 658
    .line 659
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;->setStroke(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 660
    .line 661
    .line 662
    return-void

    .line 663
    :pswitch_16
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 664
    .line 665
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;

    .line 666
    .line 667
    if-eqz p3, :cond_12

    .line 668
    .line 669
    move-object v5, p3

    .line 670
    check-cast v5, Ljava/lang/String;

    .line 671
    .line 672
    :cond_12
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;->setMarkerMid(Landroid/view/View;Ljava/lang/String;)V

    .line 673
    .line 674
    .line 675
    return-void

    .line 676
    :pswitch_17
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 677
    .line 678
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;

    .line 679
    .line 680
    if-eqz p3, :cond_13

    .line 681
    .line 682
    move-object v5, p3

    .line 683
    check-cast v5, Ljava/lang/String;

    .line 684
    .line 685
    :cond_13
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;->setMarkerEnd(Landroid/view/View;Ljava/lang/String;)V

    .line 686
    .line 687
    .line 688
    return-void

    .line 689
    :pswitch_18
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 690
    .line 691
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;

    .line 692
    .line 693
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 694
    .line 695
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;->setPropList(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 696
    .line 697
    .line 698
    return-void

    .line 699
    :pswitch_19
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 700
    .line 701
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;

    .line 702
    .line 703
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 704
    .line 705
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;->setMatrix(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 706
    .line 707
    .line 708
    return-void

    .line 709
    :pswitch_1a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 710
    .line 711
    if-eqz p3, :cond_14

    .line 712
    .line 713
    check-cast p3, Ljava/lang/Double;

    .line 714
    .line 715
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 716
    .line 717
    .line 718
    move-result v4

    .line 719
    :cond_14
    invoke-virtual {p0, p1, v4}, Lcom/facebook/react/uimanager/BaseViewManager;->setOpacity(Landroid/view/View;F)V

    .line 720
    .line 721
    .line 722
    return-void

    .line 723
    :pswitch_1b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 724
    .line 725
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;

    .line 726
    .line 727
    if-eqz p3, :cond_15

    .line 728
    .line 729
    move-object v5, p3

    .line 730
    check-cast v5, Ljava/lang/String;

    .line 731
    .line 732
    :cond_15
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGPathManagerInterface;->setFilter(Landroid/view/View;Ljava/lang/String;)V

    .line 733
    .line 734
    .line 735
    return-void

    .line 736
    nop

    .line 737
    :sswitch_data_0
    .sparse-switch
        -0x4bf73488 -> :sswitch_1b
        -0x4b8807f5 -> :sswitch_1a
        -0x4072683f -> :sswitch_19
        -0x3b3da15f -> :sswitch_18
        -0x37a9a5bf -> :sswitch_17
        -0x37a98852 -> :sswitch_16
        -0x352a89c8 -> :sswitch_15
        -0x2b7578e1 -> :sswitch_14
        -0x18d3d54d -> :sswitch_13
        -0x117e564a -> :sswitch_12
        -0x3330ef8 -> :sswitch_11
        -0x2a83503 -> :sswitch_10
        0x64 -> :sswitch_f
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

    .line 738
    .line 739
    .line 740
    .line 741
    .line 742
    .line 743
    .line 744
    .line 745
    .line 746
    .line 747
    .line 748
    .line 749
    .line 750
    .line 751
    .line 752
    .line 753
    .line 754
    .line 755
    .line 756
    .line 757
    .line 758
    .line 759
    .line 760
    .line 761
    .line 762
    .line 763
    .line 764
    .line 765
    .line 766
    .line 767
    .line 768
    .line 769
    .line 770
    .line 771
    .line 772
    .line 773
    .line 774
    .line 775
    .line 776
    .line 777
    .line 778
    .line 779
    .line 780
    .line 781
    .line 782
    .line 783
    .line 784
    .line 785
    .line 786
    .line 787
    .line 788
    .line 789
    .line 790
    .line 791
    .line 792
    .line 793
    .line 794
    .line 795
    .line 796
    .line 797
    .line 798
    .line 799
    .line 800
    .line 801
    .line 802
    .line 803
    .line 804
    .line 805
    .line 806
    .line 807
    .line 808
    .line 809
    .line 810
    .line 811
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
    :pswitch_data_0
    .packed-switch 0x0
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
