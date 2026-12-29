.class Lcom/horcrux/svg/FeColorMatrixView;
.super Lcom/horcrux/svg/FilterPrimitiveView;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field mIn1:Ljava/lang/String;

.field mType:Lcom/horcrux/svg/FilterProperties$FeColorMatrixType;

.field mValues:Lcom/facebook/react/bridge/ReadableArray;


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/ReactContext;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/horcrux/svg/FilterPrimitiveView;-><init>(Lcom/facebook/react/bridge/ReactContext;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public applyFilter(Ljava/util/HashMap;Landroid/graphics/Bitmap;)Landroid/graphics/Bitmap;
    .locals 23
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/HashMap<",
            "Ljava/lang/String;",
            "Landroid/graphics/Bitmap;",
            ">;",
            "Landroid/graphics/Bitmap;",
            ")",
            "Landroid/graphics/Bitmap;"
        }
    .end annotation

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-object v1, v0, Lcom/horcrux/svg/FeColorMatrixView;->mIn1:Ljava/lang/String;

    .line 4
    .line 5
    move-object/from16 v2, p1

    .line 6
    .line 7
    move-object/from16 v3, p2

    .line 8
    .line 9
    invoke-static {v2, v3, v1}, Lcom/horcrux/svg/FilterPrimitiveView;->getSource(Ljava/util/HashMap;Landroid/graphics/Bitmap;Ljava/lang/String;)Landroid/graphics/Bitmap;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    new-instance v2, Landroid/graphics/ColorMatrix;

    .line 14
    .line 15
    invoke-direct {v2}, Landroid/graphics/ColorMatrix;-><init>()V

    .line 16
    .line 17
    .line 18
    sget-object v3, Lcom/horcrux/svg/FeColorMatrixView$1;->$SwitchMap$com$horcrux$svg$FilterProperties$FeColorMatrixType:[I

    .line 19
    .line 20
    iget-object v4, v0, Lcom/horcrux/svg/FeColorMatrixView;->mType:Lcom/horcrux/svg/FilterProperties$FeColorMatrixType;

    .line 21
    .line 22
    invoke-virtual {v4}, Ljava/lang/Enum;->ordinal()I

    .line 23
    .line 24
    .line 25
    move-result v4

    .line 26
    aget v3, v3, v4

    .line 27
    .line 28
    const/16 v4, 0x14

    .line 29
    .line 30
    const/4 v5, 0x4

    .line 31
    const/4 v6, 0x0

    .line 32
    const/4 v7, 0x1

    .line 33
    if-eq v3, v7, :cond_2

    .line 34
    .line 35
    const/4 v8, 0x2

    .line 36
    if-eq v3, v8, :cond_1

    .line 37
    .line 38
    const/4 v9, 0x3

    .line 39
    if-eq v3, v9, :cond_0

    .line 40
    .line 41
    if-ne v3, v5, :cond_7

    .line 42
    .line 43
    new-array v0, v4, [F

    .line 44
    .line 45
    fill-array-data v0, :array_0

    .line 46
    .line 47
    .line 48
    invoke-virtual {v2, v0}, Landroid/graphics/ColorMatrix;->set([F)V

    .line 49
    .line 50
    .line 51
    goto/16 :goto_2

    .line 52
    .line 53
    :cond_0
    iget-object v3, v0, Lcom/horcrux/svg/FeColorMatrixView;->mValues:Lcom/facebook/react/bridge/ReadableArray;

    .line 54
    .line 55
    invoke-interface {v3}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 56
    .line 57
    .line 58
    move-result v3

    .line 59
    if-ne v3, v7, :cond_3

    .line 60
    .line 61
    iget-object v0, v0, Lcom/horcrux/svg/FeColorMatrixView;->mValues:Lcom/facebook/react/bridge/ReadableArray;

    .line 62
    .line 63
    invoke-interface {v0, v6}, Lcom/facebook/react/bridge/ReadableArray;->getDouble(I)D

    .line 64
    .line 65
    .line 66
    move-result-wide v10

    .line 67
    double-to-float v0, v10

    .line 68
    float-to-double v10, v0

    .line 69
    const-wide v12, 0x400921fb54442d18L    # Math.PI

    .line 70
    .line 71
    .line 72
    .line 73
    .line 74
    mul-double/2addr v10, v12

    .line 75
    const-wide v12, 0x4066800000000000L    # 180.0

    .line 76
    .line 77
    .line 78
    .line 79
    .line 80
    div-double/2addr v10, v12

    .line 81
    invoke-static {v10, v11}, Ljava/lang/Math;->cos(D)D

    .line 82
    .line 83
    .line 84
    move-result-wide v12

    .line 85
    double-to-float v0, v12

    .line 86
    invoke-static {v10, v11}, Ljava/lang/Math;->sin(D)D

    .line 87
    .line 88
    .line 89
    move-result-wide v10

    .line 90
    double-to-float v3, v10

    .line 91
    const v10, 0x3f4978d5    # 0.787f

    .line 92
    .line 93
    .line 94
    mul-float v11, v0, v10

    .line 95
    .line 96
    const v12, 0x3e5a1cac    # 0.213f

    .line 97
    .line 98
    .line 99
    add-float/2addr v11, v12

    .line 100
    mul-float v13, v3, v12

    .line 101
    .line 102
    sub-float/2addr v11, v13

    .line 103
    const v13, 0x3f370a3d    # 0.715f

    .line 104
    .line 105
    .line 106
    mul-float v14, v0, v13

    .line 107
    .line 108
    sub-float v14, v13, v14

    .line 109
    .line 110
    mul-float v15, v3, v13

    .line 111
    .line 112
    sub-float v16, v14, v15

    .line 113
    .line 114
    const v17, 0x3d9374bc    # 0.072f

    .line 115
    .line 116
    .line 117
    mul-float v18, v0, v17

    .line 118
    .line 119
    sub-float v18, v17, v18

    .line 120
    .line 121
    const v19, 0x3f6d9168    # 0.928f

    .line 122
    .line 123
    .line 124
    mul-float v20, v3, v19

    .line 125
    .line 126
    add-float v20, v20, v18

    .line 127
    .line 128
    mul-float v21, v0, v12

    .line 129
    .line 130
    sub-float v12, v12, v21

    .line 131
    .line 132
    const v21, 0x3e126e98    # 0.143f

    .line 133
    .line 134
    .line 135
    mul-float v21, v21, v3

    .line 136
    .line 137
    add-float v21, v21, v12

    .line 138
    .line 139
    const v22, 0x3e91eb85    # 0.285f

    .line 140
    .line 141
    .line 142
    mul-float v22, v22, v0

    .line 143
    .line 144
    add-float v22, v22, v13

    .line 145
    .line 146
    const v13, 0x3e0f5c29    # 0.14f

    .line 147
    .line 148
    .line 149
    mul-float/2addr v13, v3

    .line 150
    add-float v13, v13, v22

    .line 151
    .line 152
    const v22, 0x3e90e560    # 0.283f

    .line 153
    .line 154
    .line 155
    mul-float v22, v22, v3

    .line 156
    .line 157
    sub-float v18, v18, v22

    .line 158
    .line 159
    mul-float/2addr v10, v3

    .line 160
    sub-float/2addr v12, v10

    .line 161
    add-float/2addr v14, v15

    .line 162
    mul-float v0, v0, v19

    .line 163
    .line 164
    add-float v0, v0, v17

    .line 165
    .line 166
    mul-float v3, v3, v17

    .line 167
    .line 168
    add-float/2addr v3, v0

    .line 169
    new-array v0, v4, [F

    .line 170
    .line 171
    aput v11, v0, v6

    .line 172
    .line 173
    aput v16, v0, v7

    .line 174
    .line 175
    aput v20, v0, v8

    .line 176
    .line 177
    const/4 v4, 0x0

    .line 178
    aput v4, v0, v9

    .line 179
    .line 180
    aput v4, v0, v5

    .line 181
    .line 182
    const/4 v5, 0x5

    .line 183
    aput v21, v0, v5

    .line 184
    .line 185
    const/4 v5, 0x6

    .line 186
    aput v13, v0, v5

    .line 187
    .line 188
    const/4 v5, 0x7

    .line 189
    aput v18, v0, v5

    .line 190
    .line 191
    const/16 v5, 0x8

    .line 192
    .line 193
    aput v4, v0, v5

    .line 194
    .line 195
    const/16 v5, 0x9

    .line 196
    .line 197
    aput v4, v0, v5

    .line 198
    .line 199
    const/16 v5, 0xa

    .line 200
    .line 201
    aput v12, v0, v5

    .line 202
    .line 203
    const/16 v5, 0xb

    .line 204
    .line 205
    aput v14, v0, v5

    .line 206
    .line 207
    const/16 v5, 0xc

    .line 208
    .line 209
    aput v3, v0, v5

    .line 210
    .line 211
    const/16 v3, 0xd

    .line 212
    .line 213
    aput v4, v0, v3

    .line 214
    .line 215
    const/16 v3, 0xe

    .line 216
    .line 217
    aput v4, v0, v3

    .line 218
    .line 219
    const/16 v3, 0xf

    .line 220
    .line 221
    aput v4, v0, v3

    .line 222
    .line 223
    const/16 v3, 0x10

    .line 224
    .line 225
    aput v4, v0, v3

    .line 226
    .line 227
    const/16 v3, 0x11

    .line 228
    .line 229
    aput v4, v0, v3

    .line 230
    .line 231
    const/high16 v3, 0x3f800000    # 1.0f

    .line 232
    .line 233
    const/16 v5, 0x12

    .line 234
    .line 235
    aput v3, v0, v5

    .line 236
    .line 237
    const/16 v3, 0x13

    .line 238
    .line 239
    aput v4, v0, v3

    .line 240
    .line 241
    invoke-virtual {v2, v0}, Landroid/graphics/ColorMatrix;->set([F)V

    .line 242
    .line 243
    .line 244
    goto :goto_2

    .line 245
    :cond_1
    iget-object v3, v0, Lcom/horcrux/svg/FeColorMatrixView;->mValues:Lcom/facebook/react/bridge/ReadableArray;

    .line 246
    .line 247
    invoke-interface {v3}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 248
    .line 249
    .line 250
    move-result v3

    .line 251
    if-ne v3, v7, :cond_3

    .line 252
    .line 253
    iget-object v0, v0, Lcom/horcrux/svg/FeColorMatrixView;->mValues:Lcom/facebook/react/bridge/ReadableArray;

    .line 254
    .line 255
    invoke-interface {v0, v6}, Lcom/facebook/react/bridge/ReadableArray;->getDouble(I)D

    .line 256
    .line 257
    .line 258
    move-result-wide v3

    .line 259
    double-to-float v0, v3

    .line 260
    invoke-virtual {v2, v0}, Landroid/graphics/ColorMatrix;->setSaturation(F)V

    .line 261
    .line 262
    .line 263
    goto :goto_2

    .line 264
    :cond_2
    iget-object v3, v0, Lcom/horcrux/svg/FeColorMatrixView;->mValues:Lcom/facebook/react/bridge/ReadableArray;

    .line 265
    .line 266
    invoke-interface {v3}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 267
    .line 268
    .line 269
    move-result v3

    .line 270
    if-ge v3, v4, :cond_4

    .line 271
    .line 272
    :cond_3
    return-object v1

    .line 273
    :cond_4
    iget-object v3, v0, Lcom/horcrux/svg/FeColorMatrixView;->mValues:Lcom/facebook/react/bridge/ReadableArray;

    .line 274
    .line 275
    invoke-interface {v3}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 276
    .line 277
    .line 278
    move-result v3

    .line 279
    new-array v3, v3, [F

    .line 280
    .line 281
    :goto_0
    iget-object v4, v0, Lcom/horcrux/svg/FeColorMatrixView;->mValues:Lcom/facebook/react/bridge/ReadableArray;

    .line 282
    .line 283
    invoke-interface {v4}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 284
    .line 285
    .line 286
    move-result v4

    .line 287
    if-ge v6, v4, :cond_6

    .line 288
    .line 289
    iget-object v4, v0, Lcom/horcrux/svg/FeColorMatrixView;->mValues:Lcom/facebook/react/bridge/ReadableArray;

    .line 290
    .line 291
    invoke-interface {v4, v6}, Lcom/facebook/react/bridge/ReadableArray;->getDouble(I)D

    .line 292
    .line 293
    .line 294
    move-result-wide v8

    .line 295
    double-to-float v4, v8

    .line 296
    rem-int/lit8 v8, v6, 0x5

    .line 297
    .line 298
    if-ne v8, v5, :cond_5

    .line 299
    .line 300
    const/16 v8, 0xff

    .line 301
    .line 302
    goto :goto_1

    .line 303
    :cond_5
    move v8, v7

    .line 304
    :goto_1
    int-to-float v8, v8

    .line 305
    mul-float/2addr v4, v8

    .line 306
    aput v4, v3, v6

    .line 307
    .line 308
    add-int/lit8 v6, v6, 0x1

    .line 309
    .line 310
    goto :goto_0

    .line 311
    :cond_6
    invoke-virtual {v2, v3}, Landroid/graphics/ColorMatrix;->set([F)V

    .line 312
    .line 313
    .line 314
    :cond_7
    :goto_2
    invoke-static {v2, v1}, Lcom/horcrux/svg/FilterUtils;->getBitmapWithColorMatrix(Landroid/graphics/ColorMatrix;Landroid/graphics/Bitmap;)Landroid/graphics/Bitmap;

    .line 315
    .line 316
    .line 317
    move-result-object v0

    .line 318
    return-object v0

    .line 319
    :array_0
    .array-data 4
        0x0
        0x0
        0x0
        0x0
        0x0
        0x0
        0x0
        0x0
        0x0
        0x0
        0x0
        0x0
        0x0
        0x0
        0x0
        0x3e59999a    # 0.2125f
        0x3f372474    # 0.7154f
        0x3d93a92a    # 0.0721f
        0x0
        0x0
    .end array-data
.end method

.method public setIn1(Ljava/lang/String;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/horcrux/svg/FeColorMatrixView;->mIn1:Ljava/lang/String;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/horcrux/svg/VirtualView;->invalidate()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setType(Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-static {p1}, Lcom/horcrux/svg/FilterProperties$FeColorMatrixType;->getEnum(Ljava/lang/String;)Lcom/horcrux/svg/FilterProperties$FeColorMatrixType;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    iput-object p1, p0, Lcom/horcrux/svg/FeColorMatrixView;->mType:Lcom/horcrux/svg/FilterProperties$FeColorMatrixType;

    .line 6
    .line 7
    invoke-virtual {p0}, Lcom/horcrux/svg/VirtualView;->invalidate()V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public setValues(Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/horcrux/svg/FeColorMatrixView;->mValues:Lcom/facebook/react/bridge/ReadableArray;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/horcrux/svg/VirtualView;->invalidate()V

    .line 4
    .line 5
    .line 6
    return-void
.end method
