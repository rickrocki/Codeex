.class public final Lcom/facebook/react/uimanager/MatrixMathHelper;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/uimanager/MatrixMathHelper$MatrixDecompositionContext;
    }
.end annotation


# static fields
.field private static final EPSILON:D = 1.0E-5

.field public static final INSTANCE:Lcom/facebook/react/uimanager/MatrixMathHelper;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/uimanager/MatrixMathHelper;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/uimanager/MatrixMathHelper;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/facebook/react/uimanager/MatrixMathHelper;->INSTANCE:Lcom/facebook/react/uimanager/MatrixMathHelper;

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

.method public static final applyPerspective([DD)V
    .locals 2

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-wide/high16 v0, -0x4010000000000000L    # -1.0

    .line 5
    .line 6
    div-double/2addr v0, p1

    .line 7
    const/16 p1, 0xb

    .line 8
    .line 9
    aput-wide v0, p0, p1

    .line 10
    .line 11
    return-void
.end method

.method public static final applyRotateX([DD)V
    .locals 3

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x5

    .line 5
    invoke-static {p1, p2}, Ljava/lang/Math;->cos(D)D

    .line 6
    .line 7
    .line 8
    move-result-wide v1

    .line 9
    aput-wide v1, p0, v0

    .line 10
    .line 11
    const/4 v0, 0x6

    .line 12
    invoke-static {p1, p2}, Ljava/lang/Math;->sin(D)D

    .line 13
    .line 14
    .line 15
    move-result-wide v1

    .line 16
    aput-wide v1, p0, v0

    .line 17
    .line 18
    invoke-static {p1, p2}, Ljava/lang/Math;->sin(D)D

    .line 19
    .line 20
    .line 21
    move-result-wide v0

    .line 22
    neg-double v0, v0

    .line 23
    const/16 v2, 0x9

    .line 24
    .line 25
    aput-wide v0, p0, v2

    .line 26
    .line 27
    const/16 v0, 0xa

    .line 28
    .line 29
    invoke-static {p1, p2}, Ljava/lang/Math;->cos(D)D

    .line 30
    .line 31
    .line 32
    move-result-wide p1

    .line 33
    aput-wide p1, p0, v0

    .line 34
    .line 35
    return-void
.end method

.method public static final applyRotateY([DD)V
    .locals 3

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    invoke-static {p1, p2}, Ljava/lang/Math;->cos(D)D

    .line 6
    .line 7
    .line 8
    move-result-wide v1

    .line 9
    aput-wide v1, p0, v0

    .line 10
    .line 11
    invoke-static {p1, p2}, Ljava/lang/Math;->sin(D)D

    .line 12
    .line 13
    .line 14
    move-result-wide v0

    .line 15
    neg-double v0, v0

    .line 16
    const/4 v2, 0x2

    .line 17
    aput-wide v0, p0, v2

    .line 18
    .line 19
    const/16 v0, 0x8

    .line 20
    .line 21
    invoke-static {p1, p2}, Ljava/lang/Math;->sin(D)D

    .line 22
    .line 23
    .line 24
    move-result-wide v1

    .line 25
    aput-wide v1, p0, v0

    .line 26
    .line 27
    const/16 v0, 0xa

    .line 28
    .line 29
    invoke-static {p1, p2}, Ljava/lang/Math;->cos(D)D

    .line 30
    .line 31
    .line 32
    move-result-wide p1

    .line 33
    aput-wide p1, p0, v0

    .line 34
    .line 35
    return-void
.end method

.method public static final applyRotateZ([DD)V
    .locals 3

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    invoke-static {p1, p2}, Ljava/lang/Math;->cos(D)D

    .line 6
    .line 7
    .line 8
    move-result-wide v1

    .line 9
    aput-wide v1, p0, v0

    .line 10
    .line 11
    const/4 v0, 0x1

    .line 12
    invoke-static {p1, p2}, Ljava/lang/Math;->sin(D)D

    .line 13
    .line 14
    .line 15
    move-result-wide v1

    .line 16
    aput-wide v1, p0, v0

    .line 17
    .line 18
    invoke-static {p1, p2}, Ljava/lang/Math;->sin(D)D

    .line 19
    .line 20
    .line 21
    move-result-wide v0

    .line 22
    neg-double v0, v0

    .line 23
    const/4 v2, 0x4

    .line 24
    aput-wide v0, p0, v2

    .line 25
    .line 26
    const/4 v0, 0x5

    .line 27
    invoke-static {p1, p2}, Ljava/lang/Math;->cos(D)D

    .line 28
    .line 29
    .line 30
    move-result-wide p1

    .line 31
    aput-wide p1, p0, v0

    .line 32
    .line 33
    return-void
.end method

.method public static final applyScaleX([DD)V
    .locals 1

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    aput-wide p1, p0, v0

    .line 6
    .line 7
    return-void
.end method

.method public static final applyScaleY([DD)V
    .locals 1

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x5

    .line 5
    aput-wide p1, p0, v0

    .line 6
    .line 7
    return-void
.end method

.method public static final applySkewX([DD)V
    .locals 1

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x4

    .line 5
    invoke-static {p1, p2}, Ljava/lang/Math;->tan(D)D

    .line 6
    .line 7
    .line 8
    move-result-wide p1

    .line 9
    aput-wide p1, p0, v0

    .line 10
    .line 11
    return-void
.end method

.method public static final applySkewY([DD)V
    .locals 1

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x1

    .line 5
    invoke-static {p1, p2}, Ljava/lang/Math;->tan(D)D

    .line 6
    .line 7
    .line 8
    move-result-wide p1

    .line 9
    aput-wide p1, p0, v0

    .line 10
    .line 11
    return-void
.end method

.method public static final applyTranslate2D([DDD)V
    .locals 1

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/16 v0, 0xc

    .line 5
    .line 6
    aput-wide p1, p0, v0

    .line 7
    .line 8
    const/16 p1, 0xd

    .line 9
    .line 10
    aput-wide p3, p0, p1

    .line 11
    .line 12
    return-void
.end method

.method public static final applyTranslate3D([DDDD)V
    .locals 1

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/16 v0, 0xc

    .line 5
    .line 6
    aput-wide p1, p0, v0

    .line 7
    .line 8
    const/16 p1, 0xd

    .line 9
    .line 10
    aput-wide p3, p0, p1

    .line 11
    .line 12
    const/16 p1, 0xe

    .line 13
    .line 14
    aput-wide p5, p0, p1

    .line 15
    .line 16
    return-void
.end method

.method public static final createIdentityMatrix()[D
    .locals 1

    .line 1
    const/16 v0, 0x10

    .line 2
    .line 3
    new-array v0, v0, [D

    .line 4
    .line 5
    invoke-static {v0}, Lcom/facebook/react/uimanager/MatrixMathHelper;->resetIdentityMatrix([D)V

    .line 6
    .line 7
    .line 8
    return-object v0
.end method

.method public static final decomposeMatrix([DLcom/facebook/react/uimanager/MatrixMathHelper$MatrixDecompositionContext;)V
    .locals 28

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    array-length v2, v0

    .line 12
    const/16 v5, 0x10

    .line 13
    .line 14
    if-ne v2, v5, :cond_0

    .line 15
    .line 16
    const/4 v2, 0x1

    .line 17
    goto :goto_0

    .line 18
    :cond_0
    const/4 v2, 0x0

    .line 19
    :goto_0
    invoke-static {v2}, Ldv3;->a(Z)V

    .line 20
    .line 21
    .line 22
    iget-object v2, v1, Lcom/facebook/react/uimanager/MatrixMathHelper$MatrixDecompositionContext;->perspective:[D

    .line 23
    .line 24
    iget-object v6, v1, Lcom/facebook/react/uimanager/MatrixMathHelper$MatrixDecompositionContext;->scale:[D

    .line 25
    .line 26
    iget-object v7, v1, Lcom/facebook/react/uimanager/MatrixMathHelper$MatrixDecompositionContext;->skew:[D

    .line 27
    .line 28
    iget-object v8, v1, Lcom/facebook/react/uimanager/MatrixMathHelper$MatrixDecompositionContext;->translation:[D

    .line 29
    .line 30
    iget-object v1, v1, Lcom/facebook/react/uimanager/MatrixMathHelper$MatrixDecompositionContext;->rotationDegrees:[D

    .line 31
    .line 32
    sget-object v9, Lcom/facebook/react/uimanager/MatrixMathHelper;->INSTANCE:Lcom/facebook/react/uimanager/MatrixMathHelper;

    .line 33
    .line 34
    const/16 v10, 0xf

    .line 35
    .line 36
    aget-wide v11, v0, v10

    .line 37
    .line 38
    invoke-direct {v9, v11, v12}, Lcom/facebook/react/uimanager/MatrixMathHelper;->isZero(D)Z

    .line 39
    .line 40
    .line 41
    move-result v9

    .line 42
    if-nez v9, :cond_4

    .line 43
    .line 44
    new-array v9, v5, [D

    .line 45
    .line 46
    new-array v5, v5, [D

    .line 47
    .line 48
    const/4 v11, 0x0

    .line 49
    :goto_1
    const/4 v12, 0x4

    .line 50
    const-wide/16 v13, 0x0

    .line 51
    .line 52
    const/4 v15, 0x3

    .line 53
    if-ge v11, v12, :cond_3

    .line 54
    .line 55
    const/4 v3, 0x0

    .line 56
    :goto_2
    if-ge v3, v12, :cond_2

    .line 57
    .line 58
    shl-int/lit8 v17, v11, 0x2

    .line 59
    .line 60
    add-int v17, v17, v3

    .line 61
    .line 62
    aget-wide v18, v0, v17

    .line 63
    .line 64
    aget-wide v20, v0, v10

    .line 65
    .line 66
    div-double v18, v18, v20

    .line 67
    .line 68
    aput-wide v18, v9, v17

    .line 69
    .line 70
    if-ne v3, v15, :cond_1

    .line 71
    .line 72
    move-wide/from16 v18, v13

    .line 73
    .line 74
    :cond_1
    aput-wide v18, v5, v17

    .line 75
    .line 76
    add-int/lit8 v3, v3, 0x1

    .line 77
    .line 78
    goto :goto_2

    .line 79
    :cond_2
    add-int/lit8 v11, v11, 0x1

    .line 80
    .line 81
    goto :goto_1

    .line 82
    :cond_3
    const/16 v16, 0x0

    .line 83
    .line 84
    const-wide/high16 v17, 0x3ff0000000000000L    # 1.0

    .line 85
    .line 86
    aput-wide v17, v5, v10

    .line 87
    .line 88
    sget-object v0, Lcom/facebook/react/uimanager/MatrixMathHelper;->INSTANCE:Lcom/facebook/react/uimanager/MatrixMathHelper;

    .line 89
    .line 90
    move-object v11, v5

    .line 91
    const/4 v3, 0x1

    .line 92
    invoke-static {v11}, Lcom/facebook/react/uimanager/MatrixMathHelper;->determinant([D)D

    .line 93
    .line 94
    .line 95
    move-result-wide v4

    .line 96
    invoke-direct {v0, v4, v5}, Lcom/facebook/react/uimanager/MatrixMathHelper;->isZero(D)Z

    .line 97
    .line 98
    .line 99
    move-result v4

    .line 100
    if-eqz v4, :cond_5

    .line 101
    .line 102
    :cond_4
    return-void

    .line 103
    :cond_5
    aget-wide v4, v9, v15

    .line 104
    .line 105
    invoke-direct {v0, v4, v5}, Lcom/facebook/react/uimanager/MatrixMathHelper;->isZero(D)Z

    .line 106
    .line 107
    .line 108
    move-result v4

    .line 109
    const/16 v5, 0xb

    .line 110
    .line 111
    const/16 v19, 0x7

    .line 112
    .line 113
    const/16 v20, 0x2

    .line 114
    .line 115
    move/from16 p0, v3

    .line 116
    .line 117
    if-eqz v4, :cond_6

    .line 118
    .line 119
    aget-wide v3, v9, v19

    .line 120
    .line 121
    invoke-direct {v0, v3, v4}, Lcom/facebook/react/uimanager/MatrixMathHelper;->isZero(D)Z

    .line 122
    .line 123
    .line 124
    move-result v3

    .line 125
    if-eqz v3, :cond_6

    .line 126
    .line 127
    aget-wide v3, v9, v5

    .line 128
    .line 129
    invoke-direct {v0, v3, v4}, Lcom/facebook/react/uimanager/MatrixMathHelper;->isZero(D)Z

    .line 130
    .line 131
    .line 132
    move-result v0

    .line 133
    if-eqz v0, :cond_6

    .line 134
    .line 135
    aput-wide v13, v2, v16

    .line 136
    .line 137
    aput-wide v13, v2, p0

    .line 138
    .line 139
    aput-wide v13, v2, v20

    .line 140
    .line 141
    aput-wide v17, v2, v15

    .line 142
    .line 143
    goto :goto_3

    .line 144
    :cond_6
    aget-wide v3, v9, v15

    .line 145
    .line 146
    aget-wide v17, v9, v19

    .line 147
    .line 148
    aget-wide v21, v9, v5

    .line 149
    .line 150
    aget-wide v23, v9, v10

    .line 151
    .line 152
    new-array v0, v12, [D

    .line 153
    .line 154
    aput-wide v3, v0, v16

    .line 155
    .line 156
    aput-wide v17, v0, p0

    .line 157
    .line 158
    aput-wide v21, v0, v20

    .line 159
    .line 160
    aput-wide v23, v0, v15

    .line 161
    .line 162
    invoke-static {v11}, Lcom/facebook/react/uimanager/MatrixMathHelper;->inverse([D)[D

    .line 163
    .line 164
    .line 165
    move-result-object v3

    .line 166
    invoke-static {v3}, Lcom/facebook/react/uimanager/MatrixMathHelper;->transpose([D)[D

    .line 167
    .line 168
    .line 169
    move-result-object v3

    .line 170
    invoke-static {v0, v3, v2}, Lcom/facebook/react/uimanager/MatrixMathHelper;->multiplyVectorByMatrix([D[D[D)V

    .line 171
    .line 172
    .line 173
    :goto_3
    const/16 v0, 0xc

    .line 174
    .line 175
    aget-wide v2, v9, v0

    .line 176
    .line 177
    aput-wide v2, v8, v16

    .line 178
    .line 179
    const/16 v0, 0xd

    .line 180
    .line 181
    aget-wide v2, v9, v0

    .line 182
    .line 183
    aput-wide v2, v8, p0

    .line 184
    .line 185
    const/16 v0, 0xe

    .line 186
    .line 187
    aget-wide v2, v9, v0

    .line 188
    .line 189
    aput-wide v2, v8, v20

    .line 190
    .line 191
    new-array v0, v15, [[D

    .line 192
    .line 193
    move/from16 v2, v16

    .line 194
    .line 195
    :goto_4
    if-ge v2, v15, :cond_7

    .line 196
    .line 197
    new-array v3, v15, [D

    .line 198
    .line 199
    aput-object v3, v0, v2

    .line 200
    .line 201
    add-int/lit8 v2, v2, 0x1

    .line 202
    .line 203
    goto :goto_4

    .line 204
    :cond_7
    move/from16 v2, v16

    .line 205
    .line 206
    :goto_5
    if-ge v2, v15, :cond_8

    .line 207
    .line 208
    aget-object v3, v0, v2

    .line 209
    .line 210
    shl-int/lit8 v4, v2, 0x2

    .line 211
    .line 212
    aget-wide v10, v9, v4

    .line 213
    .line 214
    aput-wide v10, v3, v16

    .line 215
    .line 216
    add-int/lit8 v5, v4, 0x1

    .line 217
    .line 218
    aget-wide v10, v9, v5

    .line 219
    .line 220
    aput-wide v10, v3, p0

    .line 221
    .line 222
    add-int/lit8 v4, v4, 0x2

    .line 223
    .line 224
    aget-wide v4, v9, v4

    .line 225
    .line 226
    aput-wide v4, v3, v20

    .line 227
    .line 228
    add-int/lit8 v2, v2, 0x1

    .line 229
    .line 230
    goto :goto_5

    .line 231
    :cond_8
    aget-object v2, v0, v16

    .line 232
    .line 233
    invoke-static {v2}, Lcom/facebook/react/uimanager/MatrixMathHelper;->v3Length([D)D

    .line 234
    .line 235
    .line 236
    move-result-wide v2

    .line 237
    aput-wide v2, v6, v16

    .line 238
    .line 239
    sget-object v4, Lcom/facebook/react/uimanager/MatrixMathHelper;->INSTANCE:Lcom/facebook/react/uimanager/MatrixMathHelper;

    .line 240
    .line 241
    aget-object v5, v0, v16

    .line 242
    .line 243
    invoke-direct {v4, v5, v2, v3}, Lcom/facebook/react/uimanager/MatrixMathHelper;->v3NormalizeInPlace([DD)V

    .line 244
    .line 245
    .line 246
    aget-object v2, v0, v16

    .line 247
    .line 248
    aget-object v3, v0, p0

    .line 249
    .line 250
    invoke-static {v2, v3}, Lcom/facebook/react/uimanager/MatrixMathHelper;->v3Dot([D[D)D

    .line 251
    .line 252
    .line 253
    move-result-wide v2

    .line 254
    aput-wide v2, v7, v16

    .line 255
    .line 256
    aget-object v22, v0, p0

    .line 257
    .line 258
    aget-object v23, v0, v16

    .line 259
    .line 260
    const-wide/high16 v24, 0x3ff0000000000000L    # 1.0

    .line 261
    .line 262
    neg-double v2, v2

    .line 263
    move-wide/from16 v26, v2

    .line 264
    .line 265
    move-object/from16 v21, v4

    .line 266
    .line 267
    invoke-direct/range {v21 .. v27}, Lcom/facebook/react/uimanager/MatrixMathHelper;->v3CombineInPlace([D[DDD)V

    .line 268
    .line 269
    .line 270
    move-object/from16 v2, v21

    .line 271
    .line 272
    aget-object v3, v0, p0

    .line 273
    .line 274
    invoke-static {v3}, Lcom/facebook/react/uimanager/MatrixMathHelper;->v3Length([D)D

    .line 275
    .line 276
    .line 277
    move-result-wide v3

    .line 278
    aput-wide v3, v6, p0

    .line 279
    .line 280
    aget-object v5, v0, p0

    .line 281
    .line 282
    invoke-direct {v2, v5, v3, v4}, Lcom/facebook/react/uimanager/MatrixMathHelper;->v3NormalizeInPlace([DD)V

    .line 283
    .line 284
    .line 285
    aget-wide v8, v7, v16

    .line 286
    .line 287
    div-double/2addr v8, v3

    .line 288
    aput-wide v8, v7, v16

    .line 289
    .line 290
    aget-object v3, v0, v16

    .line 291
    .line 292
    aget-object v4, v0, v20

    .line 293
    .line 294
    invoke-static {v3, v4}, Lcom/facebook/react/uimanager/MatrixMathHelper;->v3Dot([D[D)D

    .line 295
    .line 296
    .line 297
    move-result-wide v3

    .line 298
    aput-wide v3, v7, p0

    .line 299
    .line 300
    aget-object v22, v0, v20

    .line 301
    .line 302
    aget-object v23, v0, v16

    .line 303
    .line 304
    neg-double v3, v3

    .line 305
    move-wide/from16 v26, v3

    .line 306
    .line 307
    invoke-direct/range {v21 .. v27}, Lcom/facebook/react/uimanager/MatrixMathHelper;->v3CombineInPlace([D[DDD)V

    .line 308
    .line 309
    .line 310
    aget-object v2, v0, p0

    .line 311
    .line 312
    aget-object v3, v0, v20

    .line 313
    .line 314
    invoke-static {v2, v3}, Lcom/facebook/react/uimanager/MatrixMathHelper;->v3Dot([D[D)D

    .line 315
    .line 316
    .line 317
    move-result-wide v2

    .line 318
    aput-wide v2, v7, v20

    .line 319
    .line 320
    aget-object v22, v0, v20

    .line 321
    .line 322
    aget-object v23, v0, p0

    .line 323
    .line 324
    neg-double v2, v2

    .line 325
    move-wide/from16 v26, v2

    .line 326
    .line 327
    invoke-direct/range {v21 .. v27}, Lcom/facebook/react/uimanager/MatrixMathHelper;->v3CombineInPlace([D[DDD)V

    .line 328
    .line 329
    .line 330
    move-object/from16 v2, v21

    .line 331
    .line 332
    aget-object v3, v0, v20

    .line 333
    .line 334
    invoke-static {v3}, Lcom/facebook/react/uimanager/MatrixMathHelper;->v3Length([D)D

    .line 335
    .line 336
    .line 337
    move-result-wide v3

    .line 338
    aput-wide v3, v6, v20

    .line 339
    .line 340
    aget-object v5, v0, v20

    .line 341
    .line 342
    invoke-direct {v2, v5, v3, v4}, Lcom/facebook/react/uimanager/MatrixMathHelper;->v3NormalizeInPlace([DD)V

    .line 343
    .line 344
    .line 345
    aget-wide v8, v7, p0

    .line 346
    .line 347
    div-double/2addr v8, v3

    .line 348
    aput-wide v8, v7, p0

    .line 349
    .line 350
    aget-wide v8, v7, v20

    .line 351
    .line 352
    div-double/2addr v8, v3

    .line 353
    aput-wide v8, v7, v20

    .line 354
    .line 355
    aget-object v2, v0, p0

    .line 356
    .line 357
    aget-object v3, v0, v20

    .line 358
    .line 359
    invoke-static {v2, v3}, Lcom/facebook/react/uimanager/MatrixMathHelper;->v3Cross([D[D)[D

    .line 360
    .line 361
    .line 362
    move-result-object v2

    .line 363
    aget-object v3, v0, v16

    .line 364
    .line 365
    invoke-static {v3, v2}, Lcom/facebook/react/uimanager/MatrixMathHelper;->v3Dot([D[D)D

    .line 366
    .line 367
    .line 368
    move-result-wide v2

    .line 369
    cmpg-double v2, v2, v13

    .line 370
    .line 371
    if-gez v2, :cond_9

    .line 372
    .line 373
    move/from16 v2, v16

    .line 374
    .line 375
    :goto_6
    if-ge v2, v15, :cond_9

    .line 376
    .line 377
    aget-wide v3, v6, v2

    .line 378
    .line 379
    const-wide/high16 v7, -0x4010000000000000L    # -1.0

    .line 380
    .line 381
    mul-double/2addr v3, v7

    .line 382
    aput-wide v3, v6, v2

    .line 383
    .line 384
    aget-object v3, v0, v2

    .line 385
    .line 386
    aget-wide v4, v3, v16

    .line 387
    .line 388
    mul-double/2addr v4, v7

    .line 389
    aput-wide v4, v3, v16

    .line 390
    .line 391
    aget-wide v4, v3, p0

    .line 392
    .line 393
    mul-double/2addr v4, v7

    .line 394
    aput-wide v4, v3, p0

    .line 395
    .line 396
    aget-wide v4, v3, v20

    .line 397
    .line 398
    mul-double/2addr v4, v7

    .line 399
    aput-wide v4, v3, v20

    .line 400
    .line 401
    add-int/lit8 v2, v2, 0x1

    .line 402
    .line 403
    goto :goto_6

    .line 404
    :cond_9
    aget-object v2, v0, v20

    .line 405
    .line 406
    aget-wide v3, v2, p0

    .line 407
    .line 408
    aget-wide v5, v2, v20

    .line 409
    .line 410
    invoke-static {v3, v4, v5, v6}, Ljava/lang/Math;->atan2(DD)D

    .line 411
    .line 412
    .line 413
    move-result-wide v2

    .line 414
    neg-double v2, v2

    .line 415
    const-wide v4, 0x404ca5dc1a63c1f8L    # 57.29577951308232

    .line 416
    .line 417
    .line 418
    .line 419
    .line 420
    mul-double/2addr v2, v4

    .line 421
    invoke-static {v2, v3}, Lcom/facebook/react/uimanager/MatrixMathHelper;->roundTo3Places(D)D

    .line 422
    .line 423
    .line 424
    move-result-wide v2

    .line 425
    aput-wide v2, v1, v16

    .line 426
    .line 427
    aget-object v2, v0, v20

    .line 428
    .line 429
    aget-wide v6, v2, v16

    .line 430
    .line 431
    neg-double v6, v6

    .line 432
    aget-wide v8, v2, p0

    .line 433
    .line 434
    mul-double/2addr v8, v8

    .line 435
    aget-wide v10, v2, v20

    .line 436
    .line 437
    mul-double/2addr v10, v10

    .line 438
    add-double/2addr v10, v8

    .line 439
    invoke-static {v10, v11}, Ljava/lang/Math;->sqrt(D)D

    .line 440
    .line 441
    .line 442
    move-result-wide v2

    .line 443
    invoke-static {v6, v7, v2, v3}, Ljava/lang/Math;->atan2(DD)D

    .line 444
    .line 445
    .line 446
    move-result-wide v2

    .line 447
    neg-double v2, v2

    .line 448
    mul-double/2addr v2, v4

    .line 449
    invoke-static {v2, v3}, Lcom/facebook/react/uimanager/MatrixMathHelper;->roundTo3Places(D)D

    .line 450
    .line 451
    .line 452
    move-result-wide v2

    .line 453
    aput-wide v2, v1, p0

    .line 454
    .line 455
    aget-object v2, v0, p0

    .line 456
    .line 457
    aget-wide v6, v2, v16

    .line 458
    .line 459
    aget-object v0, v0, v16

    .line 460
    .line 461
    aget-wide v2, v0, v16

    .line 462
    .line 463
    invoke-static {v6, v7, v2, v3}, Ljava/lang/Math;->atan2(DD)D

    .line 464
    .line 465
    .line 466
    move-result-wide v2

    .line 467
    neg-double v2, v2

    .line 468
    mul-double/2addr v2, v4

    .line 469
    invoke-static {v2, v3}, Lcom/facebook/react/uimanager/MatrixMathHelper;->roundTo3Places(D)D

    .line 470
    .line 471
    .line 472
    move-result-wide v2

    .line 473
    aput-wide v2, v1, v20

    .line 474
    .line 475
    return-void
.end method

.method public static final degreesToRadians(D)D
    .locals 2

    .line 1
    const-wide v0, 0x400921fb54442d18L    # Math.PI

    .line 2
    .line 3
    .line 4
    .line 5
    .line 6
    mul-double/2addr p0, v0

    .line 7
    const-wide v0, 0x4066800000000000L    # 180.0

    .line 8
    .line 9
    .line 10
    .line 11
    .line 12
    div-double/2addr p0, v0

    .line 13
    return-wide p0
.end method

.method public static final determinant([D)D
    .locals 48

    .line 1
    invoke-virtual/range {p0 .. p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    aget-wide v0, p0, v0

    .line 6
    .line 7
    const/4 v2, 0x1

    .line 8
    aget-wide v2, p0, v2

    .line 9
    .line 10
    const/4 v4, 0x2

    .line 11
    aget-wide v4, p0, v4

    .line 12
    .line 13
    const/4 v6, 0x3

    .line 14
    aget-wide v6, p0, v6

    .line 15
    .line 16
    const/4 v8, 0x4

    .line 17
    aget-wide v8, p0, v8

    .line 18
    .line 19
    const/4 v10, 0x5

    .line 20
    aget-wide v10, p0, v10

    .line 21
    .line 22
    const/4 v12, 0x6

    .line 23
    aget-wide v12, p0, v12

    .line 24
    .line 25
    const/4 v14, 0x7

    .line 26
    aget-wide v14, p0, v14

    .line 27
    .line 28
    const/16 v16, 0x8

    .line 29
    .line 30
    aget-wide v16, p0, v16

    .line 31
    .line 32
    const/16 v18, 0x9

    .line 33
    .line 34
    aget-wide v18, p0, v18

    .line 35
    .line 36
    const/16 v20, 0xa

    .line 37
    .line 38
    aget-wide v20, p0, v20

    .line 39
    .line 40
    const/16 v22, 0xb

    .line 41
    .line 42
    aget-wide v22, p0, v22

    .line 43
    .line 44
    const/16 v24, 0xc

    .line 45
    .line 46
    aget-wide v24, p0, v24

    .line 47
    .line 48
    const/16 v26, 0xd

    .line 49
    .line 50
    aget-wide v26, p0, v26

    .line 51
    .line 52
    const/16 v28, 0xe

    .line 53
    .line 54
    aget-wide v28, p0, v28

    .line 55
    .line 56
    const/16 v30, 0xf

    .line 57
    .line 58
    aget-wide v30, p0, v30

    .line 59
    .line 60
    mul-double v32, v6, v12

    .line 61
    .line 62
    mul-double v34, v32, v18

    .line 63
    .line 64
    mul-double v34, v34, v24

    .line 65
    .line 66
    mul-double v36, v4, v14

    .line 67
    .line 68
    mul-double v38, v36, v18

    .line 69
    .line 70
    mul-double v38, v38, v24

    .line 71
    .line 72
    sub-double v34, v34, v38

    .line 73
    .line 74
    mul-double v38, v6, v10

    .line 75
    .line 76
    mul-double v40, v38, v20

    .line 77
    .line 78
    mul-double v40, v40, v24

    .line 79
    .line 80
    sub-double v34, v34, v40

    .line 81
    .line 82
    mul-double v40, v2, v14

    .line 83
    .line 84
    mul-double v42, v40, v20

    .line 85
    .line 86
    mul-double v42, v42, v24

    .line 87
    .line 88
    add-double v42, v42, v34

    .line 89
    .line 90
    mul-double v34, v4, v10

    .line 91
    .line 92
    mul-double v44, v34, v22

    .line 93
    .line 94
    mul-double v44, v44, v24

    .line 95
    .line 96
    add-double v44, v44, v42

    .line 97
    .line 98
    mul-double v42, v2, v12

    .line 99
    .line 100
    mul-double v46, v42, v22

    .line 101
    .line 102
    mul-double v46, v46, v24

    .line 103
    .line 104
    sub-double v44, v44, v46

    .line 105
    .line 106
    mul-double v32, v32, v16

    .line 107
    .line 108
    mul-double v32, v32, v26

    .line 109
    .line 110
    sub-double v44, v44, v32

    .line 111
    .line 112
    mul-double v36, v36, v16

    .line 113
    .line 114
    mul-double v36, v36, v26

    .line 115
    .line 116
    add-double v36, v36, v44

    .line 117
    .line 118
    mul-double/2addr v6, v8

    .line 119
    mul-double v24, v6, v20

    .line 120
    .line 121
    mul-double v24, v24, v26

    .line 122
    .line 123
    add-double v24, v24, v36

    .line 124
    .line 125
    mul-double/2addr v14, v0

    .line 126
    mul-double v32, v14, v20

    .line 127
    .line 128
    mul-double v32, v32, v26

    .line 129
    .line 130
    sub-double v24, v24, v32

    .line 131
    .line 132
    mul-double/2addr v4, v8

    .line 133
    mul-double v32, v4, v22

    .line 134
    .line 135
    mul-double v32, v32, v26

    .line 136
    .line 137
    sub-double v24, v24, v32

    .line 138
    .line 139
    mul-double/2addr v12, v0

    .line 140
    mul-double v32, v12, v22

    .line 141
    .line 142
    mul-double v32, v32, v26

    .line 143
    .line 144
    add-double v32, v32, v24

    .line 145
    .line 146
    mul-double v38, v38, v16

    .line 147
    .line 148
    mul-double v38, v38, v28

    .line 149
    .line 150
    add-double v38, v38, v32

    .line 151
    .line 152
    mul-double v40, v40, v16

    .line 153
    .line 154
    mul-double v40, v40, v28

    .line 155
    .line 156
    sub-double v38, v38, v40

    .line 157
    .line 158
    mul-double v6, v6, v18

    .line 159
    .line 160
    mul-double v6, v6, v28

    .line 161
    .line 162
    sub-double v38, v38, v6

    .line 163
    .line 164
    mul-double v14, v14, v18

    .line 165
    .line 166
    mul-double v14, v14, v28

    .line 167
    .line 168
    add-double v14, v14, v38

    .line 169
    .line 170
    mul-double/2addr v2, v8

    .line 171
    mul-double v6, v2, v22

    .line 172
    .line 173
    mul-double v6, v6, v28

    .line 174
    .line 175
    add-double/2addr v6, v14

    .line 176
    mul-double/2addr v0, v10

    .line 177
    mul-double v22, v22, v0

    .line 178
    .line 179
    mul-double v22, v22, v28

    .line 180
    .line 181
    sub-double v6, v6, v22

    .line 182
    .line 183
    mul-double v34, v34, v16

    .line 184
    .line 185
    mul-double v34, v34, v30

    .line 186
    .line 187
    sub-double v6, v6, v34

    .line 188
    .line 189
    mul-double v42, v42, v16

    .line 190
    .line 191
    mul-double v42, v42, v30

    .line 192
    .line 193
    add-double v42, v42, v6

    .line 194
    .line 195
    mul-double v4, v4, v18

    .line 196
    .line 197
    mul-double v4, v4, v30

    .line 198
    .line 199
    add-double v4, v4, v42

    .line 200
    .line 201
    mul-double v12, v12, v18

    .line 202
    .line 203
    mul-double v12, v12, v30

    .line 204
    .line 205
    sub-double/2addr v4, v12

    .line 206
    mul-double v2, v2, v20

    .line 207
    .line 208
    mul-double v2, v2, v30

    .line 209
    .line 210
    sub-double/2addr v4, v2

    .line 211
    mul-double v0, v0, v20

    .line 212
    .line 213
    mul-double v0, v0, v30

    .line 214
    .line 215
    add-double/2addr v0, v4

    .line 216
    return-wide v0
.end method

.method public static final inverse([D)[D
    .locals 110

    .line 1
    invoke-virtual/range {p0 .. p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static/range {p0 .. p0}, Lcom/facebook/react/uimanager/MatrixMathHelper;->determinant([D)D

    .line 5
    .line 6
    .line 7
    move-result-wide v0

    .line 8
    sget-object v2, Lcom/facebook/react/uimanager/MatrixMathHelper;->INSTANCE:Lcom/facebook/react/uimanager/MatrixMathHelper;

    .line 9
    .line 10
    invoke-direct {v2, v0, v1}, Lcom/facebook/react/uimanager/MatrixMathHelper;->isZero(D)Z

    .line 11
    .line 12
    .line 13
    move-result v2

    .line 14
    if-eqz v2, :cond_0

    .line 15
    .line 16
    return-object p0

    .line 17
    :cond_0
    const/4 v2, 0x0

    .line 18
    aget-wide v3, p0, v2

    .line 19
    .line 20
    const/4 v5, 0x1

    .line 21
    aget-wide v6, p0, v5

    .line 22
    .line 23
    const/4 v8, 0x2

    .line 24
    aget-wide v9, p0, v8

    .line 25
    .line 26
    const/4 v11, 0x3

    .line 27
    aget-wide v12, p0, v11

    .line 28
    .line 29
    const/4 v14, 0x4

    .line 30
    aget-wide v15, p0, v14

    .line 31
    .line 32
    const/16 v17, 0x5

    .line 33
    .line 34
    aget-wide v18, p0, v17

    .line 35
    .line 36
    const/16 v20, 0x6

    .line 37
    .line 38
    aget-wide v21, p0, v20

    .line 39
    .line 40
    const/16 v23, 0x7

    .line 41
    .line 42
    aget-wide v24, p0, v23

    .line 43
    .line 44
    const/16 v26, 0x8

    .line 45
    .line 46
    aget-wide v27, p0, v26

    .line 47
    .line 48
    const/16 v29, 0x9

    .line 49
    .line 50
    aget-wide v30, p0, v29

    .line 51
    .line 52
    const/16 v32, 0xa

    .line 53
    .line 54
    aget-wide v33, p0, v32

    .line 55
    .line 56
    const/16 v35, 0xb

    .line 57
    .line 58
    aget-wide v36, p0, v35

    .line 59
    .line 60
    const/16 v38, 0xc

    .line 61
    .line 62
    aget-wide v39, p0, v38

    .line 63
    .line 64
    const/16 v41, 0xd

    .line 65
    .line 66
    aget-wide v42, p0, v41

    .line 67
    .line 68
    const/16 v44, 0xe

    .line 69
    .line 70
    aget-wide v45, p0, v44

    .line 71
    .line 72
    const/16 v47, 0xf

    .line 73
    .line 74
    aget-wide v48, p0, v47

    .line 75
    .line 76
    mul-double v50, v21, v36

    .line 77
    .line 78
    mul-double v52, v50, v42

    .line 79
    .line 80
    mul-double v54, v24, v33

    .line 81
    .line 82
    mul-double v56, v54, v42

    .line 83
    .line 84
    sub-double v52, v52, v56

    .line 85
    .line 86
    mul-double v56, v24, v30

    .line 87
    .line 88
    mul-double v58, v56, v45

    .line 89
    .line 90
    add-double v58, v58, v52

    .line 91
    .line 92
    mul-double v52, v18, v36

    .line 93
    .line 94
    mul-double v60, v52, v45

    .line 95
    .line 96
    sub-double v58, v58, v60

    .line 97
    .line 98
    mul-double v60, v21, v30

    .line 99
    .line 100
    mul-double v62, v60, v48

    .line 101
    .line 102
    sub-double v58, v58, v62

    .line 103
    .line 104
    mul-double v62, v18, v33

    .line 105
    .line 106
    mul-double v64, v62, v48

    .line 107
    .line 108
    add-double v64, v64, v58

    .line 109
    .line 110
    div-double v64, v64, v0

    .line 111
    .line 112
    mul-double v58, v12, v33

    .line 113
    .line 114
    mul-double v66, v58, v42

    .line 115
    .line 116
    mul-double v68, v9, v36

    .line 117
    .line 118
    mul-double v70, v68, v42

    .line 119
    .line 120
    sub-double v66, v66, v70

    .line 121
    .line 122
    mul-double v70, v12, v30

    .line 123
    .line 124
    mul-double v72, v70, v45

    .line 125
    .line 126
    sub-double v66, v66, v72

    .line 127
    .line 128
    mul-double v72, v6, v36

    .line 129
    .line 130
    mul-double v74, v72, v45

    .line 131
    .line 132
    add-double v74, v74, v66

    .line 133
    .line 134
    mul-double v66, v9, v30

    .line 135
    .line 136
    mul-double v76, v66, v48

    .line 137
    .line 138
    add-double v76, v76, v74

    .line 139
    .line 140
    mul-double v74, v6, v33

    .line 141
    .line 142
    mul-double v78, v74, v48

    .line 143
    .line 144
    sub-double v76, v76, v78

    .line 145
    .line 146
    div-double v76, v76, v0

    .line 147
    .line 148
    mul-double v78, v9, v24

    .line 149
    .line 150
    mul-double v80, v78, v42

    .line 151
    .line 152
    mul-double v82, v12, v21

    .line 153
    .line 154
    mul-double v84, v82, v42

    .line 155
    .line 156
    sub-double v80, v80, v84

    .line 157
    .line 158
    mul-double v84, v12, v18

    .line 159
    .line 160
    mul-double v86, v84, v45

    .line 161
    .line 162
    add-double v86, v86, v80

    .line 163
    .line 164
    mul-double v80, v6, v24

    .line 165
    .line 166
    mul-double v88, v80, v45

    .line 167
    .line 168
    sub-double v86, v86, v88

    .line 169
    .line 170
    mul-double v88, v9, v18

    .line 171
    .line 172
    mul-double v90, v88, v48

    .line 173
    .line 174
    sub-double v86, v86, v90

    .line 175
    .line 176
    mul-double v90, v6, v21

    .line 177
    .line 178
    mul-double v92, v90, v48

    .line 179
    .line 180
    add-double v92, v92, v86

    .line 181
    .line 182
    div-double v92, v92, v0

    .line 183
    .line 184
    mul-double v86, v82, v30

    .line 185
    .line 186
    mul-double v94, v78, v30

    .line 187
    .line 188
    sub-double v86, v86, v94

    .line 189
    .line 190
    mul-double v94, v84, v33

    .line 191
    .line 192
    sub-double v86, v86, v94

    .line 193
    .line 194
    mul-double v94, v80, v33

    .line 195
    .line 196
    add-double v94, v94, v86

    .line 197
    .line 198
    mul-double v86, v88, v36

    .line 199
    .line 200
    add-double v86, v86, v94

    .line 201
    .line 202
    mul-double v94, v90, v36

    .line 203
    .line 204
    sub-double v86, v86, v94

    .line 205
    .line 206
    div-double v86, v86, v0

    .line 207
    .line 208
    mul-double v54, v54, v39

    .line 209
    .line 210
    mul-double v50, v50, v39

    .line 211
    .line 212
    sub-double v54, v54, v50

    .line 213
    .line 214
    mul-double v50, v24, v27

    .line 215
    .line 216
    mul-double v94, v50, v45

    .line 217
    .line 218
    sub-double v54, v54, v94

    .line 219
    .line 220
    mul-double v94, v15, v36

    .line 221
    .line 222
    mul-double v96, v94, v45

    .line 223
    .line 224
    add-double v96, v96, v54

    .line 225
    .line 226
    mul-double v54, v21, v27

    .line 227
    .line 228
    mul-double v98, v54, v48

    .line 229
    .line 230
    add-double v98, v98, v96

    .line 231
    .line 232
    mul-double v96, v15, v33

    .line 233
    .line 234
    mul-double v100, v96, v48

    .line 235
    .line 236
    sub-double v98, v98, v100

    .line 237
    .line 238
    div-double v98, v98, v0

    .line 239
    .line 240
    mul-double v68, v68, v39

    .line 241
    .line 242
    mul-double v58, v58, v39

    .line 243
    .line 244
    sub-double v68, v68, v58

    .line 245
    .line 246
    mul-double v58, v12, v27

    .line 247
    .line 248
    mul-double v100, v58, v45

    .line 249
    .line 250
    add-double v100, v100, v68

    .line 251
    .line 252
    mul-double v68, v3, v36

    .line 253
    .line 254
    mul-double v102, v68, v45

    .line 255
    .line 256
    sub-double v100, v100, v102

    .line 257
    .line 258
    mul-double v102, v9, v27

    .line 259
    .line 260
    mul-double v104, v102, v48

    .line 261
    .line 262
    sub-double v100, v100, v104

    .line 263
    .line 264
    mul-double v104, v3, v33

    .line 265
    .line 266
    mul-double v106, v104, v48

    .line 267
    .line 268
    add-double v106, v106, v100

    .line 269
    .line 270
    div-double v106, v106, v0

    .line 271
    .line 272
    mul-double v100, v82, v39

    .line 273
    .line 274
    mul-double v108, v78, v39

    .line 275
    .line 276
    sub-double v100, v100, v108

    .line 277
    .line 278
    mul-double/2addr v12, v15

    .line 279
    mul-double v108, v12, v45

    .line 280
    .line 281
    sub-double v100, v100, v108

    .line 282
    .line 283
    mul-double v24, v24, v3

    .line 284
    .line 285
    mul-double v108, v24, v45

    .line 286
    .line 287
    add-double v108, v108, v100

    .line 288
    .line 289
    mul-double/2addr v9, v15

    .line 290
    mul-double v100, v9, v48

    .line 291
    .line 292
    add-double v100, v100, v108

    .line 293
    .line 294
    mul-double v21, v21, v3

    .line 295
    .line 296
    mul-double v108, v21, v48

    .line 297
    .line 298
    sub-double v100, v100, v108

    .line 299
    .line 300
    div-double v100, v100, v0

    .line 301
    .line 302
    mul-double v78, v78, v27

    .line 303
    .line 304
    mul-double v82, v82, v27

    .line 305
    .line 306
    sub-double v78, v78, v82

    .line 307
    .line 308
    mul-double v82, v12, v33

    .line 309
    .line 310
    add-double v82, v82, v78

    .line 311
    .line 312
    mul-double v78, v24, v33

    .line 313
    .line 314
    sub-double v82, v82, v78

    .line 315
    .line 316
    mul-double v78, v9, v36

    .line 317
    .line 318
    sub-double v82, v82, v78

    .line 319
    .line 320
    mul-double v78, v21, v36

    .line 321
    .line 322
    add-double v78, v78, v82

    .line 323
    .line 324
    div-double v78, v78, v0

    .line 325
    .line 326
    mul-double v52, v52, v39

    .line 327
    .line 328
    mul-double v56, v56, v39

    .line 329
    .line 330
    sub-double v52, v52, v56

    .line 331
    .line 332
    mul-double v50, v50, v42

    .line 333
    .line 334
    add-double v50, v50, v52

    .line 335
    .line 336
    mul-double v94, v94, v42

    .line 337
    .line 338
    sub-double v50, v50, v94

    .line 339
    .line 340
    mul-double v52, v18, v27

    .line 341
    .line 342
    mul-double v56, v52, v48

    .line 343
    .line 344
    sub-double v50, v50, v56

    .line 345
    .line 346
    mul-double v56, v15, v30

    .line 347
    .line 348
    mul-double v82, v56, v48

    .line 349
    .line 350
    add-double v82, v82, v50

    .line 351
    .line 352
    div-double v82, v82, v0

    .line 353
    .line 354
    mul-double v70, v70, v39

    .line 355
    .line 356
    mul-double v72, v72, v39

    .line 357
    .line 358
    sub-double v70, v70, v72

    .line 359
    .line 360
    mul-double v58, v58, v42

    .line 361
    .line 362
    sub-double v70, v70, v58

    .line 363
    .line 364
    mul-double v68, v68, v42

    .line 365
    .line 366
    add-double v68, v68, v70

    .line 367
    .line 368
    mul-double v50, v6, v27

    .line 369
    .line 370
    mul-double v58, v50, v48

    .line 371
    .line 372
    add-double v58, v58, v68

    .line 373
    .line 374
    mul-double v68, v3, v30

    .line 375
    .line 376
    mul-double v70, v68, v48

    .line 377
    .line 378
    sub-double v58, v58, v70

    .line 379
    .line 380
    div-double v58, v58, v0

    .line 381
    .line 382
    mul-double v70, v80, v39

    .line 383
    .line 384
    mul-double v72, v84, v39

    .line 385
    .line 386
    sub-double v70, v70, v72

    .line 387
    .line 388
    mul-double v72, v12, v42

    .line 389
    .line 390
    add-double v72, v72, v70

    .line 391
    .line 392
    mul-double v70, v24, v42

    .line 393
    .line 394
    sub-double v72, v72, v70

    .line 395
    .line 396
    mul-double/2addr v6, v15

    .line 397
    mul-double v15, v6, v48

    .line 398
    .line 399
    sub-double v72, v72, v15

    .line 400
    .line 401
    mul-double v3, v3, v18

    .line 402
    .line 403
    mul-double v48, v48, v3

    .line 404
    .line 405
    add-double v48, v48, v72

    .line 406
    .line 407
    div-double v48, v48, v0

    .line 408
    .line 409
    mul-double v84, v84, v27

    .line 410
    .line 411
    mul-double v80, v80, v27

    .line 412
    .line 413
    sub-double v84, v84, v80

    .line 414
    .line 415
    mul-double v12, v12, v30

    .line 416
    .line 417
    sub-double v84, v84, v12

    .line 418
    .line 419
    mul-double v24, v24, v30

    .line 420
    .line 421
    add-double v24, v24, v84

    .line 422
    .line 423
    mul-double v12, v6, v36

    .line 424
    .line 425
    add-double v12, v12, v24

    .line 426
    .line 427
    mul-double v36, v36, v3

    .line 428
    .line 429
    sub-double v12, v12, v36

    .line 430
    .line 431
    div-double/2addr v12, v0

    .line 432
    mul-double v60, v60, v39

    .line 433
    .line 434
    mul-double v62, v62, v39

    .line 435
    .line 436
    sub-double v60, v60, v62

    .line 437
    .line 438
    mul-double v54, v54, v42

    .line 439
    .line 440
    sub-double v60, v60, v54

    .line 441
    .line 442
    mul-double v96, v96, v42

    .line 443
    .line 444
    add-double v96, v96, v60

    .line 445
    .line 446
    mul-double v52, v52, v45

    .line 447
    .line 448
    add-double v52, v52, v96

    .line 449
    .line 450
    mul-double v56, v56, v45

    .line 451
    .line 452
    sub-double v52, v52, v56

    .line 453
    .line 454
    div-double v52, v52, v0

    .line 455
    .line 456
    mul-double v74, v74, v39

    .line 457
    .line 458
    mul-double v66, v66, v39

    .line 459
    .line 460
    sub-double v74, v74, v66

    .line 461
    .line 462
    mul-double v102, v102, v42

    .line 463
    .line 464
    add-double v102, v102, v74

    .line 465
    .line 466
    mul-double v104, v104, v42

    .line 467
    .line 468
    sub-double v102, v102, v104

    .line 469
    .line 470
    mul-double v50, v50, v45

    .line 471
    .line 472
    sub-double v102, v102, v50

    .line 473
    .line 474
    mul-double v68, v68, v45

    .line 475
    .line 476
    add-double v68, v68, v102

    .line 477
    .line 478
    div-double v68, v68, v0

    .line 479
    .line 480
    mul-double v15, v88, v39

    .line 481
    .line 482
    mul-double v39, v39, v90

    .line 483
    .line 484
    sub-double v15, v15, v39

    .line 485
    .line 486
    mul-double v18, v9, v42

    .line 487
    .line 488
    sub-double v15, v15, v18

    .line 489
    .line 490
    mul-double v42, v42, v21

    .line 491
    .line 492
    add-double v42, v42, v15

    .line 493
    .line 494
    mul-double v15, v6, v45

    .line 495
    .line 496
    add-double v15, v15, v42

    .line 497
    .line 498
    mul-double v45, v45, v3

    .line 499
    .line 500
    sub-double v15, v15, v45

    .line 501
    .line 502
    div-double/2addr v15, v0

    .line 503
    mul-double v90, v90, v27

    .line 504
    .line 505
    mul-double v88, v88, v27

    .line 506
    .line 507
    sub-double v90, v90, v88

    .line 508
    .line 509
    mul-double v9, v9, v30

    .line 510
    .line 511
    add-double v9, v9, v90

    .line 512
    .line 513
    mul-double v21, v21, v30

    .line 514
    .line 515
    sub-double v9, v9, v21

    .line 516
    .line 517
    mul-double v6, v6, v33

    .line 518
    .line 519
    sub-double/2addr v9, v6

    .line 520
    mul-double v3, v3, v33

    .line 521
    .line 522
    add-double/2addr v3, v9

    .line 523
    div-double/2addr v3, v0

    .line 524
    const/16 v0, 0x10

    .line 525
    .line 526
    new-array v0, v0, [D

    .line 527
    .line 528
    aput-wide v64, v0, v2

    .line 529
    .line 530
    aput-wide v76, v0, v5

    .line 531
    .line 532
    aput-wide v92, v0, v8

    .line 533
    .line 534
    aput-wide v86, v0, v11

    .line 535
    .line 536
    aput-wide v98, v0, v14

    .line 537
    .line 538
    aput-wide v106, v0, v17

    .line 539
    .line 540
    aput-wide v100, v0, v20

    .line 541
    .line 542
    aput-wide v78, v0, v23

    .line 543
    .line 544
    aput-wide v82, v0, v26

    .line 545
    .line 546
    aput-wide v58, v0, v29

    .line 547
    .line 548
    aput-wide v48, v0, v32

    .line 549
    .line 550
    aput-wide v12, v0, v35

    .line 551
    .line 552
    aput-wide v52, v0, v38

    .line 553
    .line 554
    aput-wide v68, v0, v41

    .line 555
    .line 556
    aput-wide v15, v0, v44

    .line 557
    .line 558
    aput-wide v3, v0, v47

    .line 559
    .line 560
    return-object v0
.end method

.method private final isZero(D)Z
    .locals 2

    .line 1
    const-wide v0, -0x411b074a771c970fL    # -1.0E-5

    .line 2
    .line 3
    .line 4
    .line 5
    .line 6
    cmpl-double p0, p1, v0

    .line 7
    .line 8
    if-lez p0, :cond_0

    .line 9
    .line 10
    const-wide v0, 0x3ee4f8b588e368f1L    # 1.0E-5

    .line 11
    .line 12
    .line 13
    .line 14
    .line 15
    cmpg-double p0, p1, v0

    .line 16
    .line 17
    if-gez p0, :cond_0

    .line 18
    .line 19
    const/4 p0, 0x1

    .line 20
    return p0

    .line 21
    :cond_0
    const/4 p0, 0x0

    .line 22
    return p0
.end method

.method public static final multiplyInto([D[D[D)V
    .locals 60

    .line 1
    invoke-virtual/range {p0 .. p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual/range {p2 .. p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    const/4 v0, 0x0

    .line 11
    aget-wide v1, p1, v0

    .line 12
    .line 13
    const/4 v3, 0x1

    .line 14
    aget-wide v4, p1, v3

    .line 15
    .line 16
    const/4 v6, 0x2

    .line 17
    aget-wide v7, p1, v6

    .line 18
    .line 19
    const/4 v9, 0x3

    .line 20
    aget-wide v10, p1, v9

    .line 21
    .line 22
    const/4 v12, 0x4

    .line 23
    aget-wide v13, p1, v12

    .line 24
    .line 25
    const/4 v15, 0x5

    .line 26
    aget-wide v16, p1, v15

    .line 27
    .line 28
    const/16 v18, 0x6

    .line 29
    .line 30
    aget-wide v19, p1, v18

    .line 31
    .line 32
    const/16 v21, 0x7

    .line 33
    .line 34
    aget-wide v22, p1, v21

    .line 35
    .line 36
    const/16 v24, 0x8

    .line 37
    .line 38
    aget-wide v25, p1, v24

    .line 39
    .line 40
    const/16 v27, 0x9

    .line 41
    .line 42
    aget-wide v28, p1, v27

    .line 43
    .line 44
    const/16 v30, 0xa

    .line 45
    .line 46
    aget-wide v31, p1, v30

    .line 47
    .line 48
    const/16 v33, 0xb

    .line 49
    .line 50
    aget-wide v34, p1, v33

    .line 51
    .line 52
    const/16 v36, 0xc

    .line 53
    .line 54
    aget-wide v37, p1, v36

    .line 55
    .line 56
    const/16 v39, 0xd

    .line 57
    .line 58
    aget-wide v40, p1, v39

    .line 59
    .line 60
    const/16 v42, 0xe

    .line 61
    .line 62
    aget-wide v43, p1, v42

    .line 63
    .line 64
    const/16 v45, 0xf

    .line 65
    .line 66
    aget-wide v46, p1, v45

    .line 67
    .line 68
    aget-wide v48, p2, v0

    .line 69
    .line 70
    aget-wide v50, p2, v3

    .line 71
    .line 72
    aget-wide v52, p2, v6

    .line 73
    .line 74
    aget-wide v54, p2, v9

    .line 75
    .line 76
    mul-double v56, v48, v1

    .line 77
    .line 78
    mul-double v58, v50, v13

    .line 79
    .line 80
    add-double v58, v58, v56

    .line 81
    .line 82
    mul-double v56, v52, v25

    .line 83
    .line 84
    add-double v56, v56, v58

    .line 85
    .line 86
    mul-double v58, v54, v37

    .line 87
    .line 88
    add-double v58, v58, v56

    .line 89
    .line 90
    aput-wide v58, p0, v0

    .line 91
    .line 92
    mul-double v56, v48, v4

    .line 93
    .line 94
    mul-double v58, v50, v16

    .line 95
    .line 96
    add-double v58, v58, v56

    .line 97
    .line 98
    mul-double v56, v52, v28

    .line 99
    .line 100
    add-double v56, v56, v58

    .line 101
    .line 102
    mul-double v58, v54, v40

    .line 103
    .line 104
    add-double v58, v58, v56

    .line 105
    .line 106
    aput-wide v58, p0, v3

    .line 107
    .line 108
    mul-double v56, v48, v7

    .line 109
    .line 110
    mul-double v58, v50, v19

    .line 111
    .line 112
    add-double v58, v58, v56

    .line 113
    .line 114
    mul-double v56, v52, v31

    .line 115
    .line 116
    add-double v56, v56, v58

    .line 117
    .line 118
    mul-double v58, v54, v43

    .line 119
    .line 120
    add-double v58, v58, v56

    .line 121
    .line 122
    aput-wide v58, p0, v6

    .line 123
    .line 124
    mul-double v48, v48, v10

    .line 125
    .line 126
    mul-double v50, v50, v22

    .line 127
    .line 128
    add-double v50, v50, v48

    .line 129
    .line 130
    mul-double v52, v52, v34

    .line 131
    .line 132
    add-double v52, v52, v50

    .line 133
    .line 134
    mul-double v54, v54, v46

    .line 135
    .line 136
    add-double v54, v54, v52

    .line 137
    .line 138
    aput-wide v54, p0, v9

    .line 139
    .line 140
    aget-wide v48, p2, v12

    .line 141
    .line 142
    aget-wide v50, p2, v15

    .line 143
    .line 144
    aget-wide v52, p2, v18

    .line 145
    .line 146
    aget-wide v54, p2, v21

    .line 147
    .line 148
    mul-double v56, v48, v1

    .line 149
    .line 150
    mul-double v58, v50, v13

    .line 151
    .line 152
    add-double v58, v58, v56

    .line 153
    .line 154
    mul-double v56, v52, v25

    .line 155
    .line 156
    add-double v56, v56, v58

    .line 157
    .line 158
    mul-double v58, v54, v37

    .line 159
    .line 160
    add-double v58, v58, v56

    .line 161
    .line 162
    aput-wide v58, p0, v12

    .line 163
    .line 164
    mul-double v56, v48, v4

    .line 165
    .line 166
    mul-double v58, v50, v16

    .line 167
    .line 168
    add-double v58, v58, v56

    .line 169
    .line 170
    mul-double v56, v52, v28

    .line 171
    .line 172
    add-double v56, v56, v58

    .line 173
    .line 174
    mul-double v58, v54, v40

    .line 175
    .line 176
    add-double v58, v58, v56

    .line 177
    .line 178
    aput-wide v58, p0, v15

    .line 179
    .line 180
    mul-double v56, v48, v7

    .line 181
    .line 182
    mul-double v58, v50, v19

    .line 183
    .line 184
    add-double v58, v58, v56

    .line 185
    .line 186
    mul-double v56, v52, v31

    .line 187
    .line 188
    add-double v56, v56, v58

    .line 189
    .line 190
    mul-double v58, v54, v43

    .line 191
    .line 192
    add-double v58, v58, v56

    .line 193
    .line 194
    aput-wide v58, p0, v18

    .line 195
    .line 196
    mul-double v48, v48, v10

    .line 197
    .line 198
    mul-double v50, v50, v22

    .line 199
    .line 200
    add-double v50, v50, v48

    .line 201
    .line 202
    mul-double v52, v52, v34

    .line 203
    .line 204
    add-double v52, v52, v50

    .line 205
    .line 206
    mul-double v54, v54, v46

    .line 207
    .line 208
    add-double v54, v54, v52

    .line 209
    .line 210
    aput-wide v54, p0, v21

    .line 211
    .line 212
    aget-wide v48, p2, v24

    .line 213
    .line 214
    aget-wide v50, p2, v27

    .line 215
    .line 216
    aget-wide v52, p2, v30

    .line 217
    .line 218
    aget-wide v54, p2, v33

    .line 219
    .line 220
    mul-double v56, v48, v1

    .line 221
    .line 222
    mul-double v58, v50, v13

    .line 223
    .line 224
    add-double v58, v58, v56

    .line 225
    .line 226
    mul-double v56, v52, v25

    .line 227
    .line 228
    add-double v56, v56, v58

    .line 229
    .line 230
    mul-double v58, v54, v37

    .line 231
    .line 232
    add-double v58, v58, v56

    .line 233
    .line 234
    aput-wide v58, p0, v24

    .line 235
    .line 236
    mul-double v56, v48, v4

    .line 237
    .line 238
    mul-double v58, v50, v16

    .line 239
    .line 240
    add-double v58, v58, v56

    .line 241
    .line 242
    mul-double v56, v52, v28

    .line 243
    .line 244
    add-double v56, v56, v58

    .line 245
    .line 246
    mul-double v58, v54, v40

    .line 247
    .line 248
    add-double v58, v58, v56

    .line 249
    .line 250
    aput-wide v58, p0, v27

    .line 251
    .line 252
    mul-double v56, v48, v7

    .line 253
    .line 254
    mul-double v58, v50, v19

    .line 255
    .line 256
    add-double v58, v58, v56

    .line 257
    .line 258
    mul-double v56, v52, v31

    .line 259
    .line 260
    add-double v56, v56, v58

    .line 261
    .line 262
    mul-double v58, v54, v43

    .line 263
    .line 264
    add-double v58, v58, v56

    .line 265
    .line 266
    aput-wide v58, p0, v30

    .line 267
    .line 268
    mul-double v48, v48, v10

    .line 269
    .line 270
    mul-double v50, v50, v22

    .line 271
    .line 272
    add-double v50, v50, v48

    .line 273
    .line 274
    mul-double v52, v52, v34

    .line 275
    .line 276
    add-double v52, v52, v50

    .line 277
    .line 278
    mul-double v54, v54, v46

    .line 279
    .line 280
    add-double v54, v54, v52

    .line 281
    .line 282
    aput-wide v54, p0, v33

    .line 283
    .line 284
    aget-wide v48, p2, v36

    .line 285
    .line 286
    aget-wide v50, p2, v39

    .line 287
    .line 288
    aget-wide v52, p2, v42

    .line 289
    .line 290
    aget-wide v54, p2, v45

    .line 291
    .line 292
    mul-double v1, v1, v48

    .line 293
    .line 294
    mul-double v13, v13, v50

    .line 295
    .line 296
    add-double/2addr v13, v1

    .line 297
    mul-double v25, v25, v52

    .line 298
    .line 299
    add-double v25, v25, v13

    .line 300
    .line 301
    mul-double v37, v37, v54

    .line 302
    .line 303
    add-double v37, v37, v25

    .line 304
    .line 305
    aput-wide v37, p0, v36

    .line 306
    .line 307
    mul-double v4, v4, v48

    .line 308
    .line 309
    mul-double v16, v16, v50

    .line 310
    .line 311
    add-double v16, v16, v4

    .line 312
    .line 313
    mul-double v28, v28, v52

    .line 314
    .line 315
    add-double v28, v28, v16

    .line 316
    .line 317
    mul-double v40, v40, v54

    .line 318
    .line 319
    add-double v40, v40, v28

    .line 320
    .line 321
    aput-wide v40, p0, v39

    .line 322
    .line 323
    mul-double v7, v7, v48

    .line 324
    .line 325
    mul-double v19, v19, v50

    .line 326
    .line 327
    add-double v19, v19, v7

    .line 328
    .line 329
    mul-double v31, v31, v52

    .line 330
    .line 331
    add-double v31, v31, v19

    .line 332
    .line 333
    mul-double v43, v43, v54

    .line 334
    .line 335
    add-double v43, v43, v31

    .line 336
    .line 337
    aput-wide v43, p0, v42

    .line 338
    .line 339
    mul-double v48, v48, v10

    .line 340
    .line 341
    mul-double v50, v50, v22

    .line 342
    .line 343
    add-double v50, v50, v48

    .line 344
    .line 345
    mul-double v52, v52, v34

    .line 346
    .line 347
    add-double v52, v52, v50

    .line 348
    .line 349
    mul-double v54, v54, v46

    .line 350
    .line 351
    add-double v54, v54, v52

    .line 352
    .line 353
    aput-wide v54, p0, v45

    .line 354
    .line 355
    return-void
.end method

.method public static final multiplyVectorByMatrix([D[D[D)V
    .locals 16

    .line 1
    invoke-virtual/range {p0 .. p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual/range {p2 .. p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    const/4 v0, 0x0

    .line 11
    aget-wide v1, p0, v0

    .line 12
    .line 13
    const/4 v3, 0x1

    .line 14
    aget-wide v4, p0, v3

    .line 15
    .line 16
    const/4 v6, 0x2

    .line 17
    aget-wide v7, p0, v6

    .line 18
    .line 19
    const/4 v9, 0x3

    .line 20
    aget-wide v10, p0, v9

    .line 21
    .line 22
    aget-wide v12, p1, v0

    .line 23
    .line 24
    mul-double/2addr v12, v1

    .line 25
    const/4 v14, 0x4

    .line 26
    aget-wide v14, p1, v14

    .line 27
    .line 28
    mul-double/2addr v14, v4

    .line 29
    add-double/2addr v14, v12

    .line 30
    const/16 v12, 0x8

    .line 31
    .line 32
    aget-wide v12, p1, v12

    .line 33
    .line 34
    mul-double/2addr v12, v7

    .line 35
    add-double/2addr v12, v14

    .line 36
    const/16 v14, 0xc

    .line 37
    .line 38
    aget-wide v14, p1, v14

    .line 39
    .line 40
    mul-double/2addr v14, v10

    .line 41
    add-double/2addr v14, v12

    .line 42
    aput-wide v14, p2, v0

    .line 43
    .line 44
    aget-wide v12, p1, v3

    .line 45
    .line 46
    mul-double/2addr v12, v1

    .line 47
    const/4 v0, 0x5

    .line 48
    aget-wide v14, p1, v0

    .line 49
    .line 50
    mul-double/2addr v14, v4

    .line 51
    add-double/2addr v14, v12

    .line 52
    const/16 v0, 0x9

    .line 53
    .line 54
    aget-wide v12, p1, v0

    .line 55
    .line 56
    mul-double/2addr v12, v7

    .line 57
    add-double/2addr v12, v14

    .line 58
    const/16 v0, 0xd

    .line 59
    .line 60
    aget-wide v14, p1, v0

    .line 61
    .line 62
    mul-double/2addr v14, v10

    .line 63
    add-double/2addr v14, v12

    .line 64
    aput-wide v14, p2, v3

    .line 65
    .line 66
    aget-wide v12, p1, v6

    .line 67
    .line 68
    mul-double/2addr v12, v1

    .line 69
    const/4 v0, 0x6

    .line 70
    aget-wide v14, p1, v0

    .line 71
    .line 72
    mul-double/2addr v14, v4

    .line 73
    add-double/2addr v14, v12

    .line 74
    const/16 v0, 0xa

    .line 75
    .line 76
    aget-wide v12, p1, v0

    .line 77
    .line 78
    mul-double/2addr v12, v7

    .line 79
    add-double/2addr v12, v14

    .line 80
    const/16 v0, 0xe

    .line 81
    .line 82
    aget-wide v14, p1, v0

    .line 83
    .line 84
    mul-double/2addr v14, v10

    .line 85
    add-double/2addr v14, v12

    .line 86
    aput-wide v14, p2, v6

    .line 87
    .line 88
    aget-wide v12, p1, v9

    .line 89
    .line 90
    mul-double/2addr v1, v12

    .line 91
    const/4 v0, 0x7

    .line 92
    aget-wide v12, p1, v0

    .line 93
    .line 94
    mul-double/2addr v4, v12

    .line 95
    add-double/2addr v4, v1

    .line 96
    const/16 v0, 0xb

    .line 97
    .line 98
    aget-wide v0, p1, v0

    .line 99
    .line 100
    mul-double/2addr v7, v0

    .line 101
    add-double/2addr v7, v4

    .line 102
    const/16 v0, 0xf

    .line 103
    .line 104
    aget-wide v0, p1, v0

    .line 105
    .line 106
    mul-double/2addr v10, v0

    .line 107
    add-double/2addr v10, v7

    .line 108
    aput-wide v10, p2, v9

    .line 109
    .line 110
    return-void
.end method

.method public static final resetIdentityMatrix([D)V
    .locals 3

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/16 v0, 0xe

    .line 5
    .line 6
    const-wide/16 v1, 0x0

    .line 7
    .line 8
    aput-wide v1, p0, v0

    .line 9
    .line 10
    const/16 v0, 0xd

    .line 11
    .line 12
    aput-wide v1, p0, v0

    .line 13
    .line 14
    const/16 v0, 0xc

    .line 15
    .line 16
    aput-wide v1, p0, v0

    .line 17
    .line 18
    const/16 v0, 0xb

    .line 19
    .line 20
    aput-wide v1, p0, v0

    .line 21
    .line 22
    const/16 v0, 0x9

    .line 23
    .line 24
    aput-wide v1, p0, v0

    .line 25
    .line 26
    const/16 v0, 0x8

    .line 27
    .line 28
    aput-wide v1, p0, v0

    .line 29
    .line 30
    const/4 v0, 0x7

    .line 31
    aput-wide v1, p0, v0

    .line 32
    .line 33
    const/4 v0, 0x6

    .line 34
    aput-wide v1, p0, v0

    .line 35
    .line 36
    const/4 v0, 0x4

    .line 37
    aput-wide v1, p0, v0

    .line 38
    .line 39
    const/4 v0, 0x3

    .line 40
    aput-wide v1, p0, v0

    .line 41
    .line 42
    const/4 v0, 0x2

    .line 43
    aput-wide v1, p0, v0

    .line 44
    .line 45
    const/4 v0, 0x1

    .line 46
    aput-wide v1, p0, v0

    .line 47
    .line 48
    const/16 v0, 0xf

    .line 49
    .line 50
    const-wide/high16 v1, 0x3ff0000000000000L    # 1.0

    .line 51
    .line 52
    aput-wide v1, p0, v0

    .line 53
    .line 54
    const/16 v0, 0xa

    .line 55
    .line 56
    aput-wide v1, p0, v0

    .line 57
    .line 58
    const/4 v0, 0x5

    .line 59
    aput-wide v1, p0, v0

    .line 60
    .line 61
    const/4 v0, 0x0

    .line 62
    aput-wide v1, p0, v0

    .line 63
    .line 64
    return-void
.end method

.method public static final roundTo3Places(D)D
    .locals 2

    .line 1
    const-wide v0, 0x408f400000000000L    # 1000.0

    .line 2
    .line 3
    .line 4
    .line 5
    .line 6
    mul-double/2addr p0, v0

    .line 7
    invoke-static {p0, p1}, Ljava/lang/Math;->round(D)J

    .line 8
    .line 9
    .line 10
    move-result-wide p0

    .line 11
    long-to-double p0, p0

    .line 12
    const-wide v0, 0x3f50624dd2f1a9fcL    # 0.001

    .line 13
    .line 14
    .line 15
    .line 16
    .line 17
    mul-double/2addr p0, v0

    .line 18
    return-wide p0
.end method

.method public static final transpose([D)[D
    .locals 49

    .line 1
    invoke-virtual/range {p0 .. p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    aget-wide v1, p0, v0

    .line 6
    .line 7
    const/4 v3, 0x4

    .line 8
    aget-wide v4, p0, v3

    .line 9
    .line 10
    const/16 v6, 0x8

    .line 11
    .line 12
    aget-wide v7, p0, v6

    .line 13
    .line 14
    const/16 v9, 0xc

    .line 15
    .line 16
    aget-wide v10, p0, v9

    .line 17
    .line 18
    const/4 v12, 0x1

    .line 19
    aget-wide v13, p0, v12

    .line 20
    .line 21
    const/4 v15, 0x5

    .line 22
    aget-wide v16, p0, v15

    .line 23
    .line 24
    const/16 v18, 0x9

    .line 25
    .line 26
    aget-wide v19, p0, v18

    .line 27
    .line 28
    const/16 v21, 0xd

    .line 29
    .line 30
    aget-wide v22, p0, v21

    .line 31
    .line 32
    const/16 v24, 0x2

    .line 33
    .line 34
    aget-wide v25, p0, v24

    .line 35
    .line 36
    const/16 v27, 0x6

    .line 37
    .line 38
    aget-wide v28, p0, v27

    .line 39
    .line 40
    const/16 v30, 0xa

    .line 41
    .line 42
    aget-wide v31, p0, v30

    .line 43
    .line 44
    const/16 v33, 0xe

    .line 45
    .line 46
    aget-wide v34, p0, v33

    .line 47
    .line 48
    const/16 v36, 0x3

    .line 49
    .line 50
    aget-wide v37, p0, v36

    .line 51
    .line 52
    const/16 v39, 0x7

    .line 53
    .line 54
    aget-wide v40, p0, v39

    .line 55
    .line 56
    const/16 v42, 0xb

    .line 57
    .line 58
    aget-wide v43, p0, v42

    .line 59
    .line 60
    const/16 v45, 0xf

    .line 61
    .line 62
    aget-wide v46, p0, v45

    .line 63
    .line 64
    move/from16 v48, v0

    .line 65
    .line 66
    const/16 v0, 0x10

    .line 67
    .line 68
    new-array v0, v0, [D

    .line 69
    .line 70
    aput-wide v1, v0, v48

    .line 71
    .line 72
    aput-wide v4, v0, v12

    .line 73
    .line 74
    aput-wide v7, v0, v24

    .line 75
    .line 76
    aput-wide v10, v0, v36

    .line 77
    .line 78
    aput-wide v13, v0, v3

    .line 79
    .line 80
    aput-wide v16, v0, v15

    .line 81
    .line 82
    aput-wide v19, v0, v27

    .line 83
    .line 84
    aput-wide v22, v0, v39

    .line 85
    .line 86
    aput-wide v25, v0, v6

    .line 87
    .line 88
    aput-wide v28, v0, v18

    .line 89
    .line 90
    aput-wide v31, v0, v30

    .line 91
    .line 92
    aput-wide v34, v0, v42

    .line 93
    .line 94
    aput-wide v37, v0, v9

    .line 95
    .line 96
    aput-wide v40, v0, v21

    .line 97
    .line 98
    aput-wide v43, v0, v33

    .line 99
    .line 100
    aput-wide v46, v0, v45

    .line 101
    .line 102
    return-object v0
.end method

.method public static final v3Combine([D[DDD)[D
    .locals 9

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    const/4 v0, 0x0

    .line 8
    aget-wide v1, p0, v0

    .line 9
    .line 10
    mul-double/2addr v1, p2

    .line 11
    aget-wide v3, p1, v0

    .line 12
    .line 13
    mul-double/2addr v3, p4

    .line 14
    add-double/2addr v3, v1

    .line 15
    const/4 v1, 0x1

    .line 16
    aget-wide v5, p0, v1

    .line 17
    .line 18
    mul-double/2addr v5, p2

    .line 19
    aget-wide v7, p1, v1

    .line 20
    .line 21
    mul-double/2addr v7, p4

    .line 22
    add-double/2addr v7, v5

    .line 23
    const/4 v2, 0x2

    .line 24
    aget-wide v5, p0, v2

    .line 25
    .line 26
    mul-double/2addr p2, v5

    .line 27
    aget-wide p0, p1, v2

    .line 28
    .line 29
    mul-double/2addr p4, p0

    .line 30
    add-double/2addr p4, p2

    .line 31
    const/4 p0, 0x3

    .line 32
    new-array p0, p0, [D

    .line 33
    .line 34
    aput-wide v3, p0, v0

    .line 35
    .line 36
    aput-wide v7, p0, v1

    .line 37
    .line 38
    aput-wide p4, p0, v2

    .line 39
    .line 40
    return-object p0
.end method

.method private final v3CombineInPlace([D[DDD)V
    .locals 4

    .line 1
    const/4 p0, 0x0

    .line 2
    aget-wide v0, p1, p0

    .line 3
    .line 4
    mul-double/2addr v0, p3

    .line 5
    aget-wide v2, p2, p0

    .line 6
    .line 7
    mul-double/2addr v2, p5

    .line 8
    add-double/2addr v2, v0

    .line 9
    aput-wide v2, p1, p0

    .line 10
    .line 11
    const/4 p0, 0x1

    .line 12
    aget-wide v0, p1, p0

    .line 13
    .line 14
    mul-double/2addr v0, p3

    .line 15
    aget-wide v2, p2, p0

    .line 16
    .line 17
    mul-double/2addr v2, p5

    .line 18
    add-double/2addr v2, v0

    .line 19
    aput-wide v2, p1, p0

    .line 20
    .line 21
    const/4 p0, 0x2

    .line 22
    aget-wide v0, p1, p0

    .line 23
    .line 24
    mul-double/2addr p3, v0

    .line 25
    aget-wide v0, p2, p0

    .line 26
    .line 27
    mul-double/2addr p5, v0

    .line 28
    add-double/2addr p5, p3

    .line 29
    aput-wide p5, p1, p0

    .line 30
    .line 31
    return-void
.end method

.method public static final v3Cross([D[D)[D
    .locals 17

    .line 1
    invoke-virtual/range {p0 .. p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    const/4 v0, 0x1

    .line 8
    aget-wide v1, p0, v0

    .line 9
    .line 10
    const/4 v3, 0x2

    .line 11
    aget-wide v4, p1, v3

    .line 12
    .line 13
    mul-double v6, v1, v4

    .line 14
    .line 15
    aget-wide v8, p0, v3

    .line 16
    .line 17
    aget-wide v10, p1, v0

    .line 18
    .line 19
    mul-double v12, v8, v10

    .line 20
    .line 21
    sub-double/2addr v6, v12

    .line 22
    const/4 v12, 0x0

    .line 23
    aget-wide v13, p1, v12

    .line 24
    .line 25
    mul-double/2addr v8, v13

    .line 26
    aget-wide v15, p0, v12

    .line 27
    .line 28
    mul-double/2addr v4, v15

    .line 29
    sub-double/2addr v8, v4

    .line 30
    mul-double/2addr v15, v10

    .line 31
    mul-double/2addr v1, v13

    .line 32
    sub-double/2addr v15, v1

    .line 33
    const/4 v1, 0x3

    .line 34
    new-array v1, v1, [D

    .line 35
    .line 36
    aput-wide v6, v1, v12

    .line 37
    .line 38
    aput-wide v8, v1, v0

    .line 39
    .line 40
    aput-wide v15, v1, v3

    .line 41
    .line 42
    return-object v1
.end method

.method public static final v3Dot([D[D)D
    .locals 7

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    const/4 v0, 0x0

    .line 8
    aget-wide v1, p0, v0

    .line 9
    .line 10
    aget-wide v3, p1, v0

    .line 11
    .line 12
    mul-double/2addr v1, v3

    .line 13
    const/4 v0, 0x1

    .line 14
    aget-wide v3, p0, v0

    .line 15
    .line 16
    aget-wide v5, p1, v0

    .line 17
    .line 18
    mul-double/2addr v3, v5

    .line 19
    add-double/2addr v3, v1

    .line 20
    const/4 v0, 0x2

    .line 21
    aget-wide v1, p0, v0

    .line 22
    .line 23
    aget-wide p0, p1, v0

    .line 24
    .line 25
    mul-double/2addr v1, p0

    .line 26
    add-double/2addr v1, v3

    .line 27
    return-wide v1
.end method

.method public static final v3Length([D)D
    .locals 4

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    aget-wide v0, p0, v0

    .line 6
    .line 7
    mul-double/2addr v0, v0

    .line 8
    const/4 v2, 0x1

    .line 9
    aget-wide v2, p0, v2

    .line 10
    .line 11
    mul-double/2addr v2, v2

    .line 12
    add-double/2addr v2, v0

    .line 13
    const/4 v0, 0x2

    .line 14
    aget-wide v0, p0, v0

    .line 15
    .line 16
    mul-double/2addr v0, v0

    .line 17
    add-double/2addr v0, v2

    .line 18
    invoke-static {v0, v1}, Ljava/lang/Math;->sqrt(D)D

    .line 19
    .line 20
    .line 21
    move-result-wide v0

    .line 22
    return-wide v0
.end method

.method public static final v3Normalize([DD)[D
    .locals 9

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/facebook/react/uimanager/MatrixMathHelper;->INSTANCE:Lcom/facebook/react/uimanager/MatrixMathHelper;

    .line 5
    .line 6
    invoke-direct {v0, p1, p2}, Lcom/facebook/react/uimanager/MatrixMathHelper;->isZero(D)Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    invoke-static {p0}, Lcom/facebook/react/uimanager/MatrixMathHelper;->v3Length([D)D

    .line 13
    .line 14
    .line 15
    move-result-wide p1

    .line 16
    :cond_0
    const-wide/high16 v0, 0x3ff0000000000000L    # 1.0

    .line 17
    .line 18
    div-double/2addr v0, p1

    .line 19
    const/4 p1, 0x0

    .line 20
    aget-wide v2, p0, p1

    .line 21
    .line 22
    mul-double/2addr v2, v0

    .line 23
    const/4 p2, 0x1

    .line 24
    aget-wide v4, p0, p2

    .line 25
    .line 26
    mul-double/2addr v4, v0

    .line 27
    const/4 v6, 0x2

    .line 28
    aget-wide v7, p0, v6

    .line 29
    .line 30
    mul-double/2addr v7, v0

    .line 31
    const/4 p0, 0x3

    .line 32
    new-array p0, p0, [D

    .line 33
    .line 34
    aput-wide v2, p0, p1

    .line 35
    .line 36
    aput-wide v4, p0, p2

    .line 37
    .line 38
    aput-wide v7, p0, v6

    .line 39
    .line 40
    return-object p0
.end method

.method private final v3NormalizeInPlace([DD)V
    .locals 2

    .line 1
    const-wide/high16 v0, 0x3ff0000000000000L    # 1.0

    .line 2
    .line 3
    div-double/2addr v0, p2

    .line 4
    const/4 p0, 0x0

    .line 5
    aget-wide p2, p1, p0

    .line 6
    .line 7
    mul-double/2addr p2, v0

    .line 8
    aput-wide p2, p1, p0

    .line 9
    .line 10
    const/4 p0, 0x1

    .line 11
    aget-wide p2, p1, p0

    .line 12
    .line 13
    mul-double/2addr p2, v0

    .line 14
    aput-wide p2, p1, p0

    .line 15
    .line 16
    const/4 p0, 0x2

    .line 17
    aget-wide p2, p1, p0

    .line 18
    .line 19
    mul-double/2addr p2, v0

    .line 20
    aput-wide p2, p1, p0

    .line 21
    .line 22
    return-void
.end method


# virtual methods
.method public final applyScaleZ([DD)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/16 p0, 0xa

    .line 5
    .line 6
    aput-wide p2, p1, p0

    .line 7
    .line 8
    return-void
.end method
