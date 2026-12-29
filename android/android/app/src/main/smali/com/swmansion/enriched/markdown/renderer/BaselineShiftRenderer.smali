.class public abstract Lcom/swmansion/enriched/markdown/renderer/BaselineShiftRenderer;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/renderer/NodeRenderer;


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public abstract baselineOffsetScale(Lcom/swmansion/enriched/markdown/renderer/RendererFactory;)F
.end method

.method public abstract fontScale(Lcom/swmansion/enriched/markdown/renderer/RendererFactory;)F
.end method

.method public render(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Landroid/text/SpannableStringBuilder;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/renderer/RendererFactory;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;",
            "Landroid/text/SpannableStringBuilder;",
            "Lkotlin/jvm/functions/Function1;",
            "Lkotlin/jvm/functions/Function1;",
            "Lcom/swmansion/enriched/markdown/renderer/RendererFactory;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p2}, Landroid/text/SpannableStringBuilder;->length()I

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    invoke-virtual {p5, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->renderChildren(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Landroid/text/SpannableStringBuilder;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;)V

    .line 15
    .line 16
    .line 17
    invoke-virtual {p2}, Landroid/text/SpannableStringBuilder;->length()I

    .line 18
    .line 19
    .line 20
    move-result p1

    .line 21
    if-le p1, v0, :cond_0

    .line 22
    .line 23
    new-instance p2, Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan;

    .line 24
    .line 25
    invoke-virtual {p0, p5}, Lcom/swmansion/enriched/markdown/renderer/BaselineShiftRenderer;->fontScale(Lcom/swmansion/enriched/markdown/renderer/RendererFactory;)F

    .line 26
    .line 27
    .line 28
    move-result p3

    .line 29
    invoke-virtual {p0, p5}, Lcom/swmansion/enriched/markdown/renderer/BaselineShiftRenderer;->baselineOffsetScale(Lcom/swmansion/enriched/markdown/renderer/RendererFactory;)F

    .line 30
    .line 31
    .line 32
    move-result p4

    .line 33
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/renderer/BaselineShiftRenderer;->spanType()Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    invoke-direct {p2, p3, p4, p0}, Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan;-><init>(FFLcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;)V

    .line 38
    .line 39
    .line 40
    invoke-virtual {p5, p2, v0, p1}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->registerDeferredSpan(Landroid/text/style/MetricAffectingSpan;II)V

    .line 41
    .line 42
    .line 43
    :cond_0
    return-void
.end method

.method public abstract spanType()Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;
.end method
