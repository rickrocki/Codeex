.class public final Lcom/swmansion/enriched/markdown/spans/MathMeasureHelper;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final INSTANCE:Lcom/swmansion/enriched/markdown/spans/MathMeasureHelper;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/spans/MathMeasureHelper;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/spans/MathMeasureHelper;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/MathMeasureHelper;->INSTANCE:Lcom/swmansion/enriched/markdown/spans/MathMeasureHelper;

    .line 7
    .line 8
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic a(Ljava/lang/String;)Landroid/graphics/Typeface;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/spans/MathMeasureHelper;->measureSingle$lambda$0(Ljava/lang/String;)Landroid/graphics/Typeface;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final estimateFallback(Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;)Lcom/swmansion/enriched/markdown/spans/MathMetrics;
    .locals 4

    .line 1
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->getFontSize()F

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    const v0, 0x3fb33333    # 1.4f

    .line 6
    .line 7
    .line 8
    mul-float/2addr p0, v0

    .line 9
    new-instance v0, Lcom/swmansion/enriched/markdown/spans/MathMetrics;

    .line 10
    .line 11
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->getFontSize()F

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->getLatex()Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object v2

    .line 19
    invoke-virtual {v2}, Ljava/lang/String;->length()I

    .line 20
    .line 21
    .line 22
    move-result v2

    .line 23
    int-to-float v2, v2

    .line 24
    mul-float/2addr v1, v2

    .line 25
    const/high16 v2, 0x3f000000    # 0.5f

    .line 26
    .line 27
    mul-float/2addr v1, v2

    .line 28
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->getFontSize()F

    .line 29
    .line 30
    .line 31
    move-result v2

    .line 32
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->getFontSize()F

    .line 33
    .line 34
    .line 35
    move-result p1

    .line 36
    const/high16 v3, 0x41a00000    # 20.0f

    .line 37
    .line 38
    mul-float/2addr p1, v3

    .line 39
    invoke-static {v1, v2, p1}, Lhw3;->b(FFF)F

    .line 40
    .line 41
    .line 42
    move-result p1

    .line 43
    float-to-int p1, p1

    .line 44
    const v1, 0x3f333333    # 0.7f

    .line 45
    .line 46
    .line 47
    mul-float/2addr v1, p0

    .line 48
    const v2, 0x3e99999a    # 0.3f

    .line 49
    .line 50
    .line 51
    mul-float/2addr p0, v2

    .line 52
    invoke-direct {v0, p1, v1, p0}, Lcom/swmansion/enriched/markdown/spans/MathMetrics;-><init>(IFF)V

    .line 53
    .line 54
    .line 55
    return-object v0
.end method

.method public static final measure(Landroid/content/Context;Ljava/util/List;)Ljava/util/List;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;",
            ">;)",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/spans/MathMetrics;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-interface {p1}, Ljava/util/List;->isEmpty()Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    sget-object p0, Lvk0;->W:Lvk0;

    .line 14
    .line 15
    return-object p0

    .line 16
    :cond_0
    const/4 v0, 0x2

    .line 17
    const/4 v1, 0x0

    .line 18
    invoke-static {p0, v1, v0, v1}, Lio/ratex/RaTeXFontLoader;->ensureLoaded$default(Landroid/content/Context;Ljava/lang/String;ILjava/lang/Object;)I

    .line 19
    .line 20
    .line 21
    new-instance v0, Ljava/util/ArrayList;

    .line 22
    .line 23
    const/16 v1, 0xa

    .line 24
    .line 25
    invoke-static {p1, v1}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 26
    .line 27
    .line 28
    move-result v1

    .line 29
    invoke-direct {v0, v1}, Ljava/util/ArrayList;-><init>(I)V

    .line 30
    .line 31
    .line 32
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 33
    .line 34
    .line 35
    move-result-object p1

    .line 36
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 37
    .line 38
    .line 39
    move-result v1

    .line 40
    if-eqz v1, :cond_2

    .line 41
    .line 42
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 43
    .line 44
    .line 45
    move-result-object v1

    .line 46
    check-cast v1, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;

    .line 47
    .line 48
    sget-object v2, Lcom/swmansion/enriched/markdown/spans/MathMeasureHelper;->INSTANCE:Lcom/swmansion/enriched/markdown/spans/MathMeasureHelper;

    .line 49
    .line 50
    :try_start_0
    invoke-direct {v2, p0, v1}, Lcom/swmansion/enriched/markdown/spans/MathMeasureHelper;->measureSingle(Landroid/content/Context;Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;)Lcom/swmansion/enriched/markdown/spans/MathMetrics;

    .line 51
    .line 52
    .line 53
    move-result-object v2
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 54
    goto :goto_1

    .line 55
    :catchall_0
    move-exception v2

    .line 56
    new-instance v3, Lye2;

    .line 57
    .line 58
    invoke-direct {v3, v2}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 59
    .line 60
    .line 61
    move-object v2, v3

    .line 62
    :goto_1
    invoke-static {v2}, Lze2;->a(Ljava/lang/Object;)Ljava/lang/Throwable;

    .line 63
    .line 64
    .line 65
    move-result-object v3

    .line 66
    if-eqz v3, :cond_1

    .line 67
    .line 68
    sget-object v2, Lcom/swmansion/enriched/markdown/spans/MathMeasureHelper;->INSTANCE:Lcom/swmansion/enriched/markdown/spans/MathMeasureHelper;

    .line 69
    .line 70
    invoke-direct {v2, v1}, Lcom/swmansion/enriched/markdown/spans/MathMeasureHelper;->estimateFallback(Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;)Lcom/swmansion/enriched/markdown/spans/MathMetrics;

    .line 71
    .line 72
    .line 73
    move-result-object v2

    .line 74
    :cond_1
    check-cast v2, Lcom/swmansion/enriched/markdown/spans/MathMetrics;

    .line 75
    .line 76
    invoke-virtual {v0, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 77
    .line 78
    .line 79
    goto :goto_0

    .line 80
    :cond_2
    return-object v0
.end method

.method private final measureSingle(Landroid/content/Context;Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;)Lcom/swmansion/enriched/markdown/spans/MathMetrics;
    .locals 6

    .line 1
    sget-object v0, Lio/ratex/RaTeXEngine;->INSTANCE:Lio/ratex/RaTeXEngine;

    .line 2
    .line 3
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->getLatex()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->getMode()Lcom/swmansion/enriched/markdown/spans/MathRenderMode;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    sget-object p1, Lcom/swmansion/enriched/markdown/spans/MathRenderMode;->Display:Lcom/swmansion/enriched/markdown/spans/MathRenderMode;

    .line 12
    .line 13
    if-ne p0, p1, :cond_0

    .line 14
    .line 15
    const/4 p0, 0x1

    .line 16
    :goto_0
    move v2, p0

    .line 17
    goto :goto_1

    .line 18
    :cond_0
    const/4 p0, 0x0

    .line 19
    goto :goto_0

    .line 20
    :goto_1
    const/4 v4, 0x4

    .line 21
    const/4 v5, 0x0

    .line 22
    const/4 v3, 0x0

    .line 23
    invoke-static/range {v0 .. v5}, Lio/ratex/RaTeXEngine;->parseBlocking$default(Lio/ratex/RaTeXEngine;Ljava/lang/String;ZIILjava/lang/Object;)Lio/ratex/DisplayList;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    new-instance p1, Lio/ratex/RaTeXRenderer;

    .line 28
    .line 29
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->getFontSize()F

    .line 30
    .line 31
    .line 32
    move-result p2

    .line 33
    new-instance v0, Lcf1;

    .line 34
    .line 35
    const/16 v1, 0xb

    .line 36
    .line 37
    invoke-direct {v0, v1}, Lcf1;-><init>(B)V

    .line 38
    .line 39
    .line 40
    invoke-direct {p1, p0, p2, v0}, Lio/ratex/RaTeXRenderer;-><init>(Lio/ratex/DisplayList;FLkotlin/jvm/functions/Function1;)V

    .line 41
    .line 42
    .line 43
    new-instance p0, Lcom/swmansion/enriched/markdown/spans/MathMetrics;

    .line 44
    .line 45
    invoke-virtual {p1}, Lio/ratex/RaTeXRenderer;->getWidthPx()F

    .line 46
    .line 47
    .line 48
    move-result p2

    .line 49
    float-to-int p2, p2

    .line 50
    invoke-virtual {p1}, Lio/ratex/RaTeXRenderer;->getHeightPx()F

    .line 51
    .line 52
    .line 53
    move-result v0

    .line 54
    invoke-virtual {p1}, Lio/ratex/RaTeXRenderer;->getDepthPx()F

    .line 55
    .line 56
    .line 57
    move-result p1

    .line 58
    invoke-direct {p0, p2, v0, p1}, Lcom/swmansion/enriched/markdown/spans/MathMetrics;-><init>(IFF)V

    .line 59
    .line 60
    .line 61
    return-object p0
.end method

.method private static final measureSingle$lambda$0(Ljava/lang/String;)Landroid/graphics/Typeface;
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
