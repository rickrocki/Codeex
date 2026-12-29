.class public final Lcom/swmansion/enriched/markdown/spans/MarginBottomSpan;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/text/style/LineHeightSpan;


# instance fields
.field private final marginBottom:F


# direct methods
.method public constructor <init>(F)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lcom/swmansion/enriched/markdown/spans/MarginBottomSpan;->marginBottom:F

    .line 5
    .line 6
    return-void
.end method

.method private final hasContentAfter(Ljava/lang/CharSequence;I)Z
    .locals 3

    .line 1
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    const/4 v0, 0x0

    .line 6
    if-lt p2, p0, :cond_0

    .line 7
    .line 8
    return v0

    .line 9
    :cond_0
    invoke-interface {p1, p2}, Ljava/lang/CharSequence;->charAt(I)C

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    const/16 v1, 0xa

    .line 14
    .line 15
    const/4 v2, 0x1

    .line 16
    if-ne p0, v1, :cond_3

    .line 17
    .line 18
    add-int/2addr p2, v2

    .line 19
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 20
    .line 21
    .line 22
    move-result p0

    .line 23
    if-lt p2, p0, :cond_1

    .line 24
    .line 25
    return v0

    .line 26
    :cond_1
    invoke-interface {p1, p2}, Ljava/lang/CharSequence;->charAt(I)C

    .line 27
    .line 28
    .line 29
    move-result p0

    .line 30
    if-eq p0, v1, :cond_2

    .line 31
    .line 32
    return v2

    .line 33
    :cond_2
    return v0

    .line 34
    :cond_3
    return v2
.end method


# virtual methods
.method public chooseHeight(Ljava/lang/CharSequence;IIIILandroid/graphics/Paint$FontMetricsInt;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    if-le p3, p2, :cond_2

    .line 8
    .line 9
    add-int/lit8 p4, p3, -0x1

    .line 10
    .line 11
    invoke-interface {p1, p4}, Ljava/lang/CharSequence;->charAt(I)C

    .line 12
    .line 13
    .line 14
    move-result p4

    .line 15
    const/16 p5, 0xa

    .line 16
    .line 17
    if-ne p4, p5, :cond_2

    .line 18
    .line 19
    iget p4, p0, Lcom/swmansion/enriched/markdown/spans/MarginBottomSpan;->marginBottom:F

    .line 20
    .line 21
    float-to-int p4, p4

    .line 22
    sub-int v0, p3, p2

    .line 23
    .line 24
    const/4 v1, 0x1

    .line 25
    if-ne v0, v1, :cond_1

    .line 26
    .line 27
    invoke-interface {p1, p2}, Ljava/lang/CharSequence;->charAt(I)C

    .line 28
    .line 29
    .line 30
    move-result p2

    .line 31
    if-ne p2, p5, :cond_1

    .line 32
    .line 33
    invoke-direct {p0, p1, p3}, Lcom/swmansion/enriched/markdown/spans/MarginBottomSpan;->hasContentAfter(Ljava/lang/CharSequence;I)Z

    .line 34
    .line 35
    .line 36
    move-result p0

    .line 37
    const/4 p1, 0x0

    .line 38
    if-eqz p0, :cond_0

    .line 39
    .line 40
    iput p1, p6, Landroid/graphics/Paint$FontMetricsInt;->top:I

    .line 41
    .line 42
    iput p1, p6, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 43
    .line 44
    iput p4, p6, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 45
    .line 46
    iput p4, p6, Landroid/graphics/Paint$FontMetricsInt;->bottom:I

    .line 47
    .line 48
    return-void

    .line 49
    :cond_0
    iput p1, p6, Landroid/graphics/Paint$FontMetricsInt;->top:I

    .line 50
    .line 51
    iput p1, p6, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 52
    .line 53
    iput p1, p6, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 54
    .line 55
    iput p1, p6, Landroid/graphics/Paint$FontMetricsInt;->bottom:I

    .line 56
    .line 57
    return-void

    .line 58
    :cond_1
    invoke-direct {p0, p1, p3}, Lcom/swmansion/enriched/markdown/spans/MarginBottomSpan;->hasContentAfter(Ljava/lang/CharSequence;I)Z

    .line 59
    .line 60
    .line 61
    move-result p0

    .line 62
    if-eqz p0, :cond_2

    .line 63
    .line 64
    iget p0, p6, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 65
    .line 66
    add-int/2addr p0, p4

    .line 67
    iput p0, p6, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 68
    .line 69
    iget p0, p6, Landroid/graphics/Paint$FontMetricsInt;->bottom:I

    .line 70
    .line 71
    add-int/2addr p0, p4

    .line 72
    iput p0, p6, Landroid/graphics/Paint$FontMetricsInt;->bottom:I

    .line 73
    .line 74
    :cond_2
    return-void
.end method

.method public final getMarginBottom()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/MarginBottomSpan;->marginBottom:F

    .line 2
    .line 3
    return p0
.end method
