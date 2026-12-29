.class public final Lcom/swmansion/enriched/markdown/spans/TaskListSpan;
.super Lcom/swmansion/enriched/markdown/spans/BaseListSpan;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/spans/TaskListSpan$Companion;
    }
.end annotation


# static fields
.field private static final BORDER_MIN_STROKE_WIDTH:F = 1.0f

.field private static final BORDER_STROKE_RATIO:F = 0.09f

.field private static final CAP_HEIGHT_RATIO:F = 0.72f

.field private static final CHECKMARK_INSET_RATIO:F = 0.22f

.field private static final CHECKMARK_MID_OFFSET_RATIO:F = 0.05f

.field private static final CHECKMARK_MIN_STROKE_WIDTH:F = 1.5f

.field private static final CHECKMARK_STROKE_RATIO:F = 0.12f

.field public static final Companion:Lcom/swmansion/enriched/markdown/spans/TaskListSpan$Companion;

.field private static final HALF_DIVISOR:F = 2.0f


# instance fields
.field private final boxPaint:Landroid/graphics/Paint;

.field private final checkPath:Landroid/graphics/Path;

.field private final checkboxColumnWidth:F

.field private final checkboxSize:F

.field private final cornerRadius:F

.field private final isChecked:Z

.field private final listStyle:Lcom/swmansion/enriched/markdown/styles/ListStyle;

.field private final markerColumnWidth:F

.field private final markerExtraWidth:F

.field private final rect:Landroid/graphics/RectF;

.field private final taskIndex:I

.field private final taskStyle:Lcom/swmansion/enriched/markdown/styles/TaskListStyle;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/spans/TaskListSpan$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->Companion:Lcom/swmansion/enriched/markdown/spans/TaskListSpan$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Lcom/swmansion/enriched/markdown/styles/TaskListStyle;Lcom/swmansion/enriched/markdown/styles/ListStyle;ILandroid/content/Context;Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;IZZFFLjava/lang/Float;)V
    .locals 10

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    new-instance v4, Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

    .line 14
    .line 15
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->getFontSize()F

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->getFontFamily()Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object v1

    .line 23
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->getFontWeight()Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object v2

    .line 27
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->getColor()I

    .line 28
    .line 29
    .line 30
    move-result v3

    .line 31
    invoke-direct {v4, v0, v1, v2, v3}, Lcom/swmansion/enriched/markdown/renderer/BlockStyle;-><init>(FLjava/lang/String;Ljava/lang/String;I)V

    .line 32
    .line 33
    .line 34
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->getMarginLeft()F

    .line 35
    .line 36
    .line 37
    move-result v5

    .line 38
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->getGapWidth()F

    .line 39
    .line 40
    .line 41
    move-result v6

    .line 42
    move-object v0, p0

    .line 43
    move v1, p3

    .line 44
    move-object v2, p4

    .line 45
    move-object v3, p5

    .line 46
    move/from16 v7, p8

    .line 47
    .line 48
    move/from16 v8, p9

    .line 49
    .line 50
    move-object/from16 v9, p11

    .line 51
    .line 52
    invoke-direct/range {v0 .. v9}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;-><init>(ILandroid/content/Context;Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;Lcom/swmansion/enriched/markdown/renderer/BlockStyle;FFZFLjava/lang/Float;)V

    .line 53
    .line 54
    .line 55
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->taskStyle:Lcom/swmansion/enriched/markdown/styles/TaskListStyle;

    .line 56
    .line 57
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->listStyle:Lcom/swmansion/enriched/markdown/styles/ListStyle;

    .line 58
    .line 59
    move/from16 p3, p6

    .line 60
    .line 61
    iput p3, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->taskIndex:I

    .line 62
    .line 63
    move/from16 p3, p7

    .line 64
    .line 65
    iput-boolean p3, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->isChecked:Z

    .line 66
    .line 67
    move/from16 p3, p10

    .line 68
    .line 69
    iput p3, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->markerExtraWidth:F

    .line 70
    .line 71
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->getCheckboxSize()F

    .line 72
    .line 73
    .line 74
    move-result p3

    .line 75
    iput p3, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->checkboxSize:F

    .line 76
    .line 77
    invoke-virtual {p2, p3}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->effectiveMarkerWidth(F)F

    .line 78
    .line 79
    .line 80
    move-result p2

    .line 81
    iput p2, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->checkboxColumnWidth:F

    .line 82
    .line 83
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->getMarkerExtraWidth$com_dsh_mobile_react_native_enriched_markdown_release()F

    .line 84
    .line 85
    .line 86
    move-result p3

    .line 87
    add-float/2addr p3, p2

    .line 88
    iput p3, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->markerColumnWidth:F

    .line 89
    .line 90
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->getCheckboxBorderRadius()F

    .line 91
    .line 92
    .line 93
    move-result p1

    .line 94
    iput p1, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->cornerRadius:F

    .line 95
    .line 96
    new-instance p1, Landroid/graphics/RectF;

    .line 97
    .line 98
    invoke-direct {p1}, Landroid/graphics/RectF;-><init>()V

    .line 99
    .line 100
    .line 101
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->rect:Landroid/graphics/RectF;

    .line 102
    .line 103
    new-instance p1, Landroid/graphics/Path;

    .line 104
    .line 105
    invoke-direct {p1}, Landroid/graphics/Path;-><init>()V

    .line 106
    .line 107
    .line 108
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->checkPath:Landroid/graphics/Path;

    .line 109
    .line 110
    new-instance p1, Landroid/graphics/Paint;

    .line 111
    .line 112
    const/4 p2, 0x1

    .line 113
    invoke-direct {p1, p2}, Landroid/graphics/Paint;-><init>(I)V

    .line 114
    .line 115
    .line 116
    sget-object p2, Landroid/graphics/Paint$Cap;->ROUND:Landroid/graphics/Paint$Cap;

    .line 117
    .line 118
    invoke-virtual {p1, p2}, Landroid/graphics/Paint;->setStrokeCap(Landroid/graphics/Paint$Cap;)V

    .line 119
    .line 120
    .line 121
    sget-object p2, Landroid/graphics/Paint$Join;->ROUND:Landroid/graphics/Paint$Join;

    .line 122
    .line 123
    invoke-virtual {p1, p2}, Landroid/graphics/Paint;->setStrokeJoin(Landroid/graphics/Paint$Join;)V

    .line 124
    .line 125
    .line 126
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->boxPaint:Landroid/graphics/Paint;

    .line 127
    .line 128
    return-void
.end method

.method public synthetic constructor <init>(Lcom/swmansion/enriched/markdown/styles/TaskListStyle;Lcom/swmansion/enriched/markdown/styles/ListStyle;ILandroid/content/Context;Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;IZZFFLjava/lang/Float;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 14

    move/from16 v0, p12

    and-int/lit16 v1, v0, 0x80

    if-eqz v1, :cond_0

    const/4 v1, 0x1

    move v10, v1

    goto :goto_0

    :cond_0
    move/from16 v10, p8

    :goto_0
    and-int/lit16 v1, v0, 0x100

    const/4 v2, 0x0

    if-eqz v1, :cond_1

    move v11, v2

    goto :goto_1

    :cond_1
    move/from16 v11, p9

    :goto_1
    and-int/lit16 v1, v0, 0x200

    if-eqz v1, :cond_2

    move v12, v2

    goto :goto_2

    :cond_2
    move/from16 v12, p10

    :goto_2
    and-int/lit16 v0, v0, 0x400

    if-eqz v0, :cond_3

    const/4 v0, 0x0

    move-object v13, v0

    :goto_3
    move-object v2, p0

    move-object v3, p1

    move-object/from16 v4, p2

    move/from16 v5, p3

    move-object/from16 v6, p4

    move-object/from16 v7, p5

    move/from16 v8, p6

    move/from16 v9, p7

    goto :goto_4

    :cond_3
    move-object/from16 v13, p11

    goto :goto_3

    .line 129
    :goto_4
    invoke-direct/range {v2 .. v13}, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;-><init>(Lcom/swmansion/enriched/markdown/styles/TaskListStyle;Lcom/swmansion/enriched/markdown/styles/ListStyle;ILandroid/content/Context;Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;IZZFFLjava/lang/Float;)V

    return-void
.end method

.method private final drawChecked(Landroid/graphics/Canvas;F)V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->boxPaint:Landroid/graphics/Paint;

    .line 2
    .line 3
    sget-object v1, Landroid/graphics/Paint$Style;->FILL:Landroid/graphics/Paint$Style;

    .line 4
    .line 5
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 6
    .line 7
    .line 8
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->taskStyle:Lcom/swmansion/enriched/markdown/styles/TaskListStyle;

    .line 9
    .line 10
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->getCheckedColor()I

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setColor(I)V

    .line 15
    .line 16
    .line 17
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->rect:Landroid/graphics/RectF;

    .line 18
    .line 19
    iget v1, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->cornerRadius:F

    .line 20
    .line 21
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->boxPaint:Landroid/graphics/Paint;

    .line 22
    .line 23
    invoke-virtual {p1, v0, v1, v1, v2}, Landroid/graphics/Canvas;->drawRoundRect(Landroid/graphics/RectF;FFLandroid/graphics/Paint;)V

    .line 24
    .line 25
    .line 26
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->boxPaint:Landroid/graphics/Paint;

    .line 27
    .line 28
    sget-object v1, Landroid/graphics/Paint$Style;->STROKE:Landroid/graphics/Paint$Style;

    .line 29
    .line 30
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 31
    .line 32
    .line 33
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->taskStyle:Lcom/swmansion/enriched/markdown/styles/TaskListStyle;

    .line 34
    .line 35
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->getCheckmarkColor()I

    .line 36
    .line 37
    .line 38
    move-result v1

    .line 39
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setColor(I)V

    .line 40
    .line 41
    .line 42
    iget v1, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->checkboxSize:F

    .line 43
    .line 44
    const v2, 0x3df5c28f    # 0.12f

    .line 45
    .line 46
    .line 47
    mul-float/2addr v1, v2

    .line 48
    const/high16 v2, 0x3fc00000    # 1.5f

    .line 49
    .line 50
    invoke-static {v2, v1}, Ljava/lang/Math;->max(FF)F

    .line 51
    .line 52
    .line 53
    move-result v1

    .line 54
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 55
    .line 56
    .line 57
    iget v0, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->checkboxSize:F

    .line 58
    .line 59
    const v1, 0x3e6147ae    # 0.22f

    .line 60
    .line 61
    .line 62
    mul-float/2addr v1, v0

    .line 63
    const v2, 0x3d4ccccd    # 0.05f

    .line 64
    .line 65
    .line 66
    mul-float/2addr v0, v2

    .line 67
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->checkPath:Landroid/graphics/Path;

    .line 68
    .line 69
    invoke-virtual {v2}, Landroid/graphics/Path;->reset()V

    .line 70
    .line 71
    .line 72
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->rect:Landroid/graphics/RectF;

    .line 73
    .line 74
    iget v3, v3, Landroid/graphics/RectF;->left:F

    .line 75
    .line 76
    add-float/2addr v3, v1

    .line 77
    invoke-virtual {v2, v3, p2}, Landroid/graphics/Path;->moveTo(FF)V

    .line 78
    .line 79
    .line 80
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->rect:Landroid/graphics/RectF;

    .line 81
    .line 82
    invoke-virtual {p2}, Landroid/graphics/RectF;->centerX()F

    .line 83
    .line 84
    .line 85
    move-result p2

    .line 86
    sub-float/2addr p2, v0

    .line 87
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->rect:Landroid/graphics/RectF;

    .line 88
    .line 89
    iget v0, v0, Landroid/graphics/RectF;->bottom:F

    .line 90
    .line 91
    sub-float/2addr v0, v1

    .line 92
    invoke-virtual {v2, p2, v0}, Landroid/graphics/Path;->lineTo(FF)V

    .line 93
    .line 94
    .line 95
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->rect:Landroid/graphics/RectF;

    .line 96
    .line 97
    iget v0, p2, Landroid/graphics/RectF;->right:F

    .line 98
    .line 99
    sub-float/2addr v0, v1

    .line 100
    iget p2, p2, Landroid/graphics/RectF;->top:F

    .line 101
    .line 102
    add-float/2addr p2, v1

    .line 103
    invoke-virtual {v2, v0, p2}, Landroid/graphics/Path;->lineTo(FF)V

    .line 104
    .line 105
    .line 106
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->checkPath:Landroid/graphics/Path;

    .line 107
    .line 108
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->boxPaint:Landroid/graphics/Paint;

    .line 109
    .line 110
    invoke-virtual {p1, p2, p0}, Landroid/graphics/Canvas;->drawPath(Landroid/graphics/Path;Landroid/graphics/Paint;)V

    .line 111
    .line 112
    .line 113
    return-void
.end method

.method private final drawUnchecked(Landroid/graphics/Canvas;)V
    .locals 6

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->boxPaint:Landroid/graphics/Paint;

    .line 2
    .line 3
    sget-object v1, Landroid/graphics/Paint$Style;->STROKE:Landroid/graphics/Paint$Style;

    .line 4
    .line 5
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 6
    .line 7
    .line 8
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->taskStyle:Lcom/swmansion/enriched/markdown/styles/TaskListStyle;

    .line 9
    .line 10
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->getBorderColor()I

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setColor(I)V

    .line 15
    .line 16
    .line 17
    iget v1, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->checkboxSize:F

    .line 18
    .line 19
    const v2, 0x3db851ec    # 0.09f

    .line 20
    .line 21
    .line 22
    mul-float/2addr v1, v2

    .line 23
    const/high16 v2, 0x3f800000    # 1.0f

    .line 24
    .line 25
    invoke-static {v2, v1}, Ljava/lang/Math;->max(FF)F

    .line 26
    .line 27
    .line 28
    move-result v1

    .line 29
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 30
    .line 31
    .line 32
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->boxPaint:Landroid/graphics/Paint;

    .line 33
    .line 34
    invoke-virtual {v0}, Landroid/graphics/Paint;->getStrokeWidth()F

    .line 35
    .line 36
    .line 37
    move-result v0

    .line 38
    const/high16 v1, 0x40000000    # 2.0f

    .line 39
    .line 40
    div-float/2addr v0, v1

    .line 41
    new-instance v1, Landroid/graphics/RectF;

    .line 42
    .line 43
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->rect:Landroid/graphics/RectF;

    .line 44
    .line 45
    iget v3, v2, Landroid/graphics/RectF;->left:F

    .line 46
    .line 47
    add-float/2addr v3, v0

    .line 48
    iget v4, v2, Landroid/graphics/RectF;->top:F

    .line 49
    .line 50
    add-float/2addr v4, v0

    .line 51
    iget v5, v2, Landroid/graphics/RectF;->right:F

    .line 52
    .line 53
    sub-float/2addr v5, v0

    .line 54
    iget v2, v2, Landroid/graphics/RectF;->bottom:F

    .line 55
    .line 56
    sub-float/2addr v2, v0

    .line 57
    invoke-direct {v1, v3, v4, v5, v2}, Landroid/graphics/RectF;-><init>(FFFF)V

    .line 58
    .line 59
    .line 60
    iget v0, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->cornerRadius:F

    .line 61
    .line 62
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->boxPaint:Landroid/graphics/Paint;

    .line 63
    .line 64
    invoke-virtual {p1, v1, v0, v0, p0}, Landroid/graphics/Canvas;->drawRoundRect(Landroid/graphics/RectF;FFLandroid/graphics/Paint;)V

    .line 65
    .line 66
    .line 67
    return-void
.end method


# virtual methods
.method public drawMarker(Landroid/graphics/Canvas;Landroid/graphics/Paint;IIIIILandroid/text/Layout;I)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getMarkerFontMetrics()Landroid/graphics/Paint$FontMetrics;

    .line 8
    .line 9
    .line 10
    move-result-object p2

    .line 11
    iget p2, p2, Landroid/graphics/Paint$FontMetrics;->ascent:F

    .line 12
    .line 13
    neg-float p2, p2

    .line 14
    const p5, 0x3f3851ec    # 0.72f

    .line 15
    .line 16
    .line 17
    mul-float/2addr p2, p5

    .line 18
    int-to-float p5, p6

    .line 19
    const/high16 p6, 0x40000000    # 2.0f

    .line 20
    .line 21
    div-float/2addr p2, p6

    .line 22
    sub-float/2addr p5, p2

    .line 23
    int-to-float p2, p3

    .line 24
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getDepth()I

    .line 25
    .line 26
    .line 27
    move-result p3

    .line 28
    int-to-float p3, p3

    .line 29
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getMarginLeft()F

    .line 30
    .line 31
    .line 32
    move-result p7

    .line 33
    mul-float/2addr p7, p3

    .line 34
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getAncestorMarkerOffset$com_dsh_mobile_react_native_enriched_markdown_release()F

    .line 35
    .line 36
    .line 37
    move-result p3

    .line 38
    add-float/2addr p3, p7

    .line 39
    iget p7, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->markerColumnWidth:F

    .line 40
    .line 41
    add-float/2addr p3, p7

    .line 42
    iget p7, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->checkboxSize:F

    .line 43
    .line 44
    div-float p8, p7, p6

    .line 45
    .line 46
    sub-float/2addr p3, p8

    .line 47
    int-to-float p4, p4

    .line 48
    mul-float/2addr p3, p4

    .line 49
    add-float/2addr p3, p2

    .line 50
    div-float/2addr p7, p6

    .line 51
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->rect:Landroid/graphics/RectF;

    .line 52
    .line 53
    sub-float p4, p3, p7

    .line 54
    .line 55
    sub-float p6, p5, p7

    .line 56
    .line 57
    add-float/2addr p3, p7

    .line 58
    add-float/2addr p7, p5

    .line 59
    invoke-virtual {p2, p4, p6, p3, p7}, Landroid/graphics/RectF;->set(FFFF)V

    .line 60
    .line 61
    .line 62
    iget-boolean p2, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->isChecked:Z

    .line 63
    .line 64
    if-eqz p2, :cond_0

    .line 65
    .line 66
    invoke-direct {p0, p1, p5}, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->drawChecked(Landroid/graphics/Canvas;F)V

    .line 67
    .line 68
    .line 69
    return-void

    .line 70
    :cond_0
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->drawUnchecked(Landroid/graphics/Canvas;)V

    .line 71
    .line 72
    .line 73
    return-void
.end method

.method public getBaselineMarkerWidth$com_dsh_mobile_react_native_enriched_markdown_release()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->checkboxColumnWidth:F

    .line 2
    .line 3
    return p0
.end method

.method public getMarkerExtraWidth$com_dsh_mobile_react_native_enriched_markdown_release()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->markerExtraWidth:F

    .line 2
    .line 3
    return p0
.end method

.method public getMarkerWidth()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->markerColumnWidth:F

    .line 2
    .line 3
    return p0
.end method

.method public final getTaskIndex()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->taskIndex:I

    .line 2
    .line 3
    return p0
.end method

.method public final isChecked()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->isChecked:Z

    .line 2
    .line 3
    return p0
.end method
