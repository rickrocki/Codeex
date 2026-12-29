.class final Lcom/swmansion/enriched/markdown/renderer/CodeBlockRenderer$CodeBlockBoundaryPaddingSpan;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/text/style/LineHeightSpan;


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/renderer/CodeBlockRenderer;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "CodeBlockBoundaryPaddingSpan"
.end annotation


# instance fields
.field private final padding:I


# direct methods
.method public constructor <init>(I)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lcom/swmansion/enriched/markdown/renderer/CodeBlockRenderer$CodeBlockBoundaryPaddingSpan;->padding:I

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
    instance-of p4, p1, Landroid/text/Spanned;

    .line 8
    .line 9
    if-nez p4, :cond_0

    .line 10
    .line 11
    return-void

    .line 12
    :cond_0
    move-object p4, p1

    .line 13
    check-cast p4, Landroid/text/Spanned;

    .line 14
    .line 15
    invoke-interface {p4, p0}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 16
    .line 17
    .line 18
    move-result p5

    .line 19
    invoke-interface {p4, p0}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 20
    .line 21
    .line 22
    move-result p4

    .line 23
    if-ne p2, p5, :cond_1

    .line 24
    .line 25
    iget p2, p6, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 26
    .line 27
    iget p5, p0, Lcom/swmansion/enriched/markdown/renderer/CodeBlockRenderer$CodeBlockBoundaryPaddingSpan;->padding:I

    .line 28
    .line 29
    sub-int/2addr p2, p5

    .line 30
    iput p2, p6, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 31
    .line 32
    iget p2, p6, Landroid/graphics/Paint$FontMetricsInt;->top:I

    .line 33
    .line 34
    sub-int/2addr p2, p5

    .line 35
    iput p2, p6, Landroid/graphics/Paint$FontMetricsInt;->top:I

    .line 36
    .line 37
    :cond_1
    if-eq p3, p4, :cond_3

    .line 38
    .line 39
    if-gt p4, p3, :cond_2

    .line 40
    .line 41
    add-int/lit8 p4, p4, -0x1

    .line 42
    .line 43
    invoke-interface {p1, p4}, Ljava/lang/CharSequence;->charAt(I)C

    .line 44
    .line 45
    .line 46
    move-result p1

    .line 47
    const/16 p2, 0xa

    .line 48
    .line 49
    if-eq p1, p2, :cond_3

    .line 50
    .line 51
    :cond_2
    return-void

    .line 52
    :cond_3
    iget p1, p6, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 53
    .line 54
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/CodeBlockRenderer$CodeBlockBoundaryPaddingSpan;->padding:I

    .line 55
    .line 56
    add-int/2addr p1, p0

    .line 57
    iput p1, p6, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 58
    .line 59
    iget p1, p6, Landroid/graphics/Paint$FontMetricsInt;->bottom:I

    .line 60
    .line 61
    add-int/2addr p1, p0

    .line 62
    iput p1, p6, Landroid/graphics/Paint$FontMetricsInt;->bottom:I

    .line 63
    .line 64
    return-void
.end method
