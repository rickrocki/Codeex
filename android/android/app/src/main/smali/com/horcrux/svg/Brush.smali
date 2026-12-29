.class Lcom/horcrux/svg/Brush;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/horcrux/svg/Brush$BrushType;,
        Lcom/horcrux/svg/Brush$BrushUnits;
    }
.end annotation


# instance fields
.field private mColors:Lcom/facebook/react/bridge/ReadableArray;

.field private mMatrix:Landroid/graphics/Matrix;

.field private mPattern:Lcom/horcrux/svg/PatternView;

.field private final mPoints:[Lcom/horcrux/svg/SVGLength;

.field private final mType:Lcom/horcrux/svg/Brush$BrushType;

.field private mUseContentObjectBoundingBoxUnits:Z

.field private final mUseObjectBoundingBox:Z

.field private mUserSpaceBoundingBox:Landroid/graphics/Rect;


# direct methods
.method public constructor <init>(Lcom/horcrux/svg/Brush$BrushType;[Lcom/horcrux/svg/SVGLength;Lcom/horcrux/svg/Brush$BrushUnits;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/horcrux/svg/Brush;->mType:Lcom/horcrux/svg/Brush$BrushType;

    .line 5
    .line 6
    iput-object p2, p0, Lcom/horcrux/svg/Brush;->mPoints:[Lcom/horcrux/svg/SVGLength;

    .line 7
    .line 8
    sget-object p1, Lcom/horcrux/svg/Brush$BrushUnits;->OBJECT_BOUNDING_BOX:Lcom/horcrux/svg/Brush$BrushUnits;

    .line 9
    .line 10
    if-ne p3, p1, :cond_0

    .line 11
    .line 12
    const/4 p1, 0x1

    .line 13
    goto :goto_0

    .line 14
    :cond_0
    const/4 p1, 0x0

    .line 15
    :goto_0
    iput-boolean p1, p0, Lcom/horcrux/svg/Brush;->mUseObjectBoundingBox:Z

    .line 16
    .line 17
    return-void
.end method

.method private getPaintRect(Landroid/graphics/RectF;)Landroid/graphics/RectF;
    .locals 3

    .line 1
    iget-boolean v0, p0, Lcom/horcrux/svg/Brush;->mUseObjectBoundingBox:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    new-instance p1, Landroid/graphics/RectF;

    .line 6
    .line 7
    iget-object v0, p0, Lcom/horcrux/svg/Brush;->mUserSpaceBoundingBox:Landroid/graphics/Rect;

    .line 8
    .line 9
    invoke-direct {p1, v0}, Landroid/graphics/RectF;-><init>(Landroid/graphics/Rect;)V

    .line 10
    .line 11
    .line 12
    :cond_0
    invoke-virtual {p1}, Landroid/graphics/RectF;->width()F

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    invoke-virtual {p1}, Landroid/graphics/RectF;->height()F

    .line 17
    .line 18
    .line 19
    move-result v1

    .line 20
    iget-boolean p0, p0, Lcom/horcrux/svg/Brush;->mUseObjectBoundingBox:Z

    .line 21
    .line 22
    if-eqz p0, :cond_1

    .line 23
    .line 24
    iget p0, p1, Landroid/graphics/RectF;->left:F

    .line 25
    .line 26
    iget p1, p1, Landroid/graphics/RectF;->top:F

    .line 27
    .line 28
    goto :goto_0

    .line 29
    :cond_1
    const/4 p0, 0x0

    .line 30
    move p1, p0

    .line 31
    :goto_0
    new-instance v2, Landroid/graphics/RectF;

    .line 32
    .line 33
    add-float/2addr v0, p0

    .line 34
    add-float/2addr v1, p1

    .line 35
    invoke-direct {v2, p0, p1, v0, v1}, Landroid/graphics/RectF;-><init>(FFFF)V

    .line 36
    .line 37
    .line 38
    return-object v2
.end method

.method private getVal(Lcom/horcrux/svg/SVGLength;DFF)D
    .locals 10

    .line 1
    iget-boolean v0, p0, Lcom/horcrux/svg/Brush;->mUseObjectBoundingBox:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-object v0, p1, Lcom/horcrux/svg/SVGLength;->unit:Lcom/horcrux/svg/SVGLength$UnitType;

    .line 6
    .line 7
    sget-object v2, Lcom/horcrux/svg/SVGLength$UnitType;->NUMBER:Lcom/horcrux/svg/SVGLength$UnitType;

    .line 8
    .line 9
    if-ne v0, v2, :cond_0

    .line 10
    .line 11
    move-wide v6, p2

    .line 12
    goto :goto_0

    .line 13
    :cond_0
    float-to-double v2, p4

    .line 14
    move-wide v6, v2

    .line 15
    :goto_0
    float-to-double v8, p5

    .line 16
    const-wide/16 v4, 0x0

    .line 17
    .line 18
    move-object v1, p1

    .line 19
    move-wide v2, p2

    .line 20
    invoke-static/range {v1 .. v9}, Lcom/horcrux/svg/PropHelper;->fromRelative(Lcom/horcrux/svg/SVGLength;DDDD)D

    .line 21
    .line 22
    .line 23
    move-result-wide v0

    .line 24
    return-wide v0
.end method

.method private static parseGradientStops(Lcom/facebook/react/bridge/ReadableArray;I[F[IF)V
    .locals 4

    .line 1
    const/4 v0, 0x0

    .line 2
    :goto_0
    if-ge v0, p1, :cond_0

    .line 3
    .line 4
    shl-int/lit8 v1, v0, 0x1

    .line 5
    .line 6
    invoke-interface {p0, v1}, Lcom/facebook/react/bridge/ReadableArray;->getDouble(I)D

    .line 7
    .line 8
    .line 9
    move-result-wide v2

    .line 10
    double-to-float v2, v2

    .line 11
    aput v2, p2, v0

    .line 12
    .line 13
    add-int/lit8 v1, v1, 0x1

    .line 14
    .line 15
    invoke-interface {p0, v1}, Lcom/facebook/react/bridge/ReadableArray;->getInt(I)I

    .line 16
    .line 17
    .line 18
    move-result v1

    .line 19
    ushr-int/lit8 v2, v1, 0x18

    .line 20
    .line 21
    int-to-float v2, v2

    .line 22
    mul-float/2addr v2, p4

    .line 23
    invoke-static {v2}, Ljava/lang/Math;->round(F)I

    .line 24
    .line 25
    .line 26
    move-result v2

    .line 27
    shl-int/lit8 v2, v2, 0x18

    .line 28
    .line 29
    const v3, 0xffffff

    .line 30
    .line 31
    .line 32
    and-int/2addr v1, v3

    .line 33
    or-int/2addr v2, v1

    .line 34
    aput v2, p3, v0

    .line 35
    .line 36
    add-int/lit8 v0, v0, 0x1

    .line 37
    .line 38
    goto :goto_0

    .line 39
    :cond_0
    return-void
.end method


# virtual methods
.method public setContentUnits(Lcom/horcrux/svg/Brush$BrushUnits;)V
    .locals 1

    .line 1
    sget-object v0, Lcom/horcrux/svg/Brush$BrushUnits;->OBJECT_BOUNDING_BOX:Lcom/horcrux/svg/Brush$BrushUnits;

    .line 2
    .line 3
    if-ne p1, v0, :cond_0

    .line 4
    .line 5
    const/4 p1, 0x1

    .line 6
    goto :goto_0

    .line 7
    :cond_0
    const/4 p1, 0x0

    .line 8
    :goto_0
    iput-boolean p1, p0, Lcom/horcrux/svg/Brush;->mUseContentObjectBoundingBoxUnits:Z

    .line 9
    .line 10
    return-void
.end method

.method public setGradientColors(Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/horcrux/svg/Brush;->mColors:Lcom/facebook/react/bridge/ReadableArray;

    .line 2
    .line 3
    return-void
.end method

.method public setGradientTransform(Landroid/graphics/Matrix;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/horcrux/svg/Brush;->mMatrix:Landroid/graphics/Matrix;

    .line 2
    .line 3
    return-void
.end method

.method public setPattern(Lcom/horcrux/svg/PatternView;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/horcrux/svg/Brush;->mPattern:Lcom/horcrux/svg/PatternView;

    .line 2
    .line 3
    return-void
.end method

.method public setUserSpaceBoundingBox(Landroid/graphics/Rect;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/horcrux/svg/Brush;->mUserSpaceBoundingBox:Landroid/graphics/Rect;

    .line 2
    .line 3
    return-void
.end method

.method public setupPaint(Landroid/graphics/Paint;Landroid/graphics/RectF;FF)V
    .locals 33

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v6, p1

    .line 4
    .line 5
    move-object/from16 v1, p2

    .line 6
    .line 7
    move/from16 v7, p4

    .line 8
    .line 9
    invoke-direct {v0, v1}, Lcom/horcrux/svg/Brush;->getPaintRect(Landroid/graphics/RectF;)Landroid/graphics/RectF;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    invoke-virtual {v1}, Landroid/graphics/RectF;->width()F

    .line 14
    .line 15
    .line 16
    move-result v8

    .line 17
    invoke-virtual {v1}, Landroid/graphics/RectF;->height()F

    .line 18
    .line 19
    .line 20
    move-result v9

    .line 21
    iget v10, v1, Landroid/graphics/RectF;->left:F

    .line 22
    .line 23
    iget v11, v1, Landroid/graphics/RectF;->top:F

    .line 24
    .line 25
    invoke-virtual {v6}, Landroid/graphics/Paint;->getTextSize()F

    .line 26
    .line 27
    .line 28
    move-result v5

    .line 29
    iget-object v1, v0, Lcom/horcrux/svg/Brush;->mType:Lcom/horcrux/svg/Brush$BrushType;

    .line 30
    .line 31
    sget-object v2, Lcom/horcrux/svg/Brush$BrushType;->PATTERN:Lcom/horcrux/svg/Brush$BrushType;

    .line 32
    .line 33
    const/4 v14, 0x1

    .line 34
    const/4 v15, 0x0

    .line 35
    if-ne v1, v2, :cond_3

    .line 36
    .line 37
    iget-object v1, v0, Lcom/horcrux/svg/Brush;->mPoints:[Lcom/horcrux/svg/SVGLength;

    .line 38
    .line 39
    aget-object v1, v1, v15

    .line 40
    .line 41
    float-to-double v2, v8

    .line 42
    move/from16 v4, p3

    .line 43
    .line 44
    invoke-direct/range {v0 .. v5}, Lcom/horcrux/svg/Brush;->getVal(Lcom/horcrux/svg/SVGLength;DFF)D

    .line 45
    .line 46
    .line 47
    move-result-wide v10

    .line 48
    move-wide v15, v2

    .line 49
    iget-object v1, v0, Lcom/horcrux/svg/Brush;->mPoints:[Lcom/horcrux/svg/SVGLength;

    .line 50
    .line 51
    aget-object v1, v1, v14

    .line 52
    .line 53
    float-to-double v2, v9

    .line 54
    const/16 p2, 0x3

    .line 55
    .line 56
    const/16 v17, 0x2

    .line 57
    .line 58
    invoke-direct/range {v0 .. v5}, Lcom/horcrux/svg/Brush;->getVal(Lcom/horcrux/svg/SVGLength;DFF)D

    .line 59
    .line 60
    .line 61
    move-result-wide v12

    .line 62
    move-wide/from16 v18, v2

    .line 63
    .line 64
    iget-object v1, v0, Lcom/horcrux/svg/Brush;->mPoints:[Lcom/horcrux/svg/SVGLength;

    .line 65
    .line 66
    aget-object v1, v1, v17

    .line 67
    .line 68
    move-wide v2, v15

    .line 69
    invoke-direct/range {v0 .. v5}, Lcom/horcrux/svg/Brush;->getVal(Lcom/horcrux/svg/SVGLength;DFF)D

    .line 70
    .line 71
    .line 72
    move-result-wide v14

    .line 73
    iget-object v1, v0, Lcom/horcrux/svg/Brush;->mPoints:[Lcom/horcrux/svg/SVGLength;

    .line 74
    .line 75
    aget-object v1, v1, p2

    .line 76
    .line 77
    move-wide/from16 v2, v18

    .line 78
    .line 79
    invoke-direct/range {v0 .. v5}, Lcom/horcrux/svg/Brush;->getVal(Lcom/horcrux/svg/SVGLength;DFF)D

    .line 80
    .line 81
    .line 82
    move-result-wide v1

    .line 83
    const-wide/high16 v3, 0x3ff0000000000000L    # 1.0

    .line 84
    .line 85
    cmpl-double v5, v14, v3

    .line 86
    .line 87
    if-lez v5, :cond_a

    .line 88
    .line 89
    cmpl-double v3, v1, v3

    .line 90
    .line 91
    if-lez v3, :cond_a

    .line 92
    .line 93
    double-to-int v3, v14

    .line 94
    double-to-int v4, v1

    .line 95
    sget-object v5, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    .line 96
    .line 97
    invoke-static {v3, v4, v5}, Landroid/graphics/Bitmap;->createBitmap(IILandroid/graphics/Bitmap$Config;)Landroid/graphics/Bitmap;

    .line 98
    .line 99
    .line 100
    move-result-object v3

    .line 101
    new-instance v4, Landroid/graphics/Canvas;

    .line 102
    .line 103
    invoke-direct {v4, v3}, Landroid/graphics/Canvas;-><init>(Landroid/graphics/Bitmap;)V

    .line 104
    .line 105
    .line 106
    iget-object v5, v0, Lcom/horcrux/svg/Brush;->mPattern:Lcom/horcrux/svg/PatternView;

    .line 107
    .line 108
    invoke-virtual {v5}, Lcom/horcrux/svg/PatternView;->getViewBox()Landroid/graphics/RectF;

    .line 109
    .line 110
    .line 111
    move-result-object v5

    .line 112
    if-eqz v5, :cond_0

    .line 113
    .line 114
    invoke-virtual {v5}, Landroid/graphics/RectF;->width()F

    .line 115
    .line 116
    .line 117
    move-result v16

    .line 118
    const/16 v17, 0x0

    .line 119
    .line 120
    cmpl-float v16, v16, v17

    .line 121
    .line 122
    if-lez v16, :cond_0

    .line 123
    .line 124
    invoke-virtual {v5}, Landroid/graphics/RectF;->height()F

    .line 125
    .line 126
    .line 127
    move-result v16

    .line 128
    cmpl-float v16, v16, v17

    .line 129
    .line 130
    if-lez v16, :cond_0

    .line 131
    .line 132
    move/from16 v16, v9

    .line 133
    .line 134
    new-instance v9, Landroid/graphics/RectF;

    .line 135
    .line 136
    double-to-float v10, v10

    .line 137
    double-to-float v11, v12

    .line 138
    double-to-float v12, v14

    .line 139
    double-to-float v1, v1

    .line 140
    invoke-direct {v9, v10, v11, v12, v1}, Landroid/graphics/RectF;-><init>(FFFF)V

    .line 141
    .line 142
    .line 143
    iget-object v1, v0, Lcom/horcrux/svg/Brush;->mPattern:Lcom/horcrux/svg/PatternView;

    .line 144
    .line 145
    iget-object v2, v1, Lcom/horcrux/svg/PatternView;->mAlign:Ljava/lang/String;

    .line 146
    .line 147
    iget v1, v1, Lcom/horcrux/svg/PatternView;->mMeetOrSlice:I

    .line 148
    .line 149
    invoke-static {v5, v9, v2, v1}, Lcom/horcrux/svg/ViewBox;->getTransform(Landroid/graphics/RectF;Landroid/graphics/RectF;Ljava/lang/String;I)Landroid/graphics/Matrix;

    .line 150
    .line 151
    .line 152
    move-result-object v1

    .line 153
    invoke-virtual {v4, v1}, Landroid/graphics/Canvas;->concat(Landroid/graphics/Matrix;)V

    .line 154
    .line 155
    .line 156
    goto :goto_0

    .line 157
    :cond_0
    move/from16 v16, v9

    .line 158
    .line 159
    :goto_0
    iget-boolean v1, v0, Lcom/horcrux/svg/Brush;->mUseContentObjectBoundingBoxUnits:Z

    .line 160
    .line 161
    if-eqz v1, :cond_1

    .line 162
    .line 163
    div-float v8, v8, p3

    .line 164
    .line 165
    div-float v9, v16, p3

    .line 166
    .line 167
    invoke-virtual {v4, v8, v9}, Landroid/graphics/Canvas;->scale(FF)V

    .line 168
    .line 169
    .line 170
    :cond_1
    iget-object v1, v0, Lcom/horcrux/svg/Brush;->mPattern:Lcom/horcrux/svg/PatternView;

    .line 171
    .line 172
    new-instance v2, Landroid/graphics/Paint;

    .line 173
    .line 174
    invoke-direct {v2}, Landroid/graphics/Paint;-><init>()V

    .line 175
    .line 176
    .line 177
    invoke-virtual {v1, v4, v2, v7}, Lcom/horcrux/svg/GroupView;->draw(Landroid/graphics/Canvas;Landroid/graphics/Paint;F)V

    .line 178
    .line 179
    .line 180
    new-instance v1, Landroid/graphics/Matrix;

    .line 181
    .line 182
    invoke-direct {v1}, Landroid/graphics/Matrix;-><init>()V

    .line 183
    .line 184
    .line 185
    iget-object v0, v0, Lcom/horcrux/svg/Brush;->mMatrix:Landroid/graphics/Matrix;

    .line 186
    .line 187
    if-eqz v0, :cond_2

    .line 188
    .line 189
    invoke-virtual {v1, v0}, Landroid/graphics/Matrix;->preConcat(Landroid/graphics/Matrix;)Z

    .line 190
    .line 191
    .line 192
    :cond_2
    new-instance v0, Landroid/graphics/BitmapShader;

    .line 193
    .line 194
    sget-object v2, Landroid/graphics/Shader$TileMode;->REPEAT:Landroid/graphics/Shader$TileMode;

    .line 195
    .line 196
    invoke-direct {v0, v3, v2, v2}, Landroid/graphics/BitmapShader;-><init>(Landroid/graphics/Bitmap;Landroid/graphics/Shader$TileMode;Landroid/graphics/Shader$TileMode;)V

    .line 197
    .line 198
    .line 199
    invoke-virtual {v0, v1}, Landroid/graphics/Shader;->setLocalMatrix(Landroid/graphics/Matrix;)V

    .line 200
    .line 201
    .line 202
    invoke-virtual {v6, v0}, Landroid/graphics/Paint;->setShader(Landroid/graphics/Shader;)Landroid/graphics/Shader;

    .line 203
    .line 204
    .line 205
    return-void

    .line 206
    :cond_3
    move/from16 v16, v9

    .line 207
    .line 208
    const/16 p2, 0x3

    .line 209
    .line 210
    const/16 v17, 0x2

    .line 211
    .line 212
    iget-object v1, v0, Lcom/horcrux/svg/Brush;->mColors:Lcom/facebook/react/bridge/ReadableArray;

    .line 213
    .line 214
    invoke-interface {v1}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 215
    .line 216
    .line 217
    move-result v1

    .line 218
    const-string v2, "ReactNative"

    .line 219
    .line 220
    if-nez v1, :cond_4

    .line 221
    .line 222
    const-string v0, "Gradient contains no stops"

    .line 223
    .line 224
    invoke-static {v2, v0}, Lgq0;->w(Ljava/lang/String;Ljava/lang/String;)V

    .line 225
    .line 226
    .line 227
    return-void

    .line 228
    :cond_4
    div-int/lit8 v1, v1, 0x2

    .line 229
    .line 230
    new-array v3, v1, [I

    .line 231
    .line 232
    new-array v4, v1, [F

    .line 233
    .line 234
    iget-object v9, v0, Lcom/horcrux/svg/Brush;->mColors:Lcom/facebook/react/bridge/ReadableArray;

    .line 235
    .line 236
    invoke-static {v9, v1, v4, v3, v7}, Lcom/horcrux/svg/Brush;->parseGradientStops(Lcom/facebook/react/bridge/ReadableArray;I[F[IF)V

    .line 237
    .line 238
    .line 239
    if-ne v1, v14, :cond_5

    .line 240
    .line 241
    move/from16 v1, v17

    .line 242
    .line 243
    new-array v7, v1, [I

    .line 244
    .line 245
    aget v9, v3, v15

    .line 246
    .line 247
    aput v9, v7, v15

    .line 248
    .line 249
    aget v3, v3, v15

    .line 250
    .line 251
    aput v3, v7, v14

    .line 252
    .line 253
    new-array v3, v1, [F

    .line 254
    .line 255
    aget v1, v4, v15

    .line 256
    .line 257
    aput v1, v3, v15

    .line 258
    .line 259
    aget v1, v4, v15

    .line 260
    .line 261
    aput v1, v3, v14

    .line 262
    .line 263
    const-string v1, "Gradient contains only one stop"

    .line 264
    .line 265
    invoke-static {v2, v1}, Lgq0;->w(Ljava/lang/String;Ljava/lang/String;)V

    .line 266
    .line 267
    .line 268
    move-object/from16 v24, v3

    .line 269
    .line 270
    move-object/from16 v23, v7

    .line 271
    .line 272
    goto :goto_1

    .line 273
    :cond_5
    move-object/from16 v23, v3

    .line 274
    .line 275
    move-object/from16 v24, v4

    .line 276
    .line 277
    :goto_1
    iget-object v1, v0, Lcom/horcrux/svg/Brush;->mType:Lcom/horcrux/svg/Brush$BrushType;

    .line 278
    .line 279
    sget-object v2, Lcom/horcrux/svg/Brush$BrushType;->LINEAR_GRADIENT:Lcom/horcrux/svg/Brush$BrushType;

    .line 280
    .line 281
    if-ne v1, v2, :cond_7

    .line 282
    .line 283
    iget-object v1, v0, Lcom/horcrux/svg/Brush;->mPoints:[Lcom/horcrux/svg/SVGLength;

    .line 284
    .line 285
    aget-object v1, v1, v15

    .line 286
    .line 287
    float-to-double v2, v8

    .line 288
    move/from16 v4, p3

    .line 289
    .line 290
    invoke-direct/range {v0 .. v5}, Lcom/horcrux/svg/Brush;->getVal(Lcom/horcrux/svg/SVGLength;DFF)D

    .line 291
    .line 292
    .line 293
    move-result-wide v7

    .line 294
    move-wide v12, v2

    .line 295
    float-to-double v9, v10

    .line 296
    add-double/2addr v7, v9

    .line 297
    iget-object v1, v0, Lcom/horcrux/svg/Brush;->mPoints:[Lcom/horcrux/svg/SVGLength;

    .line 298
    .line 299
    aget-object v1, v1, v14

    .line 300
    .line 301
    move/from16 v2, v16

    .line 302
    .line 303
    float-to-double v2, v2

    .line 304
    invoke-direct/range {v0 .. v5}, Lcom/horcrux/svg/Brush;->getVal(Lcom/horcrux/svg/SVGLength;DFF)D

    .line 305
    .line 306
    .line 307
    move-result-wide v14

    .line 308
    move-wide/from16 v18, v2

    .line 309
    .line 310
    float-to-double v1, v11

    .line 311
    add-double/2addr v14, v1

    .line 312
    iget-object v3, v0, Lcom/horcrux/svg/Brush;->mPoints:[Lcom/horcrux/svg/SVGLength;

    .line 313
    .line 314
    const/16 v17, 0x2

    .line 315
    .line 316
    aget-object v3, v3, v17

    .line 317
    .line 318
    move-wide/from16 v31, v1

    .line 319
    .line 320
    move-object v1, v3

    .line 321
    move-wide v2, v12

    .line 322
    move-wide/from16 v11, v31

    .line 323
    .line 324
    invoke-direct/range {v0 .. v5}, Lcom/horcrux/svg/Brush;->getVal(Lcom/horcrux/svg/SVGLength;DFF)D

    .line 325
    .line 326
    .line 327
    move-result-wide v1

    .line 328
    add-double/2addr v9, v1

    .line 329
    iget-object v1, v0, Lcom/horcrux/svg/Brush;->mPoints:[Lcom/horcrux/svg/SVGLength;

    .line 330
    .line 331
    aget-object v1, v1, p2

    .line 332
    .line 333
    move-wide/from16 v2, v18

    .line 334
    .line 335
    invoke-direct/range {v0 .. v5}, Lcom/horcrux/svg/Brush;->getVal(Lcom/horcrux/svg/SVGLength;DFF)D

    .line 336
    .line 337
    .line 338
    move-result-wide v1

    .line 339
    add-double/2addr v1, v11

    .line 340
    new-instance v18, Landroid/graphics/LinearGradient;

    .line 341
    .line 342
    double-to-float v3, v7

    .line 343
    double-to-float v4, v14

    .line 344
    double-to-float v5, v9

    .line 345
    double-to-float v1, v1

    .line 346
    sget-object v25, Landroid/graphics/Shader$TileMode;->CLAMP:Landroid/graphics/Shader$TileMode;

    .line 347
    .line 348
    move/from16 v22, v1

    .line 349
    .line 350
    move/from16 v19, v3

    .line 351
    .line 352
    move/from16 v20, v4

    .line 353
    .line 354
    move/from16 v21, v5

    .line 355
    .line 356
    invoke-direct/range {v18 .. v25}, Landroid/graphics/LinearGradient;-><init>(FFFF[I[FLandroid/graphics/Shader$TileMode;)V

    .line 357
    .line 358
    .line 359
    move-object/from16 v1, v18

    .line 360
    .line 361
    iget-object v2, v0, Lcom/horcrux/svg/Brush;->mMatrix:Landroid/graphics/Matrix;

    .line 362
    .line 363
    if-eqz v2, :cond_6

    .line 364
    .line 365
    new-instance v2, Landroid/graphics/Matrix;

    .line 366
    .line 367
    invoke-direct {v2}, Landroid/graphics/Matrix;-><init>()V

    .line 368
    .line 369
    .line 370
    iget-object v0, v0, Lcom/horcrux/svg/Brush;->mMatrix:Landroid/graphics/Matrix;

    .line 371
    .line 372
    invoke-virtual {v2, v0}, Landroid/graphics/Matrix;->preConcat(Landroid/graphics/Matrix;)Z

    .line 373
    .line 374
    .line 375
    invoke-virtual {v1, v2}, Landroid/graphics/Shader;->setLocalMatrix(Landroid/graphics/Matrix;)V

    .line 376
    .line 377
    .line 378
    :cond_6
    invoke-virtual {v6, v1}, Landroid/graphics/Paint;->setShader(Landroid/graphics/Shader;)Landroid/graphics/Shader;

    .line 379
    .line 380
    .line 381
    return-void

    .line 382
    :cond_7
    move/from16 v2, v16

    .line 383
    .line 384
    move-object/from16 v7, v23

    .line 385
    .line 386
    move-object/from16 v9, v24

    .line 387
    .line 388
    sget-object v3, Lcom/horcrux/svg/Brush$BrushType;->RADIAL_GRADIENT:Lcom/horcrux/svg/Brush$BrushType;

    .line 389
    .line 390
    if-ne v1, v3, :cond_a

    .line 391
    .line 392
    iget-object v1, v0, Lcom/horcrux/svg/Brush;->mPoints:[Lcom/horcrux/svg/SVGLength;

    .line 393
    .line 394
    const/16 v17, 0x2

    .line 395
    .line 396
    aget-object v1, v1, v17

    .line 397
    .line 398
    float-to-double v3, v8

    .line 399
    move v8, v2

    .line 400
    move-wide v2, v3

    .line 401
    move/from16 v4, p3

    .line 402
    .line 403
    invoke-direct/range {v0 .. v5}, Lcom/horcrux/svg/Brush;->getVal(Lcom/horcrux/svg/SVGLength;DFF)D

    .line 404
    .line 405
    .line 406
    move-result-wide v12

    .line 407
    move-wide/from16 v18, v2

    .line 408
    .line 409
    iget-object v1, v0, Lcom/horcrux/svg/Brush;->mPoints:[Lcom/horcrux/svg/SVGLength;

    .line 410
    .line 411
    aget-object v1, v1, p2

    .line 412
    .line 413
    float-to-double v2, v8

    .line 414
    invoke-direct/range {v0 .. v5}, Lcom/horcrux/svg/Brush;->getVal(Lcom/horcrux/svg/SVGLength;DFF)D

    .line 415
    .line 416
    .line 417
    move-result-wide v20

    .line 418
    move-wide/from16 v22, v2

    .line 419
    .line 420
    const-wide/16 v1, 0x0

    .line 421
    .line 422
    cmpg-double v3, v12, v1

    .line 423
    .line 424
    if-lez v3, :cond_8

    .line 425
    .line 426
    cmpg-double v1, v20, v1

    .line 427
    .line 428
    if-lez v1, :cond_8

    .line 429
    .line 430
    move-object/from16 v28, v7

    .line 431
    .line 432
    move-object/from16 v29, v9

    .line 433
    .line 434
    move-wide/from16 v2, v20

    .line 435
    .line 436
    goto :goto_2

    .line 437
    :cond_8
    const/4 v1, 0x2

    .line 438
    new-array v2, v1, [F

    .line 439
    .line 440
    aget v3, v9, v15

    .line 441
    .line 442
    aput v3, v2, v15

    .line 443
    .line 444
    array-length v3, v9

    .line 445
    sub-int/2addr v3, v14

    .line 446
    aget v3, v9, v3

    .line 447
    .line 448
    aput v3, v2, v14

    .line 449
    .line 450
    new-array v1, v1, [I

    .line 451
    .line 452
    array-length v3, v7

    .line 453
    sub-int/2addr v3, v14

    .line 454
    aget v3, v7, v3

    .line 455
    .line 456
    aput v3, v1, v15

    .line 457
    .line 458
    array-length v3, v7

    .line 459
    sub-int/2addr v3, v14

    .line 460
    aget v3, v7, v3

    .line 461
    .line 462
    aput v3, v1, v14

    .line 463
    .line 464
    move-object/from16 v28, v1

    .line 465
    .line 466
    move-object/from16 v29, v2

    .line 467
    .line 468
    move-wide/from16 v12, v18

    .line 469
    .line 470
    move-wide/from16 v2, v22

    .line 471
    .line 472
    :goto_2
    div-double v7, v2, v12

    .line 473
    .line 474
    iget-object v1, v0, Lcom/horcrux/svg/Brush;->mPoints:[Lcom/horcrux/svg/SVGLength;

    .line 475
    .line 476
    const/4 v2, 0x4

    .line 477
    aget-object v1, v1, v2

    .line 478
    .line 479
    move/from16 v4, p3

    .line 480
    .line 481
    move-wide/from16 v2, v18

    .line 482
    .line 483
    invoke-direct/range {v0 .. v5}, Lcom/horcrux/svg/Brush;->getVal(Lcom/horcrux/svg/SVGLength;DFF)D

    .line 484
    .line 485
    .line 486
    move-result-wide v1

    .line 487
    float-to-double v3, v10

    .line 488
    add-double v9, v1, v3

    .line 489
    .line 490
    iget-object v1, v0, Lcom/horcrux/svg/Brush;->mPoints:[Lcom/horcrux/svg/SVGLength;

    .line 491
    .line 492
    const/4 v2, 0x5

    .line 493
    aget-object v1, v1, v2

    .line 494
    .line 495
    div-double v2, v22, v7

    .line 496
    .line 497
    move/from16 v4, p3

    .line 498
    .line 499
    invoke-direct/range {v0 .. v5}, Lcom/horcrux/svg/Brush;->getVal(Lcom/horcrux/svg/SVGLength;DFF)D

    .line 500
    .line 501
    .line 502
    move-result-wide v1

    .line 503
    float-to-double v3, v11

    .line 504
    div-double/2addr v3, v7

    .line 505
    add-double/2addr v3, v1

    .line 506
    new-instance v24, Landroid/graphics/RadialGradient;

    .line 507
    .line 508
    double-to-float v1, v9

    .line 509
    double-to-float v2, v3

    .line 510
    double-to-float v3, v12

    .line 511
    sget-object v30, Landroid/graphics/Shader$TileMode;->CLAMP:Landroid/graphics/Shader$TileMode;

    .line 512
    .line 513
    move/from16 v25, v1

    .line 514
    .line 515
    move/from16 v26, v2

    .line 516
    .line 517
    move/from16 v27, v3

    .line 518
    .line 519
    invoke-direct/range {v24 .. v30}, Landroid/graphics/RadialGradient;-><init>(FFF[I[FLandroid/graphics/Shader$TileMode;)V

    .line 520
    .line 521
    .line 522
    move-object/from16 v1, v24

    .line 523
    .line 524
    new-instance v2, Landroid/graphics/Matrix;

    .line 525
    .line 526
    invoke-direct {v2}, Landroid/graphics/Matrix;-><init>()V

    .line 527
    .line 528
    .line 529
    const/high16 v3, 0x3f800000    # 1.0f

    .line 530
    .line 531
    double-to-float v4, v7

    .line 532
    invoke-virtual {v2, v3, v4}, Landroid/graphics/Matrix;->preScale(FF)Z

    .line 533
    .line 534
    .line 535
    iget-object v0, v0, Lcom/horcrux/svg/Brush;->mMatrix:Landroid/graphics/Matrix;

    .line 536
    .line 537
    if-eqz v0, :cond_9

    .line 538
    .line 539
    invoke-virtual {v2, v0}, Landroid/graphics/Matrix;->preConcat(Landroid/graphics/Matrix;)Z

    .line 540
    .line 541
    .line 542
    :cond_9
    invoke-virtual {v1, v2}, Landroid/graphics/Shader;->setLocalMatrix(Landroid/graphics/Matrix;)V

    .line 543
    .line 544
    .line 545
    invoke-virtual {v6, v1}, Landroid/graphics/Paint;->setShader(Landroid/graphics/Shader;)Landroid/graphics/Shader;

    .line 546
    .line 547
    .line 548
    :cond_a
    return-void
.end method
