.class public final Lcom/facebook/react/uimanager/UIManagerModuleConstants;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final INSTANCE:Lcom/facebook/react/uimanager/UIManagerModuleConstants;

.field public static final bubblingEventTypeConstants:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Object;",
            ">;"
        }
    .end annotation
.end field

.field public static final constants:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Object;",
            ">;"
        }
    .end annotation
.end field

.field public static final directEventTypeConstants:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Object;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method static constructor <clinit>()V
    .locals 15

    .line 1
    new-instance v0, Lcom/facebook/react/uimanager/UIManagerModuleConstants;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/uimanager/UIManagerModuleConstants;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/facebook/react/uimanager/UIManagerModuleConstants;->INSTANCE:Lcom/facebook/react/uimanager/UIManagerModuleConstants;

    .line 7
    .line 8
    new-instance v0, Li12;

    .line 9
    .line 10
    const-string v1, "bubbled"

    .line 11
    .line 12
    const-string v2, "onChange"

    .line 13
    .line 14
    invoke-direct {v0, v1, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 15
    .line 16
    .line 17
    new-instance v2, Li12;

    .line 18
    .line 19
    const-string v3, "captured"

    .line 20
    .line 21
    const-string v4, "onChangeCapture"

    .line 22
    .line 23
    invoke-direct {v2, v3, v4}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 24
    .line 25
    .line 26
    filled-new-array {v0, v2}, [Li12;

    .line 27
    .line 28
    .line 29
    move-result-object v0

    .line 30
    invoke-static {v0}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 31
    .line 32
    .line 33
    move-result-object v0

    .line 34
    const-string v2, "phasedRegistrationNames"

    .line 35
    .line 36
    invoke-static {v2, v0}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 37
    .line 38
    .line 39
    move-result-object v0

    .line 40
    const-string v4, "topChange"

    .line 41
    .line 42
    invoke-static {v0, v4, v0}, Les2;->f(Ljava/util/Map;Ljava/lang/String;Ljava/util/Map;)Li12;

    .line 43
    .line 44
    .line 45
    move-result-object v5

    .line 46
    new-instance v0, Li12;

    .line 47
    .line 48
    const-string v4, "onSelect"

    .line 49
    .line 50
    invoke-direct {v0, v1, v4}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 51
    .line 52
    .line 53
    new-instance v4, Li12;

    .line 54
    .line 55
    const-string v6, "onSelectCapture"

    .line 56
    .line 57
    invoke-direct {v4, v3, v6}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 58
    .line 59
    .line 60
    filled-new-array {v0, v4}, [Li12;

    .line 61
    .line 62
    .line 63
    move-result-object v0

    .line 64
    invoke-static {v0}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 65
    .line 66
    .line 67
    move-result-object v0

    .line 68
    invoke-static {v2, v0}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 69
    .line 70
    .line 71
    move-result-object v0

    .line 72
    const-string v4, "topSelect"

    .line 73
    .line 74
    invoke-static {v0, v4, v0}, Les2;->f(Ljava/util/Map;Ljava/lang/String;Ljava/util/Map;)Li12;

    .line 75
    .line 76
    .line 77
    move-result-object v6

    .line 78
    sget-object v0, Lcom/facebook/react/uimanager/events/TouchEventType;->Companion:Lcom/facebook/react/uimanager/events/TouchEventType$Companion;

    .line 79
    .line 80
    sget-object v4, Lcom/facebook/react/uimanager/events/TouchEventType;->START:Lcom/facebook/react/uimanager/events/TouchEventType;

    .line 81
    .line 82
    invoke-virtual {v0, v4}, Lcom/facebook/react/uimanager/events/TouchEventType$Companion;->getJSEventName(Lcom/facebook/react/uimanager/events/TouchEventType;)Ljava/lang/String;

    .line 83
    .line 84
    .line 85
    move-result-object v4

    .line 86
    new-instance v7, Li12;

    .line 87
    .line 88
    const-string v8, "onTouchStart"

    .line 89
    .line 90
    invoke-direct {v7, v1, v8}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 91
    .line 92
    .line 93
    new-instance v8, Li12;

    .line 94
    .line 95
    const-string v9, "onTouchStartCapture"

    .line 96
    .line 97
    invoke-direct {v8, v3, v9}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 98
    .line 99
    .line 100
    filled-new-array {v7, v8}, [Li12;

    .line 101
    .line 102
    .line 103
    move-result-object v7

    .line 104
    invoke-static {v7}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 105
    .line 106
    .line 107
    move-result-object v7

    .line 108
    invoke-static {v2, v7}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 109
    .line 110
    .line 111
    move-result-object v7

    .line 112
    invoke-static {v7, v4, v7}, Les2;->f(Ljava/util/Map;Ljava/lang/String;Ljava/util/Map;)Li12;

    .line 113
    .line 114
    .line 115
    move-result-object v7

    .line 116
    sget-object v4, Lcom/facebook/react/uimanager/events/TouchEventType;->MOVE:Lcom/facebook/react/uimanager/events/TouchEventType;

    .line 117
    .line 118
    invoke-virtual {v0, v4}, Lcom/facebook/react/uimanager/events/TouchEventType$Companion;->getJSEventName(Lcom/facebook/react/uimanager/events/TouchEventType;)Ljava/lang/String;

    .line 119
    .line 120
    .line 121
    move-result-object v4

    .line 122
    new-instance v8, Li12;

    .line 123
    .line 124
    const-string v9, "onTouchMove"

    .line 125
    .line 126
    invoke-direct {v8, v1, v9}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 127
    .line 128
    .line 129
    new-instance v9, Li12;

    .line 130
    .line 131
    const-string v10, "onTouchMoveCapture"

    .line 132
    .line 133
    invoke-direct {v9, v3, v10}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 134
    .line 135
    .line 136
    filled-new-array {v8, v9}, [Li12;

    .line 137
    .line 138
    .line 139
    move-result-object v8

    .line 140
    invoke-static {v8}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 141
    .line 142
    .line 143
    move-result-object v8

    .line 144
    invoke-static {v2, v8}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 145
    .line 146
    .line 147
    move-result-object v8

    .line 148
    invoke-static {v8, v4, v8}, Les2;->f(Ljava/util/Map;Ljava/lang/String;Ljava/util/Map;)Li12;

    .line 149
    .line 150
    .line 151
    move-result-object v8

    .line 152
    sget-object v4, Lcom/facebook/react/uimanager/events/TouchEventType;->END:Lcom/facebook/react/uimanager/events/TouchEventType;

    .line 153
    .line 154
    invoke-virtual {v0, v4}, Lcom/facebook/react/uimanager/events/TouchEventType$Companion;->getJSEventName(Lcom/facebook/react/uimanager/events/TouchEventType;)Ljava/lang/String;

    .line 155
    .line 156
    .line 157
    move-result-object v4

    .line 158
    new-instance v9, Li12;

    .line 159
    .line 160
    const-string v10, "onTouchEnd"

    .line 161
    .line 162
    invoke-direct {v9, v1, v10}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 163
    .line 164
    .line 165
    new-instance v10, Li12;

    .line 166
    .line 167
    const-string v11, "onTouchEndCapture"

    .line 168
    .line 169
    invoke-direct {v10, v3, v11}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 170
    .line 171
    .line 172
    filled-new-array {v9, v10}, [Li12;

    .line 173
    .line 174
    .line 175
    move-result-object v9

    .line 176
    invoke-static {v9}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 177
    .line 178
    .line 179
    move-result-object v9

    .line 180
    invoke-static {v2, v9}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 181
    .line 182
    .line 183
    move-result-object v9

    .line 184
    invoke-static {v9, v4, v9}, Les2;->f(Ljava/util/Map;Ljava/lang/String;Ljava/util/Map;)Li12;

    .line 185
    .line 186
    .line 187
    move-result-object v9

    .line 188
    sget-object v4, Lcom/facebook/react/uimanager/events/TouchEventType;->CANCEL:Lcom/facebook/react/uimanager/events/TouchEventType;

    .line 189
    .line 190
    invoke-virtual {v0, v4}, Lcom/facebook/react/uimanager/events/TouchEventType$Companion;->getJSEventName(Lcom/facebook/react/uimanager/events/TouchEventType;)Ljava/lang/String;

    .line 191
    .line 192
    .line 193
    move-result-object v0

    .line 194
    new-instance v4, Li12;

    .line 195
    .line 196
    const-string v10, "onTouchCancel"

    .line 197
    .line 198
    invoke-direct {v4, v1, v10}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 199
    .line 200
    .line 201
    new-instance v1, Li12;

    .line 202
    .line 203
    const-string v10, "onTouchCancelCapture"

    .line 204
    .line 205
    invoke-direct {v1, v3, v10}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 206
    .line 207
    .line 208
    filled-new-array {v4, v1}, [Li12;

    .line 209
    .line 210
    .line 211
    move-result-object v1

    .line 212
    invoke-static {v1}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 213
    .line 214
    .line 215
    move-result-object v1

    .line 216
    invoke-static {v2, v1}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 217
    .line 218
    .line 219
    move-result-object v1

    .line 220
    invoke-static {v1, v0, v1}, Les2;->f(Ljava/util/Map;Ljava/lang/String;Ljava/util/Map;)Li12;

    .line 221
    .line 222
    .line 223
    move-result-object v10

    .line 224
    filled-new-array/range {v5 .. v10}, [Li12;

    .line 225
    .line 226
    .line 227
    move-result-object v0

    .line 228
    invoke-static {v0}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 229
    .line 230
    .line 231
    move-result-object v0

    .line 232
    sput-object v0, Lcom/facebook/react/uimanager/UIManagerModuleConstants;->bubblingEventTypeConstants:Ljava/util/Map;

    .line 233
    .line 234
    const-string v0, "onContentSizeChange"

    .line 235
    .line 236
    const-string v1, "registrationName"

    .line 237
    .line 238
    invoke-static {v1, v0}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 239
    .line 240
    .line 241
    move-result-object v0

    .line 242
    const-string v2, "topContentSizeChange"

    .line 243
    .line 244
    invoke-static {v0, v2, v0}, Les2;->f(Ljava/util/Map;Ljava/lang/String;Ljava/util/Map;)Li12;

    .line 245
    .line 246
    .line 247
    move-result-object v3

    .line 248
    const-string v0, "onLayout"

    .line 249
    .line 250
    invoke-static {v1, v0}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 251
    .line 252
    .line 253
    move-result-object v0

    .line 254
    const-string v2, "topLayout"

    .line 255
    .line 256
    invoke-static {v0, v2, v0}, Les2;->f(Ljava/util/Map;Ljava/lang/String;Ljava/util/Map;)Li12;

    .line 257
    .line 258
    .line 259
    move-result-object v4

    .line 260
    const-string v0, "onLoadingError"

    .line 261
    .line 262
    invoke-static {v1, v0}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 263
    .line 264
    .line 265
    move-result-object v0

    .line 266
    const-string v2, "topLoadingError"

    .line 267
    .line 268
    invoke-static {v0, v2, v0}, Les2;->f(Ljava/util/Map;Ljava/lang/String;Ljava/util/Map;)Li12;

    .line 269
    .line 270
    .line 271
    move-result-object v5

    .line 272
    const-string v0, "onLoadingFinish"

    .line 273
    .line 274
    invoke-static {v1, v0}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 275
    .line 276
    .line 277
    move-result-object v0

    .line 278
    const-string v2, "topLoadingFinish"

    .line 279
    .line 280
    invoke-static {v0, v2, v0}, Les2;->f(Ljava/util/Map;Ljava/lang/String;Ljava/util/Map;)Li12;

    .line 281
    .line 282
    .line 283
    move-result-object v6

    .line 284
    const-string v0, "onLoadingStart"

    .line 285
    .line 286
    invoke-static {v1, v0}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 287
    .line 288
    .line 289
    move-result-object v0

    .line 290
    const-string v2, "topLoadingStart"

    .line 291
    .line 292
    invoke-static {v0, v2, v0}, Les2;->f(Ljava/util/Map;Ljava/lang/String;Ljava/util/Map;)Li12;

    .line 293
    .line 294
    .line 295
    move-result-object v7

    .line 296
    const-string v0, "onSelectionChange"

    .line 297
    .line 298
    invoke-static {v1, v0}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 299
    .line 300
    .line 301
    move-result-object v0

    .line 302
    const-string v2, "topSelectionChange"

    .line 303
    .line 304
    invoke-static {v0, v2, v0}, Les2;->f(Ljava/util/Map;Ljava/lang/String;Ljava/util/Map;)Li12;

    .line 305
    .line 306
    .line 307
    move-result-object v8

    .line 308
    const-string v0, "onMessage"

    .line 309
    .line 310
    invoke-static {v1, v0}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 311
    .line 312
    .line 313
    move-result-object v0

    .line 314
    const-string v2, "topMessage"

    .line 315
    .line 316
    invoke-static {v0, v2, v0}, Les2;->f(Ljava/util/Map;Ljava/lang/String;Ljava/util/Map;)Li12;

    .line 317
    .line 318
    .line 319
    move-result-object v9

    .line 320
    const-string v0, "onScrollBeginDrag"

    .line 321
    .line 322
    invoke-static {v1, v0}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 323
    .line 324
    .line 325
    move-result-object v0

    .line 326
    const-string v2, "topScrollBeginDrag"

    .line 327
    .line 328
    invoke-static {v0, v2, v0}, Les2;->f(Ljava/util/Map;Ljava/lang/String;Ljava/util/Map;)Li12;

    .line 329
    .line 330
    .line 331
    move-result-object v10

    .line 332
    const-string v0, "onScrollEndDrag"

    .line 333
    .line 334
    invoke-static {v1, v0}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 335
    .line 336
    .line 337
    move-result-object v0

    .line 338
    const-string v2, "topScrollEndDrag"

    .line 339
    .line 340
    invoke-static {v0, v2, v0}, Les2;->f(Ljava/util/Map;Ljava/lang/String;Ljava/util/Map;)Li12;

    .line 341
    .line 342
    .line 343
    move-result-object v11

    .line 344
    const-string v0, "onScroll"

    .line 345
    .line 346
    invoke-static {v1, v0}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 347
    .line 348
    .line 349
    move-result-object v0

    .line 350
    const-string v2, "topScroll"

    .line 351
    .line 352
    invoke-static {v0, v2, v0}, Les2;->f(Ljava/util/Map;Ljava/lang/String;Ljava/util/Map;)Li12;

    .line 353
    .line 354
    .line 355
    move-result-object v12

    .line 356
    const-string v0, "onMomentumScrollBegin"

    .line 357
    .line 358
    invoke-static {v1, v0}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 359
    .line 360
    .line 361
    move-result-object v0

    .line 362
    const-string v2, "topMomentumScrollBegin"

    .line 363
    .line 364
    invoke-static {v0, v2, v0}, Les2;->f(Ljava/util/Map;Ljava/lang/String;Ljava/util/Map;)Li12;

    .line 365
    .line 366
    .line 367
    move-result-object v13

    .line 368
    const-string v0, "onMomentumScrollEnd"

    .line 369
    .line 370
    invoke-static {v1, v0}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 371
    .line 372
    .line 373
    move-result-object v0

    .line 374
    const-string v1, "topMomentumScrollEnd"

    .line 375
    .line 376
    invoke-static {v0, v1, v0}, Les2;->f(Ljava/util/Map;Ljava/lang/String;Ljava/util/Map;)Li12;

    .line 377
    .line 378
    .line 379
    move-result-object v14

    .line 380
    filled-new-array/range {v3 .. v14}, [Li12;

    .line 381
    .line 382
    .line 383
    move-result-object v0

    .line 384
    invoke-static {v0}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 385
    .line 386
    .line 387
    move-result-object v0

    .line 388
    sput-object v0, Lcom/facebook/react/uimanager/UIManagerModuleConstants;->directEventTypeConstants:Ljava/util/Map;

    .line 389
    .line 390
    sget-object v0, Landroid/widget/ImageView$ScaleType;->FIT_CENTER:Landroid/widget/ImageView$ScaleType;

    .line 391
    .line 392
    invoke-virtual {v0}, Ljava/lang/Enum;->ordinal()I

    .line 393
    .line 394
    .line 395
    move-result v0

    .line 396
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 397
    .line 398
    .line 399
    move-result-object v0

    .line 400
    new-instance v1, Li12;

    .line 401
    .line 402
    const-string v2, "ScaleAspectFit"

    .line 403
    .line 404
    invoke-direct {v1, v2, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 405
    .line 406
    .line 407
    sget-object v0, Landroid/widget/ImageView$ScaleType;->CENTER_CROP:Landroid/widget/ImageView$ScaleType;

    .line 408
    .line 409
    invoke-virtual {v0}, Ljava/lang/Enum;->ordinal()I

    .line 410
    .line 411
    .line 412
    move-result v0

    .line 413
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 414
    .line 415
    .line 416
    move-result-object v0

    .line 417
    new-instance v2, Li12;

    .line 418
    .line 419
    const-string v3, "ScaleAspectFill"

    .line 420
    .line 421
    invoke-direct {v2, v3, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 422
    .line 423
    .line 424
    sget-object v0, Landroid/widget/ImageView$ScaleType;->CENTER_INSIDE:Landroid/widget/ImageView$ScaleType;

    .line 425
    .line 426
    invoke-virtual {v0}, Ljava/lang/Enum;->ordinal()I

    .line 427
    .line 428
    .line 429
    move-result v0

    .line 430
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 431
    .line 432
    .line 433
    move-result-object v0

    .line 434
    new-instance v3, Li12;

    .line 435
    .line 436
    const-string v4, "ScaleAspectCenter"

    .line 437
    .line 438
    invoke-direct {v3, v4, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 439
    .line 440
    .line 441
    filled-new-array {v1, v2, v3}, [Li12;

    .line 442
    .line 443
    .line 444
    move-result-object v0

    .line 445
    invoke-static {v0}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 446
    .line 447
    .line 448
    move-result-object v0

    .line 449
    const-string v1, "ContentMode"

    .line 450
    .line 451
    invoke-static {v1, v0}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 452
    .line 453
    .line 454
    move-result-object v0

    .line 455
    const-string v1, "UIView"

    .line 456
    .line 457
    invoke-static {v0, v1, v0}, Les2;->f(Ljava/util/Map;Ljava/lang/String;Ljava/util/Map;)Li12;

    .line 458
    .line 459
    .line 460
    move-result-object v0

    .line 461
    sget-object v1, Lcom/facebook/react/uimanager/PointerEvents;->NONE:Lcom/facebook/react/uimanager/PointerEvents;

    .line 462
    .line 463
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 464
    .line 465
    .line 466
    move-result v1

    .line 467
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 468
    .line 469
    .line 470
    move-result-object v1

    .line 471
    new-instance v2, Li12;

    .line 472
    .line 473
    const-string v3, "none"

    .line 474
    .line 475
    invoke-direct {v2, v3, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 476
    .line 477
    .line 478
    sget-object v1, Lcom/facebook/react/uimanager/PointerEvents;->BOX_NONE:Lcom/facebook/react/uimanager/PointerEvents;

    .line 479
    .line 480
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 481
    .line 482
    .line 483
    move-result v1

    .line 484
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 485
    .line 486
    .line 487
    move-result-object v1

    .line 488
    new-instance v3, Li12;

    .line 489
    .line 490
    const-string v4, "boxNone"

    .line 491
    .line 492
    invoke-direct {v3, v4, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 493
    .line 494
    .line 495
    sget-object v1, Lcom/facebook/react/uimanager/PointerEvents;->BOX_ONLY:Lcom/facebook/react/uimanager/PointerEvents;

    .line 496
    .line 497
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 498
    .line 499
    .line 500
    move-result v1

    .line 501
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 502
    .line 503
    .line 504
    move-result-object v1

    .line 505
    new-instance v4, Li12;

    .line 506
    .line 507
    const-string v5, "boxOnly"

    .line 508
    .line 509
    invoke-direct {v4, v5, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 510
    .line 511
    .line 512
    sget-object v1, Lcom/facebook/react/uimanager/PointerEvents;->AUTO:Lcom/facebook/react/uimanager/PointerEvents;

    .line 513
    .line 514
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 515
    .line 516
    .line 517
    move-result v1

    .line 518
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 519
    .line 520
    .line 521
    move-result-object v1

    .line 522
    new-instance v5, Li12;

    .line 523
    .line 524
    const-string v6, "unspecified"

    .line 525
    .line 526
    invoke-direct {v5, v6, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 527
    .line 528
    .line 529
    filled-new-array {v2, v3, v4, v5}, [Li12;

    .line 530
    .line 531
    .line 532
    move-result-object v1

    .line 533
    invoke-static {v1}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 534
    .line 535
    .line 536
    move-result-object v1

    .line 537
    const-string v2, "PointerEventsValues"

    .line 538
    .line 539
    invoke-static {v2, v1}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 540
    .line 541
    .line 542
    move-result-object v1

    .line 543
    const-string v2, "StyleConstants"

    .line 544
    .line 545
    invoke-static {v1, v2, v1}, Les2;->f(Ljava/util/Map;Ljava/lang/String;Ljava/util/Map;)Li12;

    .line 546
    .line 547
    .line 548
    move-result-object v1

    .line 549
    const/16 v2, 0x20

    .line 550
    .line 551
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 552
    .line 553
    .line 554
    move-result-object v2

    .line 555
    new-instance v3, Li12;

    .line 556
    .line 557
    const-string v4, "typeWindowStateChanged"

    .line 558
    .line 559
    invoke-direct {v3, v4, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 560
    .line 561
    .line 562
    const/16 v2, 0x8

    .line 563
    .line 564
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 565
    .line 566
    .line 567
    move-result-object v2

    .line 568
    new-instance v4, Li12;

    .line 569
    .line 570
    const-string v5, "typeViewFocused"

    .line 571
    .line 572
    invoke-direct {v4, v5, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 573
    .line 574
    .line 575
    const/4 v2, 0x1

    .line 576
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 577
    .line 578
    .line 579
    move-result-object v2

    .line 580
    new-instance v5, Li12;

    .line 581
    .line 582
    const-string v6, "typeViewClicked"

    .line 583
    .line 584
    invoke-direct {v5, v6, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 585
    .line 586
    .line 587
    filled-new-array {v3, v4, v5}, [Li12;

    .line 588
    .line 589
    .line 590
    move-result-object v2

    .line 591
    invoke-static {v2}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 592
    .line 593
    .line 594
    move-result-object v2

    .line 595
    new-instance v3, Li12;

    .line 596
    .line 597
    const-string v4, "AccessibilityEventTypes"

    .line 598
    .line 599
    invoke-direct {v3, v4, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 600
    .line 601
    .line 602
    filled-new-array {v0, v1, v3}, [Li12;

    .line 603
    .line 604
    .line 605
    move-result-object v0

    .line 606
    invoke-static {v0}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 607
    .line 608
    .line 609
    move-result-object v0

    .line 610
    sput-object v0, Lcom/facebook/react/uimanager/UIManagerModuleConstants;->constants:Ljava/util/Map;

    .line 611
    .line 612
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method
