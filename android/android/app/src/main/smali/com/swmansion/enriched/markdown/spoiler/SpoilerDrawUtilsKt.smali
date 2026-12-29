.class public final Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawUtilsKt;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static final colorWithAlpha(IF)I
    .locals 2

    .line 1
    invoke-static {p0}, Landroid/graphics/Color;->alpha(I)I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    int-to-float v0, v0

    .line 6
    mul-float/2addr v0, p1

    .line 7
    float-to-int p1, v0

    .line 8
    const/4 v0, 0x0

    .line 9
    const/16 v1, 0xff

    .line 10
    .line 11
    invoke-static {p1, v0, v1}, Lhw3;->c(III)I

    .line 12
    .line 13
    .line 14
    move-result p1

    .line 15
    invoke-static {p0}, Landroid/graphics/Color;->red(I)I

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    invoke-static {p0}, Landroid/graphics/Color;->green(I)I

    .line 20
    .line 21
    .line 22
    move-result v1

    .line 23
    invoke-static {p0}, Landroid/graphics/Color;->blue(I)I

    .line 24
    .line 25
    .line 26
    move-result p0

    .line 27
    invoke-static {p1, v0, v1, p0}, Landroid/graphics/Color;->argb(IIII)I

    .line 28
    .line 29
    .line 30
    move-result p0

    .line 31
    return p0
.end method

.method public static final computeSegmentRect(Landroid/text/Layout;IIILandroid/graphics/Paint$FontMetrics;FF)Lcom/swmansion/enriched/markdown/spoiler/SegmentRect;
    .locals 1

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0, p2}, Landroid/text/Layout;->getPrimaryHorizontal(I)F

    .line 8
    .line 9
    .line 10
    move-result p2

    .line 11
    invoke-virtual {p0, p1}, Landroid/text/Layout;->getLineEnd(I)I

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    if-lt p3, v0, :cond_0

    .line 16
    .line 17
    invoke-virtual {p0, p1}, Landroid/text/Layout;->getLineRight(I)F

    .line 18
    .line 19
    .line 20
    move-result p3

    .line 21
    goto :goto_0

    .line 22
    :cond_0
    invoke-virtual {p0, p3}, Landroid/text/Layout;->getPrimaryHorizontal(I)F

    .line 23
    .line 24
    .line 25
    move-result p3

    .line 26
    :goto_0
    invoke-virtual {p0, p1}, Landroid/text/Layout;->getLineBaseline(I)I

    .line 27
    .line 28
    .line 29
    move-result p0

    .line 30
    int-to-float p0, p0

    .line 31
    invoke-static {p2, p3}, Ljava/lang/Math;->min(FF)F

    .line 32
    .line 33
    .line 34
    move-result p1

    .line 35
    add-float/2addr p1, p5

    .line 36
    invoke-static {p2, p3}, Ljava/lang/Math;->max(FF)F

    .line 37
    .line 38
    .line 39
    move-result p2

    .line 40
    add-float/2addr p2, p5

    .line 41
    iget p3, p4, Landroid/graphics/Paint$FontMetrics;->ascent:F

    .line 42
    .line 43
    add-float/2addr p3, p0

    .line 44
    add-float/2addr p3, p6

    .line 45
    iget p4, p4, Landroid/graphics/Paint$FontMetrics;->descent:F

    .line 46
    .line 47
    add-float/2addr p0, p4

    .line 48
    add-float/2addr p0, p6

    .line 49
    sub-float/2addr p2, p1

    .line 50
    sub-float/2addr p0, p3

    .line 51
    const/4 p4, 0x0

    .line 52
    cmpl-float p5, p2, p4

    .line 53
    .line 54
    if-lez p5, :cond_1

    .line 55
    .line 56
    cmpl-float p4, p0, p4

    .line 57
    .line 58
    if-lez p4, :cond_1

    .line 59
    .line 60
    new-instance p4, Lcom/swmansion/enriched/markdown/spoiler/SegmentRect;

    .line 61
    .line 62
    invoke-direct {p4, p1, p3, p2, p0}, Lcom/swmansion/enriched/markdown/spoiler/SegmentRect;-><init>(FFFF)V

    .line 63
    .line 64
    .line 65
    return-object p4

    .line 66
    :cond_1
    const/4 p0, 0x0

    .line 67
    return-object p0
.end method

.method public static final isConcealedBySpoiler(Landroid/text/Spanned;II)Z
    .locals 3

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-class v0, Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;

    .line 5
    .line 6
    invoke-interface {p0, p1, p2, v0}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    array-length p1, p0

    .line 14
    const/4 p2, 0x0

    .line 15
    move v0, p2

    .line 16
    :goto_0
    if-ge v0, p1, :cond_1

    .line 17
    .line 18
    aget-object v1, p0, v0

    .line 19
    .line 20
    check-cast v1, Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;

    .line 21
    .line 22
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;->getRevealed()Z

    .line 23
    .line 24
    .line 25
    move-result v2

    .line 26
    if-nez v2, :cond_0

    .line 27
    .line 28
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;->getRevealing()Z

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    if-nez v1, :cond_0

    .line 33
    .line 34
    const/4 p0, 0x1

    .line 35
    return p0

    .line 36
    :cond_0
    add-int/lit8 v0, v0, 0x1

    .line 37
    .line 38
    goto :goto_0

    .line 39
    :cond_1
    return p2
.end method
