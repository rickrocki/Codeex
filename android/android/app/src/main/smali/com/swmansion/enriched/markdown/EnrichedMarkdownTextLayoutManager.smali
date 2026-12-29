.class public final Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextLayoutManager;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private forceHeightRecalculationCounter:I

.field private final view:Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextLayoutManager;->view:Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public final invalidateLayout()V
    .locals 5

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextLayoutManager;->view:Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 2
    .line 3
    invoke-virtual {v0}, Lx9;->getText()Ljava/lang/CharSequence;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextLayoutManager;->view:Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 8
    .line 9
    invoke-virtual {v1}, Landroid/widget/TextView;->getPaint()Landroid/text/TextPaint;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    sget-object v2, Lcom/swmansion/enriched/markdown/MeasurementStore;->INSTANCE:Lcom/swmansion/enriched/markdown/MeasurementStore;

    .line 14
    .line 15
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextLayoutManager;->view:Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 16
    .line 17
    invoke-virtual {v3}, Landroid/view/View;->getId()I

    .line 18
    .line 19
    .line 20
    move-result v3

    .line 21
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextLayoutManager;->view:Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 25
    .line 26
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->trailingMarginBottomPx()F

    .line 27
    .line 28
    .line 29
    move-result v4

    .line 30
    invoke-virtual {v2, v3, v0, v1, v4}, Lcom/swmansion/enriched/markdown/MeasurementStore;->store(ILjava/lang/CharSequence;Landroid/text/TextPaint;F)Z

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    if-eqz v0, :cond_0

    .line 35
    .line 36
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextLayoutManager;->view:Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 37
    .line 38
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->getStateWrapper()Lcom/facebook/react/uimanager/StateWrapper;

    .line 39
    .line 40
    .line 41
    move-result-object v0

    .line 42
    if-nez v0, :cond_1

    .line 43
    .line 44
    :cond_0
    return-void

    .line 45
    :cond_1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 46
    .line 47
    .line 48
    move-result-object v1

    .line 49
    iget v2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextLayoutManager;->forceHeightRecalculationCounter:I

    .line 50
    .line 51
    add-int/lit8 v2, v2, 0x1

    .line 52
    .line 53
    iput v2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextLayoutManager;->forceHeightRecalculationCounter:I

    .line 54
    .line 55
    const-string p0, "forceHeightRecalculationCounter"

    .line 56
    .line 57
    invoke-interface {v1, p0, v2}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 58
    .line 59
    .line 60
    invoke-interface {v0, v1}, Lcom/facebook/react/uimanager/StateWrapper;->updateState(Lcom/facebook/react/bridge/WritableMap;)V

    .line 61
    .line 62
    .line 63
    return-void
.end method

.method public final releaseMeasurementStore()V
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->INSTANCE:Lcom/swmansion/enriched/markdown/MeasurementStore;

    .line 2
    .line 3
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextLayoutManager;->view:Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 4
    .line 5
    invoke-virtual {p0}, Landroid/view/View;->getId()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    invoke-virtual {v0, p0}, Lcom/swmansion/enriched/markdown/MeasurementStore;->release(I)V

    .line 10
    .line 11
    .line 12
    return-void
.end method
