.class public final Lcom/facebook/react/uimanager/drawable/BorderDrawable;
.super Landroid/graphics/drawable/Drawable;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/uimanager/drawable/BorderDrawable$WhenMappings;
    }
.end annotation


# static fields
.field static final synthetic $$delegatedProperties:[Lqj1;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "[",
            "Lqj1;"
        }
    .end annotation
.end field


# instance fields
.field private borderAlpha:I

.field private borderColors:[Ljava/lang/Integer;

.field private borderInsets:Lcom/facebook/react/uimanager/style/BorderInsets;

.field private final borderPaint:Landroid/graphics/Paint;

.field private borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

.field private final borderStyle$delegate:Lza2;

.field private final borderWidth:Lcom/facebook/react/uimanager/Spacing;

.field private centerDrawPath:Landroid/graphics/Path;

.field private computedBorderColors:Lcom/facebook/react/uimanager/style/ColorEdges;

.field private computedBorderRadius:Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

.field private final context:Landroid/content/Context;

.field private final gapBetweenPaths:F

.field private innerBottomLeftCorner:Landroid/graphics/PointF;

.field private innerBottomRightCorner:Landroid/graphics/PointF;

.field private innerClipPathForBorderRadius:Landroid/graphics/Path;

.field private innerClipTempRectForBorderRadius:Landroid/graphics/RectF;

.field private innerTopLeftCorner:Landroid/graphics/PointF;

.field private innerTopRightCorner:Landroid/graphics/PointF;

.field private needUpdatePath:Z

.field private outerClipPathForBorderRadius:Landroid/graphics/Path;

.field private outerClipTempRectForBorderRadius:Landroid/graphics/RectF;

.field private pathForBorder:Landroid/graphics/Path;

.field private pathForOutline:Landroid/graphics/Path;

.field private pathForSingleBorder:Landroid/graphics/Path;

.field private tempRectForCenterDrawPath:Landroid/graphics/RectF;


# direct methods
.method static constructor <clinit>()V
    .locals 6

    .line 1
    new-instance v0, Leu1;

    .line 2
    .line 3
    const/4 v5, 0x0

    .line 4
    sget-object v1, Lym;->NO_RECEIVER:Ljava/lang/Object;

    .line 5
    .line 6
    const-class v2, Lcom/facebook/react/uimanager/drawable/BorderDrawable;

    .line 7
    .line 8
    const-string v3, "borderStyle"

    .line 9
    .line 10
    const-string v4, "getBorderStyle()Lcom/facebook/react/uimanager/style/BorderStyle;"

    .line 11
    .line 12
    invoke-direct/range {v0 .. v5}, Lz62;-><init>(Ljava/lang/Object;Ljava/lang/Class;Ljava/lang/String;Ljava/lang/String;I)V

    .line 13
    .line 14
    .line 15
    const/4 v1, 0x1

    .line 16
    new-array v1, v1, [Lqj1;

    .line 17
    .line 18
    const/4 v2, 0x0

    .line 19
    aput-object v0, v1, v2

    .line 20
    .line 21
    sput-object v1, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->$$delegatedProperties:[Lqj1;

    .line 22
    .line 23
    return-void
.end method

.method public constructor <init>(Landroid/content/Context;Lcom/facebook/react/uimanager/Spacing;Lcom/facebook/react/uimanager/style/BorderRadiusStyle;Lcom/facebook/react/uimanager/style/BorderInsets;Lcom/facebook/react/uimanager/style/BorderStyle;)V
    .locals 7

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Landroid/graphics/drawable/Drawable;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->context:Landroid/content/Context;

    .line 8
    .line 9
    iput-object p2, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderWidth:Lcom/facebook/react/uimanager/Spacing;

    .line 10
    .line 11
    iput-object p3, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

    .line 12
    .line 13
    iput-object p4, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderInsets:Lcom/facebook/react/uimanager/style/BorderInsets;

    .line 14
    .line 15
    invoke-direct {p0, p5}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->invalidatingAndPathChange(Ljava/lang/Object;)Lza2;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    iput-object p1, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderStyle$delegate:Lza2;

    .line 20
    .line 21
    new-instance v0, Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 22
    .line 23
    const/16 v5, 0xf

    .line 24
    .line 25
    const/4 v6, 0x0

    .line 26
    const/4 v1, 0x0

    .line 27
    const/4 v2, 0x0

    .line 28
    const/4 v3, 0x0

    .line 29
    const/4 v4, 0x0

    .line 30
    invoke-direct/range {v0 .. v6}, Lcom/facebook/react/uimanager/style/ColorEdges;-><init>(IIIIILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 31
    .line 32
    .line 33
    iput-object v0, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderColors:Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 34
    .line 35
    const/16 p1, 0xff

    .line 36
    .line 37
    iput p1, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderAlpha:I

    .line 38
    .line 39
    const p1, 0x3f4ccccd    # 0.8f

    .line 40
    .line 41
    .line 42
    iput p1, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->gapBetweenPaths:F

    .line 43
    .line 44
    new-instance p1, Landroid/graphics/Paint;

    .line 45
    .line 46
    const/4 p2, 0x1

    .line 47
    invoke-direct {p1, p2}, Landroid/graphics/Paint;-><init>(I)V

    .line 48
    .line 49
    .line 50
    iput-object p1, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderPaint:Landroid/graphics/Paint;

    .line 51
    .line 52
    iput-boolean p2, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->needUpdatePath:Z

    .line 53
    .line 54
    return-void
.end method

.method public static final synthetic access$setNeedUpdatePath$p(Lcom/facebook/react/uimanager/drawable/BorderDrawable;Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->needUpdatePath:Z

    .line 2
    .line 3
    return-void
.end method

.method private final computeBorderInsets()Landroid/graphics/RectF;
    .locals 6

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderInsets:Lcom/facebook/react/uimanager/style/BorderInsets;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_4

    .line 5
    .line 6
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getLayoutDirection()I

    .line 7
    .line 8
    .line 9
    move-result v2

    .line 10
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->context:Landroid/content/Context;

    .line 11
    .line 12
    invoke-virtual {v0, v2, p0}, Lcom/facebook/react/uimanager/style/BorderInsets;->resolve(ILandroid/content/Context;)Landroid/graphics/RectF;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    if-eqz p0, :cond_4

    .line 17
    .line 18
    new-instance v0, Landroid/graphics/RectF;

    .line 19
    .line 20
    iget v2, p0, Landroid/graphics/RectF;->left:F

    .line 21
    .line 22
    invoke-static {v2}, Ljava/lang/Float;->isNaN(F)Z

    .line 23
    .line 24
    .line 25
    move-result v2

    .line 26
    if-eqz v2, :cond_0

    .line 27
    .line 28
    move v2, v1

    .line 29
    goto :goto_0

    .line 30
    :cond_0
    sget-object v2, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 31
    .line 32
    iget v3, p0, Landroid/graphics/RectF;->left:F

    .line 33
    .line 34
    invoke-virtual {v2, v3}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 35
    .line 36
    .line 37
    move-result v2

    .line 38
    :goto_0
    iget v3, p0, Landroid/graphics/RectF;->top:F

    .line 39
    .line 40
    invoke-static {v3}, Ljava/lang/Float;->isNaN(F)Z

    .line 41
    .line 42
    .line 43
    move-result v3

    .line 44
    if-eqz v3, :cond_1

    .line 45
    .line 46
    move v3, v1

    .line 47
    goto :goto_1

    .line 48
    :cond_1
    sget-object v3, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 49
    .line 50
    iget v4, p0, Landroid/graphics/RectF;->top:F

    .line 51
    .line 52
    invoke-virtual {v3, v4}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 53
    .line 54
    .line 55
    move-result v3

    .line 56
    :goto_1
    iget v4, p0, Landroid/graphics/RectF;->right:F

    .line 57
    .line 58
    invoke-static {v4}, Ljava/lang/Float;->isNaN(F)Z

    .line 59
    .line 60
    .line 61
    move-result v4

    .line 62
    if-eqz v4, :cond_2

    .line 63
    .line 64
    move v4, v1

    .line 65
    goto :goto_2

    .line 66
    :cond_2
    sget-object v4, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 67
    .line 68
    iget v5, p0, Landroid/graphics/RectF;->right:F

    .line 69
    .line 70
    invoke-virtual {v4, v5}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 71
    .line 72
    .line 73
    move-result v4

    .line 74
    :goto_2
    iget v5, p0, Landroid/graphics/RectF;->bottom:F

    .line 75
    .line 76
    invoke-static {v5}, Ljava/lang/Float;->isNaN(F)Z

    .line 77
    .line 78
    .line 79
    move-result v5

    .line 80
    if-nez v5, :cond_3

    .line 81
    .line 82
    sget-object v1, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 83
    .line 84
    iget p0, p0, Landroid/graphics/RectF;->bottom:F

    .line 85
    .line 86
    invoke-virtual {v1, p0}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 87
    .line 88
    .line 89
    move-result v1

    .line 90
    :cond_3
    invoke-direct {v0, v2, v3, v4, v1}, Landroid/graphics/RectF;-><init>(FFFF)V

    .line 91
    .line 92
    .line 93
    return-object v0

    .line 94
    :cond_4
    new-instance p0, Landroid/graphics/RectF;

    .line 95
    .line 96
    invoke-direct {p0, v1, v1, v1, v1}, Landroid/graphics/RectF;-><init>(FFFF)V

    .line 97
    .line 98
    .line 99
    return-object p0
.end method

.method private final drawQuadrilateral(Landroid/graphics/Canvas;IFFFFFFFF)V
    .locals 2

    .line 1
    if-eqz p2, :cond_7

    .line 2
    .line 3
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->pathForBorder:Landroid/graphics/Path;

    .line 4
    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    new-instance v0, Landroid/graphics/Path;

    .line 8
    .line 9
    invoke-direct {v0}, Landroid/graphics/Path;-><init>()V

    .line 10
    .line 11
    .line 12
    iput-object v0, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->pathForBorder:Landroid/graphics/Path;

    .line 13
    .line 14
    :cond_0
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderPaint:Landroid/graphics/Paint;

    .line 15
    .line 16
    iget v1, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderAlpha:I

    .line 17
    .line 18
    invoke-direct {p0, p2, v1}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->multiplyColorAlpha(II)I

    .line 19
    .line 20
    .line 21
    move-result p2

    .line 22
    invoke-virtual {v0, p2}, Landroid/graphics/Paint;->setColor(I)V

    .line 23
    .line 24
    .line 25
    iget-object p2, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->pathForBorder:Landroid/graphics/Path;

    .line 26
    .line 27
    if-eqz p2, :cond_1

    .line 28
    .line 29
    invoke-virtual {p2}, Landroid/graphics/Path;->reset()V

    .line 30
    .line 31
    .line 32
    :cond_1
    iget-object p2, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->pathForBorder:Landroid/graphics/Path;

    .line 33
    .line 34
    if-eqz p2, :cond_2

    .line 35
    .line 36
    invoke-virtual {p2, p3, p4}, Landroid/graphics/Path;->moveTo(FF)V

    .line 37
    .line 38
    .line 39
    :cond_2
    iget-object p2, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->pathForBorder:Landroid/graphics/Path;

    .line 40
    .line 41
    if-eqz p2, :cond_3

    .line 42
    .line 43
    invoke-virtual {p2, p5, p6}, Landroid/graphics/Path;->lineTo(FF)V

    .line 44
    .line 45
    .line 46
    :cond_3
    iget-object p2, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->pathForBorder:Landroid/graphics/Path;

    .line 47
    .line 48
    if-eqz p2, :cond_4

    .line 49
    .line 50
    invoke-virtual {p2, p7, p8}, Landroid/graphics/Path;->lineTo(FF)V

    .line 51
    .line 52
    .line 53
    :cond_4
    iget-object p2, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->pathForBorder:Landroid/graphics/Path;

    .line 54
    .line 55
    if-eqz p2, :cond_5

    .line 56
    .line 57
    invoke-virtual {p2, p9, p10}, Landroid/graphics/Path;->lineTo(FF)V

    .line 58
    .line 59
    .line 60
    :cond_5
    iget-object p2, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->pathForBorder:Landroid/graphics/Path;

    .line 61
    .line 62
    if-eqz p2, :cond_6

    .line 63
    .line 64
    invoke-virtual {p2, p3, p4}, Landroid/graphics/Path;->lineTo(FF)V

    .line 65
    .line 66
    .line 67
    :cond_6
    iget-object p2, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->pathForBorder:Landroid/graphics/Path;

    .line 68
    .line 69
    if-eqz p2, :cond_7

    .line 70
    .line 71
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderPaint:Landroid/graphics/Paint;

    .line 72
    .line 73
    invoke-virtual {p1, p2, p0}, Landroid/graphics/Canvas;->drawPath(Landroid/graphics/Path;Landroid/graphics/Paint;)V

    .line 74
    .line 75
    .line 76
    :cond_7
    return-void
.end method

.method private final drawRectangularBorders(Landroid/graphics/Canvas;)V
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v9, p1

    .line 4
    .line 5
    invoke-direct {v0}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computeBorderInsets()Landroid/graphics/RectF;

    .line 6
    .line 7
    .line 8
    move-result-object v10

    .line 9
    iget v1, v10, Landroid/graphics/RectF;->left:F

    .line 10
    .line 11
    invoke-static {v1}, Lhj3;->b(F)I

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    iget v2, v10, Landroid/graphics/RectF;->top:F

    .line 16
    .line 17
    invoke-static {v2}, Lhj3;->b(F)I

    .line 18
    .line 19
    .line 20
    move-result v2

    .line 21
    iget v3, v10, Landroid/graphics/RectF;->right:F

    .line 22
    .line 23
    invoke-static {v3}, Lhj3;->b(F)I

    .line 24
    .line 25
    .line 26
    move-result v3

    .line 27
    iget v4, v10, Landroid/graphics/RectF;->bottom:F

    .line 28
    .line 29
    invoke-static {v4}, Lhj3;->b(F)I

    .line 30
    .line 31
    .line 32
    move-result v4

    .line 33
    if-gtz v1, :cond_0

    .line 34
    .line 35
    if-gtz v3, :cond_0

    .line 36
    .line 37
    if-gtz v2, :cond_0

    .line 38
    .line 39
    if-lez v4, :cond_f

    .line 40
    .line 41
    :cond_0
    invoke-virtual {v0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 42
    .line 43
    .line 44
    move-result-object v11

    .line 45
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 46
    .line 47
    .line 48
    iget v12, v11, Landroid/graphics/Rect;->left:I

    .line 49
    .line 50
    iget v13, v11, Landroid/graphics/Rect;->top:I

    .line 51
    .line 52
    iget-object v5, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderColors:Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 53
    .line 54
    invoke-virtual {v5}, Lcom/facebook/react/uimanager/style/ColorEdges;->getLeft()I

    .line 55
    .line 56
    .line 57
    move-result v5

    .line 58
    iget-object v6, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderColors:Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 59
    .line 60
    invoke-virtual {v6}, Lcom/facebook/react/uimanager/style/ColorEdges;->getTop()I

    .line 61
    .line 62
    .line 63
    move-result v6

    .line 64
    iget-object v7, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderColors:Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 65
    .line 66
    invoke-virtual {v7}, Lcom/facebook/react/uimanager/style/ColorEdges;->getRight()I

    .line 67
    .line 68
    .line 69
    move-result v7

    .line 70
    iget-object v8, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderColors:Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 71
    .line 72
    invoke-virtual {v8}, Lcom/facebook/react/uimanager/style/ColorEdges;->getBottom()I

    .line 73
    .line 74
    .line 75
    move-result v8

    .line 76
    invoke-direct/range {v0 .. v8}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->fastBorderCompatibleColorOrZero(IIIIIIII)I

    .line 77
    .line 78
    .line 79
    move-result v5

    .line 80
    move v14, v1

    .line 81
    move v15, v2

    .line 82
    move/from16 v16, v3

    .line 83
    .line 84
    move/from16 v17, v4

    .line 85
    .line 86
    if-eqz v5, :cond_10

    .line 87
    .line 88
    invoke-static {v5}, Landroid/graphics/Color;->alpha(I)I

    .line 89
    .line 90
    .line 91
    move-result v1

    .line 92
    if-eqz v1, :cond_f

    .line 93
    .line 94
    iget v1, v11, Landroid/graphics/Rect;->right:I

    .line 95
    .line 96
    iget v2, v11, Landroid/graphics/Rect;->bottom:I

    .line 97
    .line 98
    iget-object v3, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderPaint:Landroid/graphics/Paint;

    .line 99
    .line 100
    iget v4, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderAlpha:I

    .line 101
    .line 102
    invoke-direct {v0, v5, v4}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->multiplyColorAlpha(II)I

    .line 103
    .line 104
    .line 105
    move-result v4

    .line 106
    invoke-virtual {v3, v4}, Landroid/graphics/Paint;->setColor(I)V

    .line 107
    .line 108
    .line 109
    iget-object v3, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderPaint:Landroid/graphics/Paint;

    .line 110
    .line 111
    sget-object v4, Landroid/graphics/Paint$Style;->STROKE:Landroid/graphics/Paint$Style;

    .line 112
    .line 113
    invoke-virtual {v3, v4}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 114
    .line 115
    .line 116
    new-instance v3, Landroid/graphics/Path;

    .line 117
    .line 118
    invoke-direct {v3}, Landroid/graphics/Path;-><init>()V

    .line 119
    .line 120
    .line 121
    iput-object v3, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->pathForSingleBorder:Landroid/graphics/Path;

    .line 122
    .line 123
    if-lez v14, :cond_3

    .line 124
    .line 125
    invoke-virtual {v3}, Landroid/graphics/Path;->reset()V

    .line 126
    .line 127
    .line 128
    iget v3, v10, Landroid/graphics/RectF;->left:F

    .line 129
    .line 130
    invoke-static {v3}, Lhj3;->b(F)I

    .line 131
    .line 132
    .line 133
    move-result v3

    .line 134
    invoke-direct {v0, v3}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->updatePathEffect(I)V

    .line 135
    .line 136
    .line 137
    iget-object v4, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderPaint:Landroid/graphics/Paint;

    .line 138
    .line 139
    int-to-float v5, v3

    .line 140
    invoke-virtual {v4, v5}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 141
    .line 142
    .line 143
    iget-object v4, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->pathForSingleBorder:Landroid/graphics/Path;

    .line 144
    .line 145
    if-eqz v4, :cond_1

    .line 146
    .line 147
    div-int/lit8 v5, v3, 0x2

    .line 148
    .line 149
    add-int/2addr v5, v12

    .line 150
    int-to-float v5, v5

    .line 151
    int-to-float v6, v13

    .line 152
    invoke-virtual {v4, v5, v6}, Landroid/graphics/Path;->moveTo(FF)V

    .line 153
    .line 154
    .line 155
    :cond_1
    iget-object v4, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->pathForSingleBorder:Landroid/graphics/Path;

    .line 156
    .line 157
    if-eqz v4, :cond_2

    .line 158
    .line 159
    div-int/lit8 v3, v3, 0x2

    .line 160
    .line 161
    add-int/2addr v3, v12

    .line 162
    int-to-float v3, v3

    .line 163
    int-to-float v5, v2

    .line 164
    invoke-virtual {v4, v3, v5}, Landroid/graphics/Path;->lineTo(FF)V

    .line 165
    .line 166
    .line 167
    :cond_2
    iget-object v3, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->pathForSingleBorder:Landroid/graphics/Path;

    .line 168
    .line 169
    if-eqz v3, :cond_3

    .line 170
    .line 171
    iget-object v4, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderPaint:Landroid/graphics/Paint;

    .line 172
    .line 173
    invoke-virtual {v9, v3, v4}, Landroid/graphics/Canvas;->drawPath(Landroid/graphics/Path;Landroid/graphics/Paint;)V

    .line 174
    .line 175
    .line 176
    :cond_3
    if-lez v15, :cond_7

    .line 177
    .line 178
    iget-object v3, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->pathForSingleBorder:Landroid/graphics/Path;

    .line 179
    .line 180
    if-eqz v3, :cond_4

    .line 181
    .line 182
    invoke-virtual {v3}, Landroid/graphics/Path;->reset()V

    .line 183
    .line 184
    .line 185
    :cond_4
    iget v3, v10, Landroid/graphics/RectF;->top:F

    .line 186
    .line 187
    invoke-static {v3}, Lhj3;->b(F)I

    .line 188
    .line 189
    .line 190
    move-result v3

    .line 191
    invoke-direct {v0, v3}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->updatePathEffect(I)V

    .line 192
    .line 193
    .line 194
    iget-object v4, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderPaint:Landroid/graphics/Paint;

    .line 195
    .line 196
    int-to-float v5, v3

    .line 197
    invoke-virtual {v4, v5}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 198
    .line 199
    .line 200
    iget-object v4, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->pathForSingleBorder:Landroid/graphics/Path;

    .line 201
    .line 202
    if-eqz v4, :cond_5

    .line 203
    .line 204
    int-to-float v5, v12

    .line 205
    div-int/lit8 v6, v3, 0x2

    .line 206
    .line 207
    add-int/2addr v6, v13

    .line 208
    int-to-float v6, v6

    .line 209
    invoke-virtual {v4, v5, v6}, Landroid/graphics/Path;->moveTo(FF)V

    .line 210
    .line 211
    .line 212
    :cond_5
    iget-object v4, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->pathForSingleBorder:Landroid/graphics/Path;

    .line 213
    .line 214
    if-eqz v4, :cond_6

    .line 215
    .line 216
    int-to-float v5, v1

    .line 217
    div-int/lit8 v3, v3, 0x2

    .line 218
    .line 219
    add-int/2addr v3, v13

    .line 220
    int-to-float v3, v3

    .line 221
    invoke-virtual {v4, v5, v3}, Landroid/graphics/Path;->lineTo(FF)V

    .line 222
    .line 223
    .line 224
    :cond_6
    iget-object v3, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->pathForSingleBorder:Landroid/graphics/Path;

    .line 225
    .line 226
    if-eqz v3, :cond_7

    .line 227
    .line 228
    iget-object v4, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderPaint:Landroid/graphics/Paint;

    .line 229
    .line 230
    invoke-virtual {v9, v3, v4}, Landroid/graphics/Canvas;->drawPath(Landroid/graphics/Path;Landroid/graphics/Paint;)V

    .line 231
    .line 232
    .line 233
    :cond_7
    if-lez v16, :cond_b

    .line 234
    .line 235
    iget-object v3, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->pathForSingleBorder:Landroid/graphics/Path;

    .line 236
    .line 237
    if-eqz v3, :cond_8

    .line 238
    .line 239
    invoke-virtual {v3}, Landroid/graphics/Path;->reset()V

    .line 240
    .line 241
    .line 242
    :cond_8
    iget v3, v10, Landroid/graphics/RectF;->right:F

    .line 243
    .line 244
    invoke-static {v3}, Lhj3;->b(F)I

    .line 245
    .line 246
    .line 247
    move-result v3

    .line 248
    invoke-direct {v0, v3}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->updatePathEffect(I)V

    .line 249
    .line 250
    .line 251
    iget-object v4, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderPaint:Landroid/graphics/Paint;

    .line 252
    .line 253
    int-to-float v5, v3

    .line 254
    invoke-virtual {v4, v5}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 255
    .line 256
    .line 257
    iget-object v4, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->pathForSingleBorder:Landroid/graphics/Path;

    .line 258
    .line 259
    if-eqz v4, :cond_9

    .line 260
    .line 261
    div-int/lit8 v5, v3, 0x2

    .line 262
    .line 263
    sub-int v5, v1, v5

    .line 264
    .line 265
    int-to-float v5, v5

    .line 266
    int-to-float v6, v13

    .line 267
    invoke-virtual {v4, v5, v6}, Landroid/graphics/Path;->moveTo(FF)V

    .line 268
    .line 269
    .line 270
    :cond_9
    iget-object v4, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->pathForSingleBorder:Landroid/graphics/Path;

    .line 271
    .line 272
    if-eqz v4, :cond_a

    .line 273
    .line 274
    div-int/lit8 v3, v3, 0x2

    .line 275
    .line 276
    sub-int v3, v1, v3

    .line 277
    .line 278
    int-to-float v3, v3

    .line 279
    int-to-float v5, v2

    .line 280
    invoke-virtual {v4, v3, v5}, Landroid/graphics/Path;->lineTo(FF)V

    .line 281
    .line 282
    .line 283
    :cond_a
    iget-object v3, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->pathForSingleBorder:Landroid/graphics/Path;

    .line 284
    .line 285
    if-eqz v3, :cond_b

    .line 286
    .line 287
    iget-object v4, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderPaint:Landroid/graphics/Paint;

    .line 288
    .line 289
    invoke-virtual {v9, v3, v4}, Landroid/graphics/Canvas;->drawPath(Landroid/graphics/Path;Landroid/graphics/Paint;)V

    .line 290
    .line 291
    .line 292
    :cond_b
    if-lez v17, :cond_f

    .line 293
    .line 294
    iget-object v3, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->pathForSingleBorder:Landroid/graphics/Path;

    .line 295
    .line 296
    if-eqz v3, :cond_c

    .line 297
    .line 298
    invoke-virtual {v3}, Landroid/graphics/Path;->reset()V

    .line 299
    .line 300
    .line 301
    :cond_c
    iget v3, v10, Landroid/graphics/RectF;->bottom:F

    .line 302
    .line 303
    invoke-static {v3}, Lhj3;->b(F)I

    .line 304
    .line 305
    .line 306
    move-result v3

    .line 307
    invoke-direct {v0, v3}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->updatePathEffect(I)V

    .line 308
    .line 309
    .line 310
    iget-object v4, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderPaint:Landroid/graphics/Paint;

    .line 311
    .line 312
    int-to-float v5, v3

    .line 313
    invoke-virtual {v4, v5}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 314
    .line 315
    .line 316
    iget-object v4, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->pathForSingleBorder:Landroid/graphics/Path;

    .line 317
    .line 318
    if-eqz v4, :cond_d

    .line 319
    .line 320
    int-to-float v5, v12

    .line 321
    div-int/lit8 v6, v3, 0x2

    .line 322
    .line 323
    sub-int v6, v2, v6

    .line 324
    .line 325
    int-to-float v6, v6

    .line 326
    invoke-virtual {v4, v5, v6}, Landroid/graphics/Path;->moveTo(FF)V

    .line 327
    .line 328
    .line 329
    :cond_d
    iget-object v4, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->pathForSingleBorder:Landroid/graphics/Path;

    .line 330
    .line 331
    if-eqz v4, :cond_e

    .line 332
    .line 333
    int-to-float v1, v1

    .line 334
    div-int/lit8 v3, v3, 0x2

    .line 335
    .line 336
    sub-int/2addr v2, v3

    .line 337
    int-to-float v2, v2

    .line 338
    invoke-virtual {v4, v1, v2}, Landroid/graphics/Path;->lineTo(FF)V

    .line 339
    .line 340
    .line 341
    :cond_e
    iget-object v1, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->pathForSingleBorder:Landroid/graphics/Path;

    .line 342
    .line 343
    if-eqz v1, :cond_f

    .line 344
    .line 345
    iget-object v0, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderPaint:Landroid/graphics/Paint;

    .line 346
    .line 347
    invoke-virtual {v9, v1, v0}, Landroid/graphics/Canvas;->drawPath(Landroid/graphics/Path;Landroid/graphics/Paint;)V

    .line 348
    .line 349
    .line 350
    :cond_f
    return-void

    .line 351
    :cond_10
    iget-object v1, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderPaint:Landroid/graphics/Paint;

    .line 352
    .line 353
    const/4 v2, 0x0

    .line 354
    invoke-virtual {v1, v2}, Landroid/graphics/Paint;->setAntiAlias(Z)V

    .line 355
    .line 356
    .line 357
    invoke-virtual {v11}, Landroid/graphics/Rect;->width()I

    .line 358
    .line 359
    .line 360
    move-result v18

    .line 361
    invoke-virtual {v11}, Landroid/graphics/Rect;->height()I

    .line 362
    .line 363
    .line 364
    move-result v11

    .line 365
    if-lez v14, :cond_11

    .line 366
    .line 367
    int-to-float v3, v12

    .line 368
    int-to-float v4, v13

    .line 369
    add-int v1, v12, v14

    .line 370
    .line 371
    int-to-float v5, v1

    .line 372
    add-int v2, v13, v15

    .line 373
    .line 374
    int-to-float v6, v2

    .line 375
    add-int v1, v13, v11

    .line 376
    .line 377
    sub-int v2, v1, v17

    .line 378
    .line 379
    int-to-float v8, v2

    .line 380
    int-to-float v10, v1

    .line 381
    iget-object v1, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderColors:Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 382
    .line 383
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/ColorEdges;->getLeft()I

    .line 384
    .line 385
    .line 386
    move-result v2

    .line 387
    move v7, v5

    .line 388
    move v9, v3

    .line 389
    move-object/from16 v1, p1

    .line 390
    .line 391
    invoke-direct/range {v0 .. v10}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->drawQuadrilateral(Landroid/graphics/Canvas;IFFFFFFFF)V

    .line 392
    .line 393
    .line 394
    :cond_11
    if-lez v15, :cond_12

    .line 395
    .line 396
    int-to-float v3, v12

    .line 397
    int-to-float v4, v13

    .line 398
    add-int v1, v12, v14

    .line 399
    .line 400
    int-to-float v5, v1

    .line 401
    add-int v2, v13, v15

    .line 402
    .line 403
    int-to-float v6, v2

    .line 404
    add-int v1, v12, v18

    .line 405
    .line 406
    sub-int v2, v1, v16

    .line 407
    .line 408
    int-to-float v7, v2

    .line 409
    int-to-float v9, v1

    .line 410
    iget-object v1, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderColors:Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 411
    .line 412
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/ColorEdges;->getTop()I

    .line 413
    .line 414
    .line 415
    move-result v2

    .line 416
    move v8, v6

    .line 417
    move v10, v4

    .line 418
    move-object/from16 v1, p1

    .line 419
    .line 420
    invoke-direct/range {v0 .. v10}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->drawQuadrilateral(Landroid/graphics/Canvas;IFFFFFFFF)V

    .line 421
    .line 422
    .line 423
    :cond_12
    if-lez v16, :cond_13

    .line 424
    .line 425
    add-int v1, v12, v18

    .line 426
    .line 427
    int-to-float v3, v1

    .line 428
    int-to-float v4, v13

    .line 429
    add-int v2, v13, v11

    .line 430
    .line 431
    int-to-float v6, v2

    .line 432
    sub-int v1, v1, v16

    .line 433
    .line 434
    int-to-float v7, v1

    .line 435
    sub-int v2, v2, v17

    .line 436
    .line 437
    int-to-float v8, v2

    .line 438
    add-int v2, v13, v15

    .line 439
    .line 440
    int-to-float v10, v2

    .line 441
    iget-object v1, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderColors:Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 442
    .line 443
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/ColorEdges;->getRight()I

    .line 444
    .line 445
    .line 446
    move-result v2

    .line 447
    move v5, v3

    .line 448
    move v9, v7

    .line 449
    move-object/from16 v1, p1

    .line 450
    .line 451
    invoke-direct/range {v0 .. v10}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->drawQuadrilateral(Landroid/graphics/Canvas;IFFFFFFFF)V

    .line 452
    .line 453
    .line 454
    :cond_13
    if-lez v17, :cond_14

    .line 455
    .line 456
    int-to-float v3, v12

    .line 457
    add-int/2addr v13, v11

    .line 458
    int-to-float v4, v13

    .line 459
    add-int v1, v12, v18

    .line 460
    .line 461
    int-to-float v5, v1

    .line 462
    sub-int v1, v1, v16

    .line 463
    .line 464
    int-to-float v7, v1

    .line 465
    sub-int v13, v13, v17

    .line 466
    .line 467
    int-to-float v8, v13

    .line 468
    add-int/2addr v12, v14

    .line 469
    int-to-float v9, v12

    .line 470
    iget-object v1, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderColors:Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 471
    .line 472
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/ColorEdges;->getBottom()I

    .line 473
    .line 474
    .line 475
    move-result v2

    .line 476
    move v6, v4

    .line 477
    move v10, v8

    .line 478
    move-object/from16 v1, p1

    .line 479
    .line 480
    invoke-direct/range {v0 .. v10}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->drawQuadrilateral(Landroid/graphics/Canvas;IFFFFFFFF)V

    .line 481
    .line 482
    .line 483
    :cond_14
    iget-object v0, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderPaint:Landroid/graphics/Paint;

    .line 484
    .line 485
    const/4 v1, 0x1

    .line 486
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setAntiAlias(Z)V

    .line 487
    .line 488
    .line 489
    return-void
.end method

.method private final drawRoundedBorders(Landroid/graphics/Canvas;)V
    .locals 21

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    invoke-direct {v0}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->updatePath()V

    .line 6
    .line 7
    .line 8
    invoke-virtual {v1}, Landroid/graphics/Canvas;->save()I

    .line 9
    .line 10
    .line 11
    iget-object v2, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->outerClipPathForBorderRadius:Landroid/graphics/Path;

    .line 12
    .line 13
    const-string v3, "Required value was null."

    .line 14
    .line 15
    if-eqz v2, :cond_12

    .line 16
    .line 17
    invoke-virtual {v1, v2}, Landroid/graphics/Canvas;->clipPath(Landroid/graphics/Path;)Z

    .line 18
    .line 19
    .line 20
    invoke-direct {v0}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computeBorderInsets()Landroid/graphics/RectF;

    .line 21
    .line 22
    .line 23
    move-result-object v11

    .line 24
    iget v2, v11, Landroid/graphics/RectF;->top:F

    .line 25
    .line 26
    const/4 v12, 0x0

    .line 27
    cmpl-float v2, v2, v12

    .line 28
    .line 29
    if-gtz v2, :cond_0

    .line 30
    .line 31
    iget v2, v11, Landroid/graphics/RectF;->bottom:F

    .line 32
    .line 33
    cmpl-float v2, v2, v12

    .line 34
    .line 35
    if-gtz v2, :cond_0

    .line 36
    .line 37
    iget v2, v11, Landroid/graphics/RectF;->left:F

    .line 38
    .line 39
    cmpl-float v2, v2, v12

    .line 40
    .line 41
    if-gtz v2, :cond_0

    .line 42
    .line 43
    iget v2, v11, Landroid/graphics/RectF;->right:F

    .line 44
    .line 45
    cmpl-float v2, v2, v12

    .line 46
    .line 47
    if-lez v2, :cond_b

    .line 48
    .line 49
    :cond_0
    invoke-direct {v0}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->getFullBorderWidth()F

    .line 50
    .line 51
    .line 52
    move-result v2

    .line 53
    sget-object v4, Lcom/facebook/react/uimanager/style/LogicalEdge;->ALL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 54
    .line 55
    invoke-virtual {v0, v4}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->getBorderColor(Lcom/facebook/react/uimanager/style/LogicalEdge;)I

    .line 56
    .line 57
    .line 58
    move-result v4

    .line 59
    iget v5, v11, Landroid/graphics/RectF;->top:F

    .line 60
    .line 61
    cmpg-float v5, v5, v2

    .line 62
    .line 63
    if-nez v5, :cond_5

    .line 64
    .line 65
    iget v5, v11, Landroid/graphics/RectF;->bottom:F

    .line 66
    .line 67
    cmpg-float v5, v5, v2

    .line 68
    .line 69
    if-nez v5, :cond_5

    .line 70
    .line 71
    iget v5, v11, Landroid/graphics/RectF;->left:F

    .line 72
    .line 73
    cmpg-float v5, v5, v2

    .line 74
    .line 75
    if-nez v5, :cond_5

    .line 76
    .line 77
    iget v5, v11, Landroid/graphics/RectF;->right:F

    .line 78
    .line 79
    cmpg-float v5, v5, v2

    .line 80
    .line 81
    if-nez v5, :cond_5

    .line 82
    .line 83
    iget-object v5, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderColors:Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 84
    .line 85
    invoke-virtual {v5}, Lcom/facebook/react/uimanager/style/ColorEdges;->getLeft()I

    .line 86
    .line 87
    .line 88
    move-result v5

    .line 89
    if-ne v5, v4, :cond_5

    .line 90
    .line 91
    iget-object v5, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderColors:Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 92
    .line 93
    invoke-virtual {v5}, Lcom/facebook/react/uimanager/style/ColorEdges;->getTop()I

    .line 94
    .line 95
    .line 96
    move-result v5

    .line 97
    if-ne v5, v4, :cond_5

    .line 98
    .line 99
    iget-object v5, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderColors:Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 100
    .line 101
    invoke-virtual {v5}, Lcom/facebook/react/uimanager/style/ColorEdges;->getRight()I

    .line 102
    .line 103
    .line 104
    move-result v5

    .line 105
    if-ne v5, v4, :cond_5

    .line 106
    .line 107
    iget-object v5, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderColors:Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 108
    .line 109
    invoke-virtual {v5}, Lcom/facebook/react/uimanager/style/ColorEdges;->getBottom()I

    .line 110
    .line 111
    .line 112
    move-result v5

    .line 113
    if-ne v5, v4, :cond_5

    .line 114
    .line 115
    cmpl-float v5, v2, v12

    .line 116
    .line 117
    if-lez v5, :cond_b

    .line 118
    .line 119
    iget-object v5, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderPaint:Landroid/graphics/Paint;

    .line 120
    .line 121
    iget v6, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderAlpha:I

    .line 122
    .line 123
    invoke-direct {v0, v4, v6}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->multiplyColorAlpha(II)I

    .line 124
    .line 125
    .line 126
    move-result v4

    .line 127
    invoke-virtual {v5, v4}, Landroid/graphics/Paint;->setColor(I)V

    .line 128
    .line 129
    .line 130
    iget-object v4, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderPaint:Landroid/graphics/Paint;

    .line 131
    .line 132
    sget-object v5, Landroid/graphics/Paint$Style;->STROKE:Landroid/graphics/Paint$Style;

    .line 133
    .line 134
    invoke-virtual {v4, v5}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 135
    .line 136
    .line 137
    iget-object v4, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderPaint:Landroid/graphics/Paint;

    .line 138
    .line 139
    invoke-virtual {v4, v2}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 140
    .line 141
    .line 142
    iget-object v2, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderRadius:Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 143
    .line 144
    if-eqz v2, :cond_3

    .line 145
    .line 146
    invoke-virtual {v2}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->isUniform()Z

    .line 147
    .line 148
    .line 149
    move-result v2

    .line 150
    const/4 v4, 0x1

    .line 151
    if-ne v2, v4, :cond_3

    .line 152
    .line 153
    iget-object v2, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->tempRectForCenterDrawPath:Landroid/graphics/RectF;

    .line 154
    .line 155
    if-eqz v2, :cond_b

    .line 156
    .line 157
    iget-object v3, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderRadius:Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 158
    .line 159
    if-eqz v3, :cond_1

    .line 160
    .line 161
    invoke-virtual {v3}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 162
    .line 163
    .line 164
    move-result-object v3

    .line 165
    if-eqz v3, :cond_1

    .line 166
    .line 167
    invoke-virtual {v3}, Lcom/facebook/react/uimanager/style/CornerRadii;->toPixelFromDIP()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 168
    .line 169
    .line 170
    move-result-object v3

    .line 171
    if-eqz v3, :cond_1

    .line 172
    .line 173
    invoke-virtual {v3}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 174
    .line 175
    .line 176
    move-result v3

    .line 177
    goto :goto_0

    .line 178
    :cond_1
    move v3, v12

    .line 179
    :goto_0
    iget v4, v11, Landroid/graphics/RectF;->left:F

    .line 180
    .line 181
    const/high16 v5, 0x3f000000    # 0.5f

    .line 182
    .line 183
    mul-float/2addr v4, v5

    .line 184
    sub-float/2addr v3, v4

    .line 185
    iget-object v4, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderRadius:Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 186
    .line 187
    if-eqz v4, :cond_2

    .line 188
    .line 189
    invoke-virtual {v4}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 190
    .line 191
    .line 192
    move-result-object v4

    .line 193
    if-eqz v4, :cond_2

    .line 194
    .line 195
    invoke-virtual {v4}, Lcom/facebook/react/uimanager/style/CornerRadii;->toPixelFromDIP()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 196
    .line 197
    .line 198
    move-result-object v4

    .line 199
    if-eqz v4, :cond_2

    .line 200
    .line 201
    invoke-virtual {v4}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 202
    .line 203
    .line 204
    move-result v12

    .line 205
    :cond_2
    iget v4, v11, Landroid/graphics/RectF;->top:F

    .line 206
    .line 207
    mul-float/2addr v4, v5

    .line 208
    sub-float/2addr v12, v4

    .line 209
    iget-object v0, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderPaint:Landroid/graphics/Paint;

    .line 210
    .line 211
    invoke-virtual {v1, v2, v3, v12, v0}, Landroid/graphics/Canvas;->drawRoundRect(Landroid/graphics/RectF;FFLandroid/graphics/Paint;)V

    .line 212
    .line 213
    .line 214
    goto/16 :goto_4

    .line 215
    .line 216
    :cond_3
    iget-object v2, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->centerDrawPath:Landroid/graphics/Path;

    .line 217
    .line 218
    if-eqz v2, :cond_4

    .line 219
    .line 220
    iget-object v0, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderPaint:Landroid/graphics/Paint;

    .line 221
    .line 222
    invoke-virtual {v1, v2, v0}, Landroid/graphics/Canvas;->drawPath(Landroid/graphics/Path;Landroid/graphics/Paint;)V

    .line 223
    .line 224
    .line 225
    goto/16 :goto_4

    .line 226
    .line 227
    :cond_4
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 228
    .line 229
    .line 230
    return-void

    .line 231
    :cond_5
    iget-object v2, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderPaint:Landroid/graphics/Paint;

    .line 232
    .line 233
    sget-object v4, Landroid/graphics/Paint$Style;->FILL:Landroid/graphics/Paint$Style;

    .line 234
    .line 235
    invoke-virtual {v2, v4}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 236
    .line 237
    .line 238
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 239
    .line 240
    iget-object v4, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->innerClipPathForBorderRadius:Landroid/graphics/Path;

    .line 241
    .line 242
    const/16 v5, 0x1a

    .line 243
    .line 244
    if-lt v2, v5, :cond_7

    .line 245
    .line 246
    if-eqz v4, :cond_6

    .line 247
    .line 248
    invoke-static {v1, v4}, Lzv2;->h(Landroid/graphics/Canvas;Landroid/graphics/Path;)V

    .line 249
    .line 250
    .line 251
    goto :goto_1

    .line 252
    :cond_6
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 253
    .line 254
    .line 255
    return-void

    .line 256
    :cond_7
    if-eqz v4, :cond_11

    .line 257
    .line 258
    sget-object v2, Landroid/graphics/Region$Op;->DIFFERENCE:Landroid/graphics/Region$Op;

    .line 259
    .line 260
    invoke-virtual {v1, v4, v2}, Landroid/graphics/Canvas;->clipPath(Landroid/graphics/Path;Landroid/graphics/Region$Op;)Z

    .line 261
    .line 262
    .line 263
    :goto_1
    iget-object v2, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->outerClipTempRectForBorderRadius:Landroid/graphics/RectF;

    .line 264
    .line 265
    move-object v4, v3

    .line 266
    if-eqz v2, :cond_10

    .line 267
    .line 268
    iget v3, v2, Landroid/graphics/RectF;->left:F

    .line 269
    .line 270
    iget v13, v2, Landroid/graphics/RectF;->right:F

    .line 271
    .line 272
    iget v14, v2, Landroid/graphics/RectF;->top:F

    .line 273
    .line 274
    iget v15, v2, Landroid/graphics/RectF;->bottom:F

    .line 275
    .line 276
    iget-object v2, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->innerTopLeftCorner:Landroid/graphics/PointF;

    .line 277
    .line 278
    if-eqz v2, :cond_f

    .line 279
    .line 280
    iget-object v5, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->innerTopRightCorner:Landroid/graphics/PointF;

    .line 281
    .line 282
    if-eqz v5, :cond_e

    .line 283
    .line 284
    iget-object v6, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->innerBottomLeftCorner:Landroid/graphics/PointF;

    .line 285
    .line 286
    if-eqz v6, :cond_d

    .line 287
    .line 288
    iget-object v7, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->innerBottomRightCorner:Landroid/graphics/PointF;

    .line 289
    .line 290
    if-eqz v7, :cond_c

    .line 291
    .line 292
    iget v4, v11, Landroid/graphics/RectF;->left:F

    .line 293
    .line 294
    cmpl-float v4, v4, v12

    .line 295
    .line 296
    if-lez v4, :cond_8

    .line 297
    .line 298
    iget v4, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->gapBetweenPaths:F

    .line 299
    .line 300
    move v8, v4

    .line 301
    sub-float v4, v14, v8

    .line 302
    .line 303
    move-object v9, v5

    .line 304
    iget v5, v2, Landroid/graphics/PointF;->x:F

    .line 305
    .line 306
    iget v10, v2, Landroid/graphics/PointF;->y:F

    .line 307
    .line 308
    sub-float/2addr v10, v8

    .line 309
    move-object/from16 v16, v7

    .line 310
    .line 311
    iget v7, v6, Landroid/graphics/PointF;->x:F

    .line 312
    .line 313
    move/from16 v17, v12

    .line 314
    .line 315
    iget v12, v6, Landroid/graphics/PointF;->y:F

    .line 316
    .line 317
    add-float/2addr v12, v8

    .line 318
    add-float/2addr v8, v15

    .line 319
    iget-object v1, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderColors:Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 320
    .line 321
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/ColorEdges;->getLeft()I

    .line 322
    .line 323
    .line 324
    move-result v1

    .line 325
    move-object/from16 v18, v9

    .line 326
    .line 327
    move v9, v3

    .line 328
    move/from16 v19, v15

    .line 329
    .line 330
    move-object/from16 v15, v16

    .line 331
    .line 332
    move/from16 v16, v13

    .line 333
    .line 334
    move-object/from16 v13, v18

    .line 335
    .line 336
    move/from16 v18, v14

    .line 337
    .line 338
    move-object v14, v6

    .line 339
    move v6, v10

    .line 340
    move v10, v8

    .line 341
    move v8, v12

    .line 342
    move-object v12, v2

    .line 343
    move v2, v1

    .line 344
    move-object/from16 v1, p1

    .line 345
    .line 346
    invoke-direct/range {v0 .. v10}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->drawQuadrilateral(Landroid/graphics/Canvas;IFFFFFFFF)V

    .line 347
    .line 348
    .line 349
    :goto_2
    move/from16 v20, v3

    .line 350
    .line 351
    goto :goto_3

    .line 352
    :cond_8
    move/from16 v17, v12

    .line 353
    .line 354
    move/from16 v16, v13

    .line 355
    .line 356
    move/from16 v18, v14

    .line 357
    .line 358
    move/from16 v19, v15

    .line 359
    .line 360
    move-object v12, v2

    .line 361
    move-object v13, v5

    .line 362
    move-object v14, v6

    .line 363
    move-object v15, v7

    .line 364
    goto :goto_2

    .line 365
    :goto_3
    iget v1, v11, Landroid/graphics/RectF;->top:F

    .line 366
    .line 367
    cmpl-float v1, v1, v17

    .line 368
    .line 369
    if-lez v1, :cond_9

    .line 370
    .line 371
    iget v1, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->gapBetweenPaths:F

    .line 372
    .line 373
    sub-float v3, v20, v1

    .line 374
    .line 375
    iget v2, v12, Landroid/graphics/PointF;->x:F

    .line 376
    .line 377
    sub-float v5, v2, v1

    .line 378
    .line 379
    iget v6, v12, Landroid/graphics/PointF;->y:F

    .line 380
    .line 381
    iget v2, v13, Landroid/graphics/PointF;->x:F

    .line 382
    .line 383
    add-float v7, v2, v1

    .line 384
    .line 385
    iget v8, v13, Landroid/graphics/PointF;->y:F

    .line 386
    .line 387
    add-float v9, v16, v1

    .line 388
    .line 389
    iget-object v1, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderColors:Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 390
    .line 391
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/ColorEdges;->getTop()I

    .line 392
    .line 393
    .line 394
    move-result v2

    .line 395
    move/from16 v10, v18

    .line 396
    .line 397
    move-object/from16 v1, p1

    .line 398
    .line 399
    move/from16 v4, v18

    .line 400
    .line 401
    invoke-direct/range {v0 .. v10}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->drawQuadrilateral(Landroid/graphics/Canvas;IFFFFFFFF)V

    .line 402
    .line 403
    .line 404
    :cond_9
    iget v1, v11, Landroid/graphics/RectF;->right:F

    .line 405
    .line 406
    cmpl-float v1, v1, v17

    .line 407
    .line 408
    if-lez v1, :cond_a

    .line 409
    .line 410
    iget v1, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->gapBetweenPaths:F

    .line 411
    .line 412
    sub-float v4, v18, v1

    .line 413
    .line 414
    iget v5, v13, Landroid/graphics/PointF;->x:F

    .line 415
    .line 416
    iget v2, v13, Landroid/graphics/PointF;->y:F

    .line 417
    .line 418
    sub-float v6, v2, v1

    .line 419
    .line 420
    iget v7, v15, Landroid/graphics/PointF;->x:F

    .line 421
    .line 422
    iget v2, v15, Landroid/graphics/PointF;->y:F

    .line 423
    .line 424
    add-float v8, v2, v1

    .line 425
    .line 426
    add-float v10, v19, v1

    .line 427
    .line 428
    iget-object v1, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderColors:Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 429
    .line 430
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/ColorEdges;->getRight()I

    .line 431
    .line 432
    .line 433
    move-result v2

    .line 434
    move/from16 v9, v16

    .line 435
    .line 436
    move-object/from16 v1, p1

    .line 437
    .line 438
    move/from16 v3, v16

    .line 439
    .line 440
    invoke-direct/range {v0 .. v10}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->drawQuadrilateral(Landroid/graphics/Canvas;IFFFFFFFF)V

    .line 441
    .line 442
    .line 443
    :cond_a
    iget v1, v11, Landroid/graphics/RectF;->bottom:F

    .line 444
    .line 445
    cmpl-float v1, v1, v17

    .line 446
    .line 447
    if-lez v1, :cond_b

    .line 448
    .line 449
    iget v1, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->gapBetweenPaths:F

    .line 450
    .line 451
    sub-float v3, v20, v1

    .line 452
    .line 453
    iget v2, v14, Landroid/graphics/PointF;->x:F

    .line 454
    .line 455
    sub-float v5, v2, v1

    .line 456
    .line 457
    iget v6, v14, Landroid/graphics/PointF;->y:F

    .line 458
    .line 459
    iget v2, v15, Landroid/graphics/PointF;->x:F

    .line 460
    .line 461
    add-float v7, v2, v1

    .line 462
    .line 463
    iget v8, v15, Landroid/graphics/PointF;->y:F

    .line 464
    .line 465
    add-float v9, v16, v1

    .line 466
    .line 467
    iget-object v1, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderColors:Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 468
    .line 469
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/ColorEdges;->getBottom()I

    .line 470
    .line 471
    .line 472
    move-result v2

    .line 473
    move/from16 v10, v19

    .line 474
    .line 475
    move-object/from16 v1, p1

    .line 476
    .line 477
    move/from16 v4, v19

    .line 478
    .line 479
    invoke-direct/range {v0 .. v10}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->drawQuadrilateral(Landroid/graphics/Canvas;IFFFFFFFF)V

    .line 480
    .line 481
    .line 482
    :cond_b
    :goto_4
    invoke-virtual/range {p1 .. p1}, Landroid/graphics/Canvas;->restore()V

    .line 483
    .line 484
    .line 485
    return-void

    .line 486
    :cond_c
    invoke-static {v4}, Lyt2;->d(Ljava/lang/String;)V

    .line 487
    .line 488
    .line 489
    return-void

    .line 490
    :cond_d
    invoke-static {v4}, Lyt2;->d(Ljava/lang/String;)V

    .line 491
    .line 492
    .line 493
    return-void

    .line 494
    :cond_e
    invoke-static {v4}, Lyt2;->d(Ljava/lang/String;)V

    .line 495
    .line 496
    .line 497
    return-void

    .line 498
    :cond_f
    invoke-static {v4}, Lyt2;->d(Ljava/lang/String;)V

    .line 499
    .line 500
    .line 501
    return-void

    .line 502
    :cond_10
    invoke-static {v4}, Lyt2;->d(Ljava/lang/String;)V

    .line 503
    .line 504
    .line 505
    return-void

    .line 506
    :cond_11
    move-object v4, v3

    .line 507
    invoke-static {v4}, Lyt2;->d(Ljava/lang/String;)V

    .line 508
    .line 509
    .line 510
    return-void

    .line 511
    :cond_12
    move-object v4, v3

    .line 512
    invoke-static {v4}, Lyt2;->d(Ljava/lang/String;)V

    .line 513
    .line 514
    .line 515
    return-void
.end method

.method private final fastBorderCompatibleColorOrZero(IIIIIIII)I
    .locals 3

    .line 1
    invoke-static {p5}, Landroid/graphics/Color;->alpha(I)I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    const/4 v0, 0x0

    .line 6
    const/16 v1, 0xff

    .line 7
    .line 8
    if-lt p0, v1, :cond_8

    .line 9
    .line 10
    invoke-static {p6}, Landroid/graphics/Color;->alpha(I)I

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    if-lt p0, v1, :cond_8

    .line 15
    .line 16
    invoke-static {p7}, Landroid/graphics/Color;->alpha(I)I

    .line 17
    .line 18
    .line 19
    move-result p0

    .line 20
    if-lt p0, v1, :cond_8

    .line 21
    .line 22
    invoke-static {p8}, Landroid/graphics/Color;->alpha(I)I

    .line 23
    .line 24
    .line 25
    move-result p0

    .line 26
    if-lt p0, v1, :cond_8

    .line 27
    .line 28
    const/4 p0, -0x1

    .line 29
    if-lez p1, :cond_0

    .line 30
    .line 31
    move v1, p5

    .line 32
    goto :goto_0

    .line 33
    :cond_0
    move v1, p0

    .line 34
    :goto_0
    if-lez p2, :cond_1

    .line 35
    .line 36
    move v2, p6

    .line 37
    goto :goto_1

    .line 38
    :cond_1
    move v2, p0

    .line 39
    :goto_1
    and-int/2addr v1, v2

    .line 40
    if-lez p3, :cond_2

    .line 41
    .line 42
    move v2, p7

    .line 43
    goto :goto_2

    .line 44
    :cond_2
    move v2, p0

    .line 45
    :goto_2
    and-int/2addr v1, v2

    .line 46
    if-lez p4, :cond_3

    .line 47
    .line 48
    move p0, p8

    .line 49
    :cond_3
    and-int/2addr v1, p0

    .line 50
    if-gtz p1, :cond_4

    .line 51
    .line 52
    move p5, v0

    .line 53
    :cond_4
    if-gtz p2, :cond_5

    .line 54
    .line 55
    move p6, v0

    .line 56
    :cond_5
    or-int/2addr p5, p6

    .line 57
    if-gtz p3, :cond_6

    .line 58
    .line 59
    move p7, v0

    .line 60
    :cond_6
    or-int/2addr p5, p7

    .line 61
    if-gtz p4, :cond_7

    .line 62
    .line 63
    move p8, v0

    .line 64
    :cond_7
    or-int/2addr p5, p8

    .line 65
    if-ne v1, p5, :cond_8

    .line 66
    .line 67
    return v1

    .line 68
    :cond_8
    return v0
.end method

.method private final getEllipseIntersectionWithLine(DDDDDDDDLandroid/graphics/PointF;)V
    .locals 21

    .line 1
    move-object/from16 v0, p17

    .line 2
    .line 3
    add-double v1, p1, p5

    .line 4
    .line 5
    const-wide/high16 v3, 0x4000000000000000L    # 2.0

    .line 6
    .line 7
    div-double/2addr v1, v3

    .line 8
    add-double v5, p3, p7

    .line 9
    .line 10
    div-double/2addr v5, v3

    .line 11
    sub-double v7, p9, v1

    .line 12
    .line 13
    sub-double v9, p11, v5

    .line 14
    .line 15
    sub-double v11, p13, v1

    .line 16
    .line 17
    sub-double v13, p15, v5

    .line 18
    .line 19
    sub-double v15, p5, p1

    .line 20
    .line 21
    invoke-static/range {v15 .. v16}, Ljava/lang/Math;->abs(D)D

    .line 22
    .line 23
    .line 24
    move-result-wide v15

    .line 25
    div-double/2addr v15, v3

    .line 26
    sub-double v17, p7, p3

    .line 27
    .line 28
    invoke-static/range {v17 .. v18}, Ljava/lang/Math;->abs(D)D

    .line 29
    .line 30
    .line 31
    move-result-wide v17

    .line 32
    div-double v17, v17, v3

    .line 33
    .line 34
    sub-double/2addr v13, v9

    .line 35
    sub-double/2addr v11, v7

    .line 36
    div-double/2addr v13, v11

    .line 37
    mul-double/2addr v7, v13

    .line 38
    sub-double/2addr v9, v7

    .line 39
    mul-double v17, v17, v17

    .line 40
    .line 41
    mul-double v7, v15, v15

    .line 42
    .line 43
    mul-double v11, v7, v13

    .line 44
    .line 45
    mul-double/2addr v11, v13

    .line 46
    add-double v11, v11, v17

    .line 47
    .line 48
    mul-double v19, v3, v15

    .line 49
    .line 50
    mul-double v19, v19, v15

    .line 51
    .line 52
    mul-double v19, v19, v9

    .line 53
    .line 54
    move-wide v15, v3

    .line 55
    mul-double v3, v19, v13

    .line 56
    .line 57
    mul-double v19, v9, v9

    .line 58
    .line 59
    sub-double v19, v19, v17

    .line 60
    .line 61
    mul-double v7, v7, v19

    .line 62
    .line 63
    neg-double v7, v7

    .line 64
    div-double/2addr v7, v11

    .line 65
    mul-double/2addr v11, v15

    .line 66
    move-wide/from16 v17, v1

    .line 67
    .line 68
    div-double v1, v3, v11

    .line 69
    .line 70
    move-wide/from16 v19, v5

    .line 71
    .line 72
    move-wide v5, v15

    .line 73
    invoke-static {v1, v2, v5, v6}, Ljava/lang/Math;->pow(DD)D

    .line 74
    .line 75
    .line 76
    move-result-wide v1

    .line 77
    add-double/2addr v1, v7

    .line 78
    invoke-static {v1, v2}, Ljava/lang/Math;->sqrt(D)D

    .line 79
    .line 80
    .line 81
    move-result-wide v1

    .line 82
    neg-double v3, v3

    .line 83
    div-double/2addr v3, v11

    .line 84
    sub-double/2addr v3, v1

    .line 85
    mul-double/2addr v13, v3

    .line 86
    add-double/2addr v13, v9

    .line 87
    add-double v3, v3, v17

    .line 88
    .line 89
    add-double v13, v13, v19

    .line 90
    .line 91
    invoke-static {v3, v4}, Ljava/lang/Double;->isNaN(D)Z

    .line 92
    .line 93
    .line 94
    move-result v1

    .line 95
    if-nez v1, :cond_0

    .line 96
    .line 97
    invoke-static {v13, v14}, Ljava/lang/Double;->isNaN(D)Z

    .line 98
    .line 99
    .line 100
    move-result v1

    .line 101
    if-nez v1, :cond_0

    .line 102
    .line 103
    double-to-float v1, v3

    .line 104
    iput v1, v0, Landroid/graphics/PointF;->x:F

    .line 105
    .line 106
    double-to-float v1, v13

    .line 107
    iput v1, v0, Landroid/graphics/PointF;->y:F

    .line 108
    .line 109
    :cond_0
    return-void
.end method

.method private final getFullBorderWidth()F
    .locals 1

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderWidth:Lcom/facebook/react/uimanager/Spacing;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    const/16 v0, 0x8

    .line 6
    .line 7
    invoke-virtual {p0, v0}, Lcom/facebook/react/uimanager/Spacing;->getRaw(I)F

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    goto :goto_0

    .line 12
    :cond_0
    const/high16 p0, 0x7fc00000    # Float.NaN

    .line 13
    .line 14
    :goto_0
    invoke-static {p0}, Ljava/lang/Float;->isNaN(F)Z

    .line 15
    .line 16
    .line 17
    move-result v0

    .line 18
    if-nez v0, :cond_1

    .line 19
    .line 20
    return p0

    .line 21
    :cond_1
    const/4 p0, 0x0

    .line 22
    return p0
.end method

.method private final getInnerBorderRadius(FF)F
    .locals 0

    .line 1
    sub-float/2addr p1, p2

    .line 2
    const/4 p0, 0x0

    .line 3
    cmpg-float p2, p1, p0

    .line 4
    .line 5
    if-gez p2, :cond_0

    .line 6
    .line 7
    return p0

    .line 8
    :cond_0
    return p1
.end method

.method private final getPathEffect(Lcom/facebook/react/uimanager/style/BorderStyle;F)Landroid/graphics/PathEffect;
    .locals 6

    .line 1
    sget-object p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 4
    .line 5
    .line 6
    move-result p1

    .line 7
    aget p0, p0, p1

    .line 8
    .line 9
    const/4 p1, 0x0

    .line 10
    const/4 v0, 0x1

    .line 11
    if-eq p0, v0, :cond_2

    .line 12
    .line 13
    const/4 v1, 0x0

    .line 14
    const/4 v2, 0x4

    .line 15
    const/4 v3, 0x3

    .line 16
    const/4 v4, 0x2

    .line 17
    const/4 v5, 0x0

    .line 18
    if-eq p0, v4, :cond_1

    .line 19
    .line 20
    if-ne p0, v3, :cond_0

    .line 21
    .line 22
    new-instance p0, Landroid/graphics/DashPathEffect;

    .line 23
    .line 24
    new-array p1, v2, [F

    .line 25
    .line 26
    aput p2, p1, v1

    .line 27
    .line 28
    aput p2, p1, v0

    .line 29
    .line 30
    aput p2, p1, v4

    .line 31
    .line 32
    aput p2, p1, v3

    .line 33
    .line 34
    invoke-direct {p0, p1, v5}, Landroid/graphics/DashPathEffect;-><init>([FF)V

    .line 35
    .line 36
    .line 37
    return-object p0

    .line 38
    :cond_0
    invoke-static {}, Lw41;->a()V

    .line 39
    .line 40
    .line 41
    return-object p1

    .line 42
    :cond_1
    new-instance p0, Landroid/graphics/DashPathEffect;

    .line 43
    .line 44
    const/high16 p1, 0x40400000    # 3.0f

    .line 45
    .line 46
    mul-float/2addr p2, p1

    .line 47
    new-array p1, v2, [F

    .line 48
    .line 49
    aput p2, p1, v1

    .line 50
    .line 51
    aput p2, p1, v0

    .line 52
    .line 53
    aput p2, p1, v4

    .line 54
    .line 55
    aput p2, p1, v3

    .line 56
    .line 57
    invoke-direct {p0, p1, v5}, Landroid/graphics/DashPathEffect;-><init>([FF)V

    .line 58
    .line 59
    .line 60
    return-object p0

    .line 61
    :cond_2
    return-object p1
.end method

.method private final invalidatingAndPathChange(Ljava/lang/Object;)Lza2;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<T:",
            "Ljava/lang/Object;",
            ">(TT;)",
            "Lza2;"
        }
    .end annotation

    .line 1
    new-instance v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable$invalidatingAndPathChange$1;

    .line 2
    .line 3
    invoke-direct {v0, p1, p0}, Lcom/facebook/react/uimanager/drawable/BorderDrawable$invalidatingAndPathChange$1;-><init>(Ljava/lang/Object;Lcom/facebook/react/uimanager/drawable/BorderDrawable;)V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method private final multiplyColorAlpha(II)I
    .locals 1

    .line 1
    const/16 p0, 0xff

    .line 2
    .line 3
    if-ne p2, p0, :cond_0

    .line 4
    .line 5
    return p1

    .line 6
    :cond_0
    const p0, 0xffffff

    .line 7
    .line 8
    .line 9
    if-nez p2, :cond_1

    .line 10
    .line 11
    and-int/2addr p1, p0

    .line 12
    return p1

    .line 13
    :cond_1
    shr-int/lit8 v0, p2, 0x7

    .line 14
    .line 15
    add-int/2addr p2, v0

    .line 16
    ushr-int/lit8 v0, p1, 0x18

    .line 17
    .line 18
    shr-int/lit8 p2, p2, 0x7

    .line 19
    .line 20
    mul-int/2addr v0, p2

    .line 21
    shr-int/lit8 v0, v0, 0x8

    .line 22
    .line 23
    shl-int/lit8 v0, v0, 0x18

    .line 24
    .line 25
    and-int/2addr p1, p0

    .line 26
    or-int/2addr v0, p1

    .line 27
    return v0
.end method

.method private final updatePath()V
    .locals 44

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-boolean v1, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->needUpdatePath:Z

    .line 4
    .line 5
    if-eqz v1, :cond_31

    .line 6
    .line 7
    const/4 v1, 0x0

    .line 8
    iput-boolean v1, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->needUpdatePath:Z

    .line 9
    .line 10
    iget-object v2, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->innerClipPathForBorderRadius:Landroid/graphics/Path;

    .line 11
    .line 12
    if-nez v2, :cond_0

    .line 13
    .line 14
    new-instance v2, Landroid/graphics/Path;

    .line 15
    .line 16
    invoke-direct {v2}, Landroid/graphics/Path;-><init>()V

    .line 17
    .line 18
    .line 19
    :cond_0
    iput-object v2, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->innerClipPathForBorderRadius:Landroid/graphics/Path;

    .line 20
    .line 21
    iget-object v2, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->outerClipPathForBorderRadius:Landroid/graphics/Path;

    .line 22
    .line 23
    if-nez v2, :cond_1

    .line 24
    .line 25
    new-instance v2, Landroid/graphics/Path;

    .line 26
    .line 27
    invoke-direct {v2}, Landroid/graphics/Path;-><init>()V

    .line 28
    .line 29
    .line 30
    :cond_1
    iput-object v2, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->outerClipPathForBorderRadius:Landroid/graphics/Path;

    .line 31
    .line 32
    new-instance v2, Landroid/graphics/Path;

    .line 33
    .line 34
    invoke-direct {v2}, Landroid/graphics/Path;-><init>()V

    .line 35
    .line 36
    .line 37
    iput-object v2, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->pathForOutline:Landroid/graphics/Path;

    .line 38
    .line 39
    iget-object v2, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->innerClipTempRectForBorderRadius:Landroid/graphics/RectF;

    .line 40
    .line 41
    if-nez v2, :cond_2

    .line 42
    .line 43
    new-instance v2, Landroid/graphics/RectF;

    .line 44
    .line 45
    invoke-direct {v2}, Landroid/graphics/RectF;-><init>()V

    .line 46
    .line 47
    .line 48
    :cond_2
    iput-object v2, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->innerClipTempRectForBorderRadius:Landroid/graphics/RectF;

    .line 49
    .line 50
    iget-object v2, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->outerClipTempRectForBorderRadius:Landroid/graphics/RectF;

    .line 51
    .line 52
    if-nez v2, :cond_3

    .line 53
    .line 54
    new-instance v2, Landroid/graphics/RectF;

    .line 55
    .line 56
    invoke-direct {v2}, Landroid/graphics/RectF;-><init>()V

    .line 57
    .line 58
    .line 59
    :cond_3
    iput-object v2, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->outerClipTempRectForBorderRadius:Landroid/graphics/RectF;

    .line 60
    .line 61
    iget-object v2, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->tempRectForCenterDrawPath:Landroid/graphics/RectF;

    .line 62
    .line 63
    if-nez v2, :cond_4

    .line 64
    .line 65
    new-instance v2, Landroid/graphics/RectF;

    .line 66
    .line 67
    invoke-direct {v2}, Landroid/graphics/RectF;-><init>()V

    .line 68
    .line 69
    .line 70
    :cond_4
    iput-object v2, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->tempRectForCenterDrawPath:Landroid/graphics/RectF;

    .line 71
    .line 72
    iget-object v2, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->innerClipPathForBorderRadius:Landroid/graphics/Path;

    .line 73
    .line 74
    if-eqz v2, :cond_5

    .line 75
    .line 76
    invoke-virtual {v2}, Landroid/graphics/Path;->reset()V

    .line 77
    .line 78
    .line 79
    :cond_5
    iget-object v2, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->outerClipPathForBorderRadius:Landroid/graphics/Path;

    .line 80
    .line 81
    if-eqz v2, :cond_6

    .line 82
    .line 83
    invoke-virtual {v2}, Landroid/graphics/Path;->reset()V

    .line 84
    .line 85
    .line 86
    :cond_6
    iget-object v2, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->innerClipTempRectForBorderRadius:Landroid/graphics/RectF;

    .line 87
    .line 88
    if-eqz v2, :cond_7

    .line 89
    .line 90
    invoke-virtual {v0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 91
    .line 92
    .line 93
    move-result-object v3

    .line 94
    invoke-virtual {v2, v3}, Landroid/graphics/RectF;->set(Landroid/graphics/Rect;)V

    .line 95
    .line 96
    .line 97
    :cond_7
    iget-object v2, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->outerClipTempRectForBorderRadius:Landroid/graphics/RectF;

    .line 98
    .line 99
    if-eqz v2, :cond_8

    .line 100
    .line 101
    invoke-virtual {v0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 102
    .line 103
    .line 104
    move-result-object v3

    .line 105
    invoke-virtual {v2, v3}, Landroid/graphics/RectF;->set(Landroid/graphics/Rect;)V

    .line 106
    .line 107
    .line 108
    :cond_8
    iget-object v2, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->tempRectForCenterDrawPath:Landroid/graphics/RectF;

    .line 109
    .line 110
    if-eqz v2, :cond_9

    .line 111
    .line 112
    invoke-virtual {v0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 113
    .line 114
    .line 115
    move-result-object v3

    .line 116
    invoke-virtual {v2, v3}, Landroid/graphics/RectF;->set(Landroid/graphics/Rect;)V

    .line 117
    .line 118
    .line 119
    :cond_9
    invoke-direct {v0}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computeBorderInsets()Landroid/graphics/RectF;

    .line 120
    .line 121
    .line 122
    move-result-object v2

    .line 123
    iget-object v3, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderColors:Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 124
    .line 125
    invoke-virtual {v3}, Lcom/facebook/react/uimanager/style/ColorEdges;->getLeft()I

    .line 126
    .line 127
    .line 128
    move-result v3

    .line 129
    invoke-static {v3}, Landroid/graphics/Color;->alpha(I)I

    .line 130
    .line 131
    .line 132
    move-result v3

    .line 133
    const/4 v4, 0x0

    .line 134
    if-nez v3, :cond_a

    .line 135
    .line 136
    iget-object v3, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderColors:Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 137
    .line 138
    invoke-virtual {v3}, Lcom/facebook/react/uimanager/style/ColorEdges;->getTop()I

    .line 139
    .line 140
    .line 141
    move-result v3

    .line 142
    invoke-static {v3}, Landroid/graphics/Color;->alpha(I)I

    .line 143
    .line 144
    .line 145
    move-result v3

    .line 146
    if-nez v3, :cond_a

    .line 147
    .line 148
    iget-object v3, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderColors:Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 149
    .line 150
    invoke-virtual {v3}, Lcom/facebook/react/uimanager/style/ColorEdges;->getRight()I

    .line 151
    .line 152
    .line 153
    move-result v3

    .line 154
    invoke-static {v3}, Landroid/graphics/Color;->alpha(I)I

    .line 155
    .line 156
    .line 157
    move-result v3

    .line 158
    if-nez v3, :cond_a

    .line 159
    .line 160
    iget-object v3, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderColors:Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 161
    .line 162
    invoke-virtual {v3}, Lcom/facebook/react/uimanager/style/ColorEdges;->getBottom()I

    .line 163
    .line 164
    .line 165
    move-result v3

    .line 166
    invoke-static {v3}, Landroid/graphics/Color;->alpha(I)I

    .line 167
    .line 168
    .line 169
    move-result v3

    .line 170
    if-eqz v3, :cond_12

    .line 171
    .line 172
    :cond_a
    iget-object v3, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->innerClipTempRectForBorderRadius:Landroid/graphics/RectF;

    .line 173
    .line 174
    if-eqz v3, :cond_c

    .line 175
    .line 176
    if-eqz v3, :cond_b

    .line 177
    .line 178
    iget v5, v3, Landroid/graphics/RectF;->top:F

    .line 179
    .line 180
    iget v6, v2, Landroid/graphics/RectF;->top:F

    .line 181
    .line 182
    add-float/2addr v5, v6

    .line 183
    goto :goto_0

    .line 184
    :cond_b
    move v5, v4

    .line 185
    :goto_0
    iput v5, v3, Landroid/graphics/RectF;->top:F

    .line 186
    .line 187
    :cond_c
    if-eqz v3, :cond_e

    .line 188
    .line 189
    if-eqz v3, :cond_d

    .line 190
    .line 191
    iget v5, v3, Landroid/graphics/RectF;->bottom:F

    .line 192
    .line 193
    iget v6, v2, Landroid/graphics/RectF;->bottom:F

    .line 194
    .line 195
    sub-float/2addr v5, v6

    .line 196
    goto :goto_1

    .line 197
    :cond_d
    move v5, v4

    .line 198
    :goto_1
    iput v5, v3, Landroid/graphics/RectF;->bottom:F

    .line 199
    .line 200
    :cond_e
    if-eqz v3, :cond_10

    .line 201
    .line 202
    if-eqz v3, :cond_f

    .line 203
    .line 204
    iget v5, v3, Landroid/graphics/RectF;->left:F

    .line 205
    .line 206
    iget v6, v2, Landroid/graphics/RectF;->left:F

    .line 207
    .line 208
    add-float/2addr v5, v6

    .line 209
    goto :goto_2

    .line 210
    :cond_f
    move v5, v4

    .line 211
    :goto_2
    iput v5, v3, Landroid/graphics/RectF;->left:F

    .line 212
    .line 213
    :cond_10
    if-eqz v3, :cond_12

    .line 214
    .line 215
    if-eqz v3, :cond_11

    .line 216
    .line 217
    iget v5, v3, Landroid/graphics/RectF;->right:F

    .line 218
    .line 219
    iget v6, v2, Landroid/graphics/RectF;->right:F

    .line 220
    .line 221
    sub-float/2addr v5, v6

    .line 222
    goto :goto_3

    .line 223
    :cond_11
    move v5, v4

    .line 224
    :goto_3
    iput v5, v3, Landroid/graphics/RectF;->right:F

    .line 225
    .line 226
    :cond_12
    iget-object v3, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->tempRectForCenterDrawPath:Landroid/graphics/RectF;

    .line 227
    .line 228
    const/high16 v5, 0x3f000000    # 0.5f

    .line 229
    .line 230
    if-eqz v3, :cond_14

    .line 231
    .line 232
    if-eqz v3, :cond_13

    .line 233
    .line 234
    iget v6, v3, Landroid/graphics/RectF;->top:F

    .line 235
    .line 236
    iget v7, v2, Landroid/graphics/RectF;->top:F

    .line 237
    .line 238
    mul-float/2addr v7, v5

    .line 239
    add-float/2addr v7, v6

    .line 240
    goto :goto_4

    .line 241
    :cond_13
    move v7, v4

    .line 242
    :goto_4
    iput v7, v3, Landroid/graphics/RectF;->top:F

    .line 243
    .line 244
    :cond_14
    if-eqz v3, :cond_16

    .line 245
    .line 246
    if-eqz v3, :cond_15

    .line 247
    .line 248
    iget v6, v3, Landroid/graphics/RectF;->bottom:F

    .line 249
    .line 250
    iget v7, v2, Landroid/graphics/RectF;->bottom:F

    .line 251
    .line 252
    mul-float/2addr v7, v5

    .line 253
    sub-float/2addr v6, v7

    .line 254
    goto :goto_5

    .line 255
    :cond_15
    move v6, v4

    .line 256
    :goto_5
    iput v6, v3, Landroid/graphics/RectF;->bottom:F

    .line 257
    .line 258
    :cond_16
    if-eqz v3, :cond_18

    .line 259
    .line 260
    if-eqz v3, :cond_17

    .line 261
    .line 262
    iget v6, v3, Landroid/graphics/RectF;->left:F

    .line 263
    .line 264
    iget v7, v2, Landroid/graphics/RectF;->left:F

    .line 265
    .line 266
    mul-float/2addr v7, v5

    .line 267
    add-float/2addr v7, v6

    .line 268
    goto :goto_6

    .line 269
    :cond_17
    move v7, v4

    .line 270
    :goto_6
    iput v7, v3, Landroid/graphics/RectF;->left:F

    .line 271
    .line 272
    :cond_18
    if-eqz v3, :cond_1a

    .line 273
    .line 274
    if-eqz v3, :cond_19

    .line 275
    .line 276
    iget v6, v3, Landroid/graphics/RectF;->right:F

    .line 277
    .line 278
    iget v7, v2, Landroid/graphics/RectF;->right:F

    .line 279
    .line 280
    mul-float/2addr v7, v5

    .line 281
    sub-float/2addr v6, v7

    .line 282
    goto :goto_7

    .line 283
    :cond_19
    move v6, v4

    .line 284
    :goto_7
    iput v6, v3, Landroid/graphics/RectF;->right:F

    .line 285
    .line 286
    :cond_1a
    iget-object v3, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

    .line 287
    .line 288
    if-eqz v3, :cond_1d

    .line 289
    .line 290
    invoke-virtual {v0}, Landroid/graphics/drawable/Drawable;->getLayoutDirection()I

    .line 291
    .line 292
    .line 293
    move-result v6

    .line 294
    iget-object v7, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->context:Landroid/content/Context;

    .line 295
    .line 296
    iget-object v8, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->outerClipTempRectForBorderRadius:Landroid/graphics/RectF;

    .line 297
    .line 298
    if-eqz v8, :cond_1b

    .line 299
    .line 300
    invoke-virtual {v8}, Landroid/graphics/RectF;->width()F

    .line 301
    .line 302
    .line 303
    move-result v8

    .line 304
    sget-object v9, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 305
    .line 306
    invoke-virtual {v9, v8}, Lcom/facebook/react/uimanager/PixelUtil;->pxToDp(F)F

    .line 307
    .line 308
    .line 309
    move-result v8

    .line 310
    goto :goto_8

    .line 311
    :cond_1b
    move v8, v4

    .line 312
    :goto_8
    iget-object v9, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->outerClipTempRectForBorderRadius:Landroid/graphics/RectF;

    .line 313
    .line 314
    if-eqz v9, :cond_1c

    .line 315
    .line 316
    invoke-virtual {v9}, Landroid/graphics/RectF;->height()F

    .line 317
    .line 318
    .line 319
    move-result v9

    .line 320
    sget-object v10, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 321
    .line 322
    invoke-virtual {v10, v9}, Lcom/facebook/react/uimanager/PixelUtil;->pxToDp(F)F

    .line 323
    .line 324
    .line 325
    move-result v9

    .line 326
    goto :goto_9

    .line 327
    :cond_1c
    move v9, v4

    .line 328
    :goto_9
    invoke-virtual {v3, v6, v7, v8, v9}, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->resolve(ILandroid/content/Context;FF)Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 329
    .line 330
    .line 331
    move-result-object v3

    .line 332
    goto :goto_a

    .line 333
    :cond_1d
    const/4 v3, 0x0

    .line 334
    :goto_a
    iput-object v3, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderRadius:Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 335
    .line 336
    if-eqz v3, :cond_1e

    .line 337
    .line 338
    invoke-virtual {v3}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 339
    .line 340
    .line 341
    move-result-object v3

    .line 342
    if-eqz v3, :cond_1e

    .line 343
    .line 344
    invoke-virtual {v3}, Lcom/facebook/react/uimanager/style/CornerRadii;->toPixelFromDIP()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 345
    .line 346
    .line 347
    move-result-object v3

    .line 348
    if-nez v3, :cond_1f

    .line 349
    .line 350
    :cond_1e
    new-instance v3, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 351
    .line 352
    invoke-direct {v3, v4, v4}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(FF)V

    .line 353
    .line 354
    .line 355
    :cond_1f
    iget-object v6, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderRadius:Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 356
    .line 357
    if-eqz v6, :cond_20

    .line 358
    .line 359
    invoke-virtual {v6}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getTopRight()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 360
    .line 361
    .line 362
    move-result-object v6

    .line 363
    if-eqz v6, :cond_20

    .line 364
    .line 365
    invoke-virtual {v6}, Lcom/facebook/react/uimanager/style/CornerRadii;->toPixelFromDIP()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 366
    .line 367
    .line 368
    move-result-object v6

    .line 369
    if-nez v6, :cond_21

    .line 370
    .line 371
    :cond_20
    new-instance v6, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 372
    .line 373
    invoke-direct {v6, v4, v4}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(FF)V

    .line 374
    .line 375
    .line 376
    :cond_21
    iget-object v7, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderRadius:Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 377
    .line 378
    if-eqz v7, :cond_22

    .line 379
    .line 380
    invoke-virtual {v7}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getBottomLeft()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 381
    .line 382
    .line 383
    move-result-object v7

    .line 384
    if-eqz v7, :cond_22

    .line 385
    .line 386
    invoke-virtual {v7}, Lcom/facebook/react/uimanager/style/CornerRadii;->toPixelFromDIP()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 387
    .line 388
    .line 389
    move-result-object v7

    .line 390
    if-nez v7, :cond_23

    .line 391
    .line 392
    :cond_22
    new-instance v7, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 393
    .line 394
    invoke-direct {v7, v4, v4}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(FF)V

    .line 395
    .line 396
    .line 397
    :cond_23
    iget-object v8, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderRadius:Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 398
    .line 399
    if-eqz v8, :cond_24

    .line 400
    .line 401
    invoke-virtual {v8}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->getBottomRight()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 402
    .line 403
    .line 404
    move-result-object v8

    .line 405
    if-eqz v8, :cond_24

    .line 406
    .line 407
    invoke-virtual {v8}, Lcom/facebook/react/uimanager/style/CornerRadii;->toPixelFromDIP()Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 408
    .line 409
    .line 410
    move-result-object v8

    .line 411
    if-nez v8, :cond_25

    .line 412
    .line 413
    :cond_24
    new-instance v8, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 414
    .line 415
    invoke-direct {v8, v4, v4}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(FF)V

    .line 416
    .line 417
    .line 418
    :cond_25
    invoke-virtual {v3}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 419
    .line 420
    .line 421
    move-result v9

    .line 422
    iget v10, v2, Landroid/graphics/RectF;->left:F

    .line 423
    .line 424
    invoke-direct {v0, v9, v10}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->getInnerBorderRadius(FF)F

    .line 425
    .line 426
    .line 427
    move-result v9

    .line 428
    invoke-virtual {v3}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 429
    .line 430
    .line 431
    move-result v10

    .line 432
    iget v11, v2, Landroid/graphics/RectF;->top:F

    .line 433
    .line 434
    invoke-direct {v0, v10, v11}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->getInnerBorderRadius(FF)F

    .line 435
    .line 436
    .line 437
    move-result v10

    .line 438
    invoke-virtual {v6}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 439
    .line 440
    .line 441
    move-result v11

    .line 442
    iget v12, v2, Landroid/graphics/RectF;->right:F

    .line 443
    .line 444
    invoke-direct {v0, v11, v12}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->getInnerBorderRadius(FF)F

    .line 445
    .line 446
    .line 447
    move-result v18

    .line 448
    invoke-virtual {v6}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 449
    .line 450
    .line 451
    move-result v11

    .line 452
    iget v12, v2, Landroid/graphics/RectF;->top:F

    .line 453
    .line 454
    invoke-direct {v0, v11, v12}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->getInnerBorderRadius(FF)F

    .line 455
    .line 456
    .line 457
    move-result v19

    .line 458
    invoke-virtual {v8}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 459
    .line 460
    .line 461
    move-result v11

    .line 462
    iget v12, v2, Landroid/graphics/RectF;->right:F

    .line 463
    .line 464
    invoke-direct {v0, v11, v12}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->getInnerBorderRadius(FF)F

    .line 465
    .line 466
    .line 467
    move-result v20

    .line 468
    invoke-virtual {v8}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 469
    .line 470
    .line 471
    move-result v11

    .line 472
    iget v12, v2, Landroid/graphics/RectF;->bottom:F

    .line 473
    .line 474
    invoke-direct {v0, v11, v12}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->getInnerBorderRadius(FF)F

    .line 475
    .line 476
    .line 477
    move-result v21

    .line 478
    invoke-virtual {v7}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 479
    .line 480
    .line 481
    move-result v11

    .line 482
    iget v12, v2, Landroid/graphics/RectF;->left:F

    .line 483
    .line 484
    invoke-direct {v0, v11, v12}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->getInnerBorderRadius(FF)F

    .line 485
    .line 486
    .line 487
    move-result v22

    .line 488
    invoke-virtual {v7}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 489
    .line 490
    .line 491
    move-result v11

    .line 492
    iget v12, v2, Landroid/graphics/RectF;->bottom:F

    .line 493
    .line 494
    invoke-direct {v0, v11, v12}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->getInnerBorderRadius(FF)F

    .line 495
    .line 496
    .line 497
    move-result v23

    .line 498
    iget-object v11, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->innerClipTempRectForBorderRadius:Landroid/graphics/RectF;

    .line 499
    .line 500
    const/4 v13, 0x6

    .line 501
    const/4 v14, 0x5

    .line 502
    const/4 v15, 0x4

    .line 503
    const/16 v16, 0x3

    .line 504
    .line 505
    const/16 v17, 0x2

    .line 506
    .line 507
    move/from16 v24, v1

    .line 508
    .line 509
    const/4 v1, 0x1

    .line 510
    const/16 v4, 0x8

    .line 511
    .line 512
    move/from16 v26, v5

    .line 513
    .line 514
    if-eqz v11, :cond_26

    .line 515
    .line 516
    iget-object v5, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->innerClipPathForBorderRadius:Landroid/graphics/Path;

    .line 517
    .line 518
    if-eqz v5, :cond_26

    .line 519
    .line 520
    const/16 v27, 0x7

    .line 521
    .line 522
    new-array v12, v4, [F

    .line 523
    .line 524
    aput v9, v12, v24

    .line 525
    .line 526
    aput v10, v12, v1

    .line 527
    .line 528
    aput v18, v12, v17

    .line 529
    .line 530
    aput v19, v12, v16

    .line 531
    .line 532
    aput v20, v12, v15

    .line 533
    .line 534
    aput v21, v12, v14

    .line 535
    .line 536
    aput v22, v12, v13

    .line 537
    .line 538
    aput v23, v12, v27

    .line 539
    .line 540
    move/from16 v28, v13

    .line 541
    .line 542
    sget-object v13, Landroid/graphics/Path$Direction;->CW:Landroid/graphics/Path$Direction;

    .line 543
    .line 544
    invoke-virtual {v5, v11, v12, v13}, Landroid/graphics/Path;->addRoundRect(Landroid/graphics/RectF;[FLandroid/graphics/Path$Direction;)V

    .line 545
    .line 546
    .line 547
    goto :goto_b

    .line 548
    :cond_26
    move/from16 v28, v13

    .line 549
    .line 550
    const/16 v27, 0x7

    .line 551
    .line 552
    :goto_b
    iget-object v5, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->outerClipTempRectForBorderRadius:Landroid/graphics/RectF;

    .line 553
    .line 554
    if-eqz v5, :cond_27

    .line 555
    .line 556
    iget-object v11, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->outerClipPathForBorderRadius:Landroid/graphics/Path;

    .line 557
    .line 558
    if-eqz v11, :cond_27

    .line 559
    .line 560
    invoke-virtual {v3}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 561
    .line 562
    .line 563
    move-result v12

    .line 564
    invoke-virtual {v3}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 565
    .line 566
    .line 567
    move-result v13

    .line 568
    invoke-virtual {v6}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 569
    .line 570
    .line 571
    move-result v29

    .line 572
    invoke-virtual {v6}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 573
    .line 574
    .line 575
    move-result v30

    .line 576
    invoke-virtual {v8}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 577
    .line 578
    .line 579
    move-result v31

    .line 580
    invoke-virtual {v8}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 581
    .line 582
    .line 583
    move-result v32

    .line 584
    invoke-virtual {v7}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 585
    .line 586
    .line 587
    move-result v33

    .line 588
    invoke-virtual {v7}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 589
    .line 590
    .line 591
    move-result v34

    .line 592
    move/from16 v35, v14

    .line 593
    .line 594
    new-array v14, v4, [F

    .line 595
    .line 596
    aput v12, v14, v24

    .line 597
    .line 598
    aput v13, v14, v1

    .line 599
    .line 600
    aput v29, v14, v17

    .line 601
    .line 602
    aput v30, v14, v16

    .line 603
    .line 604
    aput v31, v14, v15

    .line 605
    .line 606
    aput v32, v14, v35

    .line 607
    .line 608
    aput v33, v14, v28

    .line 609
    .line 610
    aput v34, v14, v27

    .line 611
    .line 612
    sget-object v12, Landroid/graphics/Path$Direction;->CW:Landroid/graphics/Path$Direction;

    .line 613
    .line 614
    invoke-virtual {v11, v5, v14, v12}, Landroid/graphics/Path;->addRoundRect(Landroid/graphics/RectF;[FLandroid/graphics/Path$Direction;)V

    .line 615
    .line 616
    .line 617
    goto :goto_c

    .line 618
    :cond_27
    move/from16 v35, v14

    .line 619
    .line 620
    :goto_c
    iget-object v5, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderWidth:Lcom/facebook/react/uimanager/Spacing;

    .line 621
    .line 622
    const/high16 v29, 0x40000000    # 2.0f

    .line 623
    .line 624
    if-eqz v5, :cond_28

    .line 625
    .line 626
    invoke-virtual {v5, v4}, Lcom/facebook/react/uimanager/Spacing;->get(I)F

    .line 627
    .line 628
    .line 629
    move-result v5

    .line 630
    div-float v5, v5, v29

    .line 631
    .line 632
    goto :goto_d

    .line 633
    :cond_28
    const/4 v5, 0x0

    .line 634
    :goto_d
    iget-object v11, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->pathForOutline:Landroid/graphics/Path;

    .line 635
    .line 636
    if-eqz v11, :cond_29

    .line 637
    .line 638
    new-instance v12, Landroid/graphics/RectF;

    .line 639
    .line 640
    invoke-virtual {v0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 641
    .line 642
    .line 643
    move-result-object v13

    .line 644
    invoke-direct {v12, v13}, Landroid/graphics/RectF;-><init>(Landroid/graphics/Rect;)V

    .line 645
    .line 646
    .line 647
    invoke-virtual {v3}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 648
    .line 649
    .line 650
    move-result v13

    .line 651
    add-float/2addr v13, v5

    .line 652
    invoke-virtual {v3}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 653
    .line 654
    .line 655
    move-result v14

    .line 656
    add-float/2addr v14, v5

    .line 657
    invoke-virtual {v6}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 658
    .line 659
    .line 660
    move-result v25

    .line 661
    add-float v25, v25, v5

    .line 662
    .line 663
    invoke-virtual {v6}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 664
    .line 665
    .line 666
    move-result v30

    .line 667
    add-float v30, v30, v5

    .line 668
    .line 669
    invoke-virtual {v8}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 670
    .line 671
    .line 672
    move-result v31

    .line 673
    add-float v31, v31, v5

    .line 674
    .line 675
    invoke-virtual {v8}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 676
    .line 677
    .line 678
    move-result v32

    .line 679
    add-float v32, v32, v5

    .line 680
    .line 681
    invoke-virtual {v7}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 682
    .line 683
    .line 684
    move-result v33

    .line 685
    add-float v33, v33, v5

    .line 686
    .line 687
    invoke-virtual {v7}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 688
    .line 689
    .line 690
    move-result v34

    .line 691
    add-float v34, v34, v5

    .line 692
    .line 693
    new-array v5, v4, [F

    .line 694
    .line 695
    aput v13, v5, v24

    .line 696
    .line 697
    aput v14, v5, v1

    .line 698
    .line 699
    aput v25, v5, v17

    .line 700
    .line 701
    aput v30, v5, v16

    .line 702
    .line 703
    aput v31, v5, v15

    .line 704
    .line 705
    aput v32, v5, v35

    .line 706
    .line 707
    aput v33, v5, v28

    .line 708
    .line 709
    aput v34, v5, v27

    .line 710
    .line 711
    sget-object v13, Landroid/graphics/Path$Direction;->CW:Landroid/graphics/Path$Direction;

    .line 712
    .line 713
    invoke-virtual {v11, v12, v5, v13}, Landroid/graphics/Path;->addRoundRect(Landroid/graphics/RectF;[FLandroid/graphics/Path$Direction;)V

    .line 714
    .line 715
    .line 716
    :cond_29
    iget-object v5, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderRadius:Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 717
    .line 718
    if-eqz v5, :cond_2a

    .line 719
    .line 720
    invoke-virtual {v5}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->isUniform()Z

    .line 721
    .line 722
    .line 723
    move-result v5

    .line 724
    if-eq v5, v1, :cond_2c

    .line 725
    .line 726
    :cond_2a
    iget-object v5, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->centerDrawPath:Landroid/graphics/Path;

    .line 727
    .line 728
    if-nez v5, :cond_2b

    .line 729
    .line 730
    new-instance v5, Landroid/graphics/Path;

    .line 731
    .line 732
    invoke-direct {v5}, Landroid/graphics/Path;-><init>()V

    .line 733
    .line 734
    .line 735
    :cond_2b
    iput-object v5, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->centerDrawPath:Landroid/graphics/Path;

    .line 736
    .line 737
    invoke-virtual {v5}, Landroid/graphics/Path;->reset()V

    .line 738
    .line 739
    .line 740
    iget-object v5, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->tempRectForCenterDrawPath:Landroid/graphics/RectF;

    .line 741
    .line 742
    if-eqz v5, :cond_2c

    .line 743
    .line 744
    iget-object v11, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->centerDrawPath:Landroid/graphics/Path;

    .line 745
    .line 746
    if-eqz v11, :cond_2c

    .line 747
    .line 748
    invoke-virtual {v3}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 749
    .line 750
    .line 751
    move-result v12

    .line 752
    iget v13, v2, Landroid/graphics/RectF;->left:F

    .line 753
    .line 754
    mul-float v13, v13, v26

    .line 755
    .line 756
    sub-float/2addr v12, v13

    .line 757
    invoke-virtual {v3}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 758
    .line 759
    .line 760
    move-result v3

    .line 761
    iget v13, v2, Landroid/graphics/RectF;->top:F

    .line 762
    .line 763
    mul-float v13, v13, v26

    .line 764
    .line 765
    sub-float/2addr v3, v13

    .line 766
    invoke-virtual {v6}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 767
    .line 768
    .line 769
    move-result v13

    .line 770
    iget v14, v2, Landroid/graphics/RectF;->right:F

    .line 771
    .line 772
    mul-float v14, v14, v26

    .line 773
    .line 774
    sub-float/2addr v13, v14

    .line 775
    invoke-virtual {v6}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 776
    .line 777
    .line 778
    move-result v6

    .line 779
    iget v14, v2, Landroid/graphics/RectF;->top:F

    .line 780
    .line 781
    mul-float v14, v14, v26

    .line 782
    .line 783
    sub-float/2addr v6, v14

    .line 784
    invoke-virtual {v8}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 785
    .line 786
    .line 787
    move-result v14

    .line 788
    move/from16 v25, v1

    .line 789
    .line 790
    iget v1, v2, Landroid/graphics/RectF;->right:F

    .line 791
    .line 792
    mul-float v1, v1, v26

    .line 793
    .line 794
    sub-float/2addr v14, v1

    .line 795
    invoke-virtual {v8}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 796
    .line 797
    .line 798
    move-result v1

    .line 799
    iget v8, v2, Landroid/graphics/RectF;->bottom:F

    .line 800
    .line 801
    mul-float v8, v8, v26

    .line 802
    .line 803
    sub-float/2addr v1, v8

    .line 804
    invoke-virtual {v7}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 805
    .line 806
    .line 807
    move-result v8

    .line 808
    move/from16 v30, v15

    .line 809
    .line 810
    iget v15, v2, Landroid/graphics/RectF;->left:F

    .line 811
    .line 812
    mul-float v15, v15, v26

    .line 813
    .line 814
    sub-float/2addr v8, v15

    .line 815
    invoke-virtual {v7}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 816
    .line 817
    .line 818
    move-result v7

    .line 819
    iget v2, v2, Landroid/graphics/RectF;->bottom:F

    .line 820
    .line 821
    mul-float v2, v2, v26

    .line 822
    .line 823
    sub-float/2addr v7, v2

    .line 824
    new-array v2, v4, [F

    .line 825
    .line 826
    aput v12, v2, v24

    .line 827
    .line 828
    aput v3, v2, v25

    .line 829
    .line 830
    aput v13, v2, v17

    .line 831
    .line 832
    aput v6, v2, v16

    .line 833
    .line 834
    aput v14, v2, v30

    .line 835
    .line 836
    aput v1, v2, v35

    .line 837
    .line 838
    aput v8, v2, v28

    .line 839
    .line 840
    aput v7, v2, v27

    .line 841
    .line 842
    sget-object v1, Landroid/graphics/Path$Direction;->CW:Landroid/graphics/Path$Direction;

    .line 843
    .line 844
    invoke-virtual {v11, v5, v2, v1}, Landroid/graphics/Path;->addRoundRect(Landroid/graphics/RectF;[FLandroid/graphics/Path$Direction;)V

    .line 845
    .line 846
    .line 847
    :cond_2c
    iget-object v1, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->innerClipTempRectForBorderRadius:Landroid/graphics/RectF;

    .line 848
    .line 849
    iget-object v2, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->outerClipTempRectForBorderRadius:Landroid/graphics/RectF;

    .line 850
    .line 851
    if-eqz v1, :cond_31

    .line 852
    .line 853
    if-eqz v2, :cond_31

    .line 854
    .line 855
    iget-object v3, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->innerTopLeftCorner:Landroid/graphics/PointF;

    .line 856
    .line 857
    if-nez v3, :cond_2d

    .line 858
    .line 859
    new-instance v3, Landroid/graphics/PointF;

    .line 860
    .line 861
    invoke-direct {v3}, Landroid/graphics/PointF;-><init>()V

    .line 862
    .line 863
    .line 864
    :cond_2d
    iput-object v3, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->innerTopLeftCorner:Landroid/graphics/PointF;

    .line 865
    .line 866
    iget v4, v1, Landroid/graphics/RectF;->left:F

    .line 867
    .line 868
    iput v4, v3, Landroid/graphics/PointF;->x:F

    .line 869
    .line 870
    iget v4, v1, Landroid/graphics/RectF;->top:F

    .line 871
    .line 872
    iput v4, v3, Landroid/graphics/PointF;->y:F

    .line 873
    .line 874
    iget v4, v1, Landroid/graphics/RectF;->left:F

    .line 875
    .line 876
    float-to-double v5, v4

    .line 877
    iget v7, v1, Landroid/graphics/RectF;->top:F

    .line 878
    .line 879
    float-to-double v11, v7

    .line 880
    mul-float v9, v9, v29

    .line 881
    .line 882
    add-float/2addr v9, v4

    .line 883
    float-to-double v8, v9

    .line 884
    mul-float v10, v10, v29

    .line 885
    .line 886
    add-float/2addr v10, v7

    .line 887
    float-to-double v13, v10

    .line 888
    iget v10, v2, Landroid/graphics/RectF;->left:F

    .line 889
    .line 890
    move-object v15, v1

    .line 891
    float-to-double v0, v10

    .line 892
    iget v10, v2, Landroid/graphics/RectF;->top:F

    .line 893
    .line 894
    move-wide/from16 v16, v0

    .line 895
    .line 896
    float-to-double v0, v10

    .line 897
    move-wide/from16 v24, v0

    .line 898
    .line 899
    float-to-double v0, v4

    .line 900
    move-wide/from16 v26, v0

    .line 901
    .line 902
    float-to-double v0, v7

    .line 903
    move-object/from16 v37, v2

    .line 904
    .line 905
    move-object/from16 v36, v15

    .line 906
    .line 907
    move-wide/from16 v42, v0

    .line 908
    .line 909
    move-object/from16 v0, p0

    .line 910
    .line 911
    move-wide v1, v5

    .line 912
    move-wide v5, v8

    .line 913
    move-wide v7, v13

    .line 914
    move-wide/from16 v9, v16

    .line 915
    .line 916
    move-wide/from16 v13, v26

    .line 917
    .line 918
    move-wide/from16 v15, v42

    .line 919
    .line 920
    move-object/from16 v17, v3

    .line 921
    .line 922
    move-wide v3, v11

    .line 923
    move-wide/from16 v11, v24

    .line 924
    .line 925
    invoke-direct/range {v0 .. v17}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->getEllipseIntersectionWithLine(DDDDDDDDLandroid/graphics/PointF;)V

    .line 926
    .line 927
    .line 928
    iget-object v1, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->innerBottomLeftCorner:Landroid/graphics/PointF;

    .line 929
    .line 930
    if-nez v1, :cond_2e

    .line 931
    .line 932
    new-instance v1, Landroid/graphics/PointF;

    .line 933
    .line 934
    invoke-direct {v1}, Landroid/graphics/PointF;-><init>()V

    .line 935
    .line 936
    .line 937
    :cond_2e
    iput-object v1, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->innerBottomLeftCorner:Landroid/graphics/PointF;

    .line 938
    .line 939
    move-object/from16 v2, v36

    .line 940
    .line 941
    iget v3, v2, Landroid/graphics/RectF;->left:F

    .line 942
    .line 943
    iput v3, v1, Landroid/graphics/PointF;->x:F

    .line 944
    .line 945
    iget v3, v2, Landroid/graphics/RectF;->bottom:F

    .line 946
    .line 947
    iput v3, v1, Landroid/graphics/PointF;->y:F

    .line 948
    .line 949
    iget v3, v2, Landroid/graphics/RectF;->left:F

    .line 950
    .line 951
    float-to-double v4, v3

    .line 952
    iget v6, v2, Landroid/graphics/RectF;->bottom:F

    .line 953
    .line 954
    mul-float v23, v23, v29

    .line 955
    .line 956
    sub-float v7, v6, v23

    .line 957
    .line 958
    float-to-double v7, v7

    .line 959
    mul-float v22, v22, v29

    .line 960
    .line 961
    add-float v9, v22, v3

    .line 962
    .line 963
    float-to-double v9, v9

    .line 964
    move-wide v11, v7

    .line 965
    float-to-double v7, v6

    .line 966
    move-object/from16 v13, v37

    .line 967
    .line 968
    iget v14, v13, Landroid/graphics/RectF;->left:F

    .line 969
    .line 970
    float-to-double v14, v14

    .line 971
    iget v0, v13, Landroid/graphics/RectF;->bottom:F

    .line 972
    .line 973
    move-object/from16 v17, v1

    .line 974
    .line 975
    float-to-double v0, v0

    .line 976
    move-wide/from16 v22, v0

    .line 977
    .line 978
    float-to-double v0, v3

    .line 979
    move-wide/from16 v24, v0

    .line 980
    .line 981
    float-to-double v0, v6

    .line 982
    move-object/from16 v38, v2

    .line 983
    .line 984
    move-object/from16 v39, v13

    .line 985
    .line 986
    move-wide/from16 v42, v0

    .line 987
    .line 988
    move-object/from16 v0, p0

    .line 989
    .line 990
    move-wide v1, v4

    .line 991
    move-wide v5, v9

    .line 992
    move-wide v3, v11

    .line 993
    move-wide v9, v14

    .line 994
    move-wide/from16 v11, v22

    .line 995
    .line 996
    move-wide/from16 v13, v24

    .line 997
    .line 998
    move-wide/from16 v15, v42

    .line 999
    .line 1000
    invoke-direct/range {v0 .. v17}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->getEllipseIntersectionWithLine(DDDDDDDDLandroid/graphics/PointF;)V

    .line 1001
    .line 1002
    .line 1003
    iget-object v1, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->innerTopRightCorner:Landroid/graphics/PointF;

    .line 1004
    .line 1005
    if-nez v1, :cond_2f

    .line 1006
    .line 1007
    new-instance v1, Landroid/graphics/PointF;

    .line 1008
    .line 1009
    invoke-direct {v1}, Landroid/graphics/PointF;-><init>()V

    .line 1010
    .line 1011
    .line 1012
    :cond_2f
    iput-object v1, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->innerTopRightCorner:Landroid/graphics/PointF;

    .line 1013
    .line 1014
    move-object/from16 v2, v38

    .line 1015
    .line 1016
    iget v3, v2, Landroid/graphics/RectF;->right:F

    .line 1017
    .line 1018
    iput v3, v1, Landroid/graphics/PointF;->x:F

    .line 1019
    .line 1020
    iget v3, v2, Landroid/graphics/RectF;->top:F

    .line 1021
    .line 1022
    iput v3, v1, Landroid/graphics/PointF;->y:F

    .line 1023
    .line 1024
    iget v3, v2, Landroid/graphics/RectF;->right:F

    .line 1025
    .line 1026
    mul-float v18, v18, v29

    .line 1027
    .line 1028
    sub-float v4, v3, v18

    .line 1029
    .line 1030
    float-to-double v4, v4

    .line 1031
    iget v6, v2, Landroid/graphics/RectF;->top:F

    .line 1032
    .line 1033
    float-to-double v7, v6

    .line 1034
    float-to-double v9, v3

    .line 1035
    mul-float v19, v19, v29

    .line 1036
    .line 1037
    add-float v11, v19, v6

    .line 1038
    .line 1039
    float-to-double v11, v11

    .line 1040
    move-object/from16 v13, v39

    .line 1041
    .line 1042
    iget v14, v13, Landroid/graphics/RectF;->right:F

    .line 1043
    .line 1044
    float-to-double v14, v14

    .line 1045
    iget v0, v13, Landroid/graphics/RectF;->top:F

    .line 1046
    .line 1047
    move-object/from16 v17, v1

    .line 1048
    .line 1049
    float-to-double v0, v0

    .line 1050
    move-wide/from16 v18, v0

    .line 1051
    .line 1052
    float-to-double v0, v3

    .line 1053
    move-wide/from16 v22, v0

    .line 1054
    .line 1055
    float-to-double v0, v6

    .line 1056
    move-object/from16 v40, v2

    .line 1057
    .line 1058
    move-object/from16 v41, v13

    .line 1059
    .line 1060
    move-wide/from16 v42, v0

    .line 1061
    .line 1062
    move-object/from16 v0, p0

    .line 1063
    .line 1064
    move-wide v1, v4

    .line 1065
    move-wide v3, v7

    .line 1066
    move-wide v5, v9

    .line 1067
    move-wide v7, v11

    .line 1068
    move-wide v9, v14

    .line 1069
    move-wide/from16 v11, v18

    .line 1070
    .line 1071
    move-wide/from16 v13, v22

    .line 1072
    .line 1073
    move-wide/from16 v15, v42

    .line 1074
    .line 1075
    invoke-direct/range {v0 .. v17}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->getEllipseIntersectionWithLine(DDDDDDDDLandroid/graphics/PointF;)V

    .line 1076
    .line 1077
    .line 1078
    iget-object v1, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->innerBottomRightCorner:Landroid/graphics/PointF;

    .line 1079
    .line 1080
    if-nez v1, :cond_30

    .line 1081
    .line 1082
    new-instance v1, Landroid/graphics/PointF;

    .line 1083
    .line 1084
    invoke-direct {v1}, Landroid/graphics/PointF;-><init>()V

    .line 1085
    .line 1086
    .line 1087
    :cond_30
    iput-object v1, v0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->innerBottomRightCorner:Landroid/graphics/PointF;

    .line 1088
    .line 1089
    move-object/from16 v2, v40

    .line 1090
    .line 1091
    iget v3, v2, Landroid/graphics/RectF;->right:F

    .line 1092
    .line 1093
    iput v3, v1, Landroid/graphics/PointF;->x:F

    .line 1094
    .line 1095
    iget v3, v2, Landroid/graphics/RectF;->bottom:F

    .line 1096
    .line 1097
    iput v3, v1, Landroid/graphics/PointF;->y:F

    .line 1098
    .line 1099
    iget v3, v2, Landroid/graphics/RectF;->right:F

    .line 1100
    .line 1101
    mul-float v20, v20, v29

    .line 1102
    .line 1103
    sub-float v4, v3, v20

    .line 1104
    .line 1105
    float-to-double v4, v4

    .line 1106
    iget v2, v2, Landroid/graphics/RectF;->bottom:F

    .line 1107
    .line 1108
    mul-float v29, v29, v21

    .line 1109
    .line 1110
    sub-float v6, v2, v29

    .line 1111
    .line 1112
    float-to-double v6, v6

    .line 1113
    move-wide v9, v6

    .line 1114
    move-wide v7, v4

    .line 1115
    float-to-double v5, v3

    .line 1116
    move-wide v11, v7

    .line 1117
    float-to-double v7, v2

    .line 1118
    move-object/from16 v13, v41

    .line 1119
    .line 1120
    iget v4, v13, Landroid/graphics/RectF;->right:F

    .line 1121
    .line 1122
    float-to-double v14, v4

    .line 1123
    iget v4, v13, Landroid/graphics/RectF;->bottom:F

    .line 1124
    .line 1125
    move-object/from16 v17, v1

    .line 1126
    .line 1127
    float-to-double v0, v4

    .line 1128
    float-to-double v3, v3

    .line 1129
    move-wide/from16 v18, v0

    .line 1130
    .line 1131
    float-to-double v0, v2

    .line 1132
    move-wide/from16 v42, v14

    .line 1133
    .line 1134
    move-wide v13, v3

    .line 1135
    move-wide v3, v9

    .line 1136
    move-wide/from16 v9, v42

    .line 1137
    .line 1138
    move-wide v15, v0

    .line 1139
    move-wide v1, v11

    .line 1140
    move-wide/from16 v11, v18

    .line 1141
    .line 1142
    move-object/from16 v0, p0

    .line 1143
    .line 1144
    invoke-direct/range {v0 .. v17}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->getEllipseIntersectionWithLine(DDDDDDDDLandroid/graphics/PointF;)V

    .line 1145
    .line 1146
    .line 1147
    :cond_31
    return-void
.end method

.method private final updatePathEffect()V
    .locals 2

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->getBorderStyle()Lcom/facebook/react/uimanager/style/BorderStyle;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    invoke-direct {p0}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->getFullBorderWidth()F

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    invoke-direct {p0, v0, v1}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->getPathEffect(Lcom/facebook/react/uimanager/style/BorderStyle;F)Landroid/graphics/PathEffect;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    goto :goto_0

    .line 16
    :cond_0
    const/4 v0, 0x0

    .line 17
    :goto_0
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderPaint:Landroid/graphics/Paint;

    .line 18
    .line 19
    invoke-virtual {p0, v0}, Landroid/graphics/Paint;->setPathEffect(Landroid/graphics/PathEffect;)Landroid/graphics/PathEffect;

    .line 20
    .line 21
    .line 22
    return-void
.end method

.method private final updatePathEffect(I)V
    .locals 1

    .line 23
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->getBorderStyle()Lcom/facebook/react/uimanager/style/BorderStyle;

    move-result-object v0

    if-eqz v0, :cond_0

    int-to-float p1, p1

    invoke-direct {p0, v0, p1}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->getPathEffect(Lcom/facebook/react/uimanager/style/BorderStyle;F)Landroid/graphics/PathEffect;

    move-result-object p1

    goto :goto_0

    :cond_0
    const/4 p1, 0x0

    .line 24
    :goto_0
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderPaint:Landroid/graphics/Paint;

    invoke-virtual {p0, p1}, Landroid/graphics/Paint;->setPathEffect(Landroid/graphics/PathEffect;)Landroid/graphics/PathEffect;

    return-void
.end method


# virtual methods
.method public draw(Landroid/graphics/Canvas;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->updatePathEffect()V

    .line 5
    .line 6
    .line 7
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderColors:[Ljava/lang/Integer;

    .line 8
    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getLayoutDirection()I

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    iget-object v2, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->context:Landroid/content/Context;

    .line 16
    .line 17
    invoke-static {v0, v1, v2}, Lcom/facebook/react/uimanager/style/BorderColors;->resolve-impl([Ljava/lang/Integer;ILandroid/content/Context;)Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    if-nez v0, :cond_1

    .line 22
    .line 23
    :cond_0
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderColors:Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 24
    .line 25
    :cond_1
    iput-object v0, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderColors:Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 26
    .line 27
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

    .line 28
    .line 29
    if-eqz v0, :cond_2

    .line 30
    .line 31
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->hasRoundedBorders()Z

    .line 32
    .line 33
    .line 34
    move-result v0

    .line 35
    const/4 v1, 0x1

    .line 36
    if-ne v0, v1, :cond_2

    .line 37
    .line 38
    invoke-direct {p0, p1}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->drawRoundedBorders(Landroid/graphics/Canvas;)V

    .line 39
    .line 40
    .line 41
    return-void

    .line 42
    :cond_2
    invoke-direct {p0, p1}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->drawRectangularBorders(Landroid/graphics/Canvas;)V

    .line 43
    .line 44
    .line 45
    return-void
.end method

.method public final getBorderColor(Lcom/facebook/react/uimanager/style/LogicalEdge;)I
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderColors:[Ljava/lang/Integer;

    .line 5
    .line 6
    if-eqz p0, :cond_0

    .line 7
    .line 8
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 9
    .line 10
    .line 11
    move-result p1

    .line 12
    aget-object p0, p0, p1

    .line 13
    .line 14
    if-eqz p0, :cond_0

    .line 15
    .line 16
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 17
    .line 18
    .line 19
    move-result p0

    .line 20
    return p0

    .line 21
    :cond_0
    const/high16 p0, -0x1000000

    .line 22
    .line 23
    return p0
.end method

.method public final getBorderInsets()Lcom/facebook/react/uimanager/style/BorderInsets;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderInsets:Lcom/facebook/react/uimanager/style/BorderInsets;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getBorderRadius()Lcom/facebook/react/uimanager/style/BorderRadiusStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getBorderStyle()Lcom/facebook/react/uimanager/style/BorderStyle;
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderStyle$delegate:Lza2;

    .line 2
    .line 3
    sget-object v1, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->$$delegatedProperties:[Lqj1;

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    aget-object v1, v1, v2

    .line 7
    .line 8
    invoke-interface {v0, p0, v1}, Lya2;->getValue(Ljava/lang/Object;Lqj1;)Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    check-cast p0, Lcom/facebook/react/uimanager/style/BorderStyle;

    .line 13
    .line 14
    return-object p0
.end method

.method public final getBorderWidth()Lcom/facebook/react/uimanager/Spacing;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderWidth:Lcom/facebook/react/uimanager/Spacing;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getInnerClipPathForBorderRadius()Landroid/graphics/Path;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->innerClipPathForBorderRadius:Landroid/graphics/Path;

    .line 2
    .line 3
    return-object p0
.end method

.method public getOpacity()I
    .locals 7

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderColors:Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/ColorEdges;->getLeft()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    iget v1, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderAlpha:I

    .line 8
    .line 9
    invoke-direct {p0, v0, v1}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->multiplyColorAlpha(II)I

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    invoke-static {v0}, Landroid/graphics/Color;->alpha(I)I

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    iget-object v1, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderColors:Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 18
    .line 19
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/ColorEdges;->getTop()I

    .line 20
    .line 21
    .line 22
    move-result v1

    .line 23
    iget v2, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderAlpha:I

    .line 24
    .line 25
    invoke-direct {p0, v1, v2}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->multiplyColorAlpha(II)I

    .line 26
    .line 27
    .line 28
    move-result v1

    .line 29
    invoke-static {v1}, Landroid/graphics/Color;->alpha(I)I

    .line 30
    .line 31
    .line 32
    move-result v1

    .line 33
    iget-object v2, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderColors:Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 34
    .line 35
    invoke-virtual {v2}, Lcom/facebook/react/uimanager/style/ColorEdges;->getRight()I

    .line 36
    .line 37
    .line 38
    move-result v2

    .line 39
    iget v3, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderAlpha:I

    .line 40
    .line 41
    invoke-direct {p0, v2, v3}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->multiplyColorAlpha(II)I

    .line 42
    .line 43
    .line 44
    move-result v2

    .line 45
    invoke-static {v2}, Landroid/graphics/Color;->alpha(I)I

    .line 46
    .line 47
    .line 48
    move-result v2

    .line 49
    iget-object v3, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderColors:Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 50
    .line 51
    invoke-virtual {v3}, Lcom/facebook/react/uimanager/style/ColorEdges;->getBottom()I

    .line 52
    .line 53
    .line 54
    move-result v3

    .line 55
    iget v4, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderAlpha:I

    .line 56
    .line 57
    invoke-direct {p0, v3, v4}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->multiplyColorAlpha(II)I

    .line 58
    .line 59
    .line 60
    move-result v3

    .line 61
    invoke-static {v3}, Landroid/graphics/Color;->alpha(I)I

    .line 62
    .line 63
    .line 64
    move-result v3

    .line 65
    filled-new-array {v1, v2, v3}, [I

    .line 66
    .line 67
    .line 68
    move-result-object v1

    .line 69
    const/4 v2, 0x0

    .line 70
    move v3, v2

    .line 71
    :goto_0
    const/4 v4, 0x3

    .line 72
    if-ge v3, v4, :cond_0

    .line 73
    .line 74
    aget v4, v1, v3

    .line 75
    .line 76
    invoke-static {v0, v4}, Ljava/lang/Math;->max(II)I

    .line 77
    .line 78
    .line 79
    move-result v0

    .line 80
    add-int/lit8 v3, v3, 0x1

    .line 81
    .line 82
    goto :goto_0

    .line 83
    :cond_0
    if-nez v0, :cond_1

    .line 84
    .line 85
    const/4 p0, -0x2

    .line 86
    return p0

    .line 87
    :cond_1
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderColors:Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 88
    .line 89
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/ColorEdges;->getLeft()I

    .line 90
    .line 91
    .line 92
    move-result v0

    .line 93
    iget v1, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderAlpha:I

    .line 94
    .line 95
    invoke-direct {p0, v0, v1}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->multiplyColorAlpha(II)I

    .line 96
    .line 97
    .line 98
    move-result v0

    .line 99
    invoke-static {v0}, Landroid/graphics/Color;->alpha(I)I

    .line 100
    .line 101
    .line 102
    move-result v0

    .line 103
    iget-object v1, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderColors:Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 104
    .line 105
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/ColorEdges;->getTop()I

    .line 106
    .line 107
    .line 108
    move-result v1

    .line 109
    iget v3, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderAlpha:I

    .line 110
    .line 111
    invoke-direct {p0, v1, v3}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->multiplyColorAlpha(II)I

    .line 112
    .line 113
    .line 114
    move-result v1

    .line 115
    invoke-static {v1}, Landroid/graphics/Color;->alpha(I)I

    .line 116
    .line 117
    .line 118
    move-result v1

    .line 119
    iget-object v3, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderColors:Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 120
    .line 121
    invoke-virtual {v3}, Lcom/facebook/react/uimanager/style/ColorEdges;->getRight()I

    .line 122
    .line 123
    .line 124
    move-result v3

    .line 125
    iget v5, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderAlpha:I

    .line 126
    .line 127
    invoke-direct {p0, v3, v5}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->multiplyColorAlpha(II)I

    .line 128
    .line 129
    .line 130
    move-result v3

    .line 131
    invoke-static {v3}, Landroid/graphics/Color;->alpha(I)I

    .line 132
    .line 133
    .line 134
    move-result v3

    .line 135
    iget-object v5, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->computedBorderColors:Lcom/facebook/react/uimanager/style/ColorEdges;

    .line 136
    .line 137
    invoke-virtual {v5}, Lcom/facebook/react/uimanager/style/ColorEdges;->getBottom()I

    .line 138
    .line 139
    .line 140
    move-result v5

    .line 141
    iget v6, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderAlpha:I

    .line 142
    .line 143
    invoke-direct {p0, v5, v6}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->multiplyColorAlpha(II)I

    .line 144
    .line 145
    .line 146
    move-result p0

    .line 147
    invoke-static {p0}, Landroid/graphics/Color;->alpha(I)I

    .line 148
    .line 149
    .line 150
    move-result p0

    .line 151
    filled-new-array {v1, v3, p0}, [I

    .line 152
    .line 153
    .line 154
    move-result-object p0

    .line 155
    :goto_1
    if-ge v2, v4, :cond_2

    .line 156
    .line 157
    aget v1, p0, v2

    .line 158
    .line 159
    invoke-static {v0, v1}, Ljava/lang/Math;->min(II)I

    .line 160
    .line 161
    .line 162
    move-result v0

    .line 163
    add-int/lit8 v2, v2, 0x1

    .line 164
    .line 165
    goto :goto_1

    .line 166
    :cond_2
    const/16 p0, 0xff

    .line 167
    .line 168
    if-ne v0, p0, :cond_3

    .line 169
    .line 170
    const/4 p0, -0x1

    .line 171
    return p0

    .line 172
    :cond_3
    const/4 p0, -0x3

    .line 173
    return p0
.end method

.method public invalidateSelf()V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-boolean v0, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->needUpdatePath:Z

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
    iput-boolean p1, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->needUpdatePath:Z

    .line 9
    .line 10
    return-void
.end method

.method public setAlpha(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderAlpha:I

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->invalidateSelf()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final setBorderColor(Lcom/facebook/react/uimanager/style/LogicalEdge;Ljava/lang/Integer;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderColors:[Ljava/lang/Integer;

    .line 5
    .line 6
    const/4 v1, 0x1

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    const/4 v0, 0x0

    .line 10
    invoke-static {v0, v1, v0}, Lcom/facebook/react/uimanager/style/BorderColors;->constructor-impl$default([Ljava/lang/Integer;ILkotlin/jvm/internal/DefaultConstructorMarker;)[Ljava/lang/Integer;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    :cond_0
    iput-object v0, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderColors:[Ljava/lang/Integer;

    .line 15
    .line 16
    if-eqz v0, :cond_1

    .line 17
    .line 18
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 19
    .line 20
    .line 21
    move-result p1

    .line 22
    aput-object p2, v0, p1

    .line 23
    .line 24
    :cond_1
    iput-boolean v1, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->needUpdatePath:Z

    .line 25
    .line 26
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->invalidateSelf()V

    .line 27
    .line 28
    .line 29
    return-void
.end method

.method public final setBorderInsets(Lcom/facebook/react/uimanager/style/BorderInsets;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderInsets:Lcom/facebook/react/uimanager/style/BorderInsets;

    .line 2
    .line 3
    return-void
.end method

.method public final setBorderRadius(Lcom/facebook/react/uimanager/style/BorderRadiusProp;Lcom/facebook/react/uimanager/LengthPercentage;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    invoke-virtual {v0, p1}, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->get(Lcom/facebook/react/uimanager/style/BorderRadiusProp;)Lcom/facebook/react/uimanager/LengthPercentage;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    goto :goto_0

    .line 13
    :cond_0
    const/4 v0, 0x0

    .line 14
    :goto_0
    invoke-static {p2, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 15
    .line 16
    .line 17
    move-result v0

    .line 18
    if-nez v0, :cond_2

    .line 19
    .line 20
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

    .line 21
    .line 22
    if-eqz v0, :cond_1

    .line 23
    .line 24
    invoke-virtual {v0, p1, p2}, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->set(Lcom/facebook/react/uimanager/style/BorderRadiusProp;Lcom/facebook/react/uimanager/LengthPercentage;)V

    .line 25
    .line 26
    .line 27
    :cond_1
    const/4 p1, 0x1

    .line 28
    iput-boolean p1, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->needUpdatePath:Z

    .line 29
    .line 30
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->invalidateSelf()V

    .line 31
    .line 32
    .line 33
    :cond_2
    return-void
.end method

.method public final setBorderRadius(Lcom/facebook/react/uimanager/style/BorderRadiusStyle;)V
    .locals 0

    .line 34
    iput-object p1, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderRadius:Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

    return-void
.end method

.method public final setBorderStyle(Lcom/facebook/react/uimanager/style/BorderStyle;)V
    .locals 3

    .line 28
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderStyle$delegate:Lza2;

    sget-object v1, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->$$delegatedProperties:[Lqj1;

    const/4 v2, 0x0

    aget-object v1, v1, v2

    invoke-interface {v0, p0, v1, p1}, Lza2;->setValue(Ljava/lang/Object;Lqj1;Ljava/lang/Object;)V

    return-void
.end method

.method public final setBorderStyle(Ljava/lang/String;)V
    .locals 1

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    const/4 p1, 0x0

    .line 4
    goto :goto_0

    .line 5
    :cond_0
    sget-object v0, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 6
    .line 7
    invoke-virtual {p1, v0}, Ljava/lang/String;->toUpperCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    invoke-static {p1}, Lcom/facebook/react/uimanager/style/BorderStyle;->valueOf(Ljava/lang/String;)Lcom/facebook/react/uimanager/style/BorderStyle;

    .line 15
    .line 16
    .line 17
    move-result-object p1

    .line 18
    :goto_0
    invoke-virtual {p0, p1}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->setBorderStyle(Lcom/facebook/react/uimanager/style/BorderStyle;)V

    .line 19
    .line 20
    .line 21
    const/4 p1, 0x1

    .line 22
    iput-boolean p1, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->needUpdatePath:Z

    .line 23
    .line 24
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->invalidateSelf()V

    .line 25
    .line 26
    .line 27
    return-void
.end method

.method public final setBorderWidth(IF)V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderWidth:Lcom/facebook/react/uimanager/Spacing;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {v0, p1}, Lcom/facebook/react/uimanager/Spacing;->getRaw(I)F

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    invoke-static {v0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    goto :goto_0

    .line 14
    :cond_0
    const/4 v0, 0x0

    .line 15
    :goto_0
    invoke-static {p2}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    invoke-static {v0, v1}, Lcom/facebook/react/uimanager/FloatUtil;->floatsEqual(Ljava/lang/Float;Ljava/lang/Float;)Z

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    if-nez v0, :cond_4

    .line 24
    .line 25
    iget-object v0, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->borderWidth:Lcom/facebook/react/uimanager/Spacing;

    .line 26
    .line 27
    if-eqz v0, :cond_1

    .line 28
    .line 29
    invoke-virtual {v0, p1, p2}, Lcom/facebook/react/uimanager/Spacing;->set(IF)Z

    .line 30
    .line 31
    .line 32
    :cond_1
    const/4 p2, 0x1

    .line 33
    if-eqz p1, :cond_2

    .line 34
    .line 35
    if-eq p1, p2, :cond_2

    .line 36
    .line 37
    const/4 v0, 0x2

    .line 38
    if-eq p1, v0, :cond_2

    .line 39
    .line 40
    const/4 v0, 0x3

    .line 41
    if-eq p1, v0, :cond_2

    .line 42
    .line 43
    const/4 v0, 0x4

    .line 44
    if-eq p1, v0, :cond_2

    .line 45
    .line 46
    const/4 v0, 0x5

    .line 47
    if-eq p1, v0, :cond_2

    .line 48
    .line 49
    const/16 v0, 0x8

    .line 50
    .line 51
    if-ne p1, v0, :cond_3

    .line 52
    .line 53
    :cond_2
    iput-boolean p2, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->needUpdatePath:Z

    .line 54
    .line 55
    :cond_3
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->invalidateSelf()V

    .line 56
    .line 57
    .line 58
    :cond_4
    return-void
.end method

.method public setColorFilter(Landroid/graphics/ColorFilter;)V
    .locals 0

    .line 1
    return-void
.end method
