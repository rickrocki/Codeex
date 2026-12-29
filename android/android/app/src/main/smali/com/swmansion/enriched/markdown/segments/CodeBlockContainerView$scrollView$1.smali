.class public final Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$scrollView$1;
.super Landroid/widget/HorizontalScrollView;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;-><init>(Landroid/content/Context;Lcom/swmansion/enriched/markdown/styles/StyleConfig;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;


# direct methods
.method public constructor <init>(Landroid/content/Context;Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;)V
    .locals 0

    .line 1
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$scrollView$1;->this$0:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;

    .line 2
    .line 3
    invoke-direct {p0, p1}, Landroid/widget/HorizontalScrollView;-><init>(Landroid/content/Context;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method private final measureCodeChild(Landroid/view/View;I)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$scrollView$1;->this$0:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;

    .line 2
    .line 3
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->access$getCodeBlockStyle$p(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;)Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getWrap()Z

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    if-nez p0, :cond_0

    .line 12
    .line 13
    return-void

    .line 14
    :cond_0
    const/high16 p0, 0x40000000    # 2.0f

    .line 15
    .line 16
    invoke-static {p2, p0}, Landroid/view/View$MeasureSpec;->makeMeasureSpec(II)I

    .line 17
    .line 18
    .line 19
    move-result p0

    .line 20
    const/4 p2, 0x0

    .line 21
    invoke-virtual {p1, p0, p2}, Landroid/view/View;->measure(II)V

    .line 22
    .line 23
    .line 24
    return-void
.end method


# virtual methods
.method public measureChild(Landroid/view/View;II)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$scrollView$1;->this$0:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;

    .line 5
    .line 6
    invoke-static {v0}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->access$getCodeBlockStyle$p(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;)Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getWrap()Z

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    if-nez v0, :cond_0

    .line 15
    .line 16
    invoke-super {p0, p1, p2, p3}, Landroid/widget/HorizontalScrollView;->measureChild(Landroid/view/View;II)V

    .line 17
    .line 18
    .line 19
    return-void

    .line 20
    :cond_0
    invoke-static {p2}, Landroid/view/View$MeasureSpec;->getSize(I)I

    .line 21
    .line 22
    .line 23
    move-result p2

    .line 24
    invoke-virtual {p0}, Landroid/view/View;->getPaddingLeft()I

    .line 25
    .line 26
    .line 27
    move-result p3

    .line 28
    sub-int/2addr p2, p3

    .line 29
    invoke-virtual {p0}, Landroid/view/View;->getPaddingRight()I

    .line 30
    .line 31
    .line 32
    move-result p3

    .line 33
    sub-int/2addr p2, p3

    .line 34
    if-gez p2, :cond_1

    .line 35
    .line 36
    const/4 p2, 0x0

    .line 37
    :cond_1
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$scrollView$1;->measureCodeChild(Landroid/view/View;I)V

    .line 38
    .line 39
    .line 40
    return-void
.end method

.method public measureChildWithMargins(Landroid/view/View;IIII)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$scrollView$1;->this$0:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;

    .line 5
    .line 6
    invoke-static {v0}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->access$getCodeBlockStyle$p(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;)Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getWrap()Z

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    if-nez v0, :cond_0

    .line 15
    .line 16
    invoke-super/range {p0 .. p5}, Landroid/widget/HorizontalScrollView;->measureChildWithMargins(Landroid/view/View;IIII)V

    .line 17
    .line 18
    .line 19
    return-void

    .line 20
    :cond_0
    invoke-static {p2}, Landroid/view/View$MeasureSpec;->getSize(I)I

    .line 21
    .line 22
    .line 23
    move-result p2

    .line 24
    invoke-virtual {p0}, Landroid/view/View;->getPaddingLeft()I

    .line 25
    .line 26
    .line 27
    move-result p4

    .line 28
    sub-int/2addr p2, p4

    .line 29
    invoke-virtual {p0}, Landroid/view/View;->getPaddingRight()I

    .line 30
    .line 31
    .line 32
    move-result p4

    .line 33
    sub-int/2addr p2, p4

    .line 34
    sub-int/2addr p2, p3

    .line 35
    if-gez p2, :cond_1

    .line 36
    .line 37
    const/4 p2, 0x0

    .line 38
    :cond_1
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$scrollView$1;->measureCodeChild(Landroid/view/View;I)V

    .line 39
    .line 40
    .line 41
    return-void
.end method
