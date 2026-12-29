.class public Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;
.super Landroid/widget/FrameLayout;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final segmentSignatures:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Ljava/lang/Long;",
            ">;"
        }
    .end annotation
.end field

.field protected segmentViewFactory:Lcom/swmansion/enriched/markdown/segments/SegmentViewFactory;

.field private final segmentViews:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Landroid/view/View;",
            ">;"
        }
    .end annotation
.end field

.field private trailingMarginEnabled:Z


# direct methods
.method public constructor <init>(Landroid/content/Context;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Landroid/widget/FrameLayout;-><init>(Landroid/content/Context;)V

    .line 5
    .line 6
    .line 7
    new-instance p1, Ljava/util/ArrayList;

    .line 8
    .line 9
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 10
    .line 11
    .line 12
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->segmentViews:Ljava/util/List;

    .line 13
    .line 14
    new-instance p1, Ljava/util/ArrayList;

    .line 15
    .line 16
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 17
    .line 18
    .line 19
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->segmentSignatures:Ljava/util/List;

    .line 20
    .line 21
    return-void
.end method

.method public static synthetic a(Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;Landroid/view/View;Lcom/swmansion/enriched/markdown/segments/RenderedSegment;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->applySegments$lambda$1(Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;Landroid/view/View;Lcom/swmansion/enriched/markdown/segments/RenderedSegment;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final addForAccessibility(Landroid/view/View;Ljava/util/ArrayList;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/view/View;",
            "Ljava/util/ArrayList<",
            "Landroid/view/View;",
            ">;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Landroid/view/View;->getVisibility()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    invoke-virtual {p1}, Landroid/view/View;->isImportantForAccessibility()Z

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    if-nez p0, :cond_1

    .line 13
    .line 14
    instance-of p0, p1, Landroid/view/ViewGroup;

    .line 15
    .line 16
    if-eqz p0, :cond_1

    .line 17
    .line 18
    check-cast p1, Landroid/view/ViewGroup;

    .line 19
    .line 20
    invoke-virtual {p1, p2}, Landroid/view/ViewGroup;->addChildrenForAccessibility(Ljava/util/ArrayList;)V

    .line 21
    .line 22
    .line 23
    return-void

    .line 24
    :cond_1
    invoke-virtual {p2, p1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 25
    .line 26
    .line 27
    return-void
.end method

.method private static final applySegments$lambda$0(Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;Lcom/swmansion/enriched/markdown/segments/RenderedSegment;)Landroid/view/View;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->getSegmentViewFactory()Lcom/swmansion/enriched/markdown/segments/SegmentViewFactory;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    invoke-interface {v0, p1}, Lcom/swmansion/enriched/markdown/segments/SegmentViewFactory;->createView(Lcom/swmansion/enriched/markdown/segments/RenderedSegment;)Landroid/view/View;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->getSegmentViewFactory()Lcom/swmansion/enriched/markdown/segments/SegmentViewFactory;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    invoke-interface {p0, v0, p1}, Lcom/swmansion/enriched/markdown/segments/SegmentViewFactory;->animateNewView(Landroid/view/View;Lcom/swmansion/enriched/markdown/segments/RenderedSegment;)V

    .line 17
    .line 18
    .line 19
    return-object v0
.end method

.method private static final applySegments$lambda$1(Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;Landroid/view/View;Lcom/swmansion/enriched/markdown/segments/RenderedSegment;)Ln13;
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
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->getSegmentViewFactory()Lcom/swmansion/enriched/markdown/segments/SegmentViewFactory;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-interface {p0, p1, p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewFactory;->updateView(Landroid/view/View;Lcom/swmansion/enriched/markdown/segments/RenderedSegment;)V

    .line 12
    .line 13
    .line 14
    sget-object p0, Ln13;->a:Ln13;

    .line 15
    .line 16
    return-object p0
.end method

.method public static synthetic b(Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;Lcom/swmansion/enriched/markdown/segments/RenderedSegment;)Landroid/view/View;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->applySegments$lambda$0(Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;Lcom/swmansion/enriched/markdown/segments/RenderedSegment;)Landroid/view/View;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method


# virtual methods
.method public addChildrenForAccessibility(Ljava/util/ArrayList;)V
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/ArrayList<",
            "Landroid/view/View;",
            ">;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->slotViewsForAccessibility$com_dsh_mobile_react_native_enriched_markdown_release()Ljava/util/Map;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    invoke-interface {v0}, Ljava/util/Map;->isEmpty()Z

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    if-eqz v1, :cond_0

    .line 13
    .line 14
    invoke-super {p0, p1}, Landroid/view/View;->addChildrenForAccessibility(Ljava/util/ArrayList;)V

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    :cond_0
    invoke-virtual {p0, v0, p1}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->addSegmentsForAccessibility$com_dsh_mobile_react_native_enriched_markdown_release(Ljava/util/Map;Ljava/util/ArrayList;)V

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method public final addSegmentsForAccessibility$com_dsh_mobile_react_native_enriched_markdown_release(Ljava/util/Map;Ljava/util/ArrayList;)V
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "+",
            "Landroid/view/View;",
            ">;",
            "Ljava/util/ArrayList<",
            "Landroid/view/View;",
            ">;)V"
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
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->segmentViews:Ljava/util/List;

    .line 8
    .line 9
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    :cond_0
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 14
    .line 15
    .line 16
    move-result v1

    .line 17
    if-eqz v1, :cond_3

    .line 18
    .line 19
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object v1

    .line 23
    check-cast v1, Landroid/view/View;

    .line 24
    .line 25
    instance-of v2, v1, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;

    .line 26
    .line 27
    if-eqz v2, :cond_1

    .line 28
    .line 29
    check-cast v1, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;

    .line 30
    .line 31
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->getSlotId()Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object v1

    .line 35
    invoke-interface {p1, v1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-result-object v1

    .line 39
    check-cast v1, Landroid/view/View;

    .line 40
    .line 41
    if-eqz v1, :cond_0

    .line 42
    .line 43
    invoke-direct {p0, v1, p2}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->addForAccessibility(Landroid/view/View;Ljava/util/ArrayList;)V

    .line 44
    .line 45
    .line 46
    goto :goto_0

    .line 47
    :cond_1
    instance-of v2, v1, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;

    .line 48
    .line 49
    if-eqz v2, :cond_2

    .line 50
    .line 51
    move-object v2, v1

    .line 52
    check-cast v2, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;

    .line 53
    .line 54
    invoke-virtual {v2}, Landroid/view/View;->isImportantForAccessibility()Z

    .line 55
    .line 56
    .line 57
    move-result v3

    .line 58
    if-nez v3, :cond_2

    .line 59
    .line 60
    invoke-virtual {v2, p1, p2}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->addSegmentsForAccessibility$com_dsh_mobile_react_native_enriched_markdown_release(Ljava/util/Map;Ljava/util/ArrayList;)V

    .line 61
    .line 62
    .line 63
    goto :goto_0

    .line 64
    :cond_2
    invoke-direct {p0, v1, p2}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->addForAccessibility(Landroid/view/View;Ljava/util/ArrayList;)V

    .line 65
    .line 66
    .line 67
    goto :goto_0

    .line 68
    :cond_3
    return-void
.end method

.method public final applyBlockSlotHeights$com_dsh_mobile_react_native_enriched_markdown_release(Ljava/util/Map;)Z
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Integer;",
            ">;)Z"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->segmentViews:Ljava/util/List;

    .line 5
    .line 6
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    const/4 v0, 0x0

    .line 11
    move v1, v0

    .line 12
    :cond_0
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 13
    .line 14
    .line 15
    move-result v2

    .line 16
    if-eqz v2, :cond_3

    .line 17
    .line 18
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object v2

    .line 22
    check-cast v2, Landroid/view/View;

    .line 23
    .line 24
    instance-of v3, v2, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;

    .line 25
    .line 26
    const/4 v4, 0x1

    .line 27
    if-eqz v3, :cond_2

    .line 28
    .line 29
    check-cast v2, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;

    .line 30
    .line 31
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->getSlotId()Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object v3

    .line 35
    invoke-interface {p1, v3}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-result-object v3

    .line 39
    check-cast v3, Ljava/lang/Integer;

    .line 40
    .line 41
    if-eqz v3, :cond_1

    .line 42
    .line 43
    invoke-virtual {v3}, Ljava/lang/Integer;->intValue()I

    .line 44
    .line 45
    .line 46
    move-result v3

    .line 47
    goto :goto_1

    .line 48
    :cond_1
    move v3, v0

    .line 49
    :goto_1
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->getSlotHeight()I

    .line 50
    .line 51
    .line 52
    move-result v5

    .line 53
    if-eq v5, v3, :cond_0

    .line 54
    .line 55
    invoke-virtual {v2, v3}, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->setSlotHeight(I)V

    .line 56
    .line 57
    .line 58
    :goto_2
    move v1, v4

    .line 59
    goto :goto_0

    .line 60
    :cond_2
    instance-of v3, v2, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;

    .line 61
    .line 62
    if-eqz v3, :cond_0

    .line 63
    .line 64
    check-cast v2, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;

    .line 65
    .line 66
    invoke-virtual {v2, p1}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->applyBlockSlotHeights$com_dsh_mobile_react_native_enriched_markdown_release(Ljava/util/Map;)Z

    .line 67
    .line 68
    .line 69
    move-result v2

    .line 70
    if-eqz v2, :cond_0

    .line 71
    .line 72
    goto :goto_2

    .line 73
    :cond_3
    return v1
.end method

.method public final applySegments(Ljava/util/List;Z)Z
    .locals 9
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "+",
            "Lcom/swmansion/enriched/markdown/segments/RenderedSegment;",
            ">;Z)Z"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/SegmentReconciler;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentReconciler;

    .line 5
    .line 6
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->segmentViews:Ljava/util/List;

    .line 7
    .line 8
    invoke-static {v1}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->segmentSignatures:Ljava/util/List;

    .line 13
    .line 14
    invoke-static {v2}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 15
    .line 16
    .line 17
    move-result-object v2

    .line 18
    new-instance v5, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView$applySegments$result$1;

    .line 19
    .line 20
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->getSegmentViewFactory()Lcom/swmansion/enriched/markdown/segments/SegmentViewFactory;

    .line 21
    .line 22
    .line 23
    move-result-object v3

    .line 24
    invoke-direct {v5, v3}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView$applySegments$result$1;-><init>(Ljava/lang/Object;)V

    .line 25
    .line 26
    .line 27
    new-instance v6, Lj;

    .line 28
    .line 29
    const/4 v3, 0x6

    .line 30
    invoke-direct {v6, p0, v3}, Lj;-><init>(Ljava/lang/Object;B)V

    .line 31
    .line 32
    .line 33
    new-instance v7, Lzh;

    .line 34
    .line 35
    const/4 v8, 0x1

    .line 36
    invoke-direct {v7, p0, v8}, Lzh;-><init>(Ljava/lang/Object;B)V

    .line 37
    .line 38
    .line 39
    move-object v3, p1

    .line 40
    move v4, p2

    .line 41
    invoke-virtual/range {v0 .. v7}, Lcom/swmansion/enriched/markdown/segments/SegmentReconciler;->reconcile(Ljava/util/List;Ljava/util/List;Ljava/util/List;ZLkotlin/jvm/functions/Function2;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function2;)Lcom/swmansion/enriched/markdown/segments/ReconciliationResult;

    .line 42
    .line 43
    .line 44
    move-result-object p1

    .line 45
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/segments/ReconciliationResult;->getViewsToRemove()Ljava/util/List;

    .line 46
    .line 47
    .line 48
    move-result-object p2

    .line 49
    invoke-interface {p2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 50
    .line 51
    .line 52
    move-result-object p2

    .line 53
    :goto_0
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 54
    .line 55
    .line 56
    move-result v0

    .line 57
    if-eqz v0, :cond_0

    .line 58
    .line 59
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 60
    .line 61
    .line 62
    move-result-object v0

    .line 63
    check-cast v0, Landroid/view/View;

    .line 64
    .line 65
    invoke-virtual {p0, v0}, Landroid/view/ViewGroup;->removeView(Landroid/view/View;)V

    .line 66
    .line 67
    .line 68
    goto :goto_0

    .line 69
    :cond_0
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/segments/ReconciliationResult;->getViewsToAttach()Ljava/util/List;

    .line 70
    .line 71
    .line 72
    move-result-object p2

    .line 73
    invoke-interface {p2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 74
    .line 75
    .line 76
    move-result-object p2

    .line 77
    :goto_1
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 78
    .line 79
    .line 80
    move-result v0

    .line 81
    if-eqz v0, :cond_1

    .line 82
    .line 83
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 84
    .line 85
    .line 86
    move-result-object v0

    .line 87
    check-cast v0, Landroid/view/View;

    .line 88
    .line 89
    invoke-virtual {p0, v0}, Landroid/view/ViewGroup;->addView(Landroid/view/View;)V

    .line 90
    .line 91
    .line 92
    goto :goto_1

    .line 93
    :cond_1
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/segments/ReconciliationResult;->getViews()Ljava/util/List;

    .line 94
    .line 95
    .line 96
    move-result-object p2

    .line 97
    invoke-interface {p2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 98
    .line 99
    .line 100
    move-result-object p2

    .line 101
    const/4 v0, 0x0

    .line 102
    move v1, v0

    .line 103
    :goto_2
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 104
    .line 105
    .line 106
    move-result v2

    .line 107
    if-eqz v2, :cond_4

    .line 108
    .line 109
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 110
    .line 111
    .line 112
    move-result-object v2

    .line 113
    add-int/lit8 v3, v1, 0x1

    .line 114
    .line 115
    if-ltz v1, :cond_3

    .line 116
    .line 117
    check-cast v2, Landroid/view/View;

    .line 118
    .line 119
    invoke-virtual {p0, v1}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 120
    .line 121
    .line 122
    move-result-object v4

    .line 123
    if-eq v4, v2, :cond_2

    .line 124
    .line 125
    invoke-virtual {p0, v2}, Landroid/view/ViewGroup;->detachViewFromParent(Landroid/view/View;)V

    .line 126
    .line 127
    .line 128
    invoke-virtual {v2}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    .line 129
    .line 130
    .line 131
    move-result-object v4

    .line 132
    invoke-virtual {p0, v2, v1, v4}, Landroid/view/ViewGroup;->attachViewToParent(Landroid/view/View;ILandroid/view/ViewGroup$LayoutParams;)V

    .line 133
    .line 134
    .line 135
    :cond_2
    move v1, v3

    .line 136
    goto :goto_2

    .line 137
    :cond_3
    invoke-static {}, Lq20;->l()V

    .line 138
    .line 139
    .line 140
    const/4 p0, 0x0

    .line 141
    throw p0

    .line 142
    :cond_4
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->segmentViews:Ljava/util/List;

    .line 143
    .line 144
    invoke-interface {p2}, Ljava/util/List;->clear()V

    .line 145
    .line 146
    .line 147
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->segmentViews:Ljava/util/List;

    .line 148
    .line 149
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/segments/ReconciliationResult;->getViews()Ljava/util/List;

    .line 150
    .line 151
    .line 152
    move-result-object v1

    .line 153
    invoke-interface {p2, v1}, Ljava/util/List;->addAll(Ljava/util/Collection;)Z

    .line 154
    .line 155
    .line 156
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->segmentSignatures:Ljava/util/List;

    .line 157
    .line 158
    invoke-interface {p2}, Ljava/util/List;->clear()V

    .line 159
    .line 160
    .line 161
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->segmentSignatures:Ljava/util/List;

    .line 162
    .line 163
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/segments/ReconciliationResult;->getSignatures()Ljava/util/List;

    .line 164
    .line 165
    .line 166
    move-result-object p2

    .line 167
    invoke-interface {p0, p2}, Ljava/util/List;->addAll(Ljava/util/Collection;)Z

    .line 168
    .line 169
    .line 170
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/segments/ReconciliationResult;->getViewsToAttach()Ljava/util/List;

    .line 171
    .line 172
    .line 173
    move-result-object p0

    .line 174
    invoke-interface {p0}, Ljava/util/Collection;->isEmpty()Z

    .line 175
    .line 176
    .line 177
    move-result p0

    .line 178
    if-eqz p0, :cond_5

    .line 179
    .line 180
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/segments/ReconciliationResult;->getViewsToRemove()Ljava/util/List;

    .line 181
    .line 182
    .line 183
    move-result-object p0

    .line 184
    invoke-interface {p0}, Ljava/util/Collection;->isEmpty()Z

    .line 185
    .line 186
    .line 187
    move-result p0

    .line 188
    if-nez p0, :cond_6

    .line 189
    .line 190
    :cond_5
    return v8

    .line 191
    :cond_6
    return v0
.end method

.method public final codeBlockViews$com_dsh_mobile_react_native_enriched_markdown_release()Luj2;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Luj2;"
        }
    .end annotation

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView$codeBlockViews$1;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, p0, v1}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView$codeBlockViews$1;-><init>(Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;Lq60;)V

    .line 5
    .line 6
    .line 7
    new-instance p0, Lx20;

    .line 8
    .line 9
    const/4 v1, 0x2

    .line 10
    invoke-direct {p0, v0, v1}, Lx20;-><init>(Ljava/lang/Object;B)V

    .line 11
    .line 12
    .line 13
    return-object p0
.end method

.method public final computeSegmentsTotalHeight()I
    .locals 10

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getPaddingTop()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    invoke-virtual {p0}, Landroid/view/View;->getPaddingBottom()I

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    add-int/2addr v1, v0

    .line 10
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->segmentViews:Ljava/util/List;

    .line 11
    .line 12
    invoke-static {v0}, Lq20;->e(Ljava/util/List;)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->segmentViews:Ljava/util/List;

    .line 17
    .line 18
    invoke-interface {v2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 19
    .line 20
    .line 21
    move-result-object v2

    .line 22
    const/4 v3, 0x0

    .line 23
    move v4, v3

    .line 24
    :goto_0
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 25
    .line 26
    .line 27
    move-result v5

    .line 28
    if-eqz v5, :cond_8

    .line 29
    .line 30
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object v5

    .line 34
    add-int/lit8 v6, v4, 0x1

    .line 35
    .line 36
    const/4 v7, 0x0

    .line 37
    if-ltz v4, :cond_7

    .line 38
    .line 39
    check-cast v5, Landroid/view/View;

    .line 40
    .line 41
    instance-of v8, v5, Lcom/swmansion/enriched/markdown/segments/BlockSegmentView;

    .line 42
    .line 43
    if-eqz v8, :cond_0

    .line 44
    .line 45
    move-object v8, v5

    .line 46
    check-cast v8, Lcom/swmansion/enriched/markdown/segments/BlockSegmentView;

    .line 47
    .line 48
    goto :goto_1

    .line 49
    :cond_0
    move-object v8, v7

    .line 50
    :goto_1
    if-eqz v8, :cond_1

    .line 51
    .line 52
    invoke-interface {v8}, Lcom/swmansion/enriched/markdown/segments/BlockSegmentView;->getSegmentMarginTop()I

    .line 53
    .line 54
    .line 55
    move-result v9

    .line 56
    goto :goto_2

    .line 57
    :cond_1
    move v9, v3

    .line 58
    :goto_2
    add-int/2addr v1, v9

    .line 59
    instance-of v9, v5, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;

    .line 60
    .line 61
    if-eqz v9, :cond_2

    .line 62
    .line 63
    move-object v7, v5

    .line 64
    check-cast v7, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;

    .line 65
    .line 66
    :cond_2
    if-eqz v7, :cond_3

    .line 67
    .line 68
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->getSlotHeight()I

    .line 69
    .line 70
    .line 71
    move-result v5

    .line 72
    goto :goto_3

    .line 73
    :cond_3
    invoke-virtual {v5}, Landroid/view/View;->getMeasuredHeight()I

    .line 74
    .line 75
    .line 76
    move-result v5

    .line 77
    :goto_3
    add-int/2addr v1, v5

    .line 78
    if-ne v4, v0, :cond_4

    .line 79
    .line 80
    iget-boolean v4, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->trailingMarginEnabled:Z

    .line 81
    .line 82
    if-eqz v4, :cond_6

    .line 83
    .line 84
    :cond_4
    if-eqz v8, :cond_5

    .line 85
    .line 86
    invoke-interface {v8}, Lcom/swmansion/enriched/markdown/segments/BlockSegmentView;->getSegmentMarginBottom()I

    .line 87
    .line 88
    .line 89
    move-result v4

    .line 90
    goto :goto_4

    .line 91
    :cond_5
    move v4, v3

    .line 92
    :goto_4
    add-int/2addr v1, v4

    .line 93
    :cond_6
    move v4, v6

    .line 94
    goto :goto_0

    .line 95
    :cond_7
    invoke-static {}, Lq20;->l()V

    .line 96
    .line 97
    .line 98
    throw v7

    .line 99
    :cond_8
    return v1
.end method

.method public final forEachBlockSlot$com_dsh_mobile_react_native_enriched_markdown_release(Lkotlin/jvm/functions/Function1;)V
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->segmentViews:Ljava/util/List;

    .line 5
    .line 6
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    :cond_0
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    if-eqz v0, :cond_2

    .line 15
    .line 16
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    check-cast v0, Landroid/view/View;

    .line 21
    .line 22
    instance-of v1, v0, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;

    .line 23
    .line 24
    if-eqz v1, :cond_1

    .line 25
    .line 26
    invoke-interface {p1, v0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    goto :goto_0

    .line 30
    :cond_1
    instance-of v1, v0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;

    .line 31
    .line 32
    if-eqz v1, :cond_0

    .line 33
    .line 34
    check-cast v0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;

    .line 35
    .line 36
    invoke-virtual {v0, p1}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->forEachBlockSlot$com_dsh_mobile_react_native_enriched_markdown_release(Lkotlin/jvm/functions/Function1;)V

    .line 37
    .line 38
    .line 39
    goto :goto_0

    .line 40
    :cond_2
    return-void
.end method

.method public final getSegmentSignatures()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Ljava/lang/Long;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->segmentSignatures:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSegmentViewFactory()Lcom/swmansion/enriched/markdown/segments/SegmentViewFactory;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->segmentViewFactory:Lcom/swmansion/enriched/markdown/segments/SegmentViewFactory;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    return-object p0

    .line 6
    :cond_0
    const-string p0, "segmentViewFactory"

    .line 7
    .line 8
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 9
    .line 10
    .line 11
    const/4 p0, 0x0

    .line 12
    throw p0
.end method

.method public final getSegmentViews()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Landroid/view/View;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->segmentViews:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTrailingMarginEnabled()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->trailingMarginEnabled:Z

    .line 2
    .line 3
    return p0
.end method

.method public final layoutSegments()V
    .locals 15

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-lez v0, :cond_d

    .line 6
    .line 7
    invoke-virtual {p0}, Landroid/view/View;->getPaddingLeft()I

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    sub-int/2addr v0, v1

    .line 12
    invoke-virtual {p0}, Landroid/view/View;->getPaddingRight()I

    .line 13
    .line 14
    .line 15
    move-result v1

    .line 16
    sub-int/2addr v0, v1

    .line 17
    const/4 v1, 0x0

    .line 18
    if-gez v0, :cond_0

    .line 19
    .line 20
    move v0, v1

    .line 21
    :cond_0
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->segmentViews:Ljava/util/List;

    .line 22
    .line 23
    const/4 v3, 0x1

    .line 24
    if-eqz v2, :cond_1

    .line 25
    .line 26
    invoke-interface {v2}, Ljava/util/Collection;->isEmpty()Z

    .line 27
    .line 28
    .line 29
    move-result v4

    .line 30
    if-nez v4, :cond_3

    .line 31
    .line 32
    :cond_1
    invoke-interface {v2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 33
    .line 34
    .line 35
    move-result-object v2

    .line 36
    :cond_2
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 37
    .line 38
    .line 39
    move-result v4

    .line 40
    if-eqz v4, :cond_3

    .line 41
    .line 42
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 43
    .line 44
    .line 45
    move-result-object v4

    .line 46
    check-cast v4, Landroid/view/View;

    .line 47
    .line 48
    instance-of v5, v4, Lcom/swmansion/enriched/markdown/segments/TableContainerView;

    .line 49
    .line 50
    if-eqz v5, :cond_2

    .line 51
    .line 52
    check-cast v4, Lcom/swmansion/enriched/markdown/segments/TableContainerView;

    .line 53
    .line 54
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->getTableStyle$com_dsh_mobile_react_native_enriched_markdown_release()Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 55
    .line 56
    .line 57
    move-result-object v4

    .line 58
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getHorizontalOverflow()F

    .line 59
    .line 60
    .line 61
    move-result v4

    .line 62
    float-to-double v4, v4

    .line 63
    invoke-static {v4, v5}, Ljava/lang/Math;->ceil(D)D

    .line 64
    .line 65
    .line 66
    move-result-wide v4

    .line 67
    double-to-int v4, v4

    .line 68
    if-lez v4, :cond_2

    .line 69
    .line 70
    move v2, v3

    .line 71
    goto :goto_0

    .line 72
    :cond_3
    move v2, v1

    .line 73
    :goto_0
    invoke-virtual {p0}, Landroid/view/ViewGroup;->getClipChildren()Z

    .line 74
    .line 75
    .line 76
    move-result v4

    .line 77
    if-ne v4, v2, :cond_4

    .line 78
    .line 79
    xor-int/2addr v2, v3

    .line 80
    invoke-virtual {p0, v2}, Landroid/view/ViewGroup;->setClipChildren(Z)V

    .line 81
    .line 82
    .line 83
    :cond_4
    invoke-virtual {p0}, Landroid/view/View;->getPaddingTop()I

    .line 84
    .line 85
    .line 86
    move-result v2

    .line 87
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->segmentViews:Ljava/util/List;

    .line 88
    .line 89
    invoke-static {v4}, Lq20;->e(Ljava/util/List;)I

    .line 90
    .line 91
    .line 92
    move-result v4

    .line 93
    const/high16 v5, 0x40000000    # 2.0f

    .line 94
    .line 95
    invoke-static {v0, v5}, Landroid/view/View$MeasureSpec;->makeMeasureSpec(II)I

    .line 96
    .line 97
    .line 98
    move-result v6

    .line 99
    iget-object v7, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->segmentViews:Ljava/util/List;

    .line 100
    .line 101
    invoke-interface {v7}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 102
    .line 103
    .line 104
    move-result-object v7

    .line 105
    move v8, v1

    .line 106
    :goto_1
    invoke-interface {v7}, Ljava/util/Iterator;->hasNext()Z

    .line 107
    .line 108
    .line 109
    move-result v9

    .line 110
    if-eqz v9, :cond_d

    .line 111
    .line 112
    invoke-interface {v7}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 113
    .line 114
    .line 115
    move-result-object v9

    .line 116
    add-int/lit8 v10, v8, 0x1

    .line 117
    .line 118
    const/4 v11, 0x0

    .line 119
    if-ltz v8, :cond_c

    .line 120
    .line 121
    check-cast v9, Landroid/view/View;

    .line 122
    .line 123
    instance-of v12, v9, Lcom/swmansion/enriched/markdown/segments/BlockSegmentView;

    .line 124
    .line 125
    if-eqz v12, :cond_5

    .line 126
    .line 127
    move-object v11, v9

    .line 128
    check-cast v11, Lcom/swmansion/enriched/markdown/segments/BlockSegmentView;

    .line 129
    .line 130
    :cond_5
    if-ne v8, v4, :cond_6

    .line 131
    .line 132
    iget-boolean v8, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->trailingMarginEnabled:Z

    .line 133
    .line 134
    if-nez v8, :cond_6

    .line 135
    .line 136
    move v8, v1

    .line 137
    goto :goto_2

    .line 138
    :cond_6
    move v8, v3

    .line 139
    :goto_2
    if-eqz v11, :cond_7

    .line 140
    .line 141
    invoke-interface {v11}, Lcom/swmansion/enriched/markdown/segments/BlockSegmentView;->getSegmentMarginTop()I

    .line 142
    .line 143
    .line 144
    move-result v12

    .line 145
    goto :goto_3

    .line 146
    :cond_7
    move v12, v1

    .line 147
    :goto_3
    add-int/2addr v2, v12

    .line 148
    instance-of v12, v9, Lcom/swmansion/enriched/markdown/segments/TableContainerView;

    .line 149
    .line 150
    if-eqz v12, :cond_8

    .line 151
    .line 152
    move-object v12, v9

    .line 153
    check-cast v12, Lcom/swmansion/enriched/markdown/segments/TableContainerView;

    .line 154
    .line 155
    invoke-virtual {v12}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->getTableStyle$com_dsh_mobile_react_native_enriched_markdown_release()Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 156
    .line 157
    .line 158
    move-result-object v12

    .line 159
    invoke-virtual {v12}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getHorizontalOverflow()F

    .line 160
    .line 161
    .line 162
    move-result v12

    .line 163
    float-to-double v12, v12

    .line 164
    invoke-static {v12, v13}, Ljava/lang/Math;->ceil(D)D

    .line 165
    .line 166
    .line 167
    move-result-wide v12

    .line 168
    double-to-int v12, v12

    .line 169
    invoke-static {v12, v1}, Ljava/lang/Math;->max(II)I

    .line 170
    .line 171
    .line 172
    move-result v12

    .line 173
    goto :goto_4

    .line 174
    :cond_8
    move v12, v1

    .line 175
    :goto_4
    if-lez v12, :cond_9

    .line 176
    .line 177
    shl-int/lit8 v13, v12, 0x1

    .line 178
    .line 179
    add-int/2addr v13, v0

    .line 180
    invoke-static {v13, v5}, Landroid/view/View$MeasureSpec;->makeMeasureSpec(II)I

    .line 181
    .line 182
    .line 183
    move-result v13

    .line 184
    invoke-virtual {v9, v13, v1}, Landroid/view/View;->measure(II)V

    .line 185
    .line 186
    .line 187
    invoke-virtual {p0}, Landroid/view/View;->getPaddingLeft()I

    .line 188
    .line 189
    .line 190
    move-result v13

    .line 191
    sub-int/2addr v13, v12

    .line 192
    invoke-virtual {p0}, Landroid/view/View;->getPaddingLeft()I

    .line 193
    .line 194
    .line 195
    move-result v14

    .line 196
    add-int/2addr v14, v0

    .line 197
    add-int/2addr v14, v12

    .line 198
    invoke-virtual {v9}, Landroid/view/View;->getMeasuredHeight()I

    .line 199
    .line 200
    .line 201
    move-result v12

    .line 202
    add-int/2addr v12, v2

    .line 203
    invoke-virtual {v9, v13, v2, v14, v12}, Landroid/view/View;->layout(IIII)V

    .line 204
    .line 205
    .line 206
    goto :goto_5

    .line 207
    :cond_9
    invoke-virtual {v9, v6, v1}, Landroid/view/View;->measure(II)V

    .line 208
    .line 209
    .line 210
    invoke-virtual {p0}, Landroid/view/View;->getPaddingLeft()I

    .line 211
    .line 212
    .line 213
    move-result v12

    .line 214
    invoke-virtual {p0}, Landroid/view/View;->getPaddingLeft()I

    .line 215
    .line 216
    .line 217
    move-result v13

    .line 218
    add-int/2addr v13, v0

    .line 219
    invoke-virtual {v9}, Landroid/view/View;->getMeasuredHeight()I

    .line 220
    .line 221
    .line 222
    move-result v14

    .line 223
    add-int/2addr v14, v2

    .line 224
    invoke-virtual {v9, v12, v2, v13, v14}, Landroid/view/View;->layout(IIII)V

    .line 225
    .line 226
    .line 227
    :goto_5
    invoke-virtual {v9}, Landroid/view/View;->getMeasuredHeight()I

    .line 228
    .line 229
    .line 230
    move-result v9

    .line 231
    add-int/2addr v9, v2

    .line 232
    if-eqz v8, :cond_b

    .line 233
    .line 234
    if-eqz v11, :cond_a

    .line 235
    .line 236
    invoke-interface {v11}, Lcom/swmansion/enriched/markdown/segments/BlockSegmentView;->getSegmentMarginBottom()I

    .line 237
    .line 238
    .line 239
    move-result v2

    .line 240
    goto :goto_6

    .line 241
    :cond_a
    move v2, v1

    .line 242
    :goto_6
    add-int/2addr v9, v2

    .line 243
    :cond_b
    move v2, v9

    .line 244
    move v8, v10

    .line 245
    goto/16 :goto_1

    .line 246
    .line 247
    :cond_c
    invoke-static {}, Lq20;->l()V

    .line 248
    .line 249
    .line 250
    throw v11

    .line 251
    :cond_d
    return-void
.end method

.method public final measureSegmentChildren(I)V
    .locals 2

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getPaddingLeft()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    sub-int/2addr p1, v0

    .line 6
    invoke-virtual {p0}, Landroid/view/View;->getPaddingRight()I

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    sub-int/2addr p1, v0

    .line 11
    const/4 v0, 0x0

    .line 12
    if-gez p1, :cond_0

    .line 13
    .line 14
    move p1, v0

    .line 15
    :cond_0
    const/high16 v1, 0x40000000    # 2.0f

    .line 16
    .line 17
    invoke-static {p1, v1}, Landroid/view/View$MeasureSpec;->makeMeasureSpec(II)I

    .line 18
    .line 19
    .line 20
    move-result p1

    .line 21
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->segmentViews:Ljava/util/List;

    .line 22
    .line 23
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 28
    .line 29
    .line 30
    move-result v1

    .line 31
    if-eqz v1, :cond_1

    .line 32
    .line 33
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object v1

    .line 37
    check-cast v1, Landroid/view/View;

    .line 38
    .line 39
    invoke-virtual {v1, p1, v0}, Landroid/view/View;->measure(II)V

    .line 40
    .line 41
    .line 42
    goto :goto_0

    .line 43
    :cond_1
    return-void
.end method

.method public final setSegmentViewFactory(Lcom/swmansion/enriched/markdown/segments/SegmentViewFactory;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->segmentViewFactory:Lcom/swmansion/enriched/markdown/segments/SegmentViewFactory;

    .line 5
    .line 6
    return-void
.end method

.method public final setTrailingMarginEnabled(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->trailingMarginEnabled:Z

    .line 2
    .line 3
    return-void
.end method

.method public slotViewsForAccessibility$com_dsh_mobile_react_native_enriched_markdown_release()Ljava/util/Map;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Landroid/view/View;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    instance-of v0, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;

    .line 6
    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    check-cast p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;

    .line 10
    .line 11
    goto :goto_0

    .line 12
    :cond_0
    const/4 p0, 0x0

    .line 13
    :goto_0
    if-eqz p0, :cond_1

    .line 14
    .line 15
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->slotViewsForAccessibility$com_dsh_mobile_react_native_enriched_markdown_release()Ljava/util/Map;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    if-eqz p0, :cond_1

    .line 20
    .line 21
    return-object p0

    .line 22
    :cond_1
    sget-object p0, Lwk0;->W:Lwk0;

    .line 23
    .line 24
    return-object p0
.end method
