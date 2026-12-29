.class final Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;
.super Landroid/widget/FrameLayout;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/segments/TableContainerView;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "GridContainerView"
.end annotation


# instance fields
.field private final paint:Landroid/graphics/Paint;

.field private final path:Landroid/graphics/Path;

.field private radius:F

.field private final rect:Landroid/graphics/RectF;


# direct methods
.method public constructor <init>(Landroid/content/Context;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Landroid/widget/FrameLayout;-><init>(Landroid/content/Context;)V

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
    sget-object v0, Landroid/graphics/Paint$Style;->STROKE:Landroid/graphics/Paint$Style;

    .line 14
    .line 15
    invoke-virtual {p1, v0}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 16
    .line 17
    .line 18
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;->paint:Landroid/graphics/Paint;

    .line 19
    .line 20
    new-instance p1, Landroid/graphics/Path;

    .line 21
    .line 22
    invoke-direct {p1}, Landroid/graphics/Path;-><init>()V

    .line 23
    .line 24
    .line 25
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;->path:Landroid/graphics/Path;

    .line 26
    .line 27
    new-instance p1, Landroid/graphics/RectF;

    .line 28
    .line 29
    invoke-direct {p1}, Landroid/graphics/RectF;-><init>()V

    .line 30
    .line 31
    .line 32
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;->rect:Landroid/graphics/RectF;

    .line 33
    .line 34
    const/4 p1, 0x0

    .line 35
    invoke-virtual {p0, p1}, Landroid/view/View;->setLayoutDirection(I)V

    .line 36
    .line 37
    .line 38
    return-void
.end method


# virtual methods
.method public final configure(FFLcom/swmansion/enriched/markdown/styles/TableStyle;)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getBorderRadius()F

    .line 5
    .line 6
    .line 7
    move-result p1

    .line 8
    iput p1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;->radius:F

    .line 9
    .line 10
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;->paint:Landroid/graphics/Paint;

    .line 11
    .line 12
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getBorderColor()I

    .line 13
    .line 14
    .line 15
    move-result p2

    .line 16
    invoke-virtual {p1, p2}, Landroid/graphics/Paint;->setColor(I)V

    .line 17
    .line 18
    .line 19
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;->paint:Landroid/graphics/Paint;

    .line 20
    .line 21
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getBorderWidth()F

    .line 22
    .line 23
    .line 24
    move-result p1

    .line 25
    invoke-virtual {p0, p1}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 26
    .line 27
    .line 28
    return-void
.end method

.method public dispatchDraw(Landroid/graphics/Canvas;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;->rect:Landroid/graphics/RectF;

    .line 5
    .line 6
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 7
    .line 8
    .line 9
    move-result v1

    .line 10
    int-to-float v1, v1

    .line 11
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 12
    .line 13
    .line 14
    move-result v2

    .line 15
    int-to-float v2, v2

    .line 16
    const/4 v3, 0x0

    .line 17
    invoke-virtual {v0, v3, v3, v1, v2}, Landroid/graphics/RectF;->set(FFFF)V

    .line 18
    .line 19
    .line 20
    iget v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;->radius:F

    .line 21
    .line 22
    cmpl-float v0, v0, v3

    .line 23
    .line 24
    if-lez v0, :cond_0

    .line 25
    .line 26
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;->path:Landroid/graphics/Path;

    .line 27
    .line 28
    invoke-virtual {v0}, Landroid/graphics/Path;->reset()V

    .line 29
    .line 30
    .line 31
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;->rect:Landroid/graphics/RectF;

    .line 32
    .line 33
    iget v2, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;->radius:F

    .line 34
    .line 35
    sget-object v3, Landroid/graphics/Path$Direction;->CW:Landroid/graphics/Path$Direction;

    .line 36
    .line 37
    invoke-virtual {v0, v1, v2, v2, v3}, Landroid/graphics/Path;->addRoundRect(Landroid/graphics/RectF;FFLandroid/graphics/Path$Direction;)V

    .line 38
    .line 39
    .line 40
    invoke-virtual {p1}, Landroid/graphics/Canvas;->save()I

    .line 41
    .line 42
    .line 43
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;->path:Landroid/graphics/Path;

    .line 44
    .line 45
    invoke-virtual {p1, v0}, Landroid/graphics/Canvas;->clipPath(Landroid/graphics/Path;)Z

    .line 46
    .line 47
    .line 48
    invoke-super {p0, p1}, Landroid/view/View;->dispatchDraw(Landroid/graphics/Canvas;)V

    .line 49
    .line 50
    .line 51
    invoke-virtual {p1}, Landroid/graphics/Canvas;->restore()V

    .line 52
    .line 53
    .line 54
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;->paint:Landroid/graphics/Paint;

    .line 55
    .line 56
    invoke-virtual {v0}, Landroid/graphics/Paint;->getStrokeWidth()F

    .line 57
    .line 58
    .line 59
    move-result v0

    .line 60
    const/high16 v1, 0x40000000    # 2.0f

    .line 61
    .line 62
    div-float/2addr v0, v1

    .line 63
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;->rect:Landroid/graphics/RectF;

    .line 64
    .line 65
    invoke-virtual {v1, v0, v0}, Landroid/graphics/RectF;->inset(FF)V

    .line 66
    .line 67
    .line 68
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;->rect:Landroid/graphics/RectF;

    .line 69
    .line 70
    iget v1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;->radius:F

    .line 71
    .line 72
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;->paint:Landroid/graphics/Paint;

    .line 73
    .line 74
    invoke-virtual {p1, v0, v1, v1, p0}, Landroid/graphics/Canvas;->drawRoundRect(Landroid/graphics/RectF;FFLandroid/graphics/Paint;)V

    .line 75
    .line 76
    .line 77
    return-void

    .line 78
    :cond_0
    invoke-super {p0, p1}, Landroid/view/View;->dispatchDraw(Landroid/graphics/Canvas;)V

    .line 79
    .line 80
    .line 81
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;->rect:Landroid/graphics/RectF;

    .line 82
    .line 83
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;->paint:Landroid/graphics/Paint;

    .line 84
    .line 85
    invoke-virtual {p1, v0, p0}, Landroid/graphics/Canvas;->drawRect(Landroid/graphics/RectF;Landroid/graphics/Paint;)V

    .line 86
    .line 87
    .line 88
    return-void
.end method
