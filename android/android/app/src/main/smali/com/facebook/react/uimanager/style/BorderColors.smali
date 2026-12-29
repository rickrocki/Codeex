.class public final Lcom/facebook/react/uimanager/style/BorderColors;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final edgeColors:[Ljava/lang/Integer;


# direct methods
.method private synthetic constructor <init>([Ljava/lang/Integer;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/facebook/react/uimanager/style/BorderColors;->edgeColors:[Ljava/lang/Integer;

    .line 5
    .line 6
    return-void
.end method

.method public static final synthetic box-impl([Ljava/lang/Integer;)Lcom/facebook/react/uimanager/style/BorderColors;
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/uimanager/style/BorderColors;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Lcom/facebook/react/uimanager/style/BorderColors;-><init>([Ljava/lang/Integer;)V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method public static constructor-impl([Ljava/lang/Integer;)[Ljava/lang/Integer;
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-object p0
.end method

.method public static synthetic constructor-impl$default([Ljava/lang/Integer;ILkotlin/jvm/internal/DefaultConstructorMarker;)[Ljava/lang/Integer;
    .locals 0

    .line 1
    and-int/lit8 p1, p1, 0x1

    .line 2
    .line 3
    if-eqz p1, :cond_0

    .line 4
    .line 5
    invoke-static {}, Lcom/facebook/react/uimanager/style/LogicalEdge;->values()[Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    array-length p0, p0

    .line 10
    new-array p0, p0, [Ljava/lang/Integer;

    .line 11
    .line 12
    :cond_0
    invoke-static {p0}, Lcom/facebook/react/uimanager/style/BorderColors;->constructor-impl([Ljava/lang/Integer;)[Ljava/lang/Integer;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0
.end method

.method public static equals-impl([Ljava/lang/Integer;Ljava/lang/Object;)Z
    .locals 2

    .line 1
    instance-of v0, p1, Lcom/facebook/react/uimanager/style/BorderColors;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-nez v0, :cond_0

    .line 5
    .line 6
    return v1

    .line 7
    :cond_0
    check-cast p1, Lcom/facebook/react/uimanager/style/BorderColors;

    .line 8
    .line 9
    invoke-virtual {p1}, Lcom/facebook/react/uimanager/style/BorderColors;->unbox-impl()[Ljava/lang/Integer;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    if-nez p0, :cond_1

    .line 18
    .line 19
    return v1

    .line 20
    :cond_1
    const/4 p0, 0x1

    .line 21
    return p0
.end method

.method public static final equals-impl0([Ljava/lang/Integer;[Ljava/lang/Integer;)Z
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static hashCode-impl([Ljava/lang/Integer;)I
    .locals 0

    .line 1
    invoke-static {p0}, Ljava/util/Arrays;->hashCode([Ljava/lang/Object;)I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static final resolve-impl([Ljava/lang/Integer;ILandroid/content/Context;)Lcom/facebook/react/uimanager/style/ColorEdges;
    .locals 4

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/high16 v0, -0x1000000

    .line 5
    .line 6
    if-eqz p1, :cond_14

    .line 7
    .line 8
    const/4 v1, 0x1

    .line 9
    if-ne p1, v1, :cond_13

    .line 10
    .line 11
    sget-object p1, Lcom/facebook/react/modules/i18nmanager/I18nUtil;->Companion:Lcom/facebook/react/modules/i18nmanager/I18nUtil$Companion;

    .line 12
    .line 13
    invoke-virtual {p1}, Lcom/facebook/react/modules/i18nmanager/I18nUtil$Companion;->getInstance()Lcom/facebook/react/modules/i18nmanager/I18nUtil;

    .line 14
    .line 15
    .line 16
    move-result-object p1

    .line 17
    invoke-virtual {p1, p2}, Lcom/facebook/react/modules/i18nmanager/I18nUtil;->doLeftAndRightSwapInRTL(Landroid/content/Context;)Z

    .line 18
    .line 19
    .line 20
    move-result p1

    .line 21
    if-eqz p1, :cond_9

    .line 22
    .line 23
    new-instance p1, Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 24
    .line 25
    sget-object p2, Lcom/facebook/react/uimanager/style/LogicalEdge;->END:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 26
    .line 27
    invoke-virtual {p2}, Ljava/lang/Enum;->ordinal()I

    .line 28
    .line 29
    .line 30
    move-result p2

    .line 31
    aget-object p2, p0, p2

    .line 32
    .line 33
    if-nez p2, :cond_0

    .line 34
    .line 35
    sget-object p2, Lcom/facebook/react/uimanager/style/LogicalEdge;->RIGHT:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 36
    .line 37
    invoke-virtual {p2}, Ljava/lang/Enum;->ordinal()I

    .line 38
    .line 39
    .line 40
    move-result p2

    .line 41
    aget-object p2, p0, p2

    .line 42
    .line 43
    if-nez p2, :cond_0

    .line 44
    .line 45
    sget-object p2, Lcom/facebook/react/uimanager/style/LogicalEdge;->HORIZONTAL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 46
    .line 47
    invoke-virtual {p2}, Ljava/lang/Enum;->ordinal()I

    .line 48
    .line 49
    .line 50
    move-result p2

    .line 51
    aget-object p2, p0, p2

    .line 52
    .line 53
    if-nez p2, :cond_0

    .line 54
    .line 55
    sget-object p2, Lcom/facebook/react/uimanager/style/LogicalEdge;->ALL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 56
    .line 57
    invoke-virtual {p2}, Ljava/lang/Enum;->ordinal()I

    .line 58
    .line 59
    .line 60
    move-result p2

    .line 61
    aget-object p2, p0, p2

    .line 62
    .line 63
    if-eqz p2, :cond_1

    .line 64
    .line 65
    :cond_0
    invoke-virtual {p2}, Ljava/lang/Integer;->intValue()I

    .line 66
    .line 67
    .line 68
    move-result p2

    .line 69
    goto :goto_0

    .line 70
    :cond_1
    move p2, v0

    .line 71
    :goto_0
    sget-object v1, Lcom/facebook/react/uimanager/style/LogicalEdge;->BLOCK_START:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 72
    .line 73
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 74
    .line 75
    .line 76
    move-result v1

    .line 77
    aget-object v1, p0, v1

    .line 78
    .line 79
    if-nez v1, :cond_2

    .line 80
    .line 81
    sget-object v1, Lcom/facebook/react/uimanager/style/LogicalEdge;->TOP:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 82
    .line 83
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 84
    .line 85
    .line 86
    move-result v1

    .line 87
    aget-object v1, p0, v1

    .line 88
    .line 89
    if-nez v1, :cond_2

    .line 90
    .line 91
    sget-object v1, Lcom/facebook/react/uimanager/style/LogicalEdge;->BLOCK:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 92
    .line 93
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 94
    .line 95
    .line 96
    move-result v1

    .line 97
    aget-object v1, p0, v1

    .line 98
    .line 99
    if-nez v1, :cond_2

    .line 100
    .line 101
    sget-object v1, Lcom/facebook/react/uimanager/style/LogicalEdge;->VERTICAL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 102
    .line 103
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 104
    .line 105
    .line 106
    move-result v1

    .line 107
    aget-object v1, p0, v1

    .line 108
    .line 109
    if-nez v1, :cond_2

    .line 110
    .line 111
    sget-object v1, Lcom/facebook/react/uimanager/style/LogicalEdge;->ALL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 112
    .line 113
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 114
    .line 115
    .line 116
    move-result v1

    .line 117
    aget-object v1, p0, v1

    .line 118
    .line 119
    if-eqz v1, :cond_3

    .line 120
    .line 121
    :cond_2
    invoke-virtual {v1}, Ljava/lang/Integer;->intValue()I

    .line 122
    .line 123
    .line 124
    move-result v1

    .line 125
    goto :goto_1

    .line 126
    :cond_3
    move v1, v0

    .line 127
    :goto_1
    sget-object v2, Lcom/facebook/react/uimanager/style/LogicalEdge;->START:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 128
    .line 129
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 130
    .line 131
    .line 132
    move-result v2

    .line 133
    aget-object v2, p0, v2

    .line 134
    .line 135
    if-nez v2, :cond_4

    .line 136
    .line 137
    sget-object v2, Lcom/facebook/react/uimanager/style/LogicalEdge;->LEFT:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 138
    .line 139
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 140
    .line 141
    .line 142
    move-result v2

    .line 143
    aget-object v2, p0, v2

    .line 144
    .line 145
    if-nez v2, :cond_4

    .line 146
    .line 147
    sget-object v2, Lcom/facebook/react/uimanager/style/LogicalEdge;->HORIZONTAL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 148
    .line 149
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 150
    .line 151
    .line 152
    move-result v2

    .line 153
    aget-object v2, p0, v2

    .line 154
    .line 155
    if-nez v2, :cond_4

    .line 156
    .line 157
    sget-object v2, Lcom/facebook/react/uimanager/style/LogicalEdge;->ALL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 158
    .line 159
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 160
    .line 161
    .line 162
    move-result v2

    .line 163
    aget-object v2, p0, v2

    .line 164
    .line 165
    if-eqz v2, :cond_5

    .line 166
    .line 167
    :cond_4
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 168
    .line 169
    .line 170
    move-result v2

    .line 171
    goto :goto_2

    .line 172
    :cond_5
    move v2, v0

    .line 173
    :goto_2
    sget-object v3, Lcom/facebook/react/uimanager/style/LogicalEdge;->BLOCK_END:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 174
    .line 175
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 176
    .line 177
    .line 178
    move-result v3

    .line 179
    aget-object v3, p0, v3

    .line 180
    .line 181
    if-nez v3, :cond_6

    .line 182
    .line 183
    sget-object v3, Lcom/facebook/react/uimanager/style/LogicalEdge;->BOTTOM:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 184
    .line 185
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 186
    .line 187
    .line 188
    move-result v3

    .line 189
    aget-object v3, p0, v3

    .line 190
    .line 191
    if-nez v3, :cond_6

    .line 192
    .line 193
    sget-object v3, Lcom/facebook/react/uimanager/style/LogicalEdge;->BLOCK:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 194
    .line 195
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 196
    .line 197
    .line 198
    move-result v3

    .line 199
    aget-object v3, p0, v3

    .line 200
    .line 201
    if-nez v3, :cond_6

    .line 202
    .line 203
    sget-object v3, Lcom/facebook/react/uimanager/style/LogicalEdge;->VERTICAL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 204
    .line 205
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 206
    .line 207
    .line 208
    move-result v3

    .line 209
    aget-object v3, p0, v3

    .line 210
    .line 211
    if-eqz v3, :cond_7

    .line 212
    .line 213
    :cond_6
    invoke-virtual {v3}, Ljava/lang/Integer;->intValue()I

    .line 214
    .line 215
    .line 216
    move-result v0

    .line 217
    goto :goto_3

    .line 218
    :cond_7
    sget-object v3, Lcom/facebook/react/uimanager/style/LogicalEdge;->ALL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 219
    .line 220
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 221
    .line 222
    .line 223
    move-result v3

    .line 224
    aget-object p0, p0, v3

    .line 225
    .line 226
    if-eqz p0, :cond_8

    .line 227
    .line 228
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 229
    .line 230
    .line 231
    move-result v0

    .line 232
    :cond_8
    :goto_3
    invoke-direct {p1, p2, v1, v2, v0}, Lcom/facebook/react/uimanager/style/ColorEdges;-><init>(IIII)V

    .line 233
    .line 234
    .line 235
    return-object p1

    .line 236
    :cond_9
    new-instance p1, Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 237
    .line 238
    sget-object p2, Lcom/facebook/react/uimanager/style/LogicalEdge;->END:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 239
    .line 240
    invoke-virtual {p2}, Ljava/lang/Enum;->ordinal()I

    .line 241
    .line 242
    .line 243
    move-result p2

    .line 244
    aget-object p2, p0, p2

    .line 245
    .line 246
    if-nez p2, :cond_a

    .line 247
    .line 248
    sget-object p2, Lcom/facebook/react/uimanager/style/LogicalEdge;->LEFT:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 249
    .line 250
    invoke-virtual {p2}, Ljava/lang/Enum;->ordinal()I

    .line 251
    .line 252
    .line 253
    move-result p2

    .line 254
    aget-object p2, p0, p2

    .line 255
    .line 256
    if-nez p2, :cond_a

    .line 257
    .line 258
    sget-object p2, Lcom/facebook/react/uimanager/style/LogicalEdge;->HORIZONTAL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 259
    .line 260
    invoke-virtual {p2}, Ljava/lang/Enum;->ordinal()I

    .line 261
    .line 262
    .line 263
    move-result p2

    .line 264
    aget-object p2, p0, p2

    .line 265
    .line 266
    if-nez p2, :cond_a

    .line 267
    .line 268
    sget-object p2, Lcom/facebook/react/uimanager/style/LogicalEdge;->ALL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 269
    .line 270
    invoke-virtual {p2}, Ljava/lang/Enum;->ordinal()I

    .line 271
    .line 272
    .line 273
    move-result p2

    .line 274
    aget-object p2, p0, p2

    .line 275
    .line 276
    if-eqz p2, :cond_b

    .line 277
    .line 278
    :cond_a
    invoke-virtual {p2}, Ljava/lang/Integer;->intValue()I

    .line 279
    .line 280
    .line 281
    move-result p2

    .line 282
    goto :goto_4

    .line 283
    :cond_b
    move p2, v0

    .line 284
    :goto_4
    sget-object v1, Lcom/facebook/react/uimanager/style/LogicalEdge;->BLOCK_START:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 285
    .line 286
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 287
    .line 288
    .line 289
    move-result v1

    .line 290
    aget-object v1, p0, v1

    .line 291
    .line 292
    if-nez v1, :cond_c

    .line 293
    .line 294
    sget-object v1, Lcom/facebook/react/uimanager/style/LogicalEdge;->TOP:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 295
    .line 296
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 297
    .line 298
    .line 299
    move-result v1

    .line 300
    aget-object v1, p0, v1

    .line 301
    .line 302
    if-nez v1, :cond_c

    .line 303
    .line 304
    sget-object v1, Lcom/facebook/react/uimanager/style/LogicalEdge;->BLOCK:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 305
    .line 306
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 307
    .line 308
    .line 309
    move-result v1

    .line 310
    aget-object v1, p0, v1

    .line 311
    .line 312
    if-nez v1, :cond_c

    .line 313
    .line 314
    sget-object v1, Lcom/facebook/react/uimanager/style/LogicalEdge;->VERTICAL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 315
    .line 316
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 317
    .line 318
    .line 319
    move-result v1

    .line 320
    aget-object v1, p0, v1

    .line 321
    .line 322
    if-nez v1, :cond_c

    .line 323
    .line 324
    sget-object v1, Lcom/facebook/react/uimanager/style/LogicalEdge;->ALL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 325
    .line 326
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 327
    .line 328
    .line 329
    move-result v1

    .line 330
    aget-object v1, p0, v1

    .line 331
    .line 332
    if-eqz v1, :cond_d

    .line 333
    .line 334
    :cond_c
    invoke-virtual {v1}, Ljava/lang/Integer;->intValue()I

    .line 335
    .line 336
    .line 337
    move-result v1

    .line 338
    goto :goto_5

    .line 339
    :cond_d
    move v1, v0

    .line 340
    :goto_5
    sget-object v2, Lcom/facebook/react/uimanager/style/LogicalEdge;->START:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 341
    .line 342
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 343
    .line 344
    .line 345
    move-result v2

    .line 346
    aget-object v2, p0, v2

    .line 347
    .line 348
    if-nez v2, :cond_e

    .line 349
    .line 350
    sget-object v2, Lcom/facebook/react/uimanager/style/LogicalEdge;->RIGHT:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 351
    .line 352
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 353
    .line 354
    .line 355
    move-result v2

    .line 356
    aget-object v2, p0, v2

    .line 357
    .line 358
    if-nez v2, :cond_e

    .line 359
    .line 360
    sget-object v2, Lcom/facebook/react/uimanager/style/LogicalEdge;->HORIZONTAL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 361
    .line 362
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 363
    .line 364
    .line 365
    move-result v2

    .line 366
    aget-object v2, p0, v2

    .line 367
    .line 368
    if-nez v2, :cond_e

    .line 369
    .line 370
    sget-object v2, Lcom/facebook/react/uimanager/style/LogicalEdge;->ALL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 371
    .line 372
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 373
    .line 374
    .line 375
    move-result v2

    .line 376
    aget-object v2, p0, v2

    .line 377
    .line 378
    if-eqz v2, :cond_f

    .line 379
    .line 380
    :cond_e
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 381
    .line 382
    .line 383
    move-result v2

    .line 384
    goto :goto_6

    .line 385
    :cond_f
    move v2, v0

    .line 386
    :goto_6
    sget-object v3, Lcom/facebook/react/uimanager/style/LogicalEdge;->BLOCK_END:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 387
    .line 388
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 389
    .line 390
    .line 391
    move-result v3

    .line 392
    aget-object v3, p0, v3

    .line 393
    .line 394
    if-nez v3, :cond_10

    .line 395
    .line 396
    sget-object v3, Lcom/facebook/react/uimanager/style/LogicalEdge;->BOTTOM:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 397
    .line 398
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 399
    .line 400
    .line 401
    move-result v3

    .line 402
    aget-object v3, p0, v3

    .line 403
    .line 404
    if-nez v3, :cond_10

    .line 405
    .line 406
    sget-object v3, Lcom/facebook/react/uimanager/style/LogicalEdge;->BLOCK:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 407
    .line 408
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 409
    .line 410
    .line 411
    move-result v3

    .line 412
    aget-object v3, p0, v3

    .line 413
    .line 414
    if-nez v3, :cond_10

    .line 415
    .line 416
    sget-object v3, Lcom/facebook/react/uimanager/style/LogicalEdge;->VERTICAL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 417
    .line 418
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 419
    .line 420
    .line 421
    move-result v3

    .line 422
    aget-object v3, p0, v3

    .line 423
    .line 424
    if-eqz v3, :cond_11

    .line 425
    .line 426
    :cond_10
    invoke-virtual {v3}, Ljava/lang/Integer;->intValue()I

    .line 427
    .line 428
    .line 429
    move-result v0

    .line 430
    goto :goto_7

    .line 431
    :cond_11
    sget-object v3, Lcom/facebook/react/uimanager/style/LogicalEdge;->ALL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 432
    .line 433
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 434
    .line 435
    .line 436
    move-result v3

    .line 437
    aget-object p0, p0, v3

    .line 438
    .line 439
    if-eqz p0, :cond_12

    .line 440
    .line 441
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 442
    .line 443
    .line 444
    move-result v0

    .line 445
    :cond_12
    :goto_7
    invoke-direct {p1, p2, v1, v2, v0}, Lcom/facebook/react/uimanager/style/ColorEdges;-><init>(IIII)V

    .line 446
    .line 447
    .line 448
    return-object p1

    .line 449
    :cond_13
    const-string p0, "Expected resolved layout direction"

    .line 450
    .line 451
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 452
    .line 453
    .line 454
    const/4 p0, 0x0

    .line 455
    return-object p0

    .line 456
    :cond_14
    new-instance p1, Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 457
    .line 458
    sget-object p2, Lcom/facebook/react/uimanager/style/LogicalEdge;->START:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 459
    .line 460
    invoke-virtual {p2}, Ljava/lang/Enum;->ordinal()I

    .line 461
    .line 462
    .line 463
    move-result p2

    .line 464
    aget-object p2, p0, p2

    .line 465
    .line 466
    if-nez p2, :cond_15

    .line 467
    .line 468
    sget-object p2, Lcom/facebook/react/uimanager/style/LogicalEdge;->LEFT:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 469
    .line 470
    invoke-virtual {p2}, Ljava/lang/Enum;->ordinal()I

    .line 471
    .line 472
    .line 473
    move-result p2

    .line 474
    aget-object p2, p0, p2

    .line 475
    .line 476
    if-nez p2, :cond_15

    .line 477
    .line 478
    sget-object p2, Lcom/facebook/react/uimanager/style/LogicalEdge;->HORIZONTAL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 479
    .line 480
    invoke-virtual {p2}, Ljava/lang/Enum;->ordinal()I

    .line 481
    .line 482
    .line 483
    move-result p2

    .line 484
    aget-object p2, p0, p2

    .line 485
    .line 486
    if-nez p2, :cond_15

    .line 487
    .line 488
    sget-object p2, Lcom/facebook/react/uimanager/style/LogicalEdge;->ALL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 489
    .line 490
    invoke-virtual {p2}, Ljava/lang/Enum;->ordinal()I

    .line 491
    .line 492
    .line 493
    move-result p2

    .line 494
    aget-object p2, p0, p2

    .line 495
    .line 496
    if-eqz p2, :cond_16

    .line 497
    .line 498
    :cond_15
    invoke-virtual {p2}, Ljava/lang/Integer;->intValue()I

    .line 499
    .line 500
    .line 501
    move-result p2

    .line 502
    goto :goto_8

    .line 503
    :cond_16
    move p2, v0

    .line 504
    :goto_8
    sget-object v1, Lcom/facebook/react/uimanager/style/LogicalEdge;->BLOCK_START:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 505
    .line 506
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 507
    .line 508
    .line 509
    move-result v1

    .line 510
    aget-object v1, p0, v1

    .line 511
    .line 512
    if-nez v1, :cond_17

    .line 513
    .line 514
    sget-object v1, Lcom/facebook/react/uimanager/style/LogicalEdge;->TOP:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 515
    .line 516
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 517
    .line 518
    .line 519
    move-result v1

    .line 520
    aget-object v1, p0, v1

    .line 521
    .line 522
    if-nez v1, :cond_17

    .line 523
    .line 524
    sget-object v1, Lcom/facebook/react/uimanager/style/LogicalEdge;->BLOCK:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 525
    .line 526
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 527
    .line 528
    .line 529
    move-result v1

    .line 530
    aget-object v1, p0, v1

    .line 531
    .line 532
    if-nez v1, :cond_17

    .line 533
    .line 534
    sget-object v1, Lcom/facebook/react/uimanager/style/LogicalEdge;->VERTICAL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 535
    .line 536
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 537
    .line 538
    .line 539
    move-result v1

    .line 540
    aget-object v1, p0, v1

    .line 541
    .line 542
    if-nez v1, :cond_17

    .line 543
    .line 544
    sget-object v1, Lcom/facebook/react/uimanager/style/LogicalEdge;->ALL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 545
    .line 546
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 547
    .line 548
    .line 549
    move-result v1

    .line 550
    aget-object v1, p0, v1

    .line 551
    .line 552
    if-eqz v1, :cond_18

    .line 553
    .line 554
    :cond_17
    invoke-virtual {v1}, Ljava/lang/Integer;->intValue()I

    .line 555
    .line 556
    .line 557
    move-result v1

    .line 558
    goto :goto_9

    .line 559
    :cond_18
    move v1, v0

    .line 560
    :goto_9
    sget-object v2, Lcom/facebook/react/uimanager/style/LogicalEdge;->END:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 561
    .line 562
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 563
    .line 564
    .line 565
    move-result v2

    .line 566
    aget-object v2, p0, v2

    .line 567
    .line 568
    if-nez v2, :cond_19

    .line 569
    .line 570
    sget-object v2, Lcom/facebook/react/uimanager/style/LogicalEdge;->RIGHT:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 571
    .line 572
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 573
    .line 574
    .line 575
    move-result v2

    .line 576
    aget-object v2, p0, v2

    .line 577
    .line 578
    if-nez v2, :cond_19

    .line 579
    .line 580
    sget-object v2, Lcom/facebook/react/uimanager/style/LogicalEdge;->HORIZONTAL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 581
    .line 582
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 583
    .line 584
    .line 585
    move-result v2

    .line 586
    aget-object v2, p0, v2

    .line 587
    .line 588
    if-nez v2, :cond_19

    .line 589
    .line 590
    sget-object v2, Lcom/facebook/react/uimanager/style/LogicalEdge;->ALL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 591
    .line 592
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 593
    .line 594
    .line 595
    move-result v2

    .line 596
    aget-object v2, p0, v2

    .line 597
    .line 598
    if-eqz v2, :cond_1a

    .line 599
    .line 600
    :cond_19
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 601
    .line 602
    .line 603
    move-result v2

    .line 604
    goto :goto_a

    .line 605
    :cond_1a
    move v2, v0

    .line 606
    :goto_a
    sget-object v3, Lcom/facebook/react/uimanager/style/LogicalEdge;->BLOCK_END:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 607
    .line 608
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 609
    .line 610
    .line 611
    move-result v3

    .line 612
    aget-object v3, p0, v3

    .line 613
    .line 614
    if-nez v3, :cond_1b

    .line 615
    .line 616
    sget-object v3, Lcom/facebook/react/uimanager/style/LogicalEdge;->BOTTOM:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 617
    .line 618
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 619
    .line 620
    .line 621
    move-result v3

    .line 622
    aget-object v3, p0, v3

    .line 623
    .line 624
    if-nez v3, :cond_1b

    .line 625
    .line 626
    sget-object v3, Lcom/facebook/react/uimanager/style/LogicalEdge;->BLOCK:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 627
    .line 628
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 629
    .line 630
    .line 631
    move-result v3

    .line 632
    aget-object v3, p0, v3

    .line 633
    .line 634
    if-nez v3, :cond_1b

    .line 635
    .line 636
    sget-object v3, Lcom/facebook/react/uimanager/style/LogicalEdge;->VERTICAL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 637
    .line 638
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 639
    .line 640
    .line 641
    move-result v3

    .line 642
    aget-object v3, p0, v3

    .line 643
    .line 644
    if-eqz v3, :cond_1c

    .line 645
    .line 646
    :cond_1b
    invoke-virtual {v3}, Ljava/lang/Integer;->intValue()I

    .line 647
    .line 648
    .line 649
    move-result v0

    .line 650
    goto :goto_b

    .line 651
    :cond_1c
    sget-object v3, Lcom/facebook/react/uimanager/style/LogicalEdge;->ALL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 652
    .line 653
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 654
    .line 655
    .line 656
    move-result v3

    .line 657
    aget-object p0, p0, v3

    .line 658
    .line 659
    if-eqz p0, :cond_1d

    .line 660
    .line 661
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 662
    .line 663
    .line 664
    move-result v0

    .line 665
    :cond_1d
    :goto_b
    invoke-direct {p1, p2, v1, v2, v0}, Lcom/facebook/react/uimanager/style/ColorEdges;-><init>(IIII)V

    .line 666
    .line 667
    .line 668
    return-object p1
.end method

.method public static toString-impl([Ljava/lang/Integer;)Ljava/lang/String;
    .locals 2

    .line 1
    invoke-static {p0}, Ljava/util/Arrays;->toString([Ljava/lang/Object;)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    const-string v0, "BorderColors(edgeColors="

    .line 6
    .line 7
    const-string v1, ")"

    .line 8
    .line 9
    invoke-static {v0, p0, v1}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method


# virtual methods
.method public equals(Ljava/lang/Object;)Z
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderColors;->edgeColors:[Ljava/lang/Integer;

    .line 2
    .line 3
    invoke-static {p0, p1}, Lcom/facebook/react/uimanager/style/BorderColors;->equals-impl([Ljava/lang/Integer;Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final getEdgeColors()[Ljava/lang/Integer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderColors;->edgeColors:[Ljava/lang/Integer;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderColors;->edgeColors:[Ljava/lang/Integer;

    .line 2
    .line 3
    invoke-static {p0}, Lcom/facebook/react/uimanager/style/BorderColors;->hashCode-impl([Ljava/lang/Integer;)I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderColors;->edgeColors:[Ljava/lang/Integer;

    .line 2
    .line 3
    invoke-static {p0}, Lcom/facebook/react/uimanager/style/BorderColors;->toString-impl([Ljava/lang/Integer;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final synthetic unbox-impl()[Ljava/lang/Integer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderColors;->edgeColors:[Ljava/lang/Integer;

    .line 2
    .line 3
    return-object p0
.end method
