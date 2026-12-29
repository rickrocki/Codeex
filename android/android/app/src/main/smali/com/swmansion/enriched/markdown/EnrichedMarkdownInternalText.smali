.class public final Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;
.super Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/segments/BlockSegmentView;
.implements Lcom/swmansion/enriched/markdown/spoiler/SpoilerCapable;


# instance fields
.field private accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

.field private final checkboxTouchHelper:Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;

.field private contextMenuItemTexts:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private lastElementMarginBottom:F

.field private onContextMenuItemPress:Lhz0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lhz0;"
        }
    .end annotation
.end field

.field private selectionMenuConfig:Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

.field private spoilerOverlay:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

.field private spoilerOverlayDrawer:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;


# direct methods
.method public constructor <init>(Landroid/content/Context;)V
    .locals 6

    .line 94
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    const/4 v4, 0x6

    const/4 v5, 0x0

    const/4 v2, 0x0

    const/4 v3, 0x0

    move-object v0, p0

    move-object v1, p1

    invoke-direct/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;-><init>(Landroid/content/Context;Landroid/util/AttributeSet;IILkotlin/jvm/internal/DefaultConstructorMarker;)V

    return-void
.end method

.method public constructor <init>(Landroid/content/Context;Landroid/util/AttributeSet;)V
    .locals 6

    .line 93
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    const/4 v4, 0x4

    const/4 v5, 0x0

    const/4 v3, 0x0

    move-object v0, p0

    move-object v1, p1

    move-object v2, p2

    invoke-direct/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;-><init>(Landroid/content/Context;Landroid/util/AttributeSet;IILkotlin/jvm/internal/DefaultConstructorMarker;)V

    return-void
.end method

.method public constructor <init>(Landroid/content/Context;Landroid/util/AttributeSet;I)V
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-direct/range {p0 .. p3}, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;-><init>(Landroid/content/Context;Landroid/util/AttributeSet;I)V

    .line 7
    .line 8
    .line 9
    new-instance v1, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;

    .line 10
    .line 11
    invoke-direct {v1, v0}, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;-><init>(Landroid/widget/TextView;)V

    .line 12
    .line 13
    .line 14
    iput-object v1, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->checkboxTouchHelper:Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;

    .line 15
    .line 16
    sget-object v1, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;->PARTICLES:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 17
    .line 18
    iput-object v1, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->spoilerOverlay:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 19
    .line 20
    sget-object v1, Lvk0;->W:Lvk0;

    .line 21
    .line 22
    iput-object v1, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->contextMenuItemTexts:Ljava/util/List;

    .line 23
    .line 24
    new-instance v2, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 25
    .line 26
    const/16 v10, 0x7f

    .line 27
    .line 28
    const/4 v11, 0x0

    .line 29
    const/4 v3, 0x0

    .line 30
    const/4 v4, 0x0

    .line 31
    const/4 v5, 0x0

    .line 32
    const/4 v6, 0x0

    .line 33
    const/4 v7, 0x0

    .line 34
    const/4 v8, 0x0

    .line 35
    const/4 v9, 0x0

    .line 36
    invoke-direct/range {v2 .. v11}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;-><init>(ZZLjava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/List;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 37
    .line 38
    .line 39
    iput-object v2, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->selectionMenuConfig:Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 40
    .line 41
    new-instance v3, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 42
    .line 43
    const/16 v17, 0x1fff

    .line 44
    .line 45
    const/16 v18, 0x0

    .line 46
    .line 47
    const/4 v4, 0x0

    .line 48
    const/4 v10, 0x0

    .line 49
    const/4 v12, 0x0

    .line 50
    const/4 v13, 0x0

    .line 51
    const/4 v14, 0x0

    .line 52
    const/4 v15, 0x0

    .line 53
    const/16 v16, 0x0

    .line 54
    .line 55
    invoke-direct/range {v3 .. v18}, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 56
    .line 57
    .line 58
    iput-object v3, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 59
    .line 60
    invoke-static {v0}, Lcom/swmansion/enriched/markdown/utils/text/view/TextViewSetupKt;->setupAsMarkdownTextView(Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;)V

    .line 61
    .line 62
    .line 63
    new-instance v1, Lrm0;

    .line 64
    .line 65
    const/4 v2, 0x0

    .line 66
    invoke-direct {v1, v0, v2}, Lrm0;-><init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;B)V

    .line 67
    .line 68
    .line 69
    new-instance v3, Lrm0;

    .line 70
    .line 71
    const/4 v4, 0x1

    .line 72
    invoke-direct {v3, v0, v4}, Lrm0;-><init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;B)V

    .line 73
    .line 74
    .line 75
    new-instance v5, Lsm0;

    .line 76
    .line 77
    invoke-direct {v5, v0, v2}, Lsm0;-><init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;B)V

    .line 78
    .line 79
    .line 80
    new-instance v2, Lsm0;

    .line 81
    .line 82
    invoke-direct {v2, v0, v4}, Lsm0;-><init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;B)V

    .line 83
    .line 84
    .line 85
    invoke-static {v0, v1, v3, v5, v2}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt;->createSelectionActionModeCallback(Landroid/widget/TextView;Lsy0;Lsy0;Lhz0;Lhz0;)Landroid/view/ActionMode$Callback;

    .line 86
    .line 87
    .line 88
    move-result-object v1

    .line 89
    invoke-virtual {v0, v1}, Lx9;->setCustomSelectionActionModeCallback(Landroid/view/ActionMode$Callback;)V

    .line 90
    .line 91
    .line 92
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

    .line 95
    :cond_1
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;-><init>(Landroid/content/Context;Landroid/util/AttributeSet;I)V

    return-void
.end method

.method private static final _init_$lambda$0(Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;)Ljava/util/List;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->contextMenuItemTexts:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method private static final _init_$lambda$1(Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;)Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->selectionMenuConfig:Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 2
    .line 3
    return-object p0
.end method

.method private static final _init_$lambda$2(Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;Ljava/lang/String;Ljava/lang/String;II)Ln13;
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
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->onContextMenuItemPress:Lhz0;

    .line 8
    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    invoke-static {p3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 12
    .line 13
    .line 14
    move-result-object p3

    .line 15
    invoke-static {p4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 16
    .line 17
    .line 18
    move-result-object p4

    .line 19
    invoke-interface {p0, p1, p2, p3, p4}, Lhz0;->invoke(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    :cond_0
    sget-object p0, Ln13;->a:Ln13;

    .line 23
    .line 24
    return-object p0
.end method

.method private static final _init_$lambda$3(Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/text/view/SelectionCopyFormat;II)Ln13;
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
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;->getOnSelectionCopyCallback()Lhz0;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    invoke-static {p3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 14
    .line 15
    .line 16
    move-result-object p3

    .line 17
    invoke-static {p4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 18
    .line 19
    .line 20
    move-result-object p4

    .line 21
    invoke-interface {p0, p1, p2, p3, p4}, Lhz0;->invoke(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    :cond_0
    sget-object p0, Ln13;->a:Ln13;

    .line 25
    .line 26
    return-object p0
.end method

.method public static synthetic d(Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;)Ljava/util/List;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->_init_$lambda$0(Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;)Ljava/util/List;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic e(Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;)Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->_init_$lambda$1(Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;)Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic f(Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/text/view/SelectionCopyFormat;II)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->_init_$lambda$3(Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/text/view/SelectionCopyFormat;II)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic g(Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;Ljava/lang/String;Ljava/lang/String;II)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->_init_$lambda$2(Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;Ljava/lang/String;Ljava/lang/String;II)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method


# virtual methods
.method public final applyStyledText(Ljava/lang/CharSequence;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0, p1}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0}, Landroid/widget/TextView;->getMovementMethod()Landroid/text/method/MovementMethod;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    instance-of v0, v0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;

    .line 12
    .line 13
    if-nez v0, :cond_0

    .line 14
    .line 15
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->Companion:Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod$Companion;

    .line 16
    .line 17
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod$Companion;->createInstance()Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    invoke-virtual {p0, v0}, Landroid/widget/TextView;->setMovementMethod(Landroid/text/method/MovementMethod;)V

    .line 22
    .line 23
    .line 24
    :cond_0
    sget-object v0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->Companion:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer$Companion;

    .line 25
    .line 26
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->getSpoilerOverlayDrawer()Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;

    .line 27
    .line 28
    .line 29
    move-result-object v1

    .line 30
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->spoilerOverlay:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 31
    .line 32
    invoke-virtual {v0, p0, p1, v1, v2}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer$Companion;->setupIfNeeded(Landroid/widget/TextView;Ljava/lang/CharSequence;Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;)Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;

    .line 33
    .line 34
    .line 35
    move-result-object p1

    .line 36
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->spoilerOverlayDrawer:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;

    .line 37
    .line 38
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;->getAccessibilityHelper()Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->invalidateAccessibilityItems()V

    .line 43
    .line 44
    .line 45
    return-void
.end method

.method public final getAccessibilityLabels()Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getEnableTaskListItemToggle()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->checkboxTouchHelper:Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->isEnabled()Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final getLastElementMarginBottom()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->lastElementMarginBottom:F

    .line 2
    .line 3
    return p0
.end method

.method public final getOnTaskListItemPressCallback()Lkotlin/jvm/functions/Function3;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lkotlin/jvm/functions/Function3;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->checkboxTouchHelper:Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->getOnCheckboxTap()Lkotlin/jvm/functions/Function3;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public getSegmentMarginBottom()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->lastElementMarginBottom:F

    .line 2
    .line 3
    float-to-int p0, p0

    .line 4
    return p0
.end method

.method public bridge getSegmentMarginTop()I
    .locals 0

    .line 1
    invoke-super {p0}, Lcom/swmansion/enriched/markdown/segments/BlockSegmentView;->getSegmentMarginTop()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public final getSelectionMenuConfig()Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->selectionMenuConfig:Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSpoilerOverlay()Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->spoilerOverlay:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 2
    .line 3
    return-object p0
.end method

.method public getSpoilerOverlayDrawer()Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->spoilerOverlayDrawer:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;

    .line 2
    .line 3
    return-object p0
.end method

.method public onAttachedToWindow()V
    .locals 0

    .line 1
    invoke-super {p0}, Landroid/view/View;->onAttachedToWindow()V

    .line 2
    .line 3
    .line 4
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/utils/text/view/TextViewSetupKt;->refreshSelectionControllers(Lx9;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public onDetachedFromWindow()V
    .locals 1

    .line 1
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->getSpoilerOverlayDrawer()Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->stop()V

    .line 8
    .line 9
    .line 10
    :cond_0
    const/4 v0, 0x0

    .line 11
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->spoilerOverlayDrawer:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;

    .line 12
    .line 13
    invoke-super {p0}, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;->onDetachedFromWindow()V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public onDraw(Landroid/graphics/Canvas;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-super {p0, p1}, Landroid/view/View;->onDraw(Landroid/graphics/Canvas;)V

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->getSpoilerOverlayDrawer()Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->draw(Landroid/graphics/Canvas;)V

    .line 14
    .line 15
    .line 16
    :cond_0
    return-void
.end method

.method public onTouchEvent(Landroid/view/MotionEvent;)Z
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->checkboxTouchHelper:Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;

    .line 5
    .line 6
    invoke-virtual {v0, p1}, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->onTouchEvent(Landroid/view/MotionEvent;)Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-eqz v0, :cond_1

    .line 11
    .line 12
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getAction()I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    if-nez v0, :cond_0

    .line 17
    .line 18
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkEventsKt;->cancelJSTouchForCheckboxTap(Landroid/view/View;Landroid/view/MotionEvent;)V

    .line 19
    .line 20
    .line 21
    :cond_0
    const/4 p0, 0x1

    .line 22
    return p0

    .line 23
    :cond_1
    invoke-super {p0, p1}, Landroid/view/View;->onTouchEvent(Landroid/view/MotionEvent;)Z

    .line 24
    .line 25
    .line 26
    move-result v0

    .line 27
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getAction()I

    .line 28
    .line 29
    .line 30
    move-result v1

    .line 31
    if-nez v1, :cond_2

    .line 32
    .line 33
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkEventsKt;->cancelJSTouchForLinkTap(Landroid/widget/TextView;Landroid/view/MotionEvent;)V

    .line 34
    .line 35
    .line 36
    :cond_2
    return v0
.end method

.method public final setAccessibilityLabels(Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 5
    .line 6
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;->getAccessibilityHelper()Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->setLabels(Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public final setContextMenuItems(Ljava/util/List;Lhz0;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;",
            "Lhz0;",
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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->contextMenuItemTexts:Ljava/util/List;

    .line 8
    .line 9
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->onContextMenuItemPress:Lhz0;

    .line 10
    .line 11
    return-void
.end method

.method public final setEnableTaskListItemToggle(Z)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->checkboxTouchHelper:Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->setEnabled(Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final setIsSelectable(Z)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/view/TextViewSetupKt;->applySelectableState(Lx9;Z)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public final setJustificationMode(Z)V
    .locals 2

    .line 1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 v1, 0x1a

    .line 4
    .line 5
    if-lt v0, v1, :cond_0

    .line 6
    .line 7
    invoke-static {p0, p1}, Lk90;->y(Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;I)V

    .line 8
    .line 9
    .line 10
    :cond_0
    return-void
.end method

.method public final setLastElementMarginBottom(F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->lastElementMarginBottom:F

    .line 2
    .line 3
    return-void
.end method

.method public final setOnTaskListItemPressCallback(Lkotlin/jvm/functions/Function3;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/functions/Function3;",
            ")V"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->checkboxTouchHelper:Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->setOnCheckboxTap(Lkotlin/jvm/functions/Function3;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final setSelectionMenuConfig(Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->selectionMenuConfig:Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 5
    .line 6
    return-void
.end method

.method public final setSpoilerOverlay(Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->spoilerOverlay:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 5
    .line 6
    return-void
.end method
