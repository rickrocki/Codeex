.class public final Lcom/swmansion/enriched/markdown/utils/text/span/ApplyLineHeightKt;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static final applyLineHeight(Landroid/graphics/Paint$FontMetricsInt;IIII)V
    .locals 5

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget v0, p0, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 5
    .line 6
    neg-int v1, v0

    .line 7
    iget v2, p0, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 8
    .line 9
    add-int/2addr v1, v2

    .line 10
    sub-int/2addr p1, v1

    .line 11
    if-lez p1, :cond_0

    .line 12
    .line 13
    int-to-float p1, p1

    .line 14
    const/high16 v1, 0x40000000    # 2.0f

    .line 15
    .line 16
    div-float/2addr p1, v1

    .line 17
    float-to-double v1, p1

    .line 18
    invoke-static {v1, v2}, Ljava/lang/Math;->ceil(D)D

    .line 19
    .line 20
    .line 21
    move-result-wide v3

    .line 22
    double-to-float p1, v3

    .line 23
    float-to-int p1, p1

    .line 24
    sub-int/2addr v0, p1

    .line 25
    iput v0, p0, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 26
    .line 27
    iget p1, p0, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 28
    .line 29
    invoke-static {v1, v2}, Ljava/lang/Math;->floor(D)D

    .line 30
    .line 31
    .line 32
    move-result-wide v0

    .line 33
    double-to-float v0, v0

    .line 34
    float-to-int v0, v0

    .line 35
    add-int v2, p1, v0

    .line 36
    .line 37
    iput v2, p0, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 38
    .line 39
    :cond_0
    if-nez p2, :cond_1

    .line 40
    .line 41
    iget p1, p0, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 42
    .line 43
    iput p1, p0, Landroid/graphics/Paint$FontMetricsInt;->top:I

    .line 44
    .line 45
    :cond_1
    if-ne p3, p4, :cond_2

    .line 46
    .line 47
    iput v2, p0, Landroid/graphics/Paint$FontMetricsInt;->bottom:I

    .line 48
    .line 49
    :cond_2
    return-void
.end method
