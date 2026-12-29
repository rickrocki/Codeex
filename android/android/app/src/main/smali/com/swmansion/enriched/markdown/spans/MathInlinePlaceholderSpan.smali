.class public final Lcom/swmansion/enriched/markdown/spans/MathInlinePlaceholderSpan;
.super Landroid/text/style/ReplacementSpan;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final synthetic W:I


# instance fields
.field private final metrics:Lcom/swmansion/enriched/markdown/spans/MathMetrics;


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/spans/MathMetrics;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Landroid/text/style/ReplacementSpan;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/MathInlinePlaceholderSpan;->metrics:Lcom/swmansion/enriched/markdown/spans/MathMetrics;

    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public draw(Landroid/graphics/Canvas;Ljava/lang/CharSequence;IIFIIILandroid/graphics/Paint;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public getSize(Landroid/graphics/Paint;Ljava/lang/CharSequence;IILandroid/graphics/Paint$FontMetricsInt;)I
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    if-eqz p5, :cond_0

    .line 5
    .line 6
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/spans/MathInlinePlaceholderSpan;->metrics:Lcom/swmansion/enriched/markdown/spans/MathMetrics;

    .line 7
    .line 8
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spans/MathMetrics;->getAscent()F

    .line 9
    .line 10
    .line 11
    move-result p1

    .line 12
    invoke-static {p1}, Lhj3;->b(F)I

    .line 13
    .line 14
    .line 15
    move-result p1

    .line 16
    neg-int p1, p1

    .line 17
    iput p1, p5, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 18
    .line 19
    iput p1, p5, Landroid/graphics/Paint$FontMetricsInt;->top:I

    .line 20
    .line 21
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/spans/MathInlinePlaceholderSpan;->metrics:Lcom/swmansion/enriched/markdown/spans/MathMetrics;

    .line 22
    .line 23
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spans/MathMetrics;->getDescent()F

    .line 24
    .line 25
    .line 26
    move-result p1

    .line 27
    invoke-static {p1}, Lhj3;->b(F)I

    .line 28
    .line 29
    .line 30
    move-result p1

    .line 31
    iput p1, p5, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 32
    .line 33
    iput p1, p5, Landroid/graphics/Paint$FontMetricsInt;->bottom:I

    .line 34
    .line 35
    :cond_0
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/MathInlinePlaceholderSpan;->metrics:Lcom/swmansion/enriched/markdown/spans/MathMetrics;

    .line 36
    .line 37
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spans/MathMetrics;->getWidth()I

    .line 38
    .line 39
    .line 40
    move-result p0

    .line 41
    return p0
.end method
