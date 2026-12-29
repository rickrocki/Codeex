.class public final Lcom/swmansion/enriched/markdown/input/spans/InputLineHeightSpanKt;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static final applyBodyLineHeightSpan(Landroid/text/Spannable;Lcom/facebook/react/views/text/TextAttributes;)V
    .locals 5

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-interface {p0}, Ljava/lang/CharSequence;->length()I

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    const-class v1, Lcom/swmansion/enriched/markdown/input/spans/InputLineHeightSpan;

    .line 12
    .line 13
    const/4 v2, 0x0

    .line 14
    invoke-interface {p0, v2, v0, v1}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    array-length v1, v0

    .line 22
    move v3, v2

    .line 23
    :goto_0
    if-ge v3, v1, :cond_0

    .line 24
    .line 25
    aget-object v4, v0, v3

    .line 26
    .line 27
    check-cast v4, Lcom/swmansion/enriched/markdown/input/spans/InputLineHeightSpan;

    .line 28
    .line 29
    invoke-interface {p0, v4}, Landroid/text/Spannable;->removeSpan(Ljava/lang/Object;)V

    .line 30
    .line 31
    .line 32
    add-int/lit8 v3, v3, 0x1

    .line 33
    .line 34
    goto :goto_0

    .line 35
    :cond_0
    invoke-virtual {p1}, Lcom/facebook/react/views/text/TextAttributes;->getEffectiveLineHeight()F

    .line 36
    .line 37
    .line 38
    move-result p1

    .line 39
    invoke-interface {p0}, Ljava/lang/CharSequence;->length()I

    .line 40
    .line 41
    .line 42
    move-result v0

    .line 43
    if-eqz v0, :cond_1

    .line 44
    .line 45
    invoke-static {p1}, Ljava/lang/Float;->isNaN(F)Z

    .line 46
    .line 47
    .line 48
    move-result v0

    .line 49
    if-eqz v0, :cond_2

    .line 50
    .line 51
    :cond_1
    return-void

    .line 52
    :cond_2
    new-instance v0, Lcom/swmansion/enriched/markdown/input/spans/InputLineHeightSpan;

    .line 53
    .line 54
    invoke-direct {v0, p1}, Lcom/swmansion/enriched/markdown/input/spans/InputLineHeightSpan;-><init>(F)V

    .line 55
    .line 56
    .line 57
    invoke-interface {p0}, Ljava/lang/CharSequence;->length()I

    .line 58
    .line 59
    .line 60
    move-result p1

    .line 61
    const v1, 0xff0012

    .line 62
    .line 63
    .line 64
    invoke-interface {p0, v0, v2, p1, v1}, Landroid/text/Spannable;->setSpan(Ljava/lang/Object;III)V

    .line 65
    .line 66
    .line 67
    return-void
.end method

.method public static final bodyLineMinimumFontMetrics(Landroid/graphics/Paint;Lcom/facebook/react/views/text/TextAttributes;)Landroid/graphics/Paint$FontMetrics;
    .locals 2

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p1}, Lcom/facebook/react/views/text/TextAttributes;->getEffectiveLineHeight()F

    .line 8
    .line 9
    .line 10
    move-result p1

    .line 11
    invoke-static {p1}, Ljava/lang/Float;->isNaN(F)Z

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    if-eqz v0, :cond_0

    .line 16
    .line 17
    const/4 p0, 0x0

    .line 18
    return-object p0

    .line 19
    :cond_0
    invoke-virtual {p0}, Landroid/graphics/Paint;->getFontMetricsInt()Landroid/graphics/Paint$FontMetricsInt;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 24
    .line 25
    .line 26
    float-to-double v0, p1

    .line 27
    invoke-static {v0, v1}, Ljava/lang/Math;->ceil(D)D

    .line 28
    .line 29
    .line 30
    move-result-wide v0

    .line 31
    double-to-int p1, v0

    .line 32
    const/4 v0, 0x0

    .line 33
    invoke-static {p0, p1, v0, v0, v0}, Lcom/swmansion/enriched/markdown/utils/text/span/ApplyLineHeightKt;->applyLineHeight(Landroid/graphics/Paint$FontMetricsInt;IIII)V

    .line 34
    .line 35
    .line 36
    new-instance p1, Landroid/graphics/Paint$FontMetrics;

    .line 37
    .line 38
    invoke-direct {p1}, Landroid/graphics/Paint$FontMetrics;-><init>()V

    .line 39
    .line 40
    .line 41
    iget v0, p0, Landroid/graphics/Paint$FontMetricsInt;->top:I

    .line 42
    .line 43
    int-to-float v0, v0

    .line 44
    iput v0, p1, Landroid/graphics/Paint$FontMetrics;->top:F

    .line 45
    .line 46
    iget v0, p0, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 47
    .line 48
    int-to-float v0, v0

    .line 49
    iput v0, p1, Landroid/graphics/Paint$FontMetrics;->ascent:F

    .line 50
    .line 51
    iget v0, p0, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 52
    .line 53
    int-to-float v0, v0

    .line 54
    iput v0, p1, Landroid/graphics/Paint$FontMetrics;->descent:F

    .line 55
    .line 56
    iget p0, p0, Landroid/graphics/Paint$FontMetricsInt;->bottom:I

    .line 57
    .line 58
    int-to-float p0, p0

    .line 59
    iput p0, p1, Landroid/graphics/Paint$FontMetrics;->bottom:F

    .line 60
    .line 61
    return-object p1
.end method

.method public static final ensureBodyLineHeightSpan(Landroid/text/Spannable;Lcom/facebook/react/views/text/TextAttributes;)V
    .locals 4

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-interface {p0}, Ljava/lang/CharSequence;->length()I

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    invoke-virtual {p1}, Lcom/facebook/react/views/text/TextAttributes;->getEffectiveLineHeight()F

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    invoke-static {v0}, Ljava/lang/Float;->isNaN(F)Z

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    if-eqz v0, :cond_1

    .line 22
    .line 23
    :cond_0
    return-void

    .line 24
    :cond_1
    invoke-interface {p0}, Ljava/lang/CharSequence;->length()I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    const-class v1, Lcom/swmansion/enriched/markdown/input/spans/InputLineHeightSpan;

    .line 29
    .line 30
    const/4 v2, 0x0

    .line 31
    invoke-interface {p0, v2, v0, v1}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object v0

    .line 35
    check-cast v0, [Lcom/swmansion/enriched/markdown/input/spans/InputLineHeightSpan;

    .line 36
    .line 37
    array-length v1, v0

    .line 38
    const/4 v3, 0x1

    .line 39
    if-ne v1, v3, :cond_2

    .line 40
    .line 41
    aget-object v1, v0, v2

    .line 42
    .line 43
    invoke-interface {p0, v1}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 44
    .line 45
    .line 46
    move-result v1

    .line 47
    if-nez v1, :cond_2

    .line 48
    .line 49
    aget-object v0, v0, v2

    .line 50
    .line 51
    invoke-interface {p0, v0}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 52
    .line 53
    .line 54
    move-result v0

    .line 55
    invoke-interface {p0}, Ljava/lang/CharSequence;->length()I

    .line 56
    .line 57
    .line 58
    move-result v1

    .line 59
    if-ne v0, v1, :cond_2

    .line 60
    .line 61
    return-void

    .line 62
    :cond_2
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/input/spans/InputLineHeightSpanKt;->applyBodyLineHeightSpan(Landroid/text/Spannable;Lcom/facebook/react/views/text/TextAttributes;)V

    .line 63
    .line 64
    .line 65
    return-void
.end method
