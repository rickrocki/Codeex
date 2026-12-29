.class public final Lcom/swmansion/enriched/markdown/input/layout/InputLayoutManager;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private forceHeightRecalculationCounter:I

.field private final view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V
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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/layout/InputLayoutManager;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public final invalidateLayout()V
    .locals 10

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputLayoutManager;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getStateWrapper()Lcom/facebook/react/uimanager/StateWrapper;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    if-eqz v0, :cond_2

    .line 8
    .line 9
    sget-object v1, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->INSTANCE:Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;

    .line 10
    .line 11
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputLayoutManager;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 12
    .line 13
    invoke-virtual {v0}, Landroid/view/View;->getId()I

    .line 14
    .line 15
    .line 16
    move-result v2

    .line 17
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputLayoutManager;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 18
    .line 19
    invoke-virtual {v0}, Lo8;->getText()Landroid/text/Editable;

    .line 20
    .line 21
    .line 22
    move-result-object v3

    .line 23
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputLayoutManager;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 24
    .line 25
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getTextAttributes$com_dsh_mobile_react_native_enriched_markdown_release()Lcom/facebook/react/views/text/TextAttributes;

    .line 26
    .line 27
    .line 28
    move-result-object v4

    .line 29
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputLayoutManager;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 30
    .line 31
    invoke-virtual {v0}, Landroid/widget/TextView;->getHint()Ljava/lang/CharSequence;

    .line 32
    .line 33
    .line 34
    move-result-object v0

    .line 35
    const/4 v5, 0x0

    .line 36
    if-eqz v0, :cond_0

    .line 37
    .line 38
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object v0

    .line 42
    goto :goto_0

    .line 43
    :cond_0
    move-object v0, v5

    .line 44
    :goto_0
    iget-object v6, p0, Lcom/swmansion/enriched/markdown/input/layout/InputLayoutManager;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 45
    .line 46
    invoke-virtual {v6}, Landroid/widget/TextView;->getPaint()Landroid/text/TextPaint;

    .line 47
    .line 48
    .line 49
    move-result-object v6

    .line 50
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 51
    .line 52
    .line 53
    sget v7, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 54
    .line 55
    const/16 v8, 0x23

    .line 56
    .line 57
    if-lt v7, v8, :cond_1

    .line 58
    .line 59
    iget-object v5, p0, Lcom/swmansion/enriched/markdown/input/layout/InputLayoutManager;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 60
    .line 61
    invoke-static {v5}, Lb7;->r(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)Landroid/graphics/Paint$FontMetrics;

    .line 62
    .line 63
    .line 64
    move-result-object v5

    .line 65
    :cond_1
    move-object v7, v5

    .line 66
    iget-object v5, p0, Lcom/swmansion/enriched/markdown/input/layout/InputLayoutManager;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 67
    .line 68
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getBlockStore()Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 69
    .line 70
    .line 71
    move-result-object v5

    .line 72
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->getAllRanges()Ljava/util/List;

    .line 73
    .line 74
    .line 75
    move-result-object v8

    .line 76
    iget-object v5, p0, Lcom/swmansion/enriched/markdown/input/layout/InputLayoutManager;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 77
    .line 78
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getFormatter()Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 79
    .line 80
    .line 81
    move-result-object v9

    .line 82
    move-object v5, v0

    .line 83
    invoke-virtual/range {v1 .. v9}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->store$com_dsh_mobile_react_native_enriched_markdown_release(ILandroid/text/Editable;Lcom/facebook/react/views/text/TextAttributes;Ljava/lang/String;Landroid/text/TextPaint;Landroid/graphics/Paint$FontMetrics;Ljava/util/List;Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;)Z

    .line 84
    .line 85
    .line 86
    move-result v0

    .line 87
    if-eqz v0, :cond_2

    .line 88
    .line 89
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 90
    .line 91
    .line 92
    move-result-object v0

    .line 93
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/layout/InputLayoutManager;->forceHeightRecalculationCounter:I

    .line 94
    .line 95
    add-int/lit8 v2, v1, 0x1

    .line 96
    .line 97
    iput v2, p0, Lcom/swmansion/enriched/markdown/input/layout/InputLayoutManager;->forceHeightRecalculationCounter:I

    .line 98
    .line 99
    const-string v2, "forceHeightRecalculationCounter"

    .line 100
    .line 101
    invoke-interface {v0, v2, v1}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 102
    .line 103
    .line 104
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputLayoutManager;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 105
    .line 106
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getStateWrapper()Lcom/facebook/react/uimanager/StateWrapper;

    .line 107
    .line 108
    .line 109
    move-result-object p0

    .line 110
    if-eqz p0, :cond_2

    .line 111
    .line 112
    invoke-interface {p0, v0}, Lcom/facebook/react/uimanager/StateWrapper;->updateState(Lcom/facebook/react/bridge/WritableMap;)V

    .line 113
    .line 114
    .line 115
    :cond_2
    return-void
.end method

.method public final release()V
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->INSTANCE:Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;

    .line 2
    .line 3
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputLayoutManager;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 4
    .line 5
    invoke-virtual {p0}, Landroid/view/View;->getId()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    invoke-virtual {v0, p0}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->release(I)V

    .line 10
    .line 11
    .line 12
    return-void
.end method
