.class public final Lcom/swmansion/enriched/markdown/spans/ThematicBreakSpan;
.super Landroid/text/style/ReplacementSpan;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final lineColor:I

.field private final lineHeight:F

.field private final marginBottom:F

.field private final marginTop:F


# direct methods
.method public constructor <init>(IFFF)V
    .locals 0

    .line 1
    invoke-direct {p0}, Landroid/text/style/ReplacementSpan;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lcom/swmansion/enriched/markdown/spans/ThematicBreakSpan;->lineColor:I

    .line 5
    .line 6
    iput p2, p0, Lcom/swmansion/enriched/markdown/spans/ThematicBreakSpan;->lineHeight:F

    .line 7
    .line 8
    iput p3, p0, Lcom/swmansion/enriched/markdown/spans/ThematicBreakSpan;->marginTop:F

    .line 9
    .line 10
    iput p4, p0, Lcom/swmansion/enriched/markdown/spans/ThematicBreakSpan;->marginBottom:F

    .line 11
    .line 12
    return-void
.end method

.method private final withStyle(Landroid/graphics/Paint;IFLsy0;)V
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/graphics/Paint;",
            "IF",
            "Lsy0;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Landroid/graphics/Paint;->getColor()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    invoke-virtual {p1}, Landroid/graphics/Paint;->getStrokeWidth()F

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    invoke-virtual {p1}, Landroid/graphics/Paint;->getStyle()Landroid/graphics/Paint$Style;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    invoke-virtual {p1, p2}, Landroid/graphics/Paint;->setColor(I)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {p1, p3}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 17
    .line 18
    .line 19
    sget-object p2, Landroid/graphics/Paint$Style;->STROKE:Landroid/graphics/Paint$Style;

    .line 20
    .line 21
    invoke-virtual {p1, p2}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 22
    .line 23
    .line 24
    invoke-interface {p4}, Lsy0;->invoke()Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    invoke-virtual {p1, p0}, Landroid/graphics/Paint;->setColor(I)V

    .line 28
    .line 29
    .line 30
    invoke-virtual {p1, v0}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 31
    .line 32
    .line 33
    invoke-virtual {p1, v1}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 34
    .line 35
    .line 36
    return-void
.end method


# virtual methods
.method public draw(Landroid/graphics/Canvas;Ljava/lang/CharSequence;IIFIIILandroid/graphics/Paint;)V
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget p2, p0, Lcom/swmansion/enriched/markdown/spans/ThematicBreakSpan;->lineColor:I

    .line 8
    .line 9
    iget p3, p0, Lcom/swmansion/enriched/markdown/spans/ThematicBreakSpan;->lineHeight:F

    .line 10
    .line 11
    invoke-virtual {p9}, Landroid/graphics/Paint;->getColor()I

    .line 12
    .line 13
    .line 14
    move-result p4

    .line 15
    invoke-virtual {p9}, Landroid/graphics/Paint;->getStrokeWidth()F

    .line 16
    .line 17
    .line 18
    move-result p5

    .line 19
    invoke-virtual {p9}, Landroid/graphics/Paint;->getStyle()Landroid/graphics/Paint$Style;

    .line 20
    .line 21
    .line 22
    move-result-object p7

    .line 23
    invoke-virtual {p9, p2}, Landroid/graphics/Paint;->setColor(I)V

    .line 24
    .line 25
    .line 26
    invoke-virtual {p9, p3}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 27
    .line 28
    .line 29
    sget-object p2, Landroid/graphics/Paint$Style;->STROKE:Landroid/graphics/Paint$Style;

    .line 30
    .line 31
    invoke-virtual {p9, p2}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 32
    .line 33
    .line 34
    int-to-float p2, p6

    .line 35
    iget p3, p0, Lcom/swmansion/enriched/markdown/spans/ThematicBreakSpan;->marginTop:F

    .line 36
    .line 37
    add-float/2addr p2, p3

    .line 38
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/ThematicBreakSpan;->lineHeight:F

    .line 39
    .line 40
    const/high16 p3, 0x40000000    # 2.0f

    .line 41
    .line 42
    div-float/2addr p0, p3

    .line 43
    add-float v2, p0, p2

    .line 44
    .line 45
    invoke-virtual {p1}, Landroid/graphics/Canvas;->getWidth()I

    .line 46
    .line 47
    .line 48
    move-result p0

    .line 49
    int-to-float v3, p0

    .line 50
    const/4 v1, 0x0

    .line 51
    move v4, v2

    .line 52
    move-object v0, p1

    .line 53
    move-object v5, p9

    .line 54
    invoke-virtual/range {v0 .. v5}, Landroid/graphics/Canvas;->drawLine(FFFFLandroid/graphics/Paint;)V

    .line 55
    .line 56
    .line 57
    invoke-virtual {v5, p4}, Landroid/graphics/Paint;->setColor(I)V

    .line 58
    .line 59
    .line 60
    invoke-virtual {v5, p5}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 61
    .line 62
    .line 63
    invoke-virtual {v5, p7}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 64
    .line 65
    .line 66
    return-void
.end method

.method public getSize(Landroid/graphics/Paint;Ljava/lang/CharSequence;IILandroid/graphics/Paint$FontMetricsInt;)I
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget p1, p0, Lcom/swmansion/enriched/markdown/spans/ThematicBreakSpan;->marginTop:F

    .line 5
    .line 6
    iget p2, p0, Lcom/swmansion/enriched/markdown/spans/ThematicBreakSpan;->lineHeight:F

    .line 7
    .line 8
    add-float/2addr p1, p2

    .line 9
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/ThematicBreakSpan;->marginBottom:F

    .line 10
    .line 11
    add-float/2addr p1, p0

    .line 12
    float-to-int p0, p1

    .line 13
    const/4 p1, 0x0

    .line 14
    if-eqz p5, :cond_0

    .line 15
    .line 16
    neg-int p0, p0

    .line 17
    iput p0, p5, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 18
    .line 19
    iput p0, p5, Landroid/graphics/Paint$FontMetricsInt;->top:I

    .line 20
    .line 21
    iput p1, p5, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 22
    .line 23
    iput p1, p5, Landroid/graphics/Paint$FontMetricsInt;->bottom:I

    .line 24
    .line 25
    :cond_0
    return p1
.end method
