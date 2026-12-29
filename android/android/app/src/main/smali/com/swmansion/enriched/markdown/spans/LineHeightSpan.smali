.class public final Lcom/swmansion/enriched/markdown/spans/LineHeightSpan;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/text/style/LineHeightSpan;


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
    iput p1, p0, Lcom/swmansion/enriched/markdown/spans/LineHeightSpan;->lineHeight:I

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public chooseHeight(Ljava/lang/CharSequence;IIIILandroid/graphics/Paint$FontMetricsInt;)V
    .locals 0

    .line 1
    if-eqz p6, :cond_0

    .line 2
    .line 3
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/LineHeightSpan;->lineHeight:I

    .line 4
    .line 5
    iget p1, p6, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 6
    .line 7
    neg-int p2, p1

    .line 8
    iget p3, p6, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 9
    .line 10
    add-int/2addr p2, p3

    .line 11
    sub-int/2addr p0, p2

    .line 12
    if-gtz p0, :cond_1

    .line 13
    .line 14
    :cond_0
    return-void

    .line 15
    :cond_1
    int-to-float p0, p0

    .line 16
    const/high16 p2, 0x40000000    # 2.0f

    .line 17
    .line 18
    div-float/2addr p0, p2

    .line 19
    float-to-double p2, p0

    .line 20
    invoke-static {p2, p3}, Ljava/lang/Math;->ceil(D)D

    .line 21
    .line 22
    .line 23
    move-result-wide p4

    .line 24
    double-to-float p0, p4

    .line 25
    float-to-int p0, p0

    .line 26
    sub-int/2addr p1, p0

    .line 27
    iput p1, p6, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 28
    .line 29
    iget p0, p6, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 30
    .line 31
    invoke-static {p2, p3}, Ljava/lang/Math;->floor(D)D

    .line 32
    .line 33
    .line 34
    move-result-wide p1

    .line 35
    double-to-float p1, p1

    .line 36
    float-to-int p1, p1

    .line 37
    add-int/2addr p0, p1

    .line 38
    iput p0, p6, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 39
    .line 40
    return-void
.end method
