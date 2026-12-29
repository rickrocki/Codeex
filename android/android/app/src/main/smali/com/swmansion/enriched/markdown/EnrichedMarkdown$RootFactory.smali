.class final Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RootFactory;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/segments/SegmentViewFactory;


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/EnrichedMarkdown;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x12
    name = "RootFactory"
.end annotation


# instance fields
.field final synthetic this$0:Lcom/swmansion/enriched/markdown/EnrichedMarkdown;


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RootFactory;->this$0:Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public animateNewView(Landroid/view/View;Lcom/swmansion/enriched/markdown/segments/RenderedSegment;)V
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
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RootFactory;->this$0:Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 8
    .line 9
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->getStreamingAnimation()Z

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    if-eqz v0, :cond_1

    .line 14
    .line 15
    instance-of v0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Text;

    .line 16
    .line 17
    if-eqz v0, :cond_0

    .line 18
    .line 19
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RootFactory;->this$0:Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 20
    .line 21
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;

    .line 22
    .line 23
    const/4 p2, 0x0

    .line 24
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->access$animateTextViewTail(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;I)V

    .line 25
    .line 26
    .line 27
    return-void

    .line 28
    :cond_0
    instance-of v0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Table;

    .line 29
    .line 30
    if-nez v0, :cond_3

    .line 31
    .line 32
    instance-of v0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Math;

    .line 33
    .line 34
    if-nez v0, :cond_3

    .line 35
    .line 36
    instance-of v0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;

    .line 37
    .line 38
    if-nez v0, :cond_3

    .line 39
    .line 40
    instance-of v0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;

    .line 41
    .line 42
    if-nez v0, :cond_3

    .line 43
    .line 44
    instance-of v0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Video;

    .line 45
    .line 46
    if-nez v0, :cond_3

    .line 47
    .line 48
    instance-of p0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;

    .line 49
    .line 50
    if-eqz p0, :cond_2

    .line 51
    .line 52
    :cond_1
    return-void

    .line 53
    :cond_2
    invoke-static {p2}, Loy3;->c(Ljava/lang/Object;)V

    .line 54
    .line 55
    .line 56
    const/4 p0, 0x0

    .line 57
    throw p0

    .line 58
    :cond_3
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RootFactory;->this$0:Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 59
    .line 60
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->access$animateBlockViewFadeIn(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Landroid/view/View;)V

    .line 61
    .line 62
    .line 63
    return-void
.end method

.method public createView(Lcom/swmansion/enriched/markdown/segments/RenderedSegment;)Landroid/view/View;
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RootFactory;->this$0:Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 5
    .line 6
    invoke-static {v0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->access$segmentViewConfig(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;)Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Text;

    .line 11
    .line 12
    if-eqz v1, :cond_0

    .line 13
    .line 14
    sget-object v1, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;

    .line 15
    .line 16
    check-cast p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Text;

    .line 17
    .line 18
    invoke-virtual {v1, p1, v0}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->createTextView(Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Text;Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;)Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RootFactory;->this$0:Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 23
    .line 24
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->getSpoilerOverlay()Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    invoke-virtual {p1, v0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->setSpoilerOverlay(Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;)V

    .line 29
    .line 30
    .line 31
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->getEnableTaskListItemToggle()Z

    .line 32
    .line 33
    .line 34
    move-result p0

    .line 35
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->setEnableTaskListItemToggle(Z)V

    .line 36
    .line 37
    .line 38
    return-object p1

    .line 39
    :cond_0
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Table;

    .line 40
    .line 41
    if-eqz v1, :cond_1

    .line 42
    .line 43
    sget-object p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;

    .line 44
    .line 45
    check-cast p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Table;

    .line 46
    .line 47
    invoke-virtual {p0, p1, v0}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->createTableView(Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Table;Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;)Lcom/swmansion/enriched/markdown/segments/TableContainerView;

    .line 48
    .line 49
    .line 50
    move-result-object p0

    .line 51
    return-object p0

    .line 52
    :cond_1
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Math;

    .line 53
    .line 54
    if-eqz v1, :cond_2

    .line 55
    .line 56
    sget-object p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;

    .line 57
    .line 58
    check-cast p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Math;

    .line 59
    .line 60
    invoke-virtual {p0, p1, v0}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->createMathView(Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Math;Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;)Landroid/view/View;

    .line 61
    .line 62
    .line 63
    move-result-object p0

    .line 64
    return-object p0

    .line 65
    :cond_2
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;

    .line 66
    .line 67
    const/4 v2, 0x0

    .line 68
    if-eqz v1, :cond_4

    .line 69
    .line 70
    sget-object v1, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;

    .line 71
    .line 72
    move-object v3, p1

    .line 73
    check-cast v3, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;

    .line 74
    .line 75
    invoke-virtual {v1, v3, v0}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->createCodeBlockView(Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;)Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;

    .line 76
    .line 77
    .line 78
    move-result-object v0

    .line 79
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RootFactory;->this$0:Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 80
    .line 81
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->access$getPendingCodeBlockSegment$p(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;)Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;

    .line 82
    .line 83
    .line 84
    move-result-object p0

    .line 85
    if-ne p1, p0, :cond_3

    .line 86
    .line 87
    const/4 v2, 0x1

    .line 88
    :cond_3
    invoke-virtual {v0, v2}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->setPending(Z)V

    .line 89
    .line 90
    .line 91
    return-object v0

    .line 92
    :cond_4
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;

    .line 93
    .line 94
    if-eqz v1, :cond_5

    .line 95
    .line 96
    sget-object p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;

    .line 97
    .line 98
    check-cast p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;

    .line 99
    .line 100
    invoke-virtual {p0, p1, v0}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->createBlockquoteView(Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;)Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;

    .line 101
    .line 102
    .line 103
    move-result-object p0

    .line 104
    return-object p0

    .line 105
    :cond_5
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Video;

    .line 106
    .line 107
    if-eqz v1, :cond_6

    .line 108
    .line 109
    sget-object p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;

    .line 110
    .line 111
    check-cast p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Video;

    .line 112
    .line 113
    invoke-virtual {p0, p1, v0}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->createVideoView(Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Video;Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;)Landroid/view/View;

    .line 114
    .line 115
    .line 116
    move-result-object p0

    .line 117
    return-object p0

    .line 118
    :cond_6
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;

    .line 119
    .line 120
    if-eqz v1, :cond_8

    .line 121
    .line 122
    sget-object v1, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;

    .line 123
    .line 124
    check-cast p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;

    .line 125
    .line 126
    invoke-virtual {v1, p1, v0}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->createBlockSlotView(Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;)Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;

    .line 127
    .line 128
    .line 129
    move-result-object v0

    .line 130
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RootFactory;->this$0:Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 131
    .line 132
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->access$getBlockSlotHeights$p(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;)Ljava/util/Map;

    .line 133
    .line 134
    .line 135
    move-result-object p0

    .line 136
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->getSlotId()Ljava/lang/String;

    .line 137
    .line 138
    .line 139
    move-result-object p1

    .line 140
    invoke-interface {p0, p1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 141
    .line 142
    .line 143
    move-result-object p0

    .line 144
    check-cast p0, Ljava/lang/Integer;

    .line 145
    .line 146
    if-eqz p0, :cond_7

    .line 147
    .line 148
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 149
    .line 150
    .line 151
    move-result v2

    .line 152
    :cond_7
    invoke-virtual {v0, v2}, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->setSlotHeight(I)V

    .line 153
    .line 154
    .line 155
    return-object v0

    .line 156
    :cond_8
    invoke-static {p1}, Loy3;->c(Ljava/lang/Object;)V

    .line 157
    .line 158
    .line 159
    const/4 p0, 0x0

    .line 160
    throw p0
.end method

.method public matchesKind(Landroid/view/View;Lcom/swmansion/enriched/markdown/segments/RenderedSegment;)Z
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
    instance-of v0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Text;

    .line 8
    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    instance-of p0, p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;

    .line 12
    .line 13
    return p0

    .line 14
    :cond_0
    instance-of v0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Table;

    .line 15
    .line 16
    if-eqz v0, :cond_1

    .line 17
    .line 18
    instance-of p0, p1, Lcom/swmansion/enriched/markdown/segments/TableContainerView;

    .line 19
    .line 20
    return p0

    .line 21
    :cond_1
    instance-of v0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Math;

    .line 22
    .line 23
    if-eqz v0, :cond_2

    .line 24
    .line 25
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RootFactory;->this$0:Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 26
    .line 27
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->access$isMathContainerView(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Landroid/view/View;)Z

    .line 28
    .line 29
    .line 30
    move-result p0

    .line 31
    return p0

    .line 32
    :cond_2
    instance-of v0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;

    .line 33
    .line 34
    if-eqz v0, :cond_3

    .line 35
    .line 36
    instance-of p0, p1, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;

    .line 37
    .line 38
    return p0

    .line 39
    :cond_3
    instance-of v0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;

    .line 40
    .line 41
    if-eqz v0, :cond_4

    .line 42
    .line 43
    instance-of p0, p1, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;

    .line 44
    .line 45
    return p0

    .line 46
    :cond_4
    instance-of v0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Video;

    .line 47
    .line 48
    if-eqz v0, :cond_5

    .line 49
    .line 50
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RootFactory;->this$0:Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 51
    .line 52
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->access$isVideoContainerView(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Landroid/view/View;)Z

    .line 53
    .line 54
    .line 55
    move-result p0

    .line 56
    return p0

    .line 57
    :cond_5
    instance-of p0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;

    .line 58
    .line 59
    if-eqz p0, :cond_6

    .line 60
    .line 61
    instance-of p0, p1, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;

    .line 62
    .line 63
    return p0

    .line 64
    :cond_6
    invoke-static {p2}, Loy3;->c(Ljava/lang/Object;)V

    .line 65
    .line 66
    .line 67
    const/4 p0, 0x0

    .line 68
    throw p0
.end method

.method public updateView(Landroid/view/View;Lcom/swmansion/enriched/markdown/segments/RenderedSegment;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    instance-of v0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Text;

    .line 8
    .line 9
    const/4 v1, 0x0

    .line 10
    if-eqz v0, :cond_1

    .line 11
    .line 12
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;

    .line 13
    .line 14
    invoke-virtual {p1}, Lx9;->getText()Ljava/lang/CharSequence;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    if-eqz v0, :cond_0

    .line 19
    .line 20
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 21
    .line 22
    .line 23
    move-result v1

    .line 24
    :cond_0
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;

    .line 25
    .line 26
    check-cast p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Text;

    .line 27
    .line 28
    invoke-virtual {v0, p1, p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->updateTextView(Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Text;)V

    .line 29
    .line 30
    .line 31
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RootFactory;->this$0:Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 32
    .line 33
    invoke-static {p0, p1, v1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->access$animateTextViewTail(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;I)V

    .line 34
    .line 35
    .line 36
    return-void

    .line 37
    :cond_1
    instance-of v0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Table;

    .line 38
    .line 39
    if-eqz v0, :cond_3

    .line 40
    .line 41
    check-cast p1, Lcom/swmansion/enriched/markdown/segments/TableContainerView;

    .line 42
    .line 43
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->getRowCount()I

    .line 44
    .line 45
    .line 46
    move-result v0

    .line 47
    check-cast p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Table;

    .line 48
    .line 49
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Table;->getNode()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 50
    .line 51
    .line 52
    move-result-object p2

    .line 53
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->applyTableNode(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)V

    .line 54
    .line 55
    .line 56
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RootFactory;->this$0:Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 57
    .line 58
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->getStreamingAnimation()Z

    .line 59
    .line 60
    .line 61
    move-result p2

    .line 62
    if-eqz p2, :cond_2

    .line 63
    .line 64
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RootFactory;->this$0:Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 65
    .line 66
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 67
    .line 68
    .line 69
    move-result-object p0

    .line 70
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 71
    .line 72
    .line 73
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/utils/common/MotionPreferencesKt;->isReducedMotionEnabled(Landroid/content/Context;)Z

    .line 74
    .line 75
    .line 76
    move-result p0

    .line 77
    if-nez p0, :cond_2

    .line 78
    .line 79
    const-wide/16 v1, 0xc8

    .line 80
    .line 81
    invoke-virtual {p1, v0, v1, v2}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->animateNewRows(IJ)V

    .line 82
    .line 83
    .line 84
    :cond_2
    return-void

    .line 85
    :cond_3
    instance-of v0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Math;

    .line 86
    .line 87
    if-eqz v0, :cond_4

    .line 88
    .line 89
    sget-object p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;

    .line 90
    .line 91
    check-cast p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Math;

    .line 92
    .line 93
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->updateMathView(Landroid/view/View;Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Math;)V

    .line 94
    .line 95
    .line 96
    return-void

    .line 97
    :cond_4
    instance-of v0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;

    .line 98
    .line 99
    if-eqz v0, :cond_6

    .line 100
    .line 101
    check-cast p1, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;

    .line 102
    .line 103
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RootFactory;->this$0:Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 104
    .line 105
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->access$getPendingCodeBlockSegment$p(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;)Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;

    .line 106
    .line 107
    .line 108
    move-result-object p0

    .line 109
    if-ne p2, p0, :cond_5

    .line 110
    .line 111
    const/4 v1, 0x1

    .line 112
    :cond_5
    invoke-virtual {p1, v1}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->setPending(Z)V

    .line 113
    .line 114
    .line 115
    check-cast p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;

    .line 116
    .line 117
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;->getNode()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 118
    .line 119
    .line 120
    move-result-object p0

    .line 121
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->applyCodeBlockNode(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)V

    .line 122
    .line 123
    .line 124
    return-void

    .line 125
    :cond_6
    instance-of p0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;

    .line 126
    .line 127
    if-eqz p0, :cond_7

    .line 128
    .line 129
    check-cast p1, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;

    .line 130
    .line 131
    check-cast p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;

    .line 132
    .line 133
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;->getNode()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 134
    .line 135
    .line 136
    move-result-object p0

    .line 137
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;->getTaskIndexOffset()I

    .line 138
    .line 139
    .line 140
    move-result p2

    .line 141
    invoke-virtual {p1, p0, p2}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->applyBlockquoteNode(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;I)V

    .line 142
    .line 143
    .line 144
    return-void

    .line 145
    :cond_7
    instance-of p0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Video;

    .line 146
    .line 147
    if-eqz p0, :cond_8

    .line 148
    .line 149
    sget-object p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;

    .line 150
    .line 151
    check-cast p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Video;

    .line 152
    .line 153
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->updateVideoView(Landroid/view/View;Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Video;)V

    .line 154
    .line 155
    .line 156
    return-void

    .line 157
    :cond_8
    instance-of p0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;

    .line 158
    .line 159
    if-eqz p0, :cond_9

    .line 160
    .line 161
    sget-object p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;

    .line 162
    .line 163
    check-cast p1, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;

    .line 164
    .line 165
    check-cast p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;

    .line 166
    .line 167
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->updateBlockSlotView(Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;)V

    .line 168
    .line 169
    .line 170
    return-void

    .line 171
    :cond_9
    invoke-static {p2}, Loy3;->c(Ljava/lang/Object;)V

    .line 172
    .line 173
    .line 174
    const/4 p0, 0x0

    .line 175
    throw p0
.end method
