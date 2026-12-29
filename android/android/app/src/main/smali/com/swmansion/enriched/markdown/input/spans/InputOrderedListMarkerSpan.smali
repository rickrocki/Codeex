.class public final Lcom/swmansion/enriched/markdown/input/spans/InputOrderedListMarkerSpan;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/text/style/LeadingMarginSpan;
.implements Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSpan;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/input/spans/InputOrderedListMarkerSpan$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/input/spans/InputOrderedListMarkerSpan$Companion;

.field private static final INDENT_PER_DEPTH_DP:F = 18.0f

.field private static final MARKER_GAP_DP:F = 4.0f

.field private static final MARKER_WIDTH_DP:F = 18.0f


# instance fields
.field private final depth:I

.field private final indentPerDepth:F

.field private final markerGap:F

.field private final markerWidth:F

.field private final ordinal:I


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/input/spans/InputOrderedListMarkerSpan$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/input/spans/InputOrderedListMarkerSpan$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/input/spans/InputOrderedListMarkerSpan;->Companion:Lcom/swmansion/enriched/markdown/input/spans/InputOrderedListMarkerSpan$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(IIF)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lcom/swmansion/enriched/markdown/input/spans/InputOrderedListMarkerSpan;->depth:I

    .line 5
    .line 6
    iput p2, p0, Lcom/swmansion/enriched/markdown/input/spans/InputOrderedListMarkerSpan;->ordinal:I

    .line 7
    .line 8
    const/high16 p1, 0x41900000    # 18.0f

    .line 9
    .line 10
    mul-float/2addr p1, p3

    .line 11
    iput p1, p0, Lcom/swmansion/enriched/markdown/input/spans/InputOrderedListMarkerSpan;->indentPerDepth:F

    .line 12
    .line 13
    iput p1, p0, Lcom/swmansion/enriched/markdown/input/spans/InputOrderedListMarkerSpan;->markerWidth:F

    .line 14
    .line 15
    const/high16 p1, 0x40800000    # 4.0f

    .line 16
    .line 17
    mul-float/2addr p3, p1

    .line 18
    iput p3, p0, Lcom/swmansion/enriched/markdown/input/spans/InputOrderedListMarkerSpan;->markerGap:F

    .line 19
    .line 20
    return-void
.end method


# virtual methods
.method public drawLeadingMargin(Landroid/graphics/Canvas;Landroid/graphics/Paint;IIIIILjava/lang/CharSequence;IIZLandroid/text/Layout;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    if-eqz p11, :cond_0

    .line 8
    .line 9
    instance-of p5, p8, Landroid/text/Spanned;

    .line 10
    .line 11
    if-eqz p5, :cond_1

    .line 12
    .line 13
    check-cast p8, Landroid/text/Spanned;

    .line 14
    .line 15
    invoke-interface {p8, p0}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 16
    .line 17
    .line 18
    move-result p5

    .line 19
    if-eq p5, p9, :cond_1

    .line 20
    .line 21
    :cond_0
    return-void

    .line 22
    :cond_1
    iget p5, p0, Lcom/swmansion/enriched/markdown/input/spans/InputOrderedListMarkerSpan;->ordinal:I

    .line 23
    .line 24
    const-string p7, "."

    .line 25
    .line 26
    if-gez p4, :cond_2

    .line 27
    .line 28
    invoke-static {p5, p7}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object p5

    .line 32
    goto :goto_0

    .line 33
    :cond_2
    new-instance p8, Ljava/lang/StringBuilder;

    .line 34
    .line 35
    invoke-direct {p8}, Ljava/lang/StringBuilder;-><init>()V

    .line 36
    .line 37
    .line 38
    invoke-virtual {p8, p5}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 39
    .line 40
    .line 41
    invoke-virtual {p8, p7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 42
    .line 43
    .line 44
    invoke-virtual {p8}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 45
    .line 46
    .line 47
    move-result-object p5

    .line 48
    :goto_0
    invoke-virtual {p2}, Landroid/graphics/Paint;->getTextAlign()Landroid/graphics/Paint$Align;

    .line 49
    .line 50
    .line 51
    move-result-object p7

    .line 52
    if-gez p4, :cond_3

    .line 53
    .line 54
    sget-object p8, Landroid/graphics/Paint$Align;->LEFT:Landroid/graphics/Paint$Align;

    .line 55
    .line 56
    goto :goto_1

    .line 57
    :cond_3
    sget-object p8, Landroid/graphics/Paint$Align;->RIGHT:Landroid/graphics/Paint$Align;

    .line 58
    .line 59
    :goto_1
    invoke-virtual {p2, p8}, Landroid/graphics/Paint;->setTextAlign(Landroid/graphics/Paint$Align;)V

    .line 60
    .line 61
    .line 62
    int-to-float p3, p3

    .line 63
    iget p8, p0, Lcom/swmansion/enriched/markdown/input/spans/InputOrderedListMarkerSpan;->depth:I

    .line 64
    .line 65
    int-to-float p8, p8

    .line 66
    iget p9, p0, Lcom/swmansion/enriched/markdown/input/spans/InputOrderedListMarkerSpan;->indentPerDepth:F

    .line 67
    .line 68
    mul-float/2addr p8, p9

    .line 69
    iget p9, p0, Lcom/swmansion/enriched/markdown/input/spans/InputOrderedListMarkerSpan;->markerWidth:F

    .line 70
    .line 71
    add-float/2addr p8, p9

    .line 72
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/spans/InputOrderedListMarkerSpan;->markerGap:F

    .line 73
    .line 74
    sub-float/2addr p8, p0

    .line 75
    int-to-float p0, p4

    .line 76
    mul-float/2addr p8, p0

    .line 77
    add-float/2addr p8, p3

    .line 78
    int-to-float p0, p6

    .line 79
    invoke-virtual {p1, p5, p8, p0, p2}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    .line 80
    .line 81
    .line 82
    invoke-virtual {p2, p7}, Landroid/graphics/Paint;->setTextAlign(Landroid/graphics/Paint$Align;)V

    .line 83
    .line 84
    .line 85
    return-void
.end method

.method public final getDepth()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/spans/InputOrderedListMarkerSpan;->depth:I

    .line 2
    .line 3
    return p0
.end method

.method public getLeadingMargin(Z)I
    .locals 1

    .line 1
    iget p1, p0, Lcom/swmansion/enriched/markdown/input/spans/InputOrderedListMarkerSpan;->depth:I

    .line 2
    .line 3
    int-to-float p1, p1

    .line 4
    iget v0, p0, Lcom/swmansion/enriched/markdown/input/spans/InputOrderedListMarkerSpan;->indentPerDepth:F

    .line 5
    .line 6
    mul-float/2addr p1, v0

    .line 7
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/spans/InputOrderedListMarkerSpan;->markerWidth:F

    .line 8
    .line 9
    add-float/2addr p1, p0

    .line 10
    float-to-int p0, p1

    .line 11
    return p0
.end method
