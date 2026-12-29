.class public final Lcom/swmansion/enriched/markdown/spans/UnorderedListSpan;
.super Lcom/swmansion/enriched/markdown/spans/BaseListSpan;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/spans/UnorderedListSpan$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/spans/UnorderedListSpan$Companion;

.field private static final sharedBulletPaint:Landroid/graphics/Paint;


# instance fields
.field private final listStyle:Lcom/swmansion/enriched/markdown/styles/ListStyle;

.field private final markerColumnWidth:F

.field private final radius:F

.field private final ringStrokeWidth:F


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/spans/UnorderedListSpan$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/spans/UnorderedListSpan$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/UnorderedListSpan;->Companion:Lcom/swmansion/enriched/markdown/spans/UnorderedListSpan$Companion;

    .line 8
    .line 9
    new-instance v0, Landroid/graphics/Paint;

    .line 10
    .line 11
    const/4 v1, 0x1

    .line 12
    invoke-direct {v0, v1}, Landroid/graphics/Paint;-><init>(I)V

    .line 13
    .line 14
    .line 15
    sget-object v1, Landroid/graphics/Paint$Style;->FILL:Landroid/graphics/Paint$Style;

    .line 16
    .line 17
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 18
    .line 19
    .line 20
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/UnorderedListSpan;->sharedBulletPaint:Landroid/graphics/Paint;

    .line 21
    .line 22
    return-void
.end method

.method public constructor <init>(Lcom/swmansion/enriched/markdown/styles/ListStyle;ILandroid/content/Context;Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;ZFLjava/lang/Float;)V
    .locals 10

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    new-instance v4, Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

    .line 11
    .line 12
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->getFontSize()F

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->getFontFamily()Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->getFontWeight()Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object v2

    .line 24
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->getColor()I

    .line 25
    .line 26
    .line 27
    move-result v3

    .line 28
    invoke-direct {v4, v0, v1, v2, v3}, Lcom/swmansion/enriched/markdown/renderer/BlockStyle;-><init>(FLjava/lang/String;Ljava/lang/String;I)V

    .line 29
    .line 30
    .line 31
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->getMarginLeft()F

    .line 32
    .line 33
    .line 34
    move-result v5

    .line 35
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->getGapWidth()F

    .line 36
    .line 37
    .line 38
    move-result v6

    .line 39
    move-object v0, p0

    .line 40
    move v1, p2

    .line 41
    move-object v2, p3

    .line 42
    move-object v3, p4

    .line 43
    move v7, p5

    .line 44
    move/from16 v8, p6

    .line 45
    .line 46
    move-object/from16 v9, p7

    .line 47
    .line 48
    invoke-direct/range {v0 .. v9}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;-><init>(ILandroid/content/Context;Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;Lcom/swmansion/enriched/markdown/renderer/BlockStyle;FFZFLjava/lang/Float;)V

    .line 49
    .line 50
    .line 51
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/UnorderedListSpan;->listStyle:Lcom/swmansion/enriched/markdown/styles/ListStyle;

    .line 52
    .line 53
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->getBulletSize()F

    .line 54
    .line 55
    .line 56
    move-result p2

    .line 57
    const/high16 p3, 0x40000000    # 2.0f

    .line 58
    .line 59
    div-float/2addr p2, p3

    .line 60
    iput p2, p0, Lcom/swmansion/enriched/markdown/spans/UnorderedListSpan;->radius:F

    .line 61
    .line 62
    const p3, 0x3e99999a    # 0.3f

    .line 63
    .line 64
    .line 65
    mul-float/2addr p3, p2

    .line 66
    iput p3, p0, Lcom/swmansion/enriched/markdown/spans/UnorderedListSpan;->ringStrokeWidth:F

    .line 67
    .line 68
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->effectiveMarkerWidth(F)F

    .line 69
    .line 70
    .line 71
    move-result p1

    .line 72
    iput p1, p0, Lcom/swmansion/enriched/markdown/spans/UnorderedListSpan;->markerColumnWidth:F

    .line 73
    .line 74
    return-void
.end method

.method public synthetic constructor <init>(Lcom/swmansion/enriched/markdown/styles/ListStyle;ILandroid/content/Context;Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;ZFLjava/lang/Float;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 8

    and-int/lit8 v0, p8, 0x10

    if-eqz v0, :cond_0

    const/4 p5, 0x1

    :cond_0
    move v5, p5

    and-int/lit8 p5, p8, 0x20

    if-eqz p5, :cond_1

    const/4 p6, 0x0

    :cond_1
    move v6, p6

    and-int/lit8 p5, p8, 0x40

    if-eqz p5, :cond_2

    const/4 p5, 0x0

    move-object v7, p5

    :goto_0
    move-object v0, p0

    move-object v1, p1

    move v2, p2

    move-object v3, p3

    move-object v4, p4

    goto :goto_1

    :cond_2
    move-object v7, p7

    goto :goto_0

    .line 75
    :goto_1
    invoke-direct/range {v0 .. v7}, Lcom/swmansion/enriched/markdown/spans/UnorderedListSpan;-><init>(Lcom/swmansion/enriched/markdown/styles/ListStyle;ILandroid/content/Context;Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;ZFLjava/lang/Float;)V

    return-void
.end method

.method private final configureBulletPaint()Landroid/graphics/Paint;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/spans/UnorderedListSpan;->sharedBulletPaint:Landroid/graphics/Paint;

    .line 2
    .line 3
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/UnorderedListSpan;->listStyle:Lcom/swmansion/enriched/markdown/styles/ListStyle;

    .line 4
    .line 5
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->getBulletColor()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    invoke-virtual {v0, p0}, Landroid/graphics/Paint;->setColor(I)V

    .line 10
    .line 11
    .line 12
    sget-object p0, Landroid/graphics/Paint$Style;->FILL:Landroid/graphics/Paint$Style;

    .line 13
    .line 14
    invoke-virtual {v0, p0}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 15
    .line 16
    .line 17
    const/4 p0, 0x0

    .line 18
    invoke-virtual {v0, p0}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 19
    .line 20
    .line 21
    return-object v0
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
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/spans/UnorderedListSpan;->configureBulletPaint()Landroid/graphics/Paint;

    .line 8
    .line 9
    .line 10
    move-result-object p5

    .line 11
    int-to-float p2, p3

    .line 12
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getDepth()I

    .line 13
    .line 14
    .line 15
    move-result p3

    .line 16
    int-to-float p3, p3

    .line 17
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getMarginLeft()F

    .line 18
    .line 19
    .line 20
    move-result p7

    .line 21
    mul-float/2addr p7, p3

    .line 22
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getAncestorMarkerOffset$com_dsh_mobile_react_native_enriched_markdown_release()F

    .line 23
    .line 24
    .line 25
    move-result p3

    .line 26
    add-float/2addr p3, p7

    .line 27
    iget p7, p0, Lcom/swmansion/enriched/markdown/spans/UnorderedListSpan;->markerColumnWidth:F

    .line 28
    .line 29
    add-float/2addr p3, p7

    .line 30
    int-to-float p4, p4

    .line 31
    mul-float/2addr p3, p4

    .line 32
    add-float/2addr p3, p2

    .line 33
    int-to-float p2, p6

    .line 34
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getMarkerFontMetrics()Landroid/graphics/Paint$FontMetrics;

    .line 35
    .line 36
    .line 37
    move-result-object p4

    .line 38
    iget p4, p4, Landroid/graphics/Paint$FontMetrics;->ascent:F

    .line 39
    .line 40
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getMarkerFontMetrics()Landroid/graphics/Paint$FontMetrics;

    .line 41
    .line 42
    .line 43
    move-result-object p6

    .line 44
    iget p6, p6, Landroid/graphics/Paint$FontMetrics;->descent:F

    .line 45
    .line 46
    add-float/2addr p4, p6

    .line 47
    const/high16 p6, 0x40000000    # 2.0f

    .line 48
    .line 49
    div-float/2addr p4, p6

    .line 50
    add-float/2addr p4, p2

    .line 51
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getDepth()I

    .line 52
    .line 53
    .line 54
    move-result p2

    .line 55
    if-eqz p2, :cond_1

    .line 56
    .line 57
    const/4 p7, 0x1

    .line 58
    if-eq p2, p7, :cond_0

    .line 59
    .line 60
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/UnorderedListSpan;->radius:F

    .line 61
    .line 62
    move p2, p0

    .line 63
    move-object p0, p1

    .line 64
    sub-float p1, p3, p2

    .line 65
    .line 66
    move p6, p2

    .line 67
    sub-float p2, p4, p6

    .line 68
    .line 69
    add-float/2addr p3, p6

    .line 70
    add-float/2addr p4, p6

    .line 71
    invoke-virtual/range {p0 .. p5}, Landroid/graphics/Canvas;->drawRect(FFFFLandroid/graphics/Paint;)V

    .line 72
    .line 73
    .line 74
    return-void

    .line 75
    :cond_0
    sget-object p2, Landroid/graphics/Paint$Style;->STROKE:Landroid/graphics/Paint$Style;

    .line 76
    .line 77
    invoke-virtual {p5, p2}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 78
    .line 79
    .line 80
    iget p2, p0, Lcom/swmansion/enriched/markdown/spans/UnorderedListSpan;->ringStrokeWidth:F

    .line 81
    .line 82
    invoke-virtual {p5, p2}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 83
    .line 84
    .line 85
    iget p2, p0, Lcom/swmansion/enriched/markdown/spans/UnorderedListSpan;->radius:F

    .line 86
    .line 87
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/UnorderedListSpan;->ringStrokeWidth:F

    .line 88
    .line 89
    div-float/2addr p0, p6

    .line 90
    sub-float/2addr p2, p0

    .line 91
    invoke-virtual {p1, p3, p4, p2, p5}, Landroid/graphics/Canvas;->drawCircle(FFFLandroid/graphics/Paint;)V

    .line 92
    .line 93
    .line 94
    return-void

    .line 95
    :cond_1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/UnorderedListSpan;->radius:F

    .line 96
    .line 97
    invoke-virtual {p1, p3, p4, p0, p5}, Landroid/graphics/Canvas;->drawCircle(FFFLandroid/graphics/Paint;)V

    .line 98
    .line 99
    .line 100
    return-void
.end method

.method public getMarkerWidth()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/UnorderedListSpan;->markerColumnWidth:F

    .line 2
    .line 3
    return p0
.end method
