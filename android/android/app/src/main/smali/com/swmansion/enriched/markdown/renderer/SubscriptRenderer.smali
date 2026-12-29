.class public final Lcom/swmansion/enriched/markdown/renderer/SubscriptRenderer;
.super Lcom/swmansion/enriched/markdown/renderer/BaselineShiftRenderer;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/renderer/BaselineShiftRenderer;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public baselineOffsetScale(Lcom/swmansion/enriched/markdown/renderer/RendererFactory;)F
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getStyleCache()Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->getSubscriptBaselineOffsetScale()F

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    neg-float p0, p0

    .line 13
    return p0
.end method

.method public fontScale(Lcom/swmansion/enriched/markdown/renderer/RendererFactory;)F
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getStyleCache()Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->getSubscriptFontScale()F

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    return p0
.end method

.method public spanType()Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;
    .locals 0

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;->SUBSCRIPT:Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;

    .line 2
    .line 3
    return-object p0
.end method
