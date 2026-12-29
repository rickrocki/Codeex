.class public final Lcom/swmansion/enriched/markdown/segments/MathContainerView$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/segments/MathContainerView;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Companion"
.end annotation


# direct methods
.method private constructor <init>()V
    .locals 0

    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/MathContainerView$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final measureMathHeight(Ljava/lang/String;Lcom/swmansion/enriched/markdown/styles/MathStyle;Landroid/content/Context;)F
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    new-instance p0, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;

    .line 11
    .line 12
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/MathStyle;->getFontSize()F

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    sget-object v1, Lcom/swmansion/enriched/markdown/spans/MathRenderMode;->Display:Lcom/swmansion/enriched/markdown/spans/MathRenderMode;

    .line 17
    .line 18
    invoke-direct {p0, v0, p1, v1}, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;-><init>(FLjava/lang/String;Lcom/swmansion/enriched/markdown/spans/MathRenderMode;)V

    .line 19
    .line 20
    .line 21
    invoke-static {p0}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    invoke-static {p3, p0}, Lcom/swmansion/enriched/markdown/spans/MathMeasureHelper;->measure(Landroid/content/Context;Ljava/util/List;)Ljava/util/List;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    invoke-static {p0}, Lp20;->y(Ljava/util/List;)Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    check-cast p0, Lcom/swmansion/enriched/markdown/spans/MathMetrics;

    .line 34
    .line 35
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spans/MathMetrics;->getAscent()F

    .line 36
    .line 37
    .line 38
    move-result p1

    .line 39
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spans/MathMetrics;->getDescent()F

    .line 40
    .line 41
    .line 42
    move-result p0

    .line 43
    add-float/2addr p0, p1

    .line 44
    float-to-double p0, p0

    .line 45
    invoke-static {p0, p1}, Ljava/lang/Math;->ceil(D)D

    .line 46
    .line 47
    .line 48
    move-result-wide p0

    .line 49
    double-to-float p0, p0

    .line 50
    float-to-int p0, p0

    .line 51
    int-to-float p0, p0

    .line 52
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/MathStyle;->getPadding()F

    .line 53
    .line 54
    .line 55
    move-result p1

    .line 56
    const/high16 p2, 0x40000000    # 2.0f

    .line 57
    .line 58
    mul-float/2addr p1, p2

    .line 59
    add-float/2addr p1, p0

    .line 60
    return p1
.end method
