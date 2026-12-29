.class final Lcom/swmansion/enriched/markdown/renderer/BlockquoteRenderer$BlockquoteBoundaryPaddingSpan;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/text/style/LineHeightSpan;


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/renderer/BlockquoteRenderer;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "BlockquoteBoundaryPaddingSpan"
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
    iput p1, p0, Lcom/swmansion/enriched/markdown/renderer/BlockquoteRenderer$BlockquoteBoundaryPaddingSpan;->padding:I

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
    if-eqz p2, :cond_1

    .line 10
    .line 11
    move-object p2, p1

    .line 12
    check-cast p2, Landroid/text/Spanned;

    .line 13
    .line 14
    invoke-interface {p2, p0}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 15
    .line 16
    .line 17
    move-result p2

    .line 18
    :goto_0
    if-lez p2, :cond_0

    .line 19
    .line 20
    add-int/lit8 p4, p2, -0x1

    .line 21
    .line 22
    invoke-interface {p1, p4}, Ljava/lang/CharSequence;->charAt(I)C

    .line 23
    .line 24
    .line 25
    move-result p4

    .line 26
    const/16 p5, 0xa

    .line 27
    .line 28
    if-ne p4, p5, :cond_0

    .line 29
    .line 30
    add-int/lit8 p2, p2, -0x1

    .line 31
    .line 32
    goto :goto_0

    .line 33
    :cond_0
    if-lt p3, p2, :cond_1

    .line 34
    .line 35
    iget p1, p6, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 36
    .line 37
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockquoteRenderer$BlockquoteBoundaryPaddingSpan;->padding:I

    .line 38
    .line 39
    add-int/2addr p1, p0

    .line 40
    iput p1, p6, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 41
    .line 42
    iget p1, p6, Landroid/graphics/Paint$FontMetricsInt;->bottom:I

    .line 43
    .line 44
    add-int/2addr p1, p0

    .line 45
    iput p1, p6, Landroid/graphics/Paint$FontMetricsInt;->bottom:I

    .line 46
    .line 47
    :cond_1
    return-void
.end method
