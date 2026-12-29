.class public Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerDelegate;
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
        "Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface<",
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
    const/16 v3, 0x1e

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
    const/16 v3, 0x1d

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
    const/16 v3, 0x1c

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
    const/16 v3, 0x1b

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
    const/16 v3, 0x1a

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
    const/16 v3, 0x19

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
    const/16 v3, 0x18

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
    const/16 v3, 0x17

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
    const/16 v3, 0x16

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
    const/16 v3, 0x15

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
    const/16 v3, 0x14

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
    const/16 v3, 0x13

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
    const/16 v3, 0x12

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
    const/16 v3, 0x11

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
    const/16 v3, 0x10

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
    const/16 v3, 0xf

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
    const/16 v3, 0xe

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
    const/16 v3, 0xd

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
    const/16 v3, 0xc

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
    const/16 v3, 0xb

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
    const/16 v3, 0xa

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
    const/16 v3, 0x9

    .line 277
    .line 278
    goto :goto_0

    .line 279
    :sswitch_16
    const-string v0, "enableLinkPreview"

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
    const-string v0, "linkRecognition"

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
    const-string v0, "numberOfLines"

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
    const-string v0, "enableTaskListItemToggle"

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
    const-string v0, "textBreakStrategy"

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
    const-string v0, "selectable"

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
    const-string v0, "enableImagePress"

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
    const-string v0, "streamingConfig"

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
    const-string v0, "enableBlockContextMenu"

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
    packed-switch v3, :pswitch_data_0

    .line 370
    .line 371
    .line 372
    invoke-super {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->setProperty(Landroid/view/View;Ljava/lang/String;Ljava/lang/Object;)V

    .line 373
    .line 374
    .line 375
    return-void

    .line 376
    :pswitch_0
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 377
    .line 378
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;

    .line 379
    .line 380
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 381
    .line 382
    .line 383
    move-result-object p2

    .line 384
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 385
    .line 386
    .line 387
    move-result-object p2

    .line 388
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;->setSelectionColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 389
    .line 390
    .line 391
    return-void

    .line 392
    :pswitch_1
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 393
    .line 394
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;

    .line 395
    .line 396
    check-cast p3, Lcom/facebook/react/bridge/ReadableMap;

    .line 397
    .line 398
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;->setSelectionMenuConfig(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 399
    .line 400
    .line 401
    return-void

    .line 402
    :pswitch_2
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 403
    .line 404
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;

    .line 405
    .line 406
    if-nez p3, :cond_1

    .line 407
    .line 408
    const-string p2, "tail"

    .line 409
    .line 410
    goto :goto_1

    .line 411
    :cond_1
    move-object p2, p3

    .line 412
    check-cast p2, Ljava/lang/String;

    .line 413
    .line 414
    :goto_1
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;->setEllipsizeMode(Landroid/view/View;Ljava/lang/String;)V

    .line 415
    .line 416
    .line 417
    return-void

    .line 418
    :pswitch_3
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 419
    .line 420
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;

    .line 421
    .line 422
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 423
    .line 424
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;->setImageRequestHeaders(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 425
    .line 426
    .line 427
    return-void

    .line 428
    :pswitch_4
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 429
    .line 430
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;

    .line 431
    .line 432
    check-cast p3, Lcom/facebook/react/bridge/ReadableMap;

    .line 433
    .line 434
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;->setAccessibilityLabels(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 435
    .line 436
    .line 437
    return-void

    .line 438
    :pswitch_5
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 439
    .line 440
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;

    .line 441
    .line 442
    if-nez p3, :cond_2

    .line 443
    .line 444
    const-string p2, "none"

    .line 445
    .line 446
    goto :goto_2

    .line 447
    :cond_2
    move-object p2, p3

    .line 448
    check-cast p2, Ljava/lang/String;

    .line 449
    .line 450
    :goto_2
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;->setLineBreakStrategyIOS(Landroid/view/View;Ljava/lang/String;)V

    .line 451
    .line 452
    .line 453
    return-void

    .line 454
    :pswitch_6
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 455
    .line 456
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;

    .line 457
    .line 458
    if-nez p3, :cond_3

    .line 459
    .line 460
    const-string p2, "first-strong"

    .line 461
    .line 462
    goto :goto_3

    .line 463
    :cond_3
    move-object p2, p3

    .line 464
    check-cast p2, Ljava/lang/String;

    .line 465
    .line 466
    :goto_3
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;->setWritingDirection(Landroid/view/View;Ljava/lang/String;)V

    .line 467
    .line 468
    .line 469
    return-void

    .line 470
    :pswitch_7
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 471
    .line 472
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;

    .line 473
    .line 474
    if-eqz p3, :cond_4

    .line 475
    .line 476
    check-cast p3, Ljava/lang/Boolean;

    .line 477
    .line 478
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 479
    .line 480
    .line 481
    move-result v2

    .line 482
    :cond_4
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;->setEnableTextPress(Landroid/view/View;Z)V

    .line 483
    .line 484
    .line 485
    return-void

    .line 486
    :pswitch_8
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 487
    .line 488
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;

    .line 489
    .line 490
    check-cast p3, Lcom/facebook/react/bridge/ReadableMap;

    .line 491
    .line 492
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;->setMarkdownStyle(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 493
    .line 494
    .line 495
    return-void

    .line 496
    :pswitch_9
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 497
    .line 498
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;

    .line 499
    .line 500
    if-nez p3, :cond_5

    .line 501
    .line 502
    const-string p2, "particles"

    .line 503
    .line 504
    goto :goto_4

    .line 505
    :cond_5
    move-object p2, p3

    .line 506
    check-cast p2, Ljava/lang/String;

    .line 507
    .line 508
    :goto_4
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;->setSpoilerOverlay(Landroid/view/View;Ljava/lang/String;)V

    .line 509
    .line 510
    .line 511
    return-void

    .line 512
    :pswitch_a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 513
    .line 514
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;

    .line 515
    .line 516
    check-cast p3, Lcom/facebook/react/bridge/ReadableMap;

    .line 517
    .line 518
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;->setMd4cFlags(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 519
    .line 520
    .line 521
    return-void

    .line 522
    :pswitch_b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 523
    .line 524
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;

    .line 525
    .line 526
    if-nez p3, :cond_6

    .line 527
    .line 528
    const/4 p2, 0x0

    .line 529
    goto :goto_5

    .line 530
    :cond_6
    check-cast p3, Ljava/lang/Double;

    .line 531
    .line 532
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 533
    .line 534
    .line 535
    move-result p2

    .line 536
    :goto_5
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;->setMaxFontSizeMultiplier(Landroid/view/View;F)V

    .line 537
    .line 538
    .line 539
    return-void

    .line 540
    :pswitch_c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 541
    .line 542
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;

    .line 543
    .line 544
    if-eqz p3, :cond_7

    .line 545
    .line 546
    check-cast p3, Ljava/lang/Boolean;

    .line 547
    .line 548
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 549
    .line 550
    .line 551
    move-result v2

    .line 552
    :cond_7
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;->setAllowTrailingMargin(Landroid/view/View;Z)V

    .line 553
    .line 554
    .line 555
    return-void

    .line 556
    :pswitch_d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 557
    .line 558
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;

    .line 559
    .line 560
    if-nez p3, :cond_8

    .line 561
    .line 562
    const/4 p2, 0x0

    .line 563
    goto :goto_6

    .line 564
    :cond_8
    move-object p2, p3

    .line 565
    check-cast p2, Ljava/lang/String;

    .line 566
    .line 567
    :goto_6
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;->setMarkdown(Landroid/view/View;Ljava/lang/String;)V

    .line 568
    .line 569
    .line 570
    return-void

    .line 571
    :pswitch_e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 572
    .line 573
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;

    .line 574
    .line 575
    if-eqz p3, :cond_9

    .line 576
    .line 577
    check-cast p3, Ljava/lang/Boolean;

    .line 578
    .line 579
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 580
    .line 581
    .line 582
    move-result v2

    .line 583
    :cond_9
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;->setStreamingAnimation(Landroid/view/View;Z)V

    .line 584
    .line 585
    .line 586
    return-void

    .line 587
    :pswitch_f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 588
    .line 589
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;

    .line 590
    .line 591
    if-eqz p3, :cond_a

    .line 592
    .line 593
    check-cast p3, Ljava/lang/Boolean;

    .line 594
    .line 595
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 596
    .line 597
    .line 598
    move-result v2

    .line 599
    :cond_a
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;->setIsGFM(Landroid/view/View;Z)V

    .line 600
    .line 601
    .line 602
    return-void

    .line 603
    :pswitch_10
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 604
    .line 605
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;

    .line 606
    .line 607
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 608
    .line 609
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;->setLinkContextMenuItems(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 610
    .line 611
    .line 612
    return-void

    .line 613
    :pswitch_11
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 614
    .line 615
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;

    .line 616
    .line 617
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 618
    .line 619
    .line 620
    move-result-object p2

    .line 621
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 622
    .line 623
    .line 624
    move-result-object p2

    .line 625
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;->setSelectionHandleColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 626
    .line 627
    .line 628
    return-void

    .line 629
    :pswitch_12
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 630
    .line 631
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;

    .line 632
    .line 633
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 634
    .line 635
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;->setLinkPillContent(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 636
    .line 637
    .line 638
    return-void

    .line 639
    :pswitch_13
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 640
    .line 641
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;

    .line 642
    .line 643
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 644
    .line 645
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;->setContextMenuItems(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 646
    .line 647
    .line 648
    return-void

    .line 649
    :pswitch_14
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 650
    .line 651
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;

    .line 652
    .line 653
    if-eqz p3, :cond_b

    .line 654
    .line 655
    check-cast p3, Ljava/lang/Boolean;

    .line 656
    .line 657
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 658
    .line 659
    .line 660
    move-result v1

    .line 661
    :cond_b
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;->setAllowFontScaling(Landroid/view/View;Z)V

    .line 662
    .line 663
    .line 664
    return-void

    .line 665
    :pswitch_15
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 666
    .line 667
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;

    .line 668
    .line 669
    if-eqz p3, :cond_c

    .line 670
    .line 671
    check-cast p3, Ljava/lang/Boolean;

    .line 672
    .line 673
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 674
    .line 675
    .line 676
    move-result v2

    .line 677
    :cond_c
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;->setEnableCodeBlockPress(Landroid/view/View;Z)V

    .line 678
    .line 679
    .line 680
    return-void

    .line 681
    :pswitch_16
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 682
    .line 683
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;

    .line 684
    .line 685
    if-eqz p3, :cond_d

    .line 686
    .line 687
    check-cast p3, Ljava/lang/Boolean;

    .line 688
    .line 689
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 690
    .line 691
    .line 692
    move-result v1

    .line 693
    :cond_d
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;->setEnableLinkPreview(Landroid/view/View;Z)V

    .line 694
    .line 695
    .line 696
    return-void

    .line 697
    :pswitch_17
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 698
    .line 699
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;

    .line 700
    .line 701
    check-cast p3, Lcom/facebook/react/bridge/ReadableMap;

    .line 702
    .line 703
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;->setLinkRecognition(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 704
    .line 705
    .line 706
    return-void

    .line 707
    :pswitch_18
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 708
    .line 709
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;

    .line 710
    .line 711
    if-eqz p3, :cond_e

    .line 712
    .line 713
    check-cast p3, Ljava/lang/Double;

    .line 714
    .line 715
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 716
    .line 717
    .line 718
    move-result v2

    .line 719
    :cond_e
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;->setNumberOfLines(Landroid/view/View;I)V

    .line 720
    .line 721
    .line 722
    return-void

    .line 723
    :pswitch_19
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 724
    .line 725
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;

    .line 726
    .line 727
    if-eqz p3, :cond_f

    .line 728
    .line 729
    check-cast p3, Ljava/lang/Boolean;

    .line 730
    .line 731
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 732
    .line 733
    .line 734
    move-result v1

    .line 735
    :cond_f
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;->setEnableTaskListItemToggle(Landroid/view/View;Z)V

    .line 736
    .line 737
    .line 738
    return-void

    .line 739
    :pswitch_1a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 740
    .line 741
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;

    .line 742
    .line 743
    if-nez p3, :cond_10

    .line 744
    .line 745
    const-string p2, "highQuality"

    .line 746
    .line 747
    goto :goto_7

    .line 748
    :cond_10
    move-object p2, p3

    .line 749
    check-cast p2, Ljava/lang/String;

    .line 750
    .line 751
    :goto_7
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;->setTextBreakStrategy(Landroid/view/View;Ljava/lang/String;)V

    .line 752
    .line 753
    .line 754
    return-void

    .line 755
    :pswitch_1b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 756
    .line 757
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;

    .line 758
    .line 759
    if-eqz p3, :cond_11

    .line 760
    .line 761
    check-cast p3, Ljava/lang/Boolean;

    .line 762
    .line 763
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 764
    .line 765
    .line 766
    move-result v2

    .line 767
    :cond_11
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;->setSelectable(Landroid/view/View;Z)V

    .line 768
    .line 769
    .line 770
    return-void

    .line 771
    :pswitch_1c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 772
    .line 773
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;

    .line 774
    .line 775
    if-eqz p3, :cond_12

    .line 776
    .line 777
    check-cast p3, Ljava/lang/Boolean;

    .line 778
    .line 779
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 780
    .line 781
    .line 782
    move-result v2

    .line 783
    :cond_12
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;->setEnableImagePress(Landroid/view/View;Z)V

    .line 784
    .line 785
    .line 786
    return-void

    .line 787
    :pswitch_1d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 788
    .line 789
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;

    .line 790
    .line 791
    check-cast p3, Lcom/facebook/react/bridge/ReadableMap;

    .line 792
    .line 793
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;->setStreamingConfig(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 794
    .line 795
    .line 796
    return-void

    .line 797
    :pswitch_1e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 798
    .line 799
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;

    .line 800
    .line 801
    if-eqz p3, :cond_13

    .line 802
    .line 803
    check-cast p3, Ljava/lang/Boolean;

    .line 804
    .line 805
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 806
    .line 807
    .line 808
    move-result v1

    .line 809
    :cond_13
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;->setEnableBlockContextMenu(Landroid/view/View;Z)V

    .line 810
    .line 811
    .line 812
    return-void

    .line 813
    :sswitch_data_0
    .sparse-switch
        -0x72e1337c -> :sswitch_1e
        -0x687ac9bc -> :sswitch_1d
        -0x64cf1a75 -> :sswitch_1c
        -0x62ae13aa -> :sswitch_1b
        -0x5d2b929b -> :sswitch_1a
        -0x5969bcb3 -> :sswitch_19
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
    .line 938
    .line 939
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
