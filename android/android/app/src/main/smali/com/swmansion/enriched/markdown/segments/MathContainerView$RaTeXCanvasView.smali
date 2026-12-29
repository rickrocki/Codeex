.class final Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;
.super Landroid/view/View;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/segments/MathContainerView;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "RaTeXCanvasView"
.end annotation


# instance fields
.field private fallbackColor:I

.field private fallbackFontSize:F

.field private final fallbackPaint:Landroid/graphics/Paint;

.field private fallbackText:Ljava/lang/String;

.field private renderer:Lio/ratex/RaTeXRenderer;


# direct methods
.method public constructor <init>(Landroid/content/Context;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Landroid/view/View;-><init>(Landroid/content/Context;)V

    .line 5
    .line 6
    .line 7
    new-instance p1, Landroid/graphics/Paint;

    .line 8
    .line 9
    const/4 v0, 0x1

    .line 10
    invoke-direct {p1, v0}, Landroid/graphics/Paint;-><init>(I)V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;->fallbackPaint:Landroid/graphics/Paint;

    .line 14
    .line 15
    return-void
.end method


# virtual methods
.method public final getFallbackColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;->fallbackColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final getFallbackFontSize()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;->fallbackFontSize:F

    .line 2
    .line 3
    return p0
.end method

.method public final getFallbackText()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;->fallbackText:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getRenderer()Lio/ratex/RaTeXRenderer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;->renderer:Lio/ratex/RaTeXRenderer;

    .line 2
    .line 3
    return-object p0
.end method

.method public onDraw(Landroid/graphics/Canvas;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;->renderer:Lio/ratex/RaTeXRenderer;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    invoke-virtual {v0, p1}, Lio/ratex/RaTeXRenderer;->draw(Landroid/graphics/Canvas;)V

    .line 9
    .line 10
    .line 11
    return-void

    .line 12
    :cond_0
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;->fallbackText:Ljava/lang/String;

    .line 13
    .line 14
    if-nez v0, :cond_1

    .line 15
    .line 16
    return-void

    .line 17
    :cond_1
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;->fallbackPaint:Landroid/graphics/Paint;

    .line 18
    .line 19
    iget v2, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;->fallbackFontSize:F

    .line 20
    .line 21
    invoke-virtual {v1, v2}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 22
    .line 23
    .line 24
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;->fallbackPaint:Landroid/graphics/Paint;

    .line 25
    .line 26
    iget v2, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;->fallbackColor:I

    .line 27
    .line 28
    invoke-virtual {v1, v2}, Landroid/graphics/Paint;->setColor(I)V

    .line 29
    .line 30
    .line 31
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;->fallbackPaint:Landroid/graphics/Paint;

    .line 32
    .line 33
    invoke-virtual {v1}, Landroid/graphics/Paint;->getFontMetrics()Landroid/graphics/Paint$FontMetrics;

    .line 34
    .line 35
    .line 36
    move-result-object v1

    .line 37
    iget v1, v1, Landroid/graphics/Paint$FontMetrics;->ascent:F

    .line 38
    .line 39
    neg-float v1, v1

    .line 40
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;->fallbackPaint:Landroid/graphics/Paint;

    .line 41
    .line 42
    const/4 v2, 0x0

    .line 43
    invoke-virtual {p1, v0, v2, v1, p0}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    .line 44
    .line 45
    .line 46
    return-void
.end method

.method public onMeasure(II)V
    .locals 3

    .line 1
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;->renderer:Lio/ratex/RaTeXRenderer;

    .line 2
    .line 3
    const/4 p2, 0x1

    .line 4
    if-eqz p1, :cond_2

    .line 5
    .line 6
    invoke-virtual {p1}, Lio/ratex/RaTeXRenderer;->getWidthPx()F

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    float-to-double v0, v0

    .line 11
    invoke-static {v0, v1}, Ljava/lang/Math;->ceil(D)D

    .line 12
    .line 13
    .line 14
    move-result-wide v0

    .line 15
    double-to-float v0, v0

    .line 16
    float-to-int v0, v0

    .line 17
    if-ge v0, p2, :cond_0

    .line 18
    .line 19
    move v0, p2

    .line 20
    :cond_0
    invoke-virtual {p1}, Lio/ratex/RaTeXRenderer;->getTotalHeightPx()F

    .line 21
    .line 22
    .line 23
    move-result p1

    .line 24
    float-to-double v1, p1

    .line 25
    invoke-static {v1, v2}, Ljava/lang/Math;->ceil(D)D

    .line 26
    .line 27
    .line 28
    move-result-wide v1

    .line 29
    double-to-float p1, v1

    .line 30
    float-to-int p1, p1

    .line 31
    if-lt p1, p2, :cond_1

    .line 32
    .line 33
    move p2, p1

    .line 34
    :cond_1
    invoke-virtual {p0, v0, p2}, Landroid/view/View;->setMeasuredDimension(II)V

    .line 35
    .line 36
    .line 37
    return-void

    .line 38
    :cond_2
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;->fallbackText:Ljava/lang/String;

    .line 39
    .line 40
    if-eqz p1, :cond_5

    .line 41
    .line 42
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;->fallbackPaint:Landroid/graphics/Paint;

    .line 43
    .line 44
    iget v1, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;->fallbackFontSize:F

    .line 45
    .line 46
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 47
    .line 48
    .line 49
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;->fallbackPaint:Landroid/graphics/Paint;

    .line 50
    .line 51
    invoke-virtual {v0}, Landroid/graphics/Paint;->getFontMetrics()Landroid/graphics/Paint$FontMetrics;

    .line 52
    .line 53
    .line 54
    move-result-object v0

    .line 55
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;->fallbackPaint:Landroid/graphics/Paint;

    .line 56
    .line 57
    invoke-virtual {v1, p1}, Landroid/graphics/Paint;->measureText(Ljava/lang/String;)F

    .line 58
    .line 59
    .line 60
    move-result p1

    .line 61
    float-to-double v1, p1

    .line 62
    invoke-static {v1, v2}, Ljava/lang/Math;->ceil(D)D

    .line 63
    .line 64
    .line 65
    move-result-wide v1

    .line 66
    double-to-float p1, v1

    .line 67
    float-to-int p1, p1

    .line 68
    if-ge p1, p2, :cond_3

    .line 69
    .line 70
    move p1, p2

    .line 71
    :cond_3
    iget v1, v0, Landroid/graphics/Paint$FontMetrics;->descent:F

    .line 72
    .line 73
    iget v0, v0, Landroid/graphics/Paint$FontMetrics;->ascent:F

    .line 74
    .line 75
    sub-float/2addr v1, v0

    .line 76
    float-to-double v0, v1

    .line 77
    invoke-static {v0, v1}, Ljava/lang/Math;->ceil(D)D

    .line 78
    .line 79
    .line 80
    move-result-wide v0

    .line 81
    double-to-float v0, v0

    .line 82
    float-to-int v0, v0

    .line 83
    if-lt v0, p2, :cond_4

    .line 84
    .line 85
    move p2, v0

    .line 86
    :cond_4
    invoke-virtual {p0, p1, p2}, Landroid/view/View;->setMeasuredDimension(II)V

    .line 87
    .line 88
    .line 89
    return-void

    .line 90
    :cond_5
    const/4 p1, 0x0

    .line 91
    invoke-virtual {p0, p1, p1}, Landroid/view/View;->setMeasuredDimension(II)V

    .line 92
    .line 93
    .line 94
    return-void
.end method

.method public final setFallbackColor(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;->fallbackColor:I

    .line 2
    .line 3
    return-void
.end method

.method public final setFallbackFontSize(F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;->fallbackFontSize:F

    .line 2
    .line 3
    return-void
.end method

.method public final setFallbackText(Ljava/lang/String;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;->fallbackText:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public final setRenderer(Lio/ratex/RaTeXRenderer;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;->renderer:Lio/ratex/RaTeXRenderer;

    .line 2
    .line 3
    return-void
.end method
