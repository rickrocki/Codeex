.class public final Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;
.super Landroid/text/style/ReplacementSpan;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/accessibility/SpokenSpan;


# static fields
.field public static final synthetic W:I


# instance fields
.field private cachedBitmap:Landroid/graphics/Bitmap;

.field private cachedWidth:I

.field private final context:Landroid/content/Context;

.field private fallbackText:Ljava/lang/String;

.field private final fontSize:F

.field private final latex:Ljava/lang/String;

.field private mathAscent:F

.field private mathDescent:F

.field private final onLatexError:Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

.field private renderFailed:Z

.field private final textColor:I


# direct methods
.method public constructor <init>(Landroid/content/Context;Ljava/lang/String;FILcom/swmansion/enriched/markdown/math/LatexErrorReporter;)V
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
    invoke-direct {p0}, Landroid/text/style/ReplacementSpan;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->context:Landroid/content/Context;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->latex:Ljava/lang/String;

    .line 13
    .line 14
    iput p3, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->fontSize:F

    .line 15
    .line 16
    iput p4, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->textColor:I

    .line 17
    .line 18
    iput-object p5, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->onLatexError:Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

    .line 19
    .line 20
    return-void
.end method

.method public synthetic constructor <init>(Landroid/content/Context;Ljava/lang/String;FILcom/swmansion/enriched/markdown/math/LatexErrorReporter;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 6

    and-int/lit8 p6, p6, 0x10

    if-eqz p6, :cond_0

    const/4 p5, 0x0

    :cond_0
    move-object v0, p0

    move-object v1, p1

    move-object v2, p2

    move v3, p3

    move v4, p4

    move-object v5, p5

    .line 21
    invoke-direct/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;-><init>(Landroid/content/Context;Ljava/lang/String;FILcom/swmansion/enriched/markdown/math/LatexErrorReporter;)V

    return-void
.end method

.method public static synthetic a(Ljava/lang/String;)Landroid/graphics/Typeface;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->prepareResources$lambda$0(Ljava/lang/String;)Landroid/graphics/Typeface;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final prepareResources()V
    .locals 7

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->cachedBitmap:Landroid/graphics/Bitmap;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {v0}, Landroid/graphics/Bitmap;->isRecycled()Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-eqz v0, :cond_3

    .line 10
    .line 11
    :cond_0
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->renderFailed:Z

    .line 12
    .line 13
    if-nez v0, :cond_3

    .line 14
    .line 15
    const/4 v0, 0x0

    .line 16
    const/4 v1, 0x1

    .line 17
    :try_start_0
    sget-object v2, Lio/ratex/RaTeXEngine;->INSTANCE:Lio/ratex/RaTeXEngine;

    .line 18
    .line 19
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->latex:Ljava/lang/String;

    .line 20
    .line 21
    iget v4, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->textColor:I

    .line 22
    .line 23
    invoke-virtual {v2, v3, v0, v4}, Lio/ratex/RaTeXEngine;->parseBlocking(Ljava/lang/String;ZI)Lio/ratex/DisplayList;

    .line 24
    .line 25
    .line 26
    move-result-object v2

    .line 27
    new-instance v3, Lio/ratex/RaTeXRenderer;

    .line 28
    .line 29
    iget v4, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->fontSize:F

    .line 30
    .line 31
    new-instance v5, Lcf1;

    .line 32
    .line 33
    const/16 v6, 0xa

    .line 34
    .line 35
    invoke-direct {v5, v6}, Lcf1;-><init>(B)V

    .line 36
    .line 37
    .line 38
    invoke-direct {v3, v2, v4, v5}, Lio/ratex/RaTeXRenderer;-><init>(Lio/ratex/DisplayList;FLkotlin/jvm/functions/Function1;)V

    .line 39
    .line 40
    .line 41
    invoke-virtual {v3}, Lio/ratex/RaTeXRenderer;->getWidthPx()F

    .line 42
    .line 43
    .line 44
    move-result v2

    .line 45
    float-to-int v2, v2

    .line 46
    if-ge v2, v1, :cond_1

    .line 47
    .line 48
    move v2, v1

    .line 49
    :cond_1
    iput v2, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->cachedWidth:I

    .line 50
    .line 51
    invoke-virtual {v3}, Lio/ratex/RaTeXRenderer;->getHeightPx()F

    .line 52
    .line 53
    .line 54
    move-result v2

    .line 55
    iput v2, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->mathAscent:F

    .line 56
    .line 57
    invoke-virtual {v3}, Lio/ratex/RaTeXRenderer;->getDepthPx()F

    .line 58
    .line 59
    .line 60
    move-result v2

    .line 61
    iput v2, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->mathDescent:F

    .line 62
    .line 63
    iget v2, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->cachedWidth:I

    .line 64
    .line 65
    invoke-virtual {v3}, Lio/ratex/RaTeXRenderer;->getTotalHeightPx()F

    .line 66
    .line 67
    .line 68
    move-result v4

    .line 69
    float-to-double v4, v4

    .line 70
    invoke-static {v4, v5}, Ljava/lang/Math;->ceil(D)D

    .line 71
    .line 72
    .line 73
    move-result-wide v4

    .line 74
    double-to-float v4, v4

    .line 75
    float-to-int v4, v4

    .line 76
    if-ge v4, v1, :cond_2

    .line 77
    .line 78
    move v4, v1

    .line 79
    :cond_2
    sget-object v5, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    .line 80
    .line 81
    invoke-static {v2, v4, v5}, Landroid/graphics/Bitmap;->createBitmap(IILandroid/graphics/Bitmap$Config;)Landroid/graphics/Bitmap;

    .line 82
    .line 83
    .line 84
    move-result-object v2

    .line 85
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 86
    .line 87
    .line 88
    new-instance v4, Landroid/graphics/Canvas;

    .line 89
    .line 90
    invoke-direct {v4, v2}, Landroid/graphics/Canvas;-><init>(Landroid/graphics/Bitmap;)V

    .line 91
    .line 92
    .line 93
    invoke-virtual {v3, v4}, Lio/ratex/RaTeXRenderer;->draw(Landroid/graphics/Canvas;)V

    .line 94
    .line 95
    .line 96
    iput-object v2, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->cachedBitmap:Landroid/graphics/Bitmap;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 97
    .line 98
    return-void

    .line 99
    :catch_0
    move-exception v2

    .line 100
    iput-boolean v1, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->renderFailed:Z

    .line 101
    .line 102
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->latex:Ljava/lang/String;

    .line 103
    .line 104
    const-string v3, "$"

    .line 105
    .line 106
    invoke-static {v3, v1, v3}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 107
    .line 108
    .line 109
    move-result-object v1

    .line 110
    iput-object v1, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->fallbackText:Ljava/lang/String;

    .line 111
    .line 112
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->onLatexError:Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

    .line 113
    .line 114
    if-eqz v1, :cond_3

    .line 115
    .line 116
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->latex:Ljava/lang/String;

    .line 117
    .line 118
    invoke-virtual {v2}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 119
    .line 120
    .line 121
    move-result-object v2

    .line 122
    invoke-interface {v1, p0, v2, v0}, Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;->report(Ljava/lang/String;Ljava/lang/String;Z)V

    .line 123
    .line 124
    .line 125
    :cond_3
    return-void
.end method

.method private static final prepareResources$lambda$0(Ljava/lang/String;)Landroid/graphics/Typeface;
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {p0}, Lio/ratex/RaTeXFontLoader;->getTypeface(Ljava/lang/String;)Landroid/graphics/Typeface;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    return-object p0
.end method


# virtual methods
.method public accessibilityLabel(Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->latex:Ljava/lang/String;

    .line 5
    .line 6
    invoke-static {p1, p0}, Lcom/swmansion/enriched/markdown/math/LatexSpeechKt;->mathLabel(Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;Ljava/lang/String;)Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0
.end method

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
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->prepareResources()V

    .line 8
    .line 9
    .line 10
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->cachedBitmap:Landroid/graphics/Bitmap;

    .line 11
    .line 12
    if-eqz p2, :cond_0

    .line 13
    .line 14
    int-to-float p3, p7

    .line 15
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->mathAscent:F

    .line 16
    .line 17
    float-to-double p6, p0

    .line 18
    invoke-static {p6, p7}, Ljava/lang/Math;->ceil(D)D

    .line 19
    .line 20
    .line 21
    move-result-wide p6

    .line 22
    double-to-float p0, p6

    .line 23
    sub-float/2addr p3, p0

    .line 24
    invoke-virtual {p1, p2, p5, p3, p9}, Landroid/graphics/Canvas;->drawBitmap(Landroid/graphics/Bitmap;FFLandroid/graphics/Paint;)V

    .line 25
    .line 26
    .line 27
    return-void

    .line 28
    :cond_0
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->fallbackText:Ljava/lang/String;

    .line 29
    .line 30
    if-eqz p2, :cond_1

    .line 31
    .line 32
    invoke-virtual {p9}, Landroid/graphics/Paint;->getColor()I

    .line 33
    .line 34
    .line 35
    move-result p3

    .line 36
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->textColor:I

    .line 37
    .line 38
    invoke-virtual {p9, p0}, Landroid/graphics/Paint;->setColor(I)V

    .line 39
    .line 40
    .line 41
    int-to-float p0, p7

    .line 42
    invoke-virtual {p1, p2, p5, p0, p9}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    .line 43
    .line 44
    .line 45
    invoke-virtual {p9, p3}, Landroid/graphics/Paint;->setColor(I)V

    .line 46
    .line 47
    .line 48
    :cond_1
    return-void
.end method

.method public final getFontSize$com_dsh_mobile_react_native_enriched_markdown_release()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->fontSize:F

    .line 2
    .line 3
    return p0
.end method

.method public final getLatex$com_dsh_mobile_react_native_enriched_markdown_release()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->latex:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public getSize(Landroid/graphics/Paint;Ljava/lang/CharSequence;IILandroid/graphics/Paint$FontMetricsInt;)I
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->prepareResources()V

    .line 5
    .line 6
    .line 7
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->fallbackText:Ljava/lang/String;

    .line 8
    .line 9
    if-eqz p2, :cond_2

    .line 10
    .line 11
    invoke-virtual {p1, p2}, Landroid/graphics/Paint;->measureText(Ljava/lang/String;)F

    .line 12
    .line 13
    .line 14
    move-result p2

    .line 15
    float-to-double p2, p2

    .line 16
    invoke-static {p2, p3}, Ljava/lang/Math;->ceil(D)D

    .line 17
    .line 18
    .line 19
    move-result-wide p2

    .line 20
    double-to-float p2, p2

    .line 21
    float-to-int p2, p2

    .line 22
    const/4 p3, 0x1

    .line 23
    if-ge p2, p3, :cond_0

    .line 24
    .line 25
    move p2, p3

    .line 26
    :cond_0
    iput p2, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->cachedWidth:I

    .line 27
    .line 28
    if-eqz p5, :cond_1

    .line 29
    .line 30
    invoke-virtual {p1}, Landroid/graphics/Paint;->getFontMetricsInt()Landroid/graphics/Paint$FontMetricsInt;

    .line 31
    .line 32
    .line 33
    move-result-object p1

    .line 34
    iget p2, p1, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 35
    .line 36
    iput p2, p5, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 37
    .line 38
    iget p2, p1, Landroid/graphics/Paint$FontMetricsInt;->top:I

    .line 39
    .line 40
    iput p2, p5, Landroid/graphics/Paint$FontMetricsInt;->top:I

    .line 41
    .line 42
    iget p2, p1, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 43
    .line 44
    iput p2, p5, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 45
    .line 46
    iget p1, p1, Landroid/graphics/Paint$FontMetricsInt;->bottom:I

    .line 47
    .line 48
    iput p1, p5, Landroid/graphics/Paint$FontMetricsInt;->bottom:I

    .line 49
    .line 50
    :cond_1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->cachedWidth:I

    .line 51
    .line 52
    return p0

    .line 53
    :cond_2
    if-eqz p5, :cond_4

    .line 54
    .line 55
    iget p1, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->mathAscent:F

    .line 56
    .line 57
    float-to-double p1, p1

    .line 58
    invoke-static {p1, p2}, Ljava/lang/Math;->ceil(D)D

    .line 59
    .line 60
    .line 61
    move-result-wide p1

    .line 62
    double-to-float p1, p1

    .line 63
    float-to-int p1, p1

    .line 64
    neg-int p2, p1

    .line 65
    iput p2, p5, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 66
    .line 67
    iput p2, p5, Landroid/graphics/Paint$FontMetricsInt;->top:I

    .line 68
    .line 69
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->cachedBitmap:Landroid/graphics/Bitmap;

    .line 70
    .line 71
    if-eqz p2, :cond_3

    .line 72
    .line 73
    invoke-virtual {p2}, Landroid/graphics/Bitmap;->getHeight()I

    .line 74
    .line 75
    .line 76
    move-result p2

    .line 77
    goto :goto_0

    .line 78
    :cond_3
    iget p2, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->mathAscent:F

    .line 79
    .line 80
    iget p3, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->mathDescent:F

    .line 81
    .line 82
    add-float/2addr p2, p3

    .line 83
    float-to-double p2, p2

    .line 84
    invoke-static {p2, p3}, Ljava/lang/Math;->ceil(D)D

    .line 85
    .line 86
    .line 87
    move-result-wide p2

    .line 88
    double-to-float p2, p2

    .line 89
    float-to-int p2, p2

    .line 90
    :goto_0
    sub-int/2addr p2, p1

    .line 91
    iput p2, p5, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 92
    .line 93
    iput p2, p5, Landroid/graphics/Paint$FontMetricsInt;->bottom:I

    .line 94
    .line 95
    :cond_4
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->cachedWidth:I

    .line 96
    .line 97
    return p0
.end method
