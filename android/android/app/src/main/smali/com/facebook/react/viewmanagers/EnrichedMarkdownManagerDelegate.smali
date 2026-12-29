.class public Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerDelegate;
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
        "Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface<",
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
    .locals 4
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
    const-string v0, "selectionColor"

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
    const-string v0, "selectionMenuConfig"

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
    const-string v0, "ellipsizeMode"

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
    const-string v0, "imageRequestHeaders"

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
    const-string v0, "accessibilityLabels"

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
    const-string v0, "lineBreakStrategyIOS"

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
    const-string v0, "writingDirection"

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
    const-string v0, "enableTextPress"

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
    const-string v0, "markdownStyle"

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
    const-string v0, "spoilerOverlay"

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
    const-string v0, "md4cFlags"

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
    const-string v0, "maxFontSizeMultiplier"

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
    const-string v0, "allowTrailingMargin"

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
    const-string v0, "markdown"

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
    const-string v0, "streamingAnimation"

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
    const-string v0, "isGFM"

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
    const-string v0, "linkContextMenuItems"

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
    const-string v0, "selectionHandleColor"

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
    const-string v0, "linkPillContent"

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
    const-string v0, "contextMenuItems"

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
    const-string v0, "allowFontScaling"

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
    const-string v0, "enableCodeBlockPress"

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
    const-string v0, "enableLinkPreview"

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
    const-string v0, "linkRecognition"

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
    const-string v0, "numberOfLines"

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
    const-string v0, "imageSources"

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
    const-string v0, "enableTaskListItemToggle"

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
    const-string v0, "textBreakStrategy"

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
    const-string v0, "selectable"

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
    const-string v0, "enableImagePress"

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
    const-string v0, "streamingConfig"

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
    const-string v0, "enableBlockContextMenu"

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
    const-string v0, "enableCodeBlockWrapToggle"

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
    packed-switch v3, :pswitch_data_0

    .line 394
    .line 395
    .line 396
    invoke-super {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->setProperty(Landroid/view/View;Ljava/lang/String;Ljava/lang/Object;)V

    .line 397
    .line 398
    .line 399
    return-void

    .line 400
    :pswitch_0
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 401
    .line 402
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 403
    .line 404
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 405
    .line 406
    .line 407
    move-result-object p2

    .line 408
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 409
    .line 410
    .line 411
    move-result-object p2

    .line 412
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setSelectionColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 413
    .line 414
    .line 415
    return-void

    .line 416
    :pswitch_1
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 417
    .line 418
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 419
    .line 420
    check-cast p3, Lcom/facebook/react/bridge/ReadableMap;

    .line 421
    .line 422
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setSelectionMenuConfig(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 423
    .line 424
    .line 425
    return-void

    .line 426
    :pswitch_2
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 427
    .line 428
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 429
    .line 430
    if-nez p3, :cond_1

    .line 431
    .line 432
    const-string p2, "tail"

    .line 433
    .line 434
    goto :goto_1

    .line 435
    :cond_1
    move-object p2, p3

    .line 436
    check-cast p2, Ljava/lang/String;

    .line 437
    .line 438
    :goto_1
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setEllipsizeMode(Landroid/view/View;Ljava/lang/String;)V

    .line 439
    .line 440
    .line 441
    return-void

    .line 442
    :pswitch_3
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 443
    .line 444
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 445
    .line 446
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 447
    .line 448
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setImageRequestHeaders(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 449
    .line 450
    .line 451
    return-void

    .line 452
    :pswitch_4
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 453
    .line 454
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 455
    .line 456
    check-cast p3, Lcom/facebook/react/bridge/ReadableMap;

    .line 457
    .line 458
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setAccessibilityLabels(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 459
    .line 460
    .line 461
    return-void

    .line 462
    :pswitch_5
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 463
    .line 464
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 465
    .line 466
    if-nez p3, :cond_2

    .line 467
    .line 468
    const-string p2, "none"

    .line 469
    .line 470
    goto :goto_2

    .line 471
    :cond_2
    move-object p2, p3

    .line 472
    check-cast p2, Ljava/lang/String;

    .line 473
    .line 474
    :goto_2
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setLineBreakStrategyIOS(Landroid/view/View;Ljava/lang/String;)V

    .line 475
    .line 476
    .line 477
    return-void

    .line 478
    :pswitch_6
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 479
    .line 480
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 481
    .line 482
    if-nez p3, :cond_3

    .line 483
    .line 484
    const-string p2, "first-strong"

    .line 485
    .line 486
    goto :goto_3

    .line 487
    :cond_3
    move-object p2, p3

    .line 488
    check-cast p2, Ljava/lang/String;

    .line 489
    .line 490
    :goto_3
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setWritingDirection(Landroid/view/View;Ljava/lang/String;)V

    .line 491
    .line 492
    .line 493
    return-void

    .line 494
    :pswitch_7
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 495
    .line 496
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 497
    .line 498
    if-eqz p3, :cond_4

    .line 499
    .line 500
    check-cast p3, Ljava/lang/Boolean;

    .line 501
    .line 502
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 503
    .line 504
    .line 505
    move-result v2

    .line 506
    :cond_4
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setEnableTextPress(Landroid/view/View;Z)V

    .line 507
    .line 508
    .line 509
    return-void

    .line 510
    :pswitch_8
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 511
    .line 512
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 513
    .line 514
    check-cast p3, Lcom/facebook/react/bridge/ReadableMap;

    .line 515
    .line 516
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setMarkdownStyle(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 517
    .line 518
    .line 519
    return-void

    .line 520
    :pswitch_9
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 521
    .line 522
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 523
    .line 524
    if-nez p3, :cond_5

    .line 525
    .line 526
    const-string p2, "particles"

    .line 527
    .line 528
    goto :goto_4

    .line 529
    :cond_5
    move-object p2, p3

    .line 530
    check-cast p2, Ljava/lang/String;

    .line 531
    .line 532
    :goto_4
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setSpoilerOverlay(Landroid/view/View;Ljava/lang/String;)V

    .line 533
    .line 534
    .line 535
    return-void

    .line 536
    :pswitch_a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 537
    .line 538
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 539
    .line 540
    check-cast p3, Lcom/facebook/react/bridge/ReadableMap;

    .line 541
    .line 542
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setMd4cFlags(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 543
    .line 544
    .line 545
    return-void

    .line 546
    :pswitch_b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 547
    .line 548
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 549
    .line 550
    if-nez p3, :cond_6

    .line 551
    .line 552
    const/4 p2, 0x0

    .line 553
    goto :goto_5

    .line 554
    :cond_6
    check-cast p3, Ljava/lang/Double;

    .line 555
    .line 556
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 557
    .line 558
    .line 559
    move-result p2

    .line 560
    :goto_5
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setMaxFontSizeMultiplier(Landroid/view/View;F)V

    .line 561
    .line 562
    .line 563
    return-void

    .line 564
    :pswitch_c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 565
    .line 566
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 567
    .line 568
    if-eqz p3, :cond_7

    .line 569
    .line 570
    check-cast p3, Ljava/lang/Boolean;

    .line 571
    .line 572
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 573
    .line 574
    .line 575
    move-result v2

    .line 576
    :cond_7
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setAllowTrailingMargin(Landroid/view/View;Z)V

    .line 577
    .line 578
    .line 579
    return-void

    .line 580
    :pswitch_d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 581
    .line 582
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 583
    .line 584
    if-nez p3, :cond_8

    .line 585
    .line 586
    const/4 p2, 0x0

    .line 587
    goto :goto_6

    .line 588
    :cond_8
    move-object p2, p3

    .line 589
    check-cast p2, Ljava/lang/String;

    .line 590
    .line 591
    :goto_6
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setMarkdown(Landroid/view/View;Ljava/lang/String;)V

    .line 592
    .line 593
    .line 594
    return-void

    .line 595
    :pswitch_e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 596
    .line 597
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 598
    .line 599
    if-eqz p3, :cond_9

    .line 600
    .line 601
    check-cast p3, Ljava/lang/Boolean;

    .line 602
    .line 603
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 604
    .line 605
    .line 606
    move-result v2

    .line 607
    :cond_9
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setStreamingAnimation(Landroid/view/View;Z)V

    .line 608
    .line 609
    .line 610
    return-void

    .line 611
    :pswitch_f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 612
    .line 613
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 614
    .line 615
    if-eqz p3, :cond_a

    .line 616
    .line 617
    check-cast p3, Ljava/lang/Boolean;

    .line 618
    .line 619
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 620
    .line 621
    .line 622
    move-result v1

    .line 623
    :cond_a
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setIsGFM(Landroid/view/View;Z)V

    .line 624
    .line 625
    .line 626
    return-void

    .line 627
    :pswitch_10
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 628
    .line 629
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 630
    .line 631
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 632
    .line 633
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setLinkContextMenuItems(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 634
    .line 635
    .line 636
    return-void

    .line 637
    :pswitch_11
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 638
    .line 639
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 640
    .line 641
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 642
    .line 643
    .line 644
    move-result-object p2

    .line 645
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 646
    .line 647
    .line 648
    move-result-object p2

    .line 649
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setSelectionHandleColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 650
    .line 651
    .line 652
    return-void

    .line 653
    :pswitch_12
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 654
    .line 655
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 656
    .line 657
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 658
    .line 659
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setLinkPillContent(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 660
    .line 661
    .line 662
    return-void

    .line 663
    :pswitch_13
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 664
    .line 665
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 666
    .line 667
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 668
    .line 669
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setContextMenuItems(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 670
    .line 671
    .line 672
    return-void

    .line 673
    :pswitch_14
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 674
    .line 675
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 676
    .line 677
    if-eqz p3, :cond_b

    .line 678
    .line 679
    check-cast p3, Ljava/lang/Boolean;

    .line 680
    .line 681
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 682
    .line 683
    .line 684
    move-result v1

    .line 685
    :cond_b
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setAllowFontScaling(Landroid/view/View;Z)V

    .line 686
    .line 687
    .line 688
    return-void

    .line 689
    :pswitch_15
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 690
    .line 691
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 692
    .line 693
    if-eqz p3, :cond_c

    .line 694
    .line 695
    check-cast p3, Ljava/lang/Boolean;

    .line 696
    .line 697
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 698
    .line 699
    .line 700
    move-result v2

    .line 701
    :cond_c
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setEnableCodeBlockPress(Landroid/view/View;Z)V

    .line 702
    .line 703
    .line 704
    return-void

    .line 705
    :pswitch_16
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 706
    .line 707
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 708
    .line 709
    if-eqz p3, :cond_d

    .line 710
    .line 711
    check-cast p3, Ljava/lang/Boolean;

    .line 712
    .line 713
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 714
    .line 715
    .line 716
    move-result v1

    .line 717
    :cond_d
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setEnableLinkPreview(Landroid/view/View;Z)V

    .line 718
    .line 719
    .line 720
    return-void

    .line 721
    :pswitch_17
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 722
    .line 723
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 724
    .line 725
    check-cast p3, Lcom/facebook/react/bridge/ReadableMap;

    .line 726
    .line 727
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setLinkRecognition(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 728
    .line 729
    .line 730
    return-void

    .line 731
    :pswitch_18
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 732
    .line 733
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 734
    .line 735
    if-eqz p3, :cond_e

    .line 736
    .line 737
    check-cast p3, Ljava/lang/Double;

    .line 738
    .line 739
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 740
    .line 741
    .line 742
    move-result v2

    .line 743
    :cond_e
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setNumberOfLines(Landroid/view/View;I)V

    .line 744
    .line 745
    .line 746
    return-void

    .line 747
    :pswitch_19
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 748
    .line 749
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 750
    .line 751
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 752
    .line 753
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setImageSources(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 754
    .line 755
    .line 756
    return-void

    .line 757
    :pswitch_1a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 758
    .line 759
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 760
    .line 761
    if-eqz p3, :cond_f

    .line 762
    .line 763
    check-cast p3, Ljava/lang/Boolean;

    .line 764
    .line 765
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 766
    .line 767
    .line 768
    move-result v1

    .line 769
    :cond_f
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setEnableTaskListItemToggle(Landroid/view/View;Z)V

    .line 770
    .line 771
    .line 772
    return-void

    .line 773
    :pswitch_1b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 774
    .line 775
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 776
    .line 777
    if-nez p3, :cond_10

    .line 778
    .line 779
    const-string p2, "highQuality"

    .line 780
    .line 781
    goto :goto_7

    .line 782
    :cond_10
    move-object p2, p3

    .line 783
    check-cast p2, Ljava/lang/String;

    .line 784
    .line 785
    :goto_7
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setTextBreakStrategy(Landroid/view/View;Ljava/lang/String;)V

    .line 786
    .line 787
    .line 788
    return-void

    .line 789
    :pswitch_1c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 790
    .line 791
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 792
    .line 793
    if-eqz p3, :cond_11

    .line 794
    .line 795
    check-cast p3, Ljava/lang/Boolean;

    .line 796
    .line 797
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 798
    .line 799
    .line 800
    move-result v2

    .line 801
    :cond_11
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setSelectable(Landroid/view/View;Z)V

    .line 802
    .line 803
    .line 804
    return-void

    .line 805
    :pswitch_1d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 806
    .line 807
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 808
    .line 809
    if-eqz p3, :cond_12

    .line 810
    .line 811
    check-cast p3, Ljava/lang/Boolean;

    .line 812
    .line 813
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 814
    .line 815
    .line 816
    move-result v2

    .line 817
    :cond_12
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setEnableImagePress(Landroid/view/View;Z)V

    .line 818
    .line 819
    .line 820
    return-void

    .line 821
    :pswitch_1e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 822
    .line 823
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 824
    .line 825
    check-cast p3, Lcom/facebook/react/bridge/ReadableMap;

    .line 826
    .line 827
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setStreamingConfig(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 828
    .line 829
    .line 830
    return-void

    .line 831
    :pswitch_1f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 832
    .line 833
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 834
    .line 835
    if-eqz p3, :cond_13

    .line 836
    .line 837
    check-cast p3, Ljava/lang/Boolean;

    .line 838
    .line 839
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 840
    .line 841
    .line 842
    move-result v1

    .line 843
    :cond_13
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setEnableBlockContextMenu(Landroid/view/View;Z)V

    .line 844
    .line 845
    .line 846
    return-void

    .line 847
    :pswitch_20
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 848
    .line 849
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;

    .line 850
    .line 851
    if-eqz p3, :cond_14

    .line 852
    .line 853
    check-cast p3, Ljava/lang/Boolean;

    .line 854
    .line 855
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 856
    .line 857
    .line 858
    move-result v1

    .line 859
    :cond_14
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;->setEnableCodeBlockWrapToggle(Landroid/view/View;Z)V

    .line 860
    .line 861
    .line 862
    return-void

    .line 863
    :sswitch_data_0
    .sparse-switch
        -0x7ace4b85 -> :sswitch_20
        -0x72e1337c -> :sswitch_1f
        -0x687ac9bc -> :sswitch_1e
        -0x64cf1a75 -> :sswitch_1d
        -0x62ae13aa -> :sswitch_1c
        -0x5d2b929b -> :sswitch_1b
        -0x5969bcb3 -> :sswitch_1a
        -0x54daa223 -> :sswitch_19
        -0x4f447821 -> :sswitch_18
        -0x424168a3 -> :sswitch_17
        -0x3e1b3f15 -> :sswitch_16
        -0x3a60ea1a -> :sswitch_15
        -0x1845d2d1 -> :sswitch_14
        -0xcfbbb4e -> :sswitch_13
        -0xa85bf5a -> :sswitch_12
        -0x2b08f11 -> :sswitch_11
        0x1a004cc -> :sswitch_10
        0x5fcfde4 -> :sswitch_f
        0x9a57142 -> :sswitch_e
        0xeb7fcef -> :sswitch_d
        0x189f8893 -> :sswitch_c
        0x20b7df55 -> :sswitch_b
        0x20d997a1 -> :sswitch_a
        0x2a36cc2e -> :sswitch_9
        0x2d83ee02 -> :sswitch_8
        0x3cbf20d3 -> :sswitch_7
        0x3f9a6603 -> :sswitch_6
        0x405b752f -> :sswitch_5
        0x47125aed -> :sswitch_4
        0x57a96032 -> :sswitch_3
        0x6ba759d0 -> :sswitch_2
        0x7566902d -> :sswitch_1
        0x7fb0e537 -> :sswitch_0
    .end sparse-switch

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
    .line 996
    .line 997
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
