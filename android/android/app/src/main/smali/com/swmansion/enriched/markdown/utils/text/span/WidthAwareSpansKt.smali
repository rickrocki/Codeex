.class public final Lcom/swmansion/enriched/markdown/utils/text/span/WidthAwareSpansKt;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static final prepareWidthAwareSpans(Ljava/lang/CharSequence;IZ)Z
    .locals 6

    .line 1
    instance-of v0, p0, Landroid/text/Spanned;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    check-cast p0, Landroid/text/Spanned;

    .line 6
    .line 7
    goto :goto_0

    .line 8
    :cond_0
    const/4 p0, 0x0

    .line 9
    :goto_0
    const/4 v0, 0x0

    .line 10
    if-nez p0, :cond_1

    .line 11
    .line 12
    return v0

    .line 13
    :cond_1
    const/4 v1, 0x1

    .line 14
    if-gt p1, v1, :cond_2

    .line 15
    .line 16
    return v0

    .line 17
    :cond_2
    sget-object v2, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->Companion:Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$Companion;

    .line 18
    .line 19
    invoke-virtual {v2, p0, p1}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$Companion;->prepareForMeasurement(Ljava/lang/CharSequence;I)Z

    .line 20
    .line 21
    .line 22
    move-result v2

    .line 23
    if-eqz p2, :cond_4

    .line 24
    .line 25
    invoke-interface {p0}, Ljava/lang/CharSequence;->length()I

    .line 26
    .line 27
    .line 28
    move-result p2

    .line 29
    const-class v3, Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 30
    .line 31
    invoke-interface {p0, v0, p2, v3}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object p2

    .line 35
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 36
    .line 37
    .line 38
    array-length v3, p2

    .line 39
    move v4, v0

    .line 40
    :goto_1
    if-ge v4, v3, :cond_4

    .line 41
    .line 42
    aget-object v5, p2, v4

    .line 43
    .line 44
    check-cast v5, Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 45
    .line 46
    invoke-virtual {v5, p0, p1}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->prepareForMeasurement(Landroid/text/Spanned;I)Z

    .line 47
    .line 48
    .line 49
    move-result v5

    .line 50
    if-nez v5, :cond_3

    .line 51
    .line 52
    if-nez v2, :cond_3

    .line 53
    .line 54
    move v2, v0

    .line 55
    goto :goto_2

    .line 56
    :cond_3
    move v2, v1

    .line 57
    :goto_2
    add-int/lit8 v4, v4, 0x1

    .line 58
    .line 59
    goto :goto_1

    .line 60
    :cond_4
    return v2
.end method

.method public static synthetic prepareWidthAwareSpans$default(Ljava/lang/CharSequence;IZILjava/lang/Object;)Z
    .locals 0

    .line 1
    and-int/lit8 p3, p3, 0x4

    .line 2
    .line 3
    if-eqz p3, :cond_0

    .line 4
    .line 5
    const/4 p2, 0x1

    .line 6
    :cond_0
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/utils/text/span/WidthAwareSpansKt;->prepareWidthAwareSpans(Ljava/lang/CharSequence;IZ)Z

    .line 7
    .line 8
    .line 9
    move-result p0

    .line 10
    return p0
.end method
