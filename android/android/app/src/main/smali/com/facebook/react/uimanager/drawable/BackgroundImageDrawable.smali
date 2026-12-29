.class public final Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;
.super Landroid/graphics/drawable/Drawable;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private backgroundImageClipPath:Landroid/graphics/Path;

.field private backgroundImageLayers:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lcom/facebook/react/uimanager/style/BackgroundImageLayer;",
            ">;"
        }
    .end annotation
.end field

.field private final backgroundPaint:Landroid/graphics/Paint;

.field private backgroundPaintingArea:Landroid/graphics/RectF;

.field private backgroundPosition:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lcom/facebook/react/uimanager/style/BackgroundPosition;",
            ">;"
        }
    .end annotation
.end field

.field private backgroundPositioningArea:Landroid/graphics/RectF;

.field private backgroundRepeat:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lcom/facebook/react/uimanager/style/BackgroundRepeat;",
            ">;"
        }
    .end annotation
.end field

.field private backgroundSize:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "+",
            "Lcom/facebook/react/uimanager/style/BackgroundSize;",
            ">;"
        }
    .end annotation
.end field

.field private borderInsets:Lcom/facebook/react/uimanager/style/BorderInsets;

.field private borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

.field private final context:Landroid/content/Context;

.field private needUpdatePath:Z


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
    iput-object p1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->context:Landroid/content/Context;

    .line 8
    .line 9
    iput-object p2, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

    .line 10
    .line 11
    iput-object p3, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->borderInsets:Lcom/facebook/react/uimanager/style/BorderInsets;

    .line 12
    .line 13
    const/4 p1, 0x1

    .line 14
    iput-boolean p1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->needUpdatePath:Z

    .line 15
    .line 16
    new-instance p2, Landroid/graphics/Paint;

    .line 17
    .line 18
    invoke-direct {p2, p1}, Landroid/graphics/Paint;-><init>(I)V

    .line 19
    .line 20
    .line 21
    sget-object p1, Landroid/graphics/Paint$Style;->FILL:Landroid/graphics/Paint$Style;

    .line 22
    .line 23
    invoke-virtual {p2, p1}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 24
    .line 25
    .line 26
    iput-object p2, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->backgroundPaint:Landroid/graphics/Paint;

    .line 27
    .line 28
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

    .line 29
    :cond_1
    invoke-direct {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;-><init>(Landroid/content/Context;Lcom/facebook/react/uimanager/style/BorderRadiusStyle;Lcom/facebook/react/uimanager/style/BorderInsets;)V

    return-void
.end method

.method private final calculateBackgroundImageSize(FFFFLcom/facebook/react/uimanager/style/BackgroundSize;Lcom/facebook/react/uimanager/style/BackgroundRepeat;)Li12;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(FFFF",
            "Lcom/facebook/react/uimanager/style/BackgroundSize;",
            "Lcom/facebook/react/uimanager/style/BackgroundRepeat;",
            ")",
            "Li12;"
        }
    .end annotation

    .line 1
    instance-of v0, p5, Lcom/facebook/react/uimanager/style/BackgroundSize$LengthPercentageAuto;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    check-cast p5, Lcom/facebook/react/uimanager/style/BackgroundSize$LengthPercentageAuto;

    .line 6
    .line 7
    invoke-virtual {p5}, Lcom/facebook/react/uimanager/style/BackgroundSize$LengthPercentageAuto;->getLengthPercentage()Lcom/facebook/react/uimanager/style/BackgroundSizeLengthPercentage;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/BackgroundSizeLengthPercentage;->getX()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    invoke-virtual {p5}, Lcom/facebook/react/uimanager/style/BackgroundSize$LengthPercentageAuto;->getLengthPercentage()Lcom/facebook/react/uimanager/style/BackgroundSizeLengthPercentage;

    .line 16
    .line 17
    .line 18
    move-result-object p5

    .line 19
    invoke-virtual {p5}, Lcom/facebook/react/uimanager/style/BackgroundSizeLengthPercentage;->getY()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 20
    .line 21
    .line 22
    move-result-object p5

    .line 23
    if-eqz v0, :cond_0

    .line 24
    .line 25
    if-eqz p5, :cond_0

    .line 26
    .line 27
    invoke-direct {p0, v0, p1}, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->positionToPixels(Lcom/facebook/react/uimanager/LengthPercentage;F)F

    .line 28
    .line 29
    .line 30
    move-result p3

    .line 31
    invoke-direct {p0, p5, p2}, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->positionToPixels(Lcom/facebook/react/uimanager/LengthPercentage;F)F

    .line 32
    .line 33
    .line 34
    move-result p4

    .line 35
    :cond_0
    const/4 p0, 0x0

    .line 36
    if-eqz p6, :cond_1

    .line 37
    .line 38
    invoke-virtual {p6}, Lcom/facebook/react/uimanager/style/BackgroundRepeat;->getX()Lcom/facebook/react/uimanager/style/BackgroundRepeatKeyword;

    .line 39
    .line 40
    .line 41
    move-result-object p5

    .line 42
    goto :goto_0

    .line 43
    :cond_1
    move-object p5, p0

    .line 44
    :goto_0
    sget-object v0, Lcom/facebook/react/uimanager/style/BackgroundRepeatKeyword;->Round:Lcom/facebook/react/uimanager/style/BackgroundRepeatKeyword;

    .line 45
    .line 46
    const/4 v1, 0x0

    .line 47
    if-ne p5, v0, :cond_2

    .line 48
    .line 49
    cmpl-float p5, p3, v1

    .line 50
    .line 51
    if-lez p5, :cond_2

    .line 52
    .line 53
    rem-float p5, p1, p3

    .line 54
    .line 55
    invoke-static {p5, v1}, Lcom/facebook/react/uimanager/FloatUtil;->floatsEqual(FF)Z

    .line 56
    .line 57
    .line 58
    move-result p5

    .line 59
    if-nez p5, :cond_2

    .line 60
    .line 61
    div-float p5, p1, p3

    .line 62
    .line 63
    float-to-double v2, p5

    .line 64
    invoke-static {v2, v3}, Ljava/lang/Math;->rint(D)D

    .line 65
    .line 66
    .line 67
    move-result-wide v2

    .line 68
    double-to-float p5, v2

    .line 69
    cmpl-float v2, p5, v1

    .line 70
    .line 71
    if-lez v2, :cond_2

    .line 72
    .line 73
    div-float p3, p1, p5

    .line 74
    .line 75
    :cond_2
    if-eqz p6, :cond_3

    .line 76
    .line 77
    invoke-virtual {p6}, Lcom/facebook/react/uimanager/style/BackgroundRepeat;->getY()Lcom/facebook/react/uimanager/style/BackgroundRepeatKeyword;

    .line 78
    .line 79
    .line 80
    move-result-object p0

    .line 81
    :cond_3
    if-ne p0, v0, :cond_4

    .line 82
    .line 83
    cmpl-float p0, p4, v1

    .line 84
    .line 85
    if-lez p0, :cond_4

    .line 86
    .line 87
    rem-float p0, p2, p4

    .line 88
    .line 89
    invoke-static {p0, v1}, Lcom/facebook/react/uimanager/FloatUtil;->floatsEqual(FF)Z

    .line 90
    .line 91
    .line 92
    move-result p0

    .line 93
    if-nez p0, :cond_4

    .line 94
    .line 95
    div-float p0, p2, p4

    .line 96
    .line 97
    float-to-double p0, p0

    .line 98
    invoke-static {p0, p1}, Ljava/lang/Math;->rint(D)D

    .line 99
    .line 100
    .line 101
    move-result-wide p0

    .line 102
    double-to-float p0, p0

    .line 103
    cmpl-float p1, p0, v1

    .line 104
    .line 105
    if-lez p1, :cond_4

    .line 106
    .line 107
    div-float p4, p2, p0

    .line 108
    .line 109
    :cond_4
    invoke-static {p3}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 110
    .line 111
    .line 112
    move-result-object p0

    .line 113
    invoke-static {p4}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 114
    .line 115
    .line 116
    move-result-object p1

    .line 117
    new-instance p2, Li12;

    .line 118
    .line 119
    invoke-direct {p2, p0, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 120
    .line 121
    .line 122
    return-object p2
.end method

.method private final calculateBackgroundPosition(FFLcom/facebook/react/uimanager/style/BackgroundPosition;)Li12;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(FF",
            "Lcom/facebook/react/uimanager/style/BackgroundPosition;",
            ")",
            "Li12;"
        }
    .end annotation

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-static {v0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 3
    .line 4
    .line 5
    move-result-object v1

    .line 6
    iget-object v2, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->backgroundPositioningArea:Landroid/graphics/RectF;

    .line 7
    .line 8
    if-nez v2, :cond_0

    .line 9
    .line 10
    new-instance p0, Li12;

    .line 11
    .line 12
    invoke-direct {p0, v1, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 13
    .line 14
    .line 15
    return-object p0

    .line 16
    :cond_0
    invoke-virtual {v2}, Landroid/graphics/RectF;->width()F

    .line 17
    .line 18
    .line 19
    move-result v1

    .line 20
    sub-float/2addr v1, p1

    .line 21
    invoke-virtual {v2}, Landroid/graphics/RectF;->height()F

    .line 22
    .line 23
    .line 24
    move-result p1

    .line 25
    sub-float/2addr p1, p2

    .line 26
    const/4 p2, 0x0

    .line 27
    if-eqz p3, :cond_1

    .line 28
    .line 29
    invoke-virtual {p3}, Lcom/facebook/react/uimanager/style/BackgroundPosition;->getLeft()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 30
    .line 31
    .line 32
    move-result-object v3

    .line 33
    goto :goto_0

    .line 34
    :cond_1
    move-object v3, p2

    .line 35
    :goto_0
    if-eqz v3, :cond_2

    .line 36
    .line 37
    invoke-virtual {p3}, Lcom/facebook/react/uimanager/style/BackgroundPosition;->getLeft()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 38
    .line 39
    .line 40
    move-result-object v3

    .line 41
    invoke-direct {p0, v3, v1}, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->positionToPixels(Lcom/facebook/react/uimanager/LengthPercentage;F)F

    .line 42
    .line 43
    .line 44
    move-result v1

    .line 45
    goto :goto_2

    .line 46
    :cond_2
    if-eqz p3, :cond_3

    .line 47
    .line 48
    invoke-virtual {p3}, Lcom/facebook/react/uimanager/style/BackgroundPosition;->getRight()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 49
    .line 50
    .line 51
    move-result-object v3

    .line 52
    goto :goto_1

    .line 53
    :cond_3
    move-object v3, p2

    .line 54
    :goto_1
    if-eqz v3, :cond_4

    .line 55
    .line 56
    invoke-virtual {p3}, Lcom/facebook/react/uimanager/style/BackgroundPosition;->getRight()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 57
    .line 58
    .line 59
    move-result-object v3

    .line 60
    invoke-direct {p0, v3, v1}, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->positionToPixels(Lcom/facebook/react/uimanager/LengthPercentage;F)F

    .line 61
    .line 62
    .line 63
    move-result v3

    .line 64
    sub-float/2addr v1, v3

    .line 65
    goto :goto_2

    .line 66
    :cond_4
    move v1, v0

    .line 67
    :goto_2
    iget v3, v2, Landroid/graphics/RectF;->left:F

    .line 68
    .line 69
    add-float/2addr v1, v3

    .line 70
    if-eqz p3, :cond_5

    .line 71
    .line 72
    invoke-virtual {p3}, Lcom/facebook/react/uimanager/style/BackgroundPosition;->getTop()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 73
    .line 74
    .line 75
    move-result-object v3

    .line 76
    goto :goto_3

    .line 77
    :cond_5
    move-object v3, p2

    .line 78
    :goto_3
    if-eqz v3, :cond_6

    .line 79
    .line 80
    invoke-virtual {p3}, Lcom/facebook/react/uimanager/style/BackgroundPosition;->getTop()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 81
    .line 82
    .line 83
    move-result-object p2

    .line 84
    invoke-direct {p0, p2, p1}, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->positionToPixels(Lcom/facebook/react/uimanager/LengthPercentage;F)F

    .line 85
    .line 86
    .line 87
    move-result v0

    .line 88
    goto :goto_4

    .line 89
    :cond_6
    if-eqz p3, :cond_7

    .line 90
    .line 91
    invoke-virtual {p3}, Lcom/facebook/react/uimanager/style/BackgroundPosition;->getBottom()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 92
    .line 93
    .line 94
    move-result-object p2

    .line 95
    :cond_7
    if-eqz p2, :cond_8

    .line 96
    .line 97
    invoke-virtual {p3}, Lcom/facebook/react/uimanager/style/BackgroundPosition;->getBottom()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 98
    .line 99
    .line 100
    move-result-object p2

    .line 101
    invoke-direct {p0, p2, p1}, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->positionToPixels(Lcom/facebook/react/uimanager/LengthPercentage;F)F

    .line 102
    .line 103
    .line 104
    move-result p0

    .line 105
    sub-float v0, p1, p0

    .line 106
    .line 107
    :cond_8
    :goto_4
    iget p0, v2, Landroid/graphics/RectF;->top:F

    .line 108
    .line 109
    add-float/2addr v0, p0

    .line 110
    invoke-static {v1}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 111
    .line 112
    .line 113
    move-result-object p0

    .line 114
    invoke-static {v0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 115
    .line 116
    .line 117
    move-result-object p1

    .line 118
    new-instance p2, Li12;

    .line 119
    .line 120
    invoke-direct {p2, p0, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 121
    .line 122
    .line 123
    return-object p2
.end method

.method private final computeBorderInsets()Landroid/graphics/RectF;
    .locals 5

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->borderInsets:Lcom/facebook/react/uimanager/style/BorderInsets;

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
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->context:Landroid/content/Context;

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

.method private final hasInvalidDimensions(Landroid/graphics/RectF;Landroid/graphics/RectF;)Z
    .locals 1

    .line 1
    invoke-virtual {p1}, Landroid/graphics/RectF;->width()F

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    const/4 v0, 0x0

    .line 6
    invoke-static {p0, v0}, Lcom/facebook/react/uimanager/FloatUtil;->floatsEqual(FF)Z

    .line 7
    .line 8
    .line 9
    move-result p0

    .line 10
    if-nez p0, :cond_0

    .line 11
    .line 12
    invoke-virtual {p1}, Landroid/graphics/RectF;->width()F

    .line 13
    .line 14
    .line 15
    move-result p0

    .line 16
    cmpg-float p0, p0, v0

    .line 17
    .line 18
    if-ltz p0, :cond_0

    .line 19
    .line 20
    invoke-virtual {p1}, Landroid/graphics/RectF;->height()F

    .line 21
    .line 22
    .line 23
    move-result p0

    .line 24
    invoke-static {p0, v0}, Lcom/facebook/react/uimanager/FloatUtil;->floatsEqual(FF)Z

    .line 25
    .line 26
    .line 27
    move-result p0

    .line 28
    if-nez p0, :cond_0

    .line 29
    .line 30
    invoke-virtual {p1}, Landroid/graphics/RectF;->height()F

    .line 31
    .line 32
    .line 33
    move-result p0

    .line 34
    cmpg-float p0, p0, v0

    .line 35
    .line 36
    if-ltz p0, :cond_0

    .line 37
    .line 38
    invoke-virtual {p2}, Landroid/graphics/RectF;->width()F

    .line 39
    .line 40
    .line 41
    move-result p0

    .line 42
    invoke-static {p0, v0}, Lcom/facebook/react/uimanager/FloatUtil;->floatsEqual(FF)Z

    .line 43
    .line 44
    .line 45
    move-result p0

    .line 46
    if-nez p0, :cond_0

    .line 47
    .line 48
    invoke-virtual {p2}, Landroid/graphics/RectF;->width()F

    .line 49
    .line 50
    .line 51
    move-result p0

    .line 52
    cmpg-float p0, p0, v0

    .line 53
    .line 54
    if-ltz p0, :cond_0

    .line 55
    .line 56
    invoke-virtual {p2}, Landroid/graphics/RectF;->height()F

    .line 57
    .line 58
    .line 59
    move-result p0

    .line 60
    invoke-static {p0, v0}, Lcom/facebook/react/uimanager/FloatUtil;->floatsEqual(FF)Z

    .line 61
    .line 62
    .line 63
    move-result p0

    .line 64
    if-nez p0, :cond_0

    .line 65
    .line 66
    invoke-virtual {p2}, Landroid/graphics/RectF;->height()F

    .line 67
    .line 68
    .line 69
    move-result p0

    .line 70
    cmpg-float p0, p0, v0

    .line 71
    .line 72
    if-ltz p0, :cond_0

    .line 73
    .line 74
    const/4 p0, 0x0

    .line 75
    return p0

    .line 76
    :cond_0
    const/4 p0, 0x1

    .line 77
    return p0
.end method

.method private final positionToPixels(Lcom/facebook/react/uimanager/LengthPercentage;F)F
    .locals 1

    .line 1
    invoke-virtual {p1}, Lcom/facebook/react/uimanager/LengthPercentage;->getType()Lcom/facebook/react/uimanager/LengthPercentageType;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    sget-object v0, Lcom/facebook/react/uimanager/LengthPercentageType;->PERCENT:Lcom/facebook/react/uimanager/LengthPercentageType;

    .line 6
    .line 7
    if-ne p0, v0, :cond_0

    .line 8
    .line 9
    invoke-virtual {p1, p2}, Lcom/facebook/react/uimanager/LengthPercentage;->resolve(F)F

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    return p0

    .line 14
    :cond_0
    sget-object p0, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 15
    .line 16
    invoke-virtual {p1, p2}, Lcom/facebook/react/uimanager/LengthPercentage;->resolve(F)F

    .line 17
    .line 18
    .line 19
    move-result p1

    .line 20
    invoke-virtual {p0, p1}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 21
    .line 22
    .line 23
    move-result p0

    .line 24
    return p0
.end method

.method private final updatePath()V
    .locals 13

    .line 1
    iget-boolean v0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->needUpdatePath:Z

    .line 2
    .line 3
    if-eqz v0, :cond_a

    .line 4
    .line 5
    const/4 v0, 0x0

    .line 6
    iput-boolean v0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->needUpdatePath:Z

    .line 7
    .line 8
    invoke-direct {p0}, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->computeBorderInsets()Landroid/graphics/RectF;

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
    iget v4, v1, Landroid/graphics/RectF;->left:F

    .line 22
    .line 23
    add-float/2addr v3, v4

    .line 24
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 25
    .line 26
    .line 27
    move-result-object v4

    .line 28
    iget v4, v4, Landroid/graphics/Rect;->top:I

    .line 29
    .line 30
    int-to-float v4, v4

    .line 31
    iget v5, v1, Landroid/graphics/RectF;->top:F

    .line 32
    .line 33
    add-float/2addr v4, v5

    .line 34
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 35
    .line 36
    .line 37
    move-result-object v5

    .line 38
    iget v5, v5, Landroid/graphics/Rect;->right:I

    .line 39
    .line 40
    int-to-float v5, v5

    .line 41
    iget v6, v1, Landroid/graphics/RectF;->right:F

    .line 42
    .line 43
    sub-float/2addr v5, v6

    .line 44
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 45
    .line 46
    .line 47
    move-result-object v6

    .line 48
    iget v6, v6, Landroid/graphics/Rect;->bottom:I

    .line 49
    .line 50
    int-to-float v6, v6

    .line 51
    iget v1, v1, Landroid/graphics/RectF;->bottom:F

    .line 52
    .line 53
    sub-float/2addr v6, v1

    .line 54
    invoke-direct {v2, v3, v4, v5, v6}, Landroid/graphics/RectF;-><init>(FFFF)V

    .line 55
    .line 56
    .line 57
    iput-object v2, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->backgroundPositioningArea:Landroid/graphics/RectF;

    .line 58
    .line 59
    new-instance v1, Landroid/graphics/RectF;

    .line 60
    .line 61
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 62
    .line 63
    .line 64
    move-result-object v2

    .line 65
    invoke-direct {v1, v2}, Landroid/graphics/RectF;-><init>(Landroid/graphics/Rect;)V

    .line 66
    .line 67
    .line 68
    iput-object v1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->backgroundPaintingArea:Landroid/graphics/RectF;

    .line 69
    .line 70
    iget-object v1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

    .line 71
    .line 72
    if-eqz v1, :cond_0

    .line 73
    .line 74
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getLayoutDirection()I

    .line 75
    .line 76
    .line 77
    move-result v2

    .line 78
    iget-object v3, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->context:Landroid/content/Context;

    .line 79
    .line 80
    sget-object v4, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 81
    .line 82
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 83
    .line 84
    .line 85
    move-result-object v5

    .line 86
    invoke-virtual {v5}, Landroid/graphics/Rect;->width()I

    .line 87
    .line 88
    .line 89
    move-result v5

    .line 90
    invoke-virtual {v4, v5}, Lcom/facebook/react/uimanager/PixelUtil;->pxToDp(I)F

    .line 91
    .line 92
    .line 93
    move-result v5

    .line 94
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 95
    .line 96
    .line 97
    move-result-object v6

    .line 98
    invoke-virtual {v6}, Landroid/graphics/Rect;->height()I

    .line 99
    .line 100
    .line 101
    move-result v6

    .line 102
    invoke-virtual {v4, v6}, Lcom/facebook/react/uimanager/PixelUtil;->pxToDp(I)F

    .line 103
    .line 104
    .line 105
    move-result v4

    .line 106
    invoke-virtual {v1, v2, v3, v5, v4}, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->resolve(ILandroid/content/Context;FF)Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 107
    .line 108
    .line 109
    move-result-object v1

    .line 110
    goto :goto_0

    .line 111
    :cond_0
    const/4 v1, 0x0

    .line 112
    :goto_0
    iget-object v2, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

    .line 113
    .line 114
    if-eqz v2, :cond_9

    .line 115
    .line 116
    invoke-virtual {v2}, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->hasRoundedBorders()Z

    .line 117
    .line 118
    .line 119
    move-result v2

    .line 120
    const/4 v3, 0x1

    .line 121
    if-ne v2, v3, :cond_9

    .line 122
    .line 123
    iget-object v2, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->backgroundPaintingArea:Landroid/graphics/RectF;

    .line 124
    .line 125
    if-eqz v2, :cond_a

    .line 126
    .line 127
    new-instance v4, Landroid/graphics/Path;

    .line 128
    .line 129
    invoke-direct {v4}, Landroid/graphics/Path;-><init>()V

    .line 130
    .line 131
    .line 132
    iput-object v4, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->backgroundImageClipPath:Landroid/graphics/Path;

    .line 133
    .line 134
    const/4 p0, 0x0

    .line 135
    if-eqz v1, :cond_1

    .line 136
    .line 137
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 138
    .line 139
    .line 140
    move-result-object v5

    .line 141
    if-eqz v5, :cond_1

    .line 142
    .line 143
    invoke-virtual {v5}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 144
    .line 145
    .line 146
    move-result v5

    .line 147
    sget-object v6, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 148
    .line 149
    invoke-virtual {v6, v5}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 150
    .line 151
    .line 152
    move-result v5

    .line 153
    goto :goto_1

    .line 154
    :cond_1
    move v5, p0

    .line 155
    :goto_1
    if-eqz v1, :cond_2

    .line 156
    .line 157
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 158
    .line 159
    .line 160
    move-result-object v6

    .line 161
    if-eqz v6, :cond_2

    .line 162
    .line 163
    invoke-virtual {v6}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 164
    .line 165
    .line 166
    move-result v6

    .line 167
    sget-object v7, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 168
    .line 169
    invoke-virtual {v7, v6}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 170
    .line 171
    .line 172
    move-result v6

    .line 173
    goto :goto_2

    .line 174
    :cond_2
    move v6, p0

    .line 175
    :goto_2
    if-eqz v1, :cond_3

    .line 176
    .line 177
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopRight()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 178
    .line 179
    .line 180
    move-result-object v7

    .line 181
    if-eqz v7, :cond_3

    .line 182
    .line 183
    invoke-virtual {v7}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 184
    .line 185
    .line 186
    move-result v7

    .line 187
    sget-object v8, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 188
    .line 189
    invoke-virtual {v8, v7}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 190
    .line 191
    .line 192
    move-result v7

    .line 193
    goto :goto_3

    .line 194
    :cond_3
    move v7, p0

    .line 195
    :goto_3
    if-eqz v1, :cond_4

    .line 196
    .line 197
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopRight()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 198
    .line 199
    .line 200
    move-result-object v8

    .line 201
    if-eqz v8, :cond_4

    .line 202
    .line 203
    invoke-virtual {v8}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 204
    .line 205
    .line 206
    move-result v8

    .line 207
    sget-object v9, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 208
    .line 209
    invoke-virtual {v9, v8}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 210
    .line 211
    .line 212
    move-result v8

    .line 213
    goto :goto_4

    .line 214
    :cond_4
    move v8, p0

    .line 215
    :goto_4
    if-eqz v1, :cond_5

    .line 216
    .line 217
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getBottomRight()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 218
    .line 219
    .line 220
    move-result-object v9

    .line 221
    if-eqz v9, :cond_5

    .line 222
    .line 223
    invoke-virtual {v9}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 224
    .line 225
    .line 226
    move-result v9

    .line 227
    sget-object v10, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 228
    .line 229
    invoke-virtual {v10, v9}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 230
    .line 231
    .line 232
    move-result v9

    .line 233
    goto :goto_5

    .line 234
    :cond_5
    move v9, p0

    .line 235
    :goto_5
    if-eqz v1, :cond_6

    .line 236
    .line 237
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getBottomRight()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 238
    .line 239
    .line 240
    move-result-object v10

    .line 241
    if-eqz v10, :cond_6

    .line 242
    .line 243
    invoke-virtual {v10}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 244
    .line 245
    .line 246
    move-result v10

    .line 247
    sget-object v11, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 248
    .line 249
    invoke-virtual {v11, v10}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 250
    .line 251
    .line 252
    move-result v10

    .line 253
    goto :goto_6

    .line 254
    :cond_6
    move v10, p0

    .line 255
    :goto_6
    if-eqz v1, :cond_7

    .line 256
    .line 257
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getBottomLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 258
    .line 259
    .line 260
    move-result-object v11

    .line 261
    if-eqz v11, :cond_7

    .line 262
    .line 263
    invoke-virtual {v11}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 264
    .line 265
    .line 266
    move-result v11

    .line 267
    sget-object v12, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 268
    .line 269
    invoke-virtual {v12, v11}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 270
    .line 271
    .line 272
    move-result v11

    .line 273
    goto :goto_7

    .line 274
    :cond_7
    move v11, p0

    .line 275
    :goto_7
    if-eqz v1, :cond_8

    .line 276
    .line 277
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getBottomLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 278
    .line 279
    .line 280
    move-result-object v1

    .line 281
    if-eqz v1, :cond_8

    .line 282
    .line 283
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 284
    .line 285
    .line 286
    move-result p0

    .line 287
    sget-object v1, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 288
    .line 289
    invoke-virtual {v1, p0}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 290
    .line 291
    .line 292
    move-result p0

    .line 293
    :cond_8
    const/16 v1, 0x8

    .line 294
    .line 295
    new-array v1, v1, [F

    .line 296
    .line 297
    aput v5, v1, v0

    .line 298
    .line 299
    aput v6, v1, v3

    .line 300
    .line 301
    const/4 v0, 0x2

    .line 302
    aput v7, v1, v0

    .line 303
    .line 304
    const/4 v0, 0x3

    .line 305
    aput v8, v1, v0

    .line 306
    .line 307
    const/4 v0, 0x4

    .line 308
    aput v9, v1, v0

    .line 309
    .line 310
    const/4 v0, 0x5

    .line 311
    aput v10, v1, v0

    .line 312
    .line 313
    const/4 v0, 0x6

    .line 314
    aput v11, v1, v0

    .line 315
    .line 316
    const/4 v0, 0x7

    .line 317
    aput p0, v1, v0

    .line 318
    .line 319
    sget-object p0, Landroid/graphics/Path$Direction;->CW:Landroid/graphics/Path$Direction;

    .line 320
    .line 321
    invoke-virtual {v4, v2, v1, p0}, Landroid/graphics/Path;->addRoundRect(Landroid/graphics/RectF;[FLandroid/graphics/Path$Direction;)V

    .line 322
    .line 323
    .line 324
    return-void

    .line 325
    :cond_9
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->backgroundPaintingArea:Landroid/graphics/RectF;

    .line 326
    .line 327
    if-nez v0, :cond_b

    .line 328
    .line 329
    :cond_a
    return-void

    .line 330
    :cond_b
    new-instance v1, Landroid/graphics/Path;

    .line 331
    .line 332
    invoke-direct {v1}, Landroid/graphics/Path;-><init>()V

    .line 333
    .line 334
    .line 335
    iput-object v1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->backgroundImageClipPath:Landroid/graphics/Path;

    .line 336
    .line 337
    sget-object p0, Landroid/graphics/Path$Direction;->CW:Landroid/graphics/Path$Direction;

    .line 338
    .line 339
    invoke-virtual {v1, v0, p0}, Landroid/graphics/Path;->addRect(Landroid/graphics/RectF;Landroid/graphics/Path$Direction;)V

    .line 340
    .line 341
    .line 342
    return-void
.end method


# virtual methods
.method public draw(Landroid/graphics/Canvas;)V
    .locals 23

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v7, p1

    .line 4
    .line 5
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    iget-object v1, v0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->backgroundImageLayers:Ljava/util/List;

    .line 9
    .line 10
    if-eqz v1, :cond_1a

    .line 11
    .line 12
    const/4 v8, 0x1

    .line 13
    if-eqz v1, :cond_0

    .line 14
    .line 15
    invoke-interface {v1}, Ljava/util/List;->isEmpty()Z

    .line 16
    .line 17
    .line 18
    move-result v1

    .line 19
    if-ne v1, v8, :cond_0

    .line 20
    .line 21
    return-void

    .line 22
    :cond_0
    invoke-direct {v0}, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->updatePath()V

    .line 23
    .line 24
    .line 25
    iget-object v9, v0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->backgroundPaintingArea:Landroid/graphics/RectF;

    .line 26
    .line 27
    if-eqz v9, :cond_1a

    .line 28
    .line 29
    iget-object v10, v0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->backgroundPositioningArea:Landroid/graphics/RectF;

    .line 30
    .line 31
    if-eqz v10, :cond_1a

    .line 32
    .line 33
    invoke-direct {v0, v10, v9}, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->hasInvalidDimensions(Landroid/graphics/RectF;Landroid/graphics/RectF;)Z

    .line 34
    .line 35
    .line 36
    move-result v1

    .line 37
    if-nez v1, :cond_1a

    .line 38
    .line 39
    invoke-virtual {v7}, Landroid/graphics/Canvas;->save()I

    .line 40
    .line 41
    .line 42
    iget-object v1, v0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->backgroundImageClipPath:Landroid/graphics/Path;

    .line 43
    .line 44
    if-eqz v1, :cond_1

    .line 45
    .line 46
    invoke-virtual {v7, v1}, Landroid/graphics/Canvas;->clipPath(Landroid/graphics/Path;)Z

    .line 47
    .line 48
    .line 49
    :cond_1
    iget-object v11, v0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->backgroundImageLayers:Ljava/util/List;

    .line 50
    .line 51
    if-eqz v11, :cond_19

    .line 52
    .line 53
    invoke-interface {v11}, Ljava/util/Collection;->size()I

    .line 54
    .line 55
    .line 56
    move-result v1

    .line 57
    add-int/lit8 v1, v1, -0x1

    .line 58
    .line 59
    if-ltz v1, :cond_19

    .line 60
    .line 61
    :goto_0
    add-int/lit8 v12, v1, -0x1

    .line 62
    .line 63
    invoke-interface {v11, v1}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 64
    .line 65
    .line 66
    move-result-object v2

    .line 67
    move-object v13, v2

    .line 68
    check-cast v13, Lcom/facebook/react/uimanager/style/BackgroundImageLayer;

    .line 69
    .line 70
    iget-object v2, v0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->backgroundSize:Ljava/util/List;

    .line 71
    .line 72
    const/4 v3, 0x0

    .line 73
    if-eqz v2, :cond_3

    .line 74
    .line 75
    invoke-interface {v2}, Ljava/util/Collection;->isEmpty()Z

    .line 76
    .line 77
    .line 78
    move-result v4

    .line 79
    if-eqz v4, :cond_2

    .line 80
    .line 81
    move-object v2, v3

    .line 82
    :cond_2
    if-eqz v2, :cond_3

    .line 83
    .line 84
    invoke-interface {v2}, Ljava/util/List;->size()I

    .line 85
    .line 86
    .line 87
    move-result v4

    .line 88
    rem-int v4, v1, v4

    .line 89
    .line 90
    invoke-static {v4, v2}, Lp20;->B(ILjava/util/List;)Ljava/lang/Object;

    .line 91
    .line 92
    .line 93
    move-result-object v2

    .line 94
    check-cast v2, Lcom/facebook/react/uimanager/style/BackgroundSize;

    .line 95
    .line 96
    move-object v5, v2

    .line 97
    goto :goto_1

    .line 98
    :cond_3
    move-object v5, v3

    .line 99
    :goto_1
    iget-object v2, v0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->backgroundRepeat:Ljava/util/List;

    .line 100
    .line 101
    if-eqz v2, :cond_5

    .line 102
    .line 103
    invoke-interface {v2}, Ljava/util/Collection;->isEmpty()Z

    .line 104
    .line 105
    .line 106
    move-result v4

    .line 107
    if-eqz v4, :cond_4

    .line 108
    .line 109
    move-object v2, v3

    .line 110
    :cond_4
    if-eqz v2, :cond_5

    .line 111
    .line 112
    invoke-interface {v2}, Ljava/util/List;->size()I

    .line 113
    .line 114
    .line 115
    move-result v4

    .line 116
    rem-int v4, v1, v4

    .line 117
    .line 118
    invoke-static {v4, v2}, Lp20;->B(ILjava/util/List;)Ljava/lang/Object;

    .line 119
    .line 120
    .line 121
    move-result-object v2

    .line 122
    check-cast v2, Lcom/facebook/react/uimanager/style/BackgroundRepeat;

    .line 123
    .line 124
    move-object v6, v2

    .line 125
    goto :goto_2

    .line 126
    :cond_5
    move-object v6, v3

    .line 127
    :goto_2
    iget-object v2, v0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->backgroundPosition:Ljava/util/List;

    .line 128
    .line 129
    if-eqz v2, :cond_7

    .line 130
    .line 131
    invoke-interface {v2}, Ljava/util/Collection;->isEmpty()Z

    .line 132
    .line 133
    .line 134
    move-result v4

    .line 135
    if-eqz v4, :cond_6

    .line 136
    .line 137
    move-object v2, v3

    .line 138
    :cond_6
    if-eqz v2, :cond_7

    .line 139
    .line 140
    invoke-interface {v2}, Ljava/util/List;->size()I

    .line 141
    .line 142
    .line 143
    move-result v3

    .line 144
    rem-int/2addr v1, v3

    .line 145
    invoke-static {v1, v2}, Lp20;->B(ILjava/util/List;)Ljava/lang/Object;

    .line 146
    .line 147
    .line 148
    move-result-object v1

    .line 149
    move-object v3, v1

    .line 150
    check-cast v3, Lcom/facebook/react/uimanager/style/BackgroundPosition;

    .line 151
    .line 152
    :cond_7
    move-object v14, v3

    .line 153
    invoke-virtual {v10}, Landroid/graphics/RectF;->width()F

    .line 154
    .line 155
    .line 156
    move-result v1

    .line 157
    invoke-virtual {v10}, Landroid/graphics/RectF;->height()F

    .line 158
    .line 159
    .line 160
    move-result v2

    .line 161
    invoke-virtual {v10}, Landroid/graphics/RectF;->width()F

    .line 162
    .line 163
    .line 164
    move-result v3

    .line 165
    invoke-virtual {v10}, Landroid/graphics/RectF;->height()F

    .line 166
    .line 167
    .line 168
    move-result v4

    .line 169
    invoke-direct/range {v0 .. v6}, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->calculateBackgroundImageSize(FFFFLcom/facebook/react/uimanager/style/BackgroundSize;Lcom/facebook/react/uimanager/style/BackgroundRepeat;)Li12;

    .line 170
    .line 171
    .line 172
    move-result-object v1

    .line 173
    move-object v2, v6

    .line 174
    move-object v6, v0

    .line 175
    iget-object v0, v1, Li12;->W:Ljava/lang/Object;

    .line 176
    .line 177
    check-cast v0, Ljava/lang/Number;

    .line 178
    .line 179
    invoke-virtual {v0}, Ljava/lang/Number;->floatValue()F

    .line 180
    .line 181
    .line 182
    move-result v3

    .line 183
    iget-object v0, v1, Li12;->X:Ljava/lang/Object;

    .line 184
    .line 185
    check-cast v0, Ljava/lang/Number;

    .line 186
    .line 187
    invoke-virtual {v0}, Ljava/lang/Number;->floatValue()F

    .line 188
    .line 189
    .line 190
    move-result v4

    .line 191
    const/4 v0, 0x0

    .line 192
    cmpg-float v1, v3, v0

    .line 193
    .line 194
    if-lez v1, :cond_17

    .line 195
    .line 196
    cmpg-float v1, v4, v0

    .line 197
    .line 198
    if-lez v1, :cond_17

    .line 199
    .line 200
    iget-object v1, v6, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->backgroundPaint:Landroid/graphics/Paint;

    .line 201
    .line 202
    invoke-virtual {v13, v3, v4}, Lcom/facebook/react/uimanager/style/BackgroundImageLayer;->getShader(FF)Landroid/graphics/Shader;

    .line 203
    .line 204
    .line 205
    move-result-object v5

    .line 206
    invoke-virtual {v1, v5}, Landroid/graphics/Paint;->setShader(Landroid/graphics/Shader;)Landroid/graphics/Shader;

    .line 207
    .line 208
    .line 209
    invoke-direct {v6, v3, v4, v14}, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->calculateBackgroundPosition(FFLcom/facebook/react/uimanager/style/BackgroundPosition;)Li12;

    .line 210
    .line 211
    .line 212
    move-result-object v1

    .line 213
    iget-object v5, v1, Li12;->W:Ljava/lang/Object;

    .line 214
    .line 215
    check-cast v5, Ljava/lang/Number;

    .line 216
    .line 217
    invoke-virtual {v5}, Ljava/lang/Number;->floatValue()F

    .line 218
    .line 219
    .line 220
    move-result v5

    .line 221
    iget-object v1, v1, Li12;->X:Ljava/lang/Object;

    .line 222
    .line 223
    check-cast v1, Ljava/lang/Number;

    .line 224
    .line 225
    invoke-virtual {v1}, Ljava/lang/Number;->floatValue()F

    .line 226
    .line 227
    .line 228
    move-result v1

    .line 229
    if-eqz v2, :cond_8

    .line 230
    .line 231
    invoke-virtual {v2}, Lcom/facebook/react/uimanager/style/BackgroundRepeat;->getX()Lcom/facebook/react/uimanager/style/BackgroundRepeatKeyword;

    .line 232
    .line 233
    .line 234
    move-result-object v13

    .line 235
    if-nez v13, :cond_9

    .line 236
    .line 237
    :cond_8
    sget-object v13, Lcom/facebook/react/uimanager/style/BackgroundRepeatKeyword;->Repeat:Lcom/facebook/react/uimanager/style/BackgroundRepeatKeyword;

    .line 238
    .line 239
    :cond_9
    sget-object v14, Lcom/facebook/react/uimanager/style/BackgroundRepeatKeyword;->Space:Lcom/facebook/react/uimanager/style/BackgroundRepeatKeyword;

    .line 240
    .line 241
    const/high16 v15, 0x40000000    # 2.0f

    .line 242
    .line 243
    if-ne v13, v14, :cond_c

    .line 244
    .line 245
    mul-float v13, v3, v15

    .line 246
    .line 247
    invoke-virtual {v9}, Landroid/graphics/RectF;->width()F

    .line 248
    .line 249
    .line 250
    move-result v16

    .line 251
    sub-float v13, v16, v13

    .line 252
    .line 253
    move/from16 v16, v8

    .line 254
    .line 255
    move-object/from16 v17, v9

    .line 256
    .line 257
    float-to-double v8, v3

    .line 258
    invoke-static {v8, v9}, Ljava/lang/Math;->rint(D)D

    .line 259
    .line 260
    .line 261
    move-result-wide v8

    .line 262
    double-to-float v8, v8

    .line 263
    cmpl-float v9, v8, v0

    .line 264
    .line 265
    if-lez v9, :cond_b

    .line 266
    .line 267
    cmpl-float v9, v13, v0

    .line 268
    .line 269
    if-gtz v9, :cond_a

    .line 270
    .line 271
    invoke-static {v13, v0}, Lcom/facebook/react/uimanager/FloatUtil;->floatsEqual(FF)Z

    .line 272
    .line 273
    .line 274
    move-result v9

    .line 275
    if-eqz v9, :cond_b

    .line 276
    .line 277
    :cond_a
    move v9, v0

    .line 278
    move/from16 v18, v1

    .line 279
    .line 280
    float-to-double v0, v13

    .line 281
    invoke-static {v0, v1}, Ljava/lang/Math;->rint(D)D

    .line 282
    .line 283
    .line 284
    move-result-wide v0

    .line 285
    double-to-float v0, v0

    .line 286
    div-float/2addr v0, v8

    .line 287
    float-to-double v0, v0

    .line 288
    invoke-static {v0, v1}, Ljava/lang/Math;->floor(D)D

    .line 289
    .line 290
    .line 291
    move-result-wide v0

    .line 292
    double-to-float v0, v0

    .line 293
    float-to-int v0, v0

    .line 294
    int-to-float v1, v0

    .line 295
    mul-float/2addr v1, v3

    .line 296
    sub-float/2addr v13, v1

    .line 297
    add-int/lit8 v1, v0, 0x2

    .line 298
    .line 299
    add-int/lit8 v0, v0, 0x1

    .line 300
    .line 301
    int-to-float v0, v0

    .line 302
    div-float v0, v13, v0

    .line 303
    .line 304
    move-object/from16 v8, v17

    .line 305
    .line 306
    iget v5, v8, Landroid/graphics/RectF;->left:F

    .line 307
    .line 308
    move-object/from16 v17, v2

    .line 309
    .line 310
    move/from16 v19, v9

    .line 311
    .line 312
    move-object v13, v10

    .line 313
    move v10, v0

    .line 314
    move v0, v1

    .line 315
    goto/16 :goto_6

    .line 316
    .line 317
    :cond_b
    move v9, v0

    .line 318
    move/from16 v18, v1

    .line 319
    .line 320
    move-object/from16 v8, v17

    .line 321
    .line 322
    goto :goto_3

    .line 323
    :cond_c
    move/from16 v18, v1

    .line 324
    .line 325
    move/from16 v16, v8

    .line 326
    .line 327
    move-object v8, v9

    .line 328
    move v9, v0

    .line 329
    sget-object v0, Lcom/facebook/react/uimanager/style/BackgroundRepeatKeyword;->Round:Lcom/facebook/react/uimanager/style/BackgroundRepeatKeyword;

    .line 330
    .line 331
    if-eq v13, v0, :cond_d

    .line 332
    .line 333
    sget-object v0, Lcom/facebook/react/uimanager/style/BackgroundRepeatKeyword;->Repeat:Lcom/facebook/react/uimanager/style/BackgroundRepeatKeyword;

    .line 334
    .line 335
    if-eq v13, v0, :cond_d

    .line 336
    .line 337
    :goto_3
    move-object/from16 v17, v2

    .line 338
    .line 339
    move/from16 v19, v9

    .line 340
    .line 341
    move-object v13, v10

    .line 342
    move/from16 v0, v16

    .line 343
    .line 344
    :goto_4
    move/from16 v10, v19

    .line 345
    .line 346
    goto :goto_6

    .line 347
    :cond_d
    float-to-double v0, v3

    .line 348
    invoke-static {v0, v1}, Ljava/lang/Math;->rint(D)D

    .line 349
    .line 350
    .line 351
    move-result-wide v0

    .line 352
    double-to-float v0, v0

    .line 353
    cmpl-float v1, v0, v9

    .line 354
    .line 355
    if-lez v1, :cond_e

    .line 356
    .line 357
    move v1, v9

    .line 358
    move-object v13, v10

    .line 359
    float-to-double v9, v5

    .line 360
    invoke-static {v9, v10}, Ljava/lang/Math;->rint(D)D

    .line 361
    .line 362
    .line 363
    move-result-wide v9

    .line 364
    double-to-float v9, v9

    .line 365
    div-float/2addr v9, v0

    .line 366
    float-to-double v9, v9

    .line 367
    invoke-static {v9, v10}, Ljava/lang/Math;->ceil(D)D

    .line 368
    .line 369
    .line 370
    move-result-wide v9

    .line 371
    double-to-float v9, v9

    .line 372
    float-to-int v9, v9

    .line 373
    invoke-virtual {v8}, Landroid/graphics/RectF;->width()F

    .line 374
    .line 375
    .line 376
    move-result v10

    .line 377
    sub-float/2addr v10, v5

    .line 378
    move/from16 v19, v1

    .line 379
    .line 380
    move-object/from16 v17, v2

    .line 381
    .line 382
    float-to-double v1, v10

    .line 383
    invoke-static {v1, v2}, Ljava/lang/Math;->rint(D)D

    .line 384
    .line 385
    .line 386
    move-result-wide v1

    .line 387
    double-to-float v1, v1

    .line 388
    div-float/2addr v1, v0

    .line 389
    float-to-double v0, v1

    .line 390
    invoke-static {v0, v1}, Ljava/lang/Math;->ceil(D)D

    .line 391
    .line 392
    .line 393
    move-result-wide v0

    .line 394
    double-to-float v0, v0

    .line 395
    float-to-int v0, v0

    .line 396
    add-int/2addr v0, v9

    .line 397
    int-to-float v1, v9

    .line 398
    mul-float/2addr v1, v3

    .line 399
    sub-float/2addr v5, v1

    .line 400
    move v1, v0

    .line 401
    goto :goto_5

    .line 402
    :cond_e
    move-object/from16 v17, v2

    .line 403
    .line 404
    move/from16 v19, v9

    .line 405
    .line 406
    move-object v13, v10

    .line 407
    move/from16 v1, v16

    .line 408
    .line 409
    :goto_5
    move v0, v1

    .line 410
    goto :goto_4

    .line 411
    :goto_6
    if-eqz v17, :cond_f

    .line 412
    .line 413
    invoke-virtual/range {v17 .. v17}, Lcom/facebook/react/uimanager/style/BackgroundRepeat;->getY()Lcom/facebook/react/uimanager/style/BackgroundRepeatKeyword;

    .line 414
    .line 415
    .line 416
    move-result-object v1

    .line 417
    if-nez v1, :cond_10

    .line 418
    .line 419
    :cond_f
    sget-object v1, Lcom/facebook/react/uimanager/style/BackgroundRepeatKeyword;->Repeat:Lcom/facebook/react/uimanager/style/BackgroundRepeatKeyword;

    .line 420
    .line 421
    :cond_10
    if-ne v1, v14, :cond_12

    .line 422
    .line 423
    mul-float/2addr v15, v4

    .line 424
    invoke-virtual {v8}, Landroid/graphics/RectF;->height()F

    .line 425
    .line 426
    .line 427
    move-result v1

    .line 428
    sub-float/2addr v1, v15

    .line 429
    float-to-double v14, v4

    .line 430
    invoke-static {v14, v15}, Ljava/lang/Math;->rint(D)D

    .line 431
    .line 432
    .line 433
    move-result-wide v14

    .line 434
    double-to-float v2, v14

    .line 435
    cmpl-float v9, v2, v19

    .line 436
    .line 437
    if-lez v9, :cond_13

    .line 438
    .line 439
    cmpl-float v9, v1, v19

    .line 440
    .line 441
    if-gtz v9, :cond_11

    .line 442
    .line 443
    move/from16 v9, v19

    .line 444
    .line 445
    invoke-static {v1, v9}, Lcom/facebook/react/uimanager/FloatUtil;->floatsEqual(FF)Z

    .line 446
    .line 447
    .line 448
    move-result v14

    .line 449
    if-eqz v14, :cond_13

    .line 450
    .line 451
    :cond_11
    float-to-double v14, v1

    .line 452
    invoke-static {v14, v15}, Ljava/lang/Math;->rint(D)D

    .line 453
    .line 454
    .line 455
    move-result-wide v14

    .line 456
    double-to-float v9, v14

    .line 457
    div-float/2addr v9, v2

    .line 458
    float-to-double v14, v9

    .line 459
    invoke-static {v14, v15}, Ljava/lang/Math;->floor(D)D

    .line 460
    .line 461
    .line 462
    move-result-wide v14

    .line 463
    double-to-float v2, v14

    .line 464
    float-to-int v2, v2

    .line 465
    int-to-float v9, v2

    .line 466
    mul-float/2addr v9, v4

    .line 467
    sub-float/2addr v1, v9

    .line 468
    add-int/lit8 v9, v2, 0x2

    .line 469
    .line 470
    add-int/lit8 v2, v2, 0x1

    .line 471
    .line 472
    int-to-float v2, v2

    .line 473
    div-float/2addr v1, v2

    .line 474
    iget v2, v8, Landroid/graphics/RectF;->top:F

    .line 475
    .line 476
    move/from16 v18, v2

    .line 477
    .line 478
    move/from16 v17, v10

    .line 479
    .line 480
    move v10, v9

    .line 481
    move v9, v1

    .line 482
    goto :goto_a

    .line 483
    :cond_12
    sget-object v2, Lcom/facebook/react/uimanager/style/BackgroundRepeatKeyword;->Round:Lcom/facebook/react/uimanager/style/BackgroundRepeatKeyword;

    .line 484
    .line 485
    if-eq v1, v2, :cond_14

    .line 486
    .line 487
    sget-object v2, Lcom/facebook/react/uimanager/style/BackgroundRepeatKeyword;->Repeat:Lcom/facebook/react/uimanager/style/BackgroundRepeatKeyword;

    .line 488
    .line 489
    if-eq v1, v2, :cond_14

    .line 490
    .line 491
    :cond_13
    move/from16 v17, v10

    .line 492
    .line 493
    move/from16 v10, v16

    .line 494
    .line 495
    :goto_7
    const/4 v9, 0x0

    .line 496
    goto :goto_a

    .line 497
    :cond_14
    float-to-double v1, v4

    .line 498
    invoke-static {v1, v2}, Ljava/lang/Math;->rint(D)D

    .line 499
    .line 500
    .line 501
    move-result-wide v1

    .line 502
    double-to-float v1, v1

    .line 503
    const/4 v9, 0x0

    .line 504
    cmpl-float v2, v1, v9

    .line 505
    .line 506
    if-lez v2, :cond_15

    .line 507
    .line 508
    move/from16 v2, v18

    .line 509
    .line 510
    float-to-double v14, v2

    .line 511
    invoke-static {v14, v15}, Ljava/lang/Math;->rint(D)D

    .line 512
    .line 513
    .line 514
    move-result-wide v14

    .line 515
    double-to-float v14, v14

    .line 516
    div-float/2addr v14, v1

    .line 517
    float-to-double v14, v14

    .line 518
    invoke-static {v14, v15}, Ljava/lang/Math;->ceil(D)D

    .line 519
    .line 520
    .line 521
    move-result-wide v14

    .line 522
    double-to-float v14, v14

    .line 523
    float-to-int v14, v14

    .line 524
    invoke-virtual {v8}, Landroid/graphics/RectF;->height()F

    .line 525
    .line 526
    .line 527
    move-result v15

    .line 528
    sub-float/2addr v15, v2

    .line 529
    move/from16 v17, v10

    .line 530
    .line 531
    float-to-double v9, v15

    .line 532
    invoke-static {v9, v10}, Ljava/lang/Math;->rint(D)D

    .line 533
    .line 534
    .line 535
    move-result-wide v9

    .line 536
    double-to-float v9, v9

    .line 537
    div-float/2addr v9, v1

    .line 538
    float-to-double v9, v9

    .line 539
    invoke-static {v9, v10}, Ljava/lang/Math;->ceil(D)D

    .line 540
    .line 541
    .line 542
    move-result-wide v9

    .line 543
    double-to-float v1, v9

    .line 544
    float-to-int v1, v1

    .line 545
    add-int/2addr v1, v14

    .line 546
    int-to-float v9, v14

    .line 547
    mul-float/2addr v9, v4

    .line 548
    sub-float/2addr v2, v9

    .line 549
    move v9, v1

    .line 550
    :goto_8
    move v1, v2

    .line 551
    goto :goto_9

    .line 552
    :cond_15
    move/from16 v17, v10

    .line 553
    .line 554
    move/from16 v2, v18

    .line 555
    .line 556
    move/from16 v9, v16

    .line 557
    .line 558
    goto :goto_8

    .line 559
    :goto_9
    move/from16 v18, v1

    .line 560
    .line 561
    move v10, v9

    .line 562
    goto :goto_7

    .line 563
    :goto_a
    const/4 v14, 0x0

    .line 564
    move v15, v5

    .line 565
    move v1, v14

    .line 566
    :goto_b
    if-ge v1, v0, :cond_18

    .line 567
    .line 568
    move v2, v14

    .line 569
    move/from16 v5, v18

    .line 570
    .line 571
    :goto_c
    if-ge v2, v10, :cond_16

    .line 572
    .line 573
    invoke-virtual {v7}, Landroid/graphics/Canvas;->save()I

    .line 574
    .line 575
    .line 576
    invoke-virtual {v7, v15, v5}, Landroid/graphics/Canvas;->translate(FF)V

    .line 577
    .line 578
    .line 579
    move/from16 v19, v2

    .line 580
    .line 581
    const/4 v2, 0x0

    .line 582
    move/from16 v20, v5

    .line 583
    .line 584
    iget-object v5, v6, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->backgroundPaint:Landroid/graphics/Paint;

    .line 585
    .line 586
    move/from16 v21, v1

    .line 587
    .line 588
    const/4 v1, 0x0

    .line 589
    move-object/from16 v22, v7

    .line 590
    .line 591
    move v7, v0

    .line 592
    move-object/from16 v0, v22

    .line 593
    .line 594
    invoke-virtual/range {v0 .. v5}, Landroid/graphics/Canvas;->drawRect(FFFFLandroid/graphics/Paint;)V

    .line 595
    .line 596
    .line 597
    invoke-virtual/range {p1 .. p1}, Landroid/graphics/Canvas;->restore()V

    .line 598
    .line 599
    .line 600
    add-float v0, v4, v9

    .line 601
    .line 602
    add-float v5, v0, v20

    .line 603
    .line 604
    add-int/lit8 v2, v19, 0x1

    .line 605
    .line 606
    move v0, v7

    .line 607
    move/from16 v1, v21

    .line 608
    .line 609
    move-object/from16 v7, p1

    .line 610
    .line 611
    goto :goto_c

    .line 612
    :cond_16
    move v7, v0

    .line 613
    move/from16 v21, v1

    .line 614
    .line 615
    add-float v0, v3, v17

    .line 616
    .line 617
    add-float/2addr v15, v0

    .line 618
    add-int/lit8 v1, v21, 0x1

    .line 619
    .line 620
    move v0, v7

    .line 621
    move-object/from16 v7, p1

    .line 622
    .line 623
    goto :goto_b

    .line 624
    :cond_17
    move/from16 v16, v8

    .line 625
    .line 626
    move-object v8, v9

    .line 627
    move-object v13, v10

    .line 628
    :cond_18
    if-ltz v12, :cond_19

    .line 629
    .line 630
    move-object/from16 v7, p1

    .line 631
    .line 632
    move-object v0, v6

    .line 633
    move-object v9, v8

    .line 634
    move v1, v12

    .line 635
    move-object v10, v13

    .line 636
    move/from16 v8, v16

    .line 637
    .line 638
    goto/16 :goto_0

    .line 639
    .line 640
    :cond_19
    invoke-virtual/range {p1 .. p1}, Landroid/graphics/Canvas;->restore()V

    .line 641
    .line 642
    .line 643
    :cond_1a
    return-void
.end method

.method public final getBackgroundImageLayers()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/facebook/react/uimanager/style/BackgroundImageLayer;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->backgroundImageLayers:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getBackgroundPosition()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/facebook/react/uimanager/style/BackgroundPosition;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->backgroundPosition:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getBackgroundRepeat()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/facebook/react/uimanager/style/BackgroundRepeat;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->backgroundRepeat:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getBackgroundSize()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/facebook/react/uimanager/style/BackgroundSize;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->backgroundSize:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getBorderInsets()Lcom/facebook/react/uimanager/style/BorderInsets;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->borderInsets:Lcom/facebook/react/uimanager/style/BorderInsets;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getBorderRadius()Lcom/facebook/react/uimanager/style/BorderRadiusStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

    .line 2
    .line 3
    return-object p0
.end method

.method public getOpacity()I
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->backgroundPaint:Landroid/graphics/Paint;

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
    iput-boolean v0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->needUpdatePath:Z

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
    iput-boolean p1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->needUpdatePath:Z

    .line 9
    .line 10
    return-void
.end method

.method public setAlpha(I)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->backgroundPaint:Landroid/graphics/Paint;

    .line 2
    .line 3
    invoke-virtual {v0, p1}, Landroid/graphics/Paint;->setAlpha(I)V

    .line 4
    .line 5
    .line 6
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->invalidateSelf()V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final setBackgroundImageLayers(Ljava/util/List;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Lcom/facebook/react/uimanager/style/BackgroundImageLayer;",
            ">;)V"
        }
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->backgroundImageLayers:Ljava/util/List;

    .line 2
    .line 3
    invoke-static {v0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    iput-object p1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->backgroundImageLayers:Ljava/util/List;

    .line 10
    .line 11
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->invalidateSelf()V

    .line 12
    .line 13
    .line 14
    :cond_0
    return-void
.end method

.method public final setBackgroundPosition(Ljava/util/List;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Lcom/facebook/react/uimanager/style/BackgroundPosition;",
            ">;)V"
        }
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->backgroundPosition:Ljava/util/List;

    .line 2
    .line 3
    invoke-static {v0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    iput-object p1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->backgroundPosition:Ljava/util/List;

    .line 10
    .line 11
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->invalidateSelf()V

    .line 12
    .line 13
    .line 14
    :cond_0
    return-void
.end method

.method public final setBackgroundRepeat(Ljava/util/List;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Lcom/facebook/react/uimanager/style/BackgroundRepeat;",
            ">;)V"
        }
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->backgroundRepeat:Ljava/util/List;

    .line 2
    .line 3
    invoke-static {v0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    iput-object p1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->backgroundRepeat:Ljava/util/List;

    .line 10
    .line 11
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->invalidateSelf()V

    .line 12
    .line 13
    .line 14
    :cond_0
    return-void
.end method

.method public final setBackgroundSize(Ljava/util/List;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "+",
            "Lcom/facebook/react/uimanager/style/BackgroundSize;",
            ">;)V"
        }
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->backgroundSize:Ljava/util/List;

    .line 2
    .line 3
    invoke-static {v0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    iput-object p1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->backgroundSize:Ljava/util/List;

    .line 10
    .line 11
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->invalidateSelf()V

    .line 12
    .line 13
    .line 14
    :cond_0
    return-void
.end method

.method public final setBorderInsets(Lcom/facebook/react/uimanager/style/BorderInsets;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->borderInsets:Lcom/facebook/react/uimanager/style/BorderInsets;

    .line 2
    .line 3
    return-void
.end method

.method public final setBorderRadius(Lcom/facebook/react/uimanager/style/BorderRadiusStyle;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/uimanager/drawable/BackgroundImageDrawable;->borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

    .line 2
    .line 3
    return-void
.end method

.method public setColorFilter(Landroid/graphics/ColorFilter;)V
    .locals 0

    .line 1
    return-void
.end method
