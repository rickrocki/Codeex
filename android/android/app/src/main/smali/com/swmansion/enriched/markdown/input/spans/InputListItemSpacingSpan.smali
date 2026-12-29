.class public final Lcom/swmansion/enriched/markdown/input/spans/InputListItemSpacingSpan;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/text/style/LineHeightSpan;
.implements Landroid/text/style/UpdateLayout;
.implements Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSpan;


# instance fields
.field private final spacingPx:I


# direct methods
.method public constructor <init>(I)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lcom/swmansion/enriched/markdown/input/spans/InputListItemSpacingSpan;->spacingPx:I

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public chooseHeight(Ljava/lang/CharSequence;IIIILandroid/graphics/Paint$FontMetricsInt;)V
    .locals 0

    .line 1
    if-eqz p6, :cond_0

    .line 2
    .line 3
    iget p4, p0, Lcom/swmansion/enriched/markdown/input/spans/InputListItemSpacingSpan;->spacingPx:I

    .line 4
    .line 5
    if-lez p4, :cond_0

    .line 6
    .line 7
    instance-of p4, p1, Landroid/text/Spanned;

    .line 8
    .line 9
    if-eqz p4, :cond_0

    .line 10
    .line 11
    check-cast p1, Landroid/text/Spanned;

    .line 12
    .line 13
    invoke-interface {p1, p0}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 14
    .line 15
    .line 16
    move-result p1

    .line 17
    if-lt p1, p2, :cond_0

    .line 18
    .line 19
    if-ge p1, p3, :cond_0

    .line 20
    .line 21
    iget p1, p6, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 22
    .line 23
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/spans/InputListItemSpacingSpan;->spacingPx:I

    .line 24
    .line 25
    sub-int/2addr p1, p0

    .line 26
    iput p1, p6, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 27
    .line 28
    iget p1, p6, Landroid/graphics/Paint$FontMetricsInt;->top:I

    .line 29
    .line 30
    sub-int/2addr p1, p0

    .line 31
    iput p1, p6, Landroid/graphics/Paint$FontMetricsInt;->top:I

    .line 32
    .line 33
    :cond_0
    return-void
.end method

.method public final getSpacingPx()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/spans/InputListItemSpacingSpan;->spacingPx:I

    .line 2
    .line 3
    return p0
.end method
