.class public abstract Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;
.super Lx9;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final accessibilityHelper:Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;

.field private onSelectionCopyCallback:Lhz0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lhz0;"
        }
    .end annotation
.end field

.field private selectionActionMode:Landroid/view/ActionMode;


# direct methods
.method public constructor <init>(Landroid/content/Context;)V
    .locals 6

    .line 16
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    const/4 v4, 0x6

    const/4 v5, 0x0

    const/4 v2, 0x0

    const/4 v3, 0x0

    move-object v0, p0

    move-object v1, p1

    invoke-direct/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;-><init>(Landroid/content/Context;Landroid/util/AttributeSet;IILkotlin/jvm/internal/DefaultConstructorMarker;)V

    return-void
.end method

.method public constructor <init>(Landroid/content/Context;Landroid/util/AttributeSet;)V
    .locals 6

    .line 15
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    const/4 v4, 0x4

    const/4 v5, 0x0

    const/4 v3, 0x0

    move-object v0, p0

    move-object v1, p1

    move-object v2, p2

    invoke-direct/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;-><init>(Landroid/content/Context;Landroid/util/AttributeSet;IILkotlin/jvm/internal/DefaultConstructorMarker;)V

    return-void
.end method

.method public constructor <init>(Landroid/content/Context;Landroid/util/AttributeSet;I)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1, p2, p3}, Lx9;-><init>(Landroid/content/Context;Landroid/util/AttributeSet;I)V

    .line 5
    .line 6
    .line 7
    new-instance p1, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;

    .line 8
    .line 9
    invoke-direct {p1, p0}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;-><init>(Landroid/widget/TextView;)V

    .line 10
    .line 11
    .line 12
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;->accessibilityHelper:Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;

    .line 13
    .line 14
    return-void
.end method

.method public synthetic constructor <init>(Landroid/content/Context;Landroid/util/AttributeSet;IILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    and-int/lit8 p5, p4, 0x2

    if-eqz p5, :cond_0

    const/4 p2, 0x0

    :cond_0
    and-int/lit8 p4, p4, 0x4

    if-eqz p4, :cond_1

    const/4 p3, 0x0

    .line 17
    :cond_1
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;-><init>(Landroid/content/Context;Landroid/util/AttributeSet;I)V

    return-void
.end method

.method private final dropTextLayout()V
    .locals 1

    .line 1
    invoke-virtual {p0}, Landroid/widget/TextView;->getBreakStrategy()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    invoke-virtual {p0, v0}, Landroid/widget/TextView;->setBreakStrategy(I)V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public dispatchHoverEvent(Landroid/view/MotionEvent;)Z
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;->accessibilityHelper:Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;

    .line 5
    .line 6
    invoke-virtual {v0, p1}, Ldp0;->dispatchHoverEvent(Landroid/view/MotionEvent;)Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-nez v0, :cond_0

    .line 11
    .line 12
    invoke-super {p0, p1}, Landroid/view/View;->dispatchHoverEvent(Landroid/view/MotionEvent;)Z

    .line 13
    .line 14
    .line 15
    move-result p0

    .line 16
    if-nez p0, :cond_0

    .line 17
    .line 18
    const/4 p0, 0x0

    .line 19
    return p0

    .line 20
    :cond_0
    const/4 p0, 0x1

    .line 21
    return p0
.end method

.method public dispatchKeyEvent(Landroid/view/KeyEvent;)Z
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;->accessibilityHelper:Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;

    .line 5
    .line 6
    invoke-virtual {v0, p1}, Ldp0;->dispatchKeyEvent(Landroid/view/KeyEvent;)Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-nez v0, :cond_0

    .line 11
    .line 12
    invoke-super {p0, p1}, Landroid/view/View;->dispatchKeyEvent(Landroid/view/KeyEvent;)Z

    .line 13
    .line 14
    .line 15
    move-result p0

    .line 16
    if-nez p0, :cond_0

    .line 17
    .line 18
    const/4 p0, 0x0

    .line 19
    return p0

    .line 20
    :cond_0
    const/4 p0, 0x1

    .line 21
    return p0
.end method

.method public final getAccessibilityHelper()Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;->accessibilityHelper:Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOnSelectionCopyCallback()Lhz0;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lhz0;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;->onSelectionCopyCallback:Lhz0;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSelectionActionMode$com_dsh_mobile_react_native_enriched_markdown_release()Landroid/view/ActionMode;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;->selectionActionMode:Landroid/view/ActionMode;

    .line 2
    .line 3
    return-object p0
.end method

.method public onDetachedFromWindow()V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;->accessibilityHelper:Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->cleanup()V

    .line 4
    .line 5
    .line 6
    invoke-super {p0}, Lx9;->onDetachedFromWindow()V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public onFocusChanged(ZILandroid/graphics/Rect;)V
    .locals 0

    .line 1
    invoke-super {p0, p1, p2, p3}, Landroid/view/View;->onFocusChanged(ZILandroid/graphics/Rect;)V

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;->accessibilityHelper:Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2, p3}, Ldp0;->onFocusChanged(ZILandroid/graphics/Rect;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public onMeasure(II)V
    .locals 5

    .line 1
    invoke-static {p1}, Landroid/view/View$MeasureSpec;->getMode(I)I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_1

    .line 6
    .line 7
    invoke-static {p1}, Landroid/view/View$MeasureSpec;->getSize(I)I

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    invoke-virtual {p0}, Landroid/widget/TextView;->getCompoundPaddingLeft()I

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    sub-int/2addr v0, v1

    .line 16
    invoke-virtual {p0}, Landroid/widget/TextView;->getCompoundPaddingRight()I

    .line 17
    .line 18
    .line 19
    move-result v1

    .line 20
    sub-int/2addr v0, v1

    .line 21
    const/4 v1, 0x1

    .line 22
    if-ge v0, v1, :cond_0

    .line 23
    .line 24
    move v0, v1

    .line 25
    :cond_0
    invoke-virtual {p0}, Lx9;->getText()Ljava/lang/CharSequence;

    .line 26
    .line 27
    .line 28
    move-result-object v1

    .line 29
    const/4 v2, 0x4

    .line 30
    const/4 v3, 0x0

    .line 31
    const/4 v4, 0x0

    .line 32
    invoke-static {v1, v0, v4, v2, v3}, Lcom/swmansion/enriched/markdown/utils/text/span/WidthAwareSpansKt;->prepareWidthAwareSpans$default(Ljava/lang/CharSequence;IZILjava/lang/Object;)Z

    .line 33
    .line 34
    .line 35
    move-result v0

    .line 36
    if-eqz v0, :cond_1

    .line 37
    .line 38
    invoke-virtual {p0}, Landroid/widget/TextView;->getLayout()Landroid/text/Layout;

    .line 39
    .line 40
    .line 41
    move-result-object v0

    .line 42
    if-eqz v0, :cond_1

    .line 43
    .line 44
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;->dropTextLayout()V

    .line 45
    .line 46
    .line 47
    :cond_1
    invoke-super {p0, p1, p2}, Lx9;->onMeasure(II)V

    .line 48
    .line 49
    .line 50
    return-void
.end method

.method public onTextContextMenuItem(I)Z
    .locals 2

    .line 1
    const v0, 0x1020021

    .line 2
    .line 3
    .line 4
    if-ne p1, v0, :cond_2

    .line 5
    .line 6
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionCopyFormat;->PLAIN:Lcom/swmansion/enriched/markdown/utils/text/view/SelectionCopyFormat;

    .line 7
    .line 8
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;->onSelectionCopyCallback:Lhz0;

    .line 9
    .line 10
    invoke-static {p0, v0, v1}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt;->copySelection(Landroid/widget/TextView;Lcom/swmansion/enriched/markdown/utils/text/view/SelectionCopyFormat;Lhz0;)Z

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    if-nez v0, :cond_0

    .line 15
    .line 16
    invoke-super {p0, p1}, Landroid/widget/TextView;->onTextContextMenuItem(I)Z

    .line 17
    .line 18
    .line 19
    move-result p0

    .line 20
    return p0

    .line 21
    :cond_0
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;->selectionActionMode:Landroid/view/ActionMode;

    .line 22
    .line 23
    if-eqz p0, :cond_1

    .line 24
    .line 25
    invoke-virtual {p0}, Landroid/view/ActionMode;->finish()V

    .line 26
    .line 27
    .line 28
    :cond_1
    const/4 p0, 0x1

    .line 29
    return p0

    .line 30
    :cond_2
    invoke-super {p0, p1}, Landroid/widget/TextView;->onTextContextMenuItem(I)Z

    .line 31
    .line 32
    .line 33
    move-result p0

    .line 34
    return p0
.end method

.method public final setOnSelectionCopyCallback(Lhz0;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lhz0;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;->onSelectionCopyCallback:Lhz0;

    .line 2
    .line 3
    return-void
.end method

.method public final setSelectionActionMode$com_dsh_mobile_react_native_enriched_markdown_release(Landroid/view/ActionMode;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;->selectionActionMode:Landroid/view/ActionMode;

    .line 2
    .line 3
    return-void
.end method

.method public setText(Ljava/lang/CharSequence;Landroid/widget/TextView$BufferType;)V
    .locals 10

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    invoke-virtual {p0}, Landroid/widget/TextView;->getCompoundPaddingLeft()I

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    sub-int/2addr v0, v1

    .line 10
    invoke-virtual {p0}, Landroid/widget/TextView;->getCompoundPaddingRight()I

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    sub-int/2addr v0, v1

    .line 15
    if-lez v0, :cond_0

    .line 16
    .line 17
    const/4 v1, 0x4

    .line 18
    const/4 v2, 0x0

    .line 19
    const/4 v3, 0x0

    .line 20
    invoke-static {p1, v0, v3, v1, v2}, Lcom/swmansion/enriched/markdown/utils/text/span/WidthAwareSpansKt;->prepareWidthAwareSpans$default(Ljava/lang/CharSequence;IZILjava/lang/Object;)Z

    .line 21
    .line 22
    .line 23
    :cond_0
    sget-object v4, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->Companion:Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$Companion;

    .line 24
    .line 25
    const/4 v8, 0x4

    .line 26
    const/4 v9, 0x0

    .line 27
    const/4 v7, 0x0

    .line 28
    move-object v6, p0

    .line 29
    move-object v5, p1

    .line 30
    invoke-static/range {v4 .. v9}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$Companion;->registerView$default(Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$Companion;Ljava/lang/CharSequence;Landroid/view/View;Lsy0;ILjava/lang/Object;)V

    .line 31
    .line 32
    .line 33
    invoke-super {v6, v5, p2}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;Landroid/widget/TextView$BufferType;)V

    .line 34
    .line 35
    .line 36
    return-void
.end method
