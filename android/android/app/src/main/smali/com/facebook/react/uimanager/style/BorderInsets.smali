.class public final Lcom/facebook/react/uimanager/style/BorderInsets;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final edgeInsets:[Ljava/lang/Float;


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    invoke-static {}, Lcom/facebook/react/uimanager/style/LogicalEdge;->values()[Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    array-length v0, v0

    .line 9
    new-array v0, v0, [Ljava/lang/Float;

    .line 10
    .line 11
    iput-object v0, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final resolve(ILandroid/content/Context;)Landroid/graphics/RectF;
    .locals 5

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    if-eqz p1, :cond_14

    .line 6
    .line 7
    const/4 v1, 0x1

    .line 8
    if-ne p1, v1, :cond_13

    .line 9
    .line 10
    sget-object p1, Lcom/facebook/react/modules/i18nmanager/I18nUtil;->Companion:Lcom/facebook/react/modules/i18nmanager/I18nUtil$Companion;

    .line 11
    .line 12
    invoke-virtual {p1}, Lcom/facebook/react/modules/i18nmanager/I18nUtil$Companion;->getInstance()Lcom/facebook/react/modules/i18nmanager/I18nUtil;

    .line 13
    .line 14
    .line 15
    move-result-object p1

    .line 16
    invoke-virtual {p1, p2}, Lcom/facebook/react/modules/i18nmanager/I18nUtil;->doLeftAndRightSwapInRTL(Landroid/content/Context;)Z

    .line 17
    .line 18
    .line 19
    move-result p1

    .line 20
    if-eqz p1, :cond_9

    .line 21
    .line 22
    new-instance p1, Landroid/graphics/RectF;

    .line 23
    .line 24
    iget-object p2, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 25
    .line 26
    sget-object v1, Lcom/facebook/react/uimanager/style/LogicalEdge;->END:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 27
    .line 28
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    aget-object p2, p2, v1

    .line 33
    .line 34
    if-nez p2, :cond_0

    .line 35
    .line 36
    iget-object p2, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 37
    .line 38
    sget-object v1, Lcom/facebook/react/uimanager/style/LogicalEdge;->RIGHT:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 39
    .line 40
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 41
    .line 42
    .line 43
    move-result v1

    .line 44
    aget-object p2, p2, v1

    .line 45
    .line 46
    if-nez p2, :cond_0

    .line 47
    .line 48
    iget-object p2, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 49
    .line 50
    sget-object v1, Lcom/facebook/react/uimanager/style/LogicalEdge;->HORIZONTAL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 51
    .line 52
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 53
    .line 54
    .line 55
    move-result v1

    .line 56
    aget-object p2, p2, v1

    .line 57
    .line 58
    if-nez p2, :cond_0

    .line 59
    .line 60
    iget-object p2, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 61
    .line 62
    sget-object v1, Lcom/facebook/react/uimanager/style/LogicalEdge;->ALL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 63
    .line 64
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 65
    .line 66
    .line 67
    move-result v1

    .line 68
    aget-object p2, p2, v1

    .line 69
    .line 70
    if-eqz p2, :cond_1

    .line 71
    .line 72
    :cond_0
    invoke-virtual {p2}, Ljava/lang/Float;->floatValue()F

    .line 73
    .line 74
    .line 75
    move-result p2

    .line 76
    goto :goto_0

    .line 77
    :cond_1
    move p2, v0

    .line 78
    :goto_0
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 79
    .line 80
    sget-object v2, Lcom/facebook/react/uimanager/style/LogicalEdge;->BLOCK_START:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 81
    .line 82
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 83
    .line 84
    .line 85
    move-result v2

    .line 86
    aget-object v1, v1, v2

    .line 87
    .line 88
    if-nez v1, :cond_2

    .line 89
    .line 90
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 91
    .line 92
    sget-object v2, Lcom/facebook/react/uimanager/style/LogicalEdge;->TOP:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 93
    .line 94
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 95
    .line 96
    .line 97
    move-result v2

    .line 98
    aget-object v1, v1, v2

    .line 99
    .line 100
    if-nez v1, :cond_2

    .line 101
    .line 102
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 103
    .line 104
    sget-object v2, Lcom/facebook/react/uimanager/style/LogicalEdge;->BLOCK:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 105
    .line 106
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 107
    .line 108
    .line 109
    move-result v2

    .line 110
    aget-object v1, v1, v2

    .line 111
    .line 112
    if-nez v1, :cond_2

    .line 113
    .line 114
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 115
    .line 116
    sget-object v2, Lcom/facebook/react/uimanager/style/LogicalEdge;->VERTICAL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 117
    .line 118
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 119
    .line 120
    .line 121
    move-result v2

    .line 122
    aget-object v1, v1, v2

    .line 123
    .line 124
    if-nez v1, :cond_2

    .line 125
    .line 126
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 127
    .line 128
    sget-object v2, Lcom/facebook/react/uimanager/style/LogicalEdge;->ALL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 129
    .line 130
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 131
    .line 132
    .line 133
    move-result v2

    .line 134
    aget-object v1, v1, v2

    .line 135
    .line 136
    if-eqz v1, :cond_3

    .line 137
    .line 138
    :cond_2
    invoke-virtual {v1}, Ljava/lang/Float;->floatValue()F

    .line 139
    .line 140
    .line 141
    move-result v1

    .line 142
    goto :goto_1

    .line 143
    :cond_3
    move v1, v0

    .line 144
    :goto_1
    iget-object v2, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 145
    .line 146
    sget-object v3, Lcom/facebook/react/uimanager/style/LogicalEdge;->START:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 147
    .line 148
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 149
    .line 150
    .line 151
    move-result v3

    .line 152
    aget-object v2, v2, v3

    .line 153
    .line 154
    if-nez v2, :cond_4

    .line 155
    .line 156
    iget-object v2, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 157
    .line 158
    sget-object v3, Lcom/facebook/react/uimanager/style/LogicalEdge;->LEFT:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 159
    .line 160
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 161
    .line 162
    .line 163
    move-result v3

    .line 164
    aget-object v2, v2, v3

    .line 165
    .line 166
    if-nez v2, :cond_4

    .line 167
    .line 168
    iget-object v2, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 169
    .line 170
    sget-object v3, Lcom/facebook/react/uimanager/style/LogicalEdge;->HORIZONTAL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 171
    .line 172
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 173
    .line 174
    .line 175
    move-result v3

    .line 176
    aget-object v2, v2, v3

    .line 177
    .line 178
    if-nez v2, :cond_4

    .line 179
    .line 180
    iget-object v2, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 181
    .line 182
    sget-object v3, Lcom/facebook/react/uimanager/style/LogicalEdge;->ALL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 183
    .line 184
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 185
    .line 186
    .line 187
    move-result v3

    .line 188
    aget-object v2, v2, v3

    .line 189
    .line 190
    if-eqz v2, :cond_5

    .line 191
    .line 192
    :cond_4
    invoke-virtual {v2}, Ljava/lang/Float;->floatValue()F

    .line 193
    .line 194
    .line 195
    move-result v2

    .line 196
    goto :goto_2

    .line 197
    :cond_5
    move v2, v0

    .line 198
    :goto_2
    iget-object v3, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 199
    .line 200
    sget-object v4, Lcom/facebook/react/uimanager/style/LogicalEdge;->BLOCK_END:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 201
    .line 202
    invoke-virtual {v4}, Ljava/lang/Enum;->ordinal()I

    .line 203
    .line 204
    .line 205
    move-result v4

    .line 206
    aget-object v3, v3, v4

    .line 207
    .line 208
    if-nez v3, :cond_6

    .line 209
    .line 210
    iget-object v3, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 211
    .line 212
    sget-object v4, Lcom/facebook/react/uimanager/style/LogicalEdge;->BOTTOM:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 213
    .line 214
    invoke-virtual {v4}, Ljava/lang/Enum;->ordinal()I

    .line 215
    .line 216
    .line 217
    move-result v4

    .line 218
    aget-object v3, v3, v4

    .line 219
    .line 220
    if-nez v3, :cond_6

    .line 221
    .line 222
    iget-object v3, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 223
    .line 224
    sget-object v4, Lcom/facebook/react/uimanager/style/LogicalEdge;->BLOCK:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 225
    .line 226
    invoke-virtual {v4}, Ljava/lang/Enum;->ordinal()I

    .line 227
    .line 228
    .line 229
    move-result v4

    .line 230
    aget-object v3, v3, v4

    .line 231
    .line 232
    if-nez v3, :cond_6

    .line 233
    .line 234
    iget-object v3, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 235
    .line 236
    sget-object v4, Lcom/facebook/react/uimanager/style/LogicalEdge;->VERTICAL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 237
    .line 238
    invoke-virtual {v4}, Ljava/lang/Enum;->ordinal()I

    .line 239
    .line 240
    .line 241
    move-result v4

    .line 242
    aget-object v3, v3, v4

    .line 243
    .line 244
    if-eqz v3, :cond_7

    .line 245
    .line 246
    :cond_6
    invoke-virtual {v3}, Ljava/lang/Float;->floatValue()F

    .line 247
    .line 248
    .line 249
    move-result v0

    .line 250
    goto :goto_3

    .line 251
    :cond_7
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 252
    .line 253
    sget-object v3, Lcom/facebook/react/uimanager/style/LogicalEdge;->ALL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 254
    .line 255
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 256
    .line 257
    .line 258
    move-result v3

    .line 259
    aget-object p0, p0, v3

    .line 260
    .line 261
    if-eqz p0, :cond_8

    .line 262
    .line 263
    invoke-virtual {p0}, Ljava/lang/Float;->floatValue()F

    .line 264
    .line 265
    .line 266
    move-result v0

    .line 267
    :cond_8
    :goto_3
    invoke-direct {p1, p2, v1, v2, v0}, Landroid/graphics/RectF;-><init>(FFFF)V

    .line 268
    .line 269
    .line 270
    return-object p1

    .line 271
    :cond_9
    new-instance p1, Landroid/graphics/RectF;

    .line 272
    .line 273
    iget-object p2, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 274
    .line 275
    sget-object v1, Lcom/facebook/react/uimanager/style/LogicalEdge;->END:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 276
    .line 277
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 278
    .line 279
    .line 280
    move-result v1

    .line 281
    aget-object p2, p2, v1

    .line 282
    .line 283
    if-nez p2, :cond_a

    .line 284
    .line 285
    iget-object p2, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 286
    .line 287
    sget-object v1, Lcom/facebook/react/uimanager/style/LogicalEdge;->LEFT:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 288
    .line 289
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 290
    .line 291
    .line 292
    move-result v1

    .line 293
    aget-object p2, p2, v1

    .line 294
    .line 295
    if-nez p2, :cond_a

    .line 296
    .line 297
    iget-object p2, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 298
    .line 299
    sget-object v1, Lcom/facebook/react/uimanager/style/LogicalEdge;->HORIZONTAL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 300
    .line 301
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 302
    .line 303
    .line 304
    move-result v1

    .line 305
    aget-object p2, p2, v1

    .line 306
    .line 307
    if-nez p2, :cond_a

    .line 308
    .line 309
    iget-object p2, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 310
    .line 311
    sget-object v1, Lcom/facebook/react/uimanager/style/LogicalEdge;->ALL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 312
    .line 313
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 314
    .line 315
    .line 316
    move-result v1

    .line 317
    aget-object p2, p2, v1

    .line 318
    .line 319
    if-eqz p2, :cond_b

    .line 320
    .line 321
    :cond_a
    invoke-virtual {p2}, Ljava/lang/Float;->floatValue()F

    .line 322
    .line 323
    .line 324
    move-result p2

    .line 325
    goto :goto_4

    .line 326
    :cond_b
    move p2, v0

    .line 327
    :goto_4
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 328
    .line 329
    sget-object v2, Lcom/facebook/react/uimanager/style/LogicalEdge;->BLOCK_START:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 330
    .line 331
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 332
    .line 333
    .line 334
    move-result v2

    .line 335
    aget-object v1, v1, v2

    .line 336
    .line 337
    if-nez v1, :cond_c

    .line 338
    .line 339
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 340
    .line 341
    sget-object v2, Lcom/facebook/react/uimanager/style/LogicalEdge;->TOP:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 342
    .line 343
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 344
    .line 345
    .line 346
    move-result v2

    .line 347
    aget-object v1, v1, v2

    .line 348
    .line 349
    if-nez v1, :cond_c

    .line 350
    .line 351
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 352
    .line 353
    sget-object v2, Lcom/facebook/react/uimanager/style/LogicalEdge;->BLOCK:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 354
    .line 355
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 356
    .line 357
    .line 358
    move-result v2

    .line 359
    aget-object v1, v1, v2

    .line 360
    .line 361
    if-nez v1, :cond_c

    .line 362
    .line 363
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 364
    .line 365
    sget-object v2, Lcom/facebook/react/uimanager/style/LogicalEdge;->VERTICAL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 366
    .line 367
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 368
    .line 369
    .line 370
    move-result v2

    .line 371
    aget-object v1, v1, v2

    .line 372
    .line 373
    if-nez v1, :cond_c

    .line 374
    .line 375
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 376
    .line 377
    sget-object v2, Lcom/facebook/react/uimanager/style/LogicalEdge;->ALL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 378
    .line 379
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 380
    .line 381
    .line 382
    move-result v2

    .line 383
    aget-object v1, v1, v2

    .line 384
    .line 385
    if-eqz v1, :cond_d

    .line 386
    .line 387
    :cond_c
    invoke-virtual {v1}, Ljava/lang/Float;->floatValue()F

    .line 388
    .line 389
    .line 390
    move-result v1

    .line 391
    goto :goto_5

    .line 392
    :cond_d
    move v1, v0

    .line 393
    :goto_5
    iget-object v2, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 394
    .line 395
    sget-object v3, Lcom/facebook/react/uimanager/style/LogicalEdge;->START:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 396
    .line 397
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 398
    .line 399
    .line 400
    move-result v3

    .line 401
    aget-object v2, v2, v3

    .line 402
    .line 403
    if-nez v2, :cond_e

    .line 404
    .line 405
    iget-object v2, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 406
    .line 407
    sget-object v3, Lcom/facebook/react/uimanager/style/LogicalEdge;->RIGHT:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 408
    .line 409
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 410
    .line 411
    .line 412
    move-result v3

    .line 413
    aget-object v2, v2, v3

    .line 414
    .line 415
    if-nez v2, :cond_e

    .line 416
    .line 417
    iget-object v2, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 418
    .line 419
    sget-object v3, Lcom/facebook/react/uimanager/style/LogicalEdge;->HORIZONTAL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 420
    .line 421
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 422
    .line 423
    .line 424
    move-result v3

    .line 425
    aget-object v2, v2, v3

    .line 426
    .line 427
    if-nez v2, :cond_e

    .line 428
    .line 429
    iget-object v2, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 430
    .line 431
    sget-object v3, Lcom/facebook/react/uimanager/style/LogicalEdge;->ALL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 432
    .line 433
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 434
    .line 435
    .line 436
    move-result v3

    .line 437
    aget-object v2, v2, v3

    .line 438
    .line 439
    if-eqz v2, :cond_f

    .line 440
    .line 441
    :cond_e
    invoke-virtual {v2}, Ljava/lang/Float;->floatValue()F

    .line 442
    .line 443
    .line 444
    move-result v2

    .line 445
    goto :goto_6

    .line 446
    :cond_f
    move v2, v0

    .line 447
    :goto_6
    iget-object v3, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 448
    .line 449
    sget-object v4, Lcom/facebook/react/uimanager/style/LogicalEdge;->BLOCK_END:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 450
    .line 451
    invoke-virtual {v4}, Ljava/lang/Enum;->ordinal()I

    .line 452
    .line 453
    .line 454
    move-result v4

    .line 455
    aget-object v3, v3, v4

    .line 456
    .line 457
    if-nez v3, :cond_10

    .line 458
    .line 459
    iget-object v3, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 460
    .line 461
    sget-object v4, Lcom/facebook/react/uimanager/style/LogicalEdge;->BOTTOM:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 462
    .line 463
    invoke-virtual {v4}, Ljava/lang/Enum;->ordinal()I

    .line 464
    .line 465
    .line 466
    move-result v4

    .line 467
    aget-object v3, v3, v4

    .line 468
    .line 469
    if-nez v3, :cond_10

    .line 470
    .line 471
    iget-object v3, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 472
    .line 473
    sget-object v4, Lcom/facebook/react/uimanager/style/LogicalEdge;->BLOCK:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 474
    .line 475
    invoke-virtual {v4}, Ljava/lang/Enum;->ordinal()I

    .line 476
    .line 477
    .line 478
    move-result v4

    .line 479
    aget-object v3, v3, v4

    .line 480
    .line 481
    if-nez v3, :cond_10

    .line 482
    .line 483
    iget-object v3, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 484
    .line 485
    sget-object v4, Lcom/facebook/react/uimanager/style/LogicalEdge;->VERTICAL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 486
    .line 487
    invoke-virtual {v4}, Ljava/lang/Enum;->ordinal()I

    .line 488
    .line 489
    .line 490
    move-result v4

    .line 491
    aget-object v3, v3, v4

    .line 492
    .line 493
    if-eqz v3, :cond_11

    .line 494
    .line 495
    :cond_10
    invoke-virtual {v3}, Ljava/lang/Float;->floatValue()F

    .line 496
    .line 497
    .line 498
    move-result v0

    .line 499
    goto :goto_7

    .line 500
    :cond_11
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 501
    .line 502
    sget-object v3, Lcom/facebook/react/uimanager/style/LogicalEdge;->ALL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 503
    .line 504
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 505
    .line 506
    .line 507
    move-result v3

    .line 508
    aget-object p0, p0, v3

    .line 509
    .line 510
    if-eqz p0, :cond_12

    .line 511
    .line 512
    invoke-virtual {p0}, Ljava/lang/Float;->floatValue()F

    .line 513
    .line 514
    .line 515
    move-result v0

    .line 516
    :cond_12
    :goto_7
    invoke-direct {p1, p2, v1, v2, v0}, Landroid/graphics/RectF;-><init>(FFFF)V

    .line 517
    .line 518
    .line 519
    return-object p1

    .line 520
    :cond_13
    const-string p0, "Expected resolved layout direction"

    .line 521
    .line 522
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 523
    .line 524
    .line 525
    const/4 p0, 0x0

    .line 526
    return-object p0

    .line 527
    :cond_14
    new-instance p1, Landroid/graphics/RectF;

    .line 528
    .line 529
    iget-object p2, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 530
    .line 531
    sget-object v1, Lcom/facebook/react/uimanager/style/LogicalEdge;->START:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 532
    .line 533
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 534
    .line 535
    .line 536
    move-result v1

    .line 537
    aget-object p2, p2, v1

    .line 538
    .line 539
    if-nez p2, :cond_15

    .line 540
    .line 541
    iget-object p2, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 542
    .line 543
    sget-object v1, Lcom/facebook/react/uimanager/style/LogicalEdge;->LEFT:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 544
    .line 545
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 546
    .line 547
    .line 548
    move-result v1

    .line 549
    aget-object p2, p2, v1

    .line 550
    .line 551
    if-nez p2, :cond_15

    .line 552
    .line 553
    iget-object p2, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 554
    .line 555
    sget-object v1, Lcom/facebook/react/uimanager/style/LogicalEdge;->HORIZONTAL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 556
    .line 557
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 558
    .line 559
    .line 560
    move-result v1

    .line 561
    aget-object p2, p2, v1

    .line 562
    .line 563
    if-nez p2, :cond_15

    .line 564
    .line 565
    iget-object p2, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 566
    .line 567
    sget-object v1, Lcom/facebook/react/uimanager/style/LogicalEdge;->ALL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 568
    .line 569
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 570
    .line 571
    .line 572
    move-result v1

    .line 573
    aget-object p2, p2, v1

    .line 574
    .line 575
    if-eqz p2, :cond_16

    .line 576
    .line 577
    :cond_15
    invoke-virtual {p2}, Ljava/lang/Float;->floatValue()F

    .line 578
    .line 579
    .line 580
    move-result p2

    .line 581
    goto :goto_8

    .line 582
    :cond_16
    move p2, v0

    .line 583
    :goto_8
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 584
    .line 585
    sget-object v2, Lcom/facebook/react/uimanager/style/LogicalEdge;->BLOCK_START:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 586
    .line 587
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 588
    .line 589
    .line 590
    move-result v2

    .line 591
    aget-object v1, v1, v2

    .line 592
    .line 593
    if-nez v1, :cond_17

    .line 594
    .line 595
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 596
    .line 597
    sget-object v2, Lcom/facebook/react/uimanager/style/LogicalEdge;->TOP:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 598
    .line 599
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 600
    .line 601
    .line 602
    move-result v2

    .line 603
    aget-object v1, v1, v2

    .line 604
    .line 605
    if-nez v1, :cond_17

    .line 606
    .line 607
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 608
    .line 609
    sget-object v2, Lcom/facebook/react/uimanager/style/LogicalEdge;->BLOCK:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 610
    .line 611
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 612
    .line 613
    .line 614
    move-result v2

    .line 615
    aget-object v1, v1, v2

    .line 616
    .line 617
    if-nez v1, :cond_17

    .line 618
    .line 619
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 620
    .line 621
    sget-object v2, Lcom/facebook/react/uimanager/style/LogicalEdge;->VERTICAL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 622
    .line 623
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 624
    .line 625
    .line 626
    move-result v2

    .line 627
    aget-object v1, v1, v2

    .line 628
    .line 629
    if-nez v1, :cond_17

    .line 630
    .line 631
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 632
    .line 633
    sget-object v2, Lcom/facebook/react/uimanager/style/LogicalEdge;->ALL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 634
    .line 635
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 636
    .line 637
    .line 638
    move-result v2

    .line 639
    aget-object v1, v1, v2

    .line 640
    .line 641
    if-eqz v1, :cond_18

    .line 642
    .line 643
    :cond_17
    invoke-virtual {v1}, Ljava/lang/Float;->floatValue()F

    .line 644
    .line 645
    .line 646
    move-result v1

    .line 647
    goto :goto_9

    .line 648
    :cond_18
    move v1, v0

    .line 649
    :goto_9
    iget-object v2, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 650
    .line 651
    sget-object v3, Lcom/facebook/react/uimanager/style/LogicalEdge;->END:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 652
    .line 653
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 654
    .line 655
    .line 656
    move-result v3

    .line 657
    aget-object v2, v2, v3

    .line 658
    .line 659
    if-nez v2, :cond_19

    .line 660
    .line 661
    iget-object v2, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 662
    .line 663
    sget-object v3, Lcom/facebook/react/uimanager/style/LogicalEdge;->RIGHT:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 664
    .line 665
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 666
    .line 667
    .line 668
    move-result v3

    .line 669
    aget-object v2, v2, v3

    .line 670
    .line 671
    if-nez v2, :cond_19

    .line 672
    .line 673
    iget-object v2, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 674
    .line 675
    sget-object v3, Lcom/facebook/react/uimanager/style/LogicalEdge;->HORIZONTAL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 676
    .line 677
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 678
    .line 679
    .line 680
    move-result v3

    .line 681
    aget-object v2, v2, v3

    .line 682
    .line 683
    if-nez v2, :cond_19

    .line 684
    .line 685
    iget-object v2, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 686
    .line 687
    sget-object v3, Lcom/facebook/react/uimanager/style/LogicalEdge;->ALL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 688
    .line 689
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 690
    .line 691
    .line 692
    move-result v3

    .line 693
    aget-object v2, v2, v3

    .line 694
    .line 695
    if-eqz v2, :cond_1a

    .line 696
    .line 697
    :cond_19
    invoke-virtual {v2}, Ljava/lang/Float;->floatValue()F

    .line 698
    .line 699
    .line 700
    move-result v2

    .line 701
    goto :goto_a

    .line 702
    :cond_1a
    move v2, v0

    .line 703
    :goto_a
    iget-object v3, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 704
    .line 705
    sget-object v4, Lcom/facebook/react/uimanager/style/LogicalEdge;->BLOCK_END:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 706
    .line 707
    invoke-virtual {v4}, Ljava/lang/Enum;->ordinal()I

    .line 708
    .line 709
    .line 710
    move-result v4

    .line 711
    aget-object v3, v3, v4

    .line 712
    .line 713
    if-nez v3, :cond_1b

    .line 714
    .line 715
    iget-object v3, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 716
    .line 717
    sget-object v4, Lcom/facebook/react/uimanager/style/LogicalEdge;->BOTTOM:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 718
    .line 719
    invoke-virtual {v4}, Ljava/lang/Enum;->ordinal()I

    .line 720
    .line 721
    .line 722
    move-result v4

    .line 723
    aget-object v3, v3, v4

    .line 724
    .line 725
    if-nez v3, :cond_1b

    .line 726
    .line 727
    iget-object v3, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 728
    .line 729
    sget-object v4, Lcom/facebook/react/uimanager/style/LogicalEdge;->BLOCK:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 730
    .line 731
    invoke-virtual {v4}, Ljava/lang/Enum;->ordinal()I

    .line 732
    .line 733
    .line 734
    move-result v4

    .line 735
    aget-object v3, v3, v4

    .line 736
    .line 737
    if-nez v3, :cond_1b

    .line 738
    .line 739
    iget-object v3, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 740
    .line 741
    sget-object v4, Lcom/facebook/react/uimanager/style/LogicalEdge;->VERTICAL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 742
    .line 743
    invoke-virtual {v4}, Ljava/lang/Enum;->ordinal()I

    .line 744
    .line 745
    .line 746
    move-result v4

    .line 747
    aget-object v3, v3, v4

    .line 748
    .line 749
    if-eqz v3, :cond_1c

    .line 750
    .line 751
    :cond_1b
    invoke-virtual {v3}, Ljava/lang/Float;->floatValue()F

    .line 752
    .line 753
    .line 754
    move-result v0

    .line 755
    goto :goto_b

    .line 756
    :cond_1c
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 757
    .line 758
    sget-object v3, Lcom/facebook/react/uimanager/style/LogicalEdge;->ALL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 759
    .line 760
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 761
    .line 762
    .line 763
    move-result v3

    .line 764
    aget-object p0, p0, v3

    .line 765
    .line 766
    if-eqz p0, :cond_1d

    .line 767
    .line 768
    invoke-virtual {p0}, Ljava/lang/Float;->floatValue()F

    .line 769
    .line 770
    .line 771
    move-result v0

    .line 772
    :cond_1d
    :goto_b
    invoke-direct {p1, p2, v1, v2, v0}, Landroid/graphics/RectF;-><init>(FFFF)V

    .line 773
    .line 774
    .line 775
    return-object p1
.end method

.method public final setBorderWidth(Lcom/facebook/react/uimanager/style/LogicalEdge;Ljava/lang/Float;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderInsets;->edgeInsets:[Ljava/lang/Float;

    .line 5
    .line 6
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 7
    .line 8
    .line 9
    move-result p1

    .line 10
    const/4 v0, 0x0

    .line 11
    if-eqz p2, :cond_0

    .line 12
    .line 13
    invoke-virtual {p2}, Ljava/lang/Number;->floatValue()F

    .line 14
    .line 15
    .line 16
    move-result v1

    .line 17
    invoke-static {v1}, Ljava/lang/Float;->isNaN(F)Z

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-eqz v1, :cond_1

    .line 22
    .line 23
    :cond_0
    move-object p2, v0

    .line 24
    :cond_1
    aput-object p2, p0, p1

    .line 25
    .line 26
    return-void
.end method
