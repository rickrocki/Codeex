.class public Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerDelegate;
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
        "Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface<",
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
    .locals 3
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
    const/4 v1, 0x0

    .line 9
    const/4 v2, -0x1

    .line 10
    sparse-switch v0, :sswitch_data_0

    .line 11
    .line 12
    .line 13
    goto/16 :goto_0

    .line 14
    .line 15
    :sswitch_0
    const-string v0, "responsible"

    .line 16
    .line 17
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    if-eqz v0, :cond_0

    .line 22
    .line 23
    const/16 v2, 0x14

    .line 24
    .line 25
    goto/16 :goto_0

    .line 26
    .line 27
    :sswitch_1
    const-string v0, "gradientTransform"

    .line 28
    .line 29
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 30
    .line 31
    .line 32
    move-result v0

    .line 33
    if-eqz v0, :cond_0

    .line 34
    .line 35
    const/16 v2, 0x13

    .line 36
    .line 37
    goto/16 :goto_0

    .line 38
    .line 39
    :sswitch_2
    const-string v0, "display"

    .line 40
    .line 41
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 42
    .line 43
    .line 44
    move-result v0

    .line 45
    if-eqz v0, :cond_0

    .line 46
    .line 47
    const/16 v2, 0x12

    .line 48
    .line 49
    goto/16 :goto_0

    .line 50
    .line 51
    :sswitch_3
    const-string v0, "clipRule"

    .line 52
    .line 53
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 54
    .line 55
    .line 56
    move-result v0

    .line 57
    if-eqz v0, :cond_0

    .line 58
    .line 59
    const/16 v2, 0x11

    .line 60
    .line 61
    goto/16 :goto_0

    .line 62
    .line 63
    :sswitch_4
    const-string v0, "clipPath"

    .line 64
    .line 65
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 66
    .line 67
    .line 68
    move-result v0

    .line 69
    if-eqz v0, :cond_0

    .line 70
    .line 71
    const/16 v2, 0x10

    .line 72
    .line 73
    goto/16 :goto_0

    .line 74
    .line 75
    :sswitch_5
    const-string v0, "markerStart"

    .line 76
    .line 77
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 78
    .line 79
    .line 80
    move-result v0

    .line 81
    if-eqz v0, :cond_0

    .line 82
    .line 83
    const/16 v2, 0xf

    .line 84
    .line 85
    goto/16 :goto_0

    .line 86
    .line 87
    :sswitch_6
    const-string v0, "gradient"

    .line 88
    .line 89
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 90
    .line 91
    .line 92
    move-result v0

    .line 93
    if-eqz v0, :cond_0

    .line 94
    .line 95
    const/16 v2, 0xe

    .line 96
    .line 97
    goto/16 :goto_0

    .line 98
    .line 99
    :sswitch_7
    const-string v0, "name"

    .line 100
    .line 101
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 102
    .line 103
    .line 104
    move-result v0

    .line 105
    if-eqz v0, :cond_0

    .line 106
    .line 107
    const/16 v2, 0xd

    .line 108
    .line 109
    goto/16 :goto_0

    .line 110
    .line 111
    :sswitch_8
    const-string v0, "mask"

    .line 112
    .line 113
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 114
    .line 115
    .line 116
    move-result v0

    .line 117
    if-eqz v0, :cond_0

    .line 118
    .line 119
    const/16 v2, 0xc

    .line 120
    .line 121
    goto/16 :goto_0

    .line 122
    .line 123
    :sswitch_9
    const-string v0, "ry"

    .line 124
    .line 125
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 126
    .line 127
    .line 128
    move-result v0

    .line 129
    if-eqz v0, :cond_0

    .line 130
    .line 131
    const/16 v2, 0xb

    .line 132
    .line 133
    goto/16 :goto_0

    .line 134
    .line 135
    :sswitch_a
    const-string v0, "rx"

    .line 136
    .line 137
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 138
    .line 139
    .line 140
    move-result v0

    .line 141
    if-eqz v0, :cond_0

    .line 142
    .line 143
    const/16 v2, 0xa

    .line 144
    .line 145
    goto/16 :goto_0

    .line 146
    .line 147
    :sswitch_b
    const-string v0, "fy"

    .line 148
    .line 149
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 150
    .line 151
    .line 152
    move-result v0

    .line 153
    if-eqz v0, :cond_0

    .line 154
    .line 155
    const/16 v2, 0x9

    .line 156
    .line 157
    goto :goto_0

    .line 158
    :sswitch_c
    const-string v0, "fx"

    .line 159
    .line 160
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 161
    .line 162
    .line 163
    move-result v0

    .line 164
    if-eqz v0, :cond_0

    .line 165
    .line 166
    const/16 v2, 0x8

    .line 167
    .line 168
    goto :goto_0

    .line 169
    :sswitch_d
    const-string v0, "cy"

    .line 170
    .line 171
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 172
    .line 173
    .line 174
    move-result v0

    .line 175
    if-eqz v0, :cond_0

    .line 176
    .line 177
    const/4 v2, 0x7

    .line 178
    goto :goto_0

    .line 179
    :sswitch_e
    const-string v0, "cx"

    .line 180
    .line 181
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 182
    .line 183
    .line 184
    move-result v0

    .line 185
    if-eqz v0, :cond_0

    .line 186
    .line 187
    const/4 v2, 0x6

    .line 188
    goto :goto_0

    .line 189
    :sswitch_f
    const-string v0, "pointerEvents"

    .line 190
    .line 191
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 192
    .line 193
    .line 194
    move-result v0

    .line 195
    if-eqz v0, :cond_0

    .line 196
    .line 197
    const/4 v2, 0x5

    .line 198
    goto :goto_0

    .line 199
    :sswitch_10
    const-string v0, "markerMid"

    .line 200
    .line 201
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 202
    .line 203
    .line 204
    move-result v0

    .line 205
    if-eqz v0, :cond_0

    .line 206
    .line 207
    const/4 v2, 0x4

    .line 208
    goto :goto_0

    .line 209
    :sswitch_11
    const-string v0, "markerEnd"

    .line 210
    .line 211
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 212
    .line 213
    .line 214
    move-result v0

    .line 215
    if-eqz v0, :cond_0

    .line 216
    .line 217
    const/4 v2, 0x3

    .line 218
    goto :goto_0

    .line 219
    :sswitch_12
    const-string v0, "matrix"

    .line 220
    .line 221
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 222
    .line 223
    .line 224
    move-result v0

    .line 225
    if-eqz v0, :cond_0

    .line 226
    .line 227
    const/4 v2, 0x2

    .line 228
    goto :goto_0

    .line 229
    :sswitch_13
    const-string v0, "opacity"

    .line 230
    .line 231
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 232
    .line 233
    .line 234
    move-result v0

    .line 235
    if-eqz v0, :cond_0

    .line 236
    .line 237
    const/4 v2, 0x1

    .line 238
    goto :goto_0

    .line 239
    :sswitch_14
    const-string v0, "gradientUnits"

    .line 240
    .line 241
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 242
    .line 243
    .line 244
    move-result v0

    .line 245
    if-eqz v0, :cond_0

    .line 246
    .line 247
    move v2, v1

    .line 248
    :cond_0
    :goto_0
    const/4 v0, 0x0

    .line 249
    packed-switch v2, :pswitch_data_0

    .line 250
    .line 251
    .line 252
    invoke-super {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->setProperty(Landroid/view/View;Ljava/lang/String;Ljava/lang/Object;)V

    .line 253
    .line 254
    .line 255
    return-void

    .line 256
    :pswitch_0
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 257
    .line 258
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;

    .line 259
    .line 260
    if-eqz p3, :cond_1

    .line 261
    .line 262
    check-cast p3, Ljava/lang/Boolean;

    .line 263
    .line 264
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 265
    .line 266
    .line 267
    move-result v1

    .line 268
    :cond_1
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;->setResponsible(Landroid/view/View;Z)V

    .line 269
    .line 270
    .line 271
    return-void

    .line 272
    :pswitch_1
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 273
    .line 274
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;

    .line 275
    .line 276
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 277
    .line 278
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;->setGradientTransform(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 279
    .line 280
    .line 281
    return-void

    .line 282
    :pswitch_2
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 283
    .line 284
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;

    .line 285
    .line 286
    if-eqz p3, :cond_2

    .line 287
    .line 288
    move-object v0, p3

    .line 289
    check-cast v0, Ljava/lang/String;

    .line 290
    .line 291
    :cond_2
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;->setDisplay(Landroid/view/View;Ljava/lang/String;)V

    .line 292
    .line 293
    .line 294
    return-void

    .line 295
    :pswitch_3
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 296
    .line 297
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;

    .line 298
    .line 299
    if-eqz p3, :cond_3

    .line 300
    .line 301
    check-cast p3, Ljava/lang/Double;

    .line 302
    .line 303
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 304
    .line 305
    .line 306
    move-result v1

    .line 307
    :cond_3
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;->setClipRule(Landroid/view/View;I)V

    .line 308
    .line 309
    .line 310
    return-void

    .line 311
    :pswitch_4
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 312
    .line 313
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;

    .line 314
    .line 315
    if-eqz p3, :cond_4

    .line 316
    .line 317
    move-object v0, p3

    .line 318
    check-cast v0, Ljava/lang/String;

    .line 319
    .line 320
    :cond_4
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;->setClipPath(Landroid/view/View;Ljava/lang/String;)V

    .line 321
    .line 322
    .line 323
    return-void

    .line 324
    :pswitch_5
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 325
    .line 326
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;

    .line 327
    .line 328
    if-eqz p3, :cond_5

    .line 329
    .line 330
    move-object v0, p3

    .line 331
    check-cast v0, Ljava/lang/String;

    .line 332
    .line 333
    :cond_5
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;->setMarkerStart(Landroid/view/View;Ljava/lang/String;)V

    .line 334
    .line 335
    .line 336
    return-void

    .line 337
    :pswitch_6
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 338
    .line 339
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;

    .line 340
    .line 341
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 342
    .line 343
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;->setGradient(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 344
    .line 345
    .line 346
    return-void

    .line 347
    :pswitch_7
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 348
    .line 349
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;

    .line 350
    .line 351
    if-eqz p3, :cond_6

    .line 352
    .line 353
    move-object v0, p3

    .line 354
    check-cast v0, Ljava/lang/String;

    .line 355
    .line 356
    :cond_6
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;->setName(Landroid/view/View;Ljava/lang/String;)V

    .line 357
    .line 358
    .line 359
    return-void

    .line 360
    :pswitch_8
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 361
    .line 362
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;

    .line 363
    .line 364
    if-eqz p3, :cond_7

    .line 365
    .line 366
    move-object v0, p3

    .line 367
    check-cast v0, Ljava/lang/String;

    .line 368
    .line 369
    :cond_7
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;->setMask(Landroid/view/View;Ljava/lang/String;)V

    .line 370
    .line 371
    .line 372
    return-void

    .line 373
    :pswitch_9
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 374
    .line 375
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;

    .line 376
    .line 377
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 378
    .line 379
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 380
    .line 381
    .line 382
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;->setRy(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 383
    .line 384
    .line 385
    return-void

    .line 386
    :pswitch_a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 387
    .line 388
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;

    .line 389
    .line 390
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 391
    .line 392
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 393
    .line 394
    .line 395
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;->setRx(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 396
    .line 397
    .line 398
    return-void

    .line 399
    :pswitch_b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 400
    .line 401
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;

    .line 402
    .line 403
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 404
    .line 405
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 406
    .line 407
    .line 408
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;->setFy(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 409
    .line 410
    .line 411
    return-void

    .line 412
    :pswitch_c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 413
    .line 414
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;

    .line 415
    .line 416
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 417
    .line 418
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 419
    .line 420
    .line 421
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;->setFx(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 422
    .line 423
    .line 424
    return-void

    .line 425
    :pswitch_d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 426
    .line 427
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;

    .line 428
    .line 429
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 430
    .line 431
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 432
    .line 433
    .line 434
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;->setCy(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 435
    .line 436
    .line 437
    return-void

    .line 438
    :pswitch_e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 439
    .line 440
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;

    .line 441
    .line 442
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 443
    .line 444
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 445
    .line 446
    .line 447
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;->setCx(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 448
    .line 449
    .line 450
    return-void

    .line 451
    :pswitch_f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 452
    .line 453
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;

    .line 454
    .line 455
    if-eqz p3, :cond_8

    .line 456
    .line 457
    move-object v0, p3

    .line 458
    check-cast v0, Ljava/lang/String;

    .line 459
    .line 460
    :cond_8
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;->setPointerEvents(Landroid/view/View;Ljava/lang/String;)V

    .line 461
    .line 462
    .line 463
    return-void

    .line 464
    :pswitch_10
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 465
    .line 466
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;

    .line 467
    .line 468
    if-eqz p3, :cond_9

    .line 469
    .line 470
    move-object v0, p3

    .line 471
    check-cast v0, Ljava/lang/String;

    .line 472
    .line 473
    :cond_9
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;->setMarkerMid(Landroid/view/View;Ljava/lang/String;)V

    .line 474
    .line 475
    .line 476
    return-void

    .line 477
    :pswitch_11
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 478
    .line 479
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;

    .line 480
    .line 481
    if-eqz p3, :cond_a

    .line 482
    .line 483
    move-object v0, p3

    .line 484
    check-cast v0, Ljava/lang/String;

    .line 485
    .line 486
    :cond_a
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;->setMarkerEnd(Landroid/view/View;Ljava/lang/String;)V

    .line 487
    .line 488
    .line 489
    return-void

    .line 490
    :pswitch_12
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 491
    .line 492
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;

    .line 493
    .line 494
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 495
    .line 496
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;->setMatrix(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 497
    .line 498
    .line 499
    return-void

    .line 500
    :pswitch_13
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 501
    .line 502
    if-nez p3, :cond_b

    .line 503
    .line 504
    const/high16 p2, 0x3f800000    # 1.0f

    .line 505
    .line 506
    goto :goto_1

    .line 507
    :cond_b
    check-cast p3, Ljava/lang/Double;

    .line 508
    .line 509
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 510
    .line 511
    .line 512
    move-result p2

    .line 513
    :goto_1
    invoke-virtual {p0, p1, p2}, Lcom/facebook/react/uimanager/BaseViewManager;->setOpacity(Landroid/view/View;F)V

    .line 514
    .line 515
    .line 516
    return-void

    .line 517
    :pswitch_14
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 518
    .line 519
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;

    .line 520
    .line 521
    if-eqz p3, :cond_c

    .line 522
    .line 523
    check-cast p3, Ljava/lang/Double;

    .line 524
    .line 525
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 526
    .line 527
    .line 528
    move-result v1

    .line 529
    :cond_c
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNSVGRadialGradientManagerInterface;->setGradientUnits(Landroid/view/View;I)V

    .line 530
    .line 531
    .line 532
    return-void

    .line 533
    :sswitch_data_0
    .sparse-switch
        -0x732b91e1 -> :sswitch_14
        -0x4b8807f5 -> :sswitch_13
        -0x4072683f -> :sswitch_12
        -0x37a9a5bf -> :sswitch_11
        -0x37a98852 -> :sswitch_10
        -0x117e564a -> :sswitch_f
        0xc75 -> :sswitch_e
        0xc76 -> :sswitch_d
        0xcd2 -> :sswitch_c
        0xcd3 -> :sswitch_b
        0xe46 -> :sswitch_a
        0xe47 -> :sswitch_9
        0x3306ec -> :sswitch_8
        0x337a8b -> :sswitch_7
        0x557f730 -> :sswitch_6
        0xcf0d448 -> :sswitch_5
        0x36b25395 -> :sswitch_4
        0x36b3866c -> :sswitch_3
        0x63a518c2 -> :sswitch_2
        0x6ca3aa1c -> :sswitch_1
        0x6e2146f6 -> :sswitch_0
    .end sparse-switch

    .line 534
    .line 535
    .line 536
    .line 537
    .line 538
    .line 539
    .line 540
    .line 541
    .line 542
    .line 543
    .line 544
    .line 545
    .line 546
    .line 547
    .line 548
    .line 549
    .line 550
    .line 551
    .line 552
    .line 553
    .line 554
    .line 555
    .line 556
    .line 557
    .line 558
    .line 559
    .line 560
    .line 561
    .line 562
    .line 563
    .line 564
    .line 565
    .line 566
    .line 567
    .line 568
    .line 569
    .line 570
    .line 571
    .line 572
    .line 573
    .line 574
    .line 575
    .line 576
    .line 577
    .line 578
    .line 579
    .line 580
    .line 581
    .line 582
    .line 583
    .line 584
    .line 585
    .line 586
    .line 587
    .line 588
    .line 589
    .line 590
    .line 591
    .line 592
    .line 593
    .line 594
    .line 595
    .line 596
    .line 597
    .line 598
    .line 599
    .line 600
    .line 601
    .line 602
    .line 603
    .line 604
    .line 605
    .line 606
    .line 607
    .line 608
    .line 609
    .line 610
    .line 611
    .line 612
    .line 613
    .line 614
    .line 615
    .line 616
    .line 617
    .line 618
    .line 619
    :pswitch_data_0
    .packed-switch 0x0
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
