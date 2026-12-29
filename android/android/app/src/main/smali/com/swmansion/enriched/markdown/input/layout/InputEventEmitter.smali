.class public final Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private prevCaretRect:Lcom/swmansion/enriched/markdown/input/model/CaretRect;

.field private prevHeadingLevel:I

.field private prevLink:Li12;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Li12;"
        }
    .end annotation
.end field

.field private prevOrderedList:Li12;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Li12;"
        }
    .end annotation
.end field

.field private prevState:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Lcom/swmansion/enriched/markdown/input/model/StyleType;",
            "Ljava/lang/Boolean;",
            ">;"
        }
    .end annotation
.end field

.field private prevUnorderedList:Li12;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Li12;"
        }
    .end annotation
.end field

.field private final view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 8
    .line 9
    sget-object p1, Lwk0;->W:Lwk0;

    .line 10
    .line 11
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->prevState:Ljava/util/Map;

    .line 12
    .line 13
    sget-object p1, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 14
    .line 15
    new-instance v0, Li12;

    .line 16
    .line 17
    const-string v1, ""

    .line 18
    .line 19
    invoke-direct {v0, p1, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 20
    .line 21
    .line 22
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->prevLink:Li12;

    .line 23
    .line 24
    const/4 v0, 0x0

    .line 25
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    new-instance v1, Li12;

    .line 30
    .line 31
    invoke-direct {v1, p1, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 32
    .line 33
    .line 34
    iput-object v1, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->prevUnorderedList:Li12;

    .line 35
    .line 36
    new-instance v1, Li12;

    .line 37
    .line 38
    invoke-direct {v1, p1, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 39
    .line 40
    .line 41
    iput-object v1, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->prevOrderedList:Li12;

    .line 42
    .line 43
    return-void
.end method

.method public static synthetic a(Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;Lcom/swmansion/enriched/markdown/input/model/BlockRange;)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->serializeToMarkdown$lambda$0(Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;Lcom/swmansion/enriched/markdown/input/model/BlockRange;)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final computeCaretRect()Lcom/swmansion/enriched/markdown/input/model/CaretRect;
    .locals 6

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {v0}, Landroid/widget/TextView;->getLayout()Landroid/text/Layout;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 8
    .line 9
    invoke-virtual {v1}, Landroid/widget/TextView;->getSelectionStart()I

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    if-eqz v0, :cond_0

    .line 14
    .line 15
    if-ltz v1, :cond_0

    .line 16
    .line 17
    invoke-virtual {v0, v1}, Landroid/text/Layout;->getLineForOffset(I)I

    .line 18
    .line 19
    .line 20
    move-result v2

    .line 21
    invoke-virtual {v0, v1}, Landroid/text/Layout;->getPrimaryHorizontal(I)F

    .line 22
    .line 23
    .line 24
    move-result v1

    .line 25
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 26
    .line 27
    invoke-virtual {v3}, Landroid/view/View;->getPaddingLeft()I

    .line 28
    .line 29
    .line 30
    move-result v3

    .line 31
    int-to-float v3, v3

    .line 32
    add-float/2addr v1, v3

    .line 33
    invoke-virtual {v0, v2}, Landroid/text/Layout;->getLineTop(I)I

    .line 34
    .line 35
    .line 36
    move-result v3

    .line 37
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 38
    .line 39
    invoke-virtual {v4}, Landroid/view/View;->getPaddingTop()I

    .line 40
    .line 41
    .line 42
    move-result v4

    .line 43
    add-int/2addr v4, v3

    .line 44
    int-to-float v3, v4

    .line 45
    invoke-virtual {v0, v2}, Landroid/text/Layout;->getLineBottom(I)I

    .line 46
    .line 47
    .line 48
    move-result v0

    .line 49
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 50
    .line 51
    invoke-virtual {v2}, Landroid/view/View;->getPaddingTop()I

    .line 52
    .line 53
    .line 54
    move-result v2

    .line 55
    add-int/2addr v2, v0

    .line 56
    int-to-float v0, v2

    .line 57
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 58
    .line 59
    invoke-virtual {p0}, Landroid/view/View;->getResources()Landroid/content/res/Resources;

    .line 60
    .line 61
    .line 62
    move-result-object p0

    .line 63
    invoke-virtual {p0}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 64
    .line 65
    .line 66
    move-result-object p0

    .line 67
    iget p0, p0, Landroid/util/DisplayMetrics;->density:F

    .line 68
    .line 69
    new-instance v2, Lcom/swmansion/enriched/markdown/input/model/CaretRect;

    .line 70
    .line 71
    div-float/2addr v1, p0

    .line 72
    div-float v4, v3, p0

    .line 73
    .line 74
    const/high16 v5, 0x40000000    # 2.0f

    .line 75
    .line 76
    div-float/2addr v5, p0

    .line 77
    sub-float/2addr v0, v3

    .line 78
    div-float/2addr v0, p0

    .line 79
    invoke-direct {v2, v1, v4, v5, v0}, Lcom/swmansion/enriched/markdown/input/model/CaretRect;-><init>(FFFF)V

    .line 80
    .line 81
    .line 82
    return-object v2

    .line 83
    :cond_0
    new-instance p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;

    .line 84
    .line 85
    const/4 v0, 0x0

    .line 86
    invoke-direct {p0, v0, v0, v0, v0}, Lcom/swmansion/enriched/markdown/input/model/CaretRect;-><init>(FFFF)V

    .line 87
    .line 88
    .line 89
    return-object p0
.end method

.method private final dispatch(Lcom/facebook/react/uimanager/events/Event;)Z
    .locals 3
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/facebook/react/uimanager/events/Event<",
            "*>;)Z"
        }
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getEditSession()Lcom/swmansion/enriched/markdown/input/editing/EditSession;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->getShouldSuppressEvents()Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    const/4 v1, 0x0

    .line 12
    if-eqz v0, :cond_0

    .line 13
    .line 14
    return v1

    .line 15
    :cond_0
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 16
    .line 17
    invoke-virtual {v0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    instance-of v2, v0, Lcom/facebook/react/bridge/ReactContext;

    .line 22
    .line 23
    if-eqz v2, :cond_1

    .line 24
    .line 25
    check-cast v0, Lcom/facebook/react/bridge/ReactContext;

    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_1
    const/4 v0, 0x0

    .line 29
    :goto_0
    if-nez v0, :cond_2

    .line 30
    .line 31
    return v1

    .line 32
    :cond_2
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 33
    .line 34
    invoke-virtual {p0}, Landroid/view/View;->getId()I

    .line 35
    .line 36
    .line 37
    move-result p0

    .line 38
    invoke-static {v0, p0}, Lcom/facebook/react/uimanager/UIManagerHelper;->getEventDispatcherForReactTag(Lcom/facebook/react/bridge/ReactContext;I)Lcom/facebook/react/uimanager/events/EventDispatcher;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    if-nez p0, :cond_3

    .line 43
    .line 44
    return v1

    .line 45
    :cond_3
    invoke-interface {p0, p1}, Lcom/facebook/react/uimanager/events/EventDispatcher;->dispatchEvent(Lcom/facebook/react/uimanager/events/Event;)V

    .line 46
    .line 47
    .line 48
    const/4 p0, 0x1

    .line 49
    return p0
.end method

.method private static final emitContextMenuItemPress$isActive(ZLcom/swmansion/enriched/markdown/input/formatting/FormattingStore;IILcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;Lcom/swmansion/enriched/markdown/input/model/StyleType;)Z
    .locals 0

    .line 1
    if-eqz p0, :cond_0

    .line 2
    .line 3
    invoke-virtual {p1, p5, p2, p3}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->isStyleActiveInRange(Lcom/swmansion/enriched/markdown/input/model/StyleType;II)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0

    .line 8
    :cond_0
    invoke-direct {p4, p5, p2}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->isStyleEffectivelyActive(Lcom/swmansion/enriched/markdown/input/model/StyleType;I)Z

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    return p0
.end method

.method private final isStyleEffectivelyActive(Lcom/swmansion/enriched/markdown/input/model/StyleType;I)Z
    .locals 4

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->LINK:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    const/4 v3, 0x1

    .line 7
    if-ne p1, v0, :cond_1

    .line 8
    .line 9
    invoke-virtual {v1}, Landroid/widget/TextView;->getSelectionStart()I

    .line 10
    .line 11
    .line 12
    move-result p1

    .line 13
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 14
    .line 15
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 16
    .line 17
    .line 18
    move-result p0

    .line 19
    invoke-virtual {v1, p1, p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->linkForSelection(II)Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    if-eqz p0, :cond_0

    .line 24
    .line 25
    return v3

    .line 26
    :cond_0
    return v2

    .line 27
    :cond_1
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getPendingStyles()Ljava/util/Set;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    invoke-interface {v0, p1}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 32
    .line 33
    .line 34
    move-result v0

    .line 35
    if-nez v0, :cond_3

    .line 36
    .line 37
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 38
    .line 39
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getPendingStyleRemovals()Ljava/util/Set;

    .line 40
    .line 41
    .line 42
    move-result-object v0

    .line 43
    invoke-interface {v0, p1}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 44
    .line 45
    .line 46
    move-result v0

    .line 47
    if-nez v0, :cond_2

    .line 48
    .line 49
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 50
    .line 51
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getFormattingStore()Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 52
    .line 53
    .line 54
    move-result-object p0

    .line 55
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->isStyleActive(Lcom/swmansion/enriched/markdown/input/model/StyleType;I)Z

    .line 56
    .line 57
    .line 58
    move-result p0

    .line 59
    if-nez p0, :cond_3

    .line 60
    .line 61
    :cond_2
    return v2

    .line 62
    :cond_3
    return v3
.end method

.method private final serializeToMarkdown()Ljava/lang/String;
    .locals 6

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {v0}, Lo8;->getText()Landroid/text/Editable;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    if-nez v0, :cond_1

    .line 14
    .line 15
    :cond_0
    const-string v0, ""

    .line 16
    .line 17
    :cond_1
    sget-object v1, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;->INSTANCE:Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;

    .line 18
    .line 19
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 20
    .line 21
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->allFormattingRangesForSerialization()Ljava/util/List;

    .line 22
    .line 23
    .line 24
    move-result-object v2

    .line 25
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 26
    .line 27
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getBlockStore()Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 28
    .line 29
    .line 30
    move-result-object v3

    .line 31
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->getAllRanges()Ljava/util/List;

    .line 32
    .line 33
    .line 34
    move-result-object v3

    .line 35
    new-instance v4, Lj;

    .line 36
    .line 37
    const/16 v5, 0x10

    .line 38
    .line 39
    invoke-direct {v4, p0, v5}, Lj;-><init>(Ljava/lang/Object;B)V

    .line 40
    .line 41
    .line 42
    invoke-virtual {v1, v0, v2, v3, v4}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;->serialize(Ljava/lang/String;Ljava/util/List;Ljava/util/List;Lkotlin/jvm/functions/Function1;)Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    return-object p0
.end method

.method private static final serializeToMarkdown$lambda$0(Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;Lcom/swmansion/enriched/markdown/input/model/BlockRange;)Ljava/lang/String;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 5
    .line 6
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getFormatter()Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getType()Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    invoke-virtual {p0, v0}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->handlerForBlock(Lcom/swmansion/enriched/markdown/input/model/BlockType;)Lcom/swmansion/enriched/markdown/input/styles/BlockHandler;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    if-eqz p0, :cond_0

    .line 19
    .line 20
    invoke-interface {p0, p1}, Lcom/swmansion/enriched/markdown/input/styles/BlockHandler;->markdownLinePrefix(Lcom/swmansion/enriched/markdown/input/model/BlockRange;)Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    if-eqz p0, :cond_0

    .line 25
    .line 26
    return-object p0

    .line 27
    :cond_0
    const-string p0, ""

    .line 28
    .line 29
    return-object p0
.end method

.method private final surfaceId()I
    .locals 1

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    instance-of v0, p0, Lcom/facebook/react/bridge/ReactContext;

    .line 8
    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    check-cast p0, Lcom/facebook/react/bridge/ReactContext;

    .line 12
    .line 13
    goto :goto_0

    .line 14
    :cond_0
    const/4 p0, 0x0

    .line 15
    :goto_0
    if-nez p0, :cond_1

    .line 16
    .line 17
    const/4 p0, -0x1

    .line 18
    return p0

    .line 19
    :cond_1
    invoke-static {p0}, Lcom/facebook/react/uimanager/UIManagerHelper;->getSurfaceId(Landroid/content/Context;)I

    .line 20
    .line 21
    .line 22
    move-result p0

    .line 23
    return p0
.end method


# virtual methods
.method public final emitBlur()V
    .locals 3

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/input/events/OnInputBlurEvent;

    .line 2
    .line 3
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->surfaceId()I

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 8
    .line 9
    invoke-virtual {v2}, Landroid/view/View;->getId()I

    .line 10
    .line 11
    .line 12
    move-result v2

    .line 13
    invoke-direct {v0, v1, v2}, Lcom/swmansion/enriched/markdown/input/events/OnInputBlurEvent;-><init>(II)V

    .line 14
    .line 15
    .line 16
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->dispatch(Lcom/facebook/react/uimanager/events/Event;)Z

    .line 17
    .line 18
    .line 19
    return-void
.end method

.method public final emitCaretRectChangeIfNeeded()V
    .locals 4

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->computeCaretRect()Lcom/swmansion/enriched/markdown/input/model/CaretRect;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->prevCaretRect:Lcom/swmansion/enriched/markdown/input/model/CaretRect;

    .line 6
    .line 7
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    if-eqz v1, :cond_0

    .line 12
    .line 13
    return-void

    .line 14
    :cond_0
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->prevCaretRect:Lcom/swmansion/enriched/markdown/input/model/CaretRect;

    .line 15
    .line 16
    new-instance v1, Lcom/swmansion/enriched/markdown/input/events/OnCaretRectChangeEvent;

    .line 17
    .line 18
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->surfaceId()I

    .line 19
    .line 20
    .line 21
    move-result v2

    .line 22
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 23
    .line 24
    invoke-virtual {v3}, Landroid/view/View;->getId()I

    .line 25
    .line 26
    .line 27
    move-result v3

    .line 28
    invoke-direct {v1, v2, v3, v0}, Lcom/swmansion/enriched/markdown/input/events/OnCaretRectChangeEvent;-><init>(IILcom/swmansion/enriched/markdown/input/model/CaretRect;)V

    .line 29
    .line 30
    .line 31
    invoke-direct {p0, v1}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->dispatch(Lcom/facebook/react/uimanager/events/Event;)Z

    .line 32
    .line 33
    .line 34
    return-void
.end method

.method public final emitChangeMarkdown()V
    .locals 4

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/input/events/OnChangeMarkdownEvent;

    .line 2
    .line 3
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->surfaceId()I

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 8
    .line 9
    invoke-virtual {v2}, Landroid/view/View;->getId()I

    .line 10
    .line 11
    .line 12
    move-result v2

    .line 13
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->serializeToMarkdown()Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object v3

    .line 17
    invoke-direct {v0, v1, v2, v3}, Lcom/swmansion/enriched/markdown/input/events/OnChangeMarkdownEvent;-><init>(IILjava/lang/String;)V

    .line 18
    .line 19
    .line 20
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->dispatch(Lcom/facebook/react/uimanager/events/Event;)Z

    .line 21
    .line 22
    .line 23
    return-void
.end method

.method public final emitChangeMention(Ljava/lang/String;Ljava/lang/String;)V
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
    new-instance v0, Lcom/swmansion/enriched/markdown/input/events/OnChangeMentionEvent;

    .line 8
    .line 9
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->surfaceId()I

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 14
    .line 15
    invoke-virtual {v2}, Landroid/view/View;->getId()I

    .line 16
    .line 17
    .line 18
    move-result v2

    .line 19
    invoke-direct {v0, v1, v2, p1, p2}, Lcom/swmansion/enriched/markdown/input/events/OnChangeMentionEvent;-><init>(IILjava/lang/String;Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->dispatch(Lcom/facebook/react/uimanager/events/Event;)Z

    .line 23
    .line 24
    .line 25
    return-void
.end method

.method public final emitChangeText()V
    .locals 4

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;->INSTANCE:Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 4
    .line 5
    invoke-virtual {v1}, Lo8;->getText()Landroid/text/Editable;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    if-eqz v1, :cond_0

    .line 10
    .line 11
    invoke-virtual {v1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    if-nez v1, :cond_1

    .line 16
    .line 17
    :cond_0
    const-string v1, ""

    .line 18
    .line 19
    :cond_1
    invoke-virtual {v0, v1}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;->stripZwsp(Ljava/lang/String;)Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    new-instance v1, Lcom/swmansion/enriched/markdown/input/events/OnChangeTextEvent;

    .line 24
    .line 25
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->surfaceId()I

    .line 26
    .line 27
    .line 28
    move-result v2

    .line 29
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 30
    .line 31
    invoke-virtual {v3}, Landroid/view/View;->getId()I

    .line 32
    .line 33
    .line 34
    move-result v3

    .line 35
    invoke-direct {v1, v2, v3, v0}, Lcom/swmansion/enriched/markdown/input/events/OnChangeTextEvent;-><init>(IILjava/lang/String;)V

    .line 36
    .line 37
    .line 38
    invoke-direct {p0, v1}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->dispatch(Lcom/facebook/react/uimanager/events/Event;)Z

    .line 39
    .line 40
    .line 41
    return-void
.end method

.method public final emitContextMenuItemPress(Ljava/lang/String;Ljava/lang/String;II)V
    .locals 19

    .line 1
    move-object/from16 v4, p0

    .line 2
    .line 3
    move/from16 v2, p3

    .line 4
    .line 5
    move/from16 v3, p4

    .line 6
    .line 7
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual/range {p2 .. p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    iget-object v0, v4, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 14
    .line 15
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getFormattingStore()Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    const/4 v6, 0x0

    .line 20
    const/4 v7, 0x1

    .line 21
    if-ge v2, v3, :cond_0

    .line 22
    .line 23
    move v0, v7

    .line 24
    goto :goto_0

    .line 25
    :cond_0
    move v0, v6

    .line 26
    :goto_0
    iget-object v5, v4, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 27
    .line 28
    sget-object v8, Lcom/swmansion/enriched/markdown/input/model/BlockType;->UNORDERED_LIST_ITEM:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 29
    .line 30
    invoke-virtual {v5, v8}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->listStateAtCursor(Lcom/swmansion/enriched/markdown/input/model/BlockType;)Li12;

    .line 31
    .line 32
    .line 33
    move-result-object v8

    .line 34
    iget-object v5, v4, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 35
    .line 36
    sget-object v9, Lcom/swmansion/enriched/markdown/input/model/BlockType;->ORDERED_LIST_ITEM:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 37
    .line 38
    invoke-virtual {v5, v9}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->listStateAtCursor(Lcom/swmansion/enriched/markdown/input/model/BlockType;)Li12;

    .line 39
    .line 40
    .line 41
    move-result-object v9

    .line 42
    iget-object v5, v4, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 43
    .line 44
    invoke-virtual {v5, v2, v3}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->linkForSelection(II)Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 45
    .line 46
    .line 47
    move-result-object v10

    .line 48
    new-instance v11, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;

    .line 49
    .line 50
    invoke-direct {v4}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->surfaceId()I

    .line 51
    .line 52
    .line 53
    move-result v12

    .line 54
    iget-object v5, v4, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 55
    .line 56
    invoke-virtual {v5}, Landroid/view/View;->getId()I

    .line 57
    .line 58
    .line 59
    move-result v13

    .line 60
    sget-object v5, Lcom/swmansion/enriched/markdown/input/model/StyleType;->BOLD:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 61
    .line 62
    invoke-static/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->emitContextMenuItemPress$isActive(ZLcom/swmansion/enriched/markdown/input/formatting/FormattingStore;IILcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;Lcom/swmansion/enriched/markdown/input/model/StyleType;)Z

    .line 63
    .line 64
    .line 65
    move-result v14

    .line 66
    sget-object v5, Lcom/swmansion/enriched/markdown/input/model/StyleType;->ITALIC:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 67
    .line 68
    move-object/from16 v4, p0

    .line 69
    .line 70
    move/from16 v2, p3

    .line 71
    .line 72
    move/from16 v3, p4

    .line 73
    .line 74
    invoke-static/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->emitContextMenuItemPress$isActive(ZLcom/swmansion/enriched/markdown/input/formatting/FormattingStore;IILcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;Lcom/swmansion/enriched/markdown/input/model/StyleType;)Z

    .line 75
    .line 76
    .line 77
    move-result v15

    .line 78
    sget-object v5, Lcom/swmansion/enriched/markdown/input/model/StyleType;->UNDERLINE:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 79
    .line 80
    invoke-static/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->emitContextMenuItemPress$isActive(ZLcom/swmansion/enriched/markdown/input/formatting/FormattingStore;IILcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;Lcom/swmansion/enriched/markdown/input/model/StyleType;)Z

    .line 81
    .line 82
    .line 83
    move-result v16

    .line 84
    sget-object v5, Lcom/swmansion/enriched/markdown/input/model/StyleType;->STRIKETHROUGH:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 85
    .line 86
    invoke-static/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->emitContextMenuItemPress$isActive(ZLcom/swmansion/enriched/markdown/input/formatting/FormattingStore;IILcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;Lcom/swmansion/enriched/markdown/input/model/StyleType;)Z

    .line 87
    .line 88
    .line 89
    move-result v17

    .line 90
    sget-object v5, Lcom/swmansion/enriched/markdown/input/model/StyleType;->SPOILER:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 91
    .line 92
    invoke-static/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->emitContextMenuItemPress$isActive(ZLcom/swmansion/enriched/markdown/input/formatting/FormattingStore;IILcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;Lcom/swmansion/enriched/markdown/input/model/StyleType;)Z

    .line 93
    .line 94
    .line 95
    move-result v0

    .line 96
    move-object v1, v4

    .line 97
    if-eqz v10, :cond_1

    .line 98
    .line 99
    invoke-virtual {v10}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getUrl()Ljava/lang/String;

    .line 100
    .line 101
    .line 102
    move-result-object v2

    .line 103
    move v6, v7

    .line 104
    goto :goto_1

    .line 105
    :cond_1
    const/4 v2, 0x0

    .line 106
    :goto_1
    if-nez v2, :cond_2

    .line 107
    .line 108
    const-string v2, ""

    .line 109
    .line 110
    :cond_2
    iget-object v3, v1, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 111
    .line 112
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->headingLevelAtCursor()I

    .line 113
    .line 114
    .line 115
    move-result v3

    .line 116
    iget-object v4, v8, Li12;->W:Ljava/lang/Object;

    .line 117
    .line 118
    check-cast v4, Ljava/lang/Boolean;

    .line 119
    .line 120
    invoke-virtual {v4}, Ljava/lang/Boolean;->booleanValue()Z

    .line 121
    .line 122
    .line 123
    move-result v4

    .line 124
    iget-object v5, v8, Li12;->X:Ljava/lang/Object;

    .line 125
    .line 126
    check-cast v5, Ljava/lang/Number;

    .line 127
    .line 128
    invoke-virtual {v5}, Ljava/lang/Number;->intValue()I

    .line 129
    .line 130
    .line 131
    move-result v5

    .line 132
    iget-object v7, v9, Li12;->W:Ljava/lang/Object;

    .line 133
    .line 134
    check-cast v7, Ljava/lang/Boolean;

    .line 135
    .line 136
    invoke-virtual {v7}, Ljava/lang/Boolean;->booleanValue()Z

    .line 137
    .line 138
    .line 139
    move-result v7

    .line 140
    iget-object v8, v9, Li12;->X:Ljava/lang/Object;

    .line 141
    .line 142
    check-cast v8, Ljava/lang/Number;

    .line 143
    .line 144
    invoke-virtual {v8}, Ljava/lang/Number;->intValue()I

    .line 145
    .line 146
    .line 147
    move-result v18

    .line 148
    move-object v1, v11

    .line 149
    move v11, v0

    .line 150
    move-object v0, v1

    .line 151
    move v1, v13

    .line 152
    move-object v13, v2

    .line 153
    move v2, v1

    .line 154
    move v1, v12

    .line 155
    move v8, v15

    .line 156
    move/from16 v9, v16

    .line 157
    .line 158
    move/from16 v10, v17

    .line 159
    .line 160
    move v15, v4

    .line 161
    move/from16 v16, v5

    .line 162
    .line 163
    move v12, v6

    .line 164
    move/from16 v17, v7

    .line 165
    .line 166
    move v7, v14

    .line 167
    move-object/from16 v4, p2

    .line 168
    .line 169
    move/from16 v5, p3

    .line 170
    .line 171
    move/from16 v6, p4

    .line 172
    .line 173
    move v14, v3

    .line 174
    move-object/from16 v3, p1

    .line 175
    .line 176
    invoke-direct/range {v0 .. v18}, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;-><init>(IILjava/lang/String;Ljava/lang/String;IIZZZZZZLjava/lang/String;IZIZI)V

    .line 177
    .line 178
    .line 179
    move-object/from16 v4, p0

    .line 180
    .line 181
    invoke-direct {v4, v0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->dispatch(Lcom/facebook/react/uimanager/events/Event;)Z

    .line 182
    .line 183
    .line 184
    return-void
.end method

.method public final emitEndMention(Ljava/lang/String;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lcom/swmansion/enriched/markdown/input/events/OnEndMentionEvent;

    .line 5
    .line 6
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->surfaceId()I

    .line 7
    .line 8
    .line 9
    move-result v1

    .line 10
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 11
    .line 12
    invoke-virtual {v2}, Landroid/view/View;->getId()I

    .line 13
    .line 14
    .line 15
    move-result v2

    .line 16
    invoke-direct {v0, v1, v2, p1}, Lcom/swmansion/enriched/markdown/input/events/OnEndMentionEvent;-><init>(IILjava/lang/String;)V

    .line 17
    .line 18
    .line 19
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->dispatch(Lcom/facebook/react/uimanager/events/Event;)Z

    .line 20
    .line 21
    .line 22
    return-void
.end method

.method public final emitFocus()V
    .locals 3

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/input/events/OnInputFocusEvent;

    .line 2
    .line 3
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->surfaceId()I

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 8
    .line 9
    invoke-virtual {v2}, Landroid/view/View;->getId()I

    .line 10
    .line 11
    .line 12
    move-result v2

    .line 13
    invoke-direct {v0, v1, v2}, Lcom/swmansion/enriched/markdown/input/events/OnInputFocusEvent;-><init>(II)V

    .line 14
    .line 15
    .line 16
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->dispatch(Lcom/facebook/react/uimanager/events/Event;)Z

    .line 17
    .line 18
    .line 19
    return-void
.end method

.method public final emitKeyPress(Ljava/lang/String;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lcom/swmansion/enriched/markdown/input/events/OnInputKeyPressEvent;

    .line 5
    .line 6
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->surfaceId()I

    .line 7
    .line 8
    .line 9
    move-result v1

    .line 10
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 11
    .line 12
    invoke-virtual {v2}, Landroid/view/View;->getId()I

    .line 13
    .line 14
    .line 15
    move-result v2

    .line 16
    invoke-direct {v0, v1, v2, p1}, Lcom/swmansion/enriched/markdown/input/events/OnInputKeyPressEvent;-><init>(IILjava/lang/String;)V

    .line 17
    .line 18
    .line 19
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->dispatch(Lcom/facebook/react/uimanager/events/Event;)Z

    .line 20
    .line 21
    .line 22
    return-void
.end method

.method public final emitLinkDetected(Ljava/lang/String;Ljava/lang/String;II)V
    .locals 7

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    new-instance v0, Lcom/swmansion/enriched/markdown/input/events/OnLinkDetectedEvent;

    .line 8
    .line 9
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->surfaceId()I

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 14
    .line 15
    invoke-virtual {v2}, Landroid/view/View;->getId()I

    .line 16
    .line 17
    .line 18
    move-result v2

    .line 19
    move-object v3, p1

    .line 20
    move-object v4, p2

    .line 21
    move v5, p3

    .line 22
    move v6, p4

    .line 23
    invoke-direct/range {v0 .. v6}, Lcom/swmansion/enriched/markdown/input/events/OnLinkDetectedEvent;-><init>(IILjava/lang/String;Ljava/lang/String;II)V

    .line 24
    .line 25
    .line 26
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->dispatch(Lcom/facebook/react/uimanager/events/Event;)Z

    .line 27
    .line 28
    .line 29
    return-void
.end method

.method public final emitRequestCaretRectResult(I)V
    .locals 4

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->computeCaretRect()Lcom/swmansion/enriched/markdown/input/model/CaretRect;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    new-instance v1, Lcom/swmansion/enriched/markdown/input/events/OnRequestCaretRectResultEvent;

    .line 6
    .line 7
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->surfaceId()I

    .line 8
    .line 9
    .line 10
    move-result v2

    .line 11
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 12
    .line 13
    invoke-virtual {v3}, Landroid/view/View;->getId()I

    .line 14
    .line 15
    .line 16
    move-result v3

    .line 17
    invoke-direct {v1, v2, v3, p1, v0}, Lcom/swmansion/enriched/markdown/input/events/OnRequestCaretRectResultEvent;-><init>(IIILcom/swmansion/enriched/markdown/input/model/CaretRect;)V

    .line 18
    .line 19
    .line 20
    invoke-direct {p0, v1}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->dispatch(Lcom/facebook/react/uimanager/events/Event;)Z

    .line 21
    .line 22
    .line 23
    return-void
.end method

.method public final emitRequestMarkdownResult(I)V
    .locals 4

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/input/events/OnRequestMarkdownResultEvent;

    .line 2
    .line 3
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->surfaceId()I

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 8
    .line 9
    invoke-virtual {v2}, Landroid/view/View;->getId()I

    .line 10
    .line 11
    .line 12
    move-result v2

    .line 13
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->serializeToMarkdown()Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object v3

    .line 17
    invoke-direct {v0, v1, v2, p1, v3}, Lcom/swmansion/enriched/markdown/input/events/OnRequestMarkdownResultEvent;-><init>(IIILjava/lang/String;)V

    .line 18
    .line 19
    .line 20
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->dispatch(Lcom/facebook/react/uimanager/events/Event;)Z

    .line 21
    .line 22
    .line 23
    return-void
.end method

.method public final emitSelection(II)Z
    .locals 3

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/input/events/OnChangeSelectionEvent;

    .line 2
    .line 3
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->surfaceId()I

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 8
    .line 9
    invoke-virtual {v2}, Landroid/view/View;->getId()I

    .line 10
    .line 11
    .line 12
    move-result v2

    .line 13
    invoke-direct {v0, v1, v2, p1, p2}, Lcom/swmansion/enriched/markdown/input/events/OnChangeSelectionEvent;-><init>(IIII)V

    .line 14
    .line 15
    .line 16
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->dispatch(Lcom/facebook/react/uimanager/events/Event;)Z

    .line 17
    .line 18
    .line 19
    move-result p0

    .line 20
    return p0
.end method

.method public final emitStartMention(Ljava/lang/String;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lcom/swmansion/enriched/markdown/input/events/OnStartMentionEvent;

    .line 5
    .line 6
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->surfaceId()I

    .line 7
    .line 8
    .line 9
    move-result v1

    .line 10
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 11
    .line 12
    invoke-virtual {v2}, Landroid/view/View;->getId()I

    .line 13
    .line 14
    .line 15
    move-result v2

    .line 16
    invoke-direct {v0, v1, v2, p1}, Lcom/swmansion/enriched/markdown/input/events/OnStartMentionEvent;-><init>(IILjava/lang/String;)V

    .line 17
    .line 18
    .line 19
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->dispatch(Lcom/facebook/react/uimanager/events/Event;)Z

    .line 20
    .line 21
    .line 22
    return-void
.end method

.method public final emitState()V
    .locals 21

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-object v1, v0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 4
    .line 5
    invoke-virtual {v1}, Landroid/widget/TextView;->getSelectionStart()I

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    iget-object v2, v0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 10
    .line 11
    invoke-virtual {v2}, Landroid/widget/TextView;->getSelectionStart()I

    .line 12
    .line 13
    .line 14
    move-result v3

    .line 15
    iget-object v4, v0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 16
    .line 17
    invoke-virtual {v4}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 18
    .line 19
    .line 20
    move-result v4

    .line 21
    invoke-virtual {v2, v3, v4}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->linkForSelection(II)Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 22
    .line 23
    .line 24
    move-result-object v2

    .line 25
    const/4 v3, 0x0

    .line 26
    if-eqz v2, :cond_0

    .line 27
    .line 28
    const/4 v4, 0x1

    .line 29
    goto :goto_0

    .line 30
    :cond_0
    move v4, v3

    .line 31
    :goto_0
    invoke-static {v4}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 32
    .line 33
    .line 34
    move-result-object v4

    .line 35
    if-eqz v2, :cond_1

    .line 36
    .line 37
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getUrl()Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object v2

    .line 41
    goto :goto_1

    .line 42
    :cond_1
    const/4 v2, 0x0

    .line 43
    :goto_1
    if-nez v2, :cond_2

    .line 44
    .line 45
    const-string v2, ""

    .line 46
    .line 47
    :cond_2
    new-instance v5, Li12;

    .line 48
    .line 49
    invoke-direct {v5, v4, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 50
    .line 51
    .line 52
    invoke-static {}, Lcom/swmansion/enriched/markdown/input/model/StyleType;->getEntries()Lkotlin/enums/EnumEntries;

    .line 53
    .line 54
    .line 55
    move-result-object v2

    .line 56
    new-instance v4, Ljava/util/LinkedHashMap;

    .line 57
    .line 58
    const/16 v6, 0xa

    .line 59
    .line 60
    invoke-static {v2, v6}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 61
    .line 62
    .line 63
    move-result v6

    .line 64
    invoke-static {v6}, Lfp1;->d(I)I

    .line 65
    .line 66
    .line 67
    move-result v6

    .line 68
    const/16 v7, 0x10

    .line 69
    .line 70
    if-ge v6, v7, :cond_3

    .line 71
    .line 72
    move v6, v7

    .line 73
    :cond_3
    invoke-direct {v4, v6}, Ljava/util/LinkedHashMap;-><init>(I)V

    .line 74
    .line 75
    .line 76
    invoke-interface {v2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 77
    .line 78
    .line 79
    move-result-object v2

    .line 80
    :goto_2
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 81
    .line 82
    .line 83
    move-result v6

    .line 84
    if-eqz v6, :cond_4

    .line 85
    .line 86
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 87
    .line 88
    .line 89
    move-result-object v6

    .line 90
    move-object v7, v6

    .line 91
    check-cast v7, Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 92
    .line 93
    invoke-direct {v0, v7, v1}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->isStyleEffectivelyActive(Lcom/swmansion/enriched/markdown/input/model/StyleType;I)Z

    .line 94
    .line 95
    .line 96
    move-result v7

    .line 97
    invoke-static {v7}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 98
    .line 99
    .line 100
    move-result-object v7

    .line 101
    invoke-interface {v4, v6, v7}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 102
    .line 103
    .line 104
    goto :goto_2

    .line 105
    :cond_4
    iget-object v1, v0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 106
    .line 107
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->headingLevelAtCursor()I

    .line 108
    .line 109
    .line 110
    move-result v1

    .line 111
    iget-object v2, v0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 112
    .line 113
    sget-object v6, Lcom/swmansion/enriched/markdown/input/model/BlockType;->UNORDERED_LIST_ITEM:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 114
    .line 115
    invoke-virtual {v2, v6}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->listStateAtCursor(Lcom/swmansion/enriched/markdown/input/model/BlockType;)Li12;

    .line 116
    .line 117
    .line 118
    move-result-object v2

    .line 119
    iget-object v6, v0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 120
    .line 121
    sget-object v7, Lcom/swmansion/enriched/markdown/input/model/BlockType;->ORDERED_LIST_ITEM:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 122
    .line 123
    invoke-virtual {v6, v7}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->listStateAtCursor(Lcom/swmansion/enriched/markdown/input/model/BlockType;)Li12;

    .line 124
    .line 125
    .line 126
    move-result-object v6

    .line 127
    iget-object v7, v0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->prevState:Ljava/util/Map;

    .line 128
    .line 129
    invoke-virtual {v4, v7}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 130
    .line 131
    .line 132
    move-result v7

    .line 133
    if-eqz v7, :cond_5

    .line 134
    .line 135
    iget v7, v0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->prevHeadingLevel:I

    .line 136
    .line 137
    if-ne v1, v7, :cond_5

    .line 138
    .line 139
    iget-object v7, v0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->prevUnorderedList:Li12;

    .line 140
    .line 141
    invoke-static {v2, v7}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 142
    .line 143
    .line 144
    move-result v7

    .line 145
    if-eqz v7, :cond_5

    .line 146
    .line 147
    iget-object v7, v0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->prevOrderedList:Li12;

    .line 148
    .line 149
    invoke-static {v6, v7}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 150
    .line 151
    .line 152
    move-result v7

    .line 153
    if-eqz v7, :cond_5

    .line 154
    .line 155
    iget-object v7, v0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->prevLink:Li12;

    .line 156
    .line 157
    invoke-virtual {v5, v7}, Li12;->equals(Ljava/lang/Object;)Z

    .line 158
    .line 159
    .line 160
    move-result v7

    .line 161
    if-eqz v7, :cond_5

    .line 162
    .line 163
    return-void

    .line 164
    :cond_5
    iput-object v4, v0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->prevState:Ljava/util/Map;

    .line 165
    .line 166
    iput-object v5, v0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->prevLink:Li12;

    .line 167
    .line 168
    iput v1, v0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->prevHeadingLevel:I

    .line 169
    .line 170
    iput-object v2, v0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->prevUnorderedList:Li12;

    .line 171
    .line 172
    iput-object v6, v0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->prevOrderedList:Li12;

    .line 173
    .line 174
    new-instance v7, Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent;

    .line 175
    .line 176
    move-object v8, v7

    .line 177
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->surfaceId()I

    .line 178
    .line 179
    .line 180
    move-result v7

    .line 181
    iget-object v9, v0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 182
    .line 183
    invoke-virtual {v9}, Landroid/view/View;->getId()I

    .line 184
    .line 185
    .line 186
    move-result v9

    .line 187
    sget-object v10, Lcom/swmansion/enriched/markdown/input/model/StyleType;->BOLD:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 188
    .line 189
    invoke-virtual {v4, v10}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 190
    .line 191
    .line 192
    move-result-object v10

    .line 193
    check-cast v10, Ljava/lang/Boolean;

    .line 194
    .line 195
    if-eqz v10, :cond_6

    .line 196
    .line 197
    invoke-virtual {v10}, Ljava/lang/Boolean;->booleanValue()Z

    .line 198
    .line 199
    .line 200
    move-result v10

    .line 201
    goto :goto_3

    .line 202
    :cond_6
    move v10, v3

    .line 203
    :goto_3
    sget-object v11, Lcom/swmansion/enriched/markdown/input/model/StyleType;->ITALIC:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 204
    .line 205
    invoke-virtual {v4, v11}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 206
    .line 207
    .line 208
    move-result-object v11

    .line 209
    check-cast v11, Ljava/lang/Boolean;

    .line 210
    .line 211
    if-eqz v11, :cond_7

    .line 212
    .line 213
    invoke-virtual {v11}, Ljava/lang/Boolean;->booleanValue()Z

    .line 214
    .line 215
    .line 216
    move-result v11

    .line 217
    goto :goto_4

    .line 218
    :cond_7
    move v11, v3

    .line 219
    :goto_4
    sget-object v12, Lcom/swmansion/enriched/markdown/input/model/StyleType;->UNDERLINE:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 220
    .line 221
    invoke-virtual {v4, v12}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 222
    .line 223
    .line 224
    move-result-object v12

    .line 225
    check-cast v12, Ljava/lang/Boolean;

    .line 226
    .line 227
    if-eqz v12, :cond_8

    .line 228
    .line 229
    invoke-virtual {v12}, Ljava/lang/Boolean;->booleanValue()Z

    .line 230
    .line 231
    .line 232
    move-result v12

    .line 233
    goto :goto_5

    .line 234
    :cond_8
    move v12, v3

    .line 235
    :goto_5
    sget-object v13, Lcom/swmansion/enriched/markdown/input/model/StyleType;->STRIKETHROUGH:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 236
    .line 237
    invoke-virtual {v4, v13}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 238
    .line 239
    .line 240
    move-result-object v13

    .line 241
    check-cast v13, Ljava/lang/Boolean;

    .line 242
    .line 243
    if-eqz v13, :cond_9

    .line 244
    .line 245
    invoke-virtual {v13}, Ljava/lang/Boolean;->booleanValue()Z

    .line 246
    .line 247
    .line 248
    move-result v13

    .line 249
    goto :goto_6

    .line 250
    :cond_9
    move v13, v3

    .line 251
    :goto_6
    sget-object v14, Lcom/swmansion/enriched/markdown/input/model/StyleType;->SPOILER:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 252
    .line 253
    invoke-virtual {v4, v14}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 254
    .line 255
    .line 256
    move-result-object v4

    .line 257
    check-cast v4, Ljava/lang/Boolean;

    .line 258
    .line 259
    if-eqz v4, :cond_a

    .line 260
    .line 261
    invoke-virtual {v4}, Ljava/lang/Boolean;->booleanValue()Z

    .line 262
    .line 263
    .line 264
    move-result v3

    .line 265
    :cond_a
    iget-object v4, v5, Li12;->W:Ljava/lang/Object;

    .line 266
    .line 267
    check-cast v4, Ljava/lang/Boolean;

    .line 268
    .line 269
    invoke-virtual {v4}, Ljava/lang/Boolean;->booleanValue()Z

    .line 270
    .line 271
    .line 272
    move-result v14

    .line 273
    iget-object v4, v5, Li12;->X:Ljava/lang/Object;

    .line 274
    .line 275
    move-object v15, v4

    .line 276
    check-cast v15, Ljava/lang/String;

    .line 277
    .line 278
    iget-object v4, v2, Li12;->W:Ljava/lang/Object;

    .line 279
    .line 280
    check-cast v4, Ljava/lang/Boolean;

    .line 281
    .line 282
    invoke-virtual {v4}, Ljava/lang/Boolean;->booleanValue()Z

    .line 283
    .line 284
    .line 285
    move-result v17

    .line 286
    iget-object v2, v2, Li12;->X:Ljava/lang/Object;

    .line 287
    .line 288
    check-cast v2, Ljava/lang/Number;

    .line 289
    .line 290
    invoke-virtual {v2}, Ljava/lang/Number;->intValue()I

    .line 291
    .line 292
    .line 293
    move-result v18

    .line 294
    iget-object v2, v6, Li12;->W:Ljava/lang/Object;

    .line 295
    .line 296
    check-cast v2, Ljava/lang/Boolean;

    .line 297
    .line 298
    invoke-virtual {v2}, Ljava/lang/Boolean;->booleanValue()Z

    .line 299
    .line 300
    .line 301
    move-result v19

    .line 302
    iget-object v2, v6, Li12;->X:Ljava/lang/Object;

    .line 303
    .line 304
    check-cast v2, Ljava/lang/Number;

    .line 305
    .line 306
    invoke-virtual {v2}, Ljava/lang/Number;->intValue()I

    .line 307
    .line 308
    .line 309
    move-result v20

    .line 310
    move/from16 v16, v1

    .line 311
    .line 312
    move-object v6, v8

    .line 313
    move v8, v9

    .line 314
    move v9, v10

    .line 315
    move v10, v11

    .line 316
    move v11, v12

    .line 317
    move v12, v13

    .line 318
    move v13, v3

    .line 319
    invoke-direct/range {v6 .. v20}, Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent;-><init>(IIZZZZZZLjava/lang/String;IZIZI)V

    .line 320
    .line 321
    .line 322
    invoke-direct {v0, v6}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->dispatch(Lcom/facebook/react/uimanager/events/Event;)Z

    .line 323
    .line 324
    .line 325
    return-void
.end method
