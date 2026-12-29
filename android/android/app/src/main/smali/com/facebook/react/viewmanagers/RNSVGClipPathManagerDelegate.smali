.class public Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerDelegate;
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
        "Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface<",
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
    const/16 v3, 0x1d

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
    const/16 v3, 0x1c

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
    const/16 v3, 0x1b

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
    const/16 v3, 0x1a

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
    const/16 v3, 0x19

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
    const/16 v3, 0x18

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
    const/16 v3, 0x17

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
    const/16 v3, 0x16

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
    const/16 v3, 0x15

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
    const/16 v3, 0x14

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
    const/16 v3, 0x13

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
    const/16 v3, 0x12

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
    const/16 v3, 0x11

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
    const/16 v3, 0x10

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
    const/16 v3, 0xf

    .line 193
    .line 194
    goto/16 :goto_0

    .line 195
    .line 196
    :sswitch_f
    const-string v0, "font"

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
    const/16 v3, 0xe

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
    const/16 v3, 0xd

    .line 217
    .line 218
    goto/16 :goto_0

    .line 219
    .line 220
    :sswitch_11
    const-string v0, "strokeDashoffset"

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
    const/16 v3, 0xc

    .line 229
    .line 230
    goto/16 :goto_0

    .line 231
    .line 232
    :sswitch_12
    const-string v0, "fillOpacity"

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
    const/16 v3, 0xb

    .line 241
    .line 242
    goto/16 :goto_0

    .line 243
    .line 244
    :sswitch_13
    const-string v0, "pointerEvents"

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
    const/16 v3, 0xa

    .line 253
    .line 254
    goto/16 :goto_0

    .line 255
    .line 256
    :sswitch_14
    const-string v0, "strokeOpacity"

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
    const/16 v3, 0x9

    .line 265
    .line 266
    goto :goto_0

    .line 267
    :sswitch_15
    const-string v0, "fillRule"

    .line 268
    .line 269
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 270
    .line 271
    .line 272
    move-result v0

    .line 273
    if-eqz v0, :cond_0

    .line 274
    .line 275
    const/16 v3, 0x8

    .line 276
    .line 277
    goto :goto_0

    .line 278
    :sswitch_16
    const-string v0, "fontWeight"

    .line 279
    .line 280
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 281
    .line 282
    .line 283
    move-result v0

    .line 284
    if-eqz v0, :cond_0

    .line 285
    .line 286
    const/4 v3, 0x7

    .line 287
    goto :goto_0

    .line 288
    :sswitch_17
    const-string v0, "stroke"

    .line 289
    .line 290
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 291
    .line 292
    .line 293
    move-result v0

    .line 294
    if-eqz v0, :cond_0

    .line 295
    .line 296
    const/4 v3, 0x6

    .line 297
    goto :goto_0

    .line 298
    :sswitch_18
    const-string v0, "markerMid"

    .line 299
    .line 300
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 301
    .line 302
    .line 303
    move-result v0

    .line 304
    if-eqz v0, :cond_0

    .line 305
    .line 306
    const/4 v3, 0x5

    .line 307
    goto :goto_0

    .line 308
    :sswitch_19
    const-string v0, "markerEnd"

    .line 309
    .line 310
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 311
    .line 312
    .line 313
    move-result v0

    .line 314
    if-eqz v0, :cond_0

    .line 315
    .line 316
    const/4 v3, 0x4

    .line 317
    goto :goto_0

    .line 318
    :sswitch_1a
    const-string v0, "propList"

    .line 319
    .line 320
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 321
    .line 322
    .line 323
    move-result v0

    .line 324
    if-eqz v0, :cond_0

    .line 325
    .line 326
    const/4 v3, 0x3

    .line 327
    goto :goto_0

    .line 328
    :sswitch_1b
    const-string v0, "matrix"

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
    const/4 v3, 0x2

    .line 337
    goto :goto_0

    .line 338
    :sswitch_1c
    const-string v0, "opacity"

    .line 339
    .line 340
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 341
    .line 342
    .line 343
    move-result v0

    .line 344
    if-eqz v0, :cond_0

    .line 345
    .line 346
    move v3, v1

    .line 347
    goto :goto_0

    .line 348
    :sswitch_1d
    const-string v0, "filter"

    .line 349
    .line 350
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 351
    .line 352
    .line 353
    move-result v0

    .line 354
    if-eqz v0, :cond_0

    .line 355
    .line 356
    move v3, v2

    .line 357
    :cond_0
    :goto_0
    const/4 v0, 0x0

    .line 358
    const/high16 v4, 0x3f800000    # 1.0f

    .line 359
    .line 360
    const/4 v5, 0x0

    .line 361
    packed-switch v3, :pswitch_data_0

    .line 362
    .line 363
    .line 364
    invoke-super {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->setProperty(Landroid/view/View;Ljava/lang/String;Ljava/lang/Object;)V

    .line 365
    .line 366
    .line 367
    return-void

    .line 368
    :pswitch_0
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 369
    .line 370
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;

    .line 371
    .line 372
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 373
    .line 374
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 375
    .line 376
    .line 377
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;->setStrokeWidth(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 378
    .line 379
    .line 380
    return-void

    .line 381
    :pswitch_1
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 382
    .line 383
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;

    .line 384
    .line 385
    if-eqz p3, :cond_1

    .line 386
    .line 387
    check-cast p3, Ljava/lang/Boolean;

    .line 388
    .line 389
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 390
    .line 391
    .line 392
    move-result v2

    .line 393
    :cond_1
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;->setResponsible(Landroid/view/View;Z)V

    .line 394
    .line 395
    .line 396
    return-void

    .line 397
    :pswitch_2
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 398
    .line 399
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;

    .line 400
    .line 401
    if-eqz p3, :cond_2

    .line 402
    .line 403
    check-cast p3, Ljava/lang/Double;

    .line 404
    .line 405
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 406
    .line 407
    .line 408
    move-result v2

    .line 409
    :cond_2
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;->setStrokeLinejoin(Landroid/view/View;I)V

    .line 410
    .line 411
    .line 412
    return-void

    .line 413
    :pswitch_3
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 414
    .line 415
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;

    .line 416
    .line 417
    if-eqz p3, :cond_3

    .line 418
    .line 419
    move-object v5, p3

    .line 420
    check-cast v5, Ljava/lang/String;

    .line 421
    .line 422
    :cond_3
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;->setDisplay(Landroid/view/View;Ljava/lang/String;)V

    .line 423
    .line 424
    .line 425
    return-void

    .line 426
    :pswitch_4
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 427
    .line 428
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;

    .line 429
    .line 430
    if-eqz p3, :cond_4

    .line 431
    .line 432
    check-cast p3, Ljava/lang/Double;

    .line 433
    .line 434
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 435
    .line 436
    .line 437
    move-result v2

    .line 438
    :cond_4
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;->setStrokeLinecap(Landroid/view/View;I)V

    .line 439
    .line 440
    .line 441
    return-void

    .line 442
    :pswitch_5
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 443
    .line 444
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;

    .line 445
    .line 446
    if-eqz p3, :cond_5

    .line 447
    .line 448
    check-cast p3, Ljava/lang/Double;

    .line 449
    .line 450
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 451
    .line 452
    .line 453
    move-result v2

    .line 454
    :cond_5
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;->setClipRule(Landroid/view/View;I)V

    .line 455
    .line 456
    .line 457
    return-void

    .line 458
    :pswitch_6
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 459
    .line 460
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;

    .line 461
    .line 462
    if-eqz p3, :cond_6

    .line 463
    .line 464
    move-object v5, p3

    .line 465
    check-cast v5, Ljava/lang/String;

    .line 466
    .line 467
    :cond_6
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;->setClipPath(Landroid/view/View;Ljava/lang/String;)V

    .line 468
    .line 469
    .line 470
    return-void

    .line 471
    :pswitch_7
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 472
    .line 473
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;

    .line 474
    .line 475
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 476
    .line 477
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 478
    .line 479
    .line 480
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;->setStrokeDasharray(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 481
    .line 482
    .line 483
    return-void

    .line 484
    :pswitch_8
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 485
    .line 486
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;

    .line 487
    .line 488
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 489
    .line 490
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 491
    .line 492
    .line 493
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;->setFontSize(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 494
    .line 495
    .line 496
    return-void

    .line 497
    :pswitch_9
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 498
    .line 499
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;

    .line 500
    .line 501
    if-eqz p3, :cond_7

    .line 502
    .line 503
    move-object v5, p3

    .line 504
    check-cast v5, Ljava/lang/String;

    .line 505
    .line 506
    :cond_7
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;->setMarkerStart(Landroid/view/View;Ljava/lang/String;)V

    .line 507
    .line 508
    .line 509
    return-void

    .line 510
    :pswitch_a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 511
    .line 512
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;

    .line 513
    .line 514
    if-eqz p3, :cond_8

    .line 515
    .line 516
    check-cast p3, Ljava/lang/Double;

    .line 517
    .line 518
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 519
    .line 520
    .line 521
    move-result v2

    .line 522
    :cond_8
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;->setVectorEffect(Landroid/view/View;I)V

    .line 523
    .line 524
    .line 525
    return-void

    .line 526
    :pswitch_b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 527
    .line 528
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;

    .line 529
    .line 530
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 531
    .line 532
    .line 533
    move-result-object p2

    .line 534
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 535
    .line 536
    .line 537
    move-result-object p2

    .line 538
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;->setColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 539
    .line 540
    .line 541
    return-void

    .line 542
    :pswitch_c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 543
    .line 544
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;

    .line 545
    .line 546
    if-eqz p3, :cond_9

    .line 547
    .line 548
    check-cast p3, Ljava/lang/Double;

    .line 549
    .line 550
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 551
    .line 552
    .line 553
    move-result v0

    .line 554
    :cond_9
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;->setStrokeMiterlimit(Landroid/view/View;F)V

    .line 555
    .line 556
    .line 557
    return-void

    .line 558
    :pswitch_d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 559
    .line 560
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;

    .line 561
    .line 562
    if-eqz p3, :cond_a

    .line 563
    .line 564
    move-object v5, p3

    .line 565
    check-cast v5, Ljava/lang/String;

    .line 566
    .line 567
    :cond_a
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;->setName(Landroid/view/View;Ljava/lang/String;)V

    .line 568
    .line 569
    .line 570
    return-void

    .line 571
    :pswitch_e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 572
    .line 573
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;

    .line 574
    .line 575
    if-eqz p3, :cond_b

    .line 576
    .line 577
    move-object v5, p3

    .line 578
    check-cast v5, Ljava/lang/String;

    .line 579
    .line 580
    :cond_b
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;->setMask(Landroid/view/View;Ljava/lang/String;)V

    .line 581
    .line 582
    .line 583
    return-void

    .line 584
    :pswitch_f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 585
    .line 586
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;

    .line 587
    .line 588
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 589
    .line 590
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 591
    .line 592
    .line 593
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;->setFont(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 594
    .line 595
    .line 596
    return-void

    .line 597
    :pswitch_10
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 598
    .line 599
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;

    .line 600
    .line 601
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 602
    .line 603
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 604
    .line 605
    .line 606
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;->setFill(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 607
    .line 608
    .line 609
    return-void

    .line 610
    :pswitch_11
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 611
    .line 612
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;

    .line 613
    .line 614
    if-eqz p3, :cond_c

    .line 615
    .line 616
    check-cast p3, Ljava/lang/Double;

    .line 617
    .line 618
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 619
    .line 620
    .line 621
    move-result v0

    .line 622
    :cond_c
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;->setStrokeDashoffset(Landroid/view/View;F)V

    .line 623
    .line 624
    .line 625
    return-void

    .line 626
    :pswitch_12
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 627
    .line 628
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;

    .line 629
    .line 630
    if-eqz p3, :cond_d

    .line 631
    .line 632
    check-cast p3, Ljava/lang/Double;

    .line 633
    .line 634
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 635
    .line 636
    .line 637
    move-result v4

    .line 638
    :cond_d
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;->setFillOpacity(Landroid/view/View;F)V

    .line 639
    .line 640
    .line 641
    return-void

    .line 642
    :pswitch_13
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 643
    .line 644
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;

    .line 645
    .line 646
    if-eqz p3, :cond_e

    .line 647
    .line 648
    move-object v5, p3

    .line 649
    check-cast v5, Ljava/lang/String;

    .line 650
    .line 651
    :cond_e
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;->setPointerEvents(Landroid/view/View;Ljava/lang/String;)V

    .line 652
    .line 653
    .line 654
    return-void

    .line 655
    :pswitch_14
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 656
    .line 657
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;

    .line 658
    .line 659
    if-eqz p3, :cond_f

    .line 660
    .line 661
    check-cast p3, Ljava/lang/Double;

    .line 662
    .line 663
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 664
    .line 665
    .line 666
    move-result v4

    .line 667
    :cond_f
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;->setStrokeOpacity(Landroid/view/View;F)V

    .line 668
    .line 669
    .line 670
    return-void

    .line 671
    :pswitch_15
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 672
    .line 673
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;

    .line 674
    .line 675
    if-eqz p3, :cond_10

    .line 676
    .line 677
    check-cast p3, Ljava/lang/Double;

    .line 678
    .line 679
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 680
    .line 681
    .line 682
    move-result v1

    .line 683
    :cond_10
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;->setFillRule(Landroid/view/View;I)V

    .line 684
    .line 685
    .line 686
    return-void

    .line 687
    :pswitch_16
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 688
    .line 689
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;

    .line 690
    .line 691
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 692
    .line 693
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 694
    .line 695
    .line 696
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;->setFontWeight(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 697
    .line 698
    .line 699
    return-void

    .line 700
    :pswitch_17
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 701
    .line 702
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;

    .line 703
    .line 704
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 705
    .line 706
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 707
    .line 708
    .line 709
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;->setStroke(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 710
    .line 711
    .line 712
    return-void

    .line 713
    :pswitch_18
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 714
    .line 715
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;

    .line 716
    .line 717
    if-eqz p3, :cond_11

    .line 718
    .line 719
    move-object v5, p3

    .line 720
    check-cast v5, Ljava/lang/String;

    .line 721
    .line 722
    :cond_11
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;->setMarkerMid(Landroid/view/View;Ljava/lang/String;)V

    .line 723
    .line 724
    .line 725
    return-void

    .line 726
    :pswitch_19
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 727
    .line 728
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;

    .line 729
    .line 730
    if-eqz p3, :cond_12

    .line 731
    .line 732
    move-object v5, p3

    .line 733
    check-cast v5, Ljava/lang/String;

    .line 734
    .line 735
    :cond_12
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;->setMarkerEnd(Landroid/view/View;Ljava/lang/String;)V

    .line 736
    .line 737
    .line 738
    return-void

    .line 739
    :pswitch_1a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 740
    .line 741
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;

    .line 742
    .line 743
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 744
    .line 745
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;->setPropList(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 746
    .line 747
    .line 748
    return-void

    .line 749
    :pswitch_1b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 750
    .line 751
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;

    .line 752
    .line 753
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 754
    .line 755
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;->setMatrix(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 756
    .line 757
    .line 758
    return-void

    .line 759
    :pswitch_1c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 760
    .line 761
    if-eqz p3, :cond_13

    .line 762
    .line 763
    check-cast p3, Ljava/lang/Double;

    .line 764
    .line 765
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 766
    .line 767
    .line 768
    move-result v4

    .line 769
    :cond_13
    invoke-virtual {p0, p1, v4}, Lcom/facebook/react/uimanager/BaseViewManager;->setOpacity(Landroid/view/View;F)V

    .line 770
    .line 771
    .line 772
    return-void

    .line 773
    :pswitch_1d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 774
    .line 775
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;

    .line 776
    .line 777
    if-eqz p3, :cond_14

    .line 778
    .line 779
    move-object v5, p3

    .line 780
    check-cast v5, Ljava/lang/String;

    .line 781
    .line 782
    :cond_14
    invoke-interface {p0, p1, v5}, Lcom/facebook/react/viewmanagers/RNSVGClipPathManagerInterface;->setFilter(Landroid/view/View;Ljava/lang/String;)V

    .line 783
    .line 784
    .line 785
    return-void

    .line 786
    nop

    .line 787
    :sswitch_data_0
    .sparse-switch
        -0x4bf73488 -> :sswitch_1d
        -0x4b8807f5 -> :sswitch_1c
        -0x4072683f -> :sswitch_1b
        -0x3b3da15f -> :sswitch_1a
        -0x37a9a5bf -> :sswitch_19
        -0x37a98852 -> :sswitch_18
        -0x352a89c8 -> :sswitch_17
        -0x2bc67c59 -> :sswitch_16
        -0x2b7578e1 -> :sswitch_15
        -0x18d3d54d -> :sswitch_14
        -0x117e564a -> :sswitch_13
        -0x3330ef8 -> :sswitch_12
        -0x2a83503 -> :sswitch_11
        0x2ff583 -> :sswitch_10
        0x300c4f -> :sswitch_f
        0x3306ec -> :sswitch_e
        0x337a8b -> :sswitch_d
        0x4b3162e -> :sswitch_c
        0x5a72f63 -> :sswitch_b
        0x63a48b4 -> :sswitch_a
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
    :pswitch_data_0
    .packed-switch 0x0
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
