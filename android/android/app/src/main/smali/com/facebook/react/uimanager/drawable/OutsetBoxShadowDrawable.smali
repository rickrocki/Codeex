.class public final Lcom/facebook/react/uimanager/drawable/OutsetBoxShadowDrawable;
.super Landroid/graphics/drawable/Drawable;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final blurRadius:F

.field private borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

.field private final context:Landroid/content/Context;

.field private final offsetX:F

.field private final offsetY:F

.field private final shadowColor:I

.field private final shadowPaint:Landroid/graphics/Paint;

.field private final spread:F


# direct methods
.method public constructor <init>(Landroid/content/Context;IFFFFLcom/facebook/react/uimanager/style/BorderRadiusStyle;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Landroid/graphics/drawable/Drawable;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/facebook/react/uimanager/drawable/OutsetBoxShadowDrawable;->context:Landroid/content/Context;

    .line 8
    .line 9
    iput p2, p0, Lcom/facebook/react/uimanager/drawable/OutsetBoxShadowDrawable;->shadowColor:I

    .line 10
    .line 11
    iput p3, p0, Lcom/facebook/react/uimanager/drawable/OutsetBoxShadowDrawable;->offsetX:F

    .line 12
    .line 13
    iput p4, p0, Lcom/facebook/react/uimanager/drawable/OutsetBoxShadowDrawable;->offsetY:F

    .line 14
    .line 15
    iput p5, p0, Lcom/facebook/react/uimanager/drawable/OutsetBoxShadowDrawable;->blurRadius:F

    .line 16
    .line 17
    iput p6, p0, Lcom/facebook/react/uimanager/drawable/OutsetBoxShadowDrawable;->spread:F

    .line 18
    .line 19
    iput-object p7, p0, Lcom/facebook/react/uimanager/drawable/OutsetBoxShadowDrawable;->borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

    .line 20
    .line 21
    new-instance p1, Landroid/graphics/Paint;

    .line 22
    .line 23
    invoke-direct {p1}, Landroid/graphics/Paint;-><init>()V

    .line 24
    .line 25
    .line 26
    invoke-virtual {p1, p2}, Landroid/graphics/Paint;->setColor(I)V

    .line 27
    .line 28
    .line 29
    sget-object p2, Lcom/facebook/react/uimanager/FilterHelper;->INSTANCE:Lcom/facebook/react/uimanager/FilterHelper;

    .line 30
    .line 31
    const/high16 p3, 0x3f000000    # 0.5f

    .line 32
    .line 33
    mul-float/2addr p5, p3

    .line 34
    invoke-virtual {p2, p5}, Lcom/facebook/react/uimanager/FilterHelper;->sigmaToRadius$ReactAndroid(F)F

    .line 35
    .line 36
    .line 37
    move-result p2

    .line 38
    const/4 p3, 0x0

    .line 39
    cmpl-float p3, p2, p3

    .line 40
    .line 41
    if-lez p3, :cond_0

    .line 42
    .line 43
    new-instance p3, Landroid/graphics/BlurMaskFilter;

    .line 44
    .line 45
    sget-object p4, Landroid/graphics/BlurMaskFilter$Blur;->NORMAL:Landroid/graphics/BlurMaskFilter$Blur;

    .line 46
    .line 47
    invoke-direct {p3, p2, p4}, Landroid/graphics/BlurMaskFilter;-><init>(FLandroid/graphics/BlurMaskFilter$Blur;)V

    .line 48
    .line 49
    .line 50
    invoke-virtual {p1, p3}, Landroid/graphics/Paint;->setMaskFilter(Landroid/graphics/MaskFilter;)Landroid/graphics/MaskFilter;

    .line 51
    .line 52
    .line 53
    :cond_0
    iput-object p1, p0, Lcom/facebook/react/uimanager/drawable/OutsetBoxShadowDrawable;->shadowPaint:Landroid/graphics/Paint;

    .line 54
    .line 55
    return-void
.end method

.method public synthetic constructor <init>(Landroid/content/Context;IFFFFLcom/facebook/react/uimanager/style/BorderRadiusStyle;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 9

    and-int/lit8 v0, p8, 0x40

    if-eqz v0, :cond_0

    const/4 v0, 0x0

    move-object v8, v0

    :goto_0
    move-object v1, p0

    move-object v2, p1

    move v3, p2

    move v4, p3

    move v5, p4

    move v6, p5

    move v7, p6

    goto :goto_1

    :cond_0
    move-object/from16 v8, p7

    goto :goto_0

    .line 56
    :goto_1
    invoke-direct/range {v1 .. v8}, Lcom/facebook/react/uimanager/drawable/OutsetBoxShadowDrawable;-><init>(Landroid/content/Context;IFFFFLcom/facebook/react/uimanager/style/BorderRadiusStyle;)V

    return-void
.end method

.method private final drawShadowRect(Landroid/graphics/Canvas;Landroid/graphics/RectF;)V
    .locals 1

    .line 1
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-static {p1, v0}, Lk90;->r(Landroid/graphics/Canvas;Landroid/graphics/Rect;)V

    .line 6
    .line 7
    .line 8
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/OutsetBoxShadowDrawable;->shadowPaint:Landroid/graphics/Paint;

    .line 9
    .line 10
    invoke-virtual {p1, p2, p0}, Landroid/graphics/Canvas;->drawRect(Landroid/graphics/RectF;Landroid/graphics/Paint;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method private final drawShadowRoundRect(Landroid/graphics/Canvas;Landroid/graphics/RectF;FLcom/facebook/react/uimanager/style/ComputedBorderRadius;)V
    .locals 22

    .line 1
    move-object/from16 v0, p1

    .line 2
    .line 3
    move/from16 v1, p3

    .line 4
    .line 5
    new-instance v2, Landroid/graphics/RectF;

    .line 6
    .line 7
    invoke-virtual/range {p0 .. p0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 8
    .line 9
    .line 10
    move-result-object v3

    .line 11
    invoke-direct {v2, v3}, Landroid/graphics/RectF;-><init>(Landroid/graphics/Rect;)V

    .line 12
    .line 13
    .line 14
    const v3, 0x3ecccccd    # 0.4f

    .line 15
    .line 16
    .line 17
    invoke-virtual {v2, v3, v3}, Landroid/graphics/RectF;->inset(FF)V

    .line 18
    .line 19
    .line 20
    new-instance v3, Landroid/graphics/Path;

    .line 21
    .line 22
    invoke-direct {v3}, Landroid/graphics/Path;-><init>()V

    .line 23
    .line 24
    .line 25
    invoke-virtual/range {p4 .. p4}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 26
    .line 27
    .line 28
    move-result-object v4

    .line 29
    invoke-virtual {v4}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 30
    .line 31
    .line 32
    move-result v4

    .line 33
    invoke-virtual/range {p4 .. p4}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 34
    .line 35
    .line 36
    move-result-object v5

    .line 37
    invoke-virtual {v5}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 38
    .line 39
    .line 40
    move-result v5

    .line 41
    invoke-virtual/range {p4 .. p4}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopRight()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 42
    .line 43
    .line 44
    move-result-object v6

    .line 45
    invoke-virtual {v6}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 46
    .line 47
    .line 48
    move-result v6

    .line 49
    invoke-virtual/range {p4 .. p4}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopRight()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 50
    .line 51
    .line 52
    move-result-object v7

    .line 53
    invoke-virtual {v7}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 54
    .line 55
    .line 56
    move-result v7

    .line 57
    invoke-virtual/range {p4 .. p4}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getBottomRight()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 58
    .line 59
    .line 60
    move-result-object v8

    .line 61
    invoke-virtual {v8}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 62
    .line 63
    .line 64
    move-result v8

    .line 65
    invoke-virtual/range {p4 .. p4}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getBottomRight()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 66
    .line 67
    .line 68
    move-result-object v9

    .line 69
    invoke-virtual {v9}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 70
    .line 71
    .line 72
    move-result v9

    .line 73
    invoke-virtual/range {p4 .. p4}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getBottomLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 74
    .line 75
    .line 76
    move-result-object v10

    .line 77
    invoke-virtual {v10}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 78
    .line 79
    .line 80
    move-result v10

    .line 81
    invoke-virtual/range {p4 .. p4}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getBottomLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 82
    .line 83
    .line 84
    move-result-object v11

    .line 85
    invoke-virtual {v11}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 86
    .line 87
    .line 88
    move-result v11

    .line 89
    const/16 v12, 0x8

    .line 90
    .line 91
    new-array v13, v12, [F

    .line 92
    .line 93
    const/4 v14, 0x0

    .line 94
    aput v4, v13, v14

    .line 95
    .line 96
    const/4 v4, 0x1

    .line 97
    aput v5, v13, v4

    .line 98
    .line 99
    const/4 v5, 0x2

    .line 100
    aput v6, v13, v5

    .line 101
    .line 102
    const/4 v6, 0x3

    .line 103
    aput v7, v13, v6

    .line 104
    .line 105
    const/4 v7, 0x4

    .line 106
    aput v8, v13, v7

    .line 107
    .line 108
    const/4 v8, 0x5

    .line 109
    aput v9, v13, v8

    .line 110
    .line 111
    const/4 v9, 0x6

    .line 112
    aput v10, v13, v9

    .line 113
    .line 114
    const/4 v10, 0x7

    .line 115
    aput v11, v13, v10

    .line 116
    .line 117
    sget-object v11, Landroid/graphics/Path$Direction;->CW:Landroid/graphics/Path$Direction;

    .line 118
    .line 119
    invoke-virtual {v3, v2, v13, v11}, Landroid/graphics/Path;->addRoundRect(Landroid/graphics/RectF;[FLandroid/graphics/Path$Direction;)V

    .line 120
    .line 121
    .line 122
    invoke-static {v0, v3}, Lk90;->q(Landroid/graphics/Canvas;Landroid/graphics/Path;)V

    .line 123
    .line 124
    .line 125
    new-instance v2, Landroid/graphics/Path;

    .line 126
    .line 127
    invoke-direct {v2}, Landroid/graphics/Path;-><init>()V

    .line 128
    .line 129
    .line 130
    invoke-virtual/range {p4 .. p4}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 131
    .line 132
    .line 133
    move-result-object v3

    .line 134
    invoke-virtual {v3}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 135
    .line 136
    .line 137
    move-result v3

    .line 138
    invoke-static {v3, v1}, Lcom/facebook/react/uimanager/drawable/BoxShadowBorderRadiusKt;->adjustRadiusForSpread(FF)F

    .line 139
    .line 140
    .line 141
    move-result v3

    .line 142
    invoke-virtual/range {p4 .. p4}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 143
    .line 144
    .line 145
    move-result-object v13

    .line 146
    invoke-virtual {v13}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 147
    .line 148
    .line 149
    move-result v13

    .line 150
    invoke-static {v13, v1}, Lcom/facebook/react/uimanager/drawable/BoxShadowBorderRadiusKt;->adjustRadiusForSpread(FF)F

    .line 151
    .line 152
    .line 153
    move-result v13

    .line 154
    invoke-virtual/range {p4 .. p4}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopRight()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 155
    .line 156
    .line 157
    move-result-object v15

    .line 158
    invoke-virtual {v15}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 159
    .line 160
    .line 161
    move-result v15

    .line 162
    invoke-static {v15, v1}, Lcom/facebook/react/uimanager/drawable/BoxShadowBorderRadiusKt;->adjustRadiusForSpread(FF)F

    .line 163
    .line 164
    .line 165
    move-result v15

    .line 166
    invoke-virtual/range {p4 .. p4}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopRight()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 167
    .line 168
    .line 169
    move-result-object v16

    .line 170
    move/from16 v17, v4

    .line 171
    .line 172
    invoke-virtual/range {v16 .. v16}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 173
    .line 174
    .line 175
    move-result v4

    .line 176
    invoke-static {v4, v1}, Lcom/facebook/react/uimanager/drawable/BoxShadowBorderRadiusKt;->adjustRadiusForSpread(FF)F

    .line 177
    .line 178
    .line 179
    move-result v4

    .line 180
    invoke-virtual/range {p4 .. p4}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getBottomRight()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 181
    .line 182
    .line 183
    move-result-object v16

    .line 184
    move/from16 v18, v5

    .line 185
    .line 186
    invoke-virtual/range {v16 .. v16}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 187
    .line 188
    .line 189
    move-result v5

    .line 190
    invoke-static {v5, v1}, Lcom/facebook/react/uimanager/drawable/BoxShadowBorderRadiusKt;->adjustRadiusForSpread(FF)F

    .line 191
    .line 192
    .line 193
    move-result v5

    .line 194
    invoke-virtual/range {p4 .. p4}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getBottomRight()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 195
    .line 196
    .line 197
    move-result-object v16

    .line 198
    move/from16 v19, v6

    .line 199
    .line 200
    invoke-virtual/range {v16 .. v16}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 201
    .line 202
    .line 203
    move-result v6

    .line 204
    invoke-static {v6, v1}, Lcom/facebook/react/uimanager/drawable/BoxShadowBorderRadiusKt;->adjustRadiusForSpread(FF)F

    .line 205
    .line 206
    .line 207
    move-result v6

    .line 208
    invoke-virtual/range {p4 .. p4}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getBottomLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 209
    .line 210
    .line 211
    move-result-object v16

    .line 212
    move/from16 v20, v7

    .line 213
    .line 214
    invoke-virtual/range {v16 .. v16}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 215
    .line 216
    .line 217
    move-result v7

    .line 218
    invoke-static {v7, v1}, Lcom/facebook/react/uimanager/drawable/BoxShadowBorderRadiusKt;->adjustRadiusForSpread(FF)F

    .line 219
    .line 220
    .line 221
    move-result v7

    .line 222
    invoke-virtual/range {p4 .. p4}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getBottomLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 223
    .line 224
    .line 225
    move-result-object v16

    .line 226
    move/from16 v21, v8

    .line 227
    .line 228
    invoke-virtual/range {v16 .. v16}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 229
    .line 230
    .line 231
    move-result v8

    .line 232
    invoke-static {v8, v1}, Lcom/facebook/react/uimanager/drawable/BoxShadowBorderRadiusKt;->adjustRadiusForSpread(FF)F

    .line 233
    .line 234
    .line 235
    move-result v1

    .line 236
    new-array v8, v12, [F

    .line 237
    .line 238
    aput v3, v8, v14

    .line 239
    .line 240
    aput v13, v8, v17

    .line 241
    .line 242
    aput v15, v8, v18

    .line 243
    .line 244
    aput v4, v8, v19

    .line 245
    .line 246
    aput v5, v8, v20

    .line 247
    .line 248
    aput v6, v8, v21

    .line 249
    .line 250
    aput v7, v8, v9

    .line 251
    .line 252
    aput v1, v8, v10

    .line 253
    .line 254
    move-object/from16 v1, p2

    .line 255
    .line 256
    invoke-virtual {v2, v1, v8, v11}, Landroid/graphics/Path;->addRoundRect(Landroid/graphics/RectF;[FLandroid/graphics/Path$Direction;)V

    .line 257
    .line 258
    .line 259
    move-object/from16 v1, p0

    .line 260
    .line 261
    iget-object v1, v1, Lcom/facebook/react/uimanager/drawable/OutsetBoxShadowDrawable;->shadowPaint:Landroid/graphics/Paint;

    .line 262
    .line 263
    invoke-virtual {v0, v2, v1}, Landroid/graphics/Canvas;->drawPath(Landroid/graphics/Path;Landroid/graphics/Paint;)V

    .line 264
    .line 265
    .line 266
    return-void
.end method


# virtual methods
.method public draw(Landroid/graphics/Canvas;)V
    .locals 8

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 5
    .line 6
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    invoke-virtual {v1}, Landroid/graphics/Rect;->width()I

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    int-to-float v1, v1

    .line 15
    invoke-virtual {v0, v1}, Lcom/facebook/react/uimanager/PixelUtil;->pxToDp(F)F

    .line 16
    .line 17
    .line 18
    move-result v1

    .line 19
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 20
    .line 21
    .line 22
    move-result-object v2

    .line 23
    invoke-virtual {v2}, Landroid/graphics/Rect;->height()I

    .line 24
    .line 25
    .line 26
    move-result v2

    .line 27
    int-to-float v2, v2

    .line 28
    invoke-virtual {v0, v2}, Lcom/facebook/react/uimanager/PixelUtil;->pxToDp(F)F

    .line 29
    .line 30
    .line 31
    move-result v2

    .line 32
    iget-object v3, p0, Lcom/facebook/react/uimanager/drawable/OutsetBoxShadowDrawable;->borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

    .line 33
    .line 34
    if-eqz v3, :cond_0

    .line 35
    .line 36
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getLayoutDirection()I

    .line 37
    .line 38
    .line 39
    move-result v4

    .line 40
    iget-object v5, p0, Lcom/facebook/react/uimanager/drawable/OutsetBoxShadowDrawable;->context:Landroid/content/Context;

    .line 41
    .line 42
    invoke-virtual {v3, v4, v5, v1, v2}, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->resolve(ILandroid/content/Context;FF)Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 43
    .line 44
    .line 45
    move-result-object v1

    .line 46
    if-eqz v1, :cond_0

    .line 47
    .line 48
    new-instance v2, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 49
    .line 50
    new-instance v3, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 51
    .line 52
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 53
    .line 54
    .line 55
    move-result-object v4

    .line 56
    invoke-virtual {v4}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 57
    .line 58
    .line 59
    move-result v4

    .line 60
    invoke-virtual {v0, v4}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 61
    .line 62
    .line 63
    move-result v4

    .line 64
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 65
    .line 66
    .line 67
    move-result-object v5

    .line 68
    invoke-virtual {v5}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 69
    .line 70
    .line 71
    move-result v5

    .line 72
    invoke-virtual {v0, v5}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 73
    .line 74
    .line 75
    move-result v5

    .line 76
    invoke-direct {v3, v4, v5}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(FF)V

    .line 77
    .line 78
    .line 79
    new-instance v4, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 80
    .line 81
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopRight()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 82
    .line 83
    .line 84
    move-result-object v5

    .line 85
    invoke-virtual {v5}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 86
    .line 87
    .line 88
    move-result v5

    .line 89
    invoke-virtual {v0, v5}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 90
    .line 91
    .line 92
    move-result v5

    .line 93
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopRight()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 94
    .line 95
    .line 96
    move-result-object v6

    .line 97
    invoke-virtual {v6}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 98
    .line 99
    .line 100
    move-result v6

    .line 101
    invoke-virtual {v0, v6}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 102
    .line 103
    .line 104
    move-result v6

    .line 105
    invoke-direct {v4, v5, v6}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(FF)V

    .line 106
    .line 107
    .line 108
    new-instance v5, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 109
    .line 110
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getBottomLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 111
    .line 112
    .line 113
    move-result-object v6

    .line 114
    invoke-virtual {v6}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 115
    .line 116
    .line 117
    move-result v6

    .line 118
    invoke-virtual {v0, v6}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 119
    .line 120
    .line 121
    move-result v6

    .line 122
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getBottomLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 123
    .line 124
    .line 125
    move-result-object v7

    .line 126
    invoke-virtual {v7}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 127
    .line 128
    .line 129
    move-result v7

    .line 130
    invoke-virtual {v0, v7}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 131
    .line 132
    .line 133
    move-result v7

    .line 134
    invoke-direct {v5, v6, v7}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(FF)V

    .line 135
    .line 136
    .line 137
    new-instance v6, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 138
    .line 139
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getBottomRight()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 140
    .line 141
    .line 142
    move-result-object v7

    .line 143
    invoke-virtual {v7}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 144
    .line 145
    .line 146
    move-result v7

    .line 147
    invoke-virtual {v0, v7}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 148
    .line 149
    .line 150
    move-result v7

    .line 151
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getBottomRight()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 152
    .line 153
    .line 154
    move-result-object v1

    .line 155
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 156
    .line 157
    .line 158
    move-result v1

    .line 159
    invoke-virtual {v0, v1}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 160
    .line 161
    .line 162
    move-result v1

    .line 163
    invoke-direct {v6, v7, v1}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(FF)V

    .line 164
    .line 165
    .line 166
    invoke-direct {v2, v3, v4, v5, v6}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;-><init>(Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;)V

    .line 167
    .line 168
    .line 169
    goto :goto_0

    .line 170
    :cond_0
    const/4 v2, 0x0

    .line 171
    :goto_0
    iget v1, p0, Lcom/facebook/react/uimanager/drawable/OutsetBoxShadowDrawable;->spread:F

    .line 172
    .line 173
    invoke-virtual {v0, v1}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 174
    .line 175
    .line 176
    move-result v1

    .line 177
    new-instance v3, Landroid/graphics/RectF;

    .line 178
    .line 179
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 180
    .line 181
    .line 182
    move-result-object v4

    .line 183
    invoke-direct {v3, v4}, Landroid/graphics/RectF;-><init>(Landroid/graphics/Rect;)V

    .line 184
    .line 185
    .line 186
    neg-float v4, v1

    .line 187
    invoke-virtual {v3, v4, v4}, Landroid/graphics/RectF;->inset(FF)V

    .line 188
    .line 189
    .line 190
    iget v4, p0, Lcom/facebook/react/uimanager/drawable/OutsetBoxShadowDrawable;->offsetX:F

    .line 191
    .line 192
    invoke-virtual {v0, v4}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 193
    .line 194
    .line 195
    move-result v4

    .line 196
    iget v5, p0, Lcom/facebook/react/uimanager/drawable/OutsetBoxShadowDrawable;->offsetY:F

    .line 197
    .line 198
    invoke-virtual {v0, v5}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 199
    .line 200
    .line 201
    move-result v0

    .line 202
    invoke-virtual {v3, v4, v0}, Landroid/graphics/RectF;->offset(FF)V

    .line 203
    .line 204
    .line 205
    invoke-virtual {p1}, Landroid/graphics/Canvas;->save()I

    .line 206
    .line 207
    .line 208
    move-result v0

    .line 209
    if-eqz v2, :cond_1

    .line 210
    .line 211
    invoke-virtual {v2}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->hasRoundedBorders()Z

    .line 212
    .line 213
    .line 214
    move-result v4

    .line 215
    const/4 v5, 0x1

    .line 216
    if-ne v4, v5, :cond_1

    .line 217
    .line 218
    invoke-direct {p0, p1, v3, v1, v2}, Lcom/facebook/react/uimanager/drawable/OutsetBoxShadowDrawable;->drawShadowRoundRect(Landroid/graphics/Canvas;Landroid/graphics/RectF;FLcom/facebook/react/uimanager/style/ComputedBorderRadius;)V

    .line 219
    .line 220
    .line 221
    goto :goto_1

    .line 222
    :cond_1
    invoke-direct {p0, p1, v3}, Lcom/facebook/react/uimanager/drawable/OutsetBoxShadowDrawable;->drawShadowRect(Landroid/graphics/Canvas;Landroid/graphics/RectF;)V

    .line 223
    .line 224
    .line 225
    :goto_1
    invoke-virtual {p1, v0}, Landroid/graphics/Canvas;->restoreToCount(I)V

    .line 226
    .line 227
    .line 228
    return-void
.end method

.method public final getBorderRadius()Lcom/facebook/react/uimanager/style/BorderRadiusStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/OutsetBoxShadowDrawable;->borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

    .line 2
    .line 3
    return-object p0
.end method

.method public getOpacity()I
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/OutsetBoxShadowDrawable;->shadowPaint:Landroid/graphics/Paint;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/graphics/Paint;->getAlpha()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    const/16 v0, 0xff

    .line 8
    .line 9
    if-ne p0, v0, :cond_0

    .line 10
    .line 11
    const/4 p0, -0x1

    .line 12
    return p0

    .line 13
    :cond_0
    const/4 v1, 0x1

    .line 14
    if-gt v1, p0, :cond_1

    .line 15
    .line 16
    if-ge p0, v0, :cond_1

    .line 17
    .line 18
    const/4 p0, -0x3

    .line 19
    return p0

    .line 20
    :cond_1
    const/4 p0, -0x2

    .line 21
    return p0
.end method

.method public setAlpha(I)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/OutsetBoxShadowDrawable;->shadowPaint:Landroid/graphics/Paint;

    .line 2
    .line 3
    int-to-float p1, p1

    .line 4
    const/high16 v1, 0x437f0000    # 255.0f

    .line 5
    .line 6
    div-float/2addr p1, v1

    .line 7
    iget v2, p0, Lcom/facebook/react/uimanager/drawable/OutsetBoxShadowDrawable;->shadowColor:I

    .line 8
    .line 9
    invoke-static {v2}, Landroid/graphics/Color;->alpha(I)I

    .line 10
    .line 11
    .line 12
    move-result v2

    .line 13
    int-to-float v2, v2

    .line 14
    div-float/2addr v2, v1

    .line 15
    mul-float/2addr v2, p1

    .line 16
    mul-float/2addr v2, v1

    .line 17
    invoke-static {v2}, Lhj3;->b(F)I

    .line 18
    .line 19
    .line 20
    move-result p1

    .line 21
    invoke-virtual {v0, p1}, Landroid/graphics/Paint;->setAlpha(I)V

    .line 22
    .line 23
    .line 24
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->invalidateSelf()V

    .line 25
    .line 26
    .line 27
    return-void
.end method

.method public final setBorderRadius(Lcom/facebook/react/uimanager/style/BorderRadiusStyle;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/uimanager/drawable/OutsetBoxShadowDrawable;->borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

    .line 2
    .line 3
    return-void
.end method

.method public setColorFilter(Landroid/graphics/ColorFilter;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/OutsetBoxShadowDrawable;->shadowPaint:Landroid/graphics/Paint;

    .line 2
    .line 3
    invoke-virtual {v0, p1}, Landroid/graphics/Paint;->setColorFilter(Landroid/graphics/ColorFilter;)Landroid/graphics/ColorFilter;

    .line 4
    .line 5
    .line 6
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->invalidateSelf()V

    .line 7
    .line 8
    .line 9
    return-void
.end method
