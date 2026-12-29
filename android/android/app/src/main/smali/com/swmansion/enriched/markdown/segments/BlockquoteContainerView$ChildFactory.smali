.class final Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$ChildFactory;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/segments/SegmentViewFactory;


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x12
    name = "ChildFactory"
.end annotation


# instance fields
.field final synthetic this$0:Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$ChildFactory;->this$0:Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;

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
    return-void
.end method

.method public createView(Lcom/swmansion/enriched/markdown/segments/RenderedSegment;)Landroid/view/View;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    instance-of v0, p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Text;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;

    .line 9
    .line 10
    check-cast p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Text;

    .line 11
    .line 12
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$ChildFactory;->this$0:Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;

    .line 13
    .line 14
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->access$getParentConfig$p(Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;)Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    invoke-virtual {v0, p1, p0}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->createTextView(Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Text;Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;)Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0

    .line 23
    :cond_0
    instance-of v0, p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Table;

    .line 24
    .line 25
    if-eqz v0, :cond_1

    .line 26
    .line 27
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;

    .line 28
    .line 29
    check-cast p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Table;

    .line 30
    .line 31
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$ChildFactory;->this$0:Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;

    .line 32
    .line 33
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->access$getParentConfig$p(Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;)Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    invoke-virtual {v0, p1, p0}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->createTableView(Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Table;Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;)Lcom/swmansion/enriched/markdown/segments/TableContainerView;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    return-object p0

    .line 42
    :cond_1
    instance-of v0, p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Math;

    .line 43
    .line 44
    if-eqz v0, :cond_2

    .line 45
    .line 46
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;

    .line 47
    .line 48
    check-cast p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Math;

    .line 49
    .line 50
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$ChildFactory;->this$0:Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;

    .line 51
    .line 52
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->access$getParentConfig$p(Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;)Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;

    .line 53
    .line 54
    .line 55
    move-result-object p0

    .line 56
    invoke-virtual {v0, p1, p0}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->createMathView(Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Math;Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;)Landroid/view/View;

    .line 57
    .line 58
    .line 59
    move-result-object p0

    .line 60
    return-object p0

    .line 61
    :cond_2
    instance-of v0, p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;

    .line 62
    .line 63
    if-eqz v0, :cond_3

    .line 64
    .line 65
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;

    .line 66
    .line 67
    check-cast p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;

    .line 68
    .line 69
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$ChildFactory;->this$0:Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;

    .line 70
    .line 71
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->access$getParentConfig$p(Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;)Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;

    .line 72
    .line 73
    .line 74
    move-result-object p0

    .line 75
    invoke-virtual {v0, p1, p0}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->createCodeBlockView(Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;)Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;

    .line 76
    .line 77
    .line 78
    move-result-object p0

    .line 79
    return-object p0

    .line 80
    :cond_3
    instance-of v0, p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;

    .line 81
    .line 82
    if-eqz v0, :cond_4

    .line 83
    .line 84
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;

    .line 85
    .line 86
    check-cast p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;

    .line 87
    .line 88
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$ChildFactory;->this$0:Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;

    .line 89
    .line 90
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->access$getParentConfig$p(Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;)Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;

    .line 91
    .line 92
    .line 93
    move-result-object p0

    .line 94
    invoke-virtual {v0, p1, p0}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->createBlockquoteView(Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;)Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;

    .line 95
    .line 96
    .line 97
    move-result-object p0

    .line 98
    const/4 p1, 0x1

    .line 99
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->setNested(Z)V

    .line 100
    .line 101
    .line 102
    return-object p0

    .line 103
    :cond_4
    instance-of v0, p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Video;

    .line 104
    .line 105
    if-eqz v0, :cond_5

    .line 106
    .line 107
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;

    .line 108
    .line 109
    check-cast p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Video;

    .line 110
    .line 111
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$ChildFactory;->this$0:Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;

    .line 112
    .line 113
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->access$getParentConfig$p(Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;)Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;

    .line 114
    .line 115
    .line 116
    move-result-object p0

    .line 117
    invoke-virtual {v0, p1, p0}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->createVideoView(Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Video;Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;)Landroid/view/View;

    .line 118
    .line 119
    .line 120
    move-result-object p0

    .line 121
    return-object p0

    .line 122
    :cond_5
    instance-of v0, p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;

    .line 123
    .line 124
    if-eqz v0, :cond_6

    .line 125
    .line 126
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;

    .line 127
    .line 128
    check-cast p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;

    .line 129
    .line 130
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$ChildFactory;->this$0:Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;

    .line 131
    .line 132
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->access$getParentConfig$p(Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;)Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;

    .line 133
    .line 134
    .line 135
    move-result-object p0

    .line 136
    invoke-virtual {v0, p1, p0}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->createBlockSlotView(Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;)Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;

    .line 137
    .line 138
    .line 139
    move-result-object p0

    .line 140
    return-object p0

    .line 141
    :cond_6
    invoke-static {p1}, Loy3;->c(Ljava/lang/Object;)V

    .line 142
    .line 143
    .line 144
    const/4 p0, 0x0

    .line 145
    throw p0
.end method

.method public matchesKind(Landroid/view/View;Lcom/swmansion/enriched/markdown/segments/RenderedSegment;)Z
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
    instance-of p0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Text;

    .line 8
    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    instance-of p0, p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;

    .line 12
    .line 13
    return p0

    .line 14
    :cond_0
    instance-of p0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Table;

    .line 15
    .line 16
    if-eqz p0, :cond_1

    .line 17
    .line 18
    instance-of p0, p1, Lcom/swmansion/enriched/markdown/segments/TableContainerView;

    .line 19
    .line 20
    return p0

    .line 21
    :cond_1
    instance-of p0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Math;

    .line 22
    .line 23
    if-eqz p0, :cond_2

    .line 24
    .line 25
    sget-object p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;

    .line 26
    .line 27
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->isMathContainerView(Landroid/view/View;)Z

    .line 28
    .line 29
    .line 30
    move-result p0

    .line 31
    return p0

    .line 32
    :cond_2
    instance-of p0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;

    .line 33
    .line 34
    if-eqz p0, :cond_3

    .line 35
    .line 36
    instance-of p0, p1, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;

    .line 37
    .line 38
    return p0

    .line 39
    :cond_3
    instance-of p0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;

    .line 40
    .line 41
    if-eqz p0, :cond_4

    .line 42
    .line 43
    instance-of p0, p1, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;

    .line 44
    .line 45
    return p0

    .line 46
    :cond_4
    instance-of p0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Video;

    .line 47
    .line 48
    if-eqz p0, :cond_5

    .line 49
    .line 50
    sget-object p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;

    .line 51
    .line 52
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->isVideoContainerView(Landroid/view/View;)Z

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
    instance-of p0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Text;

    .line 8
    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    sget-object p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;

    .line 12
    .line 13
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;

    .line 14
    .line 15
    check-cast p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Text;

    .line 16
    .line 17
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->updateTextView(Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Text;)V

    .line 18
    .line 19
    .line 20
    return-void

    .line 21
    :cond_0
    instance-of p0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Table;

    .line 22
    .line 23
    if-eqz p0, :cond_1

    .line 24
    .line 25
    check-cast p1, Lcom/swmansion/enriched/markdown/segments/TableContainerView;

    .line 26
    .line 27
    check-cast p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Table;

    .line 28
    .line 29
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Table;->getNode()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->applyTableNode(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)V

    .line 34
    .line 35
    .line 36
    return-void

    .line 37
    :cond_1
    instance-of p0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Math;

    .line 38
    .line 39
    if-eqz p0, :cond_2

    .line 40
    .line 41
    sget-object p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;

    .line 42
    .line 43
    check-cast p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Math;

    .line 44
    .line 45
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->updateMathView(Landroid/view/View;Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Math;)V

    .line 46
    .line 47
    .line 48
    return-void

    .line 49
    :cond_2
    instance-of p0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;

    .line 50
    .line 51
    if-eqz p0, :cond_3

    .line 52
    .line 53
    check-cast p1, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;

    .line 54
    .line 55
    check-cast p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;

    .line 56
    .line 57
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;->getNode()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 58
    .line 59
    .line 60
    move-result-object p0

    .line 61
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->applyCodeBlockNode(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)V

    .line 62
    .line 63
    .line 64
    return-void

    .line 65
    :cond_3
    instance-of p0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;

    .line 66
    .line 67
    if-eqz p0, :cond_4

    .line 68
    .line 69
    check-cast p1, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;

    .line 70
    .line 71
    check-cast p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;

    .line 72
    .line 73
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;->getNode()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 74
    .line 75
    .line 76
    move-result-object p0

    .line 77
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;->getTaskIndexOffset()I

    .line 78
    .line 79
    .line 80
    move-result p2

    .line 81
    invoke-virtual {p1, p0, p2}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->applyBlockquoteNode(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;I)V

    .line 82
    .line 83
    .line 84
    return-void

    .line 85
    :cond_4
    instance-of p0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Video;

    .line 86
    .line 87
    if-eqz p0, :cond_5

    .line 88
    .line 89
    sget-object p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;

    .line 90
    .line 91
    check-cast p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Video;

    .line 92
    .line 93
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->updateVideoView(Landroid/view/View;Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Video;)V

    .line 94
    .line 95
    .line 96
    return-void

    .line 97
    :cond_5
    instance-of p0, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;

    .line 98
    .line 99
    if-eqz p0, :cond_6

    .line 100
    .line 101
    sget-object p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;

    .line 102
    .line 103
    check-cast p1, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;

    .line 104
    .line 105
    check-cast p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;

    .line 106
    .line 107
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->updateBlockSlotView(Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;)V

    .line 108
    .line 109
    .line 110
    return-void

    .line 111
    :cond_6
    invoke-static {p2}, Loy3;->c(Ljava/lang/Object;)V

    .line 112
    .line 113
    .line 114
    const/4 p0, 0x0

    .line 115
    throw p0
.end method
