.class public final Lcom/facebook/react/uimanager/SkewMatrixHelper;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/uimanager/SkewMatrixHelper$WhenMappings;
    }
.end annotation


# static fields
.field public static final INSTANCE:Lcom/facebook/react/uimanager/SkewMatrixHelper;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/uimanager/SkewMatrixHelper;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/uimanager/SkewMatrixHelper;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/facebook/react/uimanager/SkewMatrixHelper;->INSTANCE:Lcom/facebook/react/uimanager/SkewMatrixHelper;

    .line 7
    .line 8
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

.method public static final buildAffine2DMatrix(Lcom/facebook/react/bridge/ReadableArray;FFLcom/facebook/react/bridge/ReadableArray;)Landroid/graphics/Matrix;
    .locals 11

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    const/high16 v1, 0x40000000    # 2.0f

    .line 6
    .line 7
    const/4 v2, 0x1

    .line 8
    if-nez p3, :cond_0

    .line 9
    .line 10
    div-float p3, p1, v1

    .line 11
    .line 12
    invoke-static {p3}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(F)F

    .line 13
    .line 14
    .line 15
    move-result p3

    .line 16
    div-float v1, p2, v1

    .line 17
    .line 18
    invoke-static {v1}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(F)F

    .line 19
    .line 20
    .line 21
    move-result v1

    .line 22
    goto :goto_0

    .line 23
    :cond_0
    sget-object v3, Lcom/facebook/react/uimanager/SkewMatrixHelper;->INSTANCE:Lcom/facebook/react/uimanager/SkewMatrixHelper;

    .line 24
    .line 25
    div-float v4, p1, v1

    .line 26
    .line 27
    invoke-direct {v3, p3, v0, p1, v4}, Lcom/facebook/react/uimanager/SkewMatrixHelper;->resolveOriginAxis(Lcom/facebook/react/bridge/ReadableArray;IFF)F

    .line 28
    .line 29
    .line 30
    move-result v4

    .line 31
    invoke-static {v4}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(F)F

    .line 32
    .line 33
    .line 34
    move-result v4

    .line 35
    div-float v1, p2, v1

    .line 36
    .line 37
    invoke-direct {v3, p3, v2, p2, v1}, Lcom/facebook/react/uimanager/SkewMatrixHelper;->resolveOriginAxis(Lcom/facebook/react/bridge/ReadableArray;IFF)F

    .line 38
    .line 39
    .line 40
    move-result p3

    .line 41
    invoke-static {p3}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(F)F

    .line 42
    .line 43
    .line 44
    move-result v1

    .line 45
    move p3, v4

    .line 46
    :goto_0
    new-instance v3, Landroid/graphics/Matrix;

    .line 47
    .line 48
    invoke-direct {v3}, Landroid/graphics/Matrix;-><init>()V

    .line 49
    .line 50
    .line 51
    invoke-interface {p0}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 52
    .line 53
    .line 54
    move-result v4

    .line 55
    move v5, v0

    .line 56
    :goto_1
    if-ge v5, v4, :cond_3

    .line 57
    .line 58
    invoke-interface {p0, v5}, Lcom/facebook/react/bridge/ReadableArray;->getType(I)Lcom/facebook/react/bridge/ReadableType;

    .line 59
    .line 60
    .line 61
    move-result-object v6

    .line 62
    sget-object v7, Lcom/facebook/react/bridge/ReadableType;->Map:Lcom/facebook/react/bridge/ReadableType;

    .line 63
    .line 64
    if-ne v6, v7, :cond_2

    .line 65
    .line 66
    invoke-interface {p0, v5}, Lcom/facebook/react/bridge/ReadableArray;->getMap(I)Lcom/facebook/react/bridge/ReadableMap;

    .line 67
    .line 68
    .line 69
    move-result-object v6

    .line 70
    if-eqz v6, :cond_2

    .line 71
    .line 72
    invoke-interface {v6}, Lcom/facebook/react/bridge/ReadableMap;->keySetIterator()Lcom/facebook/react/bridge/ReadableMapKeySetIterator;

    .line 73
    .line 74
    .line 75
    move-result-object v7

    .line 76
    invoke-interface {v7}, Lcom/facebook/react/bridge/ReadableMapKeySetIterator;->hasNextKey()Z

    .line 77
    .line 78
    .line 79
    move-result v8

    .line 80
    if-eqz v8, :cond_2

    .line 81
    .line 82
    invoke-interface {v7}, Lcom/facebook/react/bridge/ReadableMapKeySetIterator;->nextKey()Ljava/lang/String;

    .line 83
    .line 84
    .line 85
    move-result-object v7

    .line 86
    invoke-virtual {v7}, Ljava/lang/String;->hashCode()I

    .line 87
    .line 88
    .line 89
    move-result v8

    .line 90
    const/high16 v9, 0x3f800000    # 1.0f

    .line 91
    .line 92
    const/4 v10, 0x0

    .line 93
    sparse-switch v8, :sswitch_data_0

    .line 94
    .line 95
    .line 96
    goto/16 :goto_4

    .line 97
    .line 98
    :sswitch_0
    const-string v8, "rotateZ"

    .line 99
    .line 100
    invoke-virtual {v7, v8}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 101
    .line 102
    .line 103
    move-result v8

    .line 104
    if-eqz v8, :cond_2

    .line 105
    .line 106
    goto/16 :goto_3

    .line 107
    .line 108
    :sswitch_1
    const-string v8, "translate"

    .line 109
    .line 110
    invoke-virtual {v7, v8}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 111
    .line 112
    .line 113
    move-result v8

    .line 114
    if-eqz v8, :cond_2

    .line 115
    .line 116
    invoke-interface {v6, v7}, Lcom/facebook/react/bridge/ReadableMap;->getArray(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableArray;

    .line 117
    .line 118
    .line 119
    move-result-object v6

    .line 120
    if-eqz v6, :cond_2

    .line 121
    .line 122
    invoke-interface {v6}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 123
    .line 124
    .line 125
    move-result v7

    .line 126
    if-lt v7, v2, :cond_2

    .line 127
    .line 128
    sget-object v7, Lcom/facebook/react/uimanager/SkewMatrixHelper;->INSTANCE:Lcom/facebook/react/uimanager/SkewMatrixHelper;

    .line 129
    .line 130
    invoke-direct {v7, v6, v0, p1}, Lcom/facebook/react/uimanager/SkewMatrixHelper;->parseTranslateValue(Lcom/facebook/react/bridge/ReadableArray;IF)D

    .line 131
    .line 132
    .line 133
    move-result-wide v8

    .line 134
    invoke-interface {v6}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 135
    .line 136
    .line 137
    move-result v10

    .line 138
    if-le v10, v2, :cond_1

    .line 139
    .line 140
    invoke-direct {v7, v6, v2, p2}, Lcom/facebook/react/uimanager/SkewMatrixHelper;->parseTranslateValue(Lcom/facebook/react/bridge/ReadableArray;IF)D

    .line 141
    .line 142
    .line 143
    move-result-wide v6

    .line 144
    goto :goto_2

    .line 145
    :cond_1
    const-wide/16 v6, 0x0

    .line 146
    .line 147
    :goto_2
    double-to-float v8, v8

    .line 148
    invoke-static {v8}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(F)F

    .line 149
    .line 150
    .line 151
    move-result v8

    .line 152
    double-to-float v6, v6

    .line 153
    invoke-static {v6}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(F)F

    .line 154
    .line 155
    .line 156
    move-result v6

    .line 157
    invoke-virtual {v3, v8, v6}, Landroid/graphics/Matrix;->preTranslate(FF)Z

    .line 158
    .line 159
    .line 160
    goto/16 :goto_4

    .line 161
    .line 162
    :sswitch_2
    const-string v8, "skewY"

    .line 163
    .line 164
    invoke-virtual {v7, v8}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 165
    .line 166
    .line 167
    move-result v8

    .line 168
    if-eqz v8, :cond_2

    .line 169
    .line 170
    sget-object v8, Lcom/facebook/react/uimanager/TransformHelper;->INSTANCE:Lcom/facebook/react/uimanager/TransformHelper;

    .line 171
    .line 172
    invoke-virtual {v8, v6, v7}, Lcom/facebook/react/uimanager/TransformHelper;->convertToRadians$ReactAndroid(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)D

    .line 173
    .line 174
    .line 175
    move-result-wide v6

    .line 176
    invoke-static {v6, v7}, Ljava/lang/Math;->tan(D)D

    .line 177
    .line 178
    .line 179
    move-result-wide v6

    .line 180
    double-to-float v6, v6

    .line 181
    invoke-virtual {v3, v10, v6, p3, v1}, Landroid/graphics/Matrix;->preSkew(FFFF)Z

    .line 182
    .line 183
    .line 184
    goto/16 :goto_4

    .line 185
    .line 186
    :sswitch_3
    const-string v8, "skewX"

    .line 187
    .line 188
    invoke-virtual {v7, v8}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 189
    .line 190
    .line 191
    move-result v8

    .line 192
    if-eqz v8, :cond_2

    .line 193
    .line 194
    sget-object v8, Lcom/facebook/react/uimanager/TransformHelper;->INSTANCE:Lcom/facebook/react/uimanager/TransformHelper;

    .line 195
    .line 196
    invoke-virtual {v8, v6, v7}, Lcom/facebook/react/uimanager/TransformHelper;->convertToRadians$ReactAndroid(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)D

    .line 197
    .line 198
    .line 199
    move-result-wide v6

    .line 200
    invoke-static {v6, v7}, Ljava/lang/Math;->tan(D)D

    .line 201
    .line 202
    .line 203
    move-result-wide v6

    .line 204
    double-to-float v6, v6

    .line 205
    invoke-virtual {v3, v6, v10, p3, v1}, Landroid/graphics/Matrix;->preSkew(FFFF)Z

    .line 206
    .line 207
    .line 208
    goto/16 :goto_4

    .line 209
    .line 210
    :sswitch_4
    const-string v8, "scale"

    .line 211
    .line 212
    invoke-virtual {v7, v8}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 213
    .line 214
    .line 215
    move-result v8

    .line 216
    if-eqz v8, :cond_2

    .line 217
    .line 218
    invoke-interface {v6, v7}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 219
    .line 220
    .line 221
    move-result-wide v6

    .line 222
    double-to-float v6, v6

    .line 223
    invoke-virtual {v3, v6, v6, p3, v1}, Landroid/graphics/Matrix;->preScale(FFFF)Z

    .line 224
    .line 225
    .line 226
    goto :goto_4

    .line 227
    :sswitch_5
    const-string v8, "scaleY"

    .line 228
    .line 229
    invoke-virtual {v7, v8}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 230
    .line 231
    .line 232
    move-result v8

    .line 233
    if-eqz v8, :cond_2

    .line 234
    .line 235
    invoke-interface {v6, v7}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 236
    .line 237
    .line 238
    move-result-wide v6

    .line 239
    double-to-float v6, v6

    .line 240
    invoke-virtual {v3, v9, v6, p3, v1}, Landroid/graphics/Matrix;->preScale(FFFF)Z

    .line 241
    .line 242
    .line 243
    goto :goto_4

    .line 244
    :sswitch_6
    const-string v8, "scaleX"

    .line 245
    .line 246
    invoke-virtual {v7, v8}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 247
    .line 248
    .line 249
    move-result v8

    .line 250
    if-eqz v8, :cond_2

    .line 251
    .line 252
    invoke-interface {v6, v7}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 253
    .line 254
    .line 255
    move-result-wide v6

    .line 256
    double-to-float v6, v6

    .line 257
    invoke-virtual {v3, v6, v9, p3, v1}, Landroid/graphics/Matrix;->preScale(FFFF)Z

    .line 258
    .line 259
    .line 260
    goto :goto_4

    .line 261
    :sswitch_7
    const-string v8, "rotate"

    .line 262
    .line 263
    invoke-virtual {v7, v8}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 264
    .line 265
    .line 266
    move-result v8

    .line 267
    if-eqz v8, :cond_2

    .line 268
    .line 269
    :goto_3
    sget-object v8, Lcom/facebook/react/uimanager/TransformHelper;->INSTANCE:Lcom/facebook/react/uimanager/TransformHelper;

    .line 270
    .line 271
    invoke-virtual {v8, v6, v7}, Lcom/facebook/react/uimanager/TransformHelper;->convertToRadians$ReactAndroid(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)D

    .line 272
    .line 273
    .line 274
    move-result-wide v6

    .line 275
    invoke-static {v6, v7}, Ljava/lang/Math;->toDegrees(D)D

    .line 276
    .line 277
    .line 278
    move-result-wide v6

    .line 279
    double-to-float v6, v6

    .line 280
    invoke-virtual {v3, v6, p3, v1}, Landroid/graphics/Matrix;->preRotate(FFF)Z

    .line 281
    .line 282
    .line 283
    goto :goto_4

    .line 284
    :sswitch_8
    const-string v8, "translateY"

    .line 285
    .line 286
    invoke-virtual {v7, v8}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 287
    .line 288
    .line 289
    move-result v8

    .line 290
    if-eqz v8, :cond_2

    .line 291
    .line 292
    sget-object v8, Lcom/facebook/react/uimanager/SkewMatrixHelper;->INSTANCE:Lcom/facebook/react/uimanager/SkewMatrixHelper;

    .line 293
    .line 294
    invoke-direct {v8, v6, v7, p2}, Lcom/facebook/react/uimanager/SkewMatrixHelper;->parseScalarTranslate(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;F)D

    .line 295
    .line 296
    .line 297
    move-result-wide v6

    .line 298
    double-to-float v6, v6

    .line 299
    invoke-static {v6}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(F)F

    .line 300
    .line 301
    .line 302
    move-result v6

    .line 303
    invoke-virtual {v3, v10, v6}, Landroid/graphics/Matrix;->preTranslate(FF)Z

    .line 304
    .line 305
    .line 306
    goto :goto_4

    .line 307
    :sswitch_9
    const-string v8, "translateX"

    .line 308
    .line 309
    invoke-virtual {v7, v8}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 310
    .line 311
    .line 312
    move-result v8

    .line 313
    if-eqz v8, :cond_2

    .line 314
    .line 315
    sget-object v8, Lcom/facebook/react/uimanager/SkewMatrixHelper;->INSTANCE:Lcom/facebook/react/uimanager/SkewMatrixHelper;

    .line 316
    .line 317
    invoke-direct {v8, v6, v7, p1}, Lcom/facebook/react/uimanager/SkewMatrixHelper;->parseScalarTranslate(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;F)D

    .line 318
    .line 319
    .line 320
    move-result-wide v6

    .line 321
    double-to-float v6, v6

    .line 322
    invoke-static {v6}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(F)F

    .line 323
    .line 324
    .line 325
    move-result v6

    .line 326
    invoke-virtual {v3, v6, v10}, Landroid/graphics/Matrix;->preTranslate(FF)Z

    .line 327
    .line 328
    .line 329
    :cond_2
    :goto_4
    add-int/lit8 v5, v5, 0x1

    .line 330
    .line 331
    goto/16 :goto_1

    .line 332
    .line 333
    :cond_3
    return-object v3

    .line 334
    nop

    .line 335
    :sswitch_data_0
    .sparse-switch
        -0x66a2c736 -> :sswitch_9
        -0x66a2c735 -> :sswitch_8
        -0x372522a5 -> :sswitch_7
        -0x3621dfb2 -> :sswitch_6
        -0x3621dfb1 -> :sswitch_5
        0x683094a -> :sswitch_4
        0x686bc8e -> :sswitch_3
        0x686bc8f -> :sswitch_2
        0x3ec0f14e -> :sswitch_1
        0x5280ce5f -> :sswitch_0
    .end sparse-switch
.end method

.method public static final isAffine2DTransformWithSkew(Lcom/facebook/react/bridge/ReadableArray;)Z
    .locals 8

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/facebook/react/uimanager/SkewMatrixHelper;->INSTANCE:Lcom/facebook/react/uimanager/SkewMatrixHelper;

    .line 5
    .line 6
    invoke-direct {v0, p0}, Lcom/facebook/react/uimanager/SkewMatrixHelper;->isRawMatrixShorthand(Lcom/facebook/react/bridge/ReadableArray;)Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    const/4 v1, 0x0

    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    return v1

    .line 14
    :cond_0
    invoke-interface {p0}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 15
    .line 16
    .line 17
    move-result v0

    .line 18
    move v2, v1

    .line 19
    move v3, v2

    .line 20
    :goto_0
    if-ge v2, v0, :cond_4

    .line 21
    .line 22
    invoke-interface {p0, v2}, Lcom/facebook/react/bridge/ReadableArray;->getType(I)Lcom/facebook/react/bridge/ReadableType;

    .line 23
    .line 24
    .line 25
    move-result-object v4

    .line 26
    sget-object v5, Lcom/facebook/react/bridge/ReadableType;->Map:Lcom/facebook/react/bridge/ReadableType;

    .line 27
    .line 28
    if-ne v4, v5, :cond_3

    .line 29
    .line 30
    invoke-interface {p0, v2}, Lcom/facebook/react/bridge/ReadableArray;->getMap(I)Lcom/facebook/react/bridge/ReadableMap;

    .line 31
    .line 32
    .line 33
    move-result-object v4

    .line 34
    if-eqz v4, :cond_3

    .line 35
    .line 36
    invoke-interface {v4}, Lcom/facebook/react/bridge/ReadableMap;->keySetIterator()Lcom/facebook/react/bridge/ReadableMapKeySetIterator;

    .line 37
    .line 38
    .line 39
    move-result-object v5

    .line 40
    invoke-interface {v5}, Lcom/facebook/react/bridge/ReadableMapKeySetIterator;->hasNextKey()Z

    .line 41
    .line 42
    .line 43
    move-result v6

    .line 44
    if-eqz v6, :cond_3

    .line 45
    .line 46
    invoke-interface {v5}, Lcom/facebook/react/bridge/ReadableMapKeySetIterator;->nextKey()Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object v5

    .line 50
    invoke-virtual {v5}, Ljava/lang/String;->hashCode()I

    .line 51
    .line 52
    .line 53
    move-result v6

    .line 54
    sparse-switch v6, :sswitch_data_0

    .line 55
    .line 56
    .line 57
    goto :goto_1

    .line 58
    :sswitch_0
    const-string v4, "rotateY"

    .line 59
    .line 60
    invoke-virtual {v5, v4}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 61
    .line 62
    .line 63
    move-result v4

    .line 64
    if-nez v4, :cond_2

    .line 65
    .line 66
    goto :goto_1

    .line 67
    :sswitch_1
    const-string v4, "rotateX"

    .line 68
    .line 69
    invoke-virtual {v5, v4}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 70
    .line 71
    .line 72
    move-result v4

    .line 73
    if-nez v4, :cond_2

    .line 74
    .line 75
    goto :goto_1

    .line 76
    :sswitch_2
    const-string v6, "translate"

    .line 77
    .line 78
    invoke-virtual {v5, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 79
    .line 80
    .line 81
    move-result v6

    .line 82
    if-eqz v6, :cond_3

    .line 83
    .line 84
    invoke-interface {v4, v5}, Lcom/facebook/react/bridge/ReadableMap;->getArray(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableArray;

    .line 85
    .line 86
    .line 87
    move-result-object v4

    .line 88
    if-eqz v4, :cond_3

    .line 89
    .line 90
    invoke-interface {v4}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 91
    .line 92
    .line 93
    move-result v5

    .line 94
    const/4 v6, 0x2

    .line 95
    if-le v5, v6, :cond_3

    .line 96
    .line 97
    invoke-interface {v4, v6}, Lcom/facebook/react/bridge/ReadableArray;->getType(I)Lcom/facebook/react/bridge/ReadableType;

    .line 98
    .line 99
    .line 100
    move-result-object v5

    .line 101
    sget-object v7, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    .line 102
    .line 103
    if-ne v5, v7, :cond_3

    .line 104
    .line 105
    invoke-interface {v4, v6}, Lcom/facebook/react/bridge/ReadableArray;->getDouble(I)D

    .line 106
    .line 107
    .line 108
    move-result-wide v4

    .line 109
    const-wide/16 v6, 0x0

    .line 110
    .line 111
    cmpg-double v4, v4, v6

    .line 112
    .line 113
    if-eqz v4, :cond_3

    .line 114
    .line 115
    return v1

    .line 116
    :sswitch_3
    const-string v4, "perspective"

    .line 117
    .line 118
    invoke-virtual {v5, v4}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 119
    .line 120
    .line 121
    move-result v4

    .line 122
    if-nez v4, :cond_2

    .line 123
    .line 124
    goto :goto_1

    .line 125
    :sswitch_4
    const-string v4, "skewY"

    .line 126
    .line 127
    invoke-virtual {v5, v4}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 128
    .line 129
    .line 130
    move-result v4

    .line 131
    if-nez v4, :cond_1

    .line 132
    .line 133
    goto :goto_1

    .line 134
    :sswitch_5
    const-string v4, "skewX"

    .line 135
    .line 136
    invoke-virtual {v5, v4}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 137
    .line 138
    .line 139
    move-result v4

    .line 140
    if-eqz v4, :cond_3

    .line 141
    .line 142
    :cond_1
    const/4 v3, 0x1

    .line 143
    goto :goto_1

    .line 144
    :sswitch_6
    const-string v4, "matrix"

    .line 145
    .line 146
    invoke-virtual {v5, v4}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 147
    .line 148
    .line 149
    move-result v4

    .line 150
    if-eqz v4, :cond_3

    .line 151
    .line 152
    :cond_2
    return v1

    .line 153
    :cond_3
    :goto_1
    add-int/lit8 v2, v2, 0x1

    .line 154
    .line 155
    goto/16 :goto_0

    .line 156
    .line 157
    :cond_4
    return v3

    .line 158
    nop

    .line 159
    :sswitch_data_0
    .sparse-switch
        -0x4072683f -> :sswitch_6
        0x686bc8e -> :sswitch_5
        0x686bc8f -> :sswitch_4
        0xc653a3c -> :sswitch_3
        0x3ec0f14e -> :sswitch_2
        0x5280ce5d -> :sswitch_1
        0x5280ce5e -> :sswitch_0
    .end sparse-switch
.end method

.method private final isRawMatrixShorthand(Lcom/facebook/react/bridge/ReadableArray;)Z
    .locals 2

    .line 1
    invoke-interface {p1}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    const/16 v0, 0x10

    .line 6
    .line 7
    const/4 v1, 0x0

    .line 8
    if-ne p0, v0, :cond_0

    .line 9
    .line 10
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableArray;->getType(I)Lcom/facebook/react/bridge/ReadableType;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    sget-object p1, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    .line 15
    .line 16
    if-ne p0, p1, :cond_0

    .line 17
    .line 18
    const/4 p0, 0x1

    .line 19
    return p0

    .line 20
    :cond_0
    return v1
.end method

.method private final parseScalarTranslate(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;F)D
    .locals 1

    .line 1
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableMap;->getType(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableType;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->String:Lcom/facebook/react/bridge/ReadableType;

    .line 6
    .line 7
    if-eq p0, v0, :cond_0

    .line 8
    .line 9
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 10
    .line 11
    .line 12
    move-result-wide p0

    .line 13
    return-wide p0

    .line 14
    :cond_0
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    if-nez p0, :cond_1

    .line 19
    .line 20
    const-wide/16 p0, 0x0

    .line 21
    .line 22
    return-wide p0

    .line 23
    :cond_1
    sget-object p1, Lcom/facebook/react/uimanager/TransformHelper;->INSTANCE:Lcom/facebook/react/uimanager/TransformHelper;

    .line 24
    .line 25
    float-to-double p2, p3

    .line 26
    invoke-virtual {p1, p0, p2, p3}, Lcom/facebook/react/uimanager/TransformHelper;->parseTranslateValue$ReactAndroid(Ljava/lang/String;D)D

    .line 27
    .line 28
    .line 29
    move-result-wide p0

    .line 30
    return-wide p0
.end method

.method private final parseTranslateValue(Lcom/facebook/react/bridge/ReadableArray;IF)D
    .locals 1

    .line 1
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableArray;->getType(I)Lcom/facebook/react/bridge/ReadableType;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->String:Lcom/facebook/react/bridge/ReadableType;

    .line 6
    .line 7
    if-eq p0, v0, :cond_0

    .line 8
    .line 9
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableArray;->getDouble(I)D

    .line 10
    .line 11
    .line 12
    move-result-wide p0

    .line 13
    return-wide p0

    .line 14
    :cond_0
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableArray;->getString(I)Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    if-nez p0, :cond_1

    .line 19
    .line 20
    const-wide/16 p0, 0x0

    .line 21
    .line 22
    return-wide p0

    .line 23
    :cond_1
    sget-object p1, Lcom/facebook/react/uimanager/TransformHelper;->INSTANCE:Lcom/facebook/react/uimanager/TransformHelper;

    .line 24
    .line 25
    float-to-double p2, p3

    .line 26
    invoke-virtual {p1, p0, p2, p3}, Lcom/facebook/react/uimanager/TransformHelper;->parseTranslateValue$ReactAndroid(Ljava/lang/String;D)D

    .line 27
    .line 28
    .line 29
    move-result-wide p0

    .line 30
    return-wide p0
.end method

.method private final resolveOriginAxis(Lcom/facebook/react/bridge/ReadableArray;IFF)F
    .locals 2

    .line 1
    invoke-interface {p1}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    if-le p0, p2, :cond_0

    .line 6
    .line 7
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableArray;->getType(I)Lcom/facebook/react/bridge/ReadableType;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    sget-object v0, Lcom/facebook/react/uimanager/SkewMatrixHelper$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 12
    .line 13
    invoke-virtual {p0}, Ljava/lang/Enum;->ordinal()I

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    aget p0, v0, p0

    .line 18
    .line 19
    const/4 v0, 0x1

    .line 20
    if-eq p0, v0, :cond_1

    .line 21
    .line 22
    const/4 v1, 0x2

    .line 23
    if-ne p0, v1, :cond_0

    .line 24
    .line 25
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableArray;->getString(I)Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    if-eqz p0, :cond_0

    .line 30
    .line 31
    const-string p1, "%"

    .line 32
    .line 33
    const/4 p2, 0x0

    .line 34
    invoke-static {p0, p1, p2}, Lzq2;->i(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 35
    .line 36
    .line 37
    move-result p1

    .line 38
    if-eqz p1, :cond_0

    .line 39
    .line 40
    :try_start_0
    invoke-static {v0, p0}, Lrq2;->r(ILjava/lang/String;)Ljava/lang/String;

    .line 41
    .line 42
    .line 43
    move-result-object p0

    .line 44
    invoke-static {p0}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 45
    .line 46
    .line 47
    move-result-wide p0
    :try_end_0
    .catch Ljava/lang/NumberFormatException; {:try_start_0 .. :try_end_0} :catch_0

    .line 48
    float-to-double p2, p3

    .line 49
    mul-double/2addr p0, p2

    .line 50
    const-wide/high16 p2, 0x4059000000000000L    # 100.0

    .line 51
    .line 52
    div-double/2addr p0, p2

    .line 53
    :goto_0
    double-to-float p0, p0

    .line 54
    return p0

    .line 55
    :catch_0
    :cond_0
    return p4

    .line 56
    :cond_1
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableArray;->getDouble(I)D

    .line 57
    .line 58
    .line 59
    move-result-wide p0

    .line 60
    goto :goto_0
.end method
