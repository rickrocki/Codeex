.class public final Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;
.super Landroid/graphics/drawable/Drawable;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private backgroundColor:I

.field private final backgroundPaint:Landroid/graphics/Paint;

.field private backgroundRect:Landroid/graphics/RectF;

.field private backgroundRenderPath:Landroid/graphics/Path;

.field private borderInsets:Lcom/facebook/react/uimanager/style/BorderInsets;

.field private borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

.field private computedBorderInsets:Landroid/graphics/RectF;

.field private computedBorderRadius:Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

.field private final context:Landroid/content/Context;

.field private needUpdatePath:Z

.field private final pathAdjustment:F


# direct methods
.method public constructor <init>(Landroid/content/Context;Lcom/facebook/react/uimanager/style/BorderRadiusStyle;Lcom/facebook/react/uimanager/style/BorderInsets;)V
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
    iput-object p1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->context:Landroid/content/Context;

    .line 8
    .line 9
    iput-object p2, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

    .line 10
    .line 11
    iput-object p3, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->borderInsets:Lcom/facebook/react/uimanager/style/BorderInsets;

    .line 12
    .line 13
    const p1, 0x3f4ccccd    # 0.8f

    .line 14
    .line 15
    .line 16
    iput p1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->pathAdjustment:F

    .line 17
    .line 18
    const/4 p1, 0x1

    .line 19
    iput-boolean p1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->needUpdatePath:Z

    .line 20
    .line 21
    new-instance p2, Landroid/graphics/RectF;

    .line 22
    .line 23
    invoke-direct {p2}, Landroid/graphics/RectF;-><init>()V

    .line 24
    .line 25
    .line 26
    iput-object p2, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->backgroundRect:Landroid/graphics/RectF;

    .line 27
    .line 28
    new-instance p2, Landroid/graphics/Paint;

    .line 29
    .line 30
    invoke-direct {p2, p1}, Landroid/graphics/Paint;-><init>(I)V

    .line 31
    .line 32
    .line 33
    sget-object p1, Landroid/graphics/Paint$Style;->FILL:Landroid/graphics/Paint$Style;

    .line 34
    .line 35
    invoke-virtual {p2, p1}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 36
    .line 37
    .line 38
    iget p1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->backgroundColor:I

    .line 39
    .line 40
    invoke-virtual {p2, p1}, Landroid/graphics/Paint;->setColor(I)V

    .line 41
    .line 42
    .line 43
    iput-object p2, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->backgroundPaint:Landroid/graphics/Paint;

    .line 44
    .line 45
    return-void
.end method

.method public synthetic constructor <init>(Landroid/content/Context;Lcom/facebook/react/uimanager/style/BorderRadiusStyle;Lcom/facebook/react/uimanager/style/BorderInsets;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 1

    and-int/lit8 p5, p4, 0x2

    const/4 v0, 0x0

    if-eqz p5, :cond_0

    move-object p2, v0

    :cond_0
    and-int/lit8 p4, p4, 0x4

    if-eqz p4, :cond_1

    move-object p3, v0

    .line 46
    :cond_1
    invoke-direct {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;-><init>(Landroid/content/Context;Lcom/facebook/react/uimanager/style/BorderRadiusStyle;Lcom/facebook/react/uimanager/style/BorderInsets;)V

    return-void
.end method

.method private final computeBorderInsets()Landroid/graphics/RectF;
    .locals 5

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->borderInsets:Lcom/facebook/react/uimanager/style/BorderInsets;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getLayoutDirection()I

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->context:Landroid/content/Context;

    .line 10
    .line 11
    invoke-virtual {v0, v1, p0}, Lcom/facebook/react/uimanager/style/BorderInsets;->resolve(ILandroid/content/Context;)Landroid/graphics/RectF;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    goto :goto_0

    .line 16
    :cond_0
    const/4 p0, 0x0

    .line 17
    :goto_0
    new-instance v0, Landroid/graphics/RectF;

    .line 18
    .line 19
    if-eqz p0, :cond_1

    .line 20
    .line 21
    iget v1, p0, Landroid/graphics/RectF;->left:F

    .line 22
    .line 23
    sget-object v2, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 24
    .line 25
    invoke-virtual {v2, v1}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 26
    .line 27
    .line 28
    move-result v1

    .line 29
    iget v3, p0, Landroid/graphics/RectF;->top:F

    .line 30
    .line 31
    invoke-virtual {v2, v3}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 32
    .line 33
    .line 34
    move-result v3

    .line 35
    iget v4, p0, Landroid/graphics/RectF;->right:F

    .line 36
    .line 37
    invoke-virtual {v2, v4}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 38
    .line 39
    .line 40
    move-result v4

    .line 41
    iget p0, p0, Landroid/graphics/RectF;->bottom:F

    .line 42
    .line 43
    invoke-virtual {v2, p0}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 44
    .line 45
    .line 46
    move-result p0

    .line 47
    goto :goto_1

    .line 48
    :cond_1
    const/4 v1, 0x0

    .line 49
    move p0, v1

    .line 50
    move v3, p0

    .line 51
    move v4, v3

    .line 52
    :goto_1
    invoke-direct {v0, v1, v3, v4, p0}, Landroid/graphics/RectF;-><init>(FFFF)V

    .line 53
    .line 54
    .line 55
    return-object v0
.end method

.method private final updatePath()V
    .locals 13

    .line 1
    iget-boolean v0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->needUpdatePath:Z

    .line 2
    .line 3
    if-eqz v0, :cond_12

    .line 4
    .line 5
    const/4 v0, 0x0

    .line 6
    iput-boolean v0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->needUpdatePath:Z

    .line 7
    .line 8
    iget-object v1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->backgroundRect:Landroid/graphics/RectF;

    .line 9
    .line 10
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 11
    .line 12
    .line 13
    move-result-object v2

    .line 14
    invoke-virtual {v1, v2}, Landroid/graphics/RectF;->set(Landroid/graphics/Rect;)V

    .line 15
    .line 16
    .line 17
    invoke-direct {p0}, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->computeBorderInsets()Landroid/graphics/RectF;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    iput-object v1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->computedBorderInsets:Landroid/graphics/RectF;

    .line 22
    .line 23
    iget-object v1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

    .line 24
    .line 25
    const/4 v2, 0x0

    .line 26
    if-eqz v1, :cond_0

    .line 27
    .line 28
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getLayoutDirection()I

    .line 29
    .line 30
    .line 31
    move-result v3

    .line 32
    iget-object v4, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->context:Landroid/content/Context;

    .line 33
    .line 34
    sget-object v5, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 35
    .line 36
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 37
    .line 38
    .line 39
    move-result-object v6

    .line 40
    invoke-virtual {v6}, Landroid/graphics/Rect;->width()I

    .line 41
    .line 42
    .line 43
    move-result v6

    .line 44
    invoke-virtual {v5, v6}, Lcom/facebook/react/uimanager/PixelUtil;->pxToDp(I)F

    .line 45
    .line 46
    .line 47
    move-result v6

    .line 48
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 49
    .line 50
    .line 51
    move-result-object v7

    .line 52
    invoke-virtual {v7}, Landroid/graphics/Rect;->height()I

    .line 53
    .line 54
    .line 55
    move-result v7

    .line 56
    invoke-virtual {v5, v7}, Lcom/facebook/react/uimanager/PixelUtil;->pxToDp(I)F

    .line 57
    .line 58
    .line 59
    move-result v5

    .line 60
    invoke-virtual {v1, v3, v4, v6, v5}, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->resolve(ILandroid/content/Context;FF)Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 61
    .line 62
    .line 63
    move-result-object v1

    .line 64
    goto :goto_0

    .line 65
    :cond_0
    move-object v1, v2

    .line 66
    :goto_0
    iput-object v1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->computedBorderRadius:Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 67
    .line 68
    iget-object v1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->computedBorderInsets:Landroid/graphics/RectF;

    .line 69
    .line 70
    if-eqz v1, :cond_1

    .line 71
    .line 72
    iget v1, v1, Landroid/graphics/RectF;->left:F

    .line 73
    .line 74
    invoke-static {v1}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 75
    .line 76
    .line 77
    move-result-object v1

    .line 78
    goto :goto_1

    .line 79
    :cond_1
    move-object v1, v2

    .line 80
    :goto_1
    const/4 v3, 0x0

    .line 81
    invoke-static {v3, v1}, Lag1;->a(FLjava/lang/Float;)Z

    .line 82
    .line 83
    .line 84
    move-result v1

    .line 85
    const/4 v4, 0x1

    .line 86
    if-eqz v1, :cond_5

    .line 87
    .line 88
    iget-object v1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->computedBorderInsets:Landroid/graphics/RectF;

    .line 89
    .line 90
    if-eqz v1, :cond_2

    .line 91
    .line 92
    iget v1, v1, Landroid/graphics/RectF;->top:F

    .line 93
    .line 94
    invoke-static {v1}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 95
    .line 96
    .line 97
    move-result-object v1

    .line 98
    goto :goto_2

    .line 99
    :cond_2
    move-object v1, v2

    .line 100
    :goto_2
    invoke-static {v3, v1}, Lag1;->a(FLjava/lang/Float;)Z

    .line 101
    .line 102
    .line 103
    move-result v1

    .line 104
    if-eqz v1, :cond_5

    .line 105
    .line 106
    iget-object v1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->computedBorderInsets:Landroid/graphics/RectF;

    .line 107
    .line 108
    if-eqz v1, :cond_3

    .line 109
    .line 110
    iget v1, v1, Landroid/graphics/RectF;->right:F

    .line 111
    .line 112
    invoke-static {v1}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 113
    .line 114
    .line 115
    move-result-object v1

    .line 116
    goto :goto_3

    .line 117
    :cond_3
    move-object v1, v2

    .line 118
    :goto_3
    invoke-static {v3, v1}, Lag1;->a(FLjava/lang/Float;)Z

    .line 119
    .line 120
    .line 121
    move-result v1

    .line 122
    if-eqz v1, :cond_5

    .line 123
    .line 124
    iget-object v1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->computedBorderInsets:Landroid/graphics/RectF;

    .line 125
    .line 126
    if-eqz v1, :cond_4

    .line 127
    .line 128
    iget v1, v1, Landroid/graphics/RectF;->bottom:F

    .line 129
    .line 130
    invoke-static {v1}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 131
    .line 132
    .line 133
    move-result-object v2

    .line 134
    :cond_4
    invoke-static {v3, v2}, Lag1;->a(FLjava/lang/Float;)Z

    .line 135
    .line 136
    .line 137
    move-result v1

    .line 138
    if-eqz v1, :cond_5

    .line 139
    .line 140
    move v1, v0

    .line 141
    goto :goto_4

    .line 142
    :cond_5
    move v1, v4

    .line 143
    :goto_4
    iget-object v2, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->computedBorderRadius:Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 144
    .line 145
    if-eqz v2, :cond_7

    .line 146
    .line 147
    invoke-virtual {v2}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->hasRoundedBorders()Z

    .line 148
    .line 149
    .line 150
    move-result v2

    .line 151
    if-ne v2, v4, :cond_7

    .line 152
    .line 153
    iget-object v2, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->computedBorderRadius:Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 154
    .line 155
    if-eqz v2, :cond_7

    .line 156
    .line 157
    invoke-virtual {v2}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->isUniform()Z

    .line 158
    .line 159
    .line 160
    move-result v2

    .line 161
    if-nez v2, :cond_7

    .line 162
    .line 163
    iget-object v2, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->backgroundRenderPath:Landroid/graphics/Path;

    .line 164
    .line 165
    if-nez v2, :cond_6

    .line 166
    .line 167
    new-instance v2, Landroid/graphics/Path;

    .line 168
    .line 169
    invoke-direct {v2}, Landroid/graphics/Path;-><init>()V

    .line 170
    .line 171
    .line 172
    :cond_6
    iput-object v2, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->backgroundRenderPath:Landroid/graphics/Path;

    .line 173
    .line 174
    invoke-virtual {v2}, Landroid/graphics/Path;->reset()V

    .line 175
    .line 176
    .line 177
    :cond_7
    if-eqz v1, :cond_8

    .line 178
    .line 179
    iget-object v1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

    .line 180
    .line 181
    if-eqz v1, :cond_8

    .line 182
    .line 183
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->hasRoundedBorders()Z

    .line 184
    .line 185
    .line 186
    move-result v1

    .line 187
    if-ne v1, v4, :cond_8

    .line 188
    .line 189
    iget-object v1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->backgroundRect:Landroid/graphics/RectF;

    .line 190
    .line 191
    iget v2, v1, Landroid/graphics/RectF;->left:F

    .line 192
    .line 193
    iget v5, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->pathAdjustment:F

    .line 194
    .line 195
    add-float/2addr v2, v5

    .line 196
    iput v2, v1, Landroid/graphics/RectF;->left:F

    .line 197
    .line 198
    iget v2, v1, Landroid/graphics/RectF;->top:F

    .line 199
    .line 200
    add-float/2addr v2, v5

    .line 201
    iput v2, v1, Landroid/graphics/RectF;->top:F

    .line 202
    .line 203
    iget v2, v1, Landroid/graphics/RectF;->right:F

    .line 204
    .line 205
    sub-float/2addr v2, v5

    .line 206
    iput v2, v1, Landroid/graphics/RectF;->right:F

    .line 207
    .line 208
    iget v2, v1, Landroid/graphics/RectF;->bottom:F

    .line 209
    .line 210
    sub-float/2addr v2, v5

    .line 211
    iput v2, v1, Landroid/graphics/RectF;->bottom:F

    .line 212
    .line 213
    :cond_8
    iget-object v1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

    .line 214
    .line 215
    if-eqz v1, :cond_12

    .line 216
    .line 217
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->hasRoundedBorders()Z

    .line 218
    .line 219
    .line 220
    move-result v1

    .line 221
    if-ne v1, v4, :cond_12

    .line 222
    .line 223
    iget-object v1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->computedBorderRadius:Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 224
    .line 225
    if-eqz v1, :cond_9

    .line 226
    .line 227
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->isUniform()Z

    .line 228
    .line 229
    .line 230
    move-result v1

    .line 231
    if-ne v1, v4, :cond_9

    .line 232
    .line 233
    return-void

    .line 234
    :cond_9
    iget-object v1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->backgroundRenderPath:Landroid/graphics/Path;

    .line 235
    .line 236
    if-eqz v1, :cond_12

    .line 237
    .line 238
    iget-object v2, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->backgroundRect:Landroid/graphics/RectF;

    .line 239
    .line 240
    iget-object v5, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->computedBorderRadius:Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 241
    .line 242
    if-eqz v5, :cond_a

    .line 243
    .line 244
    invoke-virtual {v5}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 245
    .line 246
    .line 247
    move-result-object v5

    .line 248
    if-eqz v5, :cond_a

    .line 249
    .line 250
    invoke-virtual {v5}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 251
    .line 252
    .line 253
    move-result v5

    .line 254
    sget-object v6, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 255
    .line 256
    invoke-virtual {v6, v5}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 257
    .line 258
    .line 259
    move-result v5

    .line 260
    goto :goto_5

    .line 261
    :cond_a
    move v5, v3

    .line 262
    :goto_5
    iget-object v6, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->computedBorderRadius:Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 263
    .line 264
    if-eqz v6, :cond_b

    .line 265
    .line 266
    invoke-virtual {v6}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 267
    .line 268
    .line 269
    move-result-object v6

    .line 270
    if-eqz v6, :cond_b

    .line 271
    .line 272
    invoke-virtual {v6}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 273
    .line 274
    .line 275
    move-result v6

    .line 276
    sget-object v7, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 277
    .line 278
    invoke-virtual {v7, v6}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 279
    .line 280
    .line 281
    move-result v6

    .line 282
    goto :goto_6

    .line 283
    :cond_b
    move v6, v3

    .line 284
    :goto_6
    iget-object v7, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->computedBorderRadius:Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 285
    .line 286
    if-eqz v7, :cond_c

    .line 287
    .line 288
    invoke-virtual {v7}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopRight()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 289
    .line 290
    .line 291
    move-result-object v7

    .line 292
    if-eqz v7, :cond_c

    .line 293
    .line 294
    invoke-virtual {v7}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 295
    .line 296
    .line 297
    move-result v7

    .line 298
    sget-object v8, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 299
    .line 300
    invoke-virtual {v8, v7}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 301
    .line 302
    .line 303
    move-result v7

    .line 304
    goto :goto_7

    .line 305
    :cond_c
    move v7, v3

    .line 306
    :goto_7
    iget-object v8, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->computedBorderRadius:Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 307
    .line 308
    if-eqz v8, :cond_d

    .line 309
    .line 310
    invoke-virtual {v8}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopRight()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 311
    .line 312
    .line 313
    move-result-object v8

    .line 314
    if-eqz v8, :cond_d

    .line 315
    .line 316
    invoke-virtual {v8}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 317
    .line 318
    .line 319
    move-result v8

    .line 320
    sget-object v9, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 321
    .line 322
    invoke-virtual {v9, v8}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 323
    .line 324
    .line 325
    move-result v8

    .line 326
    goto :goto_8

    .line 327
    :cond_d
    move v8, v3

    .line 328
    :goto_8
    iget-object v9, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->computedBorderRadius:Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 329
    .line 330
    if-eqz v9, :cond_e

    .line 331
    .line 332
    invoke-virtual {v9}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getBottomRight()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 333
    .line 334
    .line 335
    move-result-object v9

    .line 336
    if-eqz v9, :cond_e

    .line 337
    .line 338
    invoke-virtual {v9}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 339
    .line 340
    .line 341
    move-result v9

    .line 342
    sget-object v10, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 343
    .line 344
    invoke-virtual {v10, v9}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 345
    .line 346
    .line 347
    move-result v9

    .line 348
    goto :goto_9

    .line 349
    :cond_e
    move v9, v3

    .line 350
    :goto_9
    iget-object v10, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->computedBorderRadius:Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 351
    .line 352
    if-eqz v10, :cond_f

    .line 353
    .line 354
    invoke-virtual {v10}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getBottomRight()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 355
    .line 356
    .line 357
    move-result-object v10

    .line 358
    if-eqz v10, :cond_f

    .line 359
    .line 360
    invoke-virtual {v10}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 361
    .line 362
    .line 363
    move-result v10

    .line 364
    sget-object v11, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 365
    .line 366
    invoke-virtual {v11, v10}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 367
    .line 368
    .line 369
    move-result v10

    .line 370
    goto :goto_a

    .line 371
    :cond_f
    move v10, v3

    .line 372
    :goto_a
    iget-object v11, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->computedBorderRadius:Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 373
    .line 374
    if-eqz v11, :cond_10

    .line 375
    .line 376
    invoke-virtual {v11}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getBottomLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 377
    .line 378
    .line 379
    move-result-object v11

    .line 380
    if-eqz v11, :cond_10

    .line 381
    .line 382
    invoke-virtual {v11}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 383
    .line 384
    .line 385
    move-result v11

    .line 386
    sget-object v12, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 387
    .line 388
    invoke-virtual {v12, v11}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 389
    .line 390
    .line 391
    move-result v11

    .line 392
    goto :goto_b

    .line 393
    :cond_10
    move v11, v3

    .line 394
    :goto_b
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->computedBorderRadius:Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 395
    .line 396
    if-eqz p0, :cond_11

    .line 397
    .line 398
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getBottomLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 399
    .line 400
    .line 401
    move-result-object p0

    .line 402
    if-eqz p0, :cond_11

    .line 403
    .line 404
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 405
    .line 406
    .line 407
    move-result p0

    .line 408
    sget-object v3, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 409
    .line 410
    invoke-virtual {v3, p0}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 411
    .line 412
    .line 413
    move-result v3

    .line 414
    :cond_11
    const/16 p0, 0x8

    .line 415
    .line 416
    new-array p0, p0, [F

    .line 417
    .line 418
    aput v5, p0, v0

    .line 419
    .line 420
    aput v6, p0, v4

    .line 421
    .line 422
    const/4 v0, 0x2

    .line 423
    aput v7, p0, v0

    .line 424
    .line 425
    const/4 v0, 0x3

    .line 426
    aput v8, p0, v0

    .line 427
    .line 428
    const/4 v0, 0x4

    .line 429
    aput v9, p0, v0

    .line 430
    .line 431
    const/4 v0, 0x5

    .line 432
    aput v10, p0, v0

    .line 433
    .line 434
    const/4 v0, 0x6

    .line 435
    aput v11, p0, v0

    .line 436
    .line 437
    const/4 v0, 0x7

    .line 438
    aput v3, p0, v0

    .line 439
    .line 440
    sget-object v0, Landroid/graphics/Path$Direction;->CW:Landroid/graphics/Path$Direction;

    .line 441
    .line 442
    invoke-virtual {v1, v2, p0, v0}, Landroid/graphics/Path;->addRoundRect(Landroid/graphics/RectF;[FLandroid/graphics/Path$Direction;)V

    .line 443
    .line 444
    .line 445
    :cond_12
    return-void
.end method


# virtual methods
.method public draw(Landroid/graphics/Canvas;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->updatePath()V

    .line 5
    .line 6
    .line 7
    invoke-virtual {p1}, Landroid/graphics/Canvas;->save()I

    .line 8
    .line 9
    .line 10
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->backgroundPaint:Landroid/graphics/Paint;

    .line 11
    .line 12
    invoke-virtual {v0}, Landroid/graphics/Paint;->getAlpha()I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    if-eqz v0, :cond_5

    .line 17
    .line 18
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->computedBorderRadius:Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 19
    .line 20
    const/4 v1, 0x1

    .line 21
    if-eqz v0, :cond_2

    .line 22
    .line 23
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->isUniform()Z

    .line 24
    .line 25
    .line 26
    move-result v0

    .line 27
    if-ne v0, v1, :cond_2

    .line 28
    .line 29
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

    .line 30
    .line 31
    if-eqz v0, :cond_2

    .line 32
    .line 33
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->hasRoundedBorders()Z

    .line 34
    .line 35
    .line 36
    move-result v0

    .line 37
    if-ne v0, v1, :cond_2

    .line 38
    .line 39
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->backgroundRect:Landroid/graphics/RectF;

    .line 40
    .line 41
    iget-object v1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->computedBorderRadius:Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 42
    .line 43
    const/4 v2, 0x0

    .line 44
    if-eqz v1, :cond_0

    .line 45
    .line 46
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 47
    .line 48
    .line 49
    move-result-object v1

    .line 50
    if-eqz v1, :cond_0

    .line 51
    .line 52
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 53
    .line 54
    .line 55
    move-result v1

    .line 56
    sget-object v3, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 57
    .line 58
    invoke-virtual {v3, v1}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 59
    .line 60
    .line 61
    move-result v1

    .line 62
    goto :goto_0

    .line 63
    :cond_0
    move v1, v2

    .line 64
    :goto_0
    iget-object v3, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->computedBorderRadius:Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 65
    .line 66
    if-eqz v3, :cond_1

    .line 67
    .line 68
    invoke-virtual {v3}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 69
    .line 70
    .line 71
    move-result-object v3

    .line 72
    if-eqz v3, :cond_1

    .line 73
    .line 74
    invoke-virtual {v3}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 75
    .line 76
    .line 77
    move-result v2

    .line 78
    sget-object v3, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 79
    .line 80
    invoke-virtual {v3, v2}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 81
    .line 82
    .line 83
    move-result v2

    .line 84
    :cond_1
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->backgroundPaint:Landroid/graphics/Paint;

    .line 85
    .line 86
    invoke-virtual {p1, v0, v1, v2, p0}, Landroid/graphics/Canvas;->drawRoundRect(Landroid/graphics/RectF;FFLandroid/graphics/Paint;)V

    .line 87
    .line 88
    .line 89
    goto :goto_1

    .line 90
    :cond_2
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

    .line 91
    .line 92
    if-eqz v0, :cond_4

    .line 93
    .line 94
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->hasRoundedBorders()Z

    .line 95
    .line 96
    .line 97
    move-result v0

    .line 98
    if-ne v0, v1, :cond_4

    .line 99
    .line 100
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->backgroundRenderPath:Landroid/graphics/Path;

    .line 101
    .line 102
    if-eqz v0, :cond_3

    .line 103
    .line 104
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->backgroundPaint:Landroid/graphics/Paint;

    .line 105
    .line 106
    invoke-virtual {p1, v0, p0}, Landroid/graphics/Canvas;->drawPath(Landroid/graphics/Path;Landroid/graphics/Paint;)V

    .line 107
    .line 108
    .line 109
    goto :goto_1

    .line 110
    :cond_3
    const-string p0, "Required value was null."

    .line 111
    .line 112
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 113
    .line 114
    .line 115
    return-void

    .line 116
    :cond_4
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->backgroundRect:Landroid/graphics/RectF;

    .line 117
    .line 118
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->backgroundPaint:Landroid/graphics/Paint;

    .line 119
    .line 120
    invoke-virtual {p1, v0, p0}, Landroid/graphics/Canvas;->drawRect(Landroid/graphics/RectF;Landroid/graphics/Paint;)V

    .line 121
    .line 122
    .line 123
    :cond_5
    :goto_1
    invoke-virtual {p1}, Landroid/graphics/Canvas;->restore()V

    .line 124
    .line 125
    .line 126
    return-void
.end method

.method public final getBackgroundColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->backgroundColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final getBorderInsets()Lcom/facebook/react/uimanager/style/BorderInsets;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->borderInsets:Lcom/facebook/react/uimanager/style/BorderInsets;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getBorderRadius()Lcom/facebook/react/uimanager/style/BorderRadiusStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

    .line 2
    .line 3
    return-object p0
.end method

.method public getOpacity()I
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->backgroundPaint:Landroid/graphics/Paint;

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

.method public invalidateSelf()V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-boolean v0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->needUpdatePath:Z

    .line 3
    .line 4
    invoke-super {p0}, Landroid/graphics/drawable/Drawable;->invalidateSelf()V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public onBoundsChange(Landroid/graphics/Rect;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-super {p0, p1}, Landroid/graphics/drawable/Drawable;->onBoundsChange(Landroid/graphics/Rect;)V

    .line 5
    .line 6
    .line 7
    const/4 p1, 0x1

    .line 8
    iput-boolean p1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->needUpdatePath:Z

    .line 9
    .line 10
    return-void
.end method

.method public setAlpha(I)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->backgroundPaint:Landroid/graphics/Paint;

    .line 2
    .line 3
    int-to-float p1, p1

    .line 4
    const/high16 v1, 0x437f0000    # 255.0f

    .line 5
    .line 6
    div-float/2addr p1, v1

    .line 7
    iget v2, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->backgroundColor:I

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
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->invalidateSelf()V

    .line 25
    .line 26
    .line 27
    return-void
.end method

.method public final setBackgroundColor(I)V
    .locals 1

    .line 1
    iget v0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->backgroundColor:I

    .line 2
    .line 3
    if-eq v0, p1, :cond_0

    .line 4
    .line 5
    iput p1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->backgroundColor:I

    .line 6
    .line 7
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->backgroundPaint:Landroid/graphics/Paint;

    .line 8
    .line 9
    invoke-virtual {v0, p1}, Landroid/graphics/Paint;->setColor(I)V

    .line 10
    .line 11
    .line 12
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->invalidateSelf()V

    .line 13
    .line 14
    .line 15
    :cond_0
    return-void
.end method

.method public final setBorderInsets(Lcom/facebook/react/uimanager/style/BorderInsets;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->borderInsets:Lcom/facebook/react/uimanager/style/BorderInsets;

    .line 2
    .line 3
    return-void
.end method

.method public final setBorderRadius(Lcom/facebook/react/uimanager/style/BorderRadiusStyle;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundDrawable;->borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

    .line 2
    .line 3
    return-void
.end method

.method public setColorFilter(Landroid/graphics/ColorFilter;)V
    .locals 0

    .line 1
    return-void
.end method
