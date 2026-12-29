.class public final Lcom/facebook/react/views/text/internal/span/ReactStrikethroughSpan;
.super Lcom/facebook/react/views/text/internal/span/CanvasEffectSpan;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/views/text/internal/span/ReactSpan;


# instance fields
.field private final color:I

.field private final style:Lcom/facebook/react/views/text/TextDecorationStyle;


# direct methods
.method public constructor <init>()V
    .locals 3

    .line 19
    const/4 v0, 0x0

    const/4 v1, 0x3

    const/4 v2, 0x0

    invoke-direct {p0, v2, v0, v1, v0}, Lcom/facebook/react/views/text/internal/span/ReactStrikethroughSpan;-><init>(ILcom/facebook/react/views/text/TextDecorationStyle;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    return-void
.end method

.method public constructor <init>(ILcom/facebook/react/views/text/TextDecorationStyle;)V
    .locals 0

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    invoke-direct {p0}, Lcom/facebook/react/views/text/internal/span/CanvasEffectSpan;-><init>()V

    .line 17
    iput p1, p0, Lcom/facebook/react/views/text/internal/span/ReactStrikethroughSpan;->color:I

    .line 18
    iput-object p2, p0, Lcom/facebook/react/views/text/internal/span/ReactStrikethroughSpan;->style:Lcom/facebook/react/views/text/TextDecorationStyle;

    return-void
.end method

.method public synthetic constructor <init>(ILcom/facebook/react/views/text/TextDecorationStyle;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 1
    and-int/lit8 p4, p3, 0x1

    .line 2
    .line 3
    if-eqz p4, :cond_0

    .line 4
    .line 5
    const/4 p1, 0x0

    .line 6
    :cond_0
    and-int/lit8 p3, p3, 0x2

    .line 7
    .line 8
    if-eqz p3, :cond_1

    .line 9
    .line 10
    sget-object p2, Lcom/facebook/react/views/text/TextDecorationStyle;->SOLID:Lcom/facebook/react/views/text/TextDecorationStyle;

    .line 11
    .line 12
    :cond_1
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/views/text/internal/span/ReactStrikethroughSpan;-><init>(ILcom/facebook/react/views/text/TextDecorationStyle;)V

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public static synthetic a(Landroid/graphics/Paint;FF)F
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/facebook/react/views/text/internal/span/ReactStrikethroughSpan;->onDraw$lambda$0(Landroid/graphics/Paint;FF)F

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private static final onDraw$lambda$0(Landroid/graphics/Paint;FF)F
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Landroid/graphics/Paint;->getFontMetrics()Landroid/graphics/Paint$FontMetrics;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    iget p2, p0, Landroid/graphics/Paint$FontMetrics;->ascent:F

    .line 9
    .line 10
    iget p0, p0, Landroid/graphics/Paint$FontMetrics;->descent:F

    .line 11
    .line 12
    add-float/2addr p2, p0

    .line 13
    const/high16 p0, 0x40000000    # 2.0f

    .line 14
    .line 15
    div-float/2addr p2, p0

    .line 16
    add-float/2addr p2, p1

    .line 17
    const/high16 p0, 0x3f800000    # 1.0f

    .line 18
    .line 19
    add-float/2addr p2, p0

    .line 20
    return p2
.end method


# virtual methods
.method public onDraw(IILandroid/graphics/Canvas;Landroid/text/Layout;)V
    .locals 7

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget v4, p0, Lcom/facebook/react/views/text/internal/span/ReactStrikethroughSpan;->color:I

    .line 8
    .line 9
    iget-object v5, p0, Lcom/facebook/react/views/text/internal/span/ReactStrikethroughSpan;->style:Lcom/facebook/react/views/text/TextDecorationStyle;

    .line 10
    .line 11
    new-instance v6, La32;

    .line 12
    .line 13
    const/4 p0, 0x2

    .line 14
    invoke-direct {v6, p0}, La32;-><init>(B)V

    .line 15
    .line 16
    .line 17
    move v0, p1

    .line 18
    move v1, p2

    .line 19
    move-object v2, p3

    .line 20
    move-object v3, p4

    .line 21
    invoke-static/range {v0 .. v6}, Lcom/facebook/react/views/text/TextDecorationStyleKt;->drawSpannedDecoration(IILandroid/graphics/Canvas;Landroid/text/Layout;ILcom/facebook/react/views/text/TextDecorationStyle;Lkotlin/jvm/functions/Function3;)V

    .line 22
    .line 23
    .line 24
    return-void
.end method
