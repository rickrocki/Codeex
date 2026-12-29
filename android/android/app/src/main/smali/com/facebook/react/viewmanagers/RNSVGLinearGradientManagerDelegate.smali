.class public Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerDelegate;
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
        "Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface<",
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
    const/16 v2, 0x12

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
    const/16 v2, 0x11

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
    const/16 v2, 0x10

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
    const/16 v2, 0xf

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
    const/16 v2, 0xe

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
    const/16 v2, 0xd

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
    const/16 v2, 0xc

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
    const/16 v2, 0xb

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
    const/16 v2, 0xa

    .line 120
    .line 121
    goto/16 :goto_0

    .line 122
    .line 123
    :sswitch_9
    const-string v0, "y2"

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
    const/16 v2, 0x9

    .line 132
    .line 133
    goto :goto_0

    .line 134
    :sswitch_a
    const-string v0, "y1"

    .line 135
    .line 136
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 137
    .line 138
    .line 139
    move-result v0

    .line 140
    if-eqz v0, :cond_0

    .line 141
    .line 142
    const/16 v2, 0x8

    .line 143
    .line 144
    goto :goto_0

    .line 145
    :sswitch_b
    const-string v0, "x2"

    .line 146
    .line 147
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 148
    .line 149
    .line 150
    move-result v0

    .line 151
    if-eqz v0, :cond_0

    .line 152
    .line 153
    const/4 v2, 0x7

    .line 154
    goto :goto_0

    .line 155
    :sswitch_c
    const-string v0, "x1"

    .line 156
    .line 157
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 158
    .line 159
    .line 160
    move-result v0

    .line 161
    if-eqz v0, :cond_0

    .line 162
    .line 163
    const/4 v2, 0x6

    .line 164
    goto :goto_0

    .line 165
    :sswitch_d
    const-string v0, "pointerEvents"

    .line 166
    .line 167
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 168
    .line 169
    .line 170
    move-result v0

    .line 171
    if-eqz v0, :cond_0

    .line 172
    .line 173
    const/4 v2, 0x5

    .line 174
    goto :goto_0

    .line 175
    :sswitch_e
    const-string v0, "markerMid"

    .line 176
    .line 177
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 178
    .line 179
    .line 180
    move-result v0

    .line 181
    if-eqz v0, :cond_0

    .line 182
    .line 183
    const/4 v2, 0x4

    .line 184
    goto :goto_0

    .line 185
    :sswitch_f
    const-string v0, "markerEnd"

    .line 186
    .line 187
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 188
    .line 189
    .line 190
    move-result v0

    .line 191
    if-eqz v0, :cond_0

    .line 192
    .line 193
    const/4 v2, 0x3

    .line 194
    goto :goto_0

    .line 195
    :sswitch_10
    const-string v0, "matrix"

    .line 196
    .line 197
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 198
    .line 199
    .line 200
    move-result v0

    .line 201
    if-eqz v0, :cond_0

    .line 202
    .line 203
    const/4 v2, 0x2

    .line 204
    goto :goto_0

    .line 205
    :sswitch_11
    const-string v0, "opacity"

    .line 206
    .line 207
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 208
    .line 209
    .line 210
    move-result v0

    .line 211
    if-eqz v0, :cond_0

    .line 212
    .line 213
    const/4 v2, 0x1

    .line 214
    goto :goto_0

    .line 215
    :sswitch_12
    const-string v0, "gradientUnits"

    .line 216
    .line 217
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 218
    .line 219
    .line 220
    move-result v0

    .line 221
    if-eqz v0, :cond_0

    .line 222
    .line 223
    move v2, v1

    .line 224
    :cond_0
    :goto_0
    const/4 v0, 0x0

    .line 225
    packed-switch v2, :pswitch_data_0

    .line 226
    .line 227
    .line 228
    invoke-super {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->setProperty(Landroid/view/View;Ljava/lang/String;Ljava/lang/Object;)V

    .line 229
    .line 230
    .line 231
    return-void

    .line 232
    :pswitch_0
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 233
    .line 234
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;

    .line 235
    .line 236
    if-eqz p3, :cond_1

    .line 237
    .line 238
    check-cast p3, Ljava/lang/Boolean;

    .line 239
    .line 240
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 241
    .line 242
    .line 243
    move-result v1

    .line 244
    :cond_1
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;->setResponsible(Landroid/view/View;Z)V

    .line 245
    .line 246
    .line 247
    return-void

    .line 248
    :pswitch_1
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 249
    .line 250
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;

    .line 251
    .line 252
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 253
    .line 254
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;->setGradientTransform(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 255
    .line 256
    .line 257
    return-void

    .line 258
    :pswitch_2
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 259
    .line 260
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;

    .line 261
    .line 262
    if-eqz p3, :cond_2

    .line 263
    .line 264
    move-object v0, p3

    .line 265
    check-cast v0, Ljava/lang/String;

    .line 266
    .line 267
    :cond_2
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;->setDisplay(Landroid/view/View;Ljava/lang/String;)V

    .line 268
    .line 269
    .line 270
    return-void

    .line 271
    :pswitch_3
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 272
    .line 273
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;

    .line 274
    .line 275
    if-eqz p3, :cond_3

    .line 276
    .line 277
    check-cast p3, Ljava/lang/Double;

    .line 278
    .line 279
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 280
    .line 281
    .line 282
    move-result v1

    .line 283
    :cond_3
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;->setClipRule(Landroid/view/View;I)V

    .line 284
    .line 285
    .line 286
    return-void

    .line 287
    :pswitch_4
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 288
    .line 289
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;

    .line 290
    .line 291
    if-eqz p3, :cond_4

    .line 292
    .line 293
    move-object v0, p3

    .line 294
    check-cast v0, Ljava/lang/String;

    .line 295
    .line 296
    :cond_4
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;->setClipPath(Landroid/view/View;Ljava/lang/String;)V

    .line 297
    .line 298
    .line 299
    return-void

    .line 300
    :pswitch_5
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 301
    .line 302
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;

    .line 303
    .line 304
    if-eqz p3, :cond_5

    .line 305
    .line 306
    move-object v0, p3

    .line 307
    check-cast v0, Ljava/lang/String;

    .line 308
    .line 309
    :cond_5
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;->setMarkerStart(Landroid/view/View;Ljava/lang/String;)V

    .line 310
    .line 311
    .line 312
    return-void

    .line 313
    :pswitch_6
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 314
    .line 315
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;

    .line 316
    .line 317
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 318
    .line 319
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;->setGradient(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 320
    .line 321
    .line 322
    return-void

    .line 323
    :pswitch_7
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 324
    .line 325
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;

    .line 326
    .line 327
    if-eqz p3, :cond_6

    .line 328
    .line 329
    move-object v0, p3

    .line 330
    check-cast v0, Ljava/lang/String;

    .line 331
    .line 332
    :cond_6
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;->setName(Landroid/view/View;Ljava/lang/String;)V

    .line 333
    .line 334
    .line 335
    return-void

    .line 336
    :pswitch_8
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 337
    .line 338
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;

    .line 339
    .line 340
    if-eqz p3, :cond_7

    .line 341
    .line 342
    move-object v0, p3

    .line 343
    check-cast v0, Ljava/lang/String;

    .line 344
    .line 345
    :cond_7
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;->setMask(Landroid/view/View;Ljava/lang/String;)V

    .line 346
    .line 347
    .line 348
    return-void

    .line 349
    :pswitch_9
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 350
    .line 351
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;

    .line 352
    .line 353
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 354
    .line 355
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 356
    .line 357
    .line 358
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;->setY2(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 359
    .line 360
    .line 361
    return-void

    .line 362
    :pswitch_a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 363
    .line 364
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;

    .line 365
    .line 366
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 367
    .line 368
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 369
    .line 370
    .line 371
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;->setY1(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 372
    .line 373
    .line 374
    return-void

    .line 375
    :pswitch_b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 376
    .line 377
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;

    .line 378
    .line 379
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 380
    .line 381
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 382
    .line 383
    .line 384
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;->setX2(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 385
    .line 386
    .line 387
    return-void

    .line 388
    :pswitch_c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 389
    .line 390
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;

    .line 391
    .line 392
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 393
    .line 394
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 395
    .line 396
    .line 397
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;->setX1(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 398
    .line 399
    .line 400
    return-void

    .line 401
    :pswitch_d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 402
    .line 403
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;

    .line 404
    .line 405
    if-eqz p3, :cond_8

    .line 406
    .line 407
    move-object v0, p3

    .line 408
    check-cast v0, Ljava/lang/String;

    .line 409
    .line 410
    :cond_8
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;->setPointerEvents(Landroid/view/View;Ljava/lang/String;)V

    .line 411
    .line 412
    .line 413
    return-void

    .line 414
    :pswitch_e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 415
    .line 416
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;

    .line 417
    .line 418
    if-eqz p3, :cond_9

    .line 419
    .line 420
    move-object v0, p3

    .line 421
    check-cast v0, Ljava/lang/String;

    .line 422
    .line 423
    :cond_9
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;->setMarkerMid(Landroid/view/View;Ljava/lang/String;)V

    .line 424
    .line 425
    .line 426
    return-void

    .line 427
    :pswitch_f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 428
    .line 429
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;

    .line 430
    .line 431
    if-eqz p3, :cond_a

    .line 432
    .line 433
    move-object v0, p3

    .line 434
    check-cast v0, Ljava/lang/String;

    .line 435
    .line 436
    :cond_a
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;->setMarkerEnd(Landroid/view/View;Ljava/lang/String;)V

    .line 437
    .line 438
    .line 439
    return-void

    .line 440
    :pswitch_10
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 441
    .line 442
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;

    .line 443
    .line 444
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 445
    .line 446
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;->setMatrix(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 447
    .line 448
    .line 449
    return-void

    .line 450
    :pswitch_11
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 451
    .line 452
    if-nez p3, :cond_b

    .line 453
    .line 454
    const/high16 p2, 0x3f800000    # 1.0f

    .line 455
    .line 456
    goto :goto_1

    .line 457
    :cond_b
    check-cast p3, Ljava/lang/Double;

    .line 458
    .line 459
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 460
    .line 461
    .line 462
    move-result p2

    .line 463
    :goto_1
    invoke-virtual {p0, p1, p2}, Lcom/facebook/react/uimanager/BaseViewManager;->setOpacity(Landroid/view/View;F)V

    .line 464
    .line 465
    .line 466
    return-void

    .line 467
    :pswitch_12
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 468
    .line 469
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;

    .line 470
    .line 471
    if-eqz p3, :cond_c

    .line 472
    .line 473
    check-cast p3, Ljava/lang/Double;

    .line 474
    .line 475
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 476
    .line 477
    .line 478
    move-result v1

    .line 479
    :cond_c
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNSVGLinearGradientManagerInterface;->setGradientUnits(Landroid/view/View;I)V

    .line 480
    .line 481
    .line 482
    return-void

    .line 483
    :sswitch_data_0
    .sparse-switch
        -0x732b91e1 -> :sswitch_12
        -0x4b8807f5 -> :sswitch_11
        -0x4072683f -> :sswitch_10
        -0x37a9a5bf -> :sswitch_f
        -0x37a98852 -> :sswitch_e
        -0x117e564a -> :sswitch_d
        0xeb9 -> :sswitch_c
        0xeba -> :sswitch_b
        0xed8 -> :sswitch_a
        0xed9 -> :sswitch_9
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

    .line 484
    .line 485
    .line 486
    .line 487
    .line 488
    .line 489
    .line 490
    :pswitch_data_0
    .packed-switch 0x0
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
