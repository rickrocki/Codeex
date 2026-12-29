.class public final Lcom/swmansion/enriched/markdown/input/spans/InputLineHeightSpan;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/text/style/LineHeightSpan;
.implements Landroid/text/style/UpdateLayout;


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
    iput p1, p0, Lcom/swmansion/enriched/markdown/input/spans/InputLineHeightSpan;->lineHeight:I

    .line 11
    .line 12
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
    instance-of p4, p1, Landroid/text/Spanned;

    .line 8
    .line 9
    if-eqz p4, :cond_0

    .line 10
    .line 11
    move-object p4, p1

    .line 12
    check-cast p4, Landroid/text/Spanned;

    .line 13
    .line 14
    const-class p5, Lcom/swmansion/enriched/markdown/input/spans/InputHeadingSpan;

    .line 15
    .line 16
    invoke-interface {p4, p2, p3, p5}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object p4

    .line 20
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    array-length p4, p4

    .line 24
    if-eqz p4, :cond_0

    .line 25
    .line 26
    return-void

    .line 27
    :cond_0
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/spans/InputLineHeightSpan;->lineHeight:I

    .line 28
    .line 29
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 30
    .line 31
    .line 32
    move-result p1

    .line 33
    invoke-static {p6, p0, p2, p3, p1}, Lcom/swmansion/enriched/markdown/utils/text/span/ApplyLineHeightKt;->applyLineHeight(Landroid/graphics/Paint$FontMetricsInt;IIII)V

    .line 34
    .line 35
    .line 36
    return-void
.end method
