.class public final Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;
.super Landroid/text/style/MetricAffectingSpan;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/text/style/LeadingMarginSpan;
.implements Landroid/text/style/LineBackgroundSpan;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan$Companion;
    }
.end annotation


# static fields
.field private static final BOLD_ITALIC_MASK:I = 0x3

.field public static final Companion:Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan$Companion;

.field private static final LEVEL_INDENT_DP:F = 10.0f

.field private static final sharedBackgroundPaint:Landroid/graphics/Paint;

.field private static final sharedBorderPaint:Landroid/graphics/Paint;


# instance fields
.field private final blockStyle:Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

.field private final blockquoteStyle:Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

.field private boxLeft:F

.field private boxRight:F

.field private cachedSpansByPosition:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/Integer;",
            "[",
            "Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;",
            ">;"
        }
    .end annotation
.end field

.field private cachedText:Ljava/lang/CharSequence;

.field private final context:Landroid/content/Context;

.field private final depth:I

.field private final levelIndent:F

.field private final levelSpacing:F

.field private final path:Landroid/graphics/Path;

.field private final radiiArray:[F

.field private final rect:Landroid/graphics/RectF;

.field private final styleCache:Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;


# direct methods
.method static constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->Companion:Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan$Companion;

    .line 8
    .line 9
    new-instance v0, Landroid/graphics/Paint;

    .line 10
    .line 11
    const/4 v1, 0x1

    .line 12
    invoke-direct {v0, v1}, Landroid/graphics/Paint;-><init>(I)V

    .line 13
    .line 14
    .line 15
    sget-object v2, Landroid/graphics/Paint$Style;->FILL:Landroid/graphics/Paint$Style;

    .line 16
    .line 17
    invoke-virtual {v0, v2}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 18
    .line 19
    .line 20
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->sharedBorderPaint:Landroid/graphics/Paint;

    .line 21
    .line 22
    new-instance v0, Landroid/graphics/Paint;

    .line 23
    .line 24
    invoke-direct {v0, v1}, Landroid/graphics/Paint;-><init>(I)V

    .line 25
    .line 26
    .line 27
    invoke-virtual {v0, v2}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 28
    .line 29
    .line 30
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->sharedBackgroundPaint:Landroid/graphics/Paint;

    .line 31
    .line 32
    return-void
.end method

.method public constructor <init>(Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;ILandroid/content/Context;Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Landroid/text/style/MetricAffectingSpan;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->blockquoteStyle:Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 14
    .line 15
    iput p2, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->depth:I

    .line 16
    .line 17
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->context:Landroid/content/Context;

    .line 18
    .line 19
    iput-object p4, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->styleCache:Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 20
    .line 21
    invoke-virtual {p3}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 22
    .line 23
    .line 24
    move-result-object p2

    .line 25
    invoke-virtual {p2}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 26
    .line 27
    .line 28
    move-result-object p2

    .line 29
    iget p2, p2, Landroid/util/DisplayMetrics;->density:F

    .line 30
    .line 31
    const/high16 p3, 0x41200000    # 10.0f

    .line 32
    .line 33
    mul-float/2addr p2, p3

    .line 34
    iput p2, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->levelIndent:F

    .line 35
    .line 36
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getBorderWidth()F

    .line 37
    .line 38
    .line 39
    move-result p3

    .line 40
    add-float/2addr p3, p2

    .line 41
    iput p3, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->levelSpacing:F

    .line 42
    .line 43
    new-instance p2, Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

    .line 44
    .line 45
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getFontSize()F

    .line 46
    .line 47
    .line 48
    move-result p3

    .line 49
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getFontFamily()Ljava/lang/String;

    .line 50
    .line 51
    .line 52
    move-result-object p4

    .line 53
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getFontWeight()Ljava/lang/String;

    .line 54
    .line 55
    .line 56
    move-result-object v0

    .line 57
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getColor()I

    .line 58
    .line 59
    .line 60
    move-result p1

    .line 61
    invoke-direct {p2, p3, p4, v0, p1}, Lcom/swmansion/enriched/markdown/renderer/BlockStyle;-><init>(FLjava/lang/String;Ljava/lang/String;I)V

    .line 62
    .line 63
    .line 64
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->blockStyle:Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

    .line 65
    .line 66
    new-instance p1, Ljava/util/LinkedHashMap;

    .line 67
    .line 68
    invoke-direct {p1}, Ljava/util/LinkedHashMap;-><init>()V

    .line 69
    .line 70
    .line 71
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->cachedSpansByPosition:Ljava/util/Map;

    .line 72
    .line 73
    new-instance p1, Landroid/graphics/Path;

    .line 74
    .line 75
    invoke-direct {p1}, Landroid/graphics/Path;-><init>()V

    .line 76
    .line 77
    .line 78
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->path:Landroid/graphics/Path;

    .line 79
    .line 80
    new-instance p1, Landroid/graphics/RectF;

    .line 81
    .line 82
    invoke-direct {p1}, Landroid/graphics/RectF;-><init>()V

    .line 83
    .line 84
    .line 85
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->rect:Landroid/graphics/RectF;

    .line 86
    .line 87
    const/16 p1, 0x8

    .line 88
    .line 89
    new-array p1, p1, [F

    .line 90
    .line 91
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->radiiArray:[F

    .line 92
    .line 93
    return-void
.end method

.method private final applyTextStyle(Landroid/text/TextPaint;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->blockStyle:Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/BlockStyle;->getFontSize()F

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    invoke-virtual {p1, v0}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 8
    .line 9
    .line 10
    invoke-virtual {p1}, Landroid/graphics/Paint;->getTypeface()Landroid/graphics/Typeface;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    if-eqz v0, :cond_0

    .line 15
    .line 16
    invoke-virtual {v0}, Landroid/graphics/Typeface;->getStyle()I

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    goto :goto_0

    .line 21
    :cond_0
    const/4 v0, 0x0

    .line 22
    :goto_0
    and-int/lit8 v0, v0, 0x3

    .line 23
    .line 24
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->blockStyle:Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

    .line 25
    .line 26
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->context:Landroid/content/Context;

    .line 27
    .line 28
    invoke-static {p1, v1, v2}, Lcom/swmansion/enriched/markdown/utils/text/extensions/TextPaintExtensionsKt;->applyBlockStyleFont(Landroid/text/TextPaint;Lcom/swmansion/enriched/markdown/renderer/BlockStyle;Landroid/content/Context;)V

    .line 29
    .line 30
    .line 31
    if-eqz v0, :cond_2

    .line 32
    .line 33
    invoke-virtual {p1}, Landroid/graphics/Paint;->getTypeface()Landroid/graphics/Typeface;

    .line 34
    .line 35
    .line 36
    move-result-object v1

    .line 37
    if-nez v1, :cond_1

    .line 38
    .line 39
    sget-object v1, Landroid/graphics/Typeface;->DEFAULT:Landroid/graphics/Typeface;

    .line 40
    .line 41
    :cond_1
    invoke-static {v1, v0}, Landroid/graphics/Typeface;->create(Landroid/graphics/Typeface;I)Landroid/graphics/Typeface;

    .line 42
    .line 43
    .line 44
    move-result-object v0

    .line 45
    invoke-virtual {p1, v0}, Landroid/graphics/Paint;->setTypeface(Landroid/graphics/Typeface;)Landroid/graphics/Typeface;

    .line 46
    .line 47
    .line 48
    :cond_2
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->blockStyle:Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

    .line 49
    .line 50
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/BlockStyle;->getColor()I

    .line 51
    .line 52
    .line 53
    move-result v0

    .line 54
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->styleCache:Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 55
    .line 56
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->getColorsToPreserve()[I

    .line 57
    .line 58
    .line 59
    move-result-object p0

    .line 60
    array-length v1, p0

    .line 61
    invoke-static {p0, v1}, Ljava/util/Arrays;->copyOf([II)[I

    .line 62
    .line 63
    .line 64
    move-result-object p0

    .line 65
    invoke-static {p1, v0, p0}, Lcom/swmansion/enriched/markdown/utils/text/extensions/TextPaintExtensionsKt;->applyColorPreserving(Landroid/text/TextPaint;I[I)V

    .line 66
    .line 67
    .line 68
    return-void
.end method

.method private final buildBoundaryPath(Landroid/text/Spanned;IILcom/swmansion/enriched/markdown/spans/BlockquoteSpan;FFFF)V
    .locals 3

    .line 1
    invoke-interface {p1, p4}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x0

    .line 6
    const/4 v2, 0x1

    .line 7
    if-ne p2, v0, :cond_0

    .line 8
    .line 9
    move p2, v2

    .line 10
    goto :goto_0

    .line 11
    :cond_0
    move p2, v1

    .line 12
    :goto_0
    invoke-direct {p0, p1, p3, p4}, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->isLastLineOf(Landroid/text/Spanned;ILcom/swmansion/enriched/markdown/spans/BlockquoteSpan;)Z

    .line 13
    .line 14
    .line 15
    move-result p1

    .line 16
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->blockquoteStyle:Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 17
    .line 18
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getBorderRadius()F

    .line 19
    .line 20
    .line 21
    move-result p3

    .line 22
    iget-object p4, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->radiiArray:[F

    .line 23
    .line 24
    const/4 v0, 0x0

    .line 25
    invoke-static {v0, p4}, Lbb;->q(F[F)V

    .line 26
    .line 27
    .line 28
    if-eqz p2, :cond_1

    .line 29
    .line 30
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->radiiArray:[F

    .line 31
    .line 32
    aput p3, p2, v1

    .line 33
    .line 34
    aput p3, p2, v2

    .line 35
    .line 36
    const/4 p4, 0x2

    .line 37
    aput p3, p2, p4

    .line 38
    .line 39
    const/4 p4, 0x3

    .line 40
    aput p3, p2, p4

    .line 41
    .line 42
    :cond_1
    if-eqz p1, :cond_2

    .line 43
    .line 44
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->radiiArray:[F

    .line 45
    .line 46
    const/4 p2, 0x4

    .line 47
    aput p3, p1, p2

    .line 48
    .line 49
    const/4 p2, 0x5

    .line 50
    aput p3, p1, p2

    .line 51
    .line 52
    const/4 p2, 0x6

    .line 53
    aput p3, p1, p2

    .line 54
    .line 55
    const/4 p2, 0x7

    .line 56
    aput p3, p1, p2

    .line 57
    .line 58
    :cond_2
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->rect:Landroid/graphics/RectF;

    .line 59
    .line 60
    invoke-virtual {p1, p5, p6, p7, p8}, Landroid/graphics/RectF;->set(FFFF)V

    .line 61
    .line 62
    .line 63
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->path:Landroid/graphics/Path;

    .line 64
    .line 65
    invoke-virtual {p1}, Landroid/graphics/Path;->reset()V

    .line 66
    .line 67
    .line 68
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->path:Landroid/graphics/Path;

    .line 69
    .line 70
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->rect:Landroid/graphics/RectF;

    .line 71
    .line 72
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->radiiArray:[F

    .line 73
    .line 74
    sget-object p3, Landroid/graphics/Path$Direction;->CW:Landroid/graphics/Path$Direction;

    .line 75
    .line 76
    invoke-virtual {p1, p2, p0, p3}, Landroid/graphics/Path;->addRoundRect(Landroid/graphics/RectF;[FLandroid/graphics/Path$Direction;)V

    .line 77
    .line 78
    .line 79
    return-void
.end method

.method private final configureBackgroundPaint(I)Landroid/graphics/Paint;
    .locals 0

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->sharedBackgroundPaint:Landroid/graphics/Paint;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Landroid/graphics/Paint;->setColor(I)V

    .line 4
    .line 5
    .line 6
    return-object p0
.end method

.method private final configureBorderPaint()Landroid/graphics/Paint;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->sharedBorderPaint:Landroid/graphics/Paint;

    .line 2
    .line 3
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->blockquoteStyle:Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 4
    .line 5
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getBorderColor()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    invoke-virtual {v0, p0}, Landroid/graphics/Paint;->setColor(I)V

    .line 10
    .line 11
    .line 12
    return-object v0
.end method

.method private final drawBorders(Landroid/graphics/Canvas;IIIILandroid/graphics/Paint;)V
    .locals 6

    .line 1
    int-to-float v2, p4

    .line 2
    int-to-float v4, p5

    .line 3
    iget p4, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->depth:I

    .line 4
    .line 5
    if-ltz p4, :cond_0

    .line 6
    .line 7
    const/4 p5, 0x0

    .line 8
    :goto_0
    int-to-float v0, p2

    .line 9
    iget v1, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->levelSpacing:F

    .line 10
    .line 11
    int-to-float v3, p5

    .line 12
    mul-float/2addr v1, v3

    .line 13
    int-to-float v3, p3

    .line 14
    mul-float/2addr v1, v3

    .line 15
    add-float/2addr v1, v0

    .line 16
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->blockquoteStyle:Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 17
    .line 18
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getBorderWidth()F

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    mul-float/2addr v0, v3

    .line 23
    add-float/2addr v0, v1

    .line 24
    move v3, v1

    .line 25
    invoke-static {v3, v0}, Ljava/lang/Math;->min(FF)F

    .line 26
    .line 27
    .line 28
    move-result v1

    .line 29
    invoke-static {v3, v0}, Ljava/lang/Math;->max(FF)F

    .line 30
    .line 31
    .line 32
    move-result v3

    .line 33
    move-object v0, p1

    .line 34
    move-object v5, p6

    .line 35
    invoke-virtual/range {v0 .. v5}, Landroid/graphics/Canvas;->drawRect(FFFFLandroid/graphics/Paint;)V

    .line 36
    .line 37
    .line 38
    if-eq p5, p4, :cond_0

    .line 39
    .line 40
    add-int/lit8 p5, p5, 0x1

    .line 41
    .line 42
    move-object p1, v0

    .line 43
    move-object p6, v5

    .line 44
    goto :goto_0

    .line 45
    :cond_0
    return-void
.end method

.method private final isBoundaryLine(Landroid/text/Spanned;IILcom/swmansion/enriched/markdown/spans/BlockquoteSpan;)Z
    .locals 3

    .line 1
    invoke-interface {p1, p4}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    invoke-interface {p1, p4}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    const/4 v2, 0x0

    .line 10
    if-ltz v0, :cond_1

    .line 11
    .line 12
    if-ge v0, v1, :cond_1

    .line 13
    .line 14
    if-eq p2, v0, :cond_0

    .line 15
    .line 16
    invoke-direct {p0, p1, p3, p4}, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->isLastLineOf(Landroid/text/Spanned;ILcom/swmansion/enriched/markdown/spans/BlockquoteSpan;)Z

    .line 17
    .line 18
    .line 19
    move-result p0

    .line 20
    if-nez p0, :cond_0

    .line 21
    .line 22
    return v2

    .line 23
    :cond_0
    const/4 p0, 0x1

    .line 24
    return p0

    .line 25
    :cond_1
    return v2
.end method

.method private final isLastLineOf(Landroid/text/Spanned;ILcom/swmansion/enriched/markdown/spans/BlockquoteSpan;)Z
    .locals 1

    .line 1
    invoke-interface {p1, p3}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    :goto_0
    if-lez p0, :cond_0

    .line 6
    .line 7
    add-int/lit8 p3, p0, -0x1

    .line 8
    .line 9
    invoke-interface {p1, p3}, Ljava/lang/CharSequence;->charAt(I)C

    .line 10
    .line 11
    .line 12
    move-result p3

    .line 13
    const/16 v0, 0xa

    .line 14
    .line 15
    if-ne p3, v0, :cond_0

    .line 16
    .line 17
    add-int/lit8 p0, p0, -0x1

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    if-lt p2, p0, :cond_1

    .line 21
    .line 22
    const/4 p0, 0x1

    .line 23
    return p0

    .line 24
    :cond_1
    const/4 p0, 0x0

    .line 25
    return p0
.end method

.method private final shouldSkipDrawing(Ljava/lang/CharSequence;I)Z
    .locals 6

    .line 1
    instance-of v0, p1, Landroid/text/Spanned;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-nez v0, :cond_0

    .line 5
    .line 6
    return v1

    .line 7
    :cond_0
    check-cast p1, Landroid/text/Spanned;

    .line 8
    .line 9
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->spansAt(Landroid/text/Spanned;I)[Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    array-length p2, p1

    .line 14
    const/4 v0, 0x1

    .line 15
    if-nez p2, :cond_1

    .line 16
    .line 17
    const/4 p1, 0x0

    .line 18
    goto :goto_1

    .line 19
    :cond_1
    aget-object p2, p1, v1

    .line 20
    .line 21
    iget p2, p2, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->depth:I

    .line 22
    .line 23
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 24
    .line 25
    .line 26
    move-result-object p2

    .line 27
    array-length v2, p1

    .line 28
    sub-int/2addr v2, v0

    .line 29
    if-gt v0, v2, :cond_3

    .line 30
    .line 31
    move v3, v0

    .line 32
    :goto_0
    aget-object v4, p1, v3

    .line 33
    .line 34
    iget v4, v4, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->depth:I

    .line 35
    .line 36
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 37
    .line 38
    .line 39
    move-result-object v4

    .line 40
    invoke-interface {p2, v4}, Ljava/lang/Comparable;->compareTo(Ljava/lang/Object;)I

    .line 41
    .line 42
    .line 43
    move-result v5

    .line 44
    if-gez v5, :cond_2

    .line 45
    .line 46
    move-object p2, v4

    .line 47
    :cond_2
    if-eq v3, v2, :cond_3

    .line 48
    .line 49
    add-int/lit8 v3, v3, 0x1

    .line 50
    .line 51
    goto :goto_0

    .line 52
    :cond_3
    move-object p1, p2

    .line 53
    :goto_1
    if-eqz p1, :cond_4

    .line 54
    .line 55
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 56
    .line 57
    .line 58
    move-result p1

    .line 59
    goto :goto_2

    .line 60
    :cond_4
    const/4 p1, -0x1

    .line 61
    :goto_2
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->depth:I

    .line 62
    .line 63
    if-le p1, p0, :cond_5

    .line 64
    .line 65
    return v0

    .line 66
    :cond_5
    return v1
.end method

.method private final spanAtDepth(Landroid/text/Spanned;II)Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;
    .locals 2

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->spansAt(Landroid/text/Spanned;I)[Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    array-length p1, p0

    .line 6
    const/4 p2, 0x0

    .line 7
    :goto_0
    if-ge p2, p1, :cond_1

    .line 8
    .line 9
    aget-object v0, p0, p2

    .line 10
    .line 11
    iget v1, v0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->depth:I

    .line 12
    .line 13
    if-ne v1, p3, :cond_0

    .line 14
    .line 15
    return-object v0

    .line 16
    :cond_0
    add-int/lit8 p2, p2, 0x1

    .line 17
    .line 18
    goto :goto_0

    .line 19
    :cond_1
    const/4 p0, 0x0

    .line 20
    return-object p0
.end method

.method private final spanAtMinDepth(Landroid/text/Spanned;I)Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;
    .locals 4

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->spansAt(Landroid/text/Spanned;I)[Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    array-length p1, p0

    .line 6
    if-nez p1, :cond_0

    .line 7
    .line 8
    const/4 p0, 0x0

    .line 9
    return-object p0

    .line 10
    :cond_0
    const/4 p1, 0x0

    .line 11
    aget-object p1, p0, p1

    .line 12
    .line 13
    array-length p2, p0

    .line 14
    const/4 v0, 0x1

    .line 15
    sub-int/2addr p2, v0

    .line 16
    if-nez p2, :cond_1

    .line 17
    .line 18
    return-object p1

    .line 19
    :cond_1
    iget v1, p1, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->depth:I

    .line 20
    .line 21
    if-gt v0, p2, :cond_3

    .line 22
    .line 23
    :goto_0
    aget-object v2, p0, v0

    .line 24
    .line 25
    iget v3, v2, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->depth:I

    .line 26
    .line 27
    if-le v1, v3, :cond_2

    .line 28
    .line 29
    move-object p1, v2

    .line 30
    move v1, v3

    .line 31
    :cond_2
    if-eq v0, p2, :cond_3

    .line 32
    .line 33
    add-int/lit8 v0, v0, 0x1

    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_3
    return-object p1
.end method

.method private final spansAt(Landroid/text/Spanned;I)[Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->cachedText:Ljava/lang/CharSequence;

    .line 2
    .line 3
    if-eq v0, p1, :cond_0

    .line 4
    .line 5
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->cachedText:Ljava/lang/CharSequence;

    .line 6
    .line 7
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->cachedSpansByPosition:Ljava/util/Map;

    .line 8
    .line 9
    invoke-interface {v0}, Ljava/util/Map;->clear()V

    .line 10
    .line 11
    .line 12
    :cond_0
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->cachedSpansByPosition:Ljava/util/Map;

    .line 13
    .line 14
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    invoke-interface {p0, v0}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object v1

    .line 22
    if-nez v1, :cond_1

    .line 23
    .line 24
    add-int/lit8 v1, p2, 0x1

    .line 25
    .line 26
    const-class v2, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;

    .line 27
    .line 28
    invoke-interface {p1, p2, v1, v2}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    move-result-object p1

    .line 32
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 33
    .line 34
    .line 35
    move-object v1, p1

    .line 36
    check-cast v1, [Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;

    .line 37
    .line 38
    invoke-interface {p0, v0, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    :cond_1
    check-cast v1, [Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;

    .line 42
    .line 43
    return-object v1
.end method


# virtual methods
.method public drawBackground(Landroid/graphics/Canvas;Landroid/graphics/Paint;IIIIILjava/lang/CharSequence;III)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0, p8, p9}, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->shouldSkipDrawing(Ljava/lang/CharSequence;I)Z

    .line 11
    .line 12
    .line 13
    move-result p2

    .line 14
    if-nez p2, :cond_4

    .line 15
    .line 16
    int-to-float p2, p3

    .line 17
    iput p2, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->boxLeft:F

    .line 18
    .line 19
    int-to-float p6, p4

    .line 20
    iput p6, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->boxRight:F

    .line 21
    .line 22
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->blockquoteStyle:Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 23
    .line 24
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getBackgroundColor()Ljava/lang/Integer;

    .line 25
    .line 26
    .line 27
    move-result-object p3

    .line 28
    if-eqz p3, :cond_4

    .line 29
    .line 30
    invoke-virtual {p3}, Ljava/lang/Number;->intValue()I

    .line 31
    .line 32
    .line 33
    move-result p4

    .line 34
    const/4 p11, 0x0

    .line 35
    if-nez p4, :cond_0

    .line 36
    .line 37
    move-object p3, p11

    .line 38
    :cond_0
    if-eqz p3, :cond_4

    .line 39
    .line 40
    invoke-virtual {p3}, Ljava/lang/Integer;->intValue()I

    .line 41
    .line 42
    .line 43
    move-result p3

    .line 44
    invoke-direct {p0, p3}, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->configureBackgroundPaint(I)Landroid/graphics/Paint;

    .line 45
    .line 46
    .line 47
    move-result-object v0

    .line 48
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->blockquoteStyle:Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 49
    .line 50
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getBorderRadius()F

    .line 51
    .line 52
    .line 53
    move-result p3

    .line 54
    instance-of p4, p8, Landroid/text/Spanned;

    .line 55
    .line 56
    if-eqz p4, :cond_1

    .line 57
    .line 58
    move-object p4, p8

    .line 59
    check-cast p4, Landroid/text/Spanned;

    .line 60
    .line 61
    goto :goto_0

    .line 62
    :cond_1
    move-object p4, p11

    .line 63
    :goto_0
    if-eqz p4, :cond_2

    .line 64
    .line 65
    invoke-direct {p0, p4, p9}, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->spanAtMinDepth(Landroid/text/Spanned;I)Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;

    .line 66
    .line 67
    .line 68
    move-result-object p11

    .line 69
    :cond_2
    const/4 p4, 0x0

    .line 70
    cmpg-float p3, p3, p4

    .line 71
    .line 72
    if-lez p3, :cond_3

    .line 73
    .line 74
    if-eqz p11, :cond_3

    .line 75
    .line 76
    move-object p4, p8

    .line 77
    check-cast p4, Landroid/text/Spanned;

    .line 78
    .line 79
    move p3, p5

    .line 80
    move p5, p9

    .line 81
    int-to-float p9, p3

    .line 82
    move p8, p7

    .line 83
    move-object p7, p11

    .line 84
    int-to-float p11, p8

    .line 85
    move p3, p10

    .line 86
    move p10, p6

    .line 87
    move p6, p3

    .line 88
    move-object p3, p0

    .line 89
    move p8, p2

    .line 90
    invoke-direct/range {p3 .. p11}, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->buildBoundaryPath(Landroid/text/Spanned;IILcom/swmansion/enriched/markdown/spans/BlockquoteSpan;FFFF)V

    .line 91
    .line 92
    .line 93
    iget-object p0, p3, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->path:Landroid/graphics/Path;

    .line 94
    .line 95
    invoke-virtual {p1, p0, v0}, Landroid/graphics/Canvas;->drawPath(Landroid/graphics/Path;Landroid/graphics/Paint;)V

    .line 96
    .line 97
    .line 98
    return-void

    .line 99
    :cond_3
    move p4, p2

    .line 100
    move p3, p5

    .line 101
    move p8, p7

    .line 102
    int-to-float p5, p3

    .line 103
    int-to-float p7, p8

    .line 104
    move-object p3, p1

    .line 105
    move-object p8, v0

    .line 106
    invoke-virtual/range {p3 .. p8}, Landroid/graphics/Canvas;->drawRect(FFFFLandroid/graphics/Paint;)V

    .line 107
    .line 108
    .line 109
    :cond_4
    return-void
.end method

.method public drawLeadingMargin(Landroid/graphics/Canvas;Landroid/graphics/Paint;IIIIILjava/lang/CharSequence;IIZLandroid/text/Layout;)V
    .locals 28

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p8

    .line 4
    .line 5
    move/from16 v7, p9

    .line 6
    .line 7
    move/from16 v8, p10

    .line 8
    .line 9
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    invoke-virtual/range {p2 .. p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    invoke-direct {v0, v1, v7}, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->shouldSkipDrawing(Ljava/lang/CharSequence;I)Z

    .line 16
    .line 17
    .line 18
    move-result v2

    .line 19
    if-nez v2, :cond_c

    .line 20
    .line 21
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->configureBorderPaint()Landroid/graphics/Paint;

    .line 22
    .line 23
    .line 24
    move-result-object v6

    .line 25
    iget-object v2, v0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->blockquoteStyle:Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 26
    .line 27
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getBorderRadius()F

    .line 28
    .line 29
    .line 30
    move-result v9

    .line 31
    instance-of v2, v1, Landroid/text/Spanned;

    .line 32
    .line 33
    if-eqz v2, :cond_0

    .line 34
    .line 35
    check-cast v1, Landroid/text/Spanned;

    .line 36
    .line 37
    :goto_0
    move-object v10, v1

    .line 38
    goto :goto_1

    .line 39
    :cond_0
    const/4 v1, 0x0

    .line 40
    goto :goto_0

    .line 41
    :goto_1
    if-nez v10, :cond_1

    .line 42
    .line 43
    move-object/from16 v1, p1

    .line 44
    .line 45
    move/from16 v2, p3

    .line 46
    .line 47
    move/from16 v3, p4

    .line 48
    .line 49
    move/from16 v4, p5

    .line 50
    .line 51
    move/from16 v5, p7

    .line 52
    .line 53
    invoke-direct/range {v0 .. v6}, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->drawBorders(Landroid/graphics/Canvas;IIIILandroid/graphics/Paint;)V

    .line 54
    .line 55
    .line 56
    return-void

    .line 57
    :cond_1
    move/from16 v11, p4

    .line 58
    .line 59
    invoke-direct {v0, v10, v7}, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->spanAtMinDepth(Landroid/text/Spanned;I)Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;

    .line 60
    .line 61
    .line 62
    move-result-object v12

    .line 63
    const/4 v13, 0x0

    .line 64
    cmpl-float v9, v9, v13

    .line 65
    .line 66
    if-lez v9, :cond_2

    .line 67
    .line 68
    iget v1, v0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->boxRight:F

    .line 69
    .line 70
    iget v2, v0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->boxLeft:F

    .line 71
    .line 72
    cmpl-float v1, v1, v2

    .line 73
    .line 74
    if-lez v1, :cond_2

    .line 75
    .line 76
    if-eqz v12, :cond_2

    .line 77
    .line 78
    invoke-direct {v0, v10, v7, v8, v12}, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->isBoundaryLine(Landroid/text/Spanned;IILcom/swmansion/enriched/markdown/spans/BlockquoteSpan;)Z

    .line 79
    .line 80
    .line 81
    move-result v1

    .line 82
    if-eqz v1, :cond_2

    .line 83
    .line 84
    const/16 v16, 0x1

    .line 85
    .line 86
    goto :goto_2

    .line 87
    :cond_2
    const/16 v16, 0x0

    .line 88
    .line 89
    :goto_2
    iget-object v1, v0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->blockquoteStyle:Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 90
    .line 91
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getPadding()F

    .line 92
    .line 93
    .line 94
    move-result v17

    .line 95
    iget v1, v0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->depth:I

    .line 96
    .line 97
    if-ltz v1, :cond_c

    .line 98
    .line 99
    move/from16 v18, v13

    .line 100
    .line 101
    move/from16 v19, v18

    .line 102
    .line 103
    const/4 v3, 0x0

    .line 104
    :goto_3
    move/from16 v2, p3

    .line 105
    .line 106
    int-to-float v4, v2

    .line 107
    iget v5, v0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->levelSpacing:F

    .line 108
    .line 109
    move/from16 p2, v13

    .line 110
    .line 111
    int-to-float v13, v3

    .line 112
    mul-float/2addr v5, v13

    .line 113
    int-to-float v13, v11

    .line 114
    mul-float/2addr v5, v13

    .line 115
    add-float/2addr v5, v4

    .line 116
    iget-object v4, v0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->blockquoteStyle:Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 117
    .line 118
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getBorderWidth()F

    .line 119
    .line 120
    .line 121
    move-result v4

    .line 122
    mul-float/2addr v4, v13

    .line 123
    add-float/2addr v4, v5

    .line 124
    invoke-static {v5, v4}, Ljava/lang/Math;->min(FF)F

    .line 125
    .line 126
    .line 127
    move-result v2

    .line 128
    invoke-static {v5, v4}, Ljava/lang/Math;->max(FF)F

    .line 129
    .line 130
    .line 131
    move-result v4

    .line 132
    move/from16 v13, p5

    .line 133
    .line 134
    int-to-float v5, v13

    .line 135
    add-float v20, v5, v18

    .line 136
    .line 137
    move/from16 v14, p7

    .line 138
    .line 139
    int-to-float v15, v14

    .line 140
    move/from16 v21, v5

    .line 141
    .line 142
    sub-float v5, v15, v19

    .line 143
    .line 144
    if-nez v3, :cond_3

    .line 145
    .line 146
    move/from16 p11, v9

    .line 147
    .line 148
    move-object v9, v12

    .line 149
    goto :goto_4

    .line 150
    :cond_3
    invoke-direct {v0, v10, v7, v3}, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->spanAtDepth(Landroid/text/Spanned;II)Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;

    .line 151
    .line 152
    .line 153
    move-result-object v22

    .line 154
    move/from16 p11, v9

    .line 155
    .line 156
    move-object/from16 v9, v22

    .line 157
    .line 158
    :goto_4
    if-lez p11, :cond_4

    .line 159
    .line 160
    if-lez v3, :cond_4

    .line 161
    .line 162
    if-eqz v9, :cond_4

    .line 163
    .line 164
    invoke-direct {v0, v10, v7, v8, v9}, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->isBoundaryLine(Landroid/text/Spanned;IILcom/swmansion/enriched/markdown/spans/BlockquoteSpan;)Z

    .line 165
    .line 166
    .line 167
    move-result v22

    .line 168
    if-eqz v22, :cond_4

    .line 169
    .line 170
    const/16 v22, 0x1

    .line 171
    .line 172
    goto :goto_5

    .line 173
    :cond_4
    const/16 v22, 0x0

    .line 174
    .line 175
    :goto_5
    if-nez v16, :cond_5

    .line 176
    .line 177
    if-nez v22, :cond_5

    .line 178
    .line 179
    move-object/from16 p12, v10

    .line 180
    .line 181
    move v10, v3

    .line 182
    move/from16 v3, v20

    .line 183
    .line 184
    move-object/from16 v20, p12

    .line 185
    .line 186
    move-object/from16 p12, v9

    .line 187
    .line 188
    move v9, v1

    .line 189
    move-object/from16 v1, p1

    .line 190
    .line 191
    invoke-virtual/range {v1 .. v6}, Landroid/graphics/Canvas;->drawRect(FFFFLandroid/graphics/Paint;)V

    .line 192
    .line 193
    .line 194
    move-object/from16 v1, v20

    .line 195
    .line 196
    move-object/from16 v20, v12

    .line 197
    .line 198
    move-object v12, v1

    .line 199
    move-object/from16 v11, p12

    .line 200
    .line 201
    goto/16 :goto_c

    .line 202
    .line 203
    :cond_5
    move/from16 v24, v2

    .line 204
    .line 205
    move/from16 v25, v4

    .line 206
    .line 207
    move/from16 v27, v5

    .line 208
    .line 209
    move-object/from16 v23, v6

    .line 210
    .line 211
    move-object/from16 p12, v9

    .line 212
    .line 213
    move/from16 v26, v20

    .line 214
    .line 215
    move v9, v1

    .line 216
    move-object/from16 v20, v10

    .line 217
    .line 218
    move v10, v3

    .line 219
    invoke-virtual/range {p1 .. p1}, Landroid/graphics/Canvas;->save()I

    .line 220
    .line 221
    .line 222
    move-result v1

    .line 223
    if-eqz v16, :cond_6

    .line 224
    .line 225
    :try_start_0
    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 226
    .line 227
    .line 228
    iget v5, v0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->boxLeft:F

    .line 229
    .line 230
    iget v7, v0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->boxRight:F
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 231
    .line 232
    move/from16 v2, p9

    .line 233
    .line 234
    move v3, v8

    .line 235
    move-object v4, v12

    .line 236
    move v8, v15

    .line 237
    move/from16 v6, v21

    .line 238
    .line 239
    move-object/from16 v12, p1

    .line 240
    .line 241
    move v15, v1

    .line 242
    move-object/from16 v1, v20

    .line 243
    .line 244
    :try_start_1
    invoke-direct/range {v0 .. v8}, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->buildBoundaryPath(Landroid/text/Spanned;IILcom/swmansion/enriched/markdown/spans/BlockquoteSpan;FFFF)V

    .line 245
    .line 246
    .line 247
    move-object/from16 v20, v4

    .line 248
    .line 249
    iget-object v2, v0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->path:Landroid/graphics/Path;

    .line 250
    .line 251
    invoke-virtual {v12, v2}, Landroid/graphics/Canvas;->clipPath(Landroid/graphics/Path;)Z

    .line 252
    .line 253
    .line 254
    goto :goto_7

    .line 255
    :catchall_0
    move-exception v0

    .line 256
    move-object/from16 v12, p1

    .line 257
    .line 258
    move v15, v1

    .line 259
    :goto_6
    move-object v1, v12

    .line 260
    goto/16 :goto_d

    .line 261
    .line 262
    :cond_6
    move v15, v1

    .line 263
    move-object/from16 v1, v20

    .line 264
    .line 265
    move-object/from16 v20, v12

    .line 266
    .line 267
    move-object/from16 v12, p1

    .line 268
    .line 269
    :goto_7
    if-eqz v22, :cond_9

    .line 270
    .line 271
    if-ltz v11, :cond_7

    .line 272
    .line 273
    move/from16 v5, v24

    .line 274
    .line 275
    goto :goto_8

    .line 276
    :cond_7
    iget v2, v0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->boxLeft:F

    .line 277
    .line 278
    move v5, v2

    .line 279
    :goto_8
    if-ltz v11, :cond_8

    .line 280
    .line 281
    iget v4, v0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->boxRight:F

    .line 282
    .line 283
    move v7, v4

    .line 284
    goto :goto_9

    .line 285
    :cond_8
    move/from16 v7, v25

    .line 286
    .line 287
    :goto_9
    invoke-virtual/range {p12 .. p12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 288
    .line 289
    .line 290
    move/from16 v2, p9

    .line 291
    .line 292
    move/from16 v3, p10

    .line 293
    .line 294
    move-object/from16 v4, p12

    .line 295
    .line 296
    move/from16 v6, v26

    .line 297
    .line 298
    move/from16 v8, v27

    .line 299
    .line 300
    invoke-direct/range {v0 .. v8}, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->buildBoundaryPath(Landroid/text/Spanned;IILcom/swmansion/enriched/markdown/spans/BlockquoteSpan;FFFF)V

    .line 301
    .line 302
    .line 303
    move v7, v2

    .line 304
    move v5, v8

    .line 305
    move v8, v3

    .line 306
    move v3, v6

    .line 307
    iget-object v2, v0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->path:Landroid/graphics/Path;

    .line 308
    .line 309
    invoke-virtual {v12, v2}, Landroid/graphics/Canvas;->clipPath(Landroid/graphics/Path;)Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 310
    .line 311
    .line 312
    move-object v11, v4

    .line 313
    :goto_a
    move-object v2, v12

    .line 314
    move-object v12, v1

    .line 315
    move-object v1, v2

    .line 316
    move-object/from16 v6, v23

    .line 317
    .line 318
    move/from16 v2, v24

    .line 319
    .line 320
    move/from16 v4, v25

    .line 321
    .line 322
    goto :goto_b

    .line 323
    :catchall_1
    move-exception v0

    .line 324
    goto :goto_6

    .line 325
    :cond_9
    move/from16 v7, p9

    .line 326
    .line 327
    move/from16 v8, p10

    .line 328
    .line 329
    move-object/from16 v11, p12

    .line 330
    .line 331
    move/from16 v3, v26

    .line 332
    .line 333
    move/from16 v5, v27

    .line 334
    .line 335
    goto :goto_a

    .line 336
    :goto_b
    :try_start_2
    invoke-virtual/range {v1 .. v6}, Landroid/graphics/Canvas;->drawRect(FFFFLandroid/graphics/Paint;)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 337
    .line 338
    .line 339
    invoke-virtual {v1, v15}, Landroid/graphics/Canvas;->restoreToCount(I)V

    .line 340
    .line 341
    .line 342
    :goto_c
    cmpl-float v2, v17, p2

    .line 343
    .line 344
    if-lez v2, :cond_b

    .line 345
    .line 346
    if-eqz v11, :cond_b

    .line 347
    .line 348
    invoke-interface {v12, v11}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 349
    .line 350
    .line 351
    move-result v2

    .line 352
    if-ne v7, v2, :cond_a

    .line 353
    .line 354
    add-float v18, v18, v17

    .line 355
    .line 356
    :cond_a
    invoke-direct {v0, v12, v8, v11}, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->isLastLineOf(Landroid/text/Spanned;ILcom/swmansion/enriched/markdown/spans/BlockquoteSpan;)Z

    .line 357
    .line 358
    .line 359
    move-result v2

    .line 360
    if-eqz v2, :cond_b

    .line 361
    .line 362
    add-float v19, v19, v17

    .line 363
    .line 364
    :cond_b
    if-eq v10, v9, :cond_c

    .line 365
    .line 366
    add-int/lit8 v3, v10, 0x1

    .line 367
    .line 368
    move/from16 v13, p2

    .line 369
    .line 370
    move/from16 v11, p4

    .line 371
    .line 372
    move v1, v9

    .line 373
    move-object v10, v12

    .line 374
    move-object/from16 v12, v20

    .line 375
    .line 376
    move/from16 v9, p11

    .line 377
    .line 378
    goto/16 :goto_3

    .line 379
    .line 380
    :catchall_2
    move-exception v0

    .line 381
    :goto_d
    invoke-virtual {v1, v15}, Landroid/graphics/Canvas;->restoreToCount(I)V

    .line 382
    .line 383
    .line 384
    throw v0

    .line 385
    :cond_c
    return-void
.end method

.method public final getDepth()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->depth:I

    .line 2
    .line 3
    return p0
.end method

.method public getLeadingMargin(Z)I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->levelSpacing:F

    .line 2
    .line 3
    float-to-int p0, p0

    .line 4
    return p0
.end method

.method public updateDrawState(Landroid/text/TextPaint;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->applyTextStyle(Landroid/text/TextPaint;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public updateMeasureState(Landroid/text/TextPaint;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->applyTextStyle(Landroid/text/TextPaint;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method
