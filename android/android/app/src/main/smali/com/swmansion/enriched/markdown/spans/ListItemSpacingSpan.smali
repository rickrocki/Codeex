.class public final Lcom/swmansion/enriched/markdown/spans/ListItemSpacingSpan;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/text/style/LineHeightSpan;


# instance fields
.field private final spacing:F


# direct methods
.method public constructor <init>(F)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lcom/swmansion/enriched/markdown/spans/ListItemSpacingSpan;->spacing:F

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public chooseHeight(Ljava/lang/CharSequence;IIIILandroid/graphics/Paint$FontMetricsInt;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    instance-of p2, p1, Landroid/text/Spanned;

    .line 8
    .line 9
    if-eqz p2, :cond_0

    .line 10
    .line 11
    check-cast p1, Landroid/text/Spanned;

    .line 12
    .line 13
    goto :goto_0

    .line 14
    :cond_0
    const/4 p1, 0x0

    .line 15
    :goto_0
    if-eqz p1, :cond_1

    .line 16
    .line 17
    invoke-interface {p1, p0}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 18
    .line 19
    .line 20
    move-result p1

    .line 21
    if-ne p3, p1, :cond_1

    .line 22
    .line 23
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/ListItemSpacingSpan;->spacing:F

    .line 24
    .line 25
    float-to-int p0, p0

    .line 26
    iget p1, p6, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 27
    .line 28
    add-int/2addr p1, p0

    .line 29
    iput p1, p6, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 30
    .line 31
    iget p1, p6, Landroid/graphics/Paint$FontMetricsInt;->bottom:I

    .line 32
    .line 33
    add-int/2addr p1, p0

    .line 34
    iput p1, p6, Landroid/graphics/Paint$FontMetricsInt;->bottom:I

    .line 35
    .line 36
    :cond_1
    return-void
.end method

.method public final getSpacing()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/ListItemSpacingSpan;->spacing:F

    .line 2
    .line 3
    return p0
.end method
