.class public final Lcom/facebook/react/views/text/internal/span/CustomLineHeightSpan;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/text/style/LineHeightSpan;
.implements Lcom/facebook/react/views/text/internal/span/ReactSpan;


# instance fields
.field private final lineHeight:I


# direct methods
.method public constructor <init>(F)V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    float-to-double v0, p1

    .line 5
    invoke-static {v0, v1}, Ljava/lang/Math;->ceil(D)D

    .line 6
    .line 7
    .line 8
    move-result-wide v0

    .line 9
    double-to-int p1, v0

    .line 10
    iput p1, p0, Lcom/facebook/react/views/text/internal/span/CustomLineHeightSpan;->lineHeight:I

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public chooseHeight(Ljava/lang/CharSequence;IIIILandroid/graphics/Paint$FontMetricsInt;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget p0, p0, Lcom/facebook/react/views/text/internal/span/CustomLineHeightSpan;->lineHeight:I

    .line 8
    .line 9
    iget p4, p6, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 10
    .line 11
    neg-int p5, p4

    .line 12
    iget v0, p6, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 13
    .line 14
    add-int/2addr p5, v0

    .line 15
    sub-int/2addr p0, p5

    .line 16
    int-to-float p0, p0

    .line 17
    const/high16 p5, 0x40000000    # 2.0f

    .line 18
    .line 19
    div-float/2addr p0, p5

    .line 20
    float-to-double v0, p0

    .line 21
    invoke-static {v0, v1}, Ljava/lang/Math;->ceil(D)D

    .line 22
    .line 23
    .line 24
    move-result-wide v2

    .line 25
    double-to-float p0, v2

    .line 26
    float-to-int p0, p0

    .line 27
    sub-int/2addr p4, p0

    .line 28
    iput p4, p6, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 29
    .line 30
    iget p0, p6, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 31
    .line 32
    invoke-static {v0, v1}, Ljava/lang/Math;->floor(D)D

    .line 33
    .line 34
    .line 35
    move-result-wide p4

    .line 36
    double-to-float p4, p4

    .line 37
    float-to-int p4, p4

    .line 38
    add-int/2addr p0, p4

    .line 39
    iput p0, p6, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 40
    .line 41
    if-nez p2, :cond_0

    .line 42
    .line 43
    iget p0, p6, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 44
    .line 45
    iput p0, p6, Landroid/graphics/Paint$FontMetricsInt;->top:I

    .line 46
    .line 47
    :cond_0
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 48
    .line 49
    .line 50
    move-result p0

    .line 51
    if-ne p3, p0, :cond_1

    .line 52
    .line 53
    iget p0, p6, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 54
    .line 55
    iput p0, p6, Landroid/graphics/Paint$FontMetricsInt;->bottom:I

    .line 56
    .line 57
    :cond_1
    return-void
.end method

.method public final getLineHeight()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/internal/span/CustomLineHeightSpan;->lineHeight:I

    .line 2
    .line 3
    return p0
.end method
