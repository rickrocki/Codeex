.class public Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerDelegate;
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
        "Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface<",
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
.method public receiveCommand(Landroid/view/View;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(TT;",
            "Ljava/lang/String;",
            "Lcom/facebook/react/bridge/ReadableArray;",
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
    const-string v0, "setLink"

    .line 17
    .line 18
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 19
    .line 20
    .line 21
    move-result p2

    .line 22
    if-eqz p2, :cond_0

    .line 23
    .line 24
    const/16 v3, 0x18

    .line 25
    .line 26
    goto/16 :goto_0

    .line 27
    .line 28
    :sswitch_1
    const-string v0, "setValue"

    .line 29
    .line 30
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 31
    .line 32
    .line 33
    move-result p2

    .line 34
    if-eqz p2, :cond_0

    .line 35
    .line 36
    const/16 v3, 0x17

    .line 37
    .line 38
    goto/16 :goto_0

    .line 39
    .line 40
    :sswitch_2
    const-string v0, "removeLink"

    .line 41
    .line 42
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 43
    .line 44
    .line 45
    move-result p2

    .line 46
    if-eqz p2, :cond_0

    .line 47
    .line 48
    const/16 v3, 0x16

    .line 49
    .line 50
    goto/16 :goto_0

    .line 51
    .line 52
    :sswitch_3
    const-string v0, "insertText"

    .line 53
    .line 54
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 55
    .line 56
    .line 57
    move-result p2

    .line 58
    if-eqz p2, :cond_0

    .line 59
    .line 60
    const/16 v3, 0x15

    .line 61
    .line 62
    goto/16 :goto_0

    .line 63
    .line 64
    :sswitch_4
    const-string v0, "insertLink"

    .line 65
    .line 66
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 67
    .line 68
    .line 69
    move-result p2

    .line 70
    if-eqz p2, :cond_0

    .line 71
    .line 72
    const/16 v3, 0x14

    .line 73
    .line 74
    goto/16 :goto_0

    .line 75
    .line 76
    :sswitch_5
    const-string v0, "toggleItalic"

    .line 77
    .line 78
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 79
    .line 80
    .line 81
    move-result p2

    .line 82
    if-eqz p2, :cond_0

    .line 83
    .line 84
    const/16 v3, 0x13

    .line 85
    .line 86
    goto/16 :goto_0

    .line 87
    .line 88
    :sswitch_6
    const-string v0, "startMention"

    .line 89
    .line 90
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 91
    .line 92
    .line 93
    move-result p2

    .line 94
    if-eqz p2, :cond_0

    .line 95
    .line 96
    const/16 v3, 0x12

    .line 97
    .line 98
    goto/16 :goto_0

    .line 99
    .line 100
    :sswitch_7
    const-string v0, "toggleUnderline"

    .line 101
    .line 102
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 103
    .line 104
    .line 105
    move-result p2

    .line 106
    if-eqz p2, :cond_0

    .line 107
    .line 108
    const/16 v3, 0x11

    .line 109
    .line 110
    goto/16 :goto_0

    .line 111
    .line 112
    :sswitch_8
    const-string v0, "indentList"

    .line 113
    .line 114
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 115
    .line 116
    .line 117
    move-result p2

    .line 118
    if-eqz p2, :cond_0

    .line 119
    .line 120
    const/16 v3, 0x10

    .line 121
    .line 122
    goto/16 :goto_0

    .line 123
    .line 124
    :sswitch_9
    const-string v0, "insertMention"

    .line 125
    .line 126
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 127
    .line 128
    .line 129
    move-result p2

    .line 130
    if-eqz p2, :cond_0

    .line 131
    .line 132
    const/16 v3, 0xf

    .line 133
    .line 134
    goto/16 :goto_0

    .line 135
    .line 136
    :sswitch_a
    const-string v0, "toggleSpoiler"

    .line 137
    .line 138
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 139
    .line 140
    .line 141
    move-result p2

    .line 142
    if-eqz p2, :cond_0

    .line 143
    .line 144
    const/16 v3, 0xe

    .line 145
    .line 146
    goto/16 :goto_0

    .line 147
    .line 148
    :sswitch_b
    const-string v0, "focus"

    .line 149
    .line 150
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 151
    .line 152
    .line 153
    move-result p2

    .line 154
    if-eqz p2, :cond_0

    .line 155
    .line 156
    const/16 v3, 0xd

    .line 157
    .line 158
    goto/16 :goto_0

    .line 159
    .line 160
    :sswitch_c
    const-string v0, "undo"

    .line 161
    .line 162
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 163
    .line 164
    .line 165
    move-result p2

    .line 166
    if-eqz p2, :cond_0

    .line 167
    .line 168
    const/16 v3, 0xc

    .line 169
    .line 170
    goto/16 :goto_0

    .line 171
    .line 172
    :sswitch_d
    const-string v0, "redo"

    .line 173
    .line 174
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 175
    .line 176
    .line 177
    move-result p2

    .line 178
    if-eqz p2, :cond_0

    .line 179
    .line 180
    const/16 v3, 0xb

    .line 181
    .line 182
    goto/16 :goto_0

    .line 183
    .line 184
    :sswitch_e
    const-string v0, "blur"

    .line 185
    .line 186
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 187
    .line 188
    .line 189
    move-result p2

    .line 190
    if-eqz p2, :cond_0

    .line 191
    .line 192
    const/16 v3, 0xa

    .line 193
    .line 194
    goto/16 :goto_0

    .line 195
    .line 196
    :sswitch_f
    const-string v0, "setSelection"

    .line 197
    .line 198
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 199
    .line 200
    .line 201
    move-result p2

    .line 202
    if-eqz p2, :cond_0

    .line 203
    .line 204
    const/16 v3, 0x9

    .line 205
    .line 206
    goto :goto_0

    .line 207
    :sswitch_10
    const-string v0, "toggleOrderedList"

    .line 208
    .line 209
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 210
    .line 211
    .line 212
    move-result p2

    .line 213
    if-eqz p2, :cond_0

    .line 214
    .line 215
    const/16 v3, 0x8

    .line 216
    .line 217
    goto :goto_0

    .line 218
    :sswitch_11
    const-string v0, "toggleBold"

    .line 219
    .line 220
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 221
    .line 222
    .line 223
    move-result p2

    .line 224
    if-eqz p2, :cond_0

    .line 225
    .line 226
    const/4 v3, 0x7

    .line 227
    goto :goto_0

    .line 228
    :sswitch_12
    const-string v0, "toggleHeading"

    .line 229
    .line 230
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 231
    .line 232
    .line 233
    move-result p2

    .line 234
    if-eqz p2, :cond_0

    .line 235
    .line 236
    const/4 v3, 0x6

    .line 237
    goto :goto_0

    .line 238
    :sswitch_13
    const-string v0, "requestMarkdown"

    .line 239
    .line 240
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 241
    .line 242
    .line 243
    move-result p2

    .line 244
    if-eqz p2, :cond_0

    .line 245
    .line 246
    const/4 v3, 0x5

    .line 247
    goto :goto_0

    .line 248
    :sswitch_14
    const-string v0, "toggleUnorderedList"

    .line 249
    .line 250
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 251
    .line 252
    .line 253
    move-result p2

    .line 254
    if-eqz p2, :cond_0

    .line 255
    .line 256
    const/4 v3, 0x4

    .line 257
    goto :goto_0

    .line 258
    :sswitch_15
    const-string v0, "requestCaretRect"

    .line 259
    .line 260
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 261
    .line 262
    .line 263
    move-result p2

    .line 264
    if-eqz p2, :cond_0

    .line 265
    .line 266
    const/4 v3, 0x3

    .line 267
    goto :goto_0

    .line 268
    :sswitch_16
    const-string v0, "toggleStrikethrough"

    .line 269
    .line 270
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 271
    .line 272
    .line 273
    move-result p2

    .line 274
    if-eqz p2, :cond_0

    .line 275
    .line 276
    const/4 v3, 0x2

    .line 277
    goto :goto_0

    .line 278
    :sswitch_17
    const-string v0, "outdentList"

    .line 279
    .line 280
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 281
    .line 282
    .line 283
    move-result p2

    .line 284
    if-eqz p2, :cond_0

    .line 285
    .line 286
    move v3, v1

    .line 287
    goto :goto_0

    .line 288
    :sswitch_18
    const-string v0, "copyToClipboard"

    .line 289
    .line 290
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 291
    .line 292
    .line 293
    move-result p2

    .line 294
    if-eqz p2, :cond_0

    .line 295
    .line 296
    move v3, v2

    .line 297
    :cond_0
    :goto_0
    packed-switch v3, :pswitch_data_0

    .line 298
    .line 299
    .line 300
    return-void

    .line 301
    :pswitch_0
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 302
    .line 303
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 304
    .line 305
    invoke-interface {p3, v2}, Lcom/facebook/react/bridge/ReadableArray;->getString(I)Ljava/lang/String;

    .line 306
    .line 307
    .line 308
    move-result-object p2

    .line 309
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->setLink(Landroid/view/View;Ljava/lang/String;)V

    .line 310
    .line 311
    .line 312
    return-void

    .line 313
    :pswitch_1
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 314
    .line 315
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 316
    .line 317
    invoke-interface {p3, v2}, Lcom/facebook/react/bridge/ReadableArray;->getString(I)Ljava/lang/String;

    .line 318
    .line 319
    .line 320
    move-result-object p2

    .line 321
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->setValue(Landroid/view/View;Ljava/lang/String;)V

    .line 322
    .line 323
    .line 324
    return-void

    .line 325
    :pswitch_2
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 326
    .line 327
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 328
    .line 329
    invoke-interface {p0, p1}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->removeLink(Landroid/view/View;)V

    .line 330
    .line 331
    .line 332
    return-void

    .line 333
    :pswitch_3
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 334
    .line 335
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 336
    .line 337
    invoke-interface {p3, v2}, Lcom/facebook/react/bridge/ReadableArray;->getString(I)Ljava/lang/String;

    .line 338
    .line 339
    .line 340
    move-result-object p2

    .line 341
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->insertText(Landroid/view/View;Ljava/lang/String;)V

    .line 342
    .line 343
    .line 344
    return-void

    .line 345
    :pswitch_4
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 346
    .line 347
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 348
    .line 349
    invoke-interface {p3, v2}, Lcom/facebook/react/bridge/ReadableArray;->getString(I)Ljava/lang/String;

    .line 350
    .line 351
    .line 352
    move-result-object p2

    .line 353
    invoke-interface {p3, v1}, Lcom/facebook/react/bridge/ReadableArray;->getString(I)Ljava/lang/String;

    .line 354
    .line 355
    .line 356
    move-result-object p3

    .line 357
    invoke-interface {p0, p1, p2, p3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->insertLink(Landroid/view/View;Ljava/lang/String;Ljava/lang/String;)V

    .line 358
    .line 359
    .line 360
    return-void

    .line 361
    :pswitch_5
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 362
    .line 363
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 364
    .line 365
    invoke-interface {p0, p1}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->toggleItalic(Landroid/view/View;)V

    .line 366
    .line 367
    .line 368
    return-void

    .line 369
    :pswitch_6
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 370
    .line 371
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 372
    .line 373
    invoke-interface {p3, v2}, Lcom/facebook/react/bridge/ReadableArray;->getString(I)Ljava/lang/String;

    .line 374
    .line 375
    .line 376
    move-result-object p2

    .line 377
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->startMention(Landroid/view/View;Ljava/lang/String;)V

    .line 378
    .line 379
    .line 380
    return-void

    .line 381
    :pswitch_7
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 382
    .line 383
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 384
    .line 385
    invoke-interface {p0, p1}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->toggleUnderline(Landroid/view/View;)V

    .line 386
    .line 387
    .line 388
    return-void

    .line 389
    :pswitch_8
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 390
    .line 391
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 392
    .line 393
    invoke-interface {p0, p1}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->indentList(Landroid/view/View;)V

    .line 394
    .line 395
    .line 396
    return-void

    .line 397
    :pswitch_9
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 398
    .line 399
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 400
    .line 401
    invoke-interface {p3, v2}, Lcom/facebook/react/bridge/ReadableArray;->getString(I)Ljava/lang/String;

    .line 402
    .line 403
    .line 404
    move-result-object p2

    .line 405
    invoke-interface {p3, v1}, Lcom/facebook/react/bridge/ReadableArray;->getString(I)Ljava/lang/String;

    .line 406
    .line 407
    .line 408
    move-result-object p3

    .line 409
    invoke-interface {p0, p1, p2, p3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->insertMention(Landroid/view/View;Ljava/lang/String;Ljava/lang/String;)V

    .line 410
    .line 411
    .line 412
    return-void

    .line 413
    :pswitch_a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 414
    .line 415
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 416
    .line 417
    invoke-interface {p0, p1}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->toggleSpoiler(Landroid/view/View;)V

    .line 418
    .line 419
    .line 420
    return-void

    .line 421
    :pswitch_b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 422
    .line 423
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 424
    .line 425
    invoke-interface {p0, p1}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->focus(Landroid/view/View;)V

    .line 426
    .line 427
    .line 428
    return-void

    .line 429
    :pswitch_c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 430
    .line 431
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 432
    .line 433
    invoke-interface {p0, p1}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->undo(Landroid/view/View;)V

    .line 434
    .line 435
    .line 436
    return-void

    .line 437
    :pswitch_d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 438
    .line 439
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 440
    .line 441
    invoke-interface {p0, p1}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->redo(Landroid/view/View;)V

    .line 442
    .line 443
    .line 444
    return-void

    .line 445
    :pswitch_e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 446
    .line 447
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 448
    .line 449
    invoke-interface {p0, p1}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->blur(Landroid/view/View;)V

    .line 450
    .line 451
    .line 452
    return-void

    .line 453
    :pswitch_f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 454
    .line 455
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 456
    .line 457
    invoke-interface {p3, v2}, Lcom/facebook/react/bridge/ReadableArray;->getInt(I)I

    .line 458
    .line 459
    .line 460
    move-result p2

    .line 461
    invoke-interface {p3, v1}, Lcom/facebook/react/bridge/ReadableArray;->getInt(I)I

    .line 462
    .line 463
    .line 464
    move-result p3

    .line 465
    invoke-interface {p0, p1, p2, p3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->setSelection(Landroid/view/View;II)V

    .line 466
    .line 467
    .line 468
    return-void

    .line 469
    :pswitch_10
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 470
    .line 471
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 472
    .line 473
    invoke-interface {p0, p1}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->toggleOrderedList(Landroid/view/View;)V

    .line 474
    .line 475
    .line 476
    return-void

    .line 477
    :pswitch_11
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 478
    .line 479
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 480
    .line 481
    invoke-interface {p0, p1}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->toggleBold(Landroid/view/View;)V

    .line 482
    .line 483
    .line 484
    return-void

    .line 485
    :pswitch_12
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 486
    .line 487
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 488
    .line 489
    invoke-interface {p3, v2}, Lcom/facebook/react/bridge/ReadableArray;->getInt(I)I

    .line 490
    .line 491
    .line 492
    move-result p2

    .line 493
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->toggleHeading(Landroid/view/View;I)V

    .line 494
    .line 495
    .line 496
    return-void

    .line 497
    :pswitch_13
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 498
    .line 499
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 500
    .line 501
    invoke-interface {p3, v2}, Lcom/facebook/react/bridge/ReadableArray;->getInt(I)I

    .line 502
    .line 503
    .line 504
    move-result p2

    .line 505
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->requestMarkdown(Landroid/view/View;I)V

    .line 506
    .line 507
    .line 508
    return-void

    .line 509
    :pswitch_14
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 510
    .line 511
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 512
    .line 513
    invoke-interface {p0, p1}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->toggleUnorderedList(Landroid/view/View;)V

    .line 514
    .line 515
    .line 516
    return-void

    .line 517
    :pswitch_15
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 518
    .line 519
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 520
    .line 521
    invoke-interface {p3, v2}, Lcom/facebook/react/bridge/ReadableArray;->getInt(I)I

    .line 522
    .line 523
    .line 524
    move-result p2

    .line 525
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->requestCaretRect(Landroid/view/View;I)V

    .line 526
    .line 527
    .line 528
    return-void

    .line 529
    :pswitch_16
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 530
    .line 531
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 532
    .line 533
    invoke-interface {p0, p1}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->toggleStrikethrough(Landroid/view/View;)V

    .line 534
    .line 535
    .line 536
    return-void

    .line 537
    :pswitch_17
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 538
    .line 539
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 540
    .line 541
    invoke-interface {p0, p1}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->outdentList(Landroid/view/View;)V

    .line 542
    .line 543
    .line 544
    return-void

    .line 545
    :pswitch_18
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 546
    .line 547
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 548
    .line 549
    invoke-interface {p0, p1}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->copyToClipboard(Landroid/view/View;)V

    .line 550
    .line 551
    .line 552
    return-void

    .line 553
    :sswitch_data_0
    .sparse-switch
        -0x75c0c95a -> :sswitch_18
        -0x673cb76d -> :sswitch_17
        -0x62c90421 -> :sswitch_16
        -0x5bf425c8 -> :sswitch_15
        -0x59a55c82 -> :sswitch_14
        -0x56f6ab62 -> :sswitch_13
        -0x49b44bf2 -> :sswitch_12
        -0x32d76007 -> :sswitch_11
        -0x12889149 -> :sswitch_10
        -0xa865cb6 -> :sswitch_f
        0x2e3067 -> :sswitch_e
        0x3559fe -> :sswitch_d
        0x36d8e4 -> :sswitch_c
        0x5d154d8 -> :sswitch_b
        0xfbd27ce -> :sswitch_a
        0x1a2820f1 -> :sswitch_9
        0x1c8ddf6a -> :sswitch_8
        0x2178a9d8 -> :sswitch_7
        0x30a19f28 -> :sswitch_6
        0x31b412a4 -> :sswitch_5
        0x3992e253 -> :sswitch_4
        0x39967786 -> :sswitch_3
        0x41773a9e -> :sswitch_2
        0x53d8522f -> :sswitch_1
        0x764cdf7c -> :sswitch_0
    .end sparse-switch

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
    .line 620
    .line 621
    .line 622
    .line 623
    .line 624
    .line 625
    .line 626
    .line 627
    .line 628
    .line 629
    .line 630
    .line 631
    .line 632
    .line 633
    .line 634
    .line 635
    .line 636
    .line 637
    .line 638
    .line 639
    .line 640
    .line 641
    .line 642
    .line 643
    .line 644
    .line 645
    .line 646
    .line 647
    .line 648
    .line 649
    .line 650
    .line 651
    .line 652
    .line 653
    .line 654
    .line 655
    :pswitch_data_0
    .packed-switch 0x0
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
    const-string v0, "selectionColor"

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
    const/16 v2, 0x17

    .line 24
    .line 25
    goto/16 :goto_0

    .line 26
    .line 27
    :sswitch_1
    const-string v0, "selectionMenuConfig"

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
    const/16 v2, 0x16

    .line 36
    .line 37
    goto/16 :goto_0

    .line 38
    .line 39
    :sswitch_2
    const-string v0, "autoFocus"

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
    const/16 v2, 0x15

    .line 48
    .line 49
    goto/16 :goto_0

    .line 50
    .line 51
    :sswitch_3
    const-string v0, "editable"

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
    const/16 v2, 0x14

    .line 60
    .line 61
    goto/16 :goto_0

    .line 62
    .line 63
    :sswitch_4
    const-string v0, "writingDirection"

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
    const/16 v2, 0x13

    .line 72
    .line 73
    goto/16 :goto_0

    .line 74
    .line 75
    :sswitch_5
    const-string v0, "isOnChangeMarkdownSet"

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
    const/16 v2, 0x12

    .line 84
    .line 85
    goto/16 :goto_0

    .line 86
    .line 87
    :sswitch_6
    const-string v0, "markdownStyle"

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
    const/16 v2, 0x11

    .line 96
    .line 97
    goto/16 :goto_0

    .line 98
    .line 99
    :sswitch_7
    const-string v0, "placeholder"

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
    const/16 v2, 0x10

    .line 108
    .line 109
    goto/16 :goto_0

    .line 110
    .line 111
    :sswitch_8
    const-string v0, "fontSize"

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
    const/16 v2, 0xf

    .line 120
    .line 121
    goto/16 :goto_0

    .line 122
    .line 123
    :sswitch_9
    const-string v0, "color"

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
    const/16 v2, 0xe

    .line 132
    .line 133
    goto/16 :goto_0

    .line 134
    .line 135
    :sswitch_a
    const-string v0, "contextMenuItems"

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
    const/16 v2, 0xd

    .line 144
    .line 145
    goto/16 :goto_0

    .line 146
    .line 147
    :sswitch_b
    const-string v0, "markdownShortcuts"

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
    const/16 v2, 0xc

    .line 156
    .line 157
    goto/16 :goto_0

    .line 158
    .line 159
    :sswitch_c
    const-string v0, "lineHeight"

    .line 160
    .line 161
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 162
    .line 163
    .line 164
    move-result v0

    .line 165
    if-eqz v0, :cond_0

    .line 166
    .line 167
    const/16 v2, 0xb

    .line 168
    .line 169
    goto/16 :goto_0

    .line 170
    .line 171
    :sswitch_d
    const-string v0, "defaultValue"

    .line 172
    .line 173
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 174
    .line 175
    .line 176
    move-result v0

    .line 177
    if-eqz v0, :cond_0

    .line 178
    .line 179
    const/16 v2, 0xa

    .line 180
    .line 181
    goto/16 :goto_0

    .line 182
    .line 183
    :sswitch_e
    const-string v0, "fontWeight"

    .line 184
    .line 185
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 186
    .line 187
    .line 188
    move-result v0

    .line 189
    if-eqz v0, :cond_0

    .line 190
    .line 191
    const/16 v2, 0x9

    .line 192
    .line 193
    goto :goto_0

    .line 194
    :sswitch_f
    const-string v0, "mentionIndicators"

    .line 195
    .line 196
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 197
    .line 198
    .line 199
    move-result v0

    .line 200
    if-eqz v0, :cond_0

    .line 201
    .line 202
    const/16 v2, 0x8

    .line 203
    .line 204
    goto :goto_0

    .line 205
    :sswitch_10
    const-string v0, "scrollEnabled"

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
    const/4 v2, 0x7

    .line 214
    goto :goto_0

    .line 215
    :sswitch_11
    const-string v0, "multiline"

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
    const/4 v2, 0x6

    .line 224
    goto :goto_0

    .line 225
    :sswitch_12
    const-string v0, "fontFamily"

    .line 226
    .line 227
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 228
    .line 229
    .line 230
    move-result v0

    .line 231
    if-eqz v0, :cond_0

    .line 232
    .line 233
    const/4 v2, 0x5

    .line 234
    goto :goto_0

    .line 235
    :sswitch_13
    const-string v0, "autoCapitalize"

    .line 236
    .line 237
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 238
    .line 239
    .line 240
    move-result v0

    .line 241
    if-eqz v0, :cond_0

    .line 242
    .line 243
    const/4 v2, 0x4

    .line 244
    goto :goto_0

    .line 245
    :sswitch_14
    const-string v0, "cursorColor"

    .line 246
    .line 247
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 248
    .line 249
    .line 250
    move-result v0

    .line 251
    if-eqz v0, :cond_0

    .line 252
    .line 253
    const/4 v2, 0x3

    .line 254
    goto :goto_0

    .line 255
    :sswitch_15
    const-string v0, "linkRegex"

    .line 256
    .line 257
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 258
    .line 259
    .line 260
    move-result v0

    .line 261
    if-eqz v0, :cond_0

    .line 262
    .line 263
    const/4 v2, 0x2

    .line 264
    goto :goto_0

    .line 265
    :sswitch_16
    const-string v0, "formatMenuConfig"

    .line 266
    .line 267
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 268
    .line 269
    .line 270
    move-result v0

    .line 271
    if-eqz v0, :cond_0

    .line 272
    .line 273
    const/4 v2, 0x1

    .line 274
    goto :goto_0

    .line 275
    :sswitch_17
    const-string v0, "placeholderTextColor"

    .line 276
    .line 277
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 278
    .line 279
    .line 280
    move-result v0

    .line 281
    if-eqz v0, :cond_0

    .line 282
    .line 283
    move v2, v1

    .line 284
    :cond_0
    :goto_0
    const/4 v0, 0x0

    .line 285
    const/4 v3, 0x0

    .line 286
    packed-switch v2, :pswitch_data_0

    .line 287
    .line 288
    .line 289
    invoke-super {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->setProperty(Landroid/view/View;Ljava/lang/String;Ljava/lang/Object;)V

    .line 290
    .line 291
    .line 292
    return-void

    .line 293
    :pswitch_0
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 294
    .line 295
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 296
    .line 297
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 298
    .line 299
    .line 300
    move-result-object p2

    .line 301
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 302
    .line 303
    .line 304
    move-result-object p2

    .line 305
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->setSelectionColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 306
    .line 307
    .line 308
    return-void

    .line 309
    :pswitch_1
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 310
    .line 311
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 312
    .line 313
    check-cast p3, Lcom/facebook/react/bridge/ReadableMap;

    .line 314
    .line 315
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->setSelectionMenuConfig(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 316
    .line 317
    .line 318
    return-void

    .line 319
    :pswitch_2
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 320
    .line 321
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 322
    .line 323
    if-eqz p3, :cond_1

    .line 324
    .line 325
    check-cast p3, Ljava/lang/Boolean;

    .line 326
    .line 327
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 328
    .line 329
    .line 330
    move-result v1

    .line 331
    :cond_1
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->setAutoFocus(Landroid/view/View;Z)V

    .line 332
    .line 333
    .line 334
    return-void

    .line 335
    :pswitch_3
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 336
    .line 337
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 338
    .line 339
    if-eqz p3, :cond_2

    .line 340
    .line 341
    check-cast p3, Ljava/lang/Boolean;

    .line 342
    .line 343
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 344
    .line 345
    .line 346
    move-result v1

    .line 347
    :cond_2
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->setEditable(Landroid/view/View;Z)V

    .line 348
    .line 349
    .line 350
    return-void

    .line 351
    :pswitch_4
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 352
    .line 353
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 354
    .line 355
    if-nez p3, :cond_3

    .line 356
    .line 357
    const-string p2, "first-strong"

    .line 358
    .line 359
    goto :goto_1

    .line 360
    :cond_3
    move-object p2, p3

    .line 361
    check-cast p2, Ljava/lang/String;

    .line 362
    .line 363
    :goto_1
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->setWritingDirection(Landroid/view/View;Ljava/lang/String;)V

    .line 364
    .line 365
    .line 366
    return-void

    .line 367
    :pswitch_5
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 368
    .line 369
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 370
    .line 371
    if-eqz p3, :cond_4

    .line 372
    .line 373
    check-cast p3, Ljava/lang/Boolean;

    .line 374
    .line 375
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 376
    .line 377
    .line 378
    move-result v1

    .line 379
    :cond_4
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->setIsOnChangeMarkdownSet(Landroid/view/View;Z)V

    .line 380
    .line 381
    .line 382
    return-void

    .line 383
    :pswitch_6
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 384
    .line 385
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 386
    .line 387
    check-cast p3, Lcom/facebook/react/bridge/ReadableMap;

    .line 388
    .line 389
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->setMarkdownStyle(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 390
    .line 391
    .line 392
    return-void

    .line 393
    :pswitch_7
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 394
    .line 395
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 396
    .line 397
    if-eqz p3, :cond_5

    .line 398
    .line 399
    move-object v3, p3

    .line 400
    check-cast v3, Ljava/lang/String;

    .line 401
    .line 402
    :cond_5
    invoke-interface {p0, p1, v3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->setPlaceholder(Landroid/view/View;Ljava/lang/String;)V

    .line 403
    .line 404
    .line 405
    return-void

    .line 406
    :pswitch_8
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 407
    .line 408
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 409
    .line 410
    if-eqz p3, :cond_6

    .line 411
    .line 412
    check-cast p3, Ljava/lang/Double;

    .line 413
    .line 414
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 415
    .line 416
    .line 417
    move-result v0

    .line 418
    :cond_6
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->setFontSize(Landroid/view/View;F)V

    .line 419
    .line 420
    .line 421
    return-void

    .line 422
    :pswitch_9
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 423
    .line 424
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 425
    .line 426
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 427
    .line 428
    .line 429
    move-result-object p2

    .line 430
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 431
    .line 432
    .line 433
    move-result-object p2

    .line 434
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->setColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 435
    .line 436
    .line 437
    return-void

    .line 438
    :pswitch_a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 439
    .line 440
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 441
    .line 442
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 443
    .line 444
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->setContextMenuItems(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 445
    .line 446
    .line 447
    return-void

    .line 448
    :pswitch_b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 449
    .line 450
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 451
    .line 452
    check-cast p3, Lcom/facebook/react/bridge/ReadableMap;

    .line 453
    .line 454
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->setMarkdownShortcuts(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 455
    .line 456
    .line 457
    return-void

    .line 458
    :pswitch_c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 459
    .line 460
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 461
    .line 462
    if-eqz p3, :cond_7

    .line 463
    .line 464
    check-cast p3, Ljava/lang/Double;

    .line 465
    .line 466
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 467
    .line 468
    .line 469
    move-result v0

    .line 470
    :cond_7
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->setLineHeight(Landroid/view/View;F)V

    .line 471
    .line 472
    .line 473
    return-void

    .line 474
    :pswitch_d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 475
    .line 476
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 477
    .line 478
    if-eqz p3, :cond_8

    .line 479
    .line 480
    move-object v3, p3

    .line 481
    check-cast v3, Ljava/lang/String;

    .line 482
    .line 483
    :cond_8
    invoke-interface {p0, p1, v3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->setDefaultValue(Landroid/view/View;Ljava/lang/String;)V

    .line 484
    .line 485
    .line 486
    return-void

    .line 487
    :pswitch_e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 488
    .line 489
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 490
    .line 491
    if-eqz p3, :cond_9

    .line 492
    .line 493
    move-object v3, p3

    .line 494
    check-cast v3, Ljava/lang/String;

    .line 495
    .line 496
    :cond_9
    invoke-interface {p0, p1, v3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->setFontWeight(Landroid/view/View;Ljava/lang/String;)V

    .line 497
    .line 498
    .line 499
    return-void

    .line 500
    :pswitch_f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 501
    .line 502
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 503
    .line 504
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 505
    .line 506
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->setMentionIndicators(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 507
    .line 508
    .line 509
    return-void

    .line 510
    :pswitch_10
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 511
    .line 512
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 513
    .line 514
    if-eqz p3, :cond_a

    .line 515
    .line 516
    check-cast p3, Ljava/lang/Boolean;

    .line 517
    .line 518
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 519
    .line 520
    .line 521
    move-result v1

    .line 522
    :cond_a
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->setScrollEnabled(Landroid/view/View;Z)V

    .line 523
    .line 524
    .line 525
    return-void

    .line 526
    :pswitch_11
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 527
    .line 528
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 529
    .line 530
    if-eqz p3, :cond_b

    .line 531
    .line 532
    check-cast p3, Ljava/lang/Boolean;

    .line 533
    .line 534
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 535
    .line 536
    .line 537
    move-result v1

    .line 538
    :cond_b
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->setMultiline(Landroid/view/View;Z)V

    .line 539
    .line 540
    .line 541
    return-void

    .line 542
    :pswitch_12
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 543
    .line 544
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 545
    .line 546
    if-eqz p3, :cond_c

    .line 547
    .line 548
    move-object v3, p3

    .line 549
    check-cast v3, Ljava/lang/String;

    .line 550
    .line 551
    :cond_c
    invoke-interface {p0, p1, v3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->setFontFamily(Landroid/view/View;Ljava/lang/String;)V

    .line 552
    .line 553
    .line 554
    return-void

    .line 555
    :pswitch_13
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 556
    .line 557
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 558
    .line 559
    if-eqz p3, :cond_d

    .line 560
    .line 561
    move-object v3, p3

    .line 562
    check-cast v3, Ljava/lang/String;

    .line 563
    .line 564
    :cond_d
    invoke-interface {p0, p1, v3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->setAutoCapitalize(Landroid/view/View;Ljava/lang/String;)V

    .line 565
    .line 566
    .line 567
    return-void

    .line 568
    :pswitch_14
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 569
    .line 570
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 571
    .line 572
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 573
    .line 574
    .line 575
    move-result-object p2

    .line 576
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 577
    .line 578
    .line 579
    move-result-object p2

    .line 580
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->setCursorColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 581
    .line 582
    .line 583
    return-void

    .line 584
    :pswitch_15
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 585
    .line 586
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 587
    .line 588
    check-cast p3, Lcom/facebook/react/bridge/ReadableMap;

    .line 589
    .line 590
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->setLinkRegex(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 591
    .line 592
    .line 593
    return-void

    .line 594
    :pswitch_16
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 595
    .line 596
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 597
    .line 598
    check-cast p3, Lcom/facebook/react/bridge/ReadableMap;

    .line 599
    .line 600
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->setFormatMenuConfig(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 601
    .line 602
    .line 603
    return-void

    .line 604
    :pswitch_17
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 605
    .line 606
    check-cast p0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;

    .line 607
    .line 608
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 609
    .line 610
    .line 611
    move-result-object p2

    .line 612
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 613
    .line 614
    .line 615
    move-result-object p2

    .line 616
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;->setPlaceholderTextColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 617
    .line 618
    .line 619
    return-void

    .line 620
    nop

    .line 621
    :sswitch_data_0
    .sparse-switch
        -0x69d7c5fd -> :sswitch_17
        -0x638ab328 -> :sswitch_16
        -0x618ec393 -> :sswitch_15
        -0x5f1d2e53 -> :sswitch_14
        -0x4fd7d605 -> :sswitch_13
        -0x48ff636d -> :sswitch_12
        -0x47e5bf53 -> :sswitch_11
        -0x449b944c -> :sswitch_10
        -0x3d15de32 -> :sswitch_f
        -0x2bc67c59 -> :sswitch_e
        -0x27497450 -> :sswitch_d
        -0x1ebe99c5 -> :sswitch_c
        -0x16541342 -> :sswitch_b
        -0xcfbbb4e -> :sswitch_a
        0x5a72f63 -> :sswitch_9
        0x15caa0f0 -> :sswitch_8
        0x23a88573 -> :sswitch_7
        0x2d83ee02 -> :sswitch_6
        0x37f6657a -> :sswitch_5
        0x3f9a6603 -> :sswitch_4
        0x5f82ee64 -> :sswitch_3
        0x61a2bc69 -> :sswitch_2
        0x7566902d -> :sswitch_1
        0x7fb0e537 -> :sswitch_0
    .end sparse-switch

    .line 622
    .line 623
    .line 624
    .line 625
    .line 626
    .line 627
    .line 628
    .line 629
    .line 630
    .line 631
    .line 632
    .line 633
    .line 634
    .line 635
    .line 636
    .line 637
    .line 638
    .line 639
    .line 640
    .line 641
    .line 642
    .line 643
    .line 644
    .line 645
    .line 646
    .line 647
    .line 648
    .line 649
    .line 650
    .line 651
    .line 652
    .line 653
    .line 654
    .line 655
    .line 656
    .line 657
    .line 658
    .line 659
    .line 660
    .line 661
    .line 662
    .line 663
    .line 664
    .line 665
    .line 666
    .line 667
    .line 668
    .line 669
    .line 670
    .line 671
    .line 672
    .line 673
    .line 674
    .line 675
    .line 676
    .line 677
    .line 678
    .line 679
    .line 680
    .line 681
    .line 682
    .line 683
    .line 684
    .line 685
    .line 686
    .line 687
    .line 688
    .line 689
    .line 690
    .line 691
    .line 692
    .line 693
    .line 694
    .line 695
    .line 696
    .line 697
    .line 698
    .line 699
    .line 700
    .line 701
    .line 702
    .line 703
    .line 704
    .line 705
    .line 706
    .line 707
    .line 708
    .line 709
    .line 710
    .line 711
    .line 712
    .line 713
    .line 714
    .line 715
    .line 716
    .line 717
    .line 718
    .line 719
    :pswitch_data_0
    .packed-switch 0x0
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
