.class public final Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;
.super Landroid/graphics/drawable/Drawable;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final blurRadius:F

.field private borderInsets:Lcom/facebook/react/uimanager/style/BorderInsets;

.field private borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

.field private final context:Landroid/content/Context;

.field private final offsetX:F

.field private final offsetY:F

.field private final shadowColor:I

.field private final shadowPaint:Landroid/graphics/Paint;

.field private final spread:F


# direct methods
.method public constructor <init>(Landroid/content/Context;IFFFFLcom/facebook/react/uimanager/style/BorderInsets;Lcom/facebook/react/uimanager/style/BorderRadiusStyle;)V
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
    iput-object p1, p0, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->context:Landroid/content/Context;

    .line 8
    .line 9
    iput p2, p0, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->shadowColor:I

    .line 10
    .line 11
    iput p3, p0, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->offsetX:F

    .line 12
    .line 13
    iput p4, p0, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->offsetY:F

    .line 14
    .line 15
    iput p5, p0, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->blurRadius:F

    .line 16
    .line 17
    iput p6, p0, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->spread:F

    .line 18
    .line 19
    iput-object p7, p0, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->borderInsets:Lcom/facebook/react/uimanager/style/BorderInsets;

    .line 20
    .line 21
    iput-object p8, p0, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

    .line 22
    .line 23
    new-instance p1, Landroid/graphics/Paint;

    .line 24
    .line 25
    invoke-direct {p1}, Landroid/graphics/Paint;-><init>()V

    .line 26
    .line 27
    .line 28
    invoke-virtual {p1, p2}, Landroid/graphics/Paint;->setColor(I)V

    .line 29
    .line 30
    .line 31
    sget-object p2, Lcom/facebook/react/uimanager/FilterHelper;->INSTANCE:Lcom/facebook/react/uimanager/FilterHelper;

    .line 32
    .line 33
    const/high16 p3, 0x3f000000    # 0.5f

    .line 34
    .line 35
    mul-float/2addr p5, p3

    .line 36
    invoke-virtual {p2, p5}, Lcom/facebook/react/uimanager/FilterHelper;->sigmaToRadius$ReactAndroid(F)F

    .line 37
    .line 38
    .line 39
    move-result p2

    .line 40
    const/4 p3, 0x0

    .line 41
    cmpl-float p3, p2, p3

    .line 42
    .line 43
    if-lez p3, :cond_0

    .line 44
    .line 45
    new-instance p3, Landroid/graphics/BlurMaskFilter;

    .line 46
    .line 47
    sget-object p4, Landroid/graphics/BlurMaskFilter$Blur;->NORMAL:Landroid/graphics/BlurMaskFilter$Blur;

    .line 48
    .line 49
    invoke-direct {p3, p2, p4}, Landroid/graphics/BlurMaskFilter;-><init>(FLandroid/graphics/BlurMaskFilter$Blur;)V

    .line 50
    .line 51
    .line 52
    invoke-virtual {p1, p3}, Landroid/graphics/Paint;->setMaskFilter(Landroid/graphics/MaskFilter;)Landroid/graphics/MaskFilter;

    .line 53
    .line 54
    .line 55
    :cond_0
    iput-object p1, p0, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->shadowPaint:Landroid/graphics/Paint;

    .line 56
    .line 57
    return-void
.end method

.method public synthetic constructor <init>(Landroid/content/Context;IFFFFLcom/facebook/react/uimanager/style/BorderInsets;Lcom/facebook/react/uimanager/style/BorderRadiusStyle;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 1

    and-int/lit8 p10, p9, 0x40

    const/4 v0, 0x0

    if-eqz p10, :cond_0

    move-object p7, v0

    :cond_0
    and-int/lit16 p9, p9, 0x80

    if-eqz p9, :cond_1

    move-object p8, v0

    .line 58
    :cond_1
    invoke-direct/range {p0 .. p8}, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;-><init>(Landroid/content/Context;IFFFFLcom/facebook/react/uimanager/style/BorderInsets;Lcom/facebook/react/uimanager/style/BorderRadiusStyle;)V

    return-void
.end method

.method private final computeBorderInsets()Landroid/graphics/RectF;
    .locals 5

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->borderInsets:Lcom/facebook/react/uimanager/style/BorderInsets;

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
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->context:Landroid/content/Context;

    .line 10
    .line 11
    invoke-virtual {v0, v1, p0}, Lcom/facebook/react/uimanager/style/BorderInsets;->resolve(ILandroid/content/Context;)Landroid/graphics/RectF;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    if-eqz p0, :cond_0

    .line 16
    .line 17
    new-instance v0, Landroid/graphics/RectF;

    .line 18
    .line 19
    sget-object v1, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 20
    .line 21
    iget v2, p0, Landroid/graphics/RectF;->left:F

    .line 22
    .line 23
    invoke-virtual {v1, v2}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 24
    .line 25
    .line 26
    move-result v2

    .line 27
    iget v3, p0, Landroid/graphics/RectF;->top:F

    .line 28
    .line 29
    invoke-virtual {v1, v3}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 30
    .line 31
    .line 32
    move-result v3

    .line 33
    iget v4, p0, Landroid/graphics/RectF;->right:F

    .line 34
    .line 35
    invoke-virtual {v1, v4}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 36
    .line 37
    .line 38
    move-result v4

    .line 39
    iget p0, p0, Landroid/graphics/RectF;->bottom:F

    .line 40
    .line 41
    invoke-virtual {v1, p0}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 42
    .line 43
    .line 44
    move-result p0

    .line 45
    invoke-direct {v0, v2, v3, v4, p0}, Landroid/graphics/RectF;-><init>(FFFF)V

    .line 46
    .line 47
    .line 48
    return-object v0

    .line 49
    :cond_0
    const/4 p0, 0x0

    .line 50
    return-object p0
.end method

.method private final computeBorderRadii()Lcom/facebook/react/uimanager/style/ComputedBorderRadius;
    .locals 7

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_0

    .line 5
    .line 6
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getLayoutDirection()I

    .line 7
    .line 8
    .line 9
    move-result v2

    .line 10
    iget-object v3, p0, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->context:Landroid/content/Context;

    .line 11
    .line 12
    sget-object v4, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 13
    .line 14
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 15
    .line 16
    .line 17
    move-result-object v5

    .line 18
    invoke-virtual {v5}, Landroid/graphics/Rect;->width()I

    .line 19
    .line 20
    .line 21
    move-result v5

    .line 22
    int-to-float v5, v5

    .line 23
    invoke-virtual {v4, v5}, Lcom/facebook/react/uimanager/PixelUtil;->pxToDp(F)F

    .line 24
    .line 25
    .line 26
    move-result v5

    .line 27
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    invoke-virtual {p0}, Landroid/graphics/Rect;->height()I

    .line 32
    .line 33
    .line 34
    move-result p0

    .line 35
    int-to-float p0, p0

    .line 36
    invoke-virtual {v4, p0}, Lcom/facebook/react/uimanager/PixelUtil;->pxToDp(F)F

    .line 37
    .line 38
    .line 39
    move-result p0

    .line 40
    invoke-virtual {v0, v2, v3, v5, p0}, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->resolve(ILandroid/content/Context;FF)Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 41
    .line 42
    .line 43
    move-result-object p0

    .line 44
    goto :goto_0

    .line 45
    :cond_0
    move-object p0, v1

    .line 46
    :goto_0
    if-eqz p0, :cond_1

    .line 47
    .line 48
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->hasRoundedBorders()Z

    .line 49
    .line 50
    .line 51
    move-result v0

    .line 52
    const/4 v2, 0x1

    .line 53
    if-ne v0, v2, :cond_1

    .line 54
    .line 55
    new-instance v0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 56
    .line 57
    new-instance v1, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 58
    .line 59
    sget-object v2, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 60
    .line 61
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 62
    .line 63
    .line 64
    move-result-object v3

    .line 65
    invoke-virtual {v3}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 66
    .line 67
    .line 68
    move-result v3

    .line 69
    invoke-virtual {v2, v3}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 70
    .line 71
    .line 72
    move-result v3

    .line 73
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 74
    .line 75
    .line 76
    move-result-object v4

    .line 77
    invoke-virtual {v4}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 78
    .line 79
    .line 80
    move-result v4

    .line 81
    invoke-virtual {v2, v4}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 82
    .line 83
    .line 84
    move-result v4

    .line 85
    invoke-direct {v1, v3, v4}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(FF)V

    .line 86
    .line 87
    .line 88
    new-instance v3, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 89
    .line 90
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopRight()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 91
    .line 92
    .line 93
    move-result-object v4

    .line 94
    invoke-virtual {v4}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 95
    .line 96
    .line 97
    move-result v4

    .line 98
    invoke-virtual {v2, v4}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 99
    .line 100
    .line 101
    move-result v4

    .line 102
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopRight()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 103
    .line 104
    .line 105
    move-result-object v5

    .line 106
    invoke-virtual {v5}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 107
    .line 108
    .line 109
    move-result v5

    .line 110
    invoke-virtual {v2, v5}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 111
    .line 112
    .line 113
    move-result v5

    .line 114
    invoke-direct {v3, v4, v5}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(FF)V

    .line 115
    .line 116
    .line 117
    new-instance v4, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 118
    .line 119
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getBottomLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 120
    .line 121
    .line 122
    move-result-object v5

    .line 123
    invoke-virtual {v5}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 124
    .line 125
    .line 126
    move-result v5

    .line 127
    invoke-virtual {v2, v5}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 128
    .line 129
    .line 130
    move-result v5

    .line 131
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getBottomLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 132
    .line 133
    .line 134
    move-result-object v6

    .line 135
    invoke-virtual {v6}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 136
    .line 137
    .line 138
    move-result v6

    .line 139
    invoke-virtual {v2, v6}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 140
    .line 141
    .line 142
    move-result v6

    .line 143
    invoke-direct {v4, v5, v6}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(FF)V

    .line 144
    .line 145
    .line 146
    new-instance v5, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 147
    .line 148
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getBottomRight()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 149
    .line 150
    .line 151
    move-result-object v6

    .line 152
    invoke-virtual {v6}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 153
    .line 154
    .line 155
    move-result v6

    .line 156
    invoke-virtual {v2, v6}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 157
    .line 158
    .line 159
    move-result v6

    .line 160
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getBottomRight()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 161
    .line 162
    .line 163
    move-result-object p0

    .line 164
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 165
    .line 166
    .line 167
    move-result p0

    .line 168
    invoke-virtual {v2, p0}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 169
    .line 170
    .line 171
    move-result p0

    .line 172
    invoke-direct {v5, v6, p0}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(FF)V

    .line 173
    .line 174
    .line 175
    invoke-direct {v0, v1, v3, v4, v5}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;-><init>(Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;)V

    .line 176
    .line 177
    .line 178
    return-object v0

    .line 179
    :cond_1
    return-object v1
.end method

.method private final innerRadius(FLjava/lang/Float;)F
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    if-eqz p2, :cond_0

    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Float;->floatValue()F

    .line 5
    .line 6
    .line 7
    move-result p2

    .line 8
    goto :goto_0

    .line 9
    :cond_0
    move p2, p0

    .line 10
    :goto_0
    sub-float/2addr p1, p2

    .line 11
    cmpg-float p2, p1, p0

    .line 12
    .line 13
    if-gez p2, :cond_1

    .line 14
    .line 15
    return p0

    .line 16
    :cond_1
    return p1
.end method


# virtual methods
.method public draw(Landroid/graphics/Canvas;)V
    .locals 13

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->computeBorderRadii()Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    invoke-direct {p0}, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->computeBorderInsets()Landroid/graphics/RectF;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    new-instance v2, Landroid/graphics/RectF;

    .line 13
    .line 14
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 15
    .line 16
    .line 17
    move-result-object v3

    .line 18
    iget v3, v3, Landroid/graphics/Rect;->left:I

    .line 19
    .line 20
    int-to-float v3, v3

    .line 21
    const/4 v4, 0x0

    .line 22
    if-eqz v1, :cond_0

    .line 23
    .line 24
    iget v5, v1, Landroid/graphics/RectF;->left:F

    .line 25
    .line 26
    goto :goto_0

    .line 27
    :cond_0
    move v5, v4

    .line 28
    :goto_0
    add-float/2addr v3, v5

    .line 29
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 30
    .line 31
    .line 32
    move-result-object v5

    .line 33
    iget v5, v5, Landroid/graphics/Rect;->top:I

    .line 34
    .line 35
    int-to-float v5, v5

    .line 36
    if-eqz v1, :cond_1

    .line 37
    .line 38
    iget v6, v1, Landroid/graphics/RectF;->top:F

    .line 39
    .line 40
    goto :goto_1

    .line 41
    :cond_1
    move v6, v4

    .line 42
    :goto_1
    add-float/2addr v5, v6

    .line 43
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 44
    .line 45
    .line 46
    move-result-object v6

    .line 47
    iget v6, v6, Landroid/graphics/Rect;->right:I

    .line 48
    .line 49
    int-to-float v6, v6

    .line 50
    if-eqz v1, :cond_2

    .line 51
    .line 52
    iget v7, v1, Landroid/graphics/RectF;->right:F

    .line 53
    .line 54
    goto :goto_2

    .line 55
    :cond_2
    move v7, v4

    .line 56
    :goto_2
    sub-float/2addr v6, v7

    .line 57
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 58
    .line 59
    .line 60
    move-result-object v7

    .line 61
    iget v7, v7, Landroid/graphics/Rect;->bottom:I

    .line 62
    .line 63
    int-to-float v7, v7

    .line 64
    if-eqz v1, :cond_3

    .line 65
    .line 66
    iget v4, v1, Landroid/graphics/RectF;->bottom:F

    .line 67
    .line 68
    :cond_3
    sub-float/2addr v7, v4

    .line 69
    invoke-direct {v2, v3, v5, v6, v7}, Landroid/graphics/RectF;-><init>(FFFF)V

    .line 70
    .line 71
    .line 72
    const/4 v3, 0x0

    .line 73
    const/4 v4, 0x0

    .line 74
    if-eqz v0, :cond_c

    .line 75
    .line 76
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 77
    .line 78
    .line 79
    move-result-object v5

    .line 80
    invoke-virtual {v5}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 81
    .line 82
    .line 83
    move-result v5

    .line 84
    if-eqz v1, :cond_4

    .line 85
    .line 86
    iget v6, v1, Landroid/graphics/RectF;->left:F

    .line 87
    .line 88
    invoke-static {v6}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 89
    .line 90
    .line 91
    move-result-object v6

    .line 92
    goto :goto_3

    .line 93
    :cond_4
    move-object v6, v4

    .line 94
    :goto_3
    invoke-direct {p0, v5, v6}, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->innerRadius(FLjava/lang/Float;)F

    .line 95
    .line 96
    .line 97
    move-result v5

    .line 98
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 99
    .line 100
    .line 101
    move-result-object v6

    .line 102
    invoke-virtual {v6}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 103
    .line 104
    .line 105
    move-result v6

    .line 106
    if-eqz v1, :cond_5

    .line 107
    .line 108
    iget v7, v1, Landroid/graphics/RectF;->top:F

    .line 109
    .line 110
    invoke-static {v7}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 111
    .line 112
    .line 113
    move-result-object v7

    .line 114
    goto :goto_4

    .line 115
    :cond_5
    move-object v7, v4

    .line 116
    :goto_4
    invoke-direct {p0, v6, v7}, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->innerRadius(FLjava/lang/Float;)F

    .line 117
    .line 118
    .line 119
    move-result v6

    .line 120
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopRight()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 121
    .line 122
    .line 123
    move-result-object v7

    .line 124
    invoke-virtual {v7}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 125
    .line 126
    .line 127
    move-result v7

    .line 128
    if-eqz v1, :cond_6

    .line 129
    .line 130
    iget v8, v1, Landroid/graphics/RectF;->right:F

    .line 131
    .line 132
    invoke-static {v8}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 133
    .line 134
    .line 135
    move-result-object v8

    .line 136
    goto :goto_5

    .line 137
    :cond_6
    move-object v8, v4

    .line 138
    :goto_5
    invoke-direct {p0, v7, v8}, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->innerRadius(FLjava/lang/Float;)F

    .line 139
    .line 140
    .line 141
    move-result v7

    .line 142
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopRight()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 143
    .line 144
    .line 145
    move-result-object v8

    .line 146
    invoke-virtual {v8}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 147
    .line 148
    .line 149
    move-result v8

    .line 150
    if-eqz v1, :cond_7

    .line 151
    .line 152
    iget v9, v1, Landroid/graphics/RectF;->top:F

    .line 153
    .line 154
    invoke-static {v9}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 155
    .line 156
    .line 157
    move-result-object v9

    .line 158
    goto :goto_6

    .line 159
    :cond_7
    move-object v9, v4

    .line 160
    :goto_6
    invoke-direct {p0, v8, v9}, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->innerRadius(FLjava/lang/Float;)F

    .line 161
    .line 162
    .line 163
    move-result v8

    .line 164
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getBottomRight()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 165
    .line 166
    .line 167
    move-result-object v9

    .line 168
    invoke-virtual {v9}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 169
    .line 170
    .line 171
    move-result v9

    .line 172
    if-eqz v1, :cond_8

    .line 173
    .line 174
    iget v10, v1, Landroid/graphics/RectF;->right:F

    .line 175
    .line 176
    invoke-static {v10}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 177
    .line 178
    .line 179
    move-result-object v10

    .line 180
    goto :goto_7

    .line 181
    :cond_8
    move-object v10, v4

    .line 182
    :goto_7
    invoke-direct {p0, v9, v10}, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->innerRadius(FLjava/lang/Float;)F

    .line 183
    .line 184
    .line 185
    move-result v9

    .line 186
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getBottomRight()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 187
    .line 188
    .line 189
    move-result-object v10

    .line 190
    invoke-virtual {v10}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 191
    .line 192
    .line 193
    move-result v10

    .line 194
    if-eqz v1, :cond_9

    .line 195
    .line 196
    iget v11, v1, Landroid/graphics/RectF;->bottom:F

    .line 197
    .line 198
    invoke-static {v11}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 199
    .line 200
    .line 201
    move-result-object v11

    .line 202
    goto :goto_8

    .line 203
    :cond_9
    move-object v11, v4

    .line 204
    :goto_8
    invoke-direct {p0, v10, v11}, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->innerRadius(FLjava/lang/Float;)F

    .line 205
    .line 206
    .line 207
    move-result v10

    .line 208
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getBottomLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 209
    .line 210
    .line 211
    move-result-object v11

    .line 212
    invoke-virtual {v11}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 213
    .line 214
    .line 215
    move-result v11

    .line 216
    if-eqz v1, :cond_a

    .line 217
    .line 218
    iget v12, v1, Landroid/graphics/RectF;->left:F

    .line 219
    .line 220
    invoke-static {v12}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 221
    .line 222
    .line 223
    move-result-object v12

    .line 224
    goto :goto_9

    .line 225
    :cond_a
    move-object v12, v4

    .line 226
    :goto_9
    invoke-direct {p0, v11, v12}, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->innerRadius(FLjava/lang/Float;)F

    .line 227
    .line 228
    .line 229
    move-result v11

    .line 230
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getBottomLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 231
    .line 232
    .line 233
    move-result-object v0

    .line 234
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 235
    .line 236
    .line 237
    move-result v0

    .line 238
    if-eqz v1, :cond_b

    .line 239
    .line 240
    iget v1, v1, Landroid/graphics/RectF;->bottom:F

    .line 241
    .line 242
    invoke-static {v1}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 243
    .line 244
    .line 245
    move-result-object v4

    .line 246
    :cond_b
    invoke-direct {p0, v0, v4}, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->innerRadius(FLjava/lang/Float;)F

    .line 247
    .line 248
    .line 249
    move-result v0

    .line 250
    const/16 v1, 0x8

    .line 251
    .line 252
    new-array v4, v1, [F

    .line 253
    .line 254
    aput v5, v4, v3

    .line 255
    .line 256
    const/4 v1, 0x1

    .line 257
    aput v6, v4, v1

    .line 258
    .line 259
    const/4 v1, 0x2

    .line 260
    aput v7, v4, v1

    .line 261
    .line 262
    const/4 v1, 0x3

    .line 263
    aput v8, v4, v1

    .line 264
    .line 265
    const/4 v1, 0x4

    .line 266
    aput v9, v4, v1

    .line 267
    .line 268
    const/4 v1, 0x5

    .line 269
    aput v10, v4, v1

    .line 270
    .line 271
    const/4 v1, 0x6

    .line 272
    aput v11, v4, v1

    .line 273
    .line 274
    const/4 v1, 0x7

    .line 275
    aput v0, v4, v1

    .line 276
    .line 277
    :cond_c
    sget-object v0, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 278
    .line 279
    iget v1, p0, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->offsetX:F

    .line 280
    .line 281
    invoke-virtual {v0, v1}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 282
    .line 283
    .line 284
    move-result v1

    .line 285
    iget v5, p0, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->offsetY:F

    .line 286
    .line 287
    invoke-virtual {v0, v5}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 288
    .line 289
    .line 290
    move-result v5

    .line 291
    iget v6, p0, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->spread:F

    .line 292
    .line 293
    invoke-virtual {v0, v6}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 294
    .line 295
    .line 296
    move-result v0

    .line 297
    new-instance v9, Landroid/graphics/RectF;

    .line 298
    .line 299
    invoke-direct {v9, v2}, Landroid/graphics/RectF;-><init>(Landroid/graphics/RectF;)V

    .line 300
    .line 301
    .line 302
    const/high16 v6, 0x40000000    # 2.0f

    .line 303
    .line 304
    mul-float/2addr v6, v0

    .line 305
    invoke-virtual {v2}, Landroid/graphics/RectF;->width()F

    .line 306
    .line 307
    .line 308
    move-result v7

    .line 309
    cmpl-float v6, v6, v7

    .line 310
    .line 311
    if-lez v6, :cond_d

    .line 312
    .line 313
    invoke-virtual {v9}, Landroid/graphics/RectF;->setEmpty()V

    .line 314
    .line 315
    .line 316
    goto :goto_a

    .line 317
    :cond_d
    invoke-virtual {v9, v0, v0}, Landroid/graphics/RectF;->inset(FF)V

    .line 318
    .line 319
    .line 320
    :goto_a
    invoke-virtual {v9, v1, v5}, Landroid/graphics/RectF;->offset(FF)V

    .line 321
    .line 322
    .line 323
    sget-object v1, Lcom/facebook/react/uimanager/FilterHelper;->INSTANCE:Lcom/facebook/react/uimanager/FilterHelper;

    .line 324
    .line 325
    iget v5, p0, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->blurRadius:F

    .line 326
    .line 327
    invoke-virtual {v1, v5}, Lcom/facebook/react/uimanager/FilterHelper;->sigmaToRadius$ReactAndroid(F)F

    .line 328
    .line 329
    .line 330
    move-result v1

    .line 331
    new-instance v7, Landroid/graphics/RectF;

    .line 332
    .line 333
    invoke-direct {v7, v9}, Landroid/graphics/RectF;-><init>(Landroid/graphics/RectF;)V

    .line 334
    .line 335
    .line 336
    invoke-virtual {v7, v2}, Landroid/graphics/RectF;->set(Landroid/graphics/RectF;)V

    .line 337
    .line 338
    .line 339
    neg-float v1, v1

    .line 340
    invoke-virtual {v7, v1, v1}, Landroid/graphics/RectF;->inset(FF)V

    .line 341
    .line 342
    .line 343
    new-instance v1, Landroid/graphics/RectF;

    .line 344
    .line 345
    invoke-direct {v1, v9}, Landroid/graphics/RectF;-><init>(Landroid/graphics/RectF;)V

    .line 346
    .line 347
    .line 348
    invoke-virtual {v7, v1}, Landroid/graphics/RectF;->union(Landroid/graphics/RectF;)V

    .line 349
    .line 350
    .line 351
    invoke-virtual {p1}, Landroid/graphics/Canvas;->save()I

    .line 352
    .line 353
    .line 354
    move-result v1

    .line 355
    if-eqz v4, :cond_10

    .line 356
    .line 357
    new-instance v5, Landroid/graphics/Path;

    .line 358
    .line 359
    invoke-direct {v5}, Landroid/graphics/Path;-><init>()V

    .line 360
    .line 361
    .line 362
    sget-object v6, Landroid/graphics/Path$Direction;->CW:Landroid/graphics/Path$Direction;

    .line 363
    .line 364
    invoke-virtual {v5, v2, v4, v6}, Landroid/graphics/Path;->addRoundRect(Landroid/graphics/RectF;[FLandroid/graphics/Path$Direction;)V

    .line 365
    .line 366
    .line 367
    invoke-virtual {p1, v5}, Landroid/graphics/Canvas;->clipPath(Landroid/graphics/Path;)Z

    .line 368
    .line 369
    .line 370
    new-instance v2, Ljava/util/ArrayList;

    .line 371
    .line 372
    array-length v5, v4

    .line 373
    invoke-direct {v2, v5}, Ljava/util/ArrayList;-><init>(I)V

    .line 374
    .line 375
    .line 376
    array-length v5, v4

    .line 377
    move v6, v3

    .line 378
    :goto_b
    if-ge v6, v5, :cond_e

    .line 379
    .line 380
    aget v8, v4, v6

    .line 381
    .line 382
    neg-float v10, v0

    .line 383
    invoke-static {v8, v10}, Lcom/facebook/react/uimanager/drawable/BoxShadowBorderRadiusKt;->adjustRadiusForSpread(FF)F

    .line 384
    .line 385
    .line 386
    move-result v8

    .line 387
    invoke-static {v8}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 388
    .line 389
    .line 390
    move-result-object v8

    .line 391
    invoke-virtual {v2, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 392
    .line 393
    .line 394
    add-int/lit8 v6, v6, 0x1

    .line 395
    .line 396
    goto :goto_b

    .line 397
    :cond_e
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    .line 398
    .line 399
    .line 400
    move-result v0

    .line 401
    new-array v10, v0, [F

    .line 402
    .line 403
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    .line 404
    .line 405
    .line 406
    move-result v0

    .line 407
    move v4, v3

    .line 408
    :goto_c
    if-ge v4, v0, :cond_f

    .line 409
    .line 410
    invoke-virtual {v2, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 411
    .line 412
    .line 413
    move-result-object v5

    .line 414
    add-int/lit8 v4, v4, 0x1

    .line 415
    .line 416
    check-cast v5, Ljava/lang/Number;

    .line 417
    .line 418
    invoke-virtual {v5}, Ljava/lang/Number;->floatValue()F

    .line 419
    .line 420
    .line 421
    move-result v5

    .line 422
    add-int/lit8 v6, v3, 0x1

    .line 423
    .line 424
    aput v5, v10, v3

    .line 425
    .line 426
    move v3, v6

    .line 427
    goto :goto_c

    .line 428
    :cond_f
    invoke-static {}, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawableKt;->access$getZERO_RADII$p()[F

    .line 429
    .line 430
    .line 431
    move-result-object v8

    .line 432
    iget-object v11, p0, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->shadowPaint:Landroid/graphics/Paint;

    .line 433
    .line 434
    move-object v6, p1

    .line 435
    invoke-static/range {v6 .. v11}, Lmj;->o(Landroid/graphics/Canvas;Landroid/graphics/RectF;[FLandroid/graphics/RectF;[FLandroid/graphics/Paint;)V

    .line 436
    .line 437
    .line 438
    goto :goto_d

    .line 439
    :cond_10
    move-object v6, p1

    .line 440
    invoke-virtual {v6, v2}, Landroid/graphics/Canvas;->clipRect(Landroid/graphics/RectF;)Z

    .line 441
    .line 442
    .line 443
    invoke-static {}, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawableKt;->access$getZERO_RADII$p()[F

    .line 444
    .line 445
    .line 446
    move-result-object v8

    .line 447
    invoke-static {}, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawableKt;->access$getZERO_RADII$p()[F

    .line 448
    .line 449
    .line 450
    move-result-object v10

    .line 451
    iget-object v11, p0, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->shadowPaint:Landroid/graphics/Paint;

    .line 452
    .line 453
    invoke-static/range {v6 .. v11}, Lmj;->y(Landroid/graphics/Canvas;Landroid/graphics/RectF;[FLandroid/graphics/RectF;[FLandroid/graphics/Paint;)V

    .line 454
    .line 455
    .line 456
    :goto_d
    invoke-virtual {v6, v1}, Landroid/graphics/Canvas;->restoreToCount(I)V

    .line 457
    .line 458
    .line 459
    return-void
.end method

.method public final getBorderInsets()Lcom/facebook/react/uimanager/style/BorderInsets;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->borderInsets:Lcom/facebook/react/uimanager/style/BorderInsets;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getBorderRadius()Lcom/facebook/react/uimanager/style/BorderRadiusStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

    .line 2
    .line 3
    return-object p0
.end method

.method public getOpacity()I
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->shadowPaint:Landroid/graphics/Paint;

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
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->shadowPaint:Landroid/graphics/Paint;

    .line 2
    .line 3
    int-to-float p1, p1

    .line 4
    const/high16 v1, 0x437f0000    # 255.0f

    .line 5
    .line 6
    div-float/2addr p1, v1

    .line 7
    iget v2, p0, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->shadowColor:I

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

.method public final setBorderInsets(Lcom/facebook/react/uimanager/style/BorderInsets;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->borderInsets:Lcom/facebook/react/uimanager/style/BorderInsets;

    .line 2
    .line 3
    return-void
.end method

.method public final setBorderRadius(Lcom/facebook/react/uimanager/style/BorderRadiusStyle;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

    .line 2
    .line 3
    return-void
.end method

.method public setColorFilter(Landroid/graphics/ColorFilter;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawable;->shadowPaint:Landroid/graphics/Paint;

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
