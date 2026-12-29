.class public final Lcom/facebook/react/views/text/internal/span/TextInlineViewPlaceholderSpan;
.super Landroid/text/style/ReplacementSpan;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/views/text/internal/span/ReactSpan;


# instance fields
.field private final height:I

.field private final reactTag:I

.field private final width:I


# direct methods
.method public constructor <init>(III)V
    .locals 0

    .line 1
    invoke-direct {p0}, Landroid/text/style/ReplacementSpan;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lcom/facebook/react/views/text/internal/span/TextInlineViewPlaceholderSpan;->reactTag:I

    .line 5
    .line 6
    iput p2, p0, Lcom/facebook/react/views/text/internal/span/TextInlineViewPlaceholderSpan;->width:I

    .line 7
    .line 8
    iput p3, p0, Lcom/facebook/react/views/text/internal/span/TextInlineViewPlaceholderSpan;->height:I

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public draw(Landroid/graphics/Canvas;Ljava/lang/CharSequence;IIFIIILandroid/graphics/Paint;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public final getHeight()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/internal/span/TextInlineViewPlaceholderSpan;->height:I

    .line 2
    .line 3
    return p0
.end method

.method public final getReactTag()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/internal/span/TextInlineViewPlaceholderSpan;->reactTag:I

    .line 2
    .line 3
    return p0
.end method

.method public getSize(Landroid/graphics/Paint;Ljava/lang/CharSequence;IILandroid/graphics/Paint$FontMetricsInt;)I
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    if-eqz p5, :cond_0

    .line 5
    .line 6
    iget p1, p0, Lcom/facebook/react/views/text/internal/span/TextInlineViewPlaceholderSpan;->height:I

    .line 7
    .line 8
    neg-int p1, p1

    .line 9
    iput p1, p5, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 10
    .line 11
    const/4 p2, 0x0

    .line 12
    iput p2, p5, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 13
    .line 14
    iput p1, p5, Landroid/graphics/Paint$FontMetricsInt;->top:I

    .line 15
    .line 16
    iput p2, p5, Landroid/graphics/Paint$FontMetricsInt;->bottom:I

    .line 17
    .line 18
    :cond_0
    iget p0, p0, Lcom/facebook/react/views/text/internal/span/TextInlineViewPlaceholderSpan;->width:I

    .line 19
    .line 20
    return p0
.end method

.method public final getWidth()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/internal/span/TextInlineViewPlaceholderSpan;->width:I

    .line 2
    .line 3
    return p0
.end method
