.class public abstract Lcom/facebook/react/uimanager/events/KeyEvent;
.super Lcom/facebook/react/uimanager/events/Event;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/uimanager/events/KeyEvent$Companion;
    }
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/facebook/react/uimanager/events/Event<",
        "Lcom/facebook/react/uimanager/events/KeyEvent;",
        ">;"
    }
.end annotation


# static fields
.field private static final CODE_MAP$delegate:Lkotlin/Lazy;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/Lazy;"
        }
    .end annotation
.end field

.field public static final Companion:Lcom/facebook/react/uimanager/events/KeyEvent$Companion;

.field private static final KEY_NAME_MAP$delegate:Lkotlin/Lazy;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/Lazy;"
        }
    .end annotation
.end field

.field private static final UNIDENTIFIED:Ljava/lang/String; = "Unidentified"


# instance fields
.field private final isAltPressed:Z

.field private final isCtrlPressed:Z

.field private final isMetaPressed:Z

.field private final isShiftPressed:Z

.field private final keyCode:I

.field private final unicodeChar:I


# direct methods
.method static constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Lcom/facebook/react/uimanager/events/KeyEvent$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/uimanager/events/KeyEvent$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/uimanager/events/KeyEvent;->Companion:Lcom/facebook/react/uimanager/events/KeyEvent$Companion;

    .line 8
    .line 9
    new-instance v0, Lji1;

    .line 10
    .line 11
    const/4 v1, 0x1

    .line 12
    invoke-direct {v0, v1}, Lji1;-><init>(B)V

    .line 13
    .line 14
    .line 15
    sget-object v1, Llk1;->X:Llk1;

    .line 16
    .line 17
    invoke-static {v1, v0}, Lhi3;->a(Llk1;Lsy0;)Lkotlin/Lazy;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    sput-object v0, Lcom/facebook/react/uimanager/events/KeyEvent;->CODE_MAP$delegate:Lkotlin/Lazy;

    .line 22
    .line 23
    new-instance v0, Lji1;

    .line 24
    .line 25
    const/4 v2, 0x2

    .line 26
    invoke-direct {v0, v2}, Lji1;-><init>(B)V

    .line 27
    .line 28
    .line 29
    invoke-static {v1, v0}, Lhi3;->a(Llk1;Lsy0;)Lkotlin/Lazy;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    sput-object v0, Lcom/facebook/react/uimanager/events/KeyEvent;->KEY_NAME_MAP$delegate:Lkotlin/Lazy;

    .line 34
    .line 35
    return-void
.end method

.method public constructor <init>(IILandroid/view/KeyEvent;)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/uimanager/events/Event;-><init>(II)V

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Landroid/view/KeyEvent;->getKeyCode()I

    .line 8
    .line 9
    .line 10
    move-result p1

    .line 11
    iput p1, p0, Lcom/facebook/react/uimanager/events/KeyEvent;->keyCode:I

    .line 12
    .line 13
    invoke-virtual {p3}, Landroid/view/KeyEvent;->getUnicodeChar()I

    .line 14
    .line 15
    .line 16
    move-result p1

    .line 17
    iput p1, p0, Lcom/facebook/react/uimanager/events/KeyEvent;->unicodeChar:I

    .line 18
    .line 19
    invoke-virtual {p3}, Landroid/view/KeyEvent;->isAltPressed()Z

    .line 20
    .line 21
    .line 22
    move-result p1

    .line 23
    iput-boolean p1, p0, Lcom/facebook/react/uimanager/events/KeyEvent;->isAltPressed:Z

    .line 24
    .line 25
    invoke-virtual {p3}, Landroid/view/KeyEvent;->isCtrlPressed()Z

    .line 26
    .line 27
    .line 28
    move-result p1

    .line 29
    iput-boolean p1, p0, Lcom/facebook/react/uimanager/events/KeyEvent;->isCtrlPressed:Z

    .line 30
    .line 31
    invoke-virtual {p3}, Landroid/view/KeyEvent;->isMetaPressed()Z

    .line 32
    .line 33
    .line 34
    move-result p1

    .line 35
    iput-boolean p1, p0, Lcom/facebook/react/uimanager/events/KeyEvent;->isMetaPressed:Z

    .line 36
    .line 37
    invoke-virtual {p3}, Landroid/view/KeyEvent;->isShiftPressed()Z

    .line 38
    .line 39
    .line 40
    move-result p1

    .line 41
    iput-boolean p1, p0, Lcom/facebook/react/uimanager/events/KeyEvent;->isShiftPressed:Z

    .line 42
    .line 43
    return-void
.end method

.method private static final CODE_MAP_delegate$lambda$0()Ljava/util/Map;
    .locals 56

    .line 1
    const/16 v0, 0x1d

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    new-instance v1, Li12;

    .line 8
    .line 9
    const-string v2, "KeyA"

    .line 10
    .line 11
    invoke-direct {v1, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 12
    .line 13
    .line 14
    const/16 v0, 0x1e

    .line 15
    .line 16
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    new-instance v2, Li12;

    .line 21
    .line 22
    const-string v3, "KeyB"

    .line 23
    .line 24
    invoke-direct {v2, v0, v3}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 25
    .line 26
    .line 27
    const/16 v0, 0x1f

    .line 28
    .line 29
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    new-instance v3, Li12;

    .line 34
    .line 35
    const-string v4, "KeyC"

    .line 36
    .line 37
    invoke-direct {v3, v0, v4}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 38
    .line 39
    .line 40
    const/16 v0, 0x20

    .line 41
    .line 42
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 43
    .line 44
    .line 45
    move-result-object v0

    .line 46
    new-instance v4, Li12;

    .line 47
    .line 48
    const-string v5, "KeyD"

    .line 49
    .line 50
    invoke-direct {v4, v0, v5}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 51
    .line 52
    .line 53
    const/16 v0, 0x21

    .line 54
    .line 55
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 56
    .line 57
    .line 58
    move-result-object v0

    .line 59
    new-instance v5, Li12;

    .line 60
    .line 61
    const-string v6, "KeyE"

    .line 62
    .line 63
    invoke-direct {v5, v0, v6}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 64
    .line 65
    .line 66
    const/16 v0, 0x22

    .line 67
    .line 68
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 69
    .line 70
    .line 71
    move-result-object v0

    .line 72
    new-instance v6, Li12;

    .line 73
    .line 74
    const-string v7, "KeyF"

    .line 75
    .line 76
    invoke-direct {v6, v0, v7}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 77
    .line 78
    .line 79
    const/16 v0, 0x23

    .line 80
    .line 81
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 82
    .line 83
    .line 84
    move-result-object v0

    .line 85
    new-instance v7, Li12;

    .line 86
    .line 87
    const-string v8, "KeyG"

    .line 88
    .line 89
    invoke-direct {v7, v0, v8}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 90
    .line 91
    .line 92
    const/16 v0, 0x24

    .line 93
    .line 94
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 95
    .line 96
    .line 97
    move-result-object v0

    .line 98
    new-instance v8, Li12;

    .line 99
    .line 100
    const-string v9, "KeyH"

    .line 101
    .line 102
    invoke-direct {v8, v0, v9}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 103
    .line 104
    .line 105
    const/16 v0, 0x25

    .line 106
    .line 107
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 108
    .line 109
    .line 110
    move-result-object v0

    .line 111
    new-instance v9, Li12;

    .line 112
    .line 113
    const-string v10, "KeyI"

    .line 114
    .line 115
    invoke-direct {v9, v0, v10}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 116
    .line 117
    .line 118
    const/16 v0, 0x26

    .line 119
    .line 120
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 121
    .line 122
    .line 123
    move-result-object v0

    .line 124
    new-instance v10, Li12;

    .line 125
    .line 126
    const-string v11, "KeyJ"

    .line 127
    .line 128
    invoke-direct {v10, v0, v11}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 129
    .line 130
    .line 131
    const/16 v0, 0x27

    .line 132
    .line 133
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 134
    .line 135
    .line 136
    move-result-object v0

    .line 137
    new-instance v11, Li12;

    .line 138
    .line 139
    const-string v12, "KeyK"

    .line 140
    .line 141
    invoke-direct {v11, v0, v12}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 142
    .line 143
    .line 144
    const/16 v0, 0x28

    .line 145
    .line 146
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 147
    .line 148
    .line 149
    move-result-object v0

    .line 150
    new-instance v12, Li12;

    .line 151
    .line 152
    const-string v13, "KeyL"

    .line 153
    .line 154
    invoke-direct {v12, v0, v13}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 155
    .line 156
    .line 157
    const/16 v0, 0x29

    .line 158
    .line 159
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 160
    .line 161
    .line 162
    move-result-object v0

    .line 163
    new-instance v13, Li12;

    .line 164
    .line 165
    const-string v14, "KeyM"

    .line 166
    .line 167
    invoke-direct {v13, v0, v14}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 168
    .line 169
    .line 170
    const/16 v0, 0x2a

    .line 171
    .line 172
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 173
    .line 174
    .line 175
    move-result-object v0

    .line 176
    new-instance v14, Li12;

    .line 177
    .line 178
    const-string v15, "KeyN"

    .line 179
    .line 180
    invoke-direct {v14, v0, v15}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 181
    .line 182
    .line 183
    const/16 v0, 0x2b

    .line 184
    .line 185
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 186
    .line 187
    .line 188
    move-result-object v0

    .line 189
    new-instance v15, Li12;

    .line 190
    .line 191
    move-object/from16 v16, v1

    .line 192
    .line 193
    const-string v1, "KeyO"

    .line 194
    .line 195
    invoke-direct {v15, v0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 196
    .line 197
    .line 198
    const/16 v0, 0x2c

    .line 199
    .line 200
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 201
    .line 202
    .line 203
    move-result-object v0

    .line 204
    new-instance v1, Li12;

    .line 205
    .line 206
    move-object/from16 v17, v2

    .line 207
    .line 208
    const-string v2, "KeyP"

    .line 209
    .line 210
    invoke-direct {v1, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 211
    .line 212
    .line 213
    const/16 v0, 0x2d

    .line 214
    .line 215
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 216
    .line 217
    .line 218
    move-result-object v0

    .line 219
    new-instance v2, Li12;

    .line 220
    .line 221
    move-object/from16 v18, v1

    .line 222
    .line 223
    const-string v1, "KeyQ"

    .line 224
    .line 225
    invoke-direct {v2, v0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 226
    .line 227
    .line 228
    const/16 v0, 0x2e

    .line 229
    .line 230
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 231
    .line 232
    .line 233
    move-result-object v0

    .line 234
    new-instance v1, Li12;

    .line 235
    .line 236
    move-object/from16 v19, v2

    .line 237
    .line 238
    const-string v2, "KeyR"

    .line 239
    .line 240
    invoke-direct {v1, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 241
    .line 242
    .line 243
    const/16 v0, 0x2f

    .line 244
    .line 245
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 246
    .line 247
    .line 248
    move-result-object v0

    .line 249
    new-instance v2, Li12;

    .line 250
    .line 251
    move-object/from16 v20, v1

    .line 252
    .line 253
    const-string v1, "KeyS"

    .line 254
    .line 255
    invoke-direct {v2, v0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 256
    .line 257
    .line 258
    const/16 v0, 0x30

    .line 259
    .line 260
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 261
    .line 262
    .line 263
    move-result-object v0

    .line 264
    new-instance v1, Li12;

    .line 265
    .line 266
    move-object/from16 v21, v2

    .line 267
    .line 268
    const-string v2, "KeyT"

    .line 269
    .line 270
    invoke-direct {v1, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 271
    .line 272
    .line 273
    const/16 v0, 0x31

    .line 274
    .line 275
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 276
    .line 277
    .line 278
    move-result-object v0

    .line 279
    new-instance v2, Li12;

    .line 280
    .line 281
    move-object/from16 v22, v1

    .line 282
    .line 283
    const-string v1, "KeyU"

    .line 284
    .line 285
    invoke-direct {v2, v0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 286
    .line 287
    .line 288
    const/16 v0, 0x32

    .line 289
    .line 290
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 291
    .line 292
    .line 293
    move-result-object v0

    .line 294
    new-instance v1, Li12;

    .line 295
    .line 296
    move-object/from16 v23, v2

    .line 297
    .line 298
    const-string v2, "KeyV"

    .line 299
    .line 300
    invoke-direct {v1, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 301
    .line 302
    .line 303
    const/16 v0, 0x33

    .line 304
    .line 305
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 306
    .line 307
    .line 308
    move-result-object v0

    .line 309
    new-instance v2, Li12;

    .line 310
    .line 311
    move-object/from16 v24, v1

    .line 312
    .line 313
    const-string v1, "KeyW"

    .line 314
    .line 315
    invoke-direct {v2, v0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 316
    .line 317
    .line 318
    const/16 v0, 0x34

    .line 319
    .line 320
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 321
    .line 322
    .line 323
    move-result-object v0

    .line 324
    new-instance v1, Li12;

    .line 325
    .line 326
    move-object/from16 v25, v2

    .line 327
    .line 328
    const-string v2, "KeyX"

    .line 329
    .line 330
    invoke-direct {v1, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 331
    .line 332
    .line 333
    const/16 v0, 0x35

    .line 334
    .line 335
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 336
    .line 337
    .line 338
    move-result-object v0

    .line 339
    new-instance v2, Li12;

    .line 340
    .line 341
    move-object/from16 v26, v1

    .line 342
    .line 343
    const-string v1, "KeyY"

    .line 344
    .line 345
    invoke-direct {v2, v0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 346
    .line 347
    .line 348
    const/16 v0, 0x36

    .line 349
    .line 350
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 351
    .line 352
    .line 353
    move-result-object v0

    .line 354
    new-instance v1, Li12;

    .line 355
    .line 356
    move-object/from16 v27, v2

    .line 357
    .line 358
    const-string v2, "KeyZ"

    .line 359
    .line 360
    invoke-direct {v1, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 361
    .line 362
    .line 363
    const/4 v0, 0x7

    .line 364
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 365
    .line 366
    .line 367
    move-result-object v0

    .line 368
    new-instance v2, Li12;

    .line 369
    .line 370
    move-object/from16 v28, v1

    .line 371
    .line 372
    const-string v1, "Digit0"

    .line 373
    .line 374
    invoke-direct {v2, v0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 375
    .line 376
    .line 377
    const/16 v0, 0x8

    .line 378
    .line 379
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 380
    .line 381
    .line 382
    move-result-object v0

    .line 383
    new-instance v1, Li12;

    .line 384
    .line 385
    move-object/from16 v29, v2

    .line 386
    .line 387
    const-string v2, "Digit1"

    .line 388
    .line 389
    invoke-direct {v1, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 390
    .line 391
    .line 392
    const/16 v0, 0x9

    .line 393
    .line 394
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 395
    .line 396
    .line 397
    move-result-object v0

    .line 398
    new-instance v2, Li12;

    .line 399
    .line 400
    move-object/from16 v30, v1

    .line 401
    .line 402
    const-string v1, "Digit2"

    .line 403
    .line 404
    invoke-direct {v2, v0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 405
    .line 406
    .line 407
    const/16 v0, 0xa

    .line 408
    .line 409
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 410
    .line 411
    .line 412
    move-result-object v0

    .line 413
    new-instance v1, Li12;

    .line 414
    .line 415
    move-object/from16 v31, v2

    .line 416
    .line 417
    const-string v2, "Digit3"

    .line 418
    .line 419
    invoke-direct {v1, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 420
    .line 421
    .line 422
    const/16 v0, 0xb

    .line 423
    .line 424
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 425
    .line 426
    .line 427
    move-result-object v0

    .line 428
    new-instance v2, Li12;

    .line 429
    .line 430
    move-object/from16 v32, v1

    .line 431
    .line 432
    const-string v1, "Digit4"

    .line 433
    .line 434
    invoke-direct {v2, v0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 435
    .line 436
    .line 437
    const/16 v0, 0xc

    .line 438
    .line 439
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 440
    .line 441
    .line 442
    move-result-object v0

    .line 443
    new-instance v1, Li12;

    .line 444
    .line 445
    move-object/from16 v33, v2

    .line 446
    .line 447
    const-string v2, "Digit5"

    .line 448
    .line 449
    invoke-direct {v1, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 450
    .line 451
    .line 452
    const/16 v0, 0xd

    .line 453
    .line 454
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 455
    .line 456
    .line 457
    move-result-object v0

    .line 458
    new-instance v2, Li12;

    .line 459
    .line 460
    move-object/from16 v34, v1

    .line 461
    .line 462
    const-string v1, "Digit6"

    .line 463
    .line 464
    invoke-direct {v2, v0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 465
    .line 466
    .line 467
    const/16 v0, 0xe

    .line 468
    .line 469
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 470
    .line 471
    .line 472
    move-result-object v0

    .line 473
    new-instance v1, Li12;

    .line 474
    .line 475
    move-object/from16 v35, v2

    .line 476
    .line 477
    const-string v2, "Digit7"

    .line 478
    .line 479
    invoke-direct {v1, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 480
    .line 481
    .line 482
    const/16 v0, 0xf

    .line 483
    .line 484
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 485
    .line 486
    .line 487
    move-result-object v0

    .line 488
    new-instance v2, Li12;

    .line 489
    .line 490
    move-object/from16 v36, v1

    .line 491
    .line 492
    const-string v1, "Digit8"

    .line 493
    .line 494
    invoke-direct {v2, v0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 495
    .line 496
    .line 497
    const/16 v0, 0x10

    .line 498
    .line 499
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 500
    .line 501
    .line 502
    move-result-object v0

    .line 503
    new-instance v1, Li12;

    .line 504
    .line 505
    move-object/from16 v37, v2

    .line 506
    .line 507
    const-string v2, "Digit9"

    .line 508
    .line 509
    invoke-direct {v1, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 510
    .line 511
    .line 512
    const/16 v0, 0x42

    .line 513
    .line 514
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 515
    .line 516
    .line 517
    move-result-object v0

    .line 518
    new-instance v2, Li12;

    .line 519
    .line 520
    move-object/from16 v38, v1

    .line 521
    .line 522
    const-string v1, "Enter"

    .line 523
    .line 524
    invoke-direct {v2, v0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 525
    .line 526
    .line 527
    const/16 v0, 0x3e

    .line 528
    .line 529
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 530
    .line 531
    .line 532
    move-result-object v0

    .line 533
    move-object/from16 v39, v2

    .line 534
    .line 535
    new-instance v2, Li12;

    .line 536
    .line 537
    move-object/from16 v40, v3

    .line 538
    .line 539
    const-string v3, "Space"

    .line 540
    .line 541
    invoke-direct {v2, v0, v3}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 542
    .line 543
    .line 544
    const/16 v0, 0x3d

    .line 545
    .line 546
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 547
    .line 548
    .line 549
    move-result-object v0

    .line 550
    new-instance v3, Li12;

    .line 551
    .line 552
    move-object/from16 v41, v2

    .line 553
    .line 554
    const-string v2, "Tab"

    .line 555
    .line 556
    invoke-direct {v3, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 557
    .line 558
    .line 559
    const/16 v0, 0x43

    .line 560
    .line 561
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 562
    .line 563
    .line 564
    move-result-object v0

    .line 565
    new-instance v2, Li12;

    .line 566
    .line 567
    move-object/from16 v42, v3

    .line 568
    .line 569
    const-string v3, "Backspace"

    .line 570
    .line 571
    invoke-direct {v2, v0, v3}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 572
    .line 573
    .line 574
    const/16 v0, 0x6f

    .line 575
    .line 576
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 577
    .line 578
    .line 579
    move-result-object v0

    .line 580
    new-instance v3, Li12;

    .line 581
    .line 582
    move-object/from16 v43, v2

    .line 583
    .line 584
    const-string v2, "Escape"

    .line 585
    .line 586
    invoke-direct {v3, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 587
    .line 588
    .line 589
    const/16 v0, 0x3b

    .line 590
    .line 591
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 592
    .line 593
    .line 594
    move-result-object v0

    .line 595
    new-instance v2, Li12;

    .line 596
    .line 597
    move-object/from16 v44, v3

    .line 598
    .line 599
    const-string v3, "ShiftLeft"

    .line 600
    .line 601
    invoke-direct {v2, v0, v3}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 602
    .line 603
    .line 604
    const/16 v0, 0x3c

    .line 605
    .line 606
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 607
    .line 608
    .line 609
    move-result-object v0

    .line 610
    new-instance v3, Li12;

    .line 611
    .line 612
    move-object/from16 v45, v2

    .line 613
    .line 614
    const-string v2, "ShiftRight"

    .line 615
    .line 616
    invoke-direct {v3, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 617
    .line 618
    .line 619
    const/16 v0, 0x71

    .line 620
    .line 621
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 622
    .line 623
    .line 624
    move-result-object v0

    .line 625
    new-instance v2, Li12;

    .line 626
    .line 627
    move-object/from16 v46, v3

    .line 628
    .line 629
    const-string v3, "ControlLeft"

    .line 630
    .line 631
    invoke-direct {v2, v0, v3}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 632
    .line 633
    .line 634
    const/16 v0, 0x72

    .line 635
    .line 636
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 637
    .line 638
    .line 639
    move-result-object v0

    .line 640
    new-instance v3, Li12;

    .line 641
    .line 642
    move-object/from16 v47, v2

    .line 643
    .line 644
    const-string v2, "ControlRight"

    .line 645
    .line 646
    invoke-direct {v3, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 647
    .line 648
    .line 649
    const/16 v0, 0x39

    .line 650
    .line 651
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 652
    .line 653
    .line 654
    move-result-object v0

    .line 655
    new-instance v2, Li12;

    .line 656
    .line 657
    move-object/from16 v48, v3

    .line 658
    .line 659
    const-string v3, "AltLeft"

    .line 660
    .line 661
    invoke-direct {v2, v0, v3}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 662
    .line 663
    .line 664
    const/16 v0, 0x3a

    .line 665
    .line 666
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 667
    .line 668
    .line 669
    move-result-object v0

    .line 670
    new-instance v3, Li12;

    .line 671
    .line 672
    move-object/from16 v49, v2

    .line 673
    .line 674
    const-string v2, "AltRight"

    .line 675
    .line 676
    invoke-direct {v3, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 677
    .line 678
    .line 679
    const/16 v0, 0x75

    .line 680
    .line 681
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 682
    .line 683
    .line 684
    move-result-object v0

    .line 685
    new-instance v2, Li12;

    .line 686
    .line 687
    move-object/from16 v50, v3

    .line 688
    .line 689
    const-string v3, "MetaLeft"

    .line 690
    .line 691
    invoke-direct {v2, v0, v3}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 692
    .line 693
    .line 694
    const/16 v0, 0x76

    .line 695
    .line 696
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 697
    .line 698
    .line 699
    move-result-object v0

    .line 700
    new-instance v3, Li12;

    .line 701
    .line 702
    move-object/from16 v51, v2

    .line 703
    .line 704
    const-string v2, "MetaRight"

    .line 705
    .line 706
    invoke-direct {v3, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 707
    .line 708
    .line 709
    const/16 v0, 0x13

    .line 710
    .line 711
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 712
    .line 713
    .line 714
    move-result-object v0

    .line 715
    new-instance v2, Li12;

    .line 716
    .line 717
    move-object/from16 v52, v3

    .line 718
    .line 719
    const-string v3, "ArrowUp"

    .line 720
    .line 721
    invoke-direct {v2, v0, v3}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 722
    .line 723
    .line 724
    const/16 v0, 0x14

    .line 725
    .line 726
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 727
    .line 728
    .line 729
    move-result-object v0

    .line 730
    new-instance v3, Li12;

    .line 731
    .line 732
    move-object/from16 v53, v2

    .line 733
    .line 734
    const-string v2, "ArrowDown"

    .line 735
    .line 736
    invoke-direct {v3, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 737
    .line 738
    .line 739
    const/16 v0, 0x15

    .line 740
    .line 741
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 742
    .line 743
    .line 744
    move-result-object v0

    .line 745
    new-instance v2, Li12;

    .line 746
    .line 747
    move-object/from16 v54, v3

    .line 748
    .line 749
    const-string v3, "ArrowLeft"

    .line 750
    .line 751
    invoke-direct {v2, v0, v3}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 752
    .line 753
    .line 754
    const/16 v0, 0x16

    .line 755
    .line 756
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 757
    .line 758
    .line 759
    move-result-object v0

    .line 760
    new-instance v3, Li12;

    .line 761
    .line 762
    move-object/from16 v55, v2

    .line 763
    .line 764
    const-string v2, "ArrowRight"

    .line 765
    .line 766
    invoke-direct {v3, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 767
    .line 768
    .line 769
    const/16 v0, 0x17

    .line 770
    .line 771
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 772
    .line 773
    .line 774
    move-result-object v0

    .line 775
    new-instance v2, Li12;

    .line 776
    .line 777
    invoke-direct {v2, v0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 778
    .line 779
    .line 780
    move-object/from16 v1, v54

    .line 781
    .line 782
    move-object/from16 v54, v2

    .line 783
    .line 784
    move-object/from16 v2, v17

    .line 785
    .line 786
    move-object/from16 v17, v19

    .line 787
    .line 788
    move-object/from16 v19, v21

    .line 789
    .line 790
    move-object/from16 v21, v23

    .line 791
    .line 792
    move-object/from16 v23, v25

    .line 793
    .line 794
    move-object/from16 v25, v27

    .line 795
    .line 796
    move-object/from16 v27, v29

    .line 797
    .line 798
    move-object/from16 v29, v31

    .line 799
    .line 800
    move-object/from16 v31, v33

    .line 801
    .line 802
    move-object/from16 v33, v35

    .line 803
    .line 804
    move-object/from16 v35, v37

    .line 805
    .line 806
    move-object/from16 v37, v39

    .line 807
    .line 808
    move-object/from16 v39, v42

    .line 809
    .line 810
    move-object/from16 v42, v45

    .line 811
    .line 812
    move-object/from16 v45, v48

    .line 813
    .line 814
    move-object/from16 v48, v51

    .line 815
    .line 816
    move-object/from16 v51, v1

    .line 817
    .line 818
    move-object/from16 v1, v16

    .line 819
    .line 820
    move-object/from16 v16, v18

    .line 821
    .line 822
    move-object/from16 v18, v20

    .line 823
    .line 824
    move-object/from16 v20, v22

    .line 825
    .line 826
    move-object/from16 v22, v24

    .line 827
    .line 828
    move-object/from16 v24, v26

    .line 829
    .line 830
    move-object/from16 v26, v28

    .line 831
    .line 832
    move-object/from16 v28, v30

    .line 833
    .line 834
    move-object/from16 v30, v32

    .line 835
    .line 836
    move-object/from16 v32, v34

    .line 837
    .line 838
    move-object/from16 v34, v36

    .line 839
    .line 840
    move-object/from16 v36, v38

    .line 841
    .line 842
    move-object/from16 v38, v41

    .line 843
    .line 844
    move-object/from16 v41, v44

    .line 845
    .line 846
    move-object/from16 v44, v47

    .line 847
    .line 848
    move-object/from16 v47, v50

    .line 849
    .line 850
    move-object/from16 v50, v53

    .line 851
    .line 852
    move-object/from16 v53, v3

    .line 853
    .line 854
    move-object/from16 v3, v40

    .line 855
    .line 856
    move-object/from16 v40, v43

    .line 857
    .line 858
    move-object/from16 v43, v46

    .line 859
    .line 860
    move-object/from16 v46, v49

    .line 861
    .line 862
    move-object/from16 v49, v52

    .line 863
    .line 864
    move-object/from16 v52, v55

    .line 865
    .line 866
    filled-new-array/range {v1 .. v54}, [Li12;

    .line 867
    .line 868
    .line 869
    move-result-object v0

    .line 870
    invoke-static {v0}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 871
    .line 872
    .line 873
    move-result-object v0

    .line 874
    return-object v0
.end method

.method private static final KEY_NAME_MAP_delegate$lambda$0()Ljava/util/Map;
    .locals 20

    .line 1
    const/16 v0, 0x42

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    new-instance v1, Li12;

    .line 8
    .line 9
    const-string v2, "Enter"

    .line 10
    .line 11
    invoke-direct {v1, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 12
    .line 13
    .line 14
    const/16 v0, 0x17

    .line 15
    .line 16
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    new-instance v3, Li12;

    .line 21
    .line 22
    invoke-direct {v3, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 23
    .line 24
    .line 25
    const/16 v0, 0x3e

    .line 26
    .line 27
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    move-object v2, v3

    .line 32
    new-instance v3, Li12;

    .line 33
    .line 34
    const-string v4, " "

    .line 35
    .line 36
    invoke-direct {v3, v0, v4}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 37
    .line 38
    .line 39
    const/16 v0, 0x3d

    .line 40
    .line 41
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 42
    .line 43
    .line 44
    move-result-object v0

    .line 45
    new-instance v4, Li12;

    .line 46
    .line 47
    const-string v5, "Tab"

    .line 48
    .line 49
    invoke-direct {v4, v0, v5}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 50
    .line 51
    .line 52
    const/16 v0, 0x43

    .line 53
    .line 54
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 55
    .line 56
    .line 57
    move-result-object v0

    .line 58
    new-instance v5, Li12;

    .line 59
    .line 60
    const-string v6, "Backspace"

    .line 61
    .line 62
    invoke-direct {v5, v0, v6}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 63
    .line 64
    .line 65
    const/16 v0, 0x6f

    .line 66
    .line 67
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 68
    .line 69
    .line 70
    move-result-object v0

    .line 71
    new-instance v6, Li12;

    .line 72
    .line 73
    const-string v7, "Escape"

    .line 74
    .line 75
    invoke-direct {v6, v0, v7}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 76
    .line 77
    .line 78
    const/16 v0, 0x3b

    .line 79
    .line 80
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 81
    .line 82
    .line 83
    move-result-object v0

    .line 84
    new-instance v7, Li12;

    .line 85
    .line 86
    const-string v8, "Shift"

    .line 87
    .line 88
    invoke-direct {v7, v0, v8}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 89
    .line 90
    .line 91
    const/16 v0, 0x3c

    .line 92
    .line 93
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 94
    .line 95
    .line 96
    move-result-object v0

    .line 97
    new-instance v9, Li12;

    .line 98
    .line 99
    invoke-direct {v9, v0, v8}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 100
    .line 101
    .line 102
    const/16 v0, 0x71

    .line 103
    .line 104
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 105
    .line 106
    .line 107
    move-result-object v0

    .line 108
    move-object v8, v9

    .line 109
    new-instance v9, Li12;

    .line 110
    .line 111
    const-string v10, "Control"

    .line 112
    .line 113
    invoke-direct {v9, v0, v10}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 114
    .line 115
    .line 116
    const/16 v0, 0x72

    .line 117
    .line 118
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 119
    .line 120
    .line 121
    move-result-object v0

    .line 122
    new-instance v11, Li12;

    .line 123
    .line 124
    invoke-direct {v11, v0, v10}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 125
    .line 126
    .line 127
    const/16 v0, 0x39

    .line 128
    .line 129
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 130
    .line 131
    .line 132
    move-result-object v0

    .line 133
    move-object v10, v11

    .line 134
    new-instance v11, Li12;

    .line 135
    .line 136
    const-string v12, "Alt"

    .line 137
    .line 138
    invoke-direct {v11, v0, v12}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 139
    .line 140
    .line 141
    const/16 v0, 0x3a

    .line 142
    .line 143
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 144
    .line 145
    .line 146
    move-result-object v0

    .line 147
    new-instance v13, Li12;

    .line 148
    .line 149
    invoke-direct {v13, v0, v12}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 150
    .line 151
    .line 152
    const/16 v0, 0x75

    .line 153
    .line 154
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 155
    .line 156
    .line 157
    move-result-object v0

    .line 158
    move-object v12, v13

    .line 159
    new-instance v13, Li12;

    .line 160
    .line 161
    const-string v14, "Meta"

    .line 162
    .line 163
    invoke-direct {v13, v0, v14}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 164
    .line 165
    .line 166
    const/16 v0, 0x76

    .line 167
    .line 168
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 169
    .line 170
    .line 171
    move-result-object v0

    .line 172
    new-instance v15, Li12;

    .line 173
    .line 174
    invoke-direct {v15, v0, v14}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 175
    .line 176
    .line 177
    const/16 v0, 0x13

    .line 178
    .line 179
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 180
    .line 181
    .line 182
    move-result-object v0

    .line 183
    move-object v14, v15

    .line 184
    new-instance v15, Li12;

    .line 185
    .line 186
    move-object/from16 v16, v1

    .line 187
    .line 188
    const-string v1, "ArrowUp"

    .line 189
    .line 190
    invoke-direct {v15, v0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 191
    .line 192
    .line 193
    const/16 v0, 0x14

    .line 194
    .line 195
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 196
    .line 197
    .line 198
    move-result-object v0

    .line 199
    new-instance v1, Li12;

    .line 200
    .line 201
    move-object/from16 v17, v2

    .line 202
    .line 203
    const-string v2, "ArrowDown"

    .line 204
    .line 205
    invoke-direct {v1, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 206
    .line 207
    .line 208
    const/16 v0, 0x15

    .line 209
    .line 210
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 211
    .line 212
    .line 213
    move-result-object v0

    .line 214
    new-instance v2, Li12;

    .line 215
    .line 216
    move-object/from16 v18, v1

    .line 217
    .line 218
    const-string v1, "ArrowLeft"

    .line 219
    .line 220
    invoke-direct {v2, v0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 221
    .line 222
    .line 223
    const/16 v0, 0x16

    .line 224
    .line 225
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 226
    .line 227
    .line 228
    move-result-object v0

    .line 229
    new-instance v1, Li12;

    .line 230
    .line 231
    move-object/from16 v19, v2

    .line 232
    .line 233
    const-string v2, "ArrowRight"

    .line 234
    .line 235
    invoke-direct {v1, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 236
    .line 237
    .line 238
    move-object/from16 v2, v18

    .line 239
    .line 240
    move-object/from16 v18, v1

    .line 241
    .line 242
    move-object/from16 v1, v16

    .line 243
    .line 244
    move-object/from16 v16, v2

    .line 245
    .line 246
    move-object/from16 v2, v17

    .line 247
    .line 248
    move-object/from16 v17, v19

    .line 249
    .line 250
    filled-new-array/range {v1 .. v18}, [Li12;

    .line 251
    .line 252
    .line 253
    move-result-object v0

    .line 254
    invoke-static {v0}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 255
    .line 256
    .line 257
    move-result-object v0

    .line 258
    return-object v0
.end method

.method public static synthetic a()Ljava/util/Map;
    .locals 1

    .line 1
    invoke-static {}, Lcom/facebook/react/uimanager/events/KeyEvent;->CODE_MAP_delegate$lambda$0()Ljava/util/Map;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method public static final synthetic access$getCODE_MAP$delegate$cp()Lkotlin/Lazy;
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/uimanager/events/KeyEvent;->CODE_MAP$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getKEY_NAME_MAP$delegate$cp()Lkotlin/Lazy;
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/uimanager/events/KeyEvent;->KEY_NAME_MAP$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    return-object v0
.end method

.method public static synthetic b()Ljava/util/Map;
    .locals 1

    .line 1
    invoke-static {}, Lcom/facebook/react/uimanager/events/KeyEvent;->KEY_NAME_MAP_delegate$lambda$0()Ljava/util/Map;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method private final getCodeString()Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/uimanager/events/KeyEvent;->Companion:Lcom/facebook/react/uimanager/events/KeyEvent$Companion;

    .line 2
    .line 3
    invoke-static {v0}, Lcom/facebook/react/uimanager/events/KeyEvent$Companion;->access$getCODE_MAP(Lcom/facebook/react/uimanager/events/KeyEvent$Companion;)Ljava/util/Map;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    iget p0, p0, Lcom/facebook/react/uimanager/events/KeyEvent;->keyCode:I

    .line 8
    .line 9
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-interface {v0, p0}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    check-cast p0, Ljava/lang/String;

    .line 18
    .line 19
    if-nez p0, :cond_0

    .line 20
    .line 21
    const-string p0, "Unidentified"

    .line 22
    .line 23
    :cond_0
    return-object p0
.end method

.method private final getKeyString()Ljava/lang/String;
    .locals 1

    .line 1
    iget v0, p0, Lcom/facebook/react/uimanager/events/KeyEvent;->unicodeChar:I

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-static {v0}, Ljava/lang/Character;->isISOControl(I)Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    iget p0, p0, Lcom/facebook/react/uimanager/events/KeyEvent;->unicodeChar:I

    .line 12
    .line 13
    int-to-char p0, p0

    .line 14
    invoke-static {p0}, Ljava/lang/String;->valueOf(C)Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    return-object p0

    .line 19
    :cond_0
    sget-object v0, Lcom/facebook/react/uimanager/events/KeyEvent;->Companion:Lcom/facebook/react/uimanager/events/KeyEvent$Companion;

    .line 20
    .line 21
    invoke-static {v0}, Lcom/facebook/react/uimanager/events/KeyEvent$Companion;->access$getKEY_NAME_MAP(Lcom/facebook/react/uimanager/events/KeyEvent$Companion;)Ljava/util/Map;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    iget p0, p0, Lcom/facebook/react/uimanager/events/KeyEvent;->keyCode:I

    .line 26
    .line 27
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    invoke-interface {v0, p0}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    check-cast p0, Ljava/lang/String;

    .line 36
    .line 37
    if-nez p0, :cond_1

    .line 38
    .line 39
    const-string p0, "Unidentified"

    .line 40
    .line 41
    :cond_1
    return-object p0
.end method


# virtual methods
.method public canCoalesce()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public getEventCategory()I
    .locals 0

    .line 1
    const/4 p0, 0x3

    .line 2
    return p0
.end method

.method public getEventData()Lcom/facebook/react/bridge/WritableMap;
    .locals 3

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const-string v1, "target"

    .line 6
    .line 7
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/events/Event;->getViewTag()I

    .line 8
    .line 9
    .line 10
    move-result v2

    .line 11
    invoke-interface {v0, v1, v2}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 12
    .line 13
    .line 14
    const-string v1, "key"

    .line 15
    .line 16
    invoke-direct {p0}, Lcom/facebook/react/uimanager/events/KeyEvent;->getKeyString()Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object v2

    .line 20
    invoke-interface {v0, v1, v2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 21
    .line 22
    .line 23
    const-string v1, "code"

    .line 24
    .line 25
    invoke-direct {p0}, Lcom/facebook/react/uimanager/events/KeyEvent;->getCodeString()Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object v2

    .line 29
    invoke-interface {v0, v1, v2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 30
    .line 31
    .line 32
    const-string v1, "altKey"

    .line 33
    .line 34
    iget-boolean v2, p0, Lcom/facebook/react/uimanager/events/KeyEvent;->isAltPressed:Z

    .line 35
    .line 36
    invoke-interface {v0, v1, v2}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 37
    .line 38
    .line 39
    const-string v1, "ctrlKey"

    .line 40
    .line 41
    iget-boolean v2, p0, Lcom/facebook/react/uimanager/events/KeyEvent;->isCtrlPressed:Z

    .line 42
    .line 43
    invoke-interface {v0, v1, v2}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 44
    .line 45
    .line 46
    const-string v1, "metaKey"

    .line 47
    .line 48
    iget-boolean v2, p0, Lcom/facebook/react/uimanager/events/KeyEvent;->isMetaPressed:Z

    .line 49
    .line 50
    invoke-interface {v0, v1, v2}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 51
    .line 52
    .line 53
    const-string v1, "shiftKey"

    .line 54
    .line 55
    iget-boolean v2, p0, Lcom/facebook/react/uimanager/events/KeyEvent;->isShiftPressed:Z

    .line 56
    .line 57
    invoke-interface {v0, v1, v2}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 58
    .line 59
    .line 60
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/events/Event;->getTimestampMs()J

    .line 61
    .line 62
    .line 63
    move-result-wide v1

    .line 64
    long-to-double v1, v1

    .line 65
    const-string p0, "timestamp"

    .line 66
    .line 67
    invoke-interface {v0, p0, v1, v2}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 68
    .line 69
    .line 70
    return-object v0
.end method
